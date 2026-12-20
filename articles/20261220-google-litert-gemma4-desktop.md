---
title: Google、LiteRTに3つの高速化機能！Gemma 4がPCで最大1.6倍速く
date: 2026-12-20T20:00:00+09:00
genre: dev
company: Google
event: 2026-12-17 発表
summary: Googleは12月17日、オンデバイス推論ランタイム「LiteRT」にNVIDIA、Apple、Intel向けの新しい高速化バックエンドを追加したと発表しました。Gemma 4がPC上で最大1.6倍速く動き、NPUでは消費電力も大きく下がります。
tags: Gemma 4, LiteRT, Google, オンデバイスAI
importance: 3
image: /img/articles/20261220-google-litert-gemma4-desktop.jpg
source: Run Gemma 4 faster on desktop with new LiteRT accelerators ｜ Google Developers Blog | https://developers.googleblog.com/run-gemma-4-faster-on-desktop-with-new-litert-accelerators/
source: Gemma 4 LiteRT accelerators: RTX, Mac and Intel NPU setup ｜ SmarterThanUs | https://smarterthanus.ai/gemma-4-litert-accelerators-desktop-setup/
aina: クラウドに送らず自分のPCでAIが速く動くのは、料金もプライバシーも助かる話だよ。手元のパソコンのチップに合った使い方を選べるのがうれしいね。
---

Googleは12月17日、オンデバイス推論ランタイム「LiteRT」に、デスクトップ向けの新しい高速化バックエンドを3つ追加したと発表しました。対象のモデルはGemma 4で、Windows、macOS、Linuxのパソコン上で、最大で従来の1.6倍速く動かせるようになります。ベンダーごとに書き分ける必要がなく、共通のLiteRT APIから使える点が特徴です。

## 3つのバックエンドの中身

追加されたのは、NVIDIAのGPU向け「TensorRT RTX」、AppleのNeural Engine向け「Core AI」、IntelのNPU向け「OpenVINO」の3つです。

- NVIDIA TensorRT RTX: GeForce RTX 5080でGemma 4 26B-A4Bを動かした場合、64Kコンテキストでプリフィルがllama.cppの1.6倍、デコードが1.4倍。最大256Kコンテキストにも対応します
- Apple Core AI: MacBook Pro（M4 Pro）でGemma 4 E2Bの長文要約が、標準のGPU経路より1.5倍速く、消費電力は13.2分の1になりました
- Intel OpenVINO: Core Ultra 9 386HのNPUでGemma 4 12Bを動かした場合、デコードが内蔵GPU比で約1.3倍速く、トークンあたりの消費電力は約半分です

## ローカルで動かす意味

パソコン上で推論できれば、オフラインでも使え、応答の遅延が小さく、クラウドの利用料金もかかりません。機密性の高いコードや文書を外に出さずに処理できるのも大きな利点です。Googleは、変換済みモデルをHugging Faceで公開し、Antigravity SDKなどからも試せるようにしています。

## 数字はGoogle測定、試すときは条件に注意

今回の速度や電力の数字は、いずれもGoogleの社内ベンチマークによるものです。比較対象や量子化の条件がそろえられた上での測定で、実際のアプリでの体感は機種や使い方によって変わります。また、解説記事によると現時点ではナイトリー版パッケージが必要とされており、安定版への正式搭載はこれからです。手元のパソコンのチップに合うバックエンドがある人は、まず小さなモデルで試してみるとよさそうです。
