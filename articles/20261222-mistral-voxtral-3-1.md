---
title: Mistral、音声モデル「Voxtral 3.1」4種を公開！文字起こしは1分0.0035ドルから
date: 2026-12-22T20:00:00+09:00
genre: voice
company: Mistral AI
event: 2026-12-21 公開
summary: Mistral AIが音声モデル群「Voxtral 3.1」の4種をパブリックプレビューで公開しました。録音の文字起こし2種、500ミリ秒未満のリアルタイム文字起こし、43種の声を持つ音声合成で、料金は前世代から据え置きです。
tags: Voxtral, Mistral AI, 音声認識, 音声合成
importance: 3
image: /img/articles/20261222-mistral-voxtral-3-1.jpg
source: Voxtral 3.1 audio model family in Public Preview ｜ Mistral AI | https://docs.mistral.ai/resources/release-notes/2026-12-21-voxtral-3-1-audio-family
source: Mistral Voxtral 3.1: four speech models, $0.21 an hour to transcribe a meeting ｜ Photoveil | https://photoveil.elvenbear.com/guides/mistral-voxtral-3-1-speech-models-price-languages
aina: 会議1時間の文字起こしが0.21ドルからって、かなり手軽だよね。ただ今はプレビュー段階だから、本番で使うなら仕様変更の可能性も頭に入れておきたいところだよ。
---

Mistral AIは12月21日、音声モデル群「Voxtral 3.1」の4種をパブリックプレビューとして公開しました。Mistral APIとAI Studioで利用でき、録音の文字起こしと表現豊かな音声合成の両方が強化されています。料金は前世代のVoxtral 3から据え置きです。

## 4種のモデルと料金

用途に合わせて、録音向け2種、リアルタイム向け1種、音声合成1種が用意されています。

- Voxtral Mini Transcribe 3.1：録音の文字起こしと話者分離、54言語、1分0.0035ドル
- Voxtral Small Transcribe 3.1：精度を重視した旗艦の文字起こし、54言語、1分0.004ドル
- Voxtral Mini Transcribe Realtime 3.1：500ミリ秒未満のリアルタイム文字起こし、46の言語と方言、1分0.008ドル
- Voxtral Mini TTS 3.1：音声合成、39言語と50超の方言、100万文字あたり13ドル

1時間の会議で計算すると、Mini Transcribe 3.1は0.21ドル、Small Transcribe 3.1は0.24ドルです。2つの差は小さく、精度が必要かどうかで選ぶ形になります。

## 文字起こしの新機能

文字起こしでは、広東語（粤語）が新たに対応言語に加わりました。候補言語を2〜5つ指定して判定を絞る機能や、話者の参考音声を渡すspeaker_referencesも、MiniとSmallの両方で使えるようになっています。扱える音声ファイルはAPIで最大2GB、AI Studioで最大1GBまで拡大し、長い録音を細かく分割する手間が減ります。リアルタイム版では、話し終わりを検出する機能と、任意のタイミングで途中結果を確定させるフラッシュが加わりました。

## 音声合成も強化

Mini TTS 3.1は対応言語が39言語に広がり、あらかじめ用意された声は7種増えて43種になりました。即時クローンとプロフェッショナルクローンの両方に対応し、参照音声は30秒まで使えます。間の取り方を指定するポーズタグ、表現の強さを1.0〜4.0で調整する機能、発音のヒント指定など、読み上げを細かく制御する仕組みも増えています。

なお、4種とも正式提供ではなくパブリックプレビューで、正式提供の時期は示されていません。プレビュー中は仕様や制限が変わる可能性があるため、本番のサービスに組み込む場合は、その前提で試すのが無難です。
