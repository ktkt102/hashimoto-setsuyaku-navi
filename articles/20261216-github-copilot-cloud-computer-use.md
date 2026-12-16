---
title: GitHub Copilotがクラウドで画面操作、自分の変更を自分でテストへ
date: 2026-12-16T20:00:00+09:00
genre: dev
company: GitHub
event: 2026-12-15 発表
summary: GitHubは12月15日、Copilotのクラウドセッションで「コンピューター操作」が使えるようになったと発表しました。クラウド上でアプリやブラウザーを直接操作し、スクリーンショットや動画で結果を共有できます。
tags: GitHub, Copilot, AIエージェント, 開発ツール
importance: 4
image: /img/articles/20261216-github-copilot-cloud-computer-use.jpg
source: GitHub Copilot now supports computer use in cloud sessions ｜ GitHub Changelog | https://blog.github.com/changelog/2026-12-15-github-copilot-computer-use-available-on-linux-and-in-the-cloud-select-an-option/
source: GitHub Copilot Computer Use in Cloud Sessions: What to Check ｜ i10X News | https://i10x.ai/news/github-copilot-computer-use-cloud-sessions-tailscale-agent-merge-ai-credits
aina: コードを書くだけじゃなく、クラウドでアプリを動かして画面まで確かめてくれるようになったよ。スクショや動画で見返せるから、人間は「本当に合ってるか」の確認に集中できそうだね。
---

GitHubは12月15日、GitHub Copilotのクラウドセッションで「コンピューター操作（computer use）」が使えるようになったと発表しました。自分のパソコンに開発環境を用意しなくても、クラウド上でCopilotにアプリの実行やテスト、デバッグを任せられるようになります。

## クラウドの作業環境でアプリとブラウザーを直接操作

コンピューター操作を使うと、Copilotはクラウド上の隔離された作業環境（サンドボックス）にあるデスクトップアプリや、あらかじめ入っているウェブブラウザーを直接操作できます。操作の様子はスクリーンショットや動画で共有されるため、変更が画面上でどう見え、どう動くかを利用者があとから確認できます。

- 対応する入口は、GitHub Copilotアプリ、Visual Studio Code、github.com、GitHub Mobileです
- 操作の対象はクラウドの作業環境の中だけで、利用者自身のパソコンのアプリやファイルではありません
- クラウドセッションではこの機能が標準で有効で、無効にできるのは組織側のポリシーだけと報じられています
- 機能は現在パブリックプレビューの段階です

## 同じ日にはレビュー修正の自動化も拡充

i10X Newsのまとめによると、GitHubは同じ12月15日にクラウドまわりの更新を複数発表しています。作業環境のターミナルやファイルブラウザーの一般提供、自分の端末から作業環境で動くアプリを開けるポート転送、Tailscale経由で社内ネットワークへつなぐ仕組みなどです。

さらに、プルリクエストを見守る「Agent Merge」は、失敗したワークフローや競合の解消に加えて、Copilotや人間のレビュー指摘、コードスキャンの警告への対応も自動で行えるようになりました。利用料金はプルリクエストを開いた人に請求され、フォークからのプルリクエストや積み重なったプルリクエストは対象外とされています。

## 「書く」から「確かめて直す」までをクラウドで

今回の更新で、Copilotの役割はコードを書くところから、実際に動かして確かめ、レビューの指摘を受けて直すところまで広がりました。一方で、画面の内容に想定外のものが混ざると意図しない操作につながりかねない点も指摘されています。便利さとあわせて、どの範囲まで自動で任せるかをチームで決めておくことが大切になりそうです。
