---
title: 【期限注意】GPT-5とo3が12月11日にAPI終了！Gemini 2.5は自動切替、Claude Sonnet 4.5は引退済み
date: 2026-12-05T09:57:00+09:00
genre: dev
company: API
event: 2026-12-11 期限
summary: OpenAI・Google・Anthropicの3社でAPIモデルの終了と切替が集中。GPT-5系とo3は12月11日で終了、Gemini 2.5系は12月1日から後継モデルへ自動で回され、Claude Sonnet 4.5は11月30日に引退しました。
image: /img/articles/20261205-model-shutdown.jpg
thumb: /img/articles/20261205-model-shutdown-s.jpg
ad: bunken
source: ジョーフィッシュSEO（モデル終了まとめ） | https://jawfish.jp/news/ai-model-shutdown-december/
source: otom works（note）12月のAI変化5つ | https://note.com/ichigoichie_15/n/n35388c615132
aina: 3社いっせいに棚替えする時期って、API派には地味に怖いシーズンだよ。「動いてるから大丈夫」と思わずに、モデル名だけでも今週チェックしておこうね。
---

APIでAIモデルを使っている人にとって見逃せない「モデルの棚替え」が、11月末から12月中旬にかけて3社で重なっています。対象はAPIの話で、ChatGPTやGeminiのアプリを普通に使っているだけの人には作業は不要です。

## 社ごとに違う「終わり方」

OpenAIはGPT-5系とo3／o3-proを12月11日に終了し、後継としてgpt-6.1-sol等が案内されています。自動切替はないため、指定したままのツールは止まる可能性があります。Googleは終了ではなく自動切替方式で、Gemini 2.5 ProへのリクエストはGemini 3.8 Flashへ回され、料金も切替先のものが適用されます。AnthropicのClaude Sonnet 4.5は11月30日にAPIから引退し、後継はClaude Sonnet 5.5です。

## 今週やること

WordPressプラグインやn8n・Make・Zapierなどの自動化ツール、自作プログラムの設定に旧モデル名が残っていないか確認しましょう。あわせて、ChatGPTのカスタムGPTも12月11日に廃止、GeminiのGemsも12月17日に削除予定と報じられており、作り込んだ人は指示文やファイルの控えを取っておくと安心です。
