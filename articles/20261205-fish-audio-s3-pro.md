---
title: Fish Audio、音声AI「S3 Pro」と文字起こし「Transcribe 2 Pro」公開！12月31日まで無料で試せる
date: 2026-12-05T20:00:00+09:00
genre: voice
company: Fish Audio
event: 2026-12-02 公開
summary: Fish Audioの読み上げモデル「S3 Pro」と文字起こしモデル「Transcribe 2 Pro」が、VercelのAI Gatewayで利用できるようになりました。どちらも12月31日まで無料で、話者分けや単語単位の時刻情報にも対応します。
tags: Fish Audio, S3 Pro, Transcribe 2 Pro, 音声AI, Vercel AI Gateway
importance: 3
image: /img/articles/20261205-fish-audio-s3-pro.jpg
thumb: /img/articles/20261205-fish-audio-s3-pro-s.jpg
source: Fish Audio S3 Pro and Transcribe 2 Pro now available on AI Gateway for free - Vercel | https://vercel.com/changelog/fish-audio-s3-pro-and-transcribe-2-pro-now-available-on-ai-gateway-for-free
source: Fish Audio Launches Transcribe 2 for Voice Agents and Recordings | https://www.unite.ai/fish-audio-launches-transcribe-2-for-voice-agents-and-recordings/
aina: 読み上げと文字起こしが同じ場所で、しかも年末まで無料で試せるのはうれしいね。会議の録音を話者ごとに分けて文字にできるなら、あとで読み返す手間がだいぶ減りそうだよ。
---

Fish Audioの新しい音声モデル2つが、VercelのAI Gatewayで使えるようになりました。文章を読み上げる「S3 Pro」と、録音を文字に起こす「Transcribe 2 Pro」で、どちらも12月31日まで無料で利用できます。開発者向けの基盤サービス経由ではありますが、コードを書かなくてもブラウザ上で試せるプレイグラウンドも用意されています。

## 読み上げ「S3 Pro」は応答の速さと自然さが売り

S3 Proは、音声エージェント向けのテキスト読み上げモデルです。前世代のS2モデルと比べて応答の遅延が小さく、より自然で正確な読み上げができるようになったとされています。使える音声は従来モデルと同じものが引き続き利用できます。

- 通常版のほかに、同じモデルを無料の接続先で使う「fish-audio/s3-pro-free」もあり、こちらは処理が遅めで、応答速度や稼働の保証はないため、リアルタイム用途ではなくまとめて処理する作業向けとされています
- 文章の量はUTF-8バイト数で数えるため、日本語のような文字は1文字でも複数バイトとして数えられる点には注意が必要です

## 文字起こし「Transcribe 2 Pro」は話者分けに対応

Transcribe 2 Proは、録音データの文字起こしモデルです。前世代より精度が上がり、誰が話したかを区別する話者分けに対応しました。文字起こし結果には話者を示す印が付き、時刻情報は単語単位まで細かく記録されます。会議やインタビュー、通話の記録をあとから読み返す用途に向いています。

## 試し方と注意点

AI Gateway経由なら、Fish Audio側のアカウントを作らなくても、1つのAPIキーで両モデルを呼び出せます。利用量の把握もしやすい形になっています。無料期間は12月31日までで、それ以降の料金は今回の案内では示されていないため、本格的に使う場合は年明け前に条件を確認しておくのがよさそうです。音声まわりをまとめて試したい人にとって、年末までの無料枠はちょうどよい機会になりそうです。
