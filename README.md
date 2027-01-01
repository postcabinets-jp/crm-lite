<p align="center"><img src="docs/cover.png" alt="CRM Lite: Track contacts, companies, and deals on a pipeline board." width="100%"></p>

# CRM Lite

**Track contacts, companies, and deals on a pipeline board.** Open-source, self-hosted alternative to Pipedrive.

顧客・会社・商談をボードで管理するCRMです。Pipedriveの代わりに、自分の環境で動かせるオープンソースです。

[![CI](https://github.com/postcabinets-jp/crm-lite/actions/workflows/ci.yml/badge.svg)](https://github.com/postcabinets-jp/crm-lite/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-111111)](LICENSE)
![TypeScript](https://img.shields.io/badge/TypeScript-111111?logo=typescript&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-111111?logo=nextdotjs&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-111111?logo=supabase&logoColor=white)

[English](#english) · [日本語](#日本語)

## English

> **Early stage.** This app has not had a security review. Try it, fork it, and build on it, but don't store real customer data in it yet.

### What it does

- **Contacts** — add people with their company and contact details
- **Companies** — add and list companies
- **Deals** — add sales opportunities
- **Pipeline** — move deals between stages

### Not built yet

- **Editing contacts, companies and deals, and logging activities** — server code exists, screens do not
- **Email sequences** — there is no automated follow-up yet

### Run it locally

You need Node.js 22 and a [Supabase](https://supabase.com) project.

1. Clone and install.

   ```bash
   git clone https://github.com/postcabinets-jp/crm-lite.git
   cd crm-lite
   npm install
   ```

2. Run the migration in the Supabase SQL editor.

   - `supabase/migrations/20240101000000_initial.sql`

3. Create `.env.local`.

   ```bash
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co

   # optional / 任意
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

4. Start the app and open http://localhost:3000.

   ```bash
   npm run dev
   ```

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fpostcabinets-jp%2Fcrm-lite&env=NEXT_PUBLIC_SUPABASE_ANON_KEY,NEXT_PUBLIC_SUPABASE_URL&project-name=crm-lite)

### Stack and tests

Next.js 16 · React 19 · TypeScript 5 · Supabase · Tailwind CSS 4 · Zod 4 · Vitest 4

`npm test` runs unit tests for input validation. There are no end-to-end tests yet.

## 日本語

> **開発の初期段階です。** セキュリティの専門的な確認は受けていません。試用や改造は自由ですが、実際の顧客データはまだ入れないでください。

### できること

- **顧客**: 顧客を会社名・連絡先つきで登録
- **会社**: 会社を登録・一覧
- **商談**: 案件を登録
- **パイプライン**: 案件のステージを変更

### まだできないこと

- **顧客・会社・商談の編集と活動の記録**: サーバー側の処理だけで、画面がまだありません
- **自動フォローメール**: まだありません

### 手元で動かす

Node.js 22と[Supabase](https://supabase.com)のプロジェクトが必要です。

1. コードを取得して、必要なパッケージを入れます。

   ```bash
   git clone https://github.com/postcabinets-jp/crm-lite.git
   cd crm-lite
   npm install
   ```

2. SupabaseのSQLエディタで、次のファイルを実行します。

   - `supabase/migrations/20240101000000_initial.sql`

3. 上の英語の手順3と同じ内容で`.env.local`を作ります。

4. `npm run dev`で起動し、http://localhost:3000 を開きます。

`npm test`で入力チェックの単体テストが動きます。画面を通したテストはまだありません。

## License

[MIT](LICENSE)

---

Built by [POSTCABINETS](https://post-cabinets.com) in Osaka, Japan. More projects: [github.com/postcabinets-jp](https://github.com/postcabinets-jp)
