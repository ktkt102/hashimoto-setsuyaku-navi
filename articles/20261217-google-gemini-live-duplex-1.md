---
title: Google、話しながら見て聞ける全二重AI「Gemini Live Duplex 1」を発表
date: 2026-12-17T17:00:00+09:00
genre: voice
company: Google DeepMind
event: 2026-12-16 発表
summary: Google DeepMindが12月16日、話しながら見て聞ける初の全二重モデル「Gemini Live Duplex 1」と、70言語超対応の「Gemini Live 1」を発表しました。順番待ちをしない自然な音声対話が、開発者向けに提供開始されています。
tags: Gemini, Gemini Live, 音声AI, Google DeepMind
importance: 4
image: /img/articles/20261217-google-gemini-live-duplex-1.jpg
source: Pushing the frontier of natural conversations with Gemini Live 1 and Gemini Live Duplex 1 ｜ Google Blog | https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/
source: Gemini Live 1 and Gemini Live Duplex 1 Arrive From Google ｜ TalkAndroid | https://www.talkandroid.com/541090-gemini-live-1-gemini-live-duplex-1/
aina: 話し終わるのを待たずに相づちを打ったり、間違いをその場で指摘したりできるAIは、人との会話にぐっと近づいた感じだよ。まずは英語中心だけど、スマホのGemini Liveの進化も楽しみだね。
---

Google DeepMindは2026年12月16日、リアルタイム音声・映像対話の新モデル「Gemini Live 1」と「Gemini Live Duplex 1」を発表しました。両モデルはGemini 4 Liveの基盤を強化したもので、より温かく表現豊かな声と、映像や画面のリアルタイム理解を備えています。どちらもGoogle AI Studioで試すことができ、Live Interactions API経由で開発に使えます。

## 順番待ちをしない「全二重」の対話

Gemini Live Duplex 1は、Googleにとって初の全二重モデルです。相手が話し終わるのを待つ従来のターン制と違い、見て、聞いて、話すことを同時に行えます。話の途中で「うんうん」といった相づちを打ったり、考え違いがあればその場で割り込んで指摘したりと、人同士の共同作業に近いやり取りを目指しています。

- 相づちや短い反応を挟んでも、会話の流れが止まらない
- 話しながらカメラ映像を見続け、描きかけの絵の内容を当てられる
- 割り込みや背景の話し声への対応を測るFull-Duplex-Bench v1.5で平均88.4％を記録
- 音声対話の指標Artificial Analysis Speech-to-Speech Indexでは初登場で1位

映像と音声を同時に扱う評価のため、新しいベンチマーク「LiveAV-Bench」もあわせて公開されました。Duplex 1は主に英語に最適化されており、対応する声は2000種類以上とされています。

## Live 1は実務向け、Geminiアプリにも展開

もう一方のGemini Live 1は、世界規模の音声エージェント向けの実務モデルです。70以上の言語と2000種類以上の声に対応し、多言語でのタスク完了率を測るTau-Bench 3.0 Voiceでは88.0％と、前世代の79.2％から大きく伸ばしました。複数ステップのツール実行中も、繰り返しの決まり文句を避けて自然に話し続けられる点も改良点です。

- Geminiアプリのモバイル版Gemini Liveに、Live 1が提供開始
- 両モデルとも、キャッシュ済み入力トークンが95％割引になる暗黙的キャッシュに対応
- すべての音声ストリームには、AI生成と判別できるSynthIDの電子透かしが入る

## まず開発者向け、一般向けはLive 1から

現時点で全二重のDuplex 1を使えるのは、AI StudioとAPIを利用する開発者が中心です。一般の利用者が触れるのは、Geminiアプリに展開が始まったLive 1のほうになります。相づちを打つ短い反応が有害な内容への同意と受け取られないよう、安全評価やガードレールも連続した対話向けに見直されたとGoogleは説明しています。ベンチマークの数字はGoogle公表のものである点には注意が必要ですが、音声AIが「順番に話す」段階から「一緒に考える」段階へ進む転機として注目されます。
