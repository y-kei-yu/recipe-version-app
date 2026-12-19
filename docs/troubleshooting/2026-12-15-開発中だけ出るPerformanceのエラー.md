# 開発中だけ出るPerformanceのエラー

## 何が起きたか

404画面のレイアウトを確認しようと、`http://localhost:3000/recipes/99999` を開いた。
404画面を確認後、一覧画面に戻ったら、コンソールに以下のエラーメッセージが出ていた。

```
react-server-dom-turbopack-client.browser.development.js:4030 Uncaught TypeError: Failed to execute 'measure' on 'Performance': '​RecipesDetail' cannot have a negative time stamp.
```

## エラーの読み方

- エラーが起きたファイルは `react-server-dom-turbopack-client.browser.development.js` で、自分が編集したファイルではない
- `cannot have a negative time stamp` は「マイナスの時刻からは測れない」という意味

## 原因

開発中だけ動く React には、「どの部品が遅いか」を見られるようにするため、部品ごとの表示にかかった時間を測る仕組みがある。
サーバーとブラウザの時刻を合わせるときにずれて、マイナスになったと考えられる。
（React の中のコードまでは確かめていない）

## 解決法

開発中だけ出るエラーかどうかを、本番用の動かし方で確かめた。

1. `make dev` を止める（ターミナルで Ctrl + C）
2. `make build` を実行する（本番用にアプリを組み立てるコマンド）
3. `npm run start` を実行する（組み立てたアプリを本番と同じ動き方で起動するコマンド）
4. ブラウザで同じ操作をする（`http://localhost:3000/recipes/99999` を開き、「一覧へ」で一覧に戻る）
5. ブラウザの Console（エラーが出る欄）を見る

本番用ではエラーが出ないので、コードは直していない。

## 学んだこと

- 開発環境だけで発生するエラーがある
- 本番用の動きは、ビルドを行った後、`npm run start` で調べられる
- 開発環境では、部品の表示にかかった時間を計測している
- ファイル名に `development` が付くものは、開発用のファイル
