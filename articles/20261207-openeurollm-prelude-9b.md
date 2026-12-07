---
title: 欧州発の完全オープンモデル「Prelude 9B」公開！データもコードも全部入り
date: 2026-12-07T11:00:00+09:00
genre: model
company: OpenEuroLLM
event: 2026-12-03 公開
summary: EUが支援するOpenEuroLLMが初の公式モデル「Prelude 9B」を公開しました。約90億パラメータの基盤モデルで、学習データやコード、訓練ログまでApache 2.0で丸ごと公開する徹底したオープンさが特徴です。
tags: Prelude 9B, OpenEuroLLM, オープンモデル, 多言語AI
importance: 3
image: /img/articles/20261207-openeurollm-prelude-9b.jpg
source: Prelude 9B open European model ｜ OpenEuroLLM公式発表 | https://aggr.aymericbeaumet.com/items/hnrss-org/2026-12-03-prelude-9b-open-european-model/
source: OpenEuroLLM Prelude 9B: Open 35-Language Base Model ｜ Emergent | https://emergent.sh/news/openeurollm-prelude-9b-open-35-language-base
aina: 重みだけじゃなく学習データや訓練ログまで全部見せてくれるのは珍しいよ。研究の出発点として面白い存在になりそうだね。
---

欧州の研究機関や企業が集まったコンソーシアム「OpenEuroLLM」が、初の公式モデル「Prelude 9B」を公開しました。約90億パラメータのテキスト専用基盤モデルで、EUのDigital Europe Programmeの支援を受けて開発されました。新しいモデル家族の最初の1本と位置づけられています。

## 公開範囲は「全部入り」

今回の目玉は、モデル本体だけでなく学習の過程まで丸ごと公開されている点です。

- 本体モデルと、学習の途中段階のチェックポイント
- 学習データと、その収集・整形に使ったコード
- 訓練の設定ファイルと、Weights & Biasesの訓練ログ
- ベンチマークの評価結果と評価用フレームワーク

これらはすべてApache 2.0ライセンスで公開されています。最終段階（アニーリング期）の学習データだけは準備中で、近日公開とされています。重みだけを出す「オープンウェイト」と違い、どう作られたかを検証できるのが大きな違いです。

## 学習は欧州のスパコンで、35言語対応

アーキテクチャはQwen 3に近く、36層のデコーダー専用設計です。学習はイタリアのCINECAが運用するスーパーコンピュータ「Leonardo」で、GPU 1,024基を使って約10兆トークンを学習しました。学習データは35言語にわたり、内訳は英語・数学・コードが約80％、残り約20％が他の言語です。欧州の言語向けに自作したトークナイザーも用意され、transformersやvLLM、SGLangですぐに動かせます。多言語ベンチマークでは、評価したオープンモデルの中でも上位の成績だったと報告されています。

## 「助手」ではなく研究用の土台

注意点として、Prelude 9Bは指示チューニングや安全対策を施していない基盤モデルです。そのままチャットボットとして使うことは想定されておらず、会話や拒否の動作も備えていません。知識のカットオフは2025年末で、ツール利用やリアルタイム検索にも対応しません。位置づけは、追加学習や研究の土台です。指示対応版は作業中で、今後数週間以内の公開が予定されています。欧州発の「中身を全部見せられるAI」が、今後の多言語モデル開発にどう影響するか注目です。
