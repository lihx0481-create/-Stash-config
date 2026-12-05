# 🚀 Zika Nexus · Stash 配置中心

Zika 自维护的 Stash 配置、复写、规则集与网络检测工具集合。

![](https://img.shields.io/github/stars/lihx0481-create/-Stash-config?style=flat) ![](https://img.shields.io/github/forks/lihx0481-create/-Stash-config?style=flat) ![](https://img.shields.io/github/last-commit/lihx0481-create/-Stash-config?style=flat) ![](https://img.shields.io/github/license/lihx0481-create/-Stash-config?style=flat)

![Stash Network Diagnostic](https://raw.githubusercontent.com/lihx0481-create/-Stash-config/main/copy_DBB6470D-277A-44D3-9CDD-8EDCC0AC8DFC.GIF)

---

## 📦 配置文件

### 📡 订阅版 · Stash 5.1.0

[![一键导入 Stash](https://img.shields.io/badge/一键导入%20Stash-订阅版-5865F2?style=for-the-badge)](https://link.stash.ws/install-config/raw.githubusercontent.com/lihx0481-create/-Stash-config/main/Zika-Network-Stash-5.1.0.yaml)

> 填入自己的订阅链接即可使用；按服务分流，并按国家地区自动分组，DNS 为 follow-rule 真防泄漏设计。

### 🖥️ 手动版 · Stash 5.1.0

[![一键导入 Stash](https://img.shields.io/badge/一键导入%20Stash-手动版-5865F2?style=for-the-badge)](https://link.stash.ws/install-config/raw.githubusercontent.com/lihx0481-create/-Stash-config/main/Zika-Network-Stash-5.1.0-Manual.yaml)

> 在配置文件里手动填写自己的节点（适合自建节点），不使用订阅、不使用国家策略组。

---

## ✨ 通用特性

- 🇨🇳 中国大陆直连
- 🌎 国际服务分流
- 🍎 Apple / APNs 兼容
- 🌐 DNS 分流与防泄漏
- 🚫 QUIC 控制
- 📊 网络检测 Tiles

## 🚫 去广告

- **Stash 复写**：[🇨🇳 国内媒体去广告](https://github.com/lihx0481-create/-Stash-config/tree/main/Stash/%E5%8E%BB%E5%B9%BF%E5%91%8A) —— 覆盖 20+ 国产 App（抖音、微信、淘宝、哔哩哔哩等）

## 🌐 网络检测

- 🧠 **DNS 泄漏**：[DNS Leak Test](https://dnsleaktest.com/)
- 🛡️ **WebRTC 泄漏**：[BrowserLeaks WebRTC Test](https://browserleaks.com/webrtc)

---

## 🧩 Zika 自维护原则

- 自己维护，自己测试
- 不伪造检测结果，不隐藏未知问题
- 规则尽量针对实际请求编写
- 保持配置结构清晰

## ⚠️ 面板真实性说明

本项目只显示实际请求、实际检测以及实际存在的数据。

- DNS 查询成功 ≠ DNS 无泄漏
- WebRTC 服务可访问 ≠ WebRTC 无泄漏

因此 DNS 和 WebRTC 检测均保留「手动检测」方式。无法可靠检测的项目不会伪造结果。

检测结果受当前网络、节点、DNS 和目标服务器影响，仅代表检测时的实际状态。

---

## 📌 更新记录

### 2026-12-05 · Stash 5.1.0

- 整套配置重构上线（订阅版＋手动版）
- DNS 改 follow-rule 真防泄漏设计
- 订阅版新增国家地区分组

持续维护中：

- Stash 配置（订阅版 / 手动版）
- 去广告复写与规则集
- 国内软件分流
- DNS / WebRTC 检测工具
