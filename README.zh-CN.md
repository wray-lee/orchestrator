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
  <img src="assets/orchestrator-flow.svg" alt="Orchestrator 工作流架构图" width="100%" />
</p>

</div>

---

## 🌟 核心理念：Orchestrator 是什么？

**Orchestrator** 是一套专为 [Claude Code](https://docs.anthropic.com/en/docs/claude-code) 设计的工业级全自治闭环主控路由 Skill。它深度集成了业内高度认可的 [mattpocock-skills](https://github.com/mattpocock) 工程工作流（`grill-with-docs` → `to-spec` → `to-tickets` → `tdd`），接管从领域萃取、规格拟定、工单拆分到最终验证交付的完整状态机。

> ⚠️ **前置依赖警告**：Orchestrator 依赖 Matt Pocock 的官方插件提供底层工单、规格及 TDD 支持。在运行 `/orchestrator` 或 `/orchestrator-lite` 之前，务必 **必须** 先安装 `mattpocock-skills`：
> ```bash
> claude plugin install mattpocock-skills
> ```

### 🏆 核心四大原则

1. **永远交付（次完美 > 不交付）**：次完美的交付成果绝对好于未交付。任何票最终必须产出可用产物，不允许中途放弃或跳过。
2. **门控后全自治**：仅在 Phase -1 与用户对齐架构权衡与决策；用户一旦确认门控，后续流程进入 **100% 全自治状态，无需任何人类干预**。
3. **流式并行 DAG**：前置工单一旦完成并验证通过，依赖它的后续工单即刻解锁并发执行，无需等待同拓扑层全部结束，极大提高流水线吞吐。
4. **全领域适配体系**：内置针对常规工程（`dev`）、逆向分析（`reverse`）、安全攻防（`security`）、学术科研与论文（`research`/`paper`）及数据科学（`data`）的专属审查与验证适配器。

---

## ⚡ 双版本对比：标准版 (`main`) vs 轻量版 (`orchestrator-lite`)

本项目同时提供两个版本，以兼顾极致审查深度与 Token 成本控制：

| 维度对比 | 🧭 `/orchestrator` (标准版 / Main) | ⚡ `/orchestrator-lite` (轻量 Token 优化版) |
|:---|:---|:---|
| **推荐适用场景** | 复杂全新系统研发、高危安全分析、严谨学术科研 | 日常业务功能开发、常规缺陷修复、对 Token 账单敏感的高频场景 |
| **代码复审机制** | 每一张工单均执行全量双盲复审（Reviewer A + B） | **Reviewer 1+1 弹性审查**：A 常审；仅在遭遇 BLOCKER 或高复杂度时动态唤醒 B |
| **最大迭代轮次** | 单票最多允许 `MAX_ITER = 10` 轮 | 单票最多允许 `MAX_ITER = 6` 轮，配合 30%/50%/70% 渐进式干预降级 |
| **上下文切片** | 注入完整规格文件与全量领域上下文 | **按需精简切片**：审查员与验证员仅接收验收标准，不灌入长篇 SPEC 全文 |
| **会话状态保持** | 每次子角色均派发崭新会话 | **Builder 会话复用**：跨轮次保持 Builder 对话上下文，自然传递评审反馈 |
| **Token 消耗** | 标准消耗基线 | 💰 **大幅削减 40%~60% Token 开销**，极致践行缓存前缀纪律 |

---

## 🚀 快速上手

### 1. 前置依赖准备

Orchestrator 依赖 Matt Pocock 的官方插件提供底层工单与规格支持：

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
```

---

## 🔄 生命周期与状态机

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ 1. Phase -1: 领域深度萃取 (grill-with-docs)                                 │
│    • 探索代码库客观现状，针对架构决策与权衡与用户展开深度对齐                  │
│    • 生成权威 CONTEXT.md 与 docs/adr/ 架构决策记录                           │
│    • 🔒 用户确认门控（用户确认后，后续全程 100% 全自治，无须任何额外交互）    │
└──────────────────────────────────────┬──────────────────────────────────────┘
                                       │
┌──────────────────────────────────────▼──────────────────────────────────────┐
│ 2. Phase 0: 规格制定与 DAG 工单拆分 (全自治)                               │
│    • 0.1 to-spec: 形成垂直示踪弹规格（问题定义、解法、测试缝隙与 ADR）      │
│    • 0.2 to-tickets: 生成拓扑有序的非线性 TICKET_DAG 工单依赖网             │
│    • 自动化校验环依赖并进行同层文件冲突隔离                                  │
└──────────────────────────────────────┬──────────────────────────────────────┘
                                       │
┌──────────────────────────────────────▼──────────────────────────────────────┐
│ 3. Phase 1: 流式闭环工单执行与质量门禁                                       │
│    • @scout：高复杂度工单自动前置勘探上下文                                 │
│    • @builder：依据 tdd 与 codebase-design 编写业务实现                    │
│    • @validator：严格执行项目对应的 VALIDATION_CMD 测试命令                 │
│    • 审查节点：独立双盲复审，阻断问题（BLOCKER）触发返工，非阻断问题递延优化 │
│    • 流式推进：前置依赖完成立即解锁后续票，多路并行流水推进                  │
└──────────────────────────────────────┬──────────────────────────────────────┘
                                       │
                                🚀 最终验收交付
```

---

## 📁 仓库目录结构

```
orchestrator/
├── SKILL.md              # 标准版主路由定义 (/orchestrator)
├── SKILL.lite.md         # 轻量优化版主路由定义 (/orchestrator-lite)
├── install.js            # bunx / npx 跨平台执行的干净安装器
├── package.json          # CLI 执行入口配置
├── LICENSE               # MIT 开源许可证
├── assets/               # 矢量高清流程图
│   └── orchestrator-flow.svg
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
