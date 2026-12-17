---
title: AIへの頼み方で答えが変わる！プロンプトの書き方の基本ガイド
date: 2026-12-17T14:00:00+09:00
genre: chat
summary: ChatGPTやClaude、Geminiに聞いても思った答えが返ってこない。そんなときは頼み方、つまりプロンプトを少し工夫するだけで改善することが多いです。OpenAI、Anthropic、Googleの公式ガイドに共通する基本をまとめました。
tags: プロンプト, ChatGPT, Claude, Gemini, 使い方
importance: 3
image: /img/articles/20261217-prompt-writing-guide.jpg
source: Prompt engineering best practices for ChatGPT ｜ OpenAI Help Center | https://help.openai.com/en/articles/10032626-prompt-engineering-best-practices-for-chatgpt
source: Prompting best practices ｜ Claude Platform Docs | https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices
source: ビジネスで効果を発揮する AI プロンプトの書き方 ｜ Gemini for Workspace | https://workspace.google.co.jp/intl/ja/resources/ai/writing-effective-prompts/
aina: AIは察してくれる相手じゃなくて、優秀だけど事情を知らない新人さんみたいなものだよ。誰に・何を・どんな形で、を先に渡すだけで答えの精度がぐっと上がるよ。
---

生成AIに質問しても、思っていたのと違う答えが返ってくることがあります。その原因の多くはモデルの性能ではなく、頼み方である「プロンプト」の情報不足です。OpenAI、Anthropic、Googleの公式ガイドは表現こそ違いますが、共通して「明確に、具体的に伝えること」を第一に挙げています。

## まず入れるべき4つの要素

GoogleのGemini向けガイドでは、効果的なプロンプトの要素として「ペルソナ」「タスク」「背景情報」「形式」の4つを挙げています。誰の立場で答えるのか、何をしてほしいのか、なぜそれが必要なのか、どんな形で出すのか。この4つがそろうだけで、一般論ではない、自分の状況に合った答えが返りやすくなります。

- ペルソナ：例「あなたは中小企業の経理担当です」
- タスク：例「この領収書一覧を月別に集計してください」
- 背景情報：例「確定申告の準備で、勘定科目ごとに分けたいです」
- 形式：例「表形式で、300文字以内の説明を付けてください」

## 例を見せるのが一番早い近道

AnthropicのClaude向けガイドでは、望む出力の例を3〜5個見せる方法を、形式やトーンを安定させる最も確実な手段の一つとしています。また、指示の理由を添えると、AIが意図を汲んで応用しやすくなることも紹介されています。「してはいけない」だけを並べるより、「何をしてほしいか」を前向きに書くのがコツです。

## 一度で完成させようとしない

OpenAIのChatGPT向けガイドが強調するのが、反復による改善です。最初の答えを見て、足りない背景を足す、条件を狭める、頼み方を簡単にする、といった修正を重ねる前提で使うと、結果が安定します。大きな作業は一度に頼まず、小さな依頼に分けることも有効です。

- 最初の答えで方向性を確認する
- 違う点は「どこが・どう違うか」を具体的に伝える
- トーンは「丁寧に」「親しみやすく」など形容詞で指定する

## まとめ

プロンプトの基本は、特別な呪文ではなく「相手が迷わない依頼書」を書くことです。4つの要素を入れる、例を見せる、一度で決めようとしない。この3点を意識するだけで、どのAIチャットでも答えの質は大きく変わります。
