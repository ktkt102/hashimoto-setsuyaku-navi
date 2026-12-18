---
title: Thinking Machinesが同時対話モデル「Inkling Interaction」を公開
date: 2026-12-18T20:00:00+09:00
genre: voice
company: Thinking Machines Lab
event: 2026-12-17 公開
summary: 元OpenAI CTOのミラ・ムラティ氏が率いるThinking Machines Labが、聞く・見る・話すを同時に行う対話モデル「Inkling Interaction」を公開しました。会話を続けながら裏側で作業も進める設計で、米国では無料で試せます。
tags: Inkling Interaction, Thinking Machines, リアルタイムAI, 音声AI
importance: 4
image: /img/articles/20261218-thinking-machines-inkling-interaction.jpg
source: Introducing Inkling Interaction ｜ Thinking Machines Lab | https://thinkingmachines.ai/news/inkling-interaction/
source: Thinking Machines launches its real-time AI model in limited preview ｜ TechCrunch | https://techcrunch.com/2026/12/17/thinking-machines-launches-its-real-time-ai-model-in-limited-preview-about-seven-months-after-first-showing-it/
aina: 話している間に裏で調べ物や作業まで進めてくれるのは、人間の相棒に近い動きだね。割り込むか黙るかを自分で判断する、という発想も面白いよ。
---

Thinking Machines Labは12月17日、リアルタイム対話に特化したモデル「Inkling Interaction」を公開しました。同社は元OpenAI CTOのミラ・ムラティ氏が率いるスタートアップで、今年5月に示した「インタラクションモデル」の研究プレビューを、一般の人が試せる形に進めたものです。米国では無料のプレイグラウンドが開かれ、開発者向けのAPIは順番待ちの受付が始まっています。

## 聞く・見る・話すを1つの流れで処理

Inkling Interactionは、音声と映像と画面共有を同時に扱います。200ミリ秒ごとの小さな単位で聞く・見る・話すを並行して進めるため、相手の話に割り込むか、黙って聞き続けるかといった判断も、モデル自身がその場で行います。Inkling 2ファミリーのモデルで、総パラメータは約4100億、実際に働く活性パラメータは約116億です。

- 常時オンで、利用者が見ているもの・言っていること・していることを追い続けます
- 全二重の学習データを従来の4倍、4000億トークンに増やして訓練しました
- 音声のトークン化を20Hzから10Hzに半減し、推論コストを下げています

## 会話を止めずに裏側で作業を分担

もう1つの特徴が「フォーク」と呼ぶ並行処理です。会話の本流とは別に枝分かれした処理を立ち上げ、ツール呼び出しや時間のかかる推論を裏側で進め、結果が返ってきたら会話に合流させます。これにより、話しかけながら図や3Dモデル、Webページを作るといった使い方や、画面を見ながら設定変更を案内するといった使い方を想定しています。同社発表のベンチマークでは、音声同士の対話指標「Speech to Speech Index」で単体86.9、背面モデル併用で87.4となり、Gemini 4 Liveの86.6をわずかに上回りました。ただし、これは同社が示した比較であり、独立した検証はこれからです。

## 提供範囲と注意点

プレイグラウンドは米国の18歳以上が対象で、支払い方法の確認が必要ですが無料で使え、1日15回まで、1回あたり最長6分です。APIはまず一部の設計パートナー向けのプレビューで、今後数か月で順次広げる計画です。同社は弱点も明かしています。

- 利用者の話が終わるまでツール呼び出しを待ってしまうことが多いです
- 依存関係の多い長い作業の連鎖では、単体では手順を見失うことがあります
- プレイグラウンドの映像は毎秒1フレームのため、速い動きを取りこぼすことがあります
- 読み取りにくい文字を、読めないと言う代わりに推測で補ってしまうことがあります

「ターンを交代する」前提から離れ、会話と作業を同時に進める設計がどこまで実用になるかは、今後のAPI公開と第三者の評価で見えてきそうです。
