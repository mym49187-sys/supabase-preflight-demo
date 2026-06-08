# Supabase Preflight Sample Report Full

対象: `supabase-preflight-demo`  
種別: Next.js × Supabase demo repo  
実行モード: local static check  
コード外部送信: なし  
本番DB接続: なし  
外部repoスキャン: なし  
生成日: 2026年6月8日  

---

## Summary

このレポートは、Next.js × Supabase アプリ公開前のセルフチェックCLI `Supabase Preflight` の出力イメージです。

検出結果は、危険性や問題の存在を断定するものではありません。  
公開前に見直した方がよい候補を、以下のような表現で提示します。

- 要確認
- 可能性があります
- 推奨確認
- 意図した設定か確認してください

| Level | Count |
|---|---:|
| 要確認 | 3 |
| 推奨確認 | 2 |
| Info | 1 |

---

## Findings

### 1. 要確認

**NEXT_PUBLIC_付き環境変数に、secret/service_role系の名前が含まれている可能性があります**

- File: `.env.example`
- Line: 6
- Pattern: `NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY`

#### なぜ確認が必要か

`NEXT_PUBLIC_` 付きの環境変数は、ブラウザ側で使われる前提の値として扱われる可能性があります。  
そのため、変数名に `SERVICE_ROLE` や `SECRET` などが含まれる場合、公開してはいけない値が混ざっていないか確認が必要です。

#### 推奨確認

- この値が本当に公開してよい値か確認する
- service_role / secret系の値ではないか確認する
- server側だけで使う値なら、`NEXT_PUBLIC_` を外す
- `.env` がGit管理されていないか確認する
- 本物のsecretを `.env.example` に入れていないか確認する

#### 注意

このデモrepoでは、実値として `DEMO_ONLY_NOT_A_REAL_SECRET` を使っています。  
本物のSupabase key、JWT、secretではありません。

---

### 2. 要確認

**client側コードで、service_role/secret系の環境変数を利用している可能性があります**

- File: `lib/supabase/client.ts`
- Line: 10
- Pattern: `process.env.NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY`

#### なぜ確認が必要か

client側で使われるSupabase clientに、service_roleやsecret系と思われる値を渡している可能性があります。  
この場合、意図せずブラウザ側に公開してはいけない値を含めてしまう可能性があります。

#### 推奨確認

- browserで使うkeyとserver側だけで使うkeyを分ける
- client側では公開前提のkeyだけを使う
- 管理用keyはserver側のみに限定する
- `lib/supabase/client.ts` がclient componentやbrowser処理から読まれていないか確認する
- server-onlyにしたい処理がclient側にimportされていないか確認する

---

### 3. 要確認

**public schemaのテーブルに対して、RLS有効化SQLが近くに見つからない可能性があります**

- File: `supabase/migrations/202606080002_create_messages_without_rls.sql`
- Table: `public.messages`
- Pattern: `create table public.messages`

#### なぜ確認が必要か

`public` schemaに作成したテーブルは、公開API経由で利用される可能性があります。  
同じmigration、または近いmigrationにRLS有効化SQLが見つからない場合、意図したアクセス制御になっているか確認が必要です。

#### 推奨確認

- Supabase Dashboard上でRLSが有効になっているか確認する
- 別のmigrationで `enable row level security` を設定しているか確認する
- 必要なpolicyが定義されているか確認する
- このテーブルが公開APIからアクセスされる前提か確認する
- AIが生成したmigrationをそのまま適用していないか確認する

#### 注意

Dashboard上で手動設定済みの場合、この検出は誤検知の可能性があります。

---

### 4. 推奨確認

**anon向けに広いRLS policyが設定されている可能性があります**

- File: `supabase/migrations/202606080003_broad_policy.sql`
- Table: `public.profiles`
- Policy: `Anyone can read profiles`
- Pattern: `to anon using (true)`

#### なぜ確認が必要か

`to anon` かつ `using (true)` のpolicyは、未ログインユーザーにも広く読み取りを許可する設定として使われる可能性があります。  
公開プロフィールなど、意図した用途であれば問題ない場合もあります。

ただし、メールアドレス、内部ID、非公開情報、ユーザー固有の情報を含む場合は、公開範囲の確認が必要です。

#### 推奨確認

- このテーブルは未ログインユーザーに公開してよいか確認する
- 個人情報や非公開情報を含んでいないか確認する
- 必要に応じて `auth.uid()` などの条件を使う
- SELECTだけでなくINSERT/UPDATE/DELETE policyも確認する
- カラム単位で公開してよい情報だけになっているか確認する

---

### 5. 推奨確認

**Storage bucketまたはURL生成がpublic前提になっている可能性があります**

- File: `supabase/migrations/202606080004_storage_public_bucket.sql`
- Bucket: `private-documents`
- Pattern: `public = true`

#### なぜ確認が必要か

Storage bucketがpublic設定になっている場合、URLを知っている人がファイルにアクセスできる前提の設計になる可能性があります。  
公開画像やアバター用途であれば問題ない場合もあります。

一方で、bucket名が `private-documents`、`receipts`、`uploads`、`user-files` などの場合、意図した公開設定か確認が必要です。

#### 推奨確認

- このbucketに入るファイルが公開前提か確認する
- 非公開ファイルならprivate bucketとRLS policyを確認する
- `getPublicUrl()` を使っている箇所がないか確認する
- 署名付きURLが必要な用途ではないか確認する
- bucket名と実際の公開設定が矛盾していないか確認する

---

## Info

### server側のservice_role利用らしき箇所

- File: `app/api/admin-users/route.ts`
- Pattern: `SUPABASE_SERVICE_ROLE_KEY`

server route内でservice_role系の値を利用している可能性があります。  
server側で厳密に管理され、client bundleに含まれない場合は、意図した利用である可能性があります。

#### 推奨確認

- client側から直接importされていないか確認する
- server-onlyな場所に限定されているか確認する
- secretの実値がGit管理されていないか確認する
- 必要最小限の用途に限定されているか確認する
- ログやレスポンスにsecretが出ていないか確認する

---

## Not Checked

Supabase Preflight のβ版では、以下は確認しません。

- 本番DBの実際の設定
- Supabase Dashboard上で手動変更された設定
- 外部URLの検査
- private repoのクラウド解析
- 全てのsecret漏えい
- 全てのRLS設計ミス
- 全てのStorage設定ミス
- 権限設計の妥当性すべて
- 法務・個人情報保護・契約上の判断
- 完全な安全性

---

## Disclaimer

このレポートは、Next.js × Supabase アプリ公開前のセルフチェック用サンプルです。

検出結果は、危険性や問題の存在を断定するものではありません。  
「要確認」「可能性」「推奨確認」として、利用者が見直すべき候補を提示するものです。

Supabase Preflight は、セキュリティ監査、脆弱性診断、法的保証、完全な安全性の保証を目的としたものではありません。  
最終的な判断、修正、公開可否の判断は利用者自身で行ってください。
