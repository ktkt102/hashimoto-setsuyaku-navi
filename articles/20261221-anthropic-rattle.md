---
title: Anthropicが新言語「Rattle」公開、AIが書くコードを機械語まで証明
date: 2026-12-21T11:00:00+09:00
genre: dev
company: Anthropic
event: 2026-12-17 公開
summary: AnthropicがRust風の新言語Rattleを研究プレビューとして公開しました。関数に条件と保証を書き、実行ファイルのバイト列まで正しさを証明する仕組みで、AIが書くコードの検証を目指します。
tags: Anthropic, Rattle, 形式検証, プログラミング言語
importance: 3
image: /img/articles/20261221-anthropic-rattle.jpg
source: Rattle README - anthropics/rattle | https://github.com/anthropics/rattle/blob/main/README.md
source: Anthropic drops Rattle, a Rust-like language built to prove AI-written code correct | https://aifrontierpost.com/articles/anthropic-rattle-rust-like-verified-language-dec18/
aina: テストだけじゃなく証明まで付ける発想が面白いよ。まだ研究段階で本番利用はできないけど、AIが書くコードの信頼の作り方が変わるかもね。
---

Anthropicは、Rustに似た新しいプログラミング言語「Rattle」をGitHubで公開しました。Apache 2.0ライセンスの研究プレビューで、プログラムの正しさを、実際にプロセッサで動く実行ファイルのバイト列まで証明することを目指しています。

## 条件と保証をコードに書き、証明する仕組みです

Rattleでは、関数ごとに「requires（事前に成り立つべき条件）」と「ensures（実行後に保証すること）」という契約を書きます。契約と証明は、同じリポジトリに含まれる証明支援系「AnTT」で記述します。

- 呼び出し側が条件を証明すれば、実行時の境界チェックを省ける例も示されています
- 中間表現には形式的な意味が定義され、各バックエンドは意味を保つことを証明する必要があります
- 対象は現在、glibcを使わないx86-64 Linuxのみです

実例として、検証済みのzlibやレイトレーサーなどが公開されています。zlibについては、予備的なベンチマークでlibdeflateより約1.5倍速く全体のファイルを展開できたとREADMEに書かれています。ただし、これは同社の初期測定であり、独立した再現検証はこれからです。

## 狙いは「LLMがほとんどのコードを書く時代」の検証です

READMEは、LLMがほとんどのコードを書くようになる時代に、形式検証が正しく安全な開発を支える重要な技術になると説明しています。より賢いモデルが、より複雑な実装の証明作業を手伝えるように設計されている点も特徴です。リポジトリには、AIモデルに使い方を渡すためのAgent Skills形式のファイルも含まれています。

## ただし本番利用は明確に止められています

注意点もREADMEに大きく書かれています。Rattleは保守されておらず、外部からの貢献も受け付けていません。セキュリティ監査を受けておらず、RattleとAnTTの両方に既知の穴があるため、本番用途では使わないよう求めています。証明が届く範囲も、x86とLinuxのモデルまでで、実機との一致はテストで確認している段階です。現時点では、実務で使う言語ではなく、AI時代のソフトウェア検証の方向を示す研究公開として受け取るのが適切です。
