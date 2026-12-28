---
title: OpenAIがBSD予想の完全版まで証明と主張！論文8本、検証は進行中
date: 2026-12-29T08:00:00+09:00
genre: model
company: OpenAI
event: 2026-12-27 公開
summary: OpenAIがミレニアム問題の一つ、バーチ・スウィナートン＝ダイアー予想の完全版を証明したと主張する論文8本を公開しました。12月19日のランク部分の主張から6日後の拡大で、Leanによる検証はまだ途中段階です。
tags: OpenAI, BSD予想, 数学, Lean
importance: 4
image: /img/articles/20261229-openai-full-bsd-proof.jpg
source: OpenAI claims full Birch and Swinnerton-Dyer proof in 8 papers and Lean | https://www.datastudios.org/post/openai-full-birch-swinnerton-dyer-proof-claim-8-papers-lean
source: OpenAI Now Claims The Full Birch And Swinnerton-Dyer Conjecture | https://officechai.com/ai/openai-now-claims-the-full-birch-and-swinnerton-dyer-conjecture-days-after-claiming-the-1-million-rank-version/
aina: 100万ドル問題の残りまで一気に来たという主張だよ。ただ今回はまだ検証の途中だから、「証明した」ではなく「証明したと主張した」と受け取るのが正確だと思うよ。
---

OpenAIは、数学の未解決問題の一つであるバーチ・スウィナートン＝ダイアー予想（BSD予想）について、完全版を証明したと主張する論文8本を公開しました。論文は12月25日付で、同社の公開リポジトリ「openai/math」に12月27日に統合されました。査読はまだ行われておらず、現時点では同社の主張として受け取る必要があります。

## 今回広がった主張の範囲

BSD予想は、クレイ数学研究所のミレニアム問題の一つです。楕円曲線のL関数が点s＝1で消える次数が有理点のランクと一致することに加え、先行係数が予想の公式どおりになることを述べます。12月19日の公開ではランク部分だけが対象でしたが、今回は先行係数まで含め、対象も有理数上の楕円曲線から数体上のアーベル多様体へ広がっています。

- 論文は8本で、うち4本は新理論「Synthetic arithmetic cohomology」のシリーズです
- 合わせてLean 4による形式化と、定理の主張を固定する比較課題11件が公開されました
- 12月19日分の論文には、命題の生成元数に関する1文の訂正も含まれました（定理自体は不変とされます）

## 検証はどこまで進んだか

前回のランク部分については、MITの数学者による独立した機械チェック48件がすべて通過したと報告されています。一方、今回の完全版はまだ途中です。公開された検証報告では、Leanのコードはエラーなくビルドでき、標準的な3つの公理だけを使っていることが確認されましたが、カーネルの再再生や、証明された定理が課題の主張と一致するかの比較は実行中とされています。定義に対する人間の監査もまだ必要とされています。

## 証明したモデルは未公開

リポジトリの説明では、これらの原稿は未公開の社内モデルが作成したもので、整った学術論文というより生の研究データとして扱うべきものとされています。どのモデルがどれだけの計算で作ったかは明かされていません。主張が認められるかどうかは、今後の専門家による査読とLean検証の完了次第です。
