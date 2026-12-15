---
title: Google DeepMind「Lyria 4」発表！曲を設計してから作る音楽AI、部分編集も可能
date: 2026-12-16T08:00:00+09:00
genre: media
company: Google DeepMind
event: 2026-12-15 発表
summary: Google DeepMindが音楽生成モデル「Lyria 4」を発表しました。生成前に曲の構成を設計し、自分の録音を土台にしたり、1つの楽器や歌詞だけを後から直したりできます。Flow Musicなどで提供が始まりました。
tags: Lyria 4, Google DeepMind, 音楽生成AI, Flow Music, Gemini
importance: 4
image: /img/articles/20261216-google-lyria-4.jpg
source: Lyria 4: AI music generation and co-production ｜ Google公式ブログ | https://blog.google/innovation-and-ai/models-and-research/google-deepmind/lyria-4/
source: Google launches Lyria 4: An AI music model ‘built to work like a collaborator in the studio’ ｜ Music Business Worldwide | https://www.musicbusinessworldwide.com/google-launches-lyria-4-an-ai-music-model-built-to-work-like-a-collaborator-in-the-studio/
aina: 口ずさんだメロディがそのまま曲の土台になるの、夢があるよね。気に入った部分は残したまま直せるから、作り直しのストレスが減りそうだよ。
---

Google DeepMindは2026年12月15日、音楽生成モデル「Lyria 4」を発表しました。スタジオの共同制作者のように働くことを目指したモデルで、曲を丸ごと作り直すのではなく、気に入った部分を残しながら少しずつ直していく作り方に対応します。提供はGoogle Flow Music、Gemini API、Google AI Studioなどで始まっています。

## 生成の前に「曲の設計図」を作る

Lyria 4は、音を出す前に曲の構成を設計します。45秒から最長5分の曲について、イントロからアウトロまでの区切り、テンポ、楽器編成、スタイル、歌詞をタイムスタンプ付きの計画として組み立てます。この設計図があるため、聴いたあとで特定の区間や楽器、歌詞だけを会話で指示して直せます。

- 曲の長さは45秒〜5分、音声は48kHzで出力されます
- 自分の録音（ドラム、ギターのリフ、鼻歌など）を土台に曲を組み立てられます
- 楽器ごとのパート（ステム）の差し替えや、曲全体のジャンル変更もできます
- 歌詞の翻訳は英語・スペイン語・フランス語・イタリア語・ポルトガル語・日本語に対応し、歌声の質感やメロディを保ちます

## どこで使えるか

中心になるのは音楽制作環境のGoogle Flow Musicで、自分の録音を持ち込んでDAWの作業フローへ書き出すこともできます。開発者向けにはGemini APIとGoogle AI Studioで提供され、企業向けのGemini for businessではプライベートプレビューです。Geminiアプリでは対象のGoogle AI Ultra契約者向けに早期プレビューが始まり、YouTubeのDream Trackでも利用が広がります。

## 透明性と残る課題

生成・編集した曲には、聞き取れない形でSynthIDの音声透かしが入り、GeminiアプリなどでAI生成かどうかを確認できます。一方でGoogleは、音が密集した部分でのごく短い修正、細かなミキシング調整、複雑な拍子の変更、一部の言語での歌詞の発音はまだ改善中だとしています。音楽AIが「一発で作る道具」から「一緒に直していく道具」へ移る転換点として注目されます。
