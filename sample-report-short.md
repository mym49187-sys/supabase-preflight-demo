# Supabase Preflight Sample Report Short

対象: `supabase-preflight-demo`  
種別: Next.js × Supabase demo repo  
実行モード: local static check  
コード外部送信: なし  
本番DB接続: なし  
外部repoスキャン: なし  

---

## Summary

このレポートは、公開前セルフチェックCLI `Supabase Preflight` の出力イメージです。
検出結果は危険性を断定するものではなく、見直し候補を「要確認」「推奨確認」として表示します。

| Level | Count |
|---|---:|
| 要確認 | 3 |
| 推奨確認 | 2 |
| Info | 1 |

---

## Findings

### 1. 要確認

`NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY` という環境変数名が見つかりました。

- File: `.env.example`
- 推奨確認: `NEXT_PUBLIC_` 付きの値が公開してよい値か確認してください。

### 2. 要確認

client側コードで service_role/secret 系と思われる環境変数を使っている可能性があります。

- File: `lib/supabase/client.ts`
- 推奨確認: browserで使うkeyとserver側だけで使うkeyを分けてください。

### 3. 要確認

`public.messages` に対して、近いmigration内にRLS有効化SQLが見つからない可能性があります。

- File: `supabase/migrations/202606080002_create_messages_without_rls.sql`
- 推奨確認: Dashboardまたは別migrationでRLSが有効か確認してください。

### 4. 推奨確認

anon向けに広いRLS policyが設定されている可能性があります。

- File: `supabase/migrations/202606080003_broad_policy.sql`
- Pattern: `to anon using (true)`
- 推奨確認: 未ログインユーザーに公開してよいデータか確認してください。

### 5. 推奨確認

Storage bucketがpublic設定になっている可能性があります。

- File: `supabase/migrations/202606080004_storage_public_bucket.sql`
- Bucket: `private-documents`
- 推奨確認: このbucket内のファイルが公開前提か確認してください。

---

## Disclaimer

このレポートは公開前セルフチェック用のサンプルです。  
セキュリティ監査、脆弱性診断、完全な安全性の保証を目的としたものではありません。  
最終的な判断、修正、公開可否の判断は利用者自身で行ってください。
