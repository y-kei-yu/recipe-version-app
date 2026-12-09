# 0005 user-eventを導入

- 日付：2026-11-29
- 状態：決定

## 状況

MVP4 のコンポーネントテストで、作成ボタンを押す操作を再現する必要があった。React Testing Library に最初から入っているfireEventと、公式が推奨する user-event の2つがあった

## 決定

user-event を導入する

## 理由・影響

- 公式の推奨をできる限り使うようにする
- user-event は、マウスを乗せる→押す→離すなど、人と同じ順番で操作を再現するので、本物の操作に近いテストになる（例：`disabled` のボタンは押せない）
- `package.json` の devDependencies に追加し、仕様書の技術スタックにも追記した
