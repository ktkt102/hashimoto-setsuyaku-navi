---
title: Google、サイバー防御専用モデル「Gemini Titanium」を発表
date: 2026-12-17T11:00:00+09:00
genre: model
company: Google DeepMind
event: 2026-12-16 発表
summary: Google DeepMindが12月16日、サイバー防御に特化した新モデル「Gemini Titanium」を発表しました。脆弱性の発見から修正までを担い、提供は審査を通過した重要インフラ事業者などに限られます。
tags: Gemini Titanium, Google DeepMind, サイバーセキュリティ, 脆弱性
importance: 4
image: /img/articles/20261217-google-gemini-titanium.jpg
source: Advancing frontier cyber defense with Gemini Titanium ｜ Google Blog | https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/
source: Google Also Enters the Security-Focused AI Market, Unveils 'Gemini Titanium' ｜ Financial News | https://en.fnnews.com/news/202612170753217555
aina: 攻撃側がAIを使う時代に、守る側専用の最強クラスモデルが出てきたよ。一般公開されないのは少し残念だけど、強い力ほど慎重に配るという判断は大事だと思うな。
---

Google DeepMindは2026年12月16日、サイバーセキュリティに特化したフロンティアモデル「Gemini Titanium」を発表しました。AIを使ったサイバー攻撃が増える中、防御側の作業を最初から最後まで支援するために設計されたモデルで、一般公開はせず、審査を通過したパートナーだけに提供されます。

## 防御の7つの能力に特化

Titaniumは、脆弱性の発見、悪用可能性の検証、侵入テスト、修正パッチの作成、高度なマルウェアの解析、セキュリティ運用の支援、AIのレッドチーミングという7つの能力を中核に訓練されています。複雑なソフトウェアの脆弱性を見つけるベンチマーク「SEC-bench Pro」では92.2％のスコアを記録し、脆弱性を修正するテストでも従来の汎用モデルを上回ったとしています。

- 脆弱性発見ベンチマーク「SEC-bench Pro」で92.2％を記録
- Chromeの基盤Chromiumの検証では、同クラスの競合モデルの5倍の脆弱性を発見し、そのうち140件は未知のもの
- 外部の研究者5組による48時間の早期テストで、100件を超えるゼロデイ脆弱性が報告された

## 社内外の検証結果も公表

Googleは検証結果もあわせて公表しました。Chromeのセキュリティチームが自動の脆弱性発見・修正エージェント「CodeMender」で試したところ、修正パッチの品質はテストした主要モデルの中で97％超のケースで上回ったといいます。セキュリティ企業Wizの侵入テストでは、従来370時間を超えるエージェントの作業でも見つからなかった重大な問題を、わずか15分で突き止めたとされています。いずれもGoogleの発表に基づく数字で、第三者による検証はこれからになります。

## 提供は審査制の「Fairwind Beacon」に限定

強い能力は悪用にもつながるため、提供先は新設の「Fairwind Beacon」という枠組みに限られます。対象は重要インフラの運営者、同盟国の政府、認可を受けたレッドチームやセキュリティ研究機関などで、追加の審査と最も厳しい管理が求められます。料金は100万トークンあたり入力6ドル、出力30ドルと案内されています。防御専用モデルを「誰に渡すか」まで含めて設計する流れが、大手AI各社の間で広がってきています。
