---
title: Google「Gemini Decision 2」公開、判断専用モデルが指標79で首位に並ぶ
date: 2026-12-16T11:00:00+09:00
genre: model
company: Google DeepMind
event: 2026-12-15 発表
summary: Google DeepMindが判断専用モデル「Gemini Decision 2」を公開しました。文章を生成せず、はい・いいえや選択式の問いに確率スコアを返す仕組みで、評価指標は79と首位タイ、応答は120〜170ミリ秒です。
tags: Gemini Decision 2, Google DeepMind, API, AIエージェント
importance: 3
image: /img/articles/20261216-google-gemini-decision-2.jpg
source: Gemini Decision 2: A frontier decision model | https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/
source: Gemini Decision 2: Google's Faster Decision Model | https://www.talkandroid.com/540867-gemini-decision-2-google-decision-model/
aina: 文章を書くAIじゃなくて、判断だけを速く返すAIだよ。大量のチェック作業をこなす裏方として、エージェントを支える存在になりそうだね。
---

Google DeepMindは12月15日、判断専用のモデル「Gemini Decision 2」を公開しました。文章を一語ずつ生成する通常のモデルとは違い、入力と決まった問いを受け取り、各選択肢の確率スコアを一度に返すのが特徴です。Google AI StudioのGemini Decisions APIからすぐに使え、Gemini for businessでは公開プレビューとして提供されます。

## 文章は書かず、確率だけを返す仕組み

入力にはテキストのほか、画像、音声、動画、PDFをそのまま使えます。問いは、はい・いいえ、選択式、基準に沿った採点の3種類で、1つの入力に対して数百の問いをミリ秒単位でまとめて評価できます。先月始まったDecisions APIでは、すでに300億件を超える判断が処理されたといいます。

- 評価指標「Artificial Analysis Decision Index」は79で首位タイ、前世代から13ポイント上昇
- APIの応答時間は120〜170ミリ秒で、前世代より高速化
- 1回のリクエストで最大256Kトークンの長文や記録を扱える
- 料金は入力100万トークンあたり0.10ドルで据え置き、出力トークンは無料

## 強くなったのは長文・映像・振り分け

改善が大きいのは、多段階の推論、長文脈の評価、採点、多言語理解、そして画像や動画をそのまま扱う処理だと説明されています。実演では、100件のPDF契約書を1秒未満で確認して署名のない3件を見つけたり、問い合わせ音声を文字起こしなしに担当部門へ振り分けたりする例が示されました。

Google社内でも利用が進んでいて、YouTubeのおすすめではコンテンツの品質信号の評価に、Googleショッピングでは送料や総額を踏まえた商品の選別に使われています。外部の早期利用企業では、通話録音の品質チェックや、画像・動画の異常の深刻度判定などに使われているそうです。

## チャットではなく部品としてのAI

このモデルは、利用者が直接チャットする相手ではなく、アプリや業務システムに組み込む部品という位置づけです。共有した入力は、問いがいくつあっても1回分だけ課金されるため、大量の確認作業を一定のコストで回しやすい設計になっています。AIエージェントが道具を使うかどうかを判断する場面でも活用が見込まれており、「考えるAI」と「判断するAI」を分ける流れが進んでいます。
