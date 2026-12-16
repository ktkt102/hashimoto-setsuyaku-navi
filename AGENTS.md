# AIまとめナビ（kake-ai.jp）の作業ガイド

生成AIニュースのまとめサイト「AIまとめナビ」（https://kake-ai.jp）のリポジトリです。
main に push すると、Vercel が `node site/build.mjs` でサイトを組み立てて公開します。組み立てに失敗したときは、公開中のページがそのまま残ります。

## 役割分担

- 記事を書く：muse（利用者のスマホのエージェント）。`articles/` に記事ファイルを置いて main に直接 push する。書き方は [MUSE.md](MUSE.md)。
- サイトの仕組み（デザイン、組み立て、広告、公開の流れ）：Claude Code。
- agy で記事を書く仕組み（`writer/`）は残してあるが、2026-12-05 から止めている（agy の枠をほかの作業に使うため）。

## フォルダの構成

- `articles/` … 記事ファイル。1記事1ファイル（書き方は下記）。
- `site/` … サイトの仕組み。
  - `build.mjs` … 組み立てスクリプト（外部ライブラリなし）。`--check` で検査だけ行う。
  - `config.json` … サイト名、URL、ジャンルの一覧、一覧に出す件数、AdSense の設定。
  - `ads.json` … 広告（A8.net）の一覧。記事のジャンルに合うものが自動で1つ入る。`active: false` で止められる。記事の本文に `[[ad:<id>]]` と単独行で書くと、その場所にその広告が出る（指定のある記事では末尾の自動広告は出ない）。
  - `style.css` … デザイン。
  - `pages/` … 固定ページ（プライバシーポリシーなど）。
  - `static/` … 画像など。そのまま公開される（`/img/...`）。
- `writer/` … agy に記事を書かせる仕組み（いまは止めている）。
  - `write.mjs` … agy に記事を書かせ、検査して保存し、コミットして push する。`--dry-run` で保存まで。
  - `prompt.md` … agy に渡す編集ルール。
  - `config.json` … 使うモデル、時間切れ、枠が少ないときに見送る基準など。
  - `run.ps1` / `run-hidden.vbs` … タスク スケジューラから呼ぶ入口。
- `archive/` … 公開しない旧版（AIツール活用ナビ、手作りの旧ページ）。
- `dist/` … 組み立て結果（git には入れない）。

## 記事ファイルの書き方

ファイル名は `articles/YYYYMMDD-slug.md`（slug は英小文字・数字・ハイフン）。URL は `https://kake-ai.jp/YYYYMMDD-slug.html` になる。

```
---
title: 記事のタイトル
date: 2026-12-05T09:00:00+09:00
genre: agent
company: OpenAI
event: 2026-12-04 発表
summary: 一覧に出す要約（200文字まで）
tags: ChatGPT, Dots
importance: 3
source: 出典のタイトル | https://example.com/page
source: 2つ目の出典 | https://example.com/other
aina: アイナのひとこと
---

本文（Markdown）
```

- 必須：`title`、`date`、`genre`、`summary`、`aina`、`source`（1つ以上）。
- `genre` は `site/config.json` の `genres` のキーから選ぶ。
- 任意：`company`、`event`（`YYYY-MM-DD 発表` の形）、`tags`、`importance`（1〜5、おすすめ記事の順位に使う）、`image` / `thumb`（`/img/...`）、`ad`（`site/ads.json` の id。指定しないとジャンルから自動で選ぶ）。
- 本文で使える書き方：`## 見出し`、`### 小見出し`、段落、`- 箇条書き`、`1. 番号付き`、`> 引用`、`**太字**`、`[文字](https://...)`。HTML は書けない（文字として表示される）。
- 決まっていない項目を書くと、組み立てが止まる（書き間違いを防ぐため）。

## 守ること

- 記事には必ず出典を付け、元の文章を写さない。記事を AI が書いていることは、フッターとプライバシーポリシーに明記している。
- 広告には「広告・PR」と表示する（`site/build.mjs` が自動で付ける）。広告の紹介文は、広告主のサービスの中身と合わせる。
- main への push はすぐ本番に出る。push の前に `node site/build.mjs --check` を通す。
- 手元で見た目を確かめるときは、`node site/build.mjs` のあと `python -m http.server 8765 --directory dist` で http://localhost:8765 を開く。
- Windows の Node 24 では、日本語を含むパス（`G:\マイドライブ\…`）に `fs.rmSync` / `fs.cpSync` の recursive を使うと、何も表示せずに落ちる。フォルダの削除やコピーは自前で処理する。

## 不備のある記事の扱い

- ふだんの組み立て（Vercel）は、不備のある記事だけを公開せずに飛ばし、ほかの記事は公開を続ける。飛ばした記事と理由は、Vercel の組み立ての記録に「公開しない記事」として出る。
- 画像の指定先が見つからない記事は、画像なしで公開する。
- `node site/build.mjs --check` は、不備が1つでもあれば止まる（push の前の確かめに使う）。

## agy による自動実行のしくみ（この PC、いまは停止中）

- Windows のタスク スケジューラの「KakeAI-Matome-Writer」が、0時から3時間おきに `writer/run-hidden.vbs` を動かす。2026-12-05 から無効にしてある（タスク スケジューラで有効に戻せば再開する）。
- 書き手は Google ドライブの外にある専用の複製（ホームフォルダ直下の `kake-ai-writer\repo`）で動く。毎回 `git pull` してから書き、push する。記録はその複製の `writer/logs/` に残る。
- Claude デスクトップアプリ（MSIX）の中で動くコマンドが `AppData` に書いたものは、アプリ専用の場所（`AppData\Local\Packages\Claude_*\LocalCache`）に振り替えられ、タスク スケジューラからは見えない。自動実行で使うものは `AppData` の外に置く。agy もアプリの中でインストールされているため、`write.mjs` がその場所を探して起動する。
