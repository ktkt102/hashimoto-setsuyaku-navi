---
title: Googleの「Cogentic」が数学の難問で新証明、素因数分解の理論限界を更新
date: 2026-12-21T08:00:00+09:00
genre: agent
company: Google Research
event: 2026-12-18 発表
summary: Google Researchは12月18日、Geminiで動くマルチエージェントシステム「Cogentic」が整数論やゲーム理論など6分野で新しい証明を得たと発表しました。1971年以来の新しい厳密な事例や、素因数分解の証明可能な計算時間の更新が含まれます。
tags: Cogentic, Gemini, Google Research, 数学, マルチエージェント
importance: 4
image: /img/articles/20261221-google-cogentic-math-proofs.jpg
source: Mathematical proof discovery with Gemini ｜ Google Research | https://research.google/blog/mathematical-proof-discovery-with-gemini
source: Google's Cogentic Multi-Agent System Uses Gemini To Crack Decades-Old Problems ｜ OfficeChai | https://officechai.com/ai/googles-cogentic-multi-agent-system-uses-gemini-to-crack-decades-old-problems-in-number-theory-game-theory-and-complexity/
aina: 1つのモデルに考えさせるのではなく、役割を分けたエージェント同士で反例を探したり検証したりする作りが効いたみたいだよ。証明は人の専門家かLean 4で確かめている点も大事だね。
---

Google Researchは2026年12月18日、Geminiを基盤にしたマルチエージェントシステム「Cogentic」が、過去数か月の取り組みで整数論、アルゴリズム経済学、ゲーム理論、学習理論、組合せ論、計算複雑性理論の6分野にわたって新しい研究成果を得たと発表しました。使用したモデルはGemini 4 Argon、Gemini 4 Carbon、Gemini 4 Neonです。成果はいずれも人間の専門家による検証か、証明支援ツールLean 4による機械的な確認を経ているとしています。

## 数十年ぶりの前進が並んだ成果

代表的な成果は次のとおりです。

- 整数論では、数学者Carlo Pagano氏と協力し、Cohen–Lenstra予想について1971年以来となる新しい厳密な事例を証明し、5-torsionの平均をちょうど2と定めました
- 素因数分解では、1992年以来LN[1/2]で止まっていた証明可能な計算時間を、数体ふるい法で予想されてきたLN[1/3]に一致する初のアルゴリズムで更新しました
- ゲーム理論では、2人ゲームの1/5近似ナッシュ均衡を多項式時間で求める方法を示し、約20年ぶりの大きな改善だとしています
- グラフの辺再構成では1977年以来の密度の壁を破り、log-rank予想では平方根の壁を超える改善を示しました

なお、素因数分解の新しいアルゴリズムは実用上は既存の方法よりはるかに遅く、暗号がすぐ破られるという話ではありません。あくまで理論上の証明の穴を埋めた成果です。

## 仕組みは「小さな研究グループ」

Cogenticは、問題文だけを与えると、専門化した複数のエージェントが役割を分担して証明を探し、反例で弱点を突き、磨き上げ、形式化まで進める仕組みです。Googleは、人間の研究グループが補い合う役割分担を意識して設計したと説明しています。単発のひらめきではなく、行き止まりの記録や検証済みの途中結果を積み上げる長期の作業を担わせる点が特徴です。

## 受け止め方

今回の発表はGoogle自身の報告であり、論文の査読など外部の検証はこれから進む段階です。それでも、検証可能な数学の分野で、エージェントの分担作業が研究レベルの成果につながった事例として注目されます。同時に進んでいた人間の研究については著者と直接連絡を取り、先行研究を明示する姿勢もあわせて示されています。
