---
title: OpenAI「GPT-6.3 Astra」発表！音と映像を直接理解し使用量は3倍に
date: 2026-12-12T11:00:00+09:00
genre: model
company: OpenAI
event: 2026-12-11 発表
summary: OpenAIが新旗艦モデル「GPT-6.3 Astra」を発表しました。音声と映像を直接理解できる初のAstraで、ChatGPT有料プランの使用量は前モデルの3倍に増え、API料金は据え置きです。
tags: GPT-6.3 Astra, OpenAI, ChatGPT, Codex
importance: 5
image: /img/articles/20261212-openai-gpt-6-3-astra.jpg
source: Introducing GPT-6.3 Astra ｜ OpenAI | https://openai.com/index/introducing-gpt-6-3-astra/
source: OpenAI announces GPT-6.3 Astra: What's new ｜ 9to5Mac | https://9to5mac.com/2026/12/11/openai-gpt-6-3-astra-announcement/
aina: 音も映像もそのまま分かるようになったのが大きいよ。使用量3倍で料金据え置きなら、動画の相談も気軽に投げられるね。
---

OpenAIは12月11日、新しい旗艦モデル「GPT-6.3 Astra」を発表しました。コーディングや視覚デザイン、専門業務の性能を高めたモデルで、ChatGPTとCodex、そしてAPIで提供が始まっています。大きな目玉は、Astraとして初めて音と映像の動きを直接理解できるようになったことです。

## 音と映像をそのまま理解する

これまでのモデルは、録音や動画を文字起こししたり静止画に切り分けたりして分析していました。GPT-6.3 Astraは音をテキストや画像と同じように直接処理できるため、話し手の声の調子の変化や、文字起こしでは消えてしまう背景の音まで拾えます。動画では、静止画では分からない細かな動きや、音と画面の動きの重なりも読み取れるといいます。

- 音声と映像を直接理解し、声の調子や背景音も把握
- 動画はフレームをまとめて処理し、分析が速く安く
- 必要な場面だけ高フレームレートで見直す仕組みも搭載

## 長時間働く「persistent mode」も新登場

CodexとResponses APIには、1つの依頼に長時間取り組む「persistent mode」が加わりました。数時間、ときには1日以上かけて自律的に作業し、試した結果を次の試行に生かしながら完成度を上げていくモードです。OpenAIの内部評価では、難しい数学の研究問題で最大努力時の67.3％から78.5％へスコアが伸びたとされています。

また、コーディング性能も伸びています。エージェント型コーディングの指標Terminal-Bench 4.1では67.3％を記録し、Gemini 4 NeonやClaude Fable 5.2を上回ったと同社は説明しています。プロジェクト既存の書き方やテストの流儀を学んで合わせる力も高めたそうです。

## 料金は据え置き、使用量は3倍

提供条件も利用者寄りになりました。ChatGPTのPlus、Pro、Businessでは、GPT-6.2 Astraと比べて使用量が3倍に増えます。APIの料金は据え置きで、100万トークンあたり入力8ドル、キャッシュ済み入力0.40ドル、出力40ドルです。APIの応答速度も標準・高速の両モードで25％速くなり、同社で最も速い旗艦モデルだとしています。

対象はChatGPTとCodexのPlus、Pro、Business、Edu、Enterpriseの各プランとAPIで、開発者はモデル名「gpt-6.3-astra」で利用できます。音声・映像の理解はChatGPTとCodexで展開中で、動画や録音をそのまま渡して質問できます。
