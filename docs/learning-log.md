# 学習ログ

その日に学んだこと・詰まったことを1〜3行で残す。くわしい記録は `troubleshooting/` に置く。

## 2026-10-04

- Vitest のインストールで ERESOLVE エラー。`create-next-app` のひな形の `@types/node` が `^20` のままで、Vitest 5 が求める 22 / 24 以上と合わなかった。実行環境の Node.js 24 に合わせて直した（→ [troubleshooting/2026-10-04-vitest-eresolve.md](troubleshooting/2026-10-04-vitest-eresolve.md)）

## 2026-10-12

- CI の型チェックだけ失敗した（`LayoutProps` が見つからない）。手元には `next dev` / `next build` で作られた型ファイルが残っていたが、CI は毎回新品なので存在しなかった。`next typegen` を型チェックの前に追加して直した（→ [troubleshooting/2026-10-12-ci-layoutprops.md](troubleshooting/2026-10-12-ci-layoutprops.md)）

## 2026-10-25

- `next dev` で Rosetta 2 の警告。ターミナルアプリが「Rosetta を使用して開く」になっていて、Node.js が Intel 版で入っていた。設定を直し、Node.js と `node_modules` を入れ直した（→ [troubleshooting/2026-10-25-rosetta-node-x64.md](troubleshooting/2026-10-25-rosetta-node-x64.md)）

## 2026-11-03

- ブランチを切り替えたあと、`npx next typegen && npx tsc --noEmit` で型エラー。前のブランチで `next dev` を動かしたときの `.next/dev/types/` が古いまま残っていて、今のブランチにないページを探していた。`make dev` で作り直して解決（`rm -rf .next` で消してもよい）（→ [troubleshooting/2026-11-03-ブランチ切り替え後の型エラー.md](troubleshooting/2026-11-03-ブランチ切り替え後の型エラー.md)）

## 2026-11-07

- テストを書いたら、更新日の月・日が1桁（2026-11-1）になるバグが見つかった。month: '2-digit' と day: '2-digit' で直した
- getByTestId より getByText / getByRole を優先する（利用者が見ているもので確かめるため）
- within で「どの欄に表示されているか」まで確かめられる

## 2026-11-08

- queryAllByRole は見つからないと null ではなく [] を返す。"null" と文字列で書いてしまい、必ず通る（何も確かめていない）テスト になっていた → jest-dom を導入（→ [adr/0004-jest-domを使う.md](adr/0004-jest-domを使う.md)）

## 2026-11-21（MVP3 レシピ詳細画面）

- `find` は配列ではなく1件そのものを返し、見つからないと `undefined`。`filter` は見つからないと `[]` を返すので `if (!結果)` では判定できない（`[]` も「ある」扱い）
- `Number("abc")` は `NaN` になり、`NaN` はどの数とも等しくならないので、存在しない id と同じ `if (!recipe) notFound()` で数値でない id にも対応できた
- 記事の正規表現（`/\r\n|\n/`）をまねしたが、保存時に改行を `\n` に統一する設計なので、表示では `split("\n")` で十分だった。記事のコードは「自分のアプリでも必要か」を考えてから使う
- テストは「壊れたら失敗するか」で考える。id が `1` のデータだけだと、リンク先に `1` を直接書くまちがいに気づけないので、id が `2` のデータで確かめた
- `async` のページのテスト：エラーを確かめるときは `await` せずに `await expect(...).rejects.toThrow()`、表示を確かめるときは `await` で中身を取り出してから `render`
- Vitest も開発サーバーも型はチェックしない。テストが通っても型のまちがいは残るので、`make check`（`tsc`）で確かめる

## 2026-11-28（MVP4 レシピ作成とDB連携）

- 正規化で `\r` の置き換えを `\r\n` より先にしてもテストが通った。途中で改行が2つになっても、あとの空行削除で消えるため。テストが確かめるのは関数の最終結果
- ブラウザはフォームの改行を `\r\n` で送る（Server Action のログに `%0D%0A` として出た）。Mac で入力しても正規化が必要
- Zod 4 の `.overwrite()` で、正規化してから文字数を判定できる。エラーメッセージの `message` は Zod 4 では非推奨で、`error` を使う
- `docker compose up -d` の直後に `prisma migrate status` が P1000（認証失敗）・P1001（届かない）で失敗した。DB のログに `ready to accept connections` が出てから再試行したら通った
- Prisma の `findUnique` は、`NaN` や integer の上限（2147483647）を超える数を渡すとエラーになる（配列の `find` は「見つからない」で済んでいた）。Prisma に渡す前に範囲をチェックして 404 にした
- モックにするのは、外の世界（DB など）とつながって毎回結果が変わるものだけ。偽物は本物と同じ形（`default → recipe → findUnique`）にし、本物と同じ答え（見つからなければ `null`）を返させる
- 偽物は自分で探さず、決めた答えを返すだけ。何を頼んだかは表示ではなく `toHaveBeenCalledWith` で確かめる。`abc` のテストは「Prisma が呼ばれていない」ことまで確かめないと、チェックを消しても通ってしまう
- Vitest 5 では `clearMocks` が初期値で有効（古い記事では無効と書かれている）
- モックにするかの判断：テストしたいファイルの import を上から1つずつ見て、問いかける
  - テストで確かめたいものか？ → 本物のまま
  - 外の世界（DB・ネットワーク・時刻など）とつながっていて、毎回同じ結果にならないか？ → モックにする
