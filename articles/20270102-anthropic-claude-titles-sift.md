---
title: Anthropic、Claudeの会話タイトルを外部業者へ誤送信と公表
date: 2027-01-02T11:00:00+09:00
genre: society
company: Anthropic
event: 2027-01-01 公表
summary: Anthropicは、Claudeの会話やプロジェクトのタイトルを不正対策業者のSiftへ誤って送っていたと公表しました。Web版とデスクトップ版では2024年6月から2026年12月まで続き、会話の全文は送られていないとしています。
tags: Anthropic, Claude, プライバシー, Sift
importance: 4
image: /img/articles/20270102-anthropic-claude-titles-sift.jpg
source: Chat titles and location data erroneously shared with our fraud prevention provider ｜ Claude Help Center | https://support.claude.com/en/articles/19350237-chat-titles-and-location-data-erroneously-shared-with-our-fraud-prevention-provider
source: Anthropic Apologizes for Sending Claude Chat Information to Sift ｜ Gizmodo | https://gizmodo.com/anthropic-apologizes-for-another-privacy-mishap-while-everyones-celebrating-the-new-year-2000859371
aina: 会話の中身ではなくタイトルだけ、と言われても、タイトルには質問の内容がそのまま入ることがあるよね。アプリの更新と再起動を済ませておくのが安心だよ。
---

Anthropicは2027年1月1日、AIチャット「Claude」の会話タイトルなどを、意図せず外部業者へ送っていたと公表しました。送り先は、偽アカウントや不正の検出に使う業者Siftです。同社は、Siftにそのデータは必要なく、送るべきではなかったと説明しています。

## 何が送られていたのか

送られていたのは、会話、プロジェクト、アーティファクトのタイトルです。あわせて、限られた場合にはモバイルアプリの位置情報も送られていたとしています。タイトルは通常、内容の短い要約ですが、利用者の入力文がそのまま引用されることもあるため、質問の内容がうかがえる場合があります。

- 対象は会話・プロジェクト・アーティファクトのタイトル
- 限られた場合にモバイルの位置情報も含まれた
- 会話の全文は送られていないと同社は説明
- Siftはデータの削除を進めており、モデル学習には使っていないと確認したという

## 対象の範囲と期間

報道によると、Web版とデスクトップ版のClaudeでは全プランで2024年6月から2026年12月まで続きました。2026年には一部の期間でClaude CodeやClaude Duetも対象になったとされています。一方で、Claude APIやAmazon Bedrockなどを通じた利用は対象外と説明されています。対象となった利用者数については、公表されていません。

## 利用者が今できること

同社は修正を進めており、利用者側の対応も案内しています。iOSとAndroidのアプリはバージョン1.260709以降へ更新すること、Web版では開いているタブを再読み込みすること、デスクトップ版はアプリを再起動することが挙げられています。また同社は、他の業者へ共有しているデータについても監査を行い、追加の情報があれば知らせるとしています。最高技術責任者は、対応の遅れについて謝罪し、プライバシーに関する原則の公表や業者との関係の見直しを進める考えを示しました。
