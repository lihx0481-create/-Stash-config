// Spotify 信息流广告段过滤（Zika 自维护）
// 覆盖三个 protobuf 信息流接口：
//   - 搜索/浏览 browsita：字段 6 且体积异常大的块为赞助内容，
//     不删除而是改成客户端不认识的字段号（1000），整条消息其余部分不动。
//   - 滚动流 scrollsita：字段 30 为广告块，同样改号处理。
//   - 首页 casita：按段头名称（brand-ad / hpto / *-ad）或段内容字段号
//     （20 / 21）识别广告段，整段剔除，其余段原序保留。
// 任何结构不符或解析失败都原样放行。

"use strict";

const UNKNOWN_NO = 1000;
const SEARCH_AD_NO = 6;
const SEARCH_AD_MIN_SIZE = 12000;
const SCROLL_AD_NO = 30;
const HOME_AD_FIELDS = { 20: true, 21: true };
const HOME_AD_NAME = /\|(?:brand-ad|hpto|[a-z0-9-]*-ad)$/;
const MAX_DEPTH = 3;

function readVarint(buf, pos) {
  let value = 0;
  let shift = 0;
  for (;;) {
    if (pos >= buf.length) throw new Error("varint truncated");
    const b = buf[pos++];
    value += (b & 0x7f) * Math.pow(2, shift);
    if ((b & 0x80) === 0) return { value: value, pos: pos };
    shift += 7;
    if (shift > 63) throw new Error("varint too long");
  }
}

function writeVarint(value) {
  const out = [];
  let v = value;
  while (v >= 0x80) {
    out.push((v % 0x80) | 0x80);
    v = Math.floor(v / 0x80);
  }
  out.push(v);
  return Uint8Array.from(out);
}

function joinBytes(parts) {
  let total = 0;
  for (const p of parts) total += p.length;
  const out = new Uint8Array(total);
  let off = 0;
  for (const p of parts) {
    out.set(p, off);
    off += p.length;
  }
  return out;
}

function splitFields(buf) {
  const fields = [];
  let pos = 0;
  while (pos < buf.length) {
    const start = pos;
    const key = readVarint(buf, pos);
    const no = Math.floor(key.value / 8);
    const wire = key.value % 8;
    pos = key.pos;
    let payloadStart = -1;
    let payloadEnd = -1;
    if (wire === 0) {
      pos = readVarint(buf, pos).pos;
    } else if (wire === 1) {
      pos += 8;
    } else if (wire === 5) {
      pos += 4;
    } else if (wire === 2) {
      const len = readVarint(buf, pos);
      payloadStart = len.pos;
      payloadEnd = len.pos + len.value;
      pos = payloadEnd;
    } else {
      throw new Error("unsupported wire type " + wire);
    }
    if (pos > buf.length) throw new Error("field overruns buffer");
    fields.push({
      no: no,
      wire: wire,
      raw: buf.subarray(start, pos),
      payloadStart: payloadStart,
      payloadEnd: payloadEnd
    });
  }
  return fields;
}

function wrapField(no, payload) {
  return joinBytes([writeVarint(no * 8 + 2), writeVarint(payload.length), payload]);
}

function payloadOf(buf, f) {
  return buf.subarray(f.payloadStart, f.payloadEnd);
}

// 在消息内（可下钻子消息）找第一个命中谓词的长度型字段，把它改号为
// 未知字段；找不到返回 null。
function renameFirst(buf, depth, predicate) {
  const fields = splitFields(buf);
  for (let i = 0; i < fields.length; i++) {
    const f = fields[i];
    if (f.wire !== 2) continue;
    const payload = payloadOf(buf, f);
    let replacement = null;
    if (predicate(f, payload)) {
      replacement = wrapField(UNKNOWN_NO, payload);
    } else if (depth < MAX_DEPTH) {
      let inner = null;
      try {
        inner = renameFirst(payload, depth + 1, predicate);
      } catch (e) {
        inner = null; // 不是子消息（字符串/字节块），跳过
      }
      if (inner) replacement = wrapField(f.no, inner);
    }
    if (replacement) {
      const parts = fields.map(function (g, j) { return j === i ? replacement : g.raw; });
      return joinBytes(parts);
    }
  }
  return null;
}

// 首页：外层字段 1 包住段列表，段列表里每条字段 1 是一个段；
// 段的第一个字段是段头字符串（形如 spotify:section:<id>|<name>），
// 紧随的内容字段号也能标示广告段。
function filterHomeAds(buf) {
  const top = splitFields(buf);
  const wrapperIdx = top.findIndex(function (f) { return f.no === 1 && f.wire === 2; });
  if (wrapperIdx === -1) return null;
  const wrapper = payloadOf(buf, top[wrapperIdx]);
  const sections = splitFields(wrapper);
  let removed = 0;
  const kept = [];
  for (const sec of sections) {
    if (sec.no !== 1 || sec.wire !== 2) {
      kept.push(sec.raw);
      continue;
    }
    let isAd = false;
    try {
      const secBody = payloadOf(wrapper, sec);
      const secFields = splitFields(secBody);
      if (secFields.length >= 2 && secFields[0].wire === 2) {
        const headerBytes = payloadOf(secBody, secFields[0]);
        let header = "";
        for (let i = 0; i < headerBytes.length; i++) header += String.fromCharCode(headerBytes[i]);
        if (HOME_AD_NAME.test(header) || HOME_AD_FIELDS[secFields[1].no]) isAd = true;
      }
    } catch (e) {
      isAd = false; // 段结构看不懂就保留
    }
    if (isAd) removed++;
    else kept.push(sec.raw);
  }
  if (removed === 0) return null;
  const newWrapper = joinBytes(kept);
  const parts = top.map(function (f, j) { return j === wrapperIdx ? wrapField(1, newWrapper) : f.raw; });
  return joinBytes(parts);
}

(function main() {
  try {
    const status = typeof $response.status !== "undefined" ? $response.status : $response.statusCode;
    if (status !== 200) return $done({});
    let body = $response.body;
    if (!body) return $done({});
    const bytes = body instanceof Uint8Array ? body : new Uint8Array(body);
    if (bytes.length === 0) return $done({});

    const url = $request.url || "";
    let out = null;
    if (url.indexOf("browsita/") !== -1) {
      out = renameFirst(bytes, 0, function (f, payload) {
        return f.no === SEARCH_AD_NO && payload.length > SEARCH_AD_MIN_SIZE;
      });
    } else if (url.indexOf("scrollsita/") !== -1) {
      out = renameFirst(bytes, 0, function (f) { return f.no === SCROLL_AD_NO; });
    } else if (url.indexOf("casita/") !== -1) {
      out = filterHomeAds(bytes);
    }
    if (out) $done({ body: out });
    else $done({});
  } catch (e) {
    $done({});
  }
})();
