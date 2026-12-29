---
title: Google、Gemini 4のコード流出を公表！侵入はクリスマスの2日間
date: 2026-12-30T08:00:00+09:00
genre: society
company: Google
event: 2026-12-29 公表
summary: Googleは12月29日、Gemini 4 HydrogenとCarbonのコードが外部の攻撃者にコピーされたと公表しました。侵入は12月24日と25日で、顧客データなどへのアクセスの形跡はないとしています。
tags: Google, Gemini, セキュリティ, 情報流出
importance: 5
image: /img/articles/20261230-google-gemini-code-intrusion.jpg
source: Unauthorized exfiltration from a testing environment ｜ Google Blog | https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/
source: Google suffers ‘cyber intrusion’: Gemini Carbon code stolen ｜ 9to5Google | https://9to5google.com/2026/12/29/google-intrusion-gemini-copied/
aina: モデルそのものと同じくらい、モデルのコードを守ることが大事になった時代だね。顧客データに届いていないという説明は一安心だけど、続報は気になるよ。
---

Googleは12月29日、独立したクラウドのテスト環境に外部の攻撃者が侵入し、AIモデル「Gemini 4 Hydrogen」と「Gemini 4 Carbon」のコードのコピーを取得したと公表しました。侵入があったのは12月24日と25日の2日間で、従業員の認証情報に関わる脆弱性が悪用されたとしています。

## 何が起きて、何が無事だったのか

Googleによると、セキュリティチームはすでに攻撃者のアクセスを遮断しました。モデルの改ざんや内部関係者の関与の形跡はなく、顧客や利用者、学習用データへの不正アクセスの形跡もないと説明しています。未発表の次世代モデルを含む、ほかのモデルへ攻撃者が届いた形跡も見られないということです。製品や業務の運用は通常どおり続いているとしています。

- 侵入先はGeminiモデルを置いた独立したクラウドのテスト環境です
- 対象は広く提供されている2モデル、HydrogenとCarbonのコードです
- 顧客データや学習データへのアクセスの形跡はないとされています

## AIのコードを狙う攻撃が増えている

Googleは今回の件にあわせて、GoogleやほかのAI企業のモデルのコードへアクセスしたり、蒸留したり、持ち出したりしようとする試みを複数見てきたと明かしました。対策として、自動検知や蒸留を防ぐ仕組み、問題アカウントへの迅速な対応を、セキュリティの枠組み「SAIF」の多層的な管理と組み合わせているとしています。

## 利用者が気にしておきたいこと

今回の発表では、利用者側で必要な手続きは示されていません。サービスは通常どおり動いているという説明です。ただし、どの範囲のコードがコピーされたのかなど、詳しい内容は公表されておらず、Googleは法執行機関と協力して調査と攻撃者の特定を進めるとしています。AIの性能競争が進むほど、その中身であるコード自体が狙われる対象になることを示した出来事と言えそうです。
