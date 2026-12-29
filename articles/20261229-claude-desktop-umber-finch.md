---
title: Claude Desktopの隠れたデバイス検査、Anthropicが削除とデータ消去を案内
date: 2026-12-29T17:00:00+09:00
genre: device
company: Anthropic
event: 2026-12-29 案内
summary: Anthropicは、Claude Desktopで12月15日から27日に行った不正防止テストを終了し、集めたデータを削除すると案内しました。対象は個人プランの1割未満で、アプリを最新版に更新すると残ったコードも消えます。
tags: Claude, Claude Desktop, Umber Finch, プライバシー
importance: 4
image: /img/articles/20261229-claude-desktop-umber-finch.jpg
source: Removing a fraud prevention test from Claude | https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude
source: Anthropic removes Umber Finch, the device check Claude Desktop users were not told about | https://steamdb.com/en/ai/claude-desktop-umber-finch-device-check
aina: 知らないうちに端末を見られていたら不安になるよね。会話は読んでいないと明言し、データ削除と更新方法まで出したのは大事な一歩だよ。使っている人は版数だけ確認しておこうね。
---

Anthropicは12月29日、Claude Desktopに一時的に入っていた不正防止テストについて公式ヘルプで説明しました。テストはすでに全ユーザー向けに止まっており、集めた情報は削除中です。アプリを最新版に更新すると、動いていないテスト用コードも端末から消えます。

## テストの対象と期間

このテストは、偽アカウントを大量に作って転売する動きが増えたことを受けて行われました。実施期間は12月15日から27日で、対象はFree、Pro、Max、Ultraの個人プランを使っていた人のうち1割未満でした。

- Team、Enterprise、APIのアカウントでは実施されませんでした
- ターミナル版のClaude Codeも対象外でした
- 会話、ドキュメント、入力した文字は読んでいないと明言しています
- 仕事用の端末で個人プランを使っていた場合は、対象になった可能性があります

同社は、テスト自体に必要だった範囲よりも広いコードを入れてしまったと認めています。実際に集めた範囲を超えて、原理的にはアクセスできてしまう作りだった点が問題で、今後は似たテストをする際の透明性を高めるとしています。

## 更新すればコードは消える

Claude Desktopは通常は自動で更新されます。コードが消えた版数はチャンネルごとに決まっています。

- 通常のstableチャンネルは20.3155.2
- latestチャンネルは20.9373.0以上
- staggeredチャンネルは19.39161.8以上

Linuxを使っている場合や、組織が更新を管理している場合は自動更新が働かないことがあります。その場合は自分で更新するか、IT担当に最新版の導入を頼む必要があります。また、端末に「Umber Finch」という名前のファイルが残っていても、それだけで検査が実行されたりデータが集められたりしたことにはならない、と同社は説明しています。

## スマホアプリにも似たコード

iOSとAndroidのClaudeアプリにも、似たテストのためのコードが入っていました。こちらもすでに止まっていて、集めた関連データは削除中です。今後のアプリ更新でコード自体も取り除かれる予定で、利用者が今すぐ何か操作する必要はないとされています。

データの削除は、法律で保持が求められる場合を除き、利用者からの申請なしに進められます。不正防止そのものは必要でも、利用者に知らせない形で端末側の検査を行うことへの反発は大きく、今回の説明と削除の案内は、その信頼を取り戻すための対応と言えます。
