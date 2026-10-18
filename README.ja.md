<div align="center">

# 🧭 Orchestrator

### Claude Code 向け完全自律型・閉ループエンジニアリングルーター

**Phase -1 領域抽出 → Phase 0 仕様化とDAGチケット分割 → Phase 1 盲検閉ループ実行**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Claude Code](https://img.shields.io/badge/Claude_Code-Skill-blueviolet?logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJ3aGl0ZSI+PHBhdGggZD0iTTEyIDJMMyA3djEwbDkgNSA5LTVWN2wtOS01eiIvPjwvc3ZnPg==)](https://docs.anthropic.com/en/docs/claude-code)
[![mattpocock-skills 統合](https://img.shields.io/badge/mattpocock--skills-%E5%BF%85%E9%A0%88%E9%80%A3%E6%90%BA-blue)](https://github.com/mattpocock)
[![bunx でインストール](https://img.shields.io/badge/%E3%82%A4%E3%83%B3%E3%82%B9%E3%83%88%E3%83%BC%E3%83%AB-bunx_|_npx-success?logo=bun)](https://bun.sh)
[![Platform](https://img.shields.io/badge/Platform-Win%20%7C%20Mac%20%7C%20Linux-brightgreen)]()

<br/>

**[English](README.md)** | **[简体中文](README.zh-CN.md)** | **[日本語](README.ja.md)**

<br/>

<p align="center">
  <img src="assets/orchestrator-flow.svg" alt="Orchestrator ワークフロー構成図" width="100%" />
</p>

</div>

---

## 🌟 概要：Orchestrator とは？

**Orchestrator** は、[Claude Code](https://docs.anthropic.com/en/docs/claude-code) のための完全自律型エンジニアリングルータースキルです。実績ある [mattpocock-skills](https://github.com/mattpocock) のワークフロー（`grill-with-docs` → `to-spec` → `to-tickets` → `tdd`）を基盤に、領域抽出からチケットDAGの実行、自動手戻し、最終検証までのステートマシンを統括します。

> ⚠️ **重要（前提プラグイン）**：本スキルは Matt Pocock 氏の `mattpocock-skills` をサブスキルとして呼び出します。利用前に必ずインストールしてください。

### 🏆 コア4大原則

1. **永遠のデリバリー（次善 > 未達成）**：完璧を目指して未納品に終わるより、使用可能な成果物を確実に届けることが最優先です。
2. **ゲート通過後は完全自律**：Phase -1 でユーザーとアーキテクチャの意思決定を合意した後は、完全に **一切の人間の介入なしに自律完結** します。
3. **ストリーミング並行DAG**：前置タスクが検証をパスした瞬間、後続タスクが即座にアンロックされ並行処理が開始されます。
4. **全領域アダプター**：開発（`dev`）、リバースエンジニアリング（`reverse`）、セキュリティ（`security`）、学術・論文（`research`/`paper`）、データ分析（`data`）に最適化された検証機構を標準装備。

---

## ⚡ 2つのエディション：標準版 (`main`) vs 軽量版 (`orchestrator-lite`)

| 比較項目 | 🧭 `/orchestrator` (標準版 / Main) | ⚡ `/orchestrator-lite` (Token最適化版) |
|:---|:---|:---|
| **推奨ユースケース** | 新規大規模システム開発、高難度セキュリティ研究 | 日常的な機能追加、バグ修正、Tokenコスト重視の環境 |
| **レビュー方針** | 全チケットに対して完全二重盲検（Reviewer A + B） | **Reviewer 1+1**：通常はAのみ、BLOCKER検出時や高難度時のみBを動的起動 |
| **最大イテレーション** | 1チケットあたり最大 `MAX_ITER = 10` 回 | 1チケットあたり最大 `MAX_ITER = 6` 回（30%/50%/70%での段階的介入） |
| **コンテキスト制御** | 仕様書全体のフルコンテキストを注入 | **必要最低限のスライシング**：受入基準のみを抽出して注入 |
| **セッション管理** | ロールごとにクリーンなセッションを生成 | **Builder 会話継続**：Builderの会話を保持し、フィードバックを自然に伝達 |
| **Token 消費量** | 標準ベースライン | 💰 **40%〜60% のTokenを削減**（キャッシュ前置規律を徹底） |

---

## 🚀 クイックスタート

### 1. 必須プラグインのインストール

Orchestrator が依存する `mattpocock-skills` をあらかじめインストールします：

```bash
claude plugin install mattpocock-skills
```

### 2. クリーンインストール（`bunx` または `npx`）

パッケージランナーを使用して、`.git` や画像ファイルでスキルフォルダを汚すことなく、必要な定義のみを `~/.claude/skills/` にインストールします：

**`bunx` を使用する場合（推奨・超高速）：**
```bash
bunx github:wray-lee/orchestrator
```

**または `npx` を使用する場合：**
```bash
npx github:wray-lee/orchestrator
```

<details>
<summary><b>オプション指定</b></summary>

```bash
# 軽量版（/orchestrator-lite）のみインストール
bunx github:wray-lee/orchestrator lite

# 標準版（/orchestrator）のみインストール
bunx github:wray-lee/orchestrator main

# 任意の skills ディレクトリを指定
bunx github:wray-lee/orchestrator --path /custom/path/to/skills
```
</details>

Claude Code ターミナルでプラグインをリロードします（またはセッションを再起動）：

```
/reload-plugins
```

### 3. 実行コマンド

```bash
# 標準版（高精度な二重盲検レビュー・大型開発向け）
/orchestrator Redisを活用した高可用分散レートリミッターの構築

# 軽量版（1+1レビュー・Token最適化・日常開発向け）
/orchestrator-lite 認証フローのリファクタリングと単体テストの拡充
```

---

## 🔄 ライフサイクルとステートマシン

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ 1. Phase -1: ドメイン抽出 (grill-with-docs)                                  │
│    • リポジトリの実態を調査し、設計判断をユーザーと深掘りして合意              │
│    • CONTEXT.md および docs/adr/ を生成                                     │
│    • 🔒 確認ゲート（合意後は100%完全自律で稼働、追加の質問は発生しません）     │
└──────────────────────────────────────┬──────────────────────────────────────┘
                                       │
┌──────────────────────────────────────▼──────────────────────────────────────┐
│ 2. Phase 0: 仕様化とチケットDAG生成 (完全自律)                               │
│    • 0.1 to-spec: トレーサーバレット仕様（課題・解決策・テスト縫合部）を策定   │
│    • 0.2 to-tickets: 依存関係を明記した非線形 TICKET_DAG を構築             │
│    • 循環依存の自動検知と同一ファイル修正競合の分離                         │
└──────────────────────────────────────┬──────────────────────────────────────┘
                                       │
┌──────────────────────────────────────▼──────────────────────────────────────┐
│ 3. Phase 1: ストリーミング閉ループチケット実行と品質ゲート                   │
│    • @scout：高難度タスクの事前コンテキスト調査                             │
│    • @builder：tdd と codebase-design に基づく実装                          │
│    • @validator：プロジェクトの VALIDATION_CMD を確実に実行                 │
│    • レビュー：二重盲検評価。致命的欠陥（BLOCKER）のみ手戻り再実行           │
│    • 順次推進：前置チケット完了次第、後続チケットが並列アンロック           │
└──────────────────────────────────────┬──────────────────────────────────────┘
                                       │
                                🚀 納品・完了
```

---

## 📁 ディレクトリ構成

```
orchestrator/
├── SKILL.md              # 標準版スキル定義 (/orchestrator)
├── SKILL.lite.md         # 軽量版スキル定義 (/orchestrator-lite)
├── install.js            # bunx / npx 実行用クリーンインストーラー
├── package.json          # パッケージ定義
├── LICENSE               # MIT ライセンス
├── assets/               # 構成図SVG
│   └── orchestrator-flow.svg
├── README.md             # 英語ドキュメント (English)
├── README.zh-CN.md       # 簡体字中国語ドキュメント
└── README.ja.md          # 日本語ドキュメント
```

---

## 📄 ライセンス

[MIT License](LICENSE) のもとで公開されています。

<div align="center">
<sub>Built for <a href="https://docs.anthropic.com/en/docs/claude-code">Claude Code</a> · 完全自律・妥協なきエンジニアリングデリバリー 🚀</sub>
</div>
