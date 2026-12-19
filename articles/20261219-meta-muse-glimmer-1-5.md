---
title: Meta「Muse Glimmer 1.5」公開！30Bのオープンモデルが自分のPCで動く
date: 2026-12-19T20:00:00+09:00
genre: model
company: Meta
event: 2026-12-18 公開
summary: Metaが約296億パラメータのオープンモデル「Muse Glimmer 1.5」を公開しました。Apache 2.0で商用利用でき、100万トークン超の文脈と画像・動画入力に対応し、4ビット版は一般向けGPUやMacでの動作を狙います。
tags: Muse Glimmer, Meta, オープンモデル, ローカルAI
importance: 3
image: /img/articles/20261219-meta-muse-glimmer-1-5.jpg
source: Muse Glimmer 1.5 Model Card ｜ Hugging Face | https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B-INT4-assistant
source: Meta's Muse Glimmer 1.5: a 30B open model for local agents ｜ LLMs Ranked | https://llmsranked.com/news/muse-glimmer-1-5-launch/
aina: クラウドに送らず自分のPCでエージェントが動くのは、プライバシー面でもうれしい進化だよ。性能の数字はMeta発表が中心だから、手元の作業で比べるのが確実だね。
---

Meta Superintelligence Labsが、オープンモデル「Muse Glimmer 1.5」を公開しました。約296億パラメータのモデルで、重みはHugging Faceで公開され、ライセンスはApache 2.0です。クラウドのAPIではなく、自分のコンピューター上で動かすローカル運用を強く意識した設計になっています。

## サイズは据え置きで中身を強化

基盤の作りは前世代のMuse Glimmer 1.0と同じ効率的なアーキテクチャで、パラメータ数は増やしていません。そのうえで、エージェント作業とコーディングの能力、推論の効率、長い文脈の扱いを強化したとMetaは説明します。文脈の長さは100万トークンを超え、入力はテキストに加えて画像と動画にも対応し、出力はテキストです。知識のカットオフは2026年2月28日とされています。

Metaがモデルカードに載せた評価では、Artificial Analysis Intelligence Index（v5.0.2）で34となり、前世代の6から大きく伸びました。コーディング系のDeepSWE v1.1は74.1、画面操作のOSWorld v2.1は32.1です。ただし、これらは主にMeta自身が公表した数字で、独立した検証はこれから進む段階です。

## 4ビット版と推論エンジンも同時公開

- 重みはBF16のフル精度版に加え、NVFP4とINT4の2種類の4ビット版が用意されています
- NVFP4はNVIDIAのBlackwell世代GPU向け、INT4はApple M5以降や旧世代のNVIDIA、AMD、IntelのGPUやCPU向けです
- ローカル推論エンジン「muse-inference」もオープンソースで公開され、ローカルにHTTPサーバーを立ててツール呼び出しや複数セッションに対応します
- 安全性の評価では、社内ベンチマークでサイバー系の脱獄試行の98.3％を拒否したとしています

## ローカルで動かす選択肢が広がる

MetaはこのモデルをModel APIでは提供せず、重みをダウンロードして自分の環境で動かす形にしています。料金はトークン単位ではなく、自分のハードウェアと電気代がコストになります。一方で、オープンウェイトである以上、安全対策は微調整で弱められる可能性があるとMeta自身が注意を促しています。データを外に出さずにエージェントやコーディング支援を使いたい人にとって、試す価値のある選択肢が増えたと言えそうです。
