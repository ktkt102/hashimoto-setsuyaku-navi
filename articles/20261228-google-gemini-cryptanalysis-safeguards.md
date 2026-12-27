---
title: Google DeepMind、Geminiに暗号解読を防ぐ専用対策を導入
date: 2026-12-28T08:00:00+09:00
genre: society
company: Google DeepMind
event: 2026-12-27 発表
summary: Google DeepMindは12月27日、最新GeminiモデルCarbonとNeonに暗号解読を防ぐ専用ガードレールの展開を開始したと発表しました。広く使われる暗号を破る使い方を禁止し、防御側の利用は引き続き可能としています。
tags: Gemini, Google DeepMind, 暗号, セキュリティ
importance: 3
image: /img/articles/20261228-google-gemini-cryptanalysis-safeguards.jpg
source: Dedicated cryptanalysis safeguards for Gemini ｜ Google DeepMind | https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/
source: Google rolls out Gemini safeguards to curb cryptography risks ｜ Reuters | https://www.reuters.com/legal/litigation/google-rolls-out-gemini-safeguards-curb-cryptography-risks-2026-12-27/
aina: 暗号を守る側には使えて、破る側には使えない線引きだよ。防御の仕事を止めない配慮は大事だね。時々起きる誤った拒否を減らせるかも注目だよ。
---

Google DeepMindは2026年12月27日、最新のGeminiモデルに暗号解読を防ぐための専用ガードレールの展開を始めたと発表しました。対象は現時点でCarbonとNeonで、あわせて生成AIの禁止用途ポリシーも更新し、広く使われる暗号の安全性を下げる使い方が禁止であることをより明確にするとしています。

## 何を防ぐのか

今回の対策は、暗号そのものへの攻撃にAIが使われるリスクが高まっていることを背景としています。同社は、AIや量子コンピューターを使う攻撃者に対して、一部の広く使われる暗号方式が従来考えられていたほど安全ではない可能性が、暗号解読の研究の進展から示されていると説明しています。今月2日には米国の国家安全保障局などが耐量子暗号への移行加速を呼びかけており、Googleも他の企業とともにその移行を支援すると表明していました。

ガードレールが防ごうとするのは、次のような使い方です。

- 広く使われる暗号方式を破ること
- 暗号の土台にある計算の難しさの前提を弱めること
- 暗号に影響する形で、計算量のクラス同士の差を縮めること

同社は、影響を受けるのはごく限られた具体的な依頼だけになるよう配慮したとしています。

## 防御側の利用は引き続き可能

一方で、守る側の仕事は止めない方針です。サイバーセキュリティに取り組む防御側は、これまでどおりGeminiを使ってコードを耐量子暗号へ移したり、暗号ライブラリでソフトウェアを安全にしたりできます。セキュリティレビューや、より安全な形へのシステムの書き換え、防御側のセキュリティ業務も引き続き可能です。

学術研究についても、暗号や暗号解読のアルゴリズムを教科書的に学ぶ用途は支援を続け、数学的な証明の作成や確認の手助けも続けるとしています。

## 誤った拒否への対応も課題に

同社は、暗号解読のような両面性のある用途では、AIによるガードレールが不要な拒否を起こす場合があることも認めています。そのため、誤判定を減らすよう対策の改善を続けるとしています。攻撃に使われる使い方をどこまで止め、正当な防御や研究をどこまで妨げないかという線引きが、今後の運用で問われることになりそうです。
