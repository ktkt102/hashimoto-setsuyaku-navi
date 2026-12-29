---
title: OpenAIのCodex Cloud、iPhoneアプリをその場で試せるプレビュー対応に
date: 2026-12-29T20:00:00+09:00
genre: dev
company: OpenAI
event: 2026-12-28 発表
summary: OpenAIがCodex CloudにiPhoneとiPad向けアプリのライブプレビューを追加しました。Xcodeの準備なしに、チャットの横でアプリを触って確かめ、言葉で直しを頼めます。対象はChatGPTのPlus、Pro、Businessです。
tags: OpenAI, Codex, ChatGPT, iPhone
importance: 4
image: /img/articles/20261229-openai-codex-cloud-ios-preview.jpg
source: Using Codex Cloud ｜ OpenAI Help Center | https://help.openai.com/en/articles/20001545-using-codex-cloud
source: OpenAI's Codex Cloud adds support for live app previews on iPhones and iPads ｜ SiliconANGLE | https://siliconangle.com/2026/12/28/openais-codex-cloud-adds-support-for-live-app-previews-on-iphones-and-ipads/
aina: Macがなくても、スマホからアプリの試作を触って直せるのは手軽でいいよね。ただ、本物のアプリとして入れる段階では結局MacとXcodeが要る点は覚えておきたいよ。
---

OpenAIは12月28日、クラウドでコード作成を任せられる「Codex Cloud」に、iPhoneとiPad向けアプリのライブプレビュー機能を追加したと発表しました。作りたいアプリを言葉で伝えると、チャットの横に実際に触れるプレビューが表示され、その場で直しを頼めます。Appleの開発ツール「Xcode」の準備は要りません。

## 使い方はチャットで伝えて触って直すだけ

公式ヘルプによると、対象はChatGPTのPlus、Pro、BusinessでCodex Cloudを使える人です。クラウドのタスクの中で作りたいアプリを説明し、プレビューを見せてほしいと伝えると、ブラウザ上でアプリを試せます。スマホで試したい場合は、そのクラウド環境を持つアカウントでサインインし、チャット内の非公開リンクを開きます。

発表時のデモでは、スノーボードゲームに「バク宙を追加して」と頼む例が示されました。Codexがコードを書き換えて「Flip」ボタンを加え、遊べるプレビューが表示され、ボタンの位置が気に入らなければ言葉で移動を頼めます。

- 対象はiPhoneとiPad向けアプリで、プレビューはブラウザで動きます
- AndroidとApple Watchのプレビューには対応していません
- プレビューのリンクを開いても、アプリが端末にインストールされるわけではありません

## 正式な公開には今までどおりMacが必要

注意点もあります。プレビューで試せるのは試作の確認までで、本物のアプリとしてビルドし、署名して端末に入れるには、Xcodeを入れたMacが必要です。また報道によると、プレビューが対応するSwiftUIは一部にとどまるため、凝った機能を使うアプリでは表示が実物と異なる場合があります。

それでも、Macを持っていない人や、外出先でスマホだけのときでも、アプリのアイデアを形にして触って確かめられるようになった意味は大きいです。試作の入り口のハードルが下がり、思いついた画面や操作をすぐ試す使い方が広がりそうです。
