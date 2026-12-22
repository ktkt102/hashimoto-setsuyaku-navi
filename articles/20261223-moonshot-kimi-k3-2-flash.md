---
title: Moonshot AI「Kimi K3.2 Flash」公開！100万トークン対応の速くて安い日常向けモデル
date: 2026-12-23T08:00:00+09:00
genre: model
company: Moonshot AI
event: 2026-12-22 公開
summary: Moonshot AIが初のFlashモデル「Kimi K3.2 Flash」を公開しました。100万トークンと画像・動画入力に対応し、APIは入力100万トークン0.30ドルの予定です。Kimiの各サービスで提供が始まり、モデルの重みの公開も予定されています。
tags: Kimi, Moonshot AI, Flashモデル
importance: 4
image: /img/articles/20261223-moonshot-kimi-k3-2-flash.jpg
source: Meet Kimi K3.2 Flash, Our First Flash Model for Everyday Work ｜ Kimi Blog | https://www.kimi.ai/blog/kimi-k3-2-flash
source: Kimi K3.2 Flash has been released ｜ GIGAZINE | https://gigazine.net/gsc_news/en/20261222-kimi-k3-2-flash
aina: 速くて安いモデルが100万トークンも読めるのは強いよね。難しい仕事はProに任せて、量の多い日常作業はFlashに回す使い分けが増えそうだよ。
---

Moonshot AIは12月22日、同社初のFlashモデル「Kimi K3.2 Flash」を公開しました。速度とコスト効率を重視した小型モデルで、日常の仕事向けと位置づけられています。同社は、難しい課題では上位のK3.1 Proの方が強く、最先端モデルとの差も残ると正直に述べています。

## 100万トークンと画像・動画入力をそのまま維持

小型化しても、扱える情報量は削られていません。文脈は100万トークンで、画像と動画の入力にも標準で対応します。コーディング、推論、エージェント作業で強い性能を目指したとされています。第三者機関Artificial Analysisの知能指数（v5.1）では43を記録し、上位のK3.1 Proと並んだとGIGAZINEは伝えています。ただし、ベンチマークの多くは同社発表の数字で、独立した検証はこれからです。

- 文脈は100万トークン、画像・動画入力に対応
- API料金は入力100万トークン0.30ドル、出力1.20ドル、キャッシュ入力0.006ドルの予定
- HuaweiのAscend 950DTやAlibaba系T-HeadのZhenwu M890など、中国製チップへの最適化も実施
- K3.1 Proが指揮し、複数のFlashがサブエージェントとして並行作業する使い方も提案

## 提供はKimiの各サービスから、APIと重みは今後

提供はKimi Work、Kimi Code、Kimi.ai、Kimiアプリで始まり、全ユーザーへの展開には最大12時間かかる場合があります。APIの提供とモデルの重みの公開は今後数週間以内とされ、開発者が自分のシステムに組み込めるのは少し先になります。文書処理や情報抽出、分類のような大量処理や、リアルタイム助手のような応答速度が要る用途に向くと同社は説明しています。

## 注意点も公式に明記

同社は弱点も先に挙げています。説明が長くなりがちなこと、推論の強さを最大にすると考えすぎること、作業範囲の外のファイルやフォルダを見に行く場合があることです。使う側では、出力の長さや形式を指定したり、作業範囲を明確にしたり、サンドボックスや承認の仕組みを併用したりする工夫が勧められています。
