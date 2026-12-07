// YouTube log_event 请求头清理（Zika 自维护）
// 机制：log_event 请求发出前删掉 content-encoding 头；本地还没有从
// config 接口缓存到 clientKey 时，再删掉 x-youtube-hot-hash-data 头
// （缓存键与响应脚本共用同一份 YouTubeConfig，平台键按 User-Agent
// 是否包含 music 区分 youtube / youtubeMusic，与响应脚本一致）。
// 请求体不读取、不改动，其余请求头原样透传。

(function () {
  var src = (typeof $request !== "undefined" && $request.headers) || {};
  var ua = src["user-agent"] !== undefined ? src["user-agent"] : src["User-Agent"] || "";
  var platformKey = String(ua).includes("music") ? "youtubeMusic" : "youtube";
  var hasKey = false;
  try {
    var raw = typeof $persistentStore !== "undefined" ? $persistentStore.read("YouTubeConfig") : null;
    if (raw) {
      var cfg = JSON.parse(raw);
      hasKey = !!(cfg && cfg[platformKey] && cfg[platformKey].clientKey);
    }
  } catch (e) {}
  var headers = {};
  Object.keys(src).forEach(function (k) {
    var lk = k.toLowerCase();
    if (lk === "content-encoding") return;
    if (lk === "x-youtube-hot-hash-data" && !hasKey) return;
    headers[k] = src[k];
  });
  $done({ headers: headers });
})();
