# 0009 デプロイはVercelのGit連携に任せる

- 日付：2026-12-27
- 状態：決定

## 状況

- デプロイの方法には、VercelのGit連携と、GitHub ActionsからVercelへデプロイする方法がある
- Vercelは、`main` 以外のブランチをpushしたときも、お試しのデプロイ（プレビューデプロイ）をする
- そのときも `vercel-build` が動き、`prisma migrate deploy` が本番のDBに対して実行される

## 決定

- デプロイはVercelのGit連携に任せる
- 「Ignored Build Step」は「Only build production」を選び、`main` のときだけ組み立てる
- アプリを動かす場所（Function Region）はシンガポールにする

## 理由・影響

- 設定が少なく、トークン（VercelとGitHubをつなぐ合言葉）の管理が要らない
- CIが通ってからマージする運用なので、テストが落ちたものは本番に出ない
- 作業用のブランチをpushするたびにデプロイされると、レビューやマージの前に本番のDBのテーブルが変わってしまう。これを防ぐため、`main` にマージしたときだけデプロイする
- ブランチごとのお試しのURLでは確かめられなくなる。マージ前の確認は、手元の `make dev`・`make check` とCIで行うので困らない
- DBがシンガポールにあるので、アプリも同じ場所で動かすと、やり取りの待ち時間が短くなる
- デプロイ先をAWSへ移すときは、GitHub Actionsでデプロイする流れを作る
