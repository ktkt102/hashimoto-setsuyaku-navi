---
title: Mistral 5 NanoとFlashをプレビュー公開、NVIDIA共同開発の軽量オープンモデル
date: 2026-12-18T17:00:00+09:00
genre: model
company: Mistral AI
event: 2026-12-17 発表
summary: Mistral AIが新ファミリー「Mistral 5」のNanoとFlashをプレビュー公開しました。NVIDIAと共同で事前学習したオープンウェイトモデルで、小さいサイズのまま高い性能を目指し、重みはHugging Faceで入手できます。
tags: Mistral 5, オープンモデル, NVIDIA, MoE
importance: 4
image: /img/articles/20261218-mistral-5-nano-flash.jpg
source: Mistral 5. Nano and Flash ｜ Mistral AI | https://mistral.ai/news/mistral-5/
source: Mistral announces Nano and Flash, the first two Mistral 5 AI family models ｜ SiliconANGLE | https://siliconangle.com/2026/12/17/mistral-announces-nano-and-flash-the-first-two-mistral-5-ai-family-models/
aina: 小さいのに賢い、という方向がオープンウェイトの主戦場になってきたね。自前のGPUで動かせる選択肢が増えるのは、データを外に出したくない人にもうれしいはずだよ。
---

Mistral AIは12月17日、新しいモデルファミリー「Mistral 5」の最初の2モデルとして、Mistral 5 NanoとMistral 5 Flashのプレビューを発表しました。どちらも重みを公開するオープンウェイトモデルで、NVIDIAおよびNemotron Coalitionと緊密に連携して開発されました。事前学習はMistralとNemotronのチームが共同で行い、事後学習はMistralが担当したと説明されています。

## 2モデルの大きさと位置づけ

Nanoは総パラメータ95B（約950億）で、実際に働く活性パラメータは7Bです。同社は、平均的な最先端モデルの約10分の1のサイズで最先端級の知能を目指したとし、NVIDIAのHopper GPU 1枚で動かせるとしています。Flashは総パラメータ422B（活性24B）で、Artificial Analysis Intelligence Indexのスコアは40.4でした。同社は、最新のDeepSeek、GLM、Qwenのモデルにかなり小さいサイズで匹敵すると述べています。

- Nano：総95B／活性7B、Hopper GPU 1枚で実行可能
- Flash：総422B／活性24B、同指数スコア40.4
- どちらもプレビュー版で、今後さらに改善予定

## 料金と入手方法

重みはHugging Faceからダウンロードでき、OpenRouterやMistralのプラットフォームからも利用できます。Mistral Vibeの有料ユーザーにも提供されます。プレビュー期間のAPI料金は、100万トークンあたりFlashが入力0.21ドル、キャッシュ入力0.025ドル、出力0.60ドルで、Nanoは入力0.105ドル、キャッシュ入力0.0125ドル、出力0.30ドルです。ライセンスは改変MITとされる「Mistral Ecosystem Open-Weight 5」で、モデルホスターや大企業など大きな収益を得る使い方には条件があると案内されています。

## 実務での評価と注意点

同社は自社のモノレポから作った200件の実際のコーディング課題で、Flashが77％を解いたと報告しました。サイバー防御でも、Nanoが防御タスクでオープンモデルの最高水準に並び、悪意あるサイバー依頼への拒否率が高いとしています。ただし、これらの性能や料金はプレビュー時点の同社発表であり、独立した検証はこれからです。本番利用では、自分の用途で品質とコストを確かめてから判断するのが安全です。
