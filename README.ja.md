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
  <img src="assets/orchestrator-standard.svg" alt="Orchestrator 構成図" width="100%" />
</p>

</div>

---

## 🌟 概要：Orchestrator とは？

**Orchestrator** は、[Claude Code](https://docs.anthropic.com/en/docs/claude-code) のための完全自律型エンジニアリングルータースキルです。実績ある [mattpocock-skills](https://github.com/mattpocock) のワークフロー（`grill-with-docs` → `to-spec` → `to-tickets` → `tdd`）を基盤に、領域抽出からチケットDAGの実行、自動手戻し、最終検証までのステートマシンを統括します。

> ⚠️ **前提プラグインについて**：`/orchestrator`（標準版）および `/orchestrator-lite`（`orchestrator-v2`）は Matt Pocock 氏の `mattpocock-skills` をサブスキルとして呼び出すため、事前にインストールしてください。`/orchestrator-v2-lite` は **完全スタンドアロン** で動作し、外部プラグインは不要です。

### 🏆 コア4大原則

1. **永遠のデリバリー（次善 > 未達成）**：完璧を目指して未納品に終わるより、使用可能な成果物を確実に届けることが最優先です。
2. **ゲート通過後は完全自律**：Phase -1 でユーザーとアーキテクチャの意思決定を合意した後は、完全に **一切の人間の介入なしに自律完結** します。
3. **ストリーミング並行DAG**：前置タスクが検証をパスした瞬間、後続タスクが即座にアンロックされ並行処理が開始されます。
4. **全領域アダプター**：開発（`dev`）、リバースエンジニアリング（`reverse`）、セキュリティ（`security`）、学術・論文（`research`/`paper`）、データ分析（`data`）に最適化された検証機構を標準装備。

---

## ⚡ 3つのエディション：標準版 (`main`) vs 軽量版 (`orchestrator-v2`) vs メイン裁定軽量版 (`orchestrator-v2-lite`)

| 比較項目 | 🧭 `/orchestrator` (標準版) | ⚡ `/orchestrator-lite` (`orchestrator-v2`) | 🎯 `/orchestrator-v2-lite` (メイン裁定軽量版) |
|:---|:---|:---|:---|
| **推奨ユースケース** | 新規大規模システム開発、高難度セキュリティ研究 | 日常的な機能追加、バグ修正、Tokenコスト重視の開発 | 既存仕様/課題の収束、リリース判定、数値計算・長時間ジョブの検証 |
| **外部スキル依存** | `mattpocock-skills` 必須 | `mattpocock-skills` 必須 | **依存なし（スタンドアロン）**・プロジェクト契約（`.claude/orchestrator-v2-lite.md` 等）を参照 |
| **裁定権の所在** | Phase -1 以降は完全自律 | Phase -1 以降は完全自律 | **メインセッションが裁定権を保持**：Reviewer/Gate は所見のみ提示し、メインが `file:line` を確認して判定 |
| **レビュー方針** | 全チケットで完全二重盲検（Reviewer A + B） | **Reviewer 1+1**：通常は A のみ、BLOCKER や高難度時に B を起動 | **単一 Reviewer（`Check`）+ 放行時 `Gate`**：`前回..HEAD` の diff のみ監査、任意で `CROSS_REVIEW` |
| **反復・ブレーカー** | 1チケット最大 `MAX_ITER = 10` 回 | 1チケット最大 `MAX_ITER = 6` 回（30%/50%/70% 段階介入） | **3回連続リジェクトでサーキットブレーカー停止**（原因分析を実施） |
| **コンテキスト・引継** | 仕様書全体のフルコンテキストを注入 | **スライシング** + Builder 会話継続 + キャッシュ前置規律 | **各段クリーンセッション** + **30行以内の引き継ぎブロック** |
| **検証規律** | `VALIDATION_CMD` | `VALIDATION_CMD` | **本番経路 `REHEARSAL`**（モック/smoke分岐禁止）・**`SANITY`**・**`PREFLIGHT`**・**`TIER`** 分類 |

<details>
<summary><b>🔍 標準版の構成図を表示（完全二重盲検・網羅的検証）</b></summary>
<p align="center">
  <img src="assets/orchestrator-standard.svg" alt="Orchestrator 標準版構成図" width="100%" />
</p>
</details>

<details open>
<summary><b>⚡ 軽量版の構成図を表示（Reviewer 1+1・Token最適化）</b></summary>
<p align="center">
  <img src="assets/orchestrator-lite.svg" alt="Orchestrator 軽量版構成図" width="100%" />
</p>
</details>

---

## 🚀 クイックスタート

### 1. 必須プラグインのインストール

`/orchestrator` および `/orchestrator-lite`（`orchestrator-v2`）を利用する場合は `mattpocock-skills` をインストールしてください（`/orchestrator-v2-lite` のみ利用する場合は不要です）：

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
# メイン裁定軽量版（/orchestrator-v2-lite）のみインストール
bunx github:wray-lee/orchestrator v2-lite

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

# メイン裁定軽量版（Fix → Check → Gate ワークフロー＋本番経路リハーサル＋メインセッション裁定）
/orchestrator-v2-lite リリース前チェックリストの残ブロッカーをすべて解消してゲート確認を行う
```

---

## 🔄 ライフサイクルとステートマシン

<p align="center">
  <img src="assets/lifecycle.svg" alt="Orchestrator ライフサイクル状態遷移図" width="100%" />
</p>

---

## 📁 ディレクトリ構成

```
orchestrator/
├── orchestrator/
│   └── SKILL.md          # 標準版スキル定義 (/orchestrator)
├── orchestrator-v2/
│   └── SKILL.md          # 軽量版スキル定義 (/orchestrator-lite)
├── orchestrator-v2-lite/
│   └── SKILL.md          # メイン裁定軽量版スキル定義 (/orchestrator-v2-lite)
├── install.ts            # インストーラー TypeScript ソース
├── install.js            # bunx / npx 用コンパイル済みエントリポイント
├── tsconfig.json         # TypeScript コンパイル設定
├── package.json          # パッケージ・ビルド定義
├── LICENSE               # MIT ライセンス
├── assets/               # 構成図SVG
│   ├── lifecycle.svg
│   ├── orchestrator-standard.svg
│   └── orchestrator-lite.svg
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
