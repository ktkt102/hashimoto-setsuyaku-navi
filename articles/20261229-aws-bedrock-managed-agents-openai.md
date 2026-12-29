---
title: AWS、BedrockでOpenAIのCodex基盤を動かすマネージドエージェントを公開
date: 2026-12-29T11:00:00+09:00
genre: agent
company: Amazon Web Services
event: 2026-12-28 発表
summary: AWSが12月28日、Bedrock Managed Agents for OpenAIのプレビューを発表しました。OpenAIのCodex基盤をAWSが運用し、推論とセッションはBedrockに、ツール実行は利用者の環境に残ります。
tags: AWS, Amazon Bedrock, OpenAI, Codex, AIエージェント
importance: 4
image: /img/articles/20261229-aws-bedrock-managed-agents-openai.jpg
source: Introducing Amazon Bedrock Managed Agents for OpenAI (preview) ｜ AWS Machine Learning Blog | https://aws.amazon.com/blogs/machine-learning/introducing-amazon-bedrock-managed-agents-for-openai-preview/
source: AWS opens Bedrock Managed Agents for OpenAI preview in four regions ｜ GrowthEngineer | https://growthengineer.ai/news/aws-opens-bedrock-managed-agents-for-openai-preview-in-four-regions
aina: エージェントの面倒な土台をAWSが持ってくれるのは大きいよ。ツール実行は自分の環境に残るから、権限の切り分けを考えながら試せるね。
---

AWSは2026年12月28日、「Amazon Bedrock Managed Agents for OpenAI」（BMA）のプレビューを発表しました。OpenAIのCodex製品を支えるエージェント基盤（ハーネス）をAmazon Bedrock上でマネージド提供するもので、長時間動き続けるエージェントを、土台を自作せずに動かせるようになります。

## AWSが担う部分と、利用者に残る部分

BMAでは、推論とセッションの状態はAmazon Bedrock側に置かれ、コマンドやツールの実行は利用者が管理する環境で行われます。AWSがマネージドで担うのは主に次の部分です。

- エージェントループ（モデルを呼び、ツールを実行し、結果を戻して繰り返す処理）
- セッション状態の保持（数時間から数日をまたいでも文脈を引き継げます）
- 長い履歴を要約して文脈に収めるコンテキスト圧縮
- サブエージェントの並列実行や、SKILL.md形式のスキル読み込み

実行環境は「なし」「自己ホスト」「Amazon Bedrock AgentCoreランタイム」の3つから選べます。自己ホストやAgentCoreの場合、小さな実行サーバーが外向き接続でBMAとつながるため、受信用ポートを開ける必要はありません。

## 認証はAPIキーではなくIAM、料金はプレビュー中は推論分のみ

APIはOpenAIのAgents APIに沿った形で、パスは /openai/v1/ 配下です。認証はOpenAIのAPIキーではなく、IAMロールによるAWS Signature Version 4署名を使い、呼び出しはAWS CloudTrailに記録できます。IAMユーザーやルートユーザーからの呼び出しは拒否されます。対応リージョンは米国東部（バージニア北部とオハイオ）、米国西部（オレゴン）、アジアパシフィック（ムンバイ）の4つと報じられています。

料金は、プレビュー期間中はBMA自体の専用料金がなく、OpenAIモデルの推論料金と、AgentCoreランタイムなど利用したAWSリソースの標準料金のみです。利用にはPython 3.12以降やAWS CLIバージョン2などが必要で、モデルは global.openai.gpt-5.6-luna のような推論プロファイルIDで指定します。

## 請求書チェックの例で分かる「止めるのはAI、払うのは人」

AWSは例として、請求書チェックのエージェントを紹介しています。発注額16,000ドルに対して18,400ドル（15％、2,400ドル超過）の請求が届くと、エージェントが発注と納品を照合して支払いを保留にし、同じセッションで修正版の請求が届けば保留を解除します。ただし実際に支払うかどうかを決めるのは人で、エージェント自身は支払いを実行できません。外部に影響する操作には人を挟む設計が、最初から組み込まれている点が特徴です。
