---
title: Claudeに非同期ツールが正式提供！遅い処理を待たず別の作業を続けられる
date: 2026-12-14T11:00:00+09:00
genre: dev
company: Anthropic
event: 2026-12-09 発表
summary: AnthropicはClaudeの非同期ツールをMessages APIで正式提供しました。テストやビルドなど時間のかかる処理の結果を後から受け取り、その間に別の作業を進められます。Managed Agentsでは公開ベータです。
tags: Claude, Anthropic, 非同期ツール, Messages API, AIエージェント
importance: 3
image: /img/articles/20261214-anthropic-claude-async-tools.jpg
source: Keep agents working while they wait for tools ｜ Claude by Anthropic | https://claude.com/resources/articles/async-tools
source: Anthropic Launches Claude Async Tools: Agents Work While Slow Jobs Run, Developers Enforce Timeouts ｜ TechTimes | https://www.techtimes.com/articles/332495/20261211/anthropic-launches-claude-async-tools-agents-work-while-slow-jobs-run-developers-enforce-timeouts.htm
aina: テスト待ちでAIが止まらなくなるの、地味に大きい改善だよ。長い処理と短い作業を並行できるエージェントは、実務でぐっと使いやすくなると思うよ。
---

Anthropicは、Claudeの「非同期ツール（async tools）」をMessages APIで正式提供したと発表しました。あわせて、Claude Managed Agentsでも公開ベータとして利用できます。これまではツールの結果が返るまでClaudeが待つ必要がありましたが、結果を後から受け取る形にできるため、待ち時間の間に別の作業を進められます。

## 待ち時間に別の作業を進める仕組み

公式の例では、20分かかるテストスイートを実行している間に、関係のないリリースノートを書く使い方が紹介されています。アプリケーションが「処理中である」ことをClaudeに伝えると、Claudeはほかの作業へ移り、テストが終わって結果が届いた時点で失敗の調査などを再開します。

- 対象になりやすい処理は、テスト実行、ビルド、大規模データの分析、多数の文書の検索などです
- 既存のツール定義はそのまま使え、呼び出しごとに結果を後から送るかどうかを選べます
- 数秒で終わる処理については、通常の結果返却のほうがシンプルだと案内されています

## 対応モデルと提供プラットフォーム

非同期ツールはClaude Opus 4.8以降のモデルで利用できます。提供先はプラットフォームによって分かれています。

- Claude Platform、Claude Platform on AWS、Anthropicが管理するGoogle Cloud上のClaude Modelsでは、Messages APIとManaged Agentsの両方で使えます
- Amazon Bedrock、Googleが管理するGoogle Cloud上のClaude Models、Microsoft Foundryでは、Messages APIのみの提供です
- Managed Agentsでは、セッション作成時に非同期ツールを有効化し、その間もClaudeやサブエージェントが作業を続け、利用者のメッセージにも応答できます

## 開発側で担う管理もある

一方で、報道によるとMessages API自体は実行中のジョブの状態を保持せず、タイムアウトの計測や実行中ジョブの追跡はアプリケーション側の役割になります。また、遅れて届く結果は通常のメッセージとして扱われるため、デプロイや支払いのような重要な承認を会話内の結果だけで済ませないよう、開発側で自前の記録と照合する設計が求められます。

長時間の処理を抱えるエージェントでは、待ち時間をそのまま作業時間に変えられる点が魅力です。導入する場合は、並行して進められる作業があるか、ジョブ管理や承認の仕組みをどう作るかをあわせて検討するとよさそうです。
