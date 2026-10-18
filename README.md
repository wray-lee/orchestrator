<div align="center">

# 🧭 Orchestrator

### **Fully Autonomous, Closed-Loop Engineering Router for Claude Code**

*Phase -1 Grill → Phase 0 Spec & DAG Tickets → Phase 1 Double-Blind Closed-Loop Execution*

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Claude Code](https://img.shields.io/badge/Claude_Code-Skill-blueviolet?logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJ3aGl0ZSI+PHBhdGggZD0iTTEyIDJMMyA3djEwbDkgNSA5LTVWN2wtOS01eiIvPjwvc3ZnPg==)](https://docs.anthropic.com/en/docs/claude-code)
[![Engineered on](https://img.shields.io/badge/mattpocock--skills-integrated-blue)](https://github.com/mattpocock)
[![Install with bunx](https://img.shields.io/badge/Install_with-bunx_|_npx-success?logo=bun)](https://bun.sh)
[![Platform](https://img.shields.io/badge/Platform-Win%20%7C%20Mac%20%7C%20Linux-brightgreen)]()

<br/>

**[English](README.md)** | **[简体中文](README.zh-CN.md)** | **[日本語](README.ja.md)**

<br/>

<p align="center">
  <img src="assets/orchestrator-flow.svg" alt="Orchestrator Flow Architecture" width="100%" />
</p>

</div>

---

## 🌟 Overview: What is Orchestrator?

**Orchestrator** is an industrial-strength autonomous master router skill for [Claude Code](https://docs.anthropic.com/en/docs/claude-code). Built on top of the battle-tested [mattpocock-skills](https://github.com/mattpocock) engineering workflow (`grill-with-docs` → `to-spec` → `to-tickets` → `tdd`), it manages the full state machine from domain extraction to final verified delivery.

> ⚠️ **Prerequisite Dependency**: Orchestrator delegates sub-tasks to Matt Pocock's skills. You **must** install `mattpocock-skills` first before running `/orchestrator` or `/orchestrator-lite`:
> ```bash
> claude plugin install mattpocock-skills
> ```

### 🏆 Core Principles

1. **Always Deliver (次完美 > 不交付)**: Sub-perfect delivered work strictly beats non-delivery. No ticket is ever skipped or abandoned.
2. **100% Autonomous After Gate**: Once Phase -1 domain decisions are confirmed with you, Orchestrator takes full autonomous authority. **Zero human intervention required afterward.**
3. **Streaming Parallel DAG**: Independent tasks unblock immediately as their DAG dependencies resolve, maximizing concurrent throughput.
4. **Universal Domain Adapter**: Pre-calibrated for software engineering (`dev`), binary analysis (`reverse`), vulnerability research (`security`), academic writing (`research`/`paper`), and data science (`data`).

---

## ⚡ Two Flavors: Standard (`main`) vs. Lite (`orchestrator-lite`)

This repository ships **two editions** designed for different context and token budgets:

| Dimension | 🧭 `/orchestrator` (Standard / Main) | ⚡ `/orchestrator-lite` (Token-Optimized) |
|:---|:---|:---|
| **Best For** | Complex new systems, high-risk security/research projects | Daily feature delivery, routine bug fixes, token-conscious workflows |
| **Review Strategy** | Full double-blind reviewers on every ticket | **Reviewer 1+1**: Reviewer A by default; Reviewer B triggers only on BLOCKERs or complexity ≥ 4 |
| **Max Iterations** | `MAX_ITER = 10` per ticket | `MAX_ITER = 6` per ticket with progressive intervention thresholds |
| **Context Injection** | Comprehensive specification injection | **Selective Slicing**: Reviewers and Validators only receive ticket acceptance criteria, not full specs |
| **Session Continuity** | Fresh sessions per sub-role | **Builder Session Reuse**: Keeps builder conversation live, passing feedback naturally |
| **Token Economy** | Standard baseline | 💰 **Saves 40%–60% tokens** via prompt-cache prefix disciplines |

---

## 🚀 Quick Start

### 1. Pre-requisite

Orchestrator relies on Matt Pocock's official skills plugin for domain extraction and specification:

```bash
claude plugin install mattpocock-skills
```

### 2. Clean Installation (via `bunx` or `npx`)

Install directly into `~/.claude/skills/` with a single command — zero bloat, no `.git` folder or docs cluttering your skills directory:

**Using `bunx` (Recommended):**
```bash
bunx github:wray-lee/orchestrator
```

**Or using `npx`:**
```bash
npx github:wray-lee/orchestrator
```

<details>
<summary><b>Optional installation flags</b></summary>

```bash
# Install only the Lite edition (/orchestrator-lite)
bunx github:wray-lee/orchestrator lite

# Install only the Standard edition (/orchestrator)
bunx github:wray-lee/orchestrator main

# Specify a custom skills target directory
bunx github:wray-lee/orchestrator --path /custom/path/to/skills
```
</details>

Then reload plugins inside Claude Code (or restart your session):

```
/reload-plugins
```

### 3. Usage

```bash
# Standard Edition (Exhaustive verification, ideal for complex greenfield projects)
/orchestrator Build a resilient distributed rate limiter with Redis backend

# Lite Edition (Token-optimized, 1+1 Reviewer, ideal for day-to-day engineering)
/orchestrator-lite Refactor the user authentication flow and add comprehensive unit tests
```

---

## 🔄 Lifecycle: How It Works

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ 1. Phase -1: Domain Extraction (grill-with-docs)                           │
│    • Explores repo facts & grills user for architecture decisions            │
│    • Produces CONTEXT.md & docs/adr/                                        │
│    • 🔒 Human Confirmation Gate (User says "proceed", zero input afterward) │
└──────────────────────────────────────┬──────────────────────────────────────┘
                                       │
┌──────────────────────────────────────▼──────────────────────────────────────┐
│ 2. Phase 0: Specification & Ticketing (Fully Autonomous)                   │
│    • 0.1 to-spec: Builds tracer-bullet spec (problem, solution, seams)      │
│    • 0.2 to-tickets: Generates topological TICKET_DAG with vertical slices  │
│    • Validates DAG against cyclic dependencies and file modification races  │
└──────────────────────────────────────┬──────────────────────────────────────┘
                                       │
┌──────────────────────────────────────▼──────────────────────────────────────┐
│ 3. Phase 1: Streaming Closed-Loop Ticket Execution                          │
│    • @scout (on complexity ≥ 3) sweeps codebase context                    │
│    • @builder develops implementation via tdd & codebase-design             │
│    • @validator executes project VALIDATION_CMD                             │
│    • Reviewers conduct double-blind code review                              │
│    • Zero BLOCKER guarantee: BLOCKERs trigger rework; MINORs fix-forward    │
│    • Streaming advance: downstream tickets start as soon as deps resolve    │
└──────────────────────────────────────┬──────────────────────────────────────┘
                                       │
                                🚀 Delivered
```

---

## 📁 Repository Structure

```
orchestrator/
├── SKILL.md              # Standard Orchestrator definition (/orchestrator)
├── SKILL.lite.md         # Token-optimized edition (/orchestrator-lite)
├── install.js            # Clean installer executed by bunx / npx
├── package.json          # CLI executable definition for bunx / npx
├── LICENSE               # MIT License
├── assets/               # Architecture vector SVG diagrams
│   └── orchestrator-flow.svg
├── README.md             # English documentation
├── README.zh-CN.md       # 简体中文文档
└── README.ja.md          # 日本語ドキュメント
```

---

## 📄 License

Distributed under the [MIT License](LICENSE).

<div align="center">
<sub>Built for <a href="https://docs.anthropic.com/en/docs/claude-code">Claude Code</a> · Zero human friction, uncompromising engineering delivery 🚀</sub>
</div>
