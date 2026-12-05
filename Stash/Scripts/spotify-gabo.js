// Spotify gabo 事件接收接口本地应答（Zika 自维护）
// gabo-receiver-service 是播放器核心的广告/事件回传通道。请求发出前
// 直接在本地返回一个空的 200 响应，客户端视为回传成功，不再真正
// 联系服务器，广告事件不落地。

"use strict";

$done({
  response: {
    status: 200,
    headers: {
      "cache-control": "no-cache",
      "content-length": "0"
    },
    body: ""
  }
});
