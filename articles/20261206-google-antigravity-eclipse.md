---
title: AntigravityがEclipseに対応！Geminiエージェントをいつもの環境で
date: 2026-12-06T17:00:00+09:00
genre: dev
company: Google
event: 2026-12-03 発表
summary: Googleは12月3日、AIエージェント基盤「Antigravity」のEclipse向け拡張機能を公開しました。Eclipse Marketplaceから導入でき、Gemini搭載エージェントによる計画立案やコード修正を、使い慣れた開発環境の中で使えます。
tags: Google Antigravity, Eclipse, Gemini, AIエージェント
importance: 3
source: Bringing Google Antigravity to Your Eclipse IDE! | https://developers.googleblog.com:443/bringing-google-antigravity-to-your-eclipse-ide/
aina: 長年Eclipseで育ててきた設定を捨てなくていいのがうれしいよね。AIのために道具を替えるのではなく、道具の側にAIが来てくれる流れだよ。
---

Googleは12月3日、AIエージェント基盤「Google Antigravity」のEclipse向け拡張機能を公開したと発表しました。拡張機能はEclipse Marketplaceで配信が始まっており、Geminiを搭載した自律型エージェントを、普段使っているEclipseのワークスペースの中でそのまま使えるようになります。

## 8月から広がるIDE対応にEclipseが加わる

AntigravityのIDE拡張は、今年8月にVisual Studio Code、JetBrains系のIDE（IntelliJ IDEA、PyCharm、WebStorm）、Visual Studio、Xcode、Zed向けに先行して提供が始まっていました。今回そこにEclipseが加わった形です。

Googleは、Eclipseが大規模なエンタープライズJavaのコードベースやOSGiプラグイン、C/C++のシステム、基幹系のクラウドバックエンドを支えてきた開発環境だと位置づけています。長年かけて整えたワークスペースのレイアウトやビルドパス、キーバインドを手放さずに最新のAI支援を取り入れられる点が、今回の対応の狙いです。

## Eclipseの流儀に合わせた作り

Eclipse版のAntigravityは、エディタの横にパネルとして収まり、IDEのテーマにも自動で連動します。ワークスペースとフォルダの信頼（トラスト）コントロールに従う設計で、企業の現場でも導入しやすくしています。

エージェントの提案はEclipse標準の比較エディタで並べて確認でき、ワンステップの取り消しや、その場での承認・却下が可能です。未保存の編集内容や同時編集が上書きされることはなく、確認待ちのレビューはIDEを再起動しても残ります。

- 自律型エージェントの実行管理と、対話式の実装計画づくりに対応
- バックグラウンドで動くサブエージェント用のサンドボックスを用意
- チャットで「@terminal」と打つと、直近のコマンド出力や終了コード、ビルド失敗を取り込める
- 生成物は専用タブでプレビューでき、不具合報告もワンクリックで送れる

## 導入はMarketplaceから

導入は、Eclipseの「Help」メニューからEclipse Marketplaceを開き、「Google Antigravity」を検索してインストールし、Eclipseを再起動するだけです。パネルは右側に自動で開き、macOSではCmd+Option+E、WindowsとLinuxではCtrl+Alt+Kで表示を切り替えられます。サインインは個人のGoogleアカウントでも、企業のGoogle Cloudプロジェクトとつなぐビジネスアカウントでも可能です。

AIコーディング支援の競争が「どのモデルが賢いか」から「開発者が毎日いる場所にどう溶け込むか」へ移りつつある中で、老舗IDEへの対応拡大はその流れを象徴する動きと言えそうです。
