---
title: Microsoft「Copilot Code」プレビュー公開！言葉だけでWindows用アプリを作成
date: 2026-12-05T10:34:00+09:00
genre: dev
company: Microsoft
event: 2026-12-04 公開
summary: Microsoftが、Windows版Copilotアプリ内で自然な言葉からアプリやツールを作れる「Copilot Code」のプレビュー版を公開しました。米国とカナダのWindows Insider向けに順次提供が始まっています。
tags: Microsoft, Copilot Code, Windows 11, Copilot
importance: 4
source: Copilot Code (Preview) now available to Windows Insiders: build the tool you've been wishing for ｜ Windows Insider Blog | https://blogs.windows.com/windows-insider/2026/12/04/copilot-code-preview-now-available-to-windows-insiders-build-the-tool-youve-been-wishing-for/
source: Copilot Code in Windows Copilot App Is Now Available in Preview for Insiders ｜ Thurrott | https://thurrott.com/windows/windows-11/319208/copilot-code-in-windows-copilot-app-is-now-available-in-preview-for-insiders
aina: 「こんなミニアプリがあったらいいな」を言葉だけで作れるのはワクワクするね。日本でも使えるようになったら、毎日のちょっとした集計や管理が一気に楽になりそうだよ。
---

Microsoftは2026年12月4日、Windows向けのCopilotアプリ内で使える新機能「Copilot Code（Preview）」を発表し、提供を開始しました。プログラミングの知識がなくても、作りたいものを普段の言葉で説明するだけで、自分のPC上で動くアプリや自動化ツールを作成できるAIエージェント機能です。まずは米国とカナダのテスト参加者（Windows Insider）向けに順次展開されています。

## 何ができるようになる？

Copilot Codeは、Windows版Copilotアプリの左パネルに追加される「Code」タブから利用します。家計管理のダッシュボードや読書記録アプリ、学習用ツール、作業を効率化するスクリプトなどを、AIとやり取りしながらローカル環境（自分のPC内）で組み立てられます。

- 自然な言葉での指示に加え、ExcelやCSVなどの表データ、PDF、画像、既存のプロジェクトフォルダを添付して土台にできる
- 作成中はAIが不明点を確認しながら作業を進め、動作中のライブプレビューを見ながら会話で修正できる
- 利用するAIモデルは、OpenAIやAnthropicのモデルから選べるほか、最適なものを自動で選ぶ「Auto」モードも用意されている

## 安全性への配慮と仕組み

AIがPC上でアプリを組み立てたり動かしたりする仕組みのため、安全面の対策も組み込まれています。ローカルのプロジェクトでは標準で「サンドボックス（PC本体から隔離された安全な実行環境）」が有効になり、ファイルやネットワークへのアクセスが制限されます。

また、コマンドの実行やインターネット接続、指定フォルダ外のファイル操作や削除を行う前には、ユーザーに承認を求める設計になっています。

## いつから・いくらで使える？

現時点ではプレビュー版として、米国とカナダのWindows Insider向けに段階的に提供されています。プレビュー機能自体の追加料金はありませんが、利用には以下の条件を満たす必要があります。

- 個人のMicrosoftアカウントで「Microsoft 365 Premium」または「Pro」などの対象サブスクリプションを契約していること
- Windows版Microsoft Copilotアプリをバージョン157.0.4341.60以降に更新していること（初回起動時に約300MBの追加ダウンロードが発生）

## 日本での利用と今後の注目点

今回の初期展開は米国・カナダ限定で、英語での利用が前提となっているため、日本の一般ユーザーはまだ試すことができません。ただ、開発者向けの「GitHub Copilot」とは異なり、一般のWindowsユーザーが日常や仕事で使う小さなツールを自作できる点は大きな変化といえます。今後の日本展開や一般公開のスケジュールに注目が集まりそうです。
