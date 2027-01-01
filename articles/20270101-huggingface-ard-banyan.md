---
title: Hugging Face「ARD 1.0」とBanyan公開、公的データを探す規格が整った
date: 2027-01-01T20:00:00+09:00
genre: agent
company: Hugging Face
event: 2026-12-30 発表
summary: Hugging Faceが、AIエージェントが実行時にデータやツールを探す規格「ARD 1.0」と、12万5000件超の公的変数を横断検索できる「Banyan」を公開しました。数値を写さず出典元の最新値へ案内する設計で、検証では処理時間が65％短くなりました。
tags: Hugging Face, ARD, Banyan, MCP, オープンデータ
importance: 3
image: /img/articles/20270101-huggingface-ard-banyan.jpg
source: Agentic Resource Discovery 1.0 and Banyan: Connecting Agents to the World's Open Data | https://huggingface.co/blog/agentic-resource-discovery
source: Hugging Face Releases ARD 1.0 and Banyan | https://grafy.ai/news/hugging-face-releases-ard-1-0-and-banyan-for-agent-data-discovery
aina: データそのものではなく「どこに何があるか」を先に渡す発想が賢いと思うよ。エージェントが迷子にならず、出典元の最新値を取りに行けるのが実務では大きいはずだよ。
---

Hugging Faceは、AIエージェントが必要なツールやデータを実行時に探すための規格「Agentic Resource Discovery（ARD）」をバージョン1.0にし、あわせて公的データの発見サービス「Banyan」を同社の基盤で使えるようにしました。2026年6月にMCPサーバーやAgent Skills、Spacesを探す仕組みとして始まったARDが、今回からデータセットまで対象を広げた形です。

## ARD 1.0で固まった3つの柱

ARD 1.0では、登録情報の形式が大きく3点で安定しました。すべての項目と検索結果を「AI Catalog」の標準形式でそろえ、発行元にひもづく識別子や来歴・適合性を示す情報を付けられるようにしたこと、JSON-LDで分野ごとの項目を追加できること、そして複数の登録先をまたいで検索し、出典表示を保ったままつなげる連合検索を標準に含めたことです。

- 登録形式はAI Catalog（ai-catalog.json）に統一
- 統計や金融などの分野別メタデータをJSON-LDで追加可能
- 登録先同士の連合検索で出典と権限の範囲を保持

データの説明には「Open Knowledge Format（OKF）」を使います。変数が何を測るのか、単位や注意点、どこからどう取得するのかを、モデルが読みやすいMarkdownとフロントマターで書く形式です。

## Banyanは12万5000件超の変数を「説明だけ」で案内

Banyanは、米国勢調査局や世界銀行、Eurostat、米証券取引委員会（SEC）などが出す12万5000件を超える公的変数を、変数単位で検索できるサービスです。元の表を複製するのではなく説明だけを返し、実際の数値はエージェントが出典元へ直接取りに行きます。そのため、古いコピーを答えてしまう事故を避けやすい設計です。

同社の検証では、多段階の公的データ質問18問を各モデル5回ずつ、条件ごとに720回試したところ、ライブ検索を使った場合は平均処理時間が130.8秒から45.9秒へ65％短くなり、推論費用も平均で半分になりました。ただし、これは同社自身の測定であり、外部による再現検証はこれからです。

## 使い始め方と広がり

BanyanはMCPクライアントから接続でき、APIキーは不要とされています。社内データについても、倉庫のメタデータからOKF形式の説明を作り、自社内にARD 1.0の窓口を置けば、公開データと社内データを同じ手順で探せます。社内データは社内に残したままにできる点も、企業が導入を考えるうえでの材料になりそうです。
