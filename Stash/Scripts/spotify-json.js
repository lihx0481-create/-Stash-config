// Spotify 艺人/专辑页请求改写（Zika 自维护）
// artistview 与 album-entity-view 接口按 platform 参数区分客户端形态：
// iphone 形态下列表带 Premium 限制展示，改成 ipad 形态后按完整列表
// 返回。顺带去掉显式 :443 端口后缀，统一成默认端口写法。
// URL 不含待改内容时原样放行。

"use strict";

(function main() {
  try {
    const url = $request.url || "";
    let next = url;
    if (next.indexOf(".com:443/") !== -1) next = next.replace(".com:443/", ".com/");
    if (next.indexOf("platform=iphone") !== -1) next = next.replace("platform=iphone", "platform=ipad");
    if (next !== url) $done({ url: next });
    else $done({});
  } catch (e) {
    $done({});
  }
})();
