# ひとさじ | レシピの違いが見えるノート

料理レシピを上書きせず、バージョンとして積み重ねて管理する Web アプリです。

## 背景

料理に終わりはないと思っています。調味料を少し変えるだけで別の味になり、味の好みも人それぞれです。

自分好みの味を探していると、「前回の味付けのほうが良かったのに、分量を思い出せない」ということがあります。紙のメモでは、変えるたびに書き直しが必要で、変更点を書き足せるスペースにも限りがあります。

そこで、「塩を少し増やした」のような小さな変更もバージョンとして残し、どこを変えたかを簡単に確認できるアプリを作っています。

## 機能

### 今できること

- レシピの一覧表示
- レシピの詳細表示（材料は、材料名と分量に分けて表示）
- レシピの作成（入力内容のチェック付き）
- Basic 認証によるアクセス制限

### これから作るもの

- レシピを変更したときに、新しいバージョンとして保存する
- バージョン間で変えたところ（分量・手順）を表示する
- 作ってみた結果（評価・感想）をバージョンごとに記録する
- 過去のバージョンの内容をもとに、新しいバージョンを作る
- レシピを削除する

## 技術構成

| 分類 | 使っているもの |
| --- | --- |
| フレームワーク・言語 | Next.js 16（App Router）/ React 19 / TypeScript |
| 見た目 | Tailwind CSS / shadcn/ui |
| 入力チェック | Zod |
| データベース | PostgreSQL 18 / Prisma 7 |
| テスト | Vitest / React Testing Library |
| CI | GitHub Actions（lint・型チェック・テスト・ビルド） |

仕様は [docs/spec.md](docs/spec.md)、設計で判断したことの記録は [docs/adr/](docs/adr/) にあります。

## ローカルでの起動方法

### 必要なもの

- Node.js 24（版は `.node-version` を参照）
- Docker

### 手順

1. パッケージをインストールする

   ```bash
   npm ci
   ```

2. プロジェクトの直下に `.env` を作り、次の内容を書く（ローカル専用の値です）

   ```
   DATABASE_URL="postgresql://recipe:recipe@localhost:5432/recipe_version_app"
   BASIC_AUTH_USER="test"
   BASIC_AUTH_PASSWORD="pass"
   ```

3. データベースを起動する

   ```bash
   docker compose up -d
   ```

4. Prisma のコードを作り、テーブルを作る

   ```bash
   npx prisma generate
   npx prisma migrate deploy
   ```

5. 開発サーバーを起動する

   ```bash
   npm run dev
   ```

6. http://localhost:3000 を開き、`.env` に書いた ID とパスワードを入力する

### テスト

結合テストは、開発用とは別のデータベースを使います。最初に1回だけ作成してください。

```bash
docker compose exec db createdb -U recipe recipe_version_app_test
DATABASE_URL="postgresql://recipe:recipe@localhost:5432/recipe_version_app_test" npx prisma migrate deploy
```

テストを実行します。

```bash
npm run test
```
