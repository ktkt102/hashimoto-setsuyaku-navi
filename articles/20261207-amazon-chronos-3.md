---
title: Amazon、時系列予測AI「Chronos-3」を公開！文章メモで予測を調整、オープン提供
date: 2026-12-07T14:00:00+09:00
genre: model
company: Amazon
event: 2026-12-04 公開
summary: Amazonが時系列予測の基盤モデル「Chronos-3」を公開しました。祝日やイベントを文章で伝えるだけで予測を調整でき、5つのサイズがApache 2.0でオープン提供されます。
tags: Chronos-3, Amazon, 時系列予測, オープンモデル
importance: 3
image: /img/articles/20261207-amazon-chronos-3.jpg
source: Introducing Chronos-3: Steering forecasts with natural language ｜ Amazon Science | https://www.amazon.science/blog/introducing-chronos-3-steering-forecasts-with-natural-language
source: Amazon Releases Chronos-3, a 1.5B Time Series Model Steered by Text ｜ MarkTechPost | https://www.marktechpost.com/2026/12/05/amazon-chronos-3-time-series-foundation-model/?amp=1
aina: 祝日やセールの事情を文章で渡すだけで予測が変わるのは、現場の人には分かりやすい進化だと思うよ。数字にしにくい事情をそのまま使えるのが強みだね。
---

Amazonは12月4日、時系列予測の基盤モデル「Chronos-3」を公開しました。売上や電力需要のような数値の並びから未来を予測するモデルで、最大の特徴は、祝日やイベントといった背景情報を文章で伝えて予測に反映できる点です。モデルの重みはApache 2.0ライセンスで公開されています。

## 文章で予測を「操縦」できる

従来、祝日などの影響を予測に入れるには、数値化した補助データを手作業で用意する必要がありました。Chronos-3では、「来週の月曜は祝日で、過去2回は需要がこれだけ下がった」といったメモを渡すだけで、予測がその内容に沿って変わります。仕組みとしては、大規模言語モデルがメモを決まった型の文に翻訳し、テキストエンコーダがそれを予測モデルへ渡す形です。学習には、急な増減や水準の変化といった出来事を合成データに埋め込み、文章で説明を付けたデータを大量に用意したといいます。

Amazonが示した適用例では、文章の効果が数字でも表れています。

- オーストリアの電力需要では、イースター月曜のメモで予測誤差が53%減りました
- 新店舗の売上では、本格営業の開始を伝えることで誤差が79%減りました
- クラウドのモデル移行では、新旧の需要の移り変わりを予測し、誤差が92%減りました

新しいベンチマーク「fev-text」でも、文章の活用で予測誤差が平均で約30%減ったとしています。

## 性能とサイズ

Chronos-3はTinyからLargeまでの5サイズで、パラメータ数は2,500万から15億まであります。入力できるデータの長さは前世代の4倍となる32,768ステップに広がりました。Amazonの評価では、最大のLargeが3つのベンチマーク（fev-bench、GIFT-Eval、TIME）で首位となり、中間のBaseでも前世代のChronos-2を90%のタスクで上回りました。期間全体の合計・最大・最小を直接予測する集計機能も新しく入り、時点ごとの予測を単純に合計するより誤差を最大30%減らせるといいます。なお、これらの数値はAmazon自身の評価によるものです。

## 使い方とコスト

大規模言語モデルに予測そのものを直させる方式と比べると、翻訳だけに使う今回の方式は約12倍速く、Amazon Bedrockの料金での試算では1,000件の予測が約27ドルと、約98%安くなるとされています。ChronosシリーズはHugging Faceで累計13億回以上ダウンロードされており、需要予測や在庫計画など、文章でしか残っていない現場の事情を予測に生かしたい場面で、新しい選択肢になりそうです。
