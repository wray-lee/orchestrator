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
  <img src="assets/orchestrator-standard.svg" alt="Orchestrator Architecture" width="100%" />
</p>

</div>

---

## 🌟 Overview: What is Orchestrator?

**Orchestrator** is an industrial-strength autonomous master router skill for [Claude Code](https://docs.anthropic.com/en/docs/claude-code). Built on top of the battle-tested [mattpocock-skills](https://github.com/mattpocock) engineering workflow (`grill-with-docs` → `to-spec` → `to-tickets` → `tdd`), it manages the full state machine from domain extraction to final verified delivery.

> ⚠️ **Prerequisite Note**: `/orchestrator` (Standard) and `/orchestrator-lite` (`orchestrator-v2`) delegate sub-tasks to Matt Pocock's skills, so install `mattpocock-skills` first if you use those two editions:
> ```bash
> claude plugin install mattpocock-skills
> ```
> `/orchestrator-v2-lite` is completely **standalone** and does not require `mattpocock-skills`.

### 🏆 Core Principles

1. **Always Deliver (次完美 > 不交付)**: Sub-perfect delivered work strictly beats non-delivery. No ticket is ever skipped or abandoned.
2. **100% Autonomous After Gate**: Once Phase -1 domain decisions are confirmed with you, Orchestrator takes full autonomous authority. **Zero human intervention required afterward.**
3. **Streaming Parallel DAG**: Independent tasks unblock immediately as their DAG dependencies resolve, maximizing concurrent throughput.
4. **Universal Domain Adapter**: Pre-calibrated for software engineering (`dev`), binary analysis (`reverse`), vulnerability research (`security`), academic writing (`research`/`paper`), and data science (`data`).

---

## ⚡ Three Editions: Standard (`main`) vs. Lite (`orchestrator-v2`) vs. Main-Adjudicated (`orchestrator-v2-lite`)

This repository ships **three editions** tailored for different project phases, autonomy styles, and token budgets:

| Dimension | 🧭 `/orchestrator` (Standard) | ⚡ `/orchestrator-lite` (`orchestrator-v2`) | 🎯 `/orchestrator-v2-lite` (Main-Adjudicated) |
|:---|:---|:---|:---|
| **Best For** | Complex greenfield systems, high-risk security/research | Daily features, bug fixes, token-conscious greenfield loops | Hardening an existing spec, release/merge readiness, numerical/research & long-compute jobs |
| **Dependencies** | Requires `mattpocock-skills` | Requires `mattpocock-skills` | **Standalone** (zero external skill deps; reads project contract knobs) |
| **Control & Adjudication** | Fully autonomous after Phase -1 | Fully autonomous after Phase -1 | **Main session retains adjudication**: Reviewer & Gate report findings; main session verifies `file:line` to accept or downgrade |
| **Review Strategy** | Full double-blind reviewers on every ticket | **Reviewer 1+1**: Reviewer A always; Reviewer B triggers on BLOCKERs or complexity ≥ 4 | **Single Reviewer (`Check`) + Release `Gate`**: diff-only audit (`last..HEAD`), optional `CROSS_REVIEW` |
| **Max Iterations** | `MAX_ITER = 10` per ticket | `MAX_ITER = 6` per ticket (30/50/70% progressive escalation) | **3-round circuit breaker** per item (stops for root-cause postmortem on 3 consecutive rejects) |
| **Context & Handoff** | Full specification injection | **Selective Slicing** + Builder session reuse + prompt-cache prefix | **Fresh sessions** per stage + **≤30-line handoff block** across rounds |
| **Verification Discipline** | Project `VALIDATION_CMD` | Project `VALIDATION_CMD` | **Real-path `REHEARSAL`** (no test doubles/smoke branches), **`SANITY`** (units/slopes), **`PREFLIGHT`**, **`TIER`** (Tier 1 vs Tier 2) |

<details>
<summary><b>🔍 View Standard Edition Architecture (Full Double-Blind & Exhaustive)</b></summary>
<p align="center">
  <img src="assets/orchestrator-standard.svg" alt="Orchestrator Standard Edition Architecture" width="100%" />
</p>
</details>

<details open>
<summary><b>⚡ View Lite Edition Architecture (Token-Optimized & Reviewer 1+1)</b></summary>
<p align="center">
  <img src="assets/orchestrator-lite.svg" alt="Orchestrator Lite Edition Architecture" width="100%" />
</p>
</details>

---

## 🚀 Quick Start

### 1. Pre-requisite

For `/orchestrator` and `/orchestrator-lite` (`orchestrator-v2`), install Matt Pocock's official skills plugin first (`/orchestrator-v2-lite` works standalone without it):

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
# Install only the Main-Adjudicated lightweight edition (/orchestrator-v2-lite)
bunx github:wray-lee/orchestrator v2-lite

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

# Main-Adjudicated Edition (Fix → Check → Gate workflow with real-path rehearsal & main-session adjudication)
/orchestrator-v2-lite Close all remaining blockers on the release checklist before tagging v1.2
```

---

## 🔄 Lifecycle: How It Works

<p align="center">
  <img src="assets/lifecycle.svg" alt="Orchestrator Lifecycle State Machine" width="100%" />
</p>

---

## 📁 Repository Structure

```
orchestrator/
├── orchestrator/
│   └── SKILL.md          # Standard edition skill definition (/orchestrator)
├── orchestrator-v2/
│   └── SKILL.md          # Token-optimized edition skill definition (/orchestrator-lite)
├── orchestrator-v2-lite/
│   └── SKILL.md          # Main-adjudicated lightweight skill (/orchestrator-v2-lite)
├── install.ts            # Clean installer source (TypeScript)
├── install.js            # Compiled CLI entrypoint for bunx / npx
├── tsconfig.json         # TypeScript compiler config
├── package.json          # CLI executable & build definition
├── LICENSE               # MIT License
├── assets/               # Architecture vector SVG diagrams
│   ├── lifecycle.svg
│   ├── orchestrator-standard.svg
│   └── orchestrator-lite.svg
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
