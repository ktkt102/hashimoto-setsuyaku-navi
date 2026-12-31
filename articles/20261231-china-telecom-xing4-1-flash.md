---
title: 中国電信が2850億パラメータのオープンAI「Xing4.1-Flash」公開、華為チップだけで学習
date: 2026-12-31T20:00:00+09:00
genre: model
company: 中国電信
event: 2026-12-30 公開
summary: 中国電信のAI子会社が、2850億パラメータのオープンモデル「Xing4.1-Flash」を12月30日に公開しました。華為のAscend 910Cを8192基使い、NVIDIA製チップなしで学習した点が特徴で、重みはApache 2.0で提供されます。
tags: Xing4.1-Flash, オープンモデル, Ascend, 中国電信
importance: 3
image: /img/articles/20261231-china-telecom-xing4-1-flash.jpg
source: XingChen-AGI/Xing4.1-Flash · Hugging Face | https://huggingface.co/XingChen-AGI/Xing4.1-Flash
source: Xing4.1-Flash: China Telecom's 285B open model on Ascend | TrustTheBench | https://trustthebench.com/news/xing4-1-flash-china-telecom-open-weights
aina: NVIDIAのチップを使わずに大きなモデルを作り切った、という事実そのものがニュースだと思うよ。性能比べの数字は自社測定も多いから、鵜呑みにせず実際に試す人の声を待ちたいね。
---

中国電信のAI子会社、中国電信人工智能科技は12月30日、大規模言語モデル「Xing4.1-Flash」の重みをHugging Faceで公開しました。エージェント作業やコーディング向けのモデルで、ライセンスは商用利用も可能なApache 2.0とされています。最大の特徴は、学習のすべてを中国製の計算基盤でまかなった点です。

## 華為チップ8192基でゼロから学習

学習には華為（ファーウェイ）のAIチップ「Ascend 910C」を8192基と、中国製の学習フレームワーク「MindSpore」が使われました。NVIDIA製のチップは使われていません。モデルの設計自体も、行列計算が得意でベクトル計算が相対的に弱いというAscend 910Cの特性に合わせて最適化されており、既存モデルを移植したものではないと説明されています。

- 全パラメータ数は2850億、1トークンあたりに働くのは170億のスパースMoE構成です
- 層数は45層で、幅を広く奥行きを浅くする設計を採用しています
- 対応する文脈の長さは最大100万トークンです
- エージェントやコード向けに語彙を調整し、圧縮率がエージェント用途で16％、コードで23％改善したとしています

## 性能の数字は「自社測定多め」で見るのが無難です

モデルカードでは、DeepSeek-V4.1-FlashやGLM-5.3と比較した評価結果が示されています。コーディングのベンチマーク「Terminal-Bench 4.1」では50を記録し、比較相手を上回ったとされています。ただし、この表の多くは中国電信自身の測定で、外部機関Artificial Analysisによる知能指数は33と、大型オープンモデルの中では中ほどにとどまります。突出した性能というより、中国製チップだけでこの規模のモデルを学習し、公開まで持っていったこと自体に意味がある事例と言えそうです。

## 動かすには大きな計算機が必要です

公開された重みはMindSpore形式が本来の形ですが、PyTorch形式に変換したファイルも用意され、TransformersやvLLM、SGLangで読み込めます。ただしBF16精度で動かすには80GB級のアクセラレータがおよそ8基必要で、個人のPCで気軽に試せる規模ではありません。中国電信は自社のTeleAI Open PlatformでもOpenAI互換のAPIとして提供するとしていますが、料金はまだ公表されていません。
