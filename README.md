<div align="center">

# 🚀 Zika Nexus · Stash 配置中心

Zika 自维护的 Stash 配置模板、分流规则集、去广告覆写与网络检测面板集合。

![](https://img.shields.io/github/stars/lihx0481-create/-Stash-config?style=flat-square) ![](https://img.shields.io/github/forks/lihx0481-create/-Stash-config?style=flat-square) ![](https://img.shields.io/github/last-commit/lihx0481-create/-Stash-config?style=flat-square) ![](https://img.shields.io/github/license/lihx0481-create/-Stash-config?style=flat-square)

![Stash Network Diagnostic](https://raw.githubusercontent.com/lihx0481-create/-Stash-config/main/copy_DBB6470D-277A-44D3-9CDD-8EDCC0AC8DFC.GIF)

</div>

<div align="center">

[📦 配置文件](#-配置文件) · [✨ 通用特性](#-通用特性) · [📊 面板](#-面板) · [🧭 分流规则集](#-分流规则集) · [🚫 去广告](#-去广告) · [📌 更新记录](#-更新记录) · [🧩 Zika 自维护原则](#-zika-自维护原则)

</div>

---

## 📦 配置文件

### 📡 订阅版 · Stash 5.1.0

填入自己的订阅链接即可使用；按服务分流，并按国家地区自动分组，DNS 为 follow-rule 真防泄漏设计。

👉 [**一键导入**](https://link.stash.ws/install-config/raw.githubusercontent.com/lihx0481-create/-Stash-config/main/Zika-Network-Stash-5.1.0.yaml)

### 🖥️ 手动版 · Stash 5.1.0

在配置文件里手动填写自己的节点（适合自建节点），不使用订阅、不使用国家策略组。

👉 [**一键导入**](https://link.stash.ws/install-config/raw.githubusercontent.com/lihx0481-create/-Stash-config/main/Zika-Network-Stash-5.1.0-Manual.yaml)

---

## ✨ 通用特性

`🇨🇳 中国大陆域名与 IP 直连` · `🌎 国际服务分流` · `🍎 Apple 服务与 APNs 推送分流` · `🌐 DNS 分流与防泄漏（follow-rule）` · `🚫 QUIC 拦截（非国内 UDP 443 默认 REJECT）` · `📊 网络检测面板（Zika Panel）`

---

## 📊 面板

Zika 的 Stash 折叠面板 · 第三方服务可用性检测，适配 Stash 5.1.0。检测均走当前代理出口、按正在使用的节点实时判断，结果反映出口视角；每个格子独立检测，单个失败不影响其他格子；点击格子可跳转对应服务，IP 健康格子点击跳转 IPPure 深查。

格子：出口信息、DNS 检测、IP 健康、ChatGPT、Claude、Gemini、Netflix、YouTube、Disney+、TikTok、Instagram

- 📥 **面板地址**：[Zika-Panel.yaml](https://raw.githubusercontent.com/lihx0481-create/-Stash-config/main/Stash/Zika-Panel.yaml)
- 安装方式：打开 Stash → 第三方服务（折叠面板）→ 通过 URL 安装，粘贴上面的地址即可。

**配套检测链接**

- 🧠 **DNS 泄漏**：[DNS Leak Test](https://dnsleaktest.com/)
- 🛡️ **WebRTC 泄漏**：[BrowserLeaks WebRTC Test](https://browserleaks.com/webrtc)
- 🩺 **节点健康**：[IPPure](https://ippure.com)

<details>
<summary><strong>面板真实性说明（点开看）</strong></summary>

<br>

本项目只显示实际请求、实际检测以及实际存在的数据。

- DNS 查询成功 ≠ DNS 无泄漏
- WebRTC 服务可访问 ≠ WebRTC 无泄漏

因此 DNS 和 WebRTC 检测均保留「手动检测」方式。无法可靠检测的项目不会伪造结果。

检测结果受当前网络、节点、DNS 和目标服务器影响，仅代表检测时的实际状态。

</details>

---

## 🧭 分流规则集

Zika 自维护的分流规则集共 31 份，存放在 `Stash/Rules/`，均为从自有配置、上游原始数据与官方域名自行筛选整理，引用时在配置里以 rule-providers 指向本仓库地址即可。

<details>
<summary><strong>🌍 国外服务（19 个）</strong></summary>

<br>

**Meta** · 557 条<br>
[Meta.list](https://github.com/lihx0481-create/-Stash-config/blob/main/Stash/Rules/Meta.list) · [MetaIP.list](https://github.com/lihx0481-create/-Stash-config/blob/main/Stash/Rules/MetaIP.list)（81 条）

**Google** · 1,086 条<br>
[Google.list](https://github.com/lihx0481-create/-Stash-config/blob/main/Stash/Rules/Google.list) · [GoogleIP.list](https://github.com/lihx0481-create/-Stash-config/blob/main/Stash/Rules/GoogleIP.list)（68 条）

**AI** · 223 条<br>
[AI.list](https://github.com/lihx0481-create/-Stash-config/blob/main/Stash/Rules/AI.list) · [OpenAI.list](https://github.com/lihx0481-create/-Stash-config/blob/main/Stash/Rules/OpenAI.list)（28 条） · [Claude.list](https://github.com/lihx0481-create/-Stash-config/blob/main/Stash/Rules/Claude.list)（21 条）

**流媒体**<br>
[YouTube.list](https://github.com/lihx0481-create/-Stash-config/blob/main/Stash/Rules/YouTube.list)（178 条） · [Netflix.list](https://github.com/lihx0481-create/-Stash-config/blob/main/Stash/Rules/Netflix.list)（23 条） · [DisneyPlus.list](https://github.com/lihx0481-create/-Stash-config/blob/main/Stash/Rules/DisneyPlus.list)（224 条） · [TikTok.list](https://github.com/lihx0481-create/-Stash-config/blob/main/Stash/Rules/TikTok.list)（40 条）

**社交与工具**<br>
[Telegram.list](https://github.com/lihx0481-create/-Stash-config/blob/main/Stash/Rules/Telegram.list)（21 条） · [TelegramIP.list](https://github.com/lihx0481-create/-Stash-config/blob/main/Stash/Rules/TelegramIP.list)（12 条） · [Github.list](https://github.com/lihx0481-create/-Stash-config/blob/main/Stash/Rules/Github.list)（66 条）

**系统与平台**<br>
[Apple.list](https://github.com/lihx0481-create/-Stash-config/blob/main/Stash/Rules/Apple.list)（1,672 条） · [Microsoft.list](https://github.com/lihx0481-create/-Stash-config/blob/main/Stash/Rules/Microsoft.list)（758 条） · [Steam.list](https://github.com/lihx0481-create/-Stash-config/blob/main/Stash/Rules/Steam.list)（61 条）

**支付与加密**<br>
[PayPal.list](https://github.com/lihx0481-create/-Stash-config/blob/main/Stash/Rules/PayPal.list)（245 条） · [Crypto.list](https://github.com/lihx0481-create/-Stash-config/blob/main/Stash/Rules/Crypto.list)（247 条）

</details>

<details>
<summary><strong>🇨🇳 国内直连（8 个）</strong></summary>

<br>

**国内域名与 IP**<br>
[ChinaDomain.list](https://github.com/lihx0481-create/-Stash-config/blob/main/Stash/Rules/ChinaDomain.list)（128 条，精简版） · [ChinaIP.list](https://github.com/lihx0481-create/-Stash-config/blob/main/Stash/Rules/ChinaIP.list)（5,402 条） · [Douyin.list](https://github.com/lihx0481-create/-Stash-config/blob/main/Stash/Rules/Douyin.list)（81 条）

**国内分区**<br>
[AppleCN.list](https://github.com/lihx0481-create/-Stash-config/blob/main/Stash/Rules/AppleCN.list)（302 条） · [MicrosoftCN.list](https://github.com/lihx0481-create/-Stash-config/blob/main/Stash/Rules/MicrosoftCN.list)（189 条） · [SteamCN.list](https://github.com/lihx0481-create/-Stash-config/blob/main/Stash/Rules/SteamCN.list)（19 条）

**局域网**<br>
[LanDomain.list](https://github.com/lihx0481-create/-Stash-config/blob/main/Stash/Rules/LanDomain.list)（132 条） · [LanIP.list](https://github.com/lihx0481-create/-Stash-config/blob/main/Stash/Rules/LanIP.list)（28 条）

</details>

<details>
<summary><strong>🧰 基础与兜底（4 个）</strong></summary>

<br>

[Global.list](https://github.com/lihx0481-create/-Stash-config/blob/main/Stash/Rules/Global.list)（27,249 条，国外兜底） · [HTTPDNS.list](https://github.com/lihx0481-create/-Stash-config/blob/main/Stash/Rules/HTTPDNS.list)（14 条） · [APNs.list](https://github.com/lihx0481-create/-Stash-config/blob/main/Stash/Rules/APNs.list)（3 条） · [AntiADSupplement.list](https://github.com/lihx0481-create/-Stash-config/blob/main/Stash/Rules/AntiADSupplement.list)（13 条，去广告自维护补充）

</details>

---

## 🚫 去广告

以下为 Zika 自维护的去广告覆写，按分类折叠，点击分类展开，点「一键导入」即可直接装进 Stash：

<details>
<summary><strong>🎬 视频娱乐（11 个）</strong></summary>

<br>

**哔哩哔哩** · [**一键导入**](https://link.stash.ws/install-override/raw.githubusercontent.com/lihx0481-create/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/Bilibili-No-Ads-Zika-2026.stoverride)<br>
Zika Bilibili 去广告：开屏广告、首页推荐广告、首页 Banner、直播间 Banner、商品悬浮窗等

**🥝 爱奇艺** · [**一键导入**](https://link.stash.ws/install-override/raw.githubusercontent.com/lihx0481-create/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/IQiyi-No-Ads.stoverride)<br>
移除爱奇艺 App 可直接拦截的开屏相关、信息流、贴片、Banner、弹窗及广告请求

**▶️ 优酷** · [**一键导入**](https://link.stash.ws/install-override/raw.githubusercontent.com/lihx0481-create/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/Youku-No-Ads.stoverride)<br>
移除优酷 App 开屏、信息流、贴片、Banner、弹窗及广告资源

**🎬 腾讯视频** · [**一键导入**](https://link.stash.ws/install-override/raw.githubusercontent.com/lihx0481-create/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/TencentVideo-No-Ads-Zika.stoverride)<br>
Zika 自维护的腾讯视频去广告规则

**🍅 红果短剧** · [**一键导入**](https://link.stash.ws/install-override/raw.githubusercontent.com/lihx0481-create/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/RedFruit-No-Ads-Zika-2026.stoverride)<br>
Zika 自维护的红果短剧广告过滤规则｜开屏、插播、全屏、信息流及广告回传｜2026

**🎵 抖音** · [**一键导入**](https://link.stash.ws/install-override/raw.githubusercontent.com/lihx0481-create/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/Douyin-No-Ads-Zika.stoverride)<br>
Zika 自维护的抖音去广告规则

**⚡ 快手** · [**一键导入**](https://link.stash.ws/install-override/raw.githubusercontent.com/lihx0481-create/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/Kuaishou-No-Ads-Zika.stoverride)<br>
Zika 自维护的快手去广告规则，拦截明确广告请求及广告素材，避免影响正常视频、直播与内容加载

**🐯 虎牙直播** · [**一键导入**](https://link.stash.ws/install-override/raw.githubusercontent.com/lihx0481-create/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/Huya-No-Ads-Zika-2026.stoverride)<br>
Zika 自维护的虎牙直播去广告规则，拦截已确认的广告域、广告素材接口与广告监测上报，不处理拉流与业务接口

**🐟 斗鱼** · [**一键导入**](https://link.stash.ws/install-override/raw.githubusercontent.com/lihx0481-create/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/Douyu-No-Ads-Zika-2026.stoverride)<br>
Zika 自维护的斗鱼去广告规则，针对优量汇 SDK 投放通道，不处理斗鱼业务接口

**▶️ YouTube** · [**一键导入**](https://link.stash.ws/install-override/raw.githubusercontent.com/lihx0481-create/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/YouTube-No-Ads-Zika-2026.stoverride)<br>
Zika 自维护的 YouTube 去广告覆写：脚本按 youtubei 接口的 protobuf 消息结构解码响应，清除播放器广告投放与广告槽、信息流与搜索与 Shorts 中的广告条目，并拦截广告统计回传与 initplayback 广告请求。参数全部显式写死：blockUpload、blockImmersive、blockShorts 均为 false，不隐藏任何按钮；captionLang、lyricLang 为 zh-Hans，字幕自动译简中。不做域名级拦截

**🎮 Twitch** · [**一键导入**](https://link.stash.ws/install-override/raw.githubusercontent.com/lihx0481-create/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/Twitch-No-Ads-Zika-2026.stoverride)<br>
Zika 自维护的 Twitch 去广告规则（域名版），只处理显示类广告边缘域；直播流内缝合广告网络层不可拦截


</details>

<details>
<summary><strong>🎵 音乐（3 个）</strong></summary>

<br>

**🎵 网易云音乐** · [**一键导入**](https://link.stash.ws/install-override/raw.githubusercontent.com/lihx0481-create/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/NeteaseCloudMusic-No-Ads-Zika.stoverride)<br>
Zika 自维护的网易云音乐广告拦截规则

**🥤 汽水音乐** · [**一键导入**](https://link.stash.ws/install-override/raw.githubusercontent.com/lihx0481-create/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/Qishui-No-Ads-Zika-2026.stoverride)<br>
Zika 汽水音乐去广告：视频广告、通用广告、广告弹窗、我的页面推广、热门搜索等

**🎧 Spotify** · [**一键导入**](https://link.stash.ws/install-override/raw.githubusercontent.com/lihx0481-create/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/Spotify-No-Ads-Zika-2026.stoverride)<br>
Zika 自维护。部分解锁 Premium + 去广告：改写账户属性、过滤信息流广告段、拦截广告投放与追踪接口；音质「超高」不支持


</details>

<details>
<summary><strong>💬 社交资讯（13 个）</strong></summary>

<br>

**📕 小红书** · [**一键导入**](https://link.stash.ws/install-override/raw.githubusercontent.com/lihx0481-create/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/XiaoHongShu-No-Ads-Zika-2026.stoverride)<br>
Zika 自维护的小红书去广告规则｜开屏优先

**🟥 微博** · [**一键导入**](https://link.stash.ws/install-override/raw.githubusercontent.com/lihx0481-create/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/Weibo-No-Ads-Zika-2026.stoverride)<br>
Zika 自维护的微博 2026 去广告规则｜开屏优先

**🟦 知乎** · [**一键导入**](https://link.stash.ws/install-override/raw.githubusercontent.com/lihx0481-create/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/Zhihu-No-Ads-Zika-2026.stoverride)<br>
Zika 自维护的知乎去广告规则｜开屏优先

**📰 今日头条** · [**一键导入**](https://link.stash.ws/install-override/raw.githubusercontent.com/lihx0481-create/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/Toutiao-No-Ads-Zika.stoverride)<br>
Zika 自维护的今日头条广告拦截规则

**📰 网易新闻** · [**一键导入**](https://link.stash.ws/install-override/raw.githubusercontent.com/lihx0481-create/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/NeteaseNews-No-Ads-Zika.stoverride)<br>
Zika 自维护的网易新闻去广告规则，拦截已识别的广告投放请求，尽量避免影响新闻、视频及正常内容加载

**🏮 百度贴吧** · [**一键导入**](https://link.stash.ws/install-override/raw.githubusercontent.com/lihx0481-create/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/Tieba-No-Ads-Zika.stoverride)<br>
Zika 自维护的百度贴吧 2026 去广告规则，优先处理开屏、Feed 广告及明确广告请求

**🎬 豆瓣** · [**一键导入**](https://link.stash.ws/install-override/raw.githubusercontent.com/lihx0481-create/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/Douban-No-Ads-Zika.stoverride)<br>
Zika 自维护的豆瓣去广告规则，拦截已确认的广告请求，尽量避免影响正常内容、评论、电影及小组功能

**💬 微信** · [**一键导入**](https://link.stash.ws/install-override/raw.githubusercontent.com/lihx0481-create/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/WeChat-Zika-2026.stoverride)<br>
Zika 自维护｜微信朋友圈与小程序广告过滤｜2026

**🆒 酷安** · [**一键导入**](https://link.stash.ws/install-override/raw.githubusercontent.com/lihx0481-create/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/Coolapk-No-Ads-Zika-2026.stoverride)<br>
Zika 自维护的酷安去广告规则，只处理联盟 SDK 的广告接口，酷安自有 API 不做处理以免影响功能

**🗡️ NGA** · [**一键导入**](https://link.stash.ws/install-override/raw.githubusercontent.com/lihx0481-create/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/NGA-No-Ads-Zika-2026.stoverride)<br>
Zika 自维护的 NGA 去广告规则，只处理已有实证的联盟广告接口，论坛内容域不做处理

**💜 Soul** · [**一键导入**](https://link.stash.ws/install-override/raw.githubusercontent.com/lihx0481-create/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/Soul-No-Ads-Zika-2026.stoverride)<br>
Zika 自维护的 Soul 去广告规则，拦截已确认的 Soul 自有广告域名与广告接口，避免影响广场、聊天等正常功能

**𝕏 X** · [**一键导入**](https://link.stash.ws/install-override/raw.githubusercontent.com/lihx0481-create/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/X-No-Ads-Zika-2026.stoverride)<br>
Zika 自维护的 X 去广告规则，仅适用于浏览器 / PWA 打开的 x.com；原生 App 存在证书锁定，对其无效

**👽 Reddit** · [**一键导入**](https://link.stash.ws/install-override/raw.githubusercontent.com/lihx0481-create/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/Reddit-No-Ads-Zika-2026.stoverride)<br>
Zika 自维护的 Reddit 去广告规则，过滤经典 Listing 响应中的推广帖，并拦截第一方追踪上报


</details>

<details>
<summary><strong>🛒 购物生活（4 个）</strong></summary>

<br>

**🍔 美团** · [**一键导入**](https://link.stash.ws/install-override/raw.githubusercontent.com/lihx0481-create/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/Meituan-No-Opening-Ads.stoverride)<br>
移除美团 App 开屏、信息流、Banner、弹窗及广告资源

**🛒 京东** · [**一键导入**](https://link.stash.ws/install-override/raw.githubusercontent.com/lihx0481-create/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/JD-No-Opening-Ads.stoverride)<br>
移除京东 App 已确认的广告、开屏及营销请求，尽量避免影响正常功能

**🛍️ 淘宝** · [**一键导入**](https://link.stash.ws/install-override/raw.githubusercontent.com/lihx0481-create/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/Taobao-No-Ads.stoverride)<br>
移除淘宝 App 开屏、信息流、弹窗及广告请求

**🛍️ 拼多多** · [**一键导入**](https://link.stash.ws/install-override/raw.githubusercontent.com/lihx0481-create/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/Pinduoduo-No-Ads.stoverride)<br>
移除拼多多 App 可直接拦截的广告请求


</details>

<details>
<summary><strong>🧰 工具（2 个）</strong></summary>

<br>

**☁️ 百度网盘** · [**一键导入**](https://link.stash.ws/install-override/raw.githubusercontent.com/lihx0481-create/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/BaiduNetDisk-No-Ads-Zika.stoverride)<br>
Zika 自维护的百度网盘去广告规则｜2026

**📍 高德地图** · [**一键导入**](https://link.stash.ws/install-override/raw.githubusercontent.com/lihx0481-create/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/Amap-No-Ads-Zika-2026.stoverride)<br>
Zika 自维护的高德地图推广内容过滤规则｜2026


</details>

---

## 📌 更新记录

### 2026-12-06 · Spotify 覆写对齐重建

- Spotify 覆写的配置改写脚本按实测有效的处理方式整体对齐重建：改写范围从 bootstrap/customize 扩展到 remote-config 与 nebula 两个配置刷新接口，四个接口统一由同一脚本按路径分路处理；配置改写改为整份 Premium 配置快照替换（按客户端版本自动选档），并同步修正账户属性表
- 覆写绑定逐项对齐：补齐配置刷新接口的脚本绑定，修正一条删请求头规则的尾部锚点，信息流脚本的匹配形态同步对齐
- 脚本文件改用新文件名（-v3），避免 Stash 的脚本缓存继续使用旧版

### 2026-12-06 · Spotify / YouTube 脚本重做

- Spotify 与 YouTube 两个覆写的脚本按实测有效的处理方式重做：Spotify 账户属性改写改为按 protobuf 消息结构解码后写入完整 Premium 属性键集（含动态生成的订阅到期日）；YouTube 改为按 protobuf 结构解码 youtubei 响应，清除播放器广告投放与广告槽、信息流与搜索与 Shorts 中的广告条目
- 两个覆写的脚本文件均改用新文件名（-v2），避免 Stash 的脚本缓存继续使用旧版
- YouTube 参数不变：blockUpload、blockImmersive、blockShorts 均为 false，字幕自动译简中

### 2026-12-06 · YouTube 覆写升级

- YouTube 覆写由播放器 jq 版升级为全接口脚本版：自写脚本改写 youtubei 八类接口（browse / next / player / search / reel / guide / get_setting / get_watch）的 JSON 响应，删除广告字段与广告渲染节点，拦截广告统计回传与 initplayback 广告请求，字幕自动译简中
- 全部参数显式写死：blockUpload、blockImmersive、blockShorts 均为 false，不隐藏任何按钮
- 脚本自托管于 Stash/Scripts/（youtube-remove-ads）

### 2026-12-06 · Bilibili 脚本自托管

- Bilibili 覆写的直播间网页脚本改为自写并自托管于 Stash/Scripts/（bilibili-live）：直播间网页版自动切最高画质，覆写不再依赖任何外部脚本

### 2026-12-06 · Spotify 覆写升级

- Spotify 覆写由域名版升级为部分解锁 Premium + 去广告：自写脚本改写 bootstrap/customize 账户属性，过滤首页/搜索/滚动流广告段，新增 Premium 校验拦截与 QUIC 拦截
- 脚本自托管于 Stash/Scripts/（spotify-proto / spotify-feed / spotify-gabo / spotify-json）

### 2026-12-05 · Stash 5.1.0

- 整套配置重构上线（订阅版＋手动版）
- DNS 改 follow-rule 真防泄漏设计
- 订阅版新增国家地区分组
- Zika 的折叠面板 Zika Panel 上线（出口信息、DNS 检测、IP 健康与第三方服务可用性检测）
- 自建分流规则集 31 份上线（Stash/Rules/）

### 2026-12-05 · 去广告覆写修复与扩充

- 修复 21 个已有覆写的 MITM 配套问题：补齐 http.mitm 名单、纠正 mitm 位置与格式、清理重复与冗余规则
- 新增 10 个覆写：虎牙、斗鱼、酷安、NGA、Soul、YouTube、X、Reddit、Spotify、Twitch
- 覆写总数增至 33 个

持续维护中：

- Stash 配置（订阅版 / 手动版）
- 去广告复写（33 个）
- 国内流量直连分流（两份配置内置规则）
- 检测链接整理（DNS / WebRTC / 节点健康，均为外部站点）

---

## 🧩 Zika 自维护原则

- 自己维护，自己测试
- 不伪造检测结果，不隐藏未知问题
- 规则尽量针对实际请求编写
- 保持配置结构清晰
