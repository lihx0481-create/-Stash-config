/*
 * YouTube 去广告 · 响应处理脚本
 * 维护：zika（自维护，脚本托管于本仓库 Stash/Scripts/）
 *
 * 作用范围：youtubei.googleapis.com 的 JSON 响应
 * （browse / next / player / search / reel / guide / get_setting / get_watch）。
 *
 * 处理原则（功能安全优先）：
 *  1. 只删除广告字段与广告渲染节点，不改动正片数据；
 *  2. 响应不是合法 JSON、或结构与预期不符时，一律原样放行，绝不抛错中断；
 *  3. 本文件内所有开关的默认值均为「不屏蔽 / 不隐藏」，
 *     即使覆写未传 argument，也不会隐藏任何按钮、不会改变任何行为
 *     （字幕翻译默认 zh-Hans，仅给字幕轨地址追加 tlang 参数，不选轨不删轨）。
 *
 * 参数（由覆写 argument 显式传入，均为可选）：
 *  blockUpload    是否隐藏上传/创建按钮，默认 false
 *  blockImmersive 是否隐藏选段（Clips）入口，默认 false
 *  blockShorts    是否隐藏 Shorts 入口，默认 false
 *  captionLang    字幕自动翻译目标语言，"off" 关闭，默认 "zh-Hans"
 *  lyricLang      音乐客户端字幕轨翻译目标语言，"off" 关闭，默认 "zh-Hans"
 *  debug          是否输出调试日志，默认 false
 */

"use strict";

/* ---------- 参数 ---------- */

var DEFAULT_ARGS = {
  blockUpload: false,
  blockImmersive: false,
  blockShorts: false,
  captionLang: "zh-Hans",
  lyricLang: "zh-Hans",
  debug: false
};

function parseArgs() {
  var args = {};
  var k;
  for (k in DEFAULT_ARGS) args[k] = DEFAULT_ARGS[k];
  try {
    var raw = typeof $argument !== "undefined" ? $argument : null;
    if (raw) {
      var parsed = typeof raw === "string" ? JSON.parse(raw) : raw;
      if (parsed && typeof parsed === "object") {
        for (k in DEFAULT_ARGS) {
          var v = parsed[k];
          if (v !== undefined && v !== null && v !== "") args[k] = v;
        }
      }
    }
  } catch (e) {
    /* argument 解析失败时回落到全默认（安全侧） */
  }
  /* 布尔规范化：只有 true / "true" 才算开启，其余一律关闭 */
  ["blockUpload", "blockImmersive", "blockShorts", "debug"].forEach(function (key) {
    args[key] = args[key] === true || args[key] === "true";
  });
  return args;
}

/* ---------- 广告字段与广告渲染节点 ---------- */

/* 已实证的播放器广告字段（与本仓库旧版 jq 处理保持一致，并扩展到全部接口） */
var AD_FIELD_KEYS = {
  adPlacements: true,
  playerAds: true,
  adSlots: true,
  adBreakHeartbeatParams: true
};

/* 信息流 / 搜索 / 首页中的广告渲染节点（单键渲染对象，命中即从所在数组移除） */
var AD_RENDERER_KEYS = {
  adSlotRenderer: true,                    /* 通用广告槽 */
  promotedVideoRenderer: true,             /* 信息流推广视频 */
  compactPromotedVideoRenderer: true,      /* 紧凑推广视频 */
  promotedSparklesWebRenderer: true,       /* 搜索推广卡片 */
  promotedSparklesTextSearchRenderer: true,/* 搜索文字推广 */
  searchPyvRenderer: true,                 /* 搜索推广视频 */
  inFeedAdLayoutRenderer: true,            /* 信息流广告版式 */
  displayAdRenderer: true,                 /* 展示广告 */
  videoMastheadAdV3Renderer: true,         /* 首页顶部横幅广告 */
  brandVideoShelfRenderer: true,           /* 品牌推广货架 */
  mealbarPromoRenderer: true               /* 底部推广条 */
};

var stats = { fields: 0, renderers: 0, navItems: 0, captions: 0 };

function isPlainObject(v) {
  return v !== null && typeof v === "object" && !Array.isArray(v);
}

function adRendererKeyOf(obj) {
  var keys = Object.keys(obj);
  for (var i = 0; i < keys.length; i++) {
    if (AD_RENDERER_KEYS[keys[i]]) return keys[i];
  }
  return null;
}

