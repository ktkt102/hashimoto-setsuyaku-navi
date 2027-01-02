---
title: Arcee AIが新モデル「Neo」2本を公開！層を繰り返す426Bと65兆トークン学習の206B
date: 2027-01-02T17:00:00+09:00
genre: model
company: Arcee AI
event: 2027-01-01 公開
summary: 米Arcee AIが第2世代の事前学習モデル「Neo」2本をHugging Faceで公開しました。層を繰り返し使う426BのNeo-Flash-Baseと、65兆トークンで学習した206BのNeo-Lite-Baseで、どちらも指示調整前のベースモデルです。
tags: Arcee AI, Neo-Flash-Base, Neo-Lite-Base, オープンモデル, Hugging Face
importance: 3
image: /img/articles/20270102-arcee-neo-open-models.jpg
source: arcee-ai/Neo-Flash-Base ｜ Hugging Face | https://huggingface.co/arcee-ai/Neo-Flash-Base
source: arcee-ai/Neo-Lite-Base ｜ Hugging Face | https://huggingface.co/arcee-ai/Neo-Lite-Base
source: Arcee releases Neo-Flash and Neo-Lite, two open base models with even the smaller one requiring a 215 GB download ｜ Neural Brew | https://neuralbrew.ai/en/articles/2027/01/arcee-neo-flash-neo-lite-open-weights-looped-layers-downloads/
aina: 同じ層を繰り返して深く見せる工夫と、学習量で押し切る方法を並べて比べられるのが面白いよ。ただダウンロードは数百GB級だから、気軽に試せる大きさではないね。
---

米国のAI企業Arcee AIが2027年1月1日、第2世代の事前学習モデル「Arcee Neo」の最初の2本として、Neo-Flash-BaseとNeo-Lite-Baseの重みをHugging Faceで公開しました。どちらも疎なMixture-of-Experts（MoE）方式で、文脈長は52万4288トークン（512K）、ライセンスはOpenMDW-1.1です。方針の異なる2つの実験を並べて公開した形で、注目を集めています。

## 層を繰り返すNeo-Flash-Base

Neo-Flash-Baseは総パラメータ4260億のモデルです。48層のうち中間の24層を1トークンにつき3回通す「レイヤールーピング」で、実効的な深さを96層にしています。1回の通過で有効になるパラメータは70億4000万ですが、繰り返し分を数えると131億9000万の重み活性化になります。学習は18兆トークンで、うちコードが約4割を占めます。Arcee AIは、自社の内部評価で前世代のTrinity Largeよりコード分野のスコアが5.16ポイント高く、学習計算量は約24％少なく済んだとしていますが、これは同社自身の測定です。

## 学習量で押すNeo-Lite-Base

Neo-Lite-Baseは総パラメータ2060億、1トークンあたりの有効パラメータは40億7000万で、レイヤールーピングは使いません。その代わりに学習量が65兆トークンと大きく、Arcee AIはオープンウェイトの言語モデルとして公表されている最大級の学習トークン量だと説明しています。もともと社内用に学習されたモデルで、今回あわせて公開されました。

- Neo-Flash-Base：426B、18兆トークン学習、BF16のダウンロードは約852GB（推論用のEP4版は約340GB）
- Neo-Lite-Base：206B、65兆トークン学習、BF16のダウンロードは約413GB（推論用のEP4版は約215GB）
- どちらも文脈長512K、ライセンスはOpenMDW-1.1

## まだ「土台」の段階です

どちらのモデルも指示調整をしていないベースモデルで、チャット形式のテンプレートはなく、文章補完や追加学習のための土台という位置づけです。生成文には誤りや学習データの偏りが含まれる可能性があると、モデルカードでも注意されています。また、重み自体が数百GB規模で、Arcee AIの動作確認もNVIDIA GB300を4基使う構成で行われているため、個人のPCで気軽に動かせるものではありません。Arcee AIは、事後学習済みのNeoモデルと技術レポートを今後公開する予定だとしています。第三者による独立した評価はまだ出ておらず、性能の数字は今後の検証待ちです。
