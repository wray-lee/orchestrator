<div align="center">

# 🧭 Orchestrator

### 全自治闭环工程主控路由（Claude Code 官方技能扩展）

**Phase -1 深度萃取 → Phase 0 规格与 DAG 工单 → Phase 1 双盲闭环执行**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Claude Code](https://img.shields.io/badge/Claude_Code-Skill-blueviolet?logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJ3aGl0ZSI+PHBhdGggZD0iTTEyIDJMMyA3djEwbDkgNSA5LTVWN2wtOS01eiIvPjwvc3ZnPg==)](https://docs.anthropic.com/en/docs/claude-code)
[![基于 mattpocock-skills](https://img.shields.io/badge/mattpocock--skills-%E6%B7%B1%E5%BA%A6%E9%9B%86%E6%88%90-blue)](https://github.com/mattpocock)
[![通过 bunx 安装](https://img.shields.io/badge/%E5%AE%89%E8%A3%85%E6%96%B9%E5%BC%8F-bunx_|_npx-success?logo=bun)](https://bun.sh)
[![Platform](https://img.shields.io/badge/Platform-Win%20%7C%20Mac%20%7C%20Linux-brightgreen)]()

<br/>

**[English](README.md)** | **[简体中文](README.zh-CN.md)** | **[日本語](README.ja.md)**

<br/>

<p align="center">
  <img src="assets/orchestrator-standard.svg" alt="Orchestrator 架构概览图" width="100%" />
</p>

</div>

---

## 🌟 核心理念：Orchestrator 是什么？

**Orchestrator** 是一套专为 [Claude Code](https://docs.anthropic.com/en/docs/claude-code) 设计的工业级全自治闭环主控路由 Skill。它深度集成了业内高度认可的 [mattpocock-skills](https://github.com/mattpocock) 工程工作流（`grill-with-docs` → `to-spec` → `to-tickets` → `tdd`），接管从领域萃取、规格拟定、工单拆分到最终验证交付的完整状态机。

> ⚠️ **前置依赖说明**：`/orchestrator`（标准版）与 `/orchestrator-lite`（`orchestrator-v2`）会调用 Matt Pocock 的官方技能，使用前需先安装 `mattpocock-skills`：
> ```bash
> claude plugin install mattpocock-skills
> ```
> `/orchestrator-v2-lite` 完全**独立自包含**，不依赖 `mattpocock-skills`，装完即可直接使用。

### 🏆 核心四大原则

1. **永远交付（次完美 > 不交付）**：次完美的交付成果绝对好于未交付。任何票最终必须产出可用产物，不允许中途放弃或跳过。
2. **门控后全自治**：仅在 Phase -1 与用户对齐架构权衡与决策；用户一旦确认门控，后续流程进入 **100% 全自治状态，无需任何人类干预**。
3. **流式并行 DAG**：前置工单一旦完成并验证通过，依赖它的后续工单即刻解锁并发执行，无需等待同拓扑层全部结束，极大提高流水线吞吐。
4. **全领域适配体系**：内置针对常规工程（`dev`）、逆向分析（`reverse`）、安全攻防（`security`）、学术科研与论文（`research`/`paper`）及数据科学（`data`）的专属审查与验证适配器。

---

## ⚡ 三版本对比：标准版 (`main`) vs 轻量版 (`orchestrator-v2`) vs 主会话裁决版 (`orchestrator-v2-lite`)

本项目提供三个版本，分别适配从零研发、日常省 Token 迭代，以及现有项目的强验证收口与放行：

| 维度对比 | 🧭 `/orchestrator` (标准版) | ⚡ `/orchestrator-lite` (`orchestrator-v2`) | 🎯 `/orchestrator-v2-lite` (主会话裁决轻量版) |
|:---|:---|:---|:---|
| **推荐适用场景** | 复杂全新系统研发、高危安全分析、严谨学术科研 | 日常业务功能开发、常规缺陷修复、Token 敏感场景 | 已有 spec / 清单的问题收口、发布合并放行、科研数值与长算力任务 |
| **外部插件依赖** | 依赖 `mattpocock-skills` | 依赖 `mattpocock-skills` | **零外部依赖**（读取 `CLAUDE.md` 指向的项目合同或 `.claude/orchestrator-v2-lite.md`） |
| **裁决权归属** | Phase -1 后全自治仲裁 | Phase -1 后全自治仲裁 | **裁决权不下放**：Reviewer 与 Gate 只报发现，主会话核对 `file:line` 后定夺阻断或降级待办 |
| **代码复审机制** | 每张工单全量双盲复审（Reviewer A + B） | **Reviewer 1+1**：A 常审；BLOCKER 或复杂度 ≥ 4 唤醒 B | **单 Reviewer（`Check`）+ 放行终审（`Gate`）**：仅审 `上轮提交..HEAD` diff，可选 `CROSS_REVIEW` |
| **迭代与熔断** | 单票最多 `MAX_ITER = 10` 轮 | 单票最多 `MAX_ITER = 6` 轮（30%/50%/70% 渐进干预） | **连续 3 轮熔断**：同一问题连拒 3 轮即停下做根因复盘 |
| **上下文与交接** | 注入完整规格与全量领域上下文 | **按需精简切片** + Builder 会话复用 + 缓存前缀纪律 | **全新会话**隔离每段 + **≤30 行交接块**跨轮传递关键不变量与雷区 |
| **验证强度** | 项目 `VALIDATION_CMD` | 项目 `VALIDATION_CMD` | **真路径 `REHEARSAL` 彩排**（禁替身/smoke 分支）、**`SANITY`**（量纲/斜率）、**`PREFLIGHT`**、**`TIER`** 分档 |

<details>
<summary><b>🔍 查看标准版全量架构图（双盲严审、全规格注入）</b></summary>
<p align="center">
  <img src="assets/orchestrator-standard.svg" alt="Orchestrator 标准版全量架构图" width="100%" />
</p>
</details>

<details open>
<summary><b>⚡ 查看轻量版优化架构图（Reviewer 1+1 弹性复审、上下文精简切片）</b></summary>
<p align="center">
  <img src="assets/orchestrator-lite.svg" alt="Orchestrator 轻量版架构图" width="100%" />
</p>
</details>

---

## 🚀 快速上手

### 1. 前置依赖准备

如果你需要使用 `/orchestrator` 或 `/orchestrator-lite`（`orchestrator-v2`），请先安装 Matt Pocock 的官方插件（仅使用 `/orchestrator-v2-lite` 可跳过这一步）：

```bash
claude plugin install mattpocock-skills
```

### 2. 干净安装（支持 `bunx` 或 `npx` 单命令部署）

借助现代包运行器，无需任何安装脚本，单行命令直接把所需定义写入 `~/.claude/skills/`，杜绝把 `.git`、说明文档或矢量图塞进个人配置目录造成环境污染：

**使用 `bunx`（推荐，极致快速）：**
```bash
bunx github:wray-lee/orchestrator
```

**或者使用 `npx`：**
```bash
npx github:wray-lee/orchestrator
```

<details>
<summary><b>高级安装参数选项</b></summary>

```bash
# 仅安装主会话裁决轻量版 (/orchestrator-v2-lite)
bunx github:wray-lee/orchestrator v2-lite

# 仅安装轻量版 (/orchestrator-lite)
bunx github:wray-lee/orchestrator lite

# 仅安装标准版 (/orchestrator)
bunx github:wray-lee/orchestrator main

# 安装到自定义 skills 目录
bunx github:wray-lee/orchestrator --path /你的自定义路径/skills
```
</details>

安装完成后，在 Claude Code 终端中重载插件（或重启会话）：

```
/reload-plugins
```

### 3. 使用指令

```bash
# 标准版（深度验证与双盲审查，适合大型高复杂度项目）
/orchestrator 使用 Redis 构建高可靠的分布式自适应限流组件

# 轻量版（1+1 审查 + Token 深度优化，适合日常开发）
/orchestrator-lite 重构用户身份校验模块并补齐单元测试

# 主会话裁决轻量版（Fix → Check → Gate 单 Workflow 闭环 + 真路径彩排 + 主会话核对裁决）
/orchestrator-v2-lite 收口发布前清单里的剩余阻断项并完成放行检查
```

---

## 🔄 生命周期与状态机

<p align="center">
  <img src="assets/lifecycle.svg" alt="Orchestrator 完整生命周期状态机" width="100%" />
</p>

---

## 📁 仓库目录结构

```
orchestrator/
├── orchestrator/
│   └── SKILL.md          # 标准版技能定义 (/orchestrator)
├── orchestrator-v2/
│   └── SKILL.md          # 轻量优化版技能定义 (/orchestrator-lite)
├── orchestrator-v2-lite/
│   └── SKILL.md          # 主会话裁决轻量版技能定义 (/orchestrator-v2-lite)
├── install.ts            # 安装器 TypeScript 源码
├── install.js            # 编译后的 bunx / npx 入口文件
├── tsconfig.json         # TypeScript 编译配置
├── package.json          # CLI 执行与构建配置
├── LICENSE               # MIT 开源许可证
├── assets/               # 矢量高清架构流程与状态机图
│   ├── lifecycle.svg
│   ├── orchestrator-standard.svg
│   └── orchestrator-lite.svg
├── README.md             # 英文文档 (English)
├── README.zh-CN.md       # 简体中文文档
└── README.ja.md          # 日本語ドキュメント
```

---

## 📄 开源许可证

本项目基于 [MIT License](LICENSE) 开源。

<div align="center">
<sub>专为 <a href="https://docs.anthropic.com/en/docs/claude-code">Claude Code</a> 打造 · 门控后全自治，不妥协的交付保证 🚀</sub>
</div>
