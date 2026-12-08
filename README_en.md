<div align="center">

<img src="https://raw.githubusercontent.com/iZikaLi/-Stash-config/main/assets/image.GIF" width="720" alt="Zika Nexus">

![Zika Nexus · Stash Config Center](https://raw.githubusercontent.com/iZikaLi/-Stash-config/main/assets/banner-en.svg)

![](https://img.shields.io/github/stars/iZikaLi/-Stash-config?color=A16207&style=flat-square) ![](https://img.shields.io/github/forks/iZikaLi/-Stash-config?color=1E293B&style=flat-square) ![](https://img.shields.io/github/last-commit/iZikaLi/-Stash-config?color=1E293B&style=flat-square) ![](https://img.shields.io/github/license/iZikaLi/-Stash-config?color=1E293B&style=flat-square)

Stash config templates, routing rule sets, ad-blocking overrides and a network test panel, self-maintained by Zika.

[简体中文](./README.md) | English

</div>

<div align="center">

[🚀 Profiles](#-profiles) · [🚫 Ad Blocking](#-ad-blocking) · [🧭 Rule Sets](#-rule-sets) · [📊 Panel](#-panel) · [🎨 Icons](#-icons) · [📌 Changelog](#-changelog) · [📖 Notes](#-notes)

</div>

---

<div align="center">

## 🚀 Profiles

| Version | Who it's for | Get it |
| --- | --- | --- |
| 📡 Stash 5.1.0 | Paste in your own subscription link, one-tap import | 👉 [**One-tap import**](https://link.stash.ws/install-config/raw.githubusercontent.com/iZikaLi/-Stash-config/main/Zika-Network-Stash-5.1.0.yaml) |
| 🖥️ Stash 5.1.0 | Fill in your own nodes manually, one-tap import | 👉 [**One-tap import**](https://link.stash.ws/install-config/raw.githubusercontent.com/iZikaLi/-Stash-config/main/Zika-Network-Stash-5.1.0-Manual.yaml) |

---

## 🚫 Ad Blocking

Ad-blocking overrides maintained by Zika, grouped in collapsible categories. Tap a category to expand it, then tap “One-tap import” to install straight into Stash:

<details>
<summary><strong>🎬 Video & Entertainment (11)</strong></summary>

<br>

**Bilibili** · [**One-tap import**](https://link.stash.ws/install-override/raw.githubusercontent.com/iZikaLi/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/Bilibili-No-Ads-Zika-2026.stoverride)<br>
Zika's Bilibili ad blocking: splash ads, home-feed ad cards, home banners, live-room banners, product pop-ups and more

**🥝 iQIYI** · [**One-tap import**](https://link.stash.ws/install-override/raw.githubusercontent.com/iZikaLi/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/IQiyi-No-Ads.stoverride)<br>
Removes iQIYI splash, feed, pre-roll, banner and pop-up ads and the ad requests that can be blocked directly

**▶️ Youku** · [**One-tap import**](https://link.stash.ws/install-override/raw.githubusercontent.com/iZikaLi/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/Youku-No-Ads.stoverride)<br>
Removes Youku splash, feed, pre-roll, banner and pop-up ads and ad resources

**🎬 Tencent Video** · [**One-tap import**](https://link.stash.ws/install-override/raw.githubusercontent.com/iZikaLi/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/TencentVideo-No-Ads-Zika.stoverride)<br>
Tencent Video ad-blocking rules maintained by Zika

**🍅 RedFruit** · [**One-tap import**](https://link.stash.ws/install-override/raw.githubusercontent.com/iZikaLi/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/RedFruit-No-Ads-Zika-2026.stoverride)<br>
RedFruit ad filtering maintained by Zika — splash, mid-roll, full-screen and feed ads plus ad callbacks | 2026

**🎵 Douyin** · [**One-tap import**](https://link.stash.ws/install-override/raw.githubusercontent.com/iZikaLi/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/Douyin-No-Ads-Zika.stoverride)<br>
Douyin ad-blocking rules maintained by Zika

**⚡ Kuaishou** · [**One-tap import**](https://link.stash.ws/install-override/raw.githubusercontent.com/iZikaLi/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/Kuaishou-No-Ads-Zika.stoverride)<br>
Kuaishou ad-blocking rules maintained by Zika; only clear ad requests and assets are blocked, normal videos and live streams are untouched

**🐯 Huya** · [**One-tap import**](https://link.stash.ws/install-override/raw.githubusercontent.com/iZikaLi/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/Huya-No-Ads-Zika-2026.stoverride)<br>
Huya ad-blocking rules maintained by Zika; confirmed ad domains, ad-asset endpoints and ad tracking beacons are blocked, streaming and business endpoints are untouched

**🐟 Douyu** · [**One-tap import**](https://link.stash.ws/install-override/raw.githubusercontent.com/iZikaLi/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/Douyu-No-Ads-Zika-2026.stoverride)<br>
Douyu ad-blocking rules maintained by Zika, targeting the YLH SDK delivery channel; Douyu business endpoints are untouched

**▶️ YouTube** · [**One-tap import**](https://link.stash.ws/install-override/raw.githubusercontent.com/iZikaLi/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/YouTube-No-Ads-Zika-2026.stoverride)<br>
YouTube ad-blocking override maintained by Zika: clears ads from the player, feed, search and Shorts, blocks ad-stat callbacks and initplayback ad requests; hides no buttons, auto-translates captions to Simplified Chinese, no domain-level blocking

**🎮 Twitch** · [**One-tap import**](https://link.stash.ws/install-override/raw.githubusercontent.com/iZikaLi/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/Twitch-No-Ads-Zika-2026.stoverride)<br>
Twitch ad-blocking rules (domain edition) maintained by Zika; only display-ad edge domains are handled — ads stitched into the live stream cannot be blocked at the network layer

</details>

<details>
<summary><strong>🎵 Music (3)</strong></summary>

<br>

**🎵 NetEase Cloud Music** · [**One-tap import**](https://link.stash.ws/install-override/raw.githubusercontent.com/iZikaLi/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/NeteaseCloudMusic-No-Ads-Zika.stoverride)<br>
NetEase Cloud Music ad-blocking rules maintained by Zika

**🥤 Soda Music** · [**One-tap import**](https://link.stash.ws/install-override/raw.githubusercontent.com/iZikaLi/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/Qishui-No-Ads-Zika-2026.stoverride)<br>
Zika's Soda Music ad blocking: video ads, general ads, ad pop-ups, profile-page promos, hot-search promos and more

**🎧 Spotify** · [**One-tap import**](https://link.stash.ws/install-override/raw.githubusercontent.com/iZikaLi/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/Spotify-No-Ads-Zika-2026.stoverride)<br>
Maintained by Zika. Partial Premium unlock + ad blocking: rewrites account attributes, filters ad segments from the feed, blocks ad delivery and tracking endpoints; “Very High” audio quality is not supported

</details>

<details>
<summary><strong>💬 Social & News (14)</strong></summary>

<br>

**📕 Xiaohongshu** · [**One-tap import**](https://link.stash.ws/install-override/raw.githubusercontent.com/iZikaLi/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/XiaoHongShu-No-Ads-Zika-2026.stoverride)<br>
Xiaohongshu ad-blocking rules maintained by Zika | splash ads first

**🟥 Weibo** · [**One-tap import**](https://link.stash.ws/install-override/raw.githubusercontent.com/iZikaLi/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/Weibo-No-Ads-Zika-2026.stoverride)<br>
Weibo 2026 ad-blocking rules maintained by Zika | splash ads first

**🟦 Zhihu** · [**One-tap import**](https://link.stash.ws/install-override/raw.githubusercontent.com/iZikaLi/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/Zhihu-No-Ads-Zika-2026.stoverride)<br>
Zhihu ad-blocking rules maintained by Zika | splash ads first

**📰 Toutiao** · [**One-tap import**](https://link.stash.ws/install-override/raw.githubusercontent.com/iZikaLi/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/Toutiao-No-Ads-Zika.stoverride)<br>
Toutiao ad-blocking rules maintained by Zika

**📰 NetEase News** · [**One-tap import**](https://link.stash.ws/install-override/raw.githubusercontent.com/iZikaLi/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/NeteaseNews-No-Ads-Zika.stoverride)<br>
NetEase News ad-blocking rules maintained by Zika; only identified ad-delivery requests are blocked, news and video content is untouched

**🏮 Baidu Tieba** · [**One-tap import**](https://link.stash.ws/install-override/raw.githubusercontent.com/iZikaLi/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/Tieba-No-Ads-Zika.stoverride)<br>
Baidu Tieba 2026 ad-blocking rules maintained by Zika, prioritising splash ads, feed ads and clear ad requests

**🎬 Douban** · [**One-tap import**](https://link.stash.ws/install-override/raw.githubusercontent.com/iZikaLi/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/Douban-No-Ads-Zika.stoverride)<br>
Douban ad-blocking rules maintained by Zika; only confirmed ad requests are blocked, content, comments, movies and groups are untouched

**💬 WeChat** · [**One-tap import**](https://link.stash.ws/install-override/raw.githubusercontent.com/iZikaLi/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/WeChat-Zika-2026.stoverride)<br>
Maintained by Zika | WeChat Moments and mini-program ad filtering | 2026

**🆒 Coolapk** · [**One-tap import**](https://link.stash.ws/install-override/raw.githubusercontent.com/iZikaLi/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/Coolapk-No-Ads-Zika-2026.stoverride)<br>
Coolapk ad-blocking rules maintained by Zika; only alliance-SDK ad endpoints are handled, Coolapk's own API is left alone to avoid breaking features

**🗡️ NGA** · [**One-tap import**](https://link.stash.ws/install-override/raw.githubusercontent.com/iZikaLi/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/NGA-No-Ads-Zika-2026.stoverride)<br>
NGA ad-blocking rules maintained by Zika; only proven alliance ad endpoints are handled, forum content domains are untouched

**💜 Soul** · [**One-tap import**](https://link.stash.ws/install-override/raw.githubusercontent.com/iZikaLi/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/Soul-No-Ads-Zika-2026.stoverride)<br>
Soul ad-blocking rules maintained by Zika; only confirmed first-party ad domains and endpoints are blocked, the plaza, chats and other features are untouched

**𝕏 X** · [**One-tap import**](https://link.stash.ws/install-override/raw.githubusercontent.com/iZikaLi/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/X-No-Ads-Zika-2026.stoverride)<br>
X ad-blocking rules maintained by Zika; only works for x.com opened in a browser / PWA — the native app uses certificate pinning and is not affected

**👽 Reddit** · [**One-tap import**](https://link.stash.ws/install-override/raw.githubusercontent.com/iZikaLi/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/Reddit-No-Ads-Zika-2026.stoverride)<br>
Reddit ad-blocking rules maintained by Zika; filters promoted posts from classic Listing responses and blocks first-party tracking beacons

**📷 Instagram** · [**One-tap import**](https://link.stash.ws/install-override/raw.githubusercontent.com/iZikaLi/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/Instagram-No-Ads-Zika-2026.stoverride)<br>
Instagram ad-blocking override maintained by Zika; filters ad-marked items from feed, Reels and Stories responses, passes non-JSON responses through untouched, and does no domain-level blocking

</details>

<details>
<summary><strong>🛒 Shopping & Life (4)</strong></summary>

<br>

**🍔 Meituan** · [**One-tap import**](https://link.stash.ws/install-override/raw.githubusercontent.com/iZikaLi/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/Meituan-No-Opening-Ads.stoverride)<br>
Removes Meituan splash, feed, banner and pop-up ads and ad resources

**🛒 JD** · [**One-tap import**](https://link.stash.ws/install-override/raw.githubusercontent.com/iZikaLi/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/JD-No-Opening-Ads.stoverride)<br>
Removes JD's confirmed ad, splash and marketing requests while avoiding impact on normal features

**🛍️ Taobao** · [**One-tap import**](https://link.stash.ws/install-override/raw.githubusercontent.com/iZikaLi/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/Taobao-No-Ads.stoverride)<br>
Removes Taobao splash, feed and pop-up ads and ad requests

**🛍️ Pinduoduo** · [**One-tap import**](https://link.stash.ws/install-override/raw.githubusercontent.com/iZikaLi/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/Pinduoduo-No-Ads.stoverride)<br>
Removes Pinduoduo ad requests that can be blocked directly

</details>

<details>
<summary><strong>🧰 Tools (2)</strong></summary>

<br>

**☁️ Baidu Netdisk** · [**One-tap import**](https://link.stash.ws/install-override/raw.githubusercontent.com/iZikaLi/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/BaiduNetDisk-No-Ads-Zika.stoverride)<br>
Baidu Netdisk ad-blocking rules maintained by Zika | 2026

**📍 Amap** · [**One-tap import**](https://link.stash.ws/install-override/raw.githubusercontent.com/iZikaLi/-Stash-config/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A/Amap-No-Ads-Zika-2026.stoverride)<br>
Amap promo-content filtering rules maintained by Zika | 2026

</details>

---

## 🧭 Rule Sets

Reference them with rule-providers pointing at this repository. For what each set is for and how to use it, see “Rule set notes” in [📖 Notes](#-notes) below.

<details>
<summary><strong>🌍 International services (19)</strong></summary>

<br>

**Meta** · 557 entries<br>
[Meta.list](https://github.com/iZikaLi/-Stash-config/blob/main/Stash/Rules/Meta.list) · [MetaIP.list](https://github.com/iZikaLi/-Stash-config/blob/main/Stash/Rules/MetaIP.list)(81 entries)

**Google** · 1,086 entries<br>
[Google.list](https://github.com/iZikaLi/-Stash-config/blob/main/Stash/Rules/Google.list) · [GoogleIP.list](https://github.com/iZikaLi/-Stash-config/blob/main/Stash/Rules/GoogleIP.list)(68 entries)

**AI** · 223 entries<br>
[AI.list](https://github.com/iZikaLi/-Stash-config/blob/main/Stash/Rules/AI.list) · [OpenAI.list](https://github.com/iZikaLi/-Stash-config/blob/main/Stash/Rules/OpenAI.list)(28 entries) · [Claude.list](https://github.com/iZikaLi/-Stash-config/blob/main/Stash/Rules/Claude.list)(21 entries)

**Streaming**<br>
[YouTube.list](https://github.com/iZikaLi/-Stash-config/blob/main/Stash/Rules/YouTube.list)(178 entries) · [Netflix.list](https://github.com/iZikaLi/-Stash-config/blob/main/Stash/Rules/Netflix.list)(23 entries) · [DisneyPlus.list](https://github.com/iZikaLi/-Stash-config/blob/main/Stash/Rules/DisneyPlus.list)(224 entries) · [TikTok.list](https://github.com/iZikaLi/-Stash-config/blob/main/Stash/Rules/TikTok.list)(40 entries)

**Social & tools**<br>
[Telegram.list](https://github.com/iZikaLi/-Stash-config/blob/main/Stash/Rules/Telegram.list)(21 entries) · [TelegramIP.list](https://github.com/iZikaLi/-Stash-config/blob/main/Stash/Rules/TelegramIP.list)(12 entries) · [Github.list](https://github.com/iZikaLi/-Stash-config/blob/main/Stash/Rules/Github.list)(66 entries)

**Systems & platforms**<br>
[Apple.list](https://github.com/iZikaLi/-Stash-config/blob/main/Stash/Rules/Apple.list)(1,672 entries) · [Microsoft.list](https://github.com/iZikaLi/-Stash-config/blob/main/Stash/Rules/Microsoft.list)(758 entries) · [Steam.list](https://github.com/iZikaLi/-Stash-config/blob/main/Stash/Rules/Steam.list)(61 entries)

**Payments & crypto**<br>
[PayPal.list](https://github.com/iZikaLi/-Stash-config/blob/main/Stash/Rules/PayPal.list)(245 entries) · [Crypto.list](https://github.com/iZikaLi/-Stash-config/blob/main/Stash/Rules/Crypto.list)(247 entries)

</details>

<details>
<summary><strong>🇨🇳 China direct (8)</strong></summary>

<br>

**China domains & IPs**<br>
[ChinaDomain.list](https://github.com/iZikaLi/-Stash-config/blob/main/Stash/Rules/ChinaDomain.list)(128 entries, lite edition) · [ChinaIP.list](https://github.com/iZikaLi/-Stash-config/blob/main/Stash/Rules/ChinaIP.list)(5,402 entries) · [Douyin.list](https://github.com/iZikaLi/-Stash-config/blob/main/Stash/Rules/Douyin.list)(81 entries)

**China regional**<br>
[AppleCN.list](https://github.com/iZikaLi/-Stash-config/blob/main/Stash/Rules/AppleCN.list)(302 entries) · [MicrosoftCN.list](https://github.com/iZikaLi/-Stash-config/blob/main/Stash/Rules/MicrosoftCN.list)(189 entries) · [SteamCN.list](https://github.com/iZikaLi/-Stash-config/blob/main/Stash/Rules/SteamCN.list)(19 entries)

**LAN**<br>
[LanDomain.list](https://github.com/iZikaLi/-Stash-config/blob/main/Stash/Rules/LanDomain.list)(132 entries) · [LanIP.list](https://github.com/iZikaLi/-Stash-config/blob/main/Stash/Rules/LanIP.list)(28 entries)

</details>

<details>
<summary><strong>🧰 Basics & fallback (4)</strong></summary>

<br>

[Global.list](https://github.com/iZikaLi/-Stash-config/blob/main/Stash/Rules/Global.list)(27,249 entries, international fallback) · [HTTPDNS.list](https://github.com/iZikaLi/-Stash-config/blob/main/Stash/Rules/HTTPDNS.list)(14 entries) · [APNs.list](https://github.com/iZikaLi/-Stash-config/blob/main/Stash/Rules/APNs.list)(3 entries) · [AntiADSupplement.list](https://github.com/iZikaLi/-Stash-config/blob/main/Stash/Rules/AntiADSupplement.list)(13 entries, self-maintained ad-blocking supplement)

</details>

---

## 📊 Panel

📥 **Panel file**: [Zika-Panel.yaml](https://raw.githubusercontent.com/iZikaLi/-Stash-config/main/Stash/Zika-Panel.yaml)

Install: open Stash → Third-party services (panel) → Install via URL, and paste the address above.

**Companion test links**

🧠 **DNS leak**：[DNS Leak Test](https://dnsleaktest.com/)

🛡️ **WebRTC leak**：[BrowserLeaks WebRTC Test](https://browserleaks.com/webrtc)

🩺 **Node health**：[IPPure](https://ippure.com)

---

## 🎨 Icons

A self-maintained app icon collection, 176 in total (48 square app icons + 128 transparent icons), still growing.

📥 **Icon set file**: [icons.json](https://raw.githubusercontent.com/iZikaLi/-Stash-config/main/Stash/Icons/icons.json)

Install: open Stash → Icon sets → Add icon set, and paste the address above.

---

## 📌 Changelog

### 2026-12-07 · Icon collection launch

New self-maintained icon collection (Stash/Icons/), 176 icons in total

48 square app icons covering every ad-blocking override app and common services

128 transparent icons (brand services, round flags and general line icons), adapted for light mode

icons.json provided, so the whole set imports into Stash in one tap

All 34 ad-blocking overrides and both config templates' policy groups now use the custom icons

### 2026-12-05 · Override fixes and expansion

Fixed MITM issues in 21 existing overrides: completed the http.mitm lists, corrected mitm placement and format, removed duplicates and redundancy

Added 10 overrides: Huya, Douyu, Coolapk, NGA, Soul, YouTube, X, Reddit, Spotify, Twitch

Overrides now total 33

### 2026-12-05 · Stash 5.1.0

Full config rebuild goes live (Subscription + Manual)

DNS redesigned to true leak-proof follow-rule

Subscription edition gains country/region groups

Zika Panel launches (exit info, DNS test, IP health and third-party service availability)

31 self-built routing rule sets released (Stash/Rules/)

---

## 📖 Notes

**Features**

`🇨🇳 China domains & IPs go direct` · `🌎 Per-service routing for international services` · `🍎 Apple services & APNs routing` · `🌐 Split DNS with leak protection (follow-rule)` · `🚫 QUIC blocking (non-China UDP 443 REJECT by default)` · `📊 Network test panel (Zika Panel)`

<details>
<summary><strong>Feature details (tap to expand)</strong></summary>

<br>

🇨🇳 China domains & IPs go direct: mainland domains and IP ranges connect directly, never via proxy nodes

🌎 Per-service routing: international services are grouped per service, each with its own exit policy

🍎 Apple services & APNs: Apple services and system push are routed separately, so push never breaks

🌐 Split DNS with leak protection (follow-rule): DNS follows the routing rules — China domains resolve with China resolvers, international domains with international resolvers, never through the local carrier's DNS

🚫 QUIC blocking: non-China UDP 443 is REJECT by default, so QUIC traffic cannot bypass the routing rules

📊 Network test panel (Zika Panel): a collapsible panel that tests the current exit and third-party service availability in real time

</details>

**Profile notes**

Subscription: paste in your own subscription link and go; per-service routing with automatic country/region groups and true leak-proof follow-rule DNS. For people who already have a subscription and want to import and use it right away.

Manual: fill your own nodes into the config file (suited to self-hosted nodes); no subscription and no country groups. Node details live in the file itself — for people with fixed nodes who don't want to depend on a subscription link.

Both versions share the same routing rules and leak-proof DNS design; they differ only in where the nodes come from.

**Rule set notes**

The 31 routing rule sets maintained by Zika live in `Stash/Rules/`, curated from her own configs, upstream raw data and official domains: 19 international services (Meta and Google are full editions, each with a domain and an IP set), 8 China-direct sets and 4 basics & fallback sets. Content comes from only three sources: lists already in her own configs, upstream raw data (MetaCubeX geosite / geoip) screened by hand, and official service domains.

They all work the same way: reference them with rule-providers in a config and attach them to a policy group — international services to a proxy exit, China sets to DIRECT, ad sets to REJECT. What each set is for:

<details>
<summary><strong>Every rule set explained (tap to expand)</strong></summary>

<br>

**International services (19)**

**Meta.list**: the Meta family (Facebook, Instagram, WhatsApp and more); use together with MetaIP

**MetaIP.list**: Meta IP ranges, covering direct-IP access to Meta

**Google.list**: Google service domains; use together with GoogleIP

**GoogleIP.list**: Google IP ranges, companion to Google.list

**AI.list**: an AI services bundle — use this one if you don't want finer splits

**OpenAI.list**: OpenAI / ChatGPT only, for routing ChatGPT on its own

**Claude.list**: Claude only

**YouTube.list**: YouTube domains, attach to a streaming exit

**Netflix.list**: Netflix domains

**DisneyPlus.list**: Disney+ domains

**TikTok.list**: TikTok (international) domains

**Telegram.list**: Telegram domains

**TelegramIP.list**: Telegram IP ranges, companion to Telegram.list

**Github.list**: GitHub domains

**Apple.list**: Apple international service domains (App Store, iCloud and more)

**Microsoft.list**: Microsoft international service domains

**Steam.list**: Steam international domains

**PayPal.list**: PayPal domains

**Crypto.list**: cryptocurrency-related site domains

**China direct (8)**

**ChinaDomain.list**: the mainland-China domain bundle, the main direct-connection test

**ChinaIP.list**: mainland-China IP ranges, used with ChinaDomain for direct decisions

**Douyin.list**: Douyin-related domains, for direct connections

**AppleCN.list**: Apple China service domains, direct

**MicrosoftCN.list**: Microsoft China service domains, direct

**SteamCN.list**: Steam China domains, direct

**LanDomain.list**: LAN and local domains (routers, home devices), direct

**LanIP.list**: LAN IP ranges, direct

**Basics & fallback (4)**

**Global.list**: the international catch-all bundle; foreign traffic not matched earlier lands here

**HTTPDNS.list**: common HTTPDNS domains, stopping apps from bypassing routing via HTTPDNS

**APNs.list**: Apple Push (APNs) domains, keeping push routing intact

**AntiADSupplement.list**: supplementary ad domains, adding a domain-level layer on top of the overrides

</details>

**Panel notes**

Zika's collapsible Stash panel · third-party service availability tests, built for Stash 5.1.0. Tests run through the current proxy exit and judge by the node in use, so results are from the exit's point of view; every tile tests independently, tapping a tile opens its service, and the IP-health tile deep-links to IPPure.

Tiles: Exit info, DNS test, IP health, ChatGPT, Claude, Gemini, Netflix, YouTube, Disney+, TikTok, Instagram

The IP-health tile dynamically looks up the current exit IP's type and blacklist status — switch nodes and it tests the new exit. Tiles such as Disney+ and TikTok run real unlock tests, not just “does the page open”.

<details>
<summary><strong>How honest the panel is (tap to expand)</strong></summary>

<br>

This project only shows data it actually measured; nothing is faked.

A successful DNS lookup ≠ no DNS leak

A reachable WebRTC service ≠ no WebRTC leak

That is why DNS and WebRTC keep manual test links. Results depend on the current network, node, DNS and target servers, and describe the state at test time only.

</details>

**Maintenance principles**

Maintained and tested by hand: configs and rules are verified on a real device first, then published here

No faked results, no hidden unknowns: the panel only shows measured data, and anything unverified is labelled as such

Rules are written against real requests and official domains, never copied wholesale from ready-made sets

Config structure stays clear: groups and names stay readable for long-term maintenance

</div>
