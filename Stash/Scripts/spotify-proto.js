// Spotify bootstrap / customize 响应改写（Zika 自维护）
// 机制：这两个接口以 protobuf 返回账户属性表（accountAttributes）。
// 本脚本在属性表里就地改写产品状态相关字段，使客户端按 Premium 状态
// 渲染：产品类型、目录、播放许可、广告开关、强制随机等。
// 只动下面列出的属性键；其余字段逐字节保留。响应结构与预期不符、
// 状态码非 200 或解析失败时，一律原样放行，绝不臆测改写。

"use strict";

// ---------- protobuf wire 基础读写 ----------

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

// 把一条消息拆成字段数组；每个字段保留原始字节，长度字段另记起止。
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

function textToBytes(text) {
  const out = [];
  for (let i = 0; i < text.length; i++) {
    let cp = text.charCodeAt(i);
    if (cp < 0x80) {
      out.push(cp);
    } else if (cp < 0x800) {
      out.push(0xc0 | (cp >> 6), 0x80 | (cp & 0x3f));
    } else {
      out.push(0xe0 | (cp >> 12), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
    }
  }
  return Uint8Array.from(out);
}

function bytesToText(bytes) {
  let out = "";
  for (let i = 0; i < bytes.length; i++) out += String.fromCharCode(bytes[i]);
  return out;
}

// ---------- 账户属性表改写 ----------

// AccountAttribute：字段 2 = bool 值，字段 4 = string 值。
function encodeAttribute(value) {
  if (typeof value === "boolean") {
    return joinBytes([Uint8Array.from([0x10]), writeVarint(value ? 1 : 0)]);
  }
  const data = textToBytes(String(value));
  return joinBytes([Uint8Array.from([0x22]), writeVarint(data.length), data]);
}

// 在 map 容器消息（repeated 字段 1 = 条目）中把 key 对应的值换成新属性；
// 没有该 key 时追加一条。条目结构：字段 1 = key，字段 2 = 属性消息。
function setMapValue(container, key, attrBytes) {
  const fields = splitFields(container);
  const parts = [];
  let done = false;
  for (const f of fields) {
    if (!done && f.no === 1 && f.wire === 2) {
      const entry = container.subarray(f.payloadStart, f.payloadEnd);
      const entryFields = splitFields(entry);
      const keyField = entryFields.find(function (e) { return e.no === 1 && e.wire === 2; });
      if (keyField && bytesToText(entry.subarray(keyField.payloadStart, keyField.payloadEnd)) === key) {
        parts.push(wrapField(1, joinBytes([keyField.raw, wrapField(2, attrBytes)])));
        done = true;
        continue;
      }
    }
    parts.push(f.raw);
  }
  if (!done) {
    const entry = joinBytes([wrapField(1, textToBytes(key)), wrapField(2, attrBytes)]);
    parts.push(wrapField(1, entry));
  }
  return joinBytes(parts);
}

// 沿字段号路径逐层下钻，找到目标子消息后用 fn 改写，再逐层重组。
// path 中间层取第一个匹配的长度型字段；任一层缺失即抛错，由调用方放行。
function rewriteAtPath(buf, path, fn) {
  if (path.length === 0) return fn(buf);
  const no = path[0];
  const fields = splitFields(buf);
  const parts = [];
  let hit = false;
  for (const f of fields) {
    if (!hit && f.no === no && f.wire === 2) {
      const inner = buf.subarray(f.payloadStart, f.payloadEnd);
      parts.push(wrapField(no, rewriteAtPath(inner, path.slice(1), fn)));
      hit = true;
    } else {
      parts.push(f.raw);
    }
  }
  if (!hit) throw new Error("path field " + no + " not found");
  return joinBytes(parts);
}

// 要改写的账户属性（产品状态类，依据见仓库说明）：
// 字符串型：产品类型 / 目录 / 展示名 / 播放许可 / 计费产品串
// 布尔型：关广告、关强制随机与选播随机，开按需点播、离线与 UCS 产品状态开关
const STRING_ATTRS = {
  "type": "premium",
  "catalogue": "premium",
  "name": "Spotify Premium",
  "player-license": "premium",
  "financial-product": "pr:premium,tc:0"
};
const BOOL_ATTRS = {
  "ads": false,
  "shuffle": false,
  "pick-and-shuffle": false,
  "social-session-free-tier": false,
  "on-demand": true,
  "offline": true,
  "libspotify": true,
  "com.spotify.madprops.use.ucs.product.state": true,
  "com.spotify.madprops.delivered.by.ucs": true
};

function patchAttributes(container) {
  let out = container;
  for (const k of Object.keys(STRING_ATTRS)) out = setMapValue(out, k, encodeAttribute(STRING_ATTRS[k]));
  for (const k of Object.keys(BOOL_ATTRS)) out = setMapValue(out, k, encodeAttribute(BOOL_ATTRS[k]));
  return out;
}

// ---------- 入口 ----------

(function main() {
  try {
    const status = typeof $response.status !== "undefined" ? $response.status : $response.statusCode;
    if (status !== 200) return $done({});
    if (($request.method || "").toUpperCase() !== "POST") return $done({});

    let body = $response.body;
    if (!body) return $done({});
    const bytes = body instanceof Uint8Array ? body : new Uint8Array(body);
    if (bytes.length === 0) return $done({});

    const url = $request.url || "";
    let out;
    if (url.indexOf("user-customization-service/v1/customize") !== -1) {
      // UcsResponseWrapper: 1=success(UcsResponse) -> 3=accountAttributesSuccess
      out = rewriteAtPath(bytes, [1, 3], patchAttributes);
    } else if (url.indexOf("bootstrap/v1/bootstrap") !== -1) {
      // BootstrapResponse: 2=ucsResponseV0 -> 1=success -> 1=customization
      //   -> 1=success(UcsResponse) -> 3=accountAttributesSuccess
      out = rewriteAtPath(bytes, [2, 1, 1, 1, 3], patchAttributes);
    } else {
      return $done({});
    }
    $done({ body: out });
  } catch (e) {
    $done({});
  }
})();
