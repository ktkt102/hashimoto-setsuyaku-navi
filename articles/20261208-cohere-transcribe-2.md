---
title: Cohereが音声認識「Transcribe 2」を公開！小型のNanoも同時発表、日本語にも対応
date: 2026-12-08T14:00:00+09:00
genre: voice
company: Cohere
event: 2026-12-07 公開
summary: Cohereがオープンウェイトの音声認識モデル「Transcribe 2」と小型版「Transcribe 2 Nano」を公開しました。日本語を含む14言語に対応し、単語ごとのタイムスタンプや自動言語判定を備え、重みはApache 2.0で配布されます。
tags: Cohere, 音声認識, 文字起こし, オープンウェイト
importance: 3
image: /img/articles/20261208-cohere-transcribe-2.jpg
source: Announcing Cohere Transcribe 2 and Transcribe 2 Nano | Cohere | https://docs.cohere.com/changelog/transcribe-2
source: Cohere Launches Transcribe 2 and 450M Nano With Open Weights and Word Timestamps | TAO Media | https://www.tao.media/cohere-launches-transcribe-2-and-450m-nano-with-open-weights-and-word-timestamps/
aina: 小さいNanoでも前のモデルより正確ってすごいよね。スマホやPCの中で文字起こしが完結するなら、会議の録音も気軽に扱えそうだよ。
---

カナダのAI企業Cohereは、音声認識モデル「Transcribe 2」と小型版「Transcribe 2 Nano」を公開しました。どちらも重みをダウンロードして自分の環境で動かせるオープンウェイトモデルで、ライセンスはApache 2.0です。2026年3月に出た初代モデルの後継にあたります。

## 精度と新機能

Transcribe 2はパラメータ数20億で、英語の認識ミスが初代より30％減り、対応する14言語すべてで精度が上がったとされています。同社の測定では、英語ベンチマークの単語誤り率は4.39％で、テストしたオープンウェイトモデルの中で最も低い水準だといいます。対応言語は英語や日本語、中国語、韓国語、フランス語、ドイツ語、アラビア語など14言語です。

機能面では、単語ごとに開始と終了の時刻を返すタイムスタンプ、音声から言語を自動で判定する機能が新たに入りました。書き起こしは、言いよどみまで残す逐語モードと、不要な言い回しを取り除くクリーンモードを選べます。

- 対応言語：日本語を含む14言語
- 単語単位のタイムスタンプ（字幕や検索に便利）
- 言語の自動判定と、逐語／クリーンの2モード
- 処理速度は実時間の8,700倍超（同社測定）

## 小型のNanoは端末向け

Transcribe 2 Nanoはパラメータ数4億5,000万で、初代モデルの約4分の1の大きさです。それでも英語の誤り率は初代より低く、ノートPCやスマートフォン、エッジデバイスでの利用を想定しています。処理速度は実時間の20,000倍超とされ、大量の録音をまとめて処理する用途にも向いています。

## 使い方

両モデルはCohereのAPIから試せるほか、Hugging Faceで重みが公開されており、TransformersやvLLMで動かせます。APIは試作用の無料枠（レート制限あり）も用意されています。音声データを外部に出さずに文字起こししたい場面では、自分の端末やサーバーで動かせるオープンな選択肢が増えたことになります。