- モックの書き方（3ステップ）
  1. 差し替える（ファイルの上で1回）

     ```ts
     vi.mock("import の from の後ろに書いてある文字", () => ({
       本物と同じラベル（default など）: {
         本物と同じ住所: vi.fn(),
       },
     }));
     ```

     - 最初に書くのは、テストしたいファイルの import で、from の後ろにある文字
     - 形（住所）は、テストしたいファイルが呼んでいる形と同じにする（`prisma.recipe.findUnique` なら `default → recipe → findUnique`）
  2. 答えを決める（テストごと）

     ```ts
     vi.mocked(偽物の関数).mockResolvedValue(本物と同じ形の答え);
     ```

     - 答えは、本物が返すものと同じにする（見つからなければ `null`、見つかれば DB の1行分のデータ）
  3. 確かめる
     - 画面の結果（404 になったか、表示されたか）
     - 必要なら、偽物の記録も確かめる
       - 呼ばれていないこと：`.not.toHaveBeenCalled()`
       - 何を頼まれたか：`.toHaveBeenCalledWith(渡された形全体)`

- テストデータは、確かめたい文字が画面に1つだけ出るように作る
- React 19 は `<form action>` の送信後にフォームを自動でリセットする。エラー時に入力が消えたので、Server Action から入力値（`values`）も返し、`defaultValue` で戻した
- `useActionState` を使うと Server Action の引数が `(前回の state, formData)` になる。引数は順番で渡されるので `prevState` は消せない。使わない引数は `_prevState` と名前に `_` をつける
- `git add` のあとにファイルを変えたら、もう一度 `git add` しないとその変更はコミットに入らない
- モックの置き場所は export の仕方で変わる。`export default` は `default:` の中、名前付き export（`export function createRecipe`）は名前のまま置く
- `vi.fn` は「偽物を作る道具」、`vi.fn()` は「作った偽物」。Server Action をモックにすると Zod のチェックは動かないので、何を入力するかではなく偽物に何を返させるかでエラー表示を作る

## 2026-12-05（MVP4 テストとCI）

- user-event は公式の推奨。`fireEvent` は合図を1つ送るだけ、user-event は人と同じ順番で操作を再現する（`disabled` のボタンは押せない）。`await user.click()` は画面の更新が終わるまで待ってくれる（→ [adr/0005-user-eventを使う.md](adr/0005-user-eventを使う.md)）
- フックを使う部品は `RecipeForm()` と関数で呼べない。`<RecipeForm />` と書いて React に描画を頼む
- 入力欄は `getByLabelText("説明")` で探す。渡すのは `id` ではなく画面に見えるラベルの文字。値は `toHaveValue`、無効なボタンは `toBeDisabled`
- `toBe` は1つの値（文字列・数字）、`toEqual` はオブジェクトや配列の中身を比べる。`errors.title` は配列なので `toEqual(["..."])`。`"[ ... ]"` と書くと配列ではなく文字列になる
- 「ずっと送信中」は `mockReturnValue(new Promise(() => {}))` で作る。時間で待つ方法は、秒数を決めにくく遅くなる
- `npm run build` の結果で、一覧画面が `○ Static`（ビルド時に1回だけDBを読んで固定）になっていた。開発サーバーでは毎回作り直すので気づけなかった。`export const dynamic = 'force-dynamic'` で `ƒ Dynamic` にした
- 結合テストは開発用とは別のデータベースを使う（毎回全件削除するため）。同じDBを共有するので、Vitest の `fileParallelism: false` でファイルを1つずつ動かす
- `src/generated/prisma` は Git に入っていないので、CI で `prisma generate` が必要だった
- `await` をつけた行でエラーが起きると、テストはその行で止まる。エラー（`redirect` の `NEXT_REDIRECT` など）が起きるはずの場面は、呼ぶ行に `await` をつけず `await expect(...).rejects.toThrow()` で確かめる
- ロールバックのテストは、PostgreSQL が受け付けないヌル文字（`\u0000`）を材料に入れて、RecipeVersion の作成だけを失敗させた。`tx` を `prisma` に変えると Recipe が残り、テストが失敗することも確かめた
- テストは「1つの場面につき1つ」。同じ場面の結果を確かめる `expect` が複数あってもよい

## 2026-12-19（MVP5 デザイン）

- 開発中だけ出るPerformanceのエラーが出て、本番用で動かしたらエラーは出なかった（→ [troubleshooting/2026-12-15-開発中だけ出るPerformanceのエラー.md](troubleshooting/2026-12-15-開発中だけ出るPerformanceのエラー.md)）
- 材料と分量を分ける処理は、画面から切り離して関数にした。画面を表示しなくても、文字を渡すだけでテストできる
- 全角の空白は、最後の空白の位置を探すときだけ半角に置換する。表示には元の文字を使うので、材料名の中の全角の空白は残る
- `getByRole` は文字ではなく要素を返す。`toBe` は値が同じか、`toBeInTheDocument()` は要素が画面にあるか、`toHaveTextContent()` は要素の中にその文字があるかを確かめる

## 2026-12-27（MVP6 デプロイ）

- 公開したときに知らない人が使えないように、Basic認証を `src/proxy.ts` に作った。proxy.ts はどの画面を開いても先に動き、会員証（IDとパスワード）を確かめる
- 環境変数が空だと、正解の会員証が `undefined:undefined` になり、ID とパスワードに undefined と打てば誰でも入れてしまう穴があった。環境変数のどちらかが空なら、必ず断る（401）ようにした
- `!user` をわざと消してテストを動かしたら、テスト4だけが失敗した。これで、テスト4が「`BASIC_AUTH_USER` が空なら断る」を見張れていると確かめられた
- Vercel の設定で、main 以外のブランチはデプロイしないようにした。デプロイのたびに `prisma migrate deploy` が動くので、そのままだとレビュー前の migration（DBの表の形を変える作業）が本番DBに当たってしまうため
- Vercel のビルドログに「ESLint 9 はサポートが終わった」という警告が出た。ビルドもデプロイも成功しているので、版を上げるかはあとで判断する
