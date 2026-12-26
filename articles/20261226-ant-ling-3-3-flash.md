---
title: Ant Group「Ling-3.3-flash」をMITで公開！560B規模で知能指数41に
date: 2026-12-26T20:00:00+09:00
genre: model
company: Ant Group
event: 2026-12-26 発表
summary: Ant Groupが多モーダルモデル「Ling-3.3-flash」をMITライセンスで公開しました。総パラメータ560Bのまま知能指数は30から41へ上がり、処理速度も最大2.75倍になりました。
tags: Ling-3.3-flash, Ant Group, オープンモデル, MoE
importance: 4
image: /img/articles/20261226-ant-ling-3-3-flash.jpg
source: Ant Group Open-Sources Ling-3.3-flash with Major Agentic Gains and Up to 2.75x Throughput at the Same Model Scale ｜ Business Wire | https://www.businesswire.com/news/home/20261225944009/en/Ant-Group-Open-Sources-Ling-3.3-flash-with-Major-Agentic-Gains-and-Up-to-2.75x-Throughput-at-the-Same-Model-Scale
source: MIT license, 566.7GB of weights, eight H200s: Ant's Ling-3.3-flash opens the license but not the door ｜ Jiazhuang AI | https://jiazhuangai.com/articles/inclusionai-ling-3-3-flash-mit-560b-open-weights-20261225-en
aina: 560B級がMITで出てくるのは大きいよ。ただ重みが約567GBでGPU8枚級が前提だから、個人で動かす話じゃなくて、企業や研究機関向けの開放だね。
---

Ant Groupは2026年12月26日、多モーダルモデル「Ling-3.3-flash」をオープンソースで公開したと発表しました。ライセンスはMITで、重みはHugging FaceとModelScopeで入手でき、モデルカードにはSGLangとvLLMのクイックスタートも用意されています。

## 規模は同じで性能が大きく向上

Ling-3.3-flashはMoE（専門家の混合）方式のモデルで、総パラメータは前世代と同じ560B、1トークンあたりの活性化パラメータは25Bです。テキスト、画像、動画を入力でき、コンテキストウィンドウは100万トークンあります。

- Artificial Analysis Intelligence Index（v5.1.1）は30から41へ上昇し、オープンウェイトのFlashモデルで首位、全オープンモデルでも2位とされています
- アプリをまたぐ作業の目標達成率は54.5％から78.7％へ上がりました
- ターミナル作業のベンチマークTerminal-Bench 4.1では合格率61.1％を記録しました
- 公式APIの料金は入力100万トークンあたり2.2元、出力8.8元、キャッシュ済み入力は0.22元です

## 処理効率も最大2.75倍に

同じハードウェア条件でのコード生成テストでは、入力128K〜256Kトークンのときの最大スループットが前世代の2.75倍になりました。入力20K〜128Kトークンでも51.9〜63.6％の向上とされています。また、画像32枚を含む入力での最初のトークンが出るまでの時間は25.11秒から12.34秒へと、約半分に短くなりました。

## 公開されても動かすには大きな設備が必要

一方で、重みファイルはFP8形式で約566.7GBと大きく、公式の実行レシピは141GB級のGPUを8枚使う構成が前提とされています。MITライセンスなので商用利用や改変の自由度は高いものの、個人のPCで手軽に動かせるモデルではありません。性能の数字は主に発表側の測定によるもので、外部による再現検証はこれからという点にも注意が必要です。

規模を変えずに賢さと速さを伸ばし、しかも許諾の自由度が高い形で公開した点が今回の特徴です。大規模なオープンモデルを企業や研究機関がどう取り込んでいくか、今後の活用事例が注目されます。