/* 仅在底栏/导航子树内按 iconType 识别入口；对应开关关闭时恒返回 null */
function navKindOf(item, args) {
  var renderer = item.pivotBarItemRenderer || item.guideEntryRenderer || null;
  if (!isPlainObject(renderer)) return null;
  var icon = renderer.icon;
  if (!isPlainObject(icon) || typeof icon.iconType !== "string") return null;
  var t = icon.iconType;
  if (args.blockShorts && t === "SHORTS") return "shorts";
  if (args.blockUpload && (t === "ADD" || t === "ADD_VIDEO")) return "upload";
  if (args.blockImmersive && t === "CONTENT_CUT") return "immersive";
  return null;
}

function walk(node, args, depth, inNav) {
  if (depth > 80 || node === null || typeof node !== "object") return node;
  var i, key, keys;
  if (Array.isArray(node)) {
    var out = [];
    for (i = 0; i < node.length; i++) {
      var el = node[i];
      if (isPlainObject(el)) {
        if (adRendererKeyOf(el)) { stats.renderers++; continue; }
        if (inNav && navKindOf(el, args)) { stats.navItems++; continue; }
      }
      out.push(walk(el, args, depth + 1, inNav));
    }
    return out;
  }
  var result = {};
  keys = Object.keys(node);
  for (i = 0; i < keys.length; i++) {
    key = keys[i];
    if (AD_FIELD_KEYS[key]) { stats.fields++; continue; }
    var childInNav = inNav ||
      key === "pivotBarRenderer" ||
      key === "guideRenderer" ||
      key === "guideSectionRenderer";
    result[key] = walk(node[key], args, depth + 1, childInNav);
  }
  return result;
}

/* ---------- 字幕自动翻译 ---------- */

/* 给播放器字幕轨地址追加/改写 tlang 参数；只改地址，不增删字幕轨 */
function applyCaptionTranslation(root, args) {
  try {
    var lang = args.captionLang;
    try {
      if (typeof $request !== "undefined" &&
          typeof $request.body === "string" &&
          /MUSIC/i.test($request.body)) {
        lang = args.lyricLang;
      }
    } catch (e) { /* 客户端识别失败时用 captionLang */ }
    if (!lang || lang === "off") return;
    if (!isPlainObject(root) || !isPlainObject(root.captions)) return;
    var tracklist = root.captions.playerCaptionsTracklistRenderer;
    if (!isPlainObject(tracklist) || !Array.isArray(tracklist.captionTracks)) return;
    tracklist.captionTracks.forEach(function (track) {
      if (!isPlainObject(track) || typeof track.baseUrl !== "string") return;
      if (track.isTranslatable === false) return;
      if (/[?&]tlang=/.test(track.baseUrl)) {
        track.baseUrl = track.baseUrl.replace(/([?&]tlang=)[^&]*/, "$1" + encodeURIComponent(lang));
      } else {
        track.baseUrl += (track.baseUrl.indexOf("?") >= 0 ? "&" : "?") +
          "tlang=" + encodeURIComponent(lang);
      }
      stats.captions++;
    });
  } catch (e) {
    /* 字幕处理失败不影响主流程 */
  }
}

/* ---------- 主流程 ---------- */

(function main() {
  var args = parseArgs();
  try {
    var body = (typeof $response !== "undefined" && typeof $response.body === "string")
      ? $response.body : "";
    if (!body) { $done({}); return; }
    var data;
    try {
      data = JSON.parse(body);
    } catch (e) {
      $done({}); /* 非 JSON 响应（如 protobuf）原样放行 */
      return;
    }
    if (!isPlainObject(data) && !Array.isArray(data)) { $done({}); return; }
    var cleaned = walk(data, args, 0, false);
    applyCaptionTranslation(cleaned, args);
    var changed = (stats.fields + stats.renderers + stats.navItems + stats.captions) > 0;
    if (args.debug) {
      console.log("[YouTube去广告] fields=" + stats.fields +
        " renderers=" + stats.renderers +
        " navItems=" + stats.navItems +
        " captions=" + stats.captions);
    }
    if (changed) {
      $done({ body: JSON.stringify(cleaned) });
    } else {
      $done({});
    }
  } catch (e) {
    if (args.debug) console.log("[YouTube去广告] error: " + e);
    $done({}); /* 任何异常都原样放行 */
  }
})();
