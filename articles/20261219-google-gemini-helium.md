---
title: Googleが高速モデル「Gemini Helium」を発表！出力トークン4割減で料金は据え置き
date: 2026-12-19T08:00:00+09:00
genre: model
company: Google
event: 2026-12-18 発表
summary: Google DeepMindは12月18日、低コストな新モデル「Gemini Helium」を発表しました。前世代Hydrogenと同じ知能水準を保ちながら出力トークンを4割以上減らし、料金は据え置きです。APIやGeminiアプリで提供開始です。
tags: Gemini Helium, Google DeepMind, AIエージェント, コーディング
importance: 4
image: /img/articles/20261219-google-gemini-helium.jpg
source: Gemini Helium: fast AI for high-volume workloads ｜ Google | https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/
source: Google's Gemini Helium replaces Hydrogen, cuts coding costs up to 30% ｜ Dealroom | https://dealroom.co/news/183416-google-s-gemini-helium-replaces-hydrogen-cuts-coding-costs-up-to-30/
aina: 速いモデルが賢くなると、エージェントを何体も並行で走らせる使い方が現実的になるね。料金が据え置きでトークンだけ減るのは、使う側には素直にうれしい話だよ。
---

Google DeepMindは12月18日、新しいAIモデル「Gemini Helium」を発表しました。大量の処理や並行して動くサブエージェント、複雑な日常業務を、速く低コストにこなすことを狙ったモデルです。同日からGemini APIやGoogle AI Studio、Geminiアプリなどで提供が始まっています。

## 前世代より速く、トークンは4割以上少なく

Heliumは前世代のGemini Hydrogenと比べ、性能を上げながら遅延とコストを下げたとされています。標準の思考設定ではHydrogenの最高水準の知能スコアに並びつつ、出力トークンを40％以上減らしました。社内のライブコーディング試験では、中程度の思考設定で推定コストが20〜30％下がり、最も深く考える設定ではコーディングの1ターンが最大で約2倍速くなったといいます。

- Artificial Analysis Intelligence Index v5.1で55点を記録し、Hydrogenの50点から伸びました
- Zapierの業務自動化ベンチマーク「AutomationBench v1.5」では52.0％で、同クラスをリードしました
- 長い文書を扱うGraphWalks（25万6000〜100万トークン）では86.8％で、Hydrogenの58.5％から大きく伸びました

## 料金と提供先

料金は入力100万トークンあたり1.50ドル、出力100万トークンあたり7.50ドルで、Hydrogenと同じ価格に据え置かれました。コンテキストウィンドウは100万トークンです。開発者向けには、遅延に敏感な処理向けに最小の思考レベルもAPIで再導入されました。

- 開発者向け：Gemini API、Google AI Studio、Google Antigravity
- 企業向け：Gemini for businessや一部のGoogle Workspace機能
- 一般向け：Geminiアプリの全ユーザー、Google AI ProとUltraの契約者はGoogle検索のAIモードでも利用できます
- 新しいGeminiエージェントの標準モデルにも採用されました

## エージェントの「手足」としての位置づけ

GoogleはHeliumを、大きなモデルが計画を立て、その実行を担う並行サブエージェントとして使う場面も想定しています。既存のコードベースでは周囲を書き換えず狙った箇所だけ直すなど、指示されていない行動や根拠のない主張がHydrogenより減ったと、社内評価の結果も示されています。ただし、これらの数字は主にGoogle自身の発表や社内試験に基づくもので、第三者による検証はこれからです。速さと安さを担うモデルが賢くなることで、エージェントを複数同時に動かす使い方のコスト感がどう変わるかが注目点になりそうです。
