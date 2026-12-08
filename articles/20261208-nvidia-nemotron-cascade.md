---
title: NVIDIAの推論モデル「Nemotron-Cascade」が最優秀論文賞！14Bで671Bの教師超え
date: 2026-12-08T17:00:00+09:00
genre: model
company: NVIDIA
event: 2026-12-07 発表
summary: NVIDIAのオープンな推論モデル「Nemotron-Cascade」が、機械学習会議NeurIPSで最優秀論文賞を受賞しました。分野ごとに順番に強化学習する手法で、140億パラメータながら6710億規模の教師モデルをコーディングで上回りました。
tags: NVIDIA, Nemotron, オープンモデル, NeurIPS, 強化学習
importance: 3
image: /img/articles/20261208-nvidia-nemotron-cascade.jpg
source: Nemotron-Cascade: Scaling Cascaded Reinforcement Learning for General-Purpose Reasoning Models | NVIDIA Research | https://research.nvidia.com/labs/nemotron/nemotron-cascade/
source: NVIDIA Open Models Empower Researchers To Drive Innovation Across Industries | The Tech Data | https://thetechdata.com/nvidia-open-models-empower-researchers-to-drive-innovation-across-industries/
aina: 小さいモデルが工夫次第で巨大モデルを超えるって、なんだか夢があるよね。学習の順番を変えるだけでここまで変わるなんて面白い発見だよ。
---

NVIDIAは、機械学習の国際会議NeurIPS 2026にあわせて、オープンなAIモデルや研究ツールをまとめて紹介しました。その中核が、推論モデル群「Nemotron-Cascade」です。この研究は会議の最優秀論文賞を受賞し、モデルと学習データはHugging Faceで公開されています。

## 分野ごとに順番に学ぶ「Cascade RL」

通常、推論モデルの強化学習では、数学やコーディング、指示への追従といった異なる分野の課題を混ぜて一度に学習させます。Nemotron-Cascadeはこれを改め、分野ごとに段階を分けて順番に学習する「Cascade RL」という手法を取りました。

同社によると、この方法では前に学んだ分野の成績が後の段階で崩れにくく、むしろ改善することもあるといいます。調整する項目を分野ごとに決められるため、学習の進め方もシンプルになります。

- 学習の流れ：教師あり学習→RLHF→指示追従→数学→コード→ソフトウェア開発
- 140億パラメータのモデルが、教師役のDeepSeek-R1-0528（6710億規模）をコーディング指標で上回る
- 2025年の国際情報オリンピックでは銀メダル相当の成績
- 80億モデルは「考える／考えない」のモードを会話ごとに切り替え可能

## 文章をまとめて書く高速モデルも

あわせて紹介された「Nemotron-Labs-Sigma」は、文章を1語ずつではなく、画像生成のようにノイズからまとめて形にしていく方式のモデルです。数学やコーディングでは1回の処理で16トークン以上を生成でき、公開から2週間で4万回以上ダウンロードされました。思考とツール呼び出しを繰り返すAIエージェントでは、生成の速さがそのまま作業時間の短縮につながります。

## 気候やロボットのオープンモデルも

このほか、大気全体のシミュレーションを約50分の1のエネルギーで再現する気候モデル「STRATA」や、ロボット向けの視覚・言語・行動モデル「Alpamayo 2 Edge」なども公開されています。NVIDIAは会議全体で150本以上の論文や発表を行っており、モデルそのものだけでなく、学習方法や評価の道具までオープンにする姿勢が目立つ発表になりました。
