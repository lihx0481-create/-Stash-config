// Instagram 信息流广告过滤（Zika 自维护）
// 机制：Instagram 的广告与正常内容混在同一个接口响应里下发，
// 广告条目带有明确的广告标记字段。本脚本递归遍历响应 JSON 中
// 的数组，剔除带广告标记的条目（信息流、Reels、快拍同理），
// 其余内容原样保留。响应不是 JSON（二进制格式）或没有命中
// 任何广告时，原文直接放行，不做任何改动。

(function () {
  var body = $response.body;
  if (!body) { $done({}); return; }

  var data;
  try { data = JSON.parse(body); } catch (e) { $done({}); return; }

  var removed = 0;

  function isAdItem(o) {
    if (!o || typeof o !== "object") return false;
    if (o.ad_id !== undefined && o.ad_id !== null && o.ad_id !== "") return true;
    if (o.is_sponsored === true) return true;
    if (o.is_ad === true) return true;
    // GraphQL 时间线条目：node 里挂 ad 对象即广告
    if (o.node && typeof o.node === "object") {
      if (o.node.ad && typeof o.node.ad === "object") return true;
      if (o.node.is_sponsored === true) return true;
    }
    return false;
  }

  function walk(node) {
    if (Array.isArray(node)) {
      var kept = [];
      for (var i = 0; i < node.length; i++) {
        var el = node[i];
        if (isAdItem(el)) { removed++; continue; }
        kept.push(walk(el));
      }
      return kept;
    }
    if (node && typeof node === "object") {
      var out = {};
      for (var k in node) out[k] = walk(node[k]);
      return out;
    }
    return node;
  }

  var cleaned = walk(data);
  if (removed === 0) { $done({}); return; }
  $done({ body: JSON.stringify(cleaned) });
})();
