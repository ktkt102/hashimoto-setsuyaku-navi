---
title: Google、文字起こし専用モデル「Gemini Transcribe 1」発表！最長8時間の音声に対応
date: 2026-12-11T08:00:00+09:00
genre: voice
company: Google
event: 2026-12-10 発表
summary: Googleが文字起こし専用モデル「Gemini Transcribe 1」とリアルタイム版「Live 1」を発表しました。最長8時間の音声、93言語、最大1000語の専門用語登録に対応し、YouTubeの自動字幕にも広がります。
tags: Gemini, 文字起こし, 音声認識, Google
importance: 3
image: /img/articles/20261211-google-gemini-transcribe-1.jpg
source: Gemini Transcribe 1: Higher-accuracy AI speech-to-text | https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/
aina: 8時間分の会議や配信をまるごと文字にできるのは強いよね。専門用語を先に登録できるから、固有名詞でつまずきにくいのも実務では助かるポイントだよ。
---

Googleは12月10日、音声の文字起こしに特化した新しいモデル「Gemini Transcribe 1」と、リアルタイム処理向けの「Gemini Transcribe Live 1」を発表しました。どちらも同社の音声モデル群「Gemini Audio」の最初のモデルで、従来の文字起こしモデルから精度を引き上げた位置づけです。録音済みの音声と、通話のようなライブ音声という、2つの使い方に分けて最適化されています。

## 長い音声と話者の聞き分けに対応

録音向けのTranscribe 1は、最長8時間の音声を1回の処理で文字起こしできます。単語単位のタイムスタンプも返せるため、字幕の位置合わせや、長い会議・決算説明会・ポッドキャストの記録づくりに使いやすい設計です。処理速度は従来モデルより約30％速くなったとされています。

- 最長8時間の音声をまとめて処理できます
- 15分未満の録音では最大8人までの話者を聞き分けられます
- 対応言語はTranscribe 1が93言語、Live 1が88言語です
- 話された言語を自動で判定し、タグとして返します

## 専門用語を最大1000語まで登録可能

今回の目玉のひとつが、専門用語の登録機能です。医薬品の名前や銘柄コード、法律の引用といった固有名詞を、1回のリクエストで最大1000語まであらかじめ渡しておけます。言い間違いではなく「書き間違い」が記録の意味を変えてしまう分野では、地味ながら効いてくる改良です。

精度面では、外部ベンチマークのArtificial AnalysisでTranscribe 1の単語誤り率が2.2％となり、従来の2.6％から改善しました。ライブ版のLive 1は、Voice Arenaのストリーミング評価で単語誤り率と固有表現の正確さの両方で1位になったとGoogleは説明しています。8kHzの電話音声や周囲の雑音がある環境でも、短い相づちや口座番号のような英数字を拾えることを意識した設計です。

## YouTubeの自動字幕にも展開

提供はすでに始まっています。開発者向けにはGemini APIとGoogle AI Studio、企業向けにはGemini for businessで利用できます。一般向けでは、Geminiアプリと、YouTubeの全動画（Shortsを含む）の自動字幕に導入され、Chromeや開発環境のGoogle Antigravityにも順次広がる予定です。会議の議事録づくりから動画の字幕まで、文字起こしが裏側で静かに置き換わっていく動きと言えそうです。
