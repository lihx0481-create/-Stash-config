// Bilibili 直播间网页画质脚本（Zika 自维护）
// 作用于直播间网页版页面（live.bilibili.com/<房间号>）的 HTML 响应：
// 在页面 </body> 前注入一小段页面脚本，等网页播放器就绪后，把画质
// 切到可选列表里的最高一档。播放器不存在、画质列表为空或已经是
// 最高画质时不做任何改动；响应不是 HTML、页面结构对不上或已经
// 注入过时一律原样放行，不碰直播流地址与房间数据本身。

"use strict";

// 注入到页面里执行的代码：轮询等待播放器出现，最多等约 10 秒；
// 拿到画质候选列表后只切一次，随后停止轮询。
const PAGE_SNIPPET = `<script id="zika-bili-live-quality">
(function () {
  var tries = 0;
  var timer = setInterval(function () {
    tries += 1;
    if (tries > 100) { clearInterval(timer); return; }
    var player = window.livePlayer;
    if (!player || typeof player.getPlayerInfo !== "function" || typeof player.switchQuality !== "function") return;
    var info = null;
    try { info = player.getPlayerInfo(); } catch (e) { clearInterval(timer); return; }
    var list = info && info.qualityCandidates;
    if (!list || !list.length) { clearInterval(timer); return; }
    clearInterval(timer);
    var top = list[0];
    if (top && typeof top.qn !== "undefined" && info.quality !== top.qn) {
      try { player.switchQuality(top.qn); } catch (e) {}
    }
  }, 100);
})();
</script>`;

(function main() {
  try {
    const url = ($request && $request.url) || "";
    if (!/^https:\/\/live\.bilibili\.com\/\d+/.test(url)) return $done({});
    if (typeof $response === "undefined" || !$response) return $done({});

    const headers = $response.headers || {};
    let contentType = "";
    for (const key of Object.keys(headers)) {
      if (key.toLowerCase() === "content-type") {
        contentType = String(headers[key]);
        break;
      }
    }
    if (contentType.indexOf("text/html") === -1) return $done({});

    let body = $response.body;
    if (typeof body !== "string") {
      // 二进制形态的 body 尝试按 UTF-8 解码，解不了就放行
      if (body && typeof TextDecoder !== "undefined") {
        try {
          body = new TextDecoder("utf-8").decode(new Uint8Array(body));
        } catch (e) {
          return $done({});
        }
      } else {
        return $done({});
      }
    }
    if (!body) return $done({});

    // 幂等：已经注入过就不再重复注入
    if (body.indexOf("zika-bili-live-quality") !== -1) return $done({});

    const idx = body.toLowerCase().lastIndexOf("</body>");
    if (idx === -1) return $done({});

    $done({ body: body.slice(0, idx) + PAGE_SNIPPET + "\n" + body.slice(idx) });
  } catch (e) {
    $done({});
  }
})();
