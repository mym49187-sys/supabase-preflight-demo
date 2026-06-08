# Supabase Preflight Demo

このrepoは、`Supabase Preflight` の需要検証用デモrepoです。

`Supabase Preflight` は、AIで作った Next.js × Supabase アプリを公開する前に、よくある危険パターンの**可能性**をローカルで確認するための公開前セルフチェックCLIとして検証中です。

## 重要

このrepoは実在アプリではありません。
本物の Supabase URL、APIキー、JWT、secret、個人情報は含まれていません。

含まれている値はすべてダミーです。
secretっぽい値は `DEMO_ONLY_NOT_A_REAL_SECRET` に統一しています。

## このrepoの目的

このrepoには、公開前セルフチェックで確認したい危険パターンを意図的に入れています。

含まれる確認ポイントは以下の5つです。

1. `NEXT_PUBLIC_` 付き環境変数に secret/service_role 系の名前が含まれている可能性
2. client側コードで service_role/secret 系の環境変数を使っている可能性
3. public schema のテーブルに対して、RLS有効化SQLが近くに見つからない可能性
4. anon向けに広いRLS policyが設定されている可能性
5. Storage bucket または public URL 生成が意図と違う可能性

## 含めないもの

Supabase Preflight は、少なくともβ検証段階では以下を行いません。

- 本番DB接続
- 外部repoの勝手なスキャン
- private repoのクラウド送信
- 本物のsecret保存
- 外部URLへの検査
- 完全な安全性の保証
- セキュリティ監査の代替
- 脆弱性診断の代替

## 注意

このrepoの危険パターンは、検出例を説明するために意図的に入れたものです。
実運用アプリの参考実装として使わないでください。

## β検証について

`Supabase Preflight` は、現在まだCLI本体は未完成です。
まずはこのデモrepo、サンプルレポート、LP、DM、購入前説明ページを使って、**980円買い切りβでも使いたい人がいるか**を検証します。

初回配布予定日: **2026年6月15日 23:59 JSTまで**

配布できない場合の返金条件は `beta-purchase-page.md` に記載しています。
