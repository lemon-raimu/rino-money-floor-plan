# Windowsのパソコン（Eドライブ）で動かす手順

費用はかかりません（Node.js・Git・このアプリはすべて無料です）。

## 最初の1回だけ

1. **Node.js を入れる**
   https://nodejs.org/ja を開き、「LTS」と書かれたボタンからダウンロードしてインストールします。
   途中の質問はすべて「次へ」で大丈夫です。

2. **アプリをEドライブに置く**（どちらか好きな方法で）

   **A. ZIPでダウンロード（かんたん）**
   1. GitHubでこのリポジトリを開く
   2. 左上のブランチ名を `claude/new-session-umy3xi` に切り替える
   3. 緑の「Code」ボタン →「Download ZIP」
   4. ダウンロードしたZIPを右クリック →「すべて展開」→ 展開先を `E:\projects` にする

   **B. Gitを使う（あとで更新を取り込みやすい）**
   1. https://git-scm.com/download/win から Git for Windows を入れる
   2. スタートメニューで「cmd」と入力して開き、次を1行ずつ実行

   ```bat
   E:
   mkdir E:\projects
   cd E:\projects
   git clone -b claude/new-session-umy3xi https://github.com/lemon-raimu/rino-money-floor-plan.git
   ```

## 起動のしかた（毎回）

Eドライブのアプリのフォルダを開き、**`start-windows.bat` をダブルクリック**します。

- 初回だけ準備に数分かかります
- 少し待つとブラウザで `http://localhost:3000` が自動で開きます
- 終わるときは黒い画面を閉じます

## うまくいかないとき

| 表示 | 対処 |
|---|---|
| Node.js が見つかりません | 手順1をやり直し、パソコンを再起動 |
| 「WindowsによってPCが保護されました」 | 「詳細情報」→「実行」 |
| ブラウザが開かない | 自分でブラウザを開き `http://localhost:3000` を入力 |
| 3000番が使用中 | 他の開発中アプリを閉じてから、もう一度ダブルクリック |

## 最新の変更を取り込む

- ZIPの場合：もう一度ZIPをダウンロードして上書き
- Gitの場合：アプリのフォルダでcmdを開き `git pull`
