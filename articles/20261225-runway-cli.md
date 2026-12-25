---
title: Runwayが公式CLIを公開、動画も画像も音声もターミナルから生成できる
date: 2026-12-25T17:00:00+09:00
genre: dev
company: Runway
event: 2026-12-23 公開
summary: Runwayが公式CLI「Runway CLI」を公開しました。ターミナルから動画・画像・音声・3Dを生成でき、他社のモデルも同じコマンドで呼び出せます。スクリプトやコーディングエージェントとの連携を狙った開発者向けの道具です。
tags: Runway, CLI, 動画生成, 開発ツール
importance: 3
image: /img/articles/20261225-runway-cli.jpg
source: Runway CLI: Generate AI Video, Images and Audio from Your Terminal ｜ Runway Developers | https://dev.runway.com/cli
source: runwayml/cli: CLI for everything Runway ｜ GitHub | https://github.com/runwayml/cli
source: Runway launches official CLI to drive video, image, audio, and 3D models from the terminal ｜ AI Tamer | https://aitamer.news/posts/runway-cli-terminal-video-image-audio-api-agents/
aina: 動画生成がコマンド1つで終わる時代だよ。試す前に費用を確認できる仕組みがあるのも、うっかり使いすぎを防げて安心だね。
---

Runwayは公式のコマンドラインツール「Runway CLI」を公開しました。12月23日に発表されたもので、Runway APIで使えるモデルをすべて、ターミナルのコマンドから呼び出せるようにした開発者向けの道具です。動画だけでなく、画像、音声、3Dメッシュまで扱えます。

## コマンド1つで生成から保存まで

使い方はシンプルで、インストール後にAPIキーでサインインし、モデルと指示文を指定して実行すると、生成の完了を待って結果のファイルを自動でダウンロードしてくれます。これまでAPIを使うには、ファイルのアップロードや進み具合の確認といった下準備のコードを自分で書く必要がありましたが、その部分をCLIが肩代わりします。

- 対応モデルは自分のプロジェクトの最新カタログから読み込むため、新しいモデルが出てもツールを更新せずに使えます
- Runway製のGen-4.5（1秒あたり12クレジット）だけでなく、Veo 3.1やKling、MiniMax H3など他社のモデルも並んでいます
- 料金はモデルごとにクレジット単価が一覧で確認できます

## 費用を払う前に試せる仕組み

生成の前にリクエストを手元のPCでチェックする「ドライラン」機能があり、実際に送る内容やアップロードするファイルの数を、クレジットを消費せずに確認できます。パイプでつないだときはJSON形式で結果が出力され、進み具合の表示は標準エラーに分かれるため、シェルスクリプトやCI、そしてClaude Codeのようなコーディングエージェントからも扱いやすい作りです。

## 導入方法と注意点

インストールはHomebrew、npm（Node.js 20以降、Windows含む）、単体バイナリの3通りで、CLI自体は無料でApache 2.0ライセンスのオープンソースです。ただし生成そのものは無料ではなく、Runway DevのアカウントとAPIキー、クレジットが必要です。料金はAPIと同じ体系で、使えるモデルは自分のワークスペースの権限によって変わります。まずモデル一覧で単価を確認し、ドライランで試してから本番の生成に進むのが安全です。
