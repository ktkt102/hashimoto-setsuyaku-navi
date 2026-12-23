---
title: Google DeepMind、AIエージェントの行動を実行前に見張る監視エージェントを公開
date: 2026-12-23T20:00:00+09:00
genre: agent
company: Google DeepMind
event: 2026-12-21 発表
summary: Google DeepMindは、AIエージェントの行動を実行前に検査する「セキュリティ監視エージェント」の初期評価を公開しました。攻撃成功を大幅に減らしつつ、通常の作業の約99％は止めずに通すとしています。
tags: Google DeepMind, AIエージェント, セキュリティ, Antigravity, Gemini
importance: 4
image: /img/articles/20261223-google-deepmind-security-oversight-agent.jpg
source: Bringing real-time security oversight to AI agents ｜ Google DeepMind | https://deepmind.google/blog/bringing-real-time-security-oversight-to-ai-agents/?ref=explainx
source: Google DeepMind adds security checks between AI agents and their actions ｜ Help Net Security | https://www.helpnetsecurity.com/2026/12/23/google-deepmind-oversight-agent/
aina: エージェントに仕事を任せるほど、やる前に見張る役目が大事になるよね。止めるだけじゃなく、ふだんの作業はほぼ止めないという数字もポイントだと思うよ。
---

Google DeepMindは12月21日、AIエージェントが実行しようとする行動を事前に検査する「セキュリティ監視エージェント」の初期評価と技術ホワイトペーパーを公開しました。対象は、ウェブページや文書、コードの中に隠された悪意ある指示でエージェントを操る「プロンプトインジェクション」への対策です。

## 入力や出力ではなく「行動」を見る仕組みです

従来の対策は、モデルに入る文章や出てくる文章のチェックが中心でした。今回の仕組みは、コマンドの実行やファイルへのアクセス、ウェブリンクの利用といった実際の行動を実行前に見ます。通常の作業はそのまま通し、脅威と判断したものは自動で止め、知らないサイトへのデータ送信や未保存作業の削除のような重大な操作は、人の承認待ちにするか止める設計です。

判断の多くは、固定されたルールやセキュリティツールのコードで行います。AIによる推論は、利用者の意図の確認など必要な場面に限って呼び出します。

- 判断は「許可」「確認」「拒否」の3段階です
- 既知の悪質なコードを止めるため、Open Source InsightsなどのGoogleのツールも参照します
- ファイルやデータがどこから来たかをセッション内で追跡し、数手先で起きる多段階の攻撃も捉えようとします

## 攻撃は減らし、通常の作業はほぼ止めません

同社の発表では、外部の攻撃フレームワークで直接狙った試験で、AIだけで監視する場合と比べて攻撃の成功が4分の1になりました。第三者機関Gray Swan AIによる評価では、Gemini 3.8 Flashを使うエージェントに既存の対策と組み合わせたところ、プロンプトインジェクションの成功が約3分の1に減ったとしています。複数のAIエージェントが協力して攻撃を作るレッドチーム試験では、成功が半減しました。

一方で、Google社内の実際の開発作業では、行動の約99％が中断されずに通ったとしています。7日間で3000万件を超えるツール呼び出しを調べた報道では、65.5％はAIに相談せずに処理され、確認対象になったのは1.43％でした。ただし、これらの数字は主に同社や同社が関わる評価によるもので、独立した再現検証はこれからです。

## AntigravityとGeminiアプリへ順次展開します

この仕組みはすでに、Google社内の数千万件規模の開発作業を守っているとされます。一般向けには、開発支援ツールGoogle AntigravityのAutoモードで、コマンド実行やウェブリンクへのアクセスから初期提供が始まりました。Geminiアプリでのコード実行にも入ります。今後、AntigravityとGeminiアプリの両方で対象を少しずつ広げる予定です。

同社は、単独で全ての攻撃を止める対策はないとも述べています。サンドボックスやデータ損失防止、アクセス管理といった既存の多層防御のうち、実行前の監視という1層を強くする位置づけです。
