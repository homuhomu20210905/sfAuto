# sfAuto

Google Apps Script (clasp) + frontend/backend build の作業メモです。

## .clasp.json の作り方

このリポジトリでは `.clasp.json` は Git 管理しません（`.gitignore` 済み）。
そのため、各自のローカルで作成します。

### 前提

- Node.js と npm が使える
- clasp が使える（例: `npm i -g @google/clasp`）
- Google アカウントで clasp ログイン済み（`npm run login`）

### 1. scriptId を取得する

Apps Script エディタ URL の `/d/` と `/edit` の間が scriptId です。

例:

https://script.google.com/d/1AbCdEfGhIjKlMnOpQrStUvWxYz1234567890/edit

この場合の scriptId:

1AbCdEfGhIjKlMnOpQrStUvWxYz1234567890

### 2. .clasp.json を生成する

以下のどれかで生成できます。

- 引数で直接渡す
  - `npm run clasp:init -- <SCRIPT_ID>`
- URLをそのまま渡す
  - `npm run clasp:init -- https://script.google.com/d/<SCRIPT_ID>/edit`
- 対話入力で作る（引数なし）
  - `npm run clasp:init`

### 3. 確認

生成後、`.clasp.json` の `rootDir` は `dist` になります。
このプロジェクトは build 結果を `dist` に出力し、`npm run push` で GAS に反映します。

## よく使うコマンド

- `npm run build`
- `npm run push`
- `npm run deploy`
- `npm run all-cmd`
