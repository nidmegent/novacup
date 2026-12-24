# NovaCup Official Website

NovaCup公式サイトのGitHub Pages向け初期リニューアル版です。

## 公開方法
1. ZIPを展開し、中のファイルをGitHubリポジトリのルートに配置します。
2. GitHubの **Settings → Pages** を開きます。
3. **Deploy from a branch** を選択し、公開ブランチ（通常は `main`）と `/ (root)` を指定します。
4. 保存後、表示されたGitHub Pages URLで公開を確認します。

## ファイル構成
- `index.html` : トップページ（ABOUT / TOURNAMENT / RANK SYSTEM / HISTORY / CONTACT）
- `assets/style.css` : デザイン・レスポンシブ対応
- `assets/script.js` : モバイルナビゲーション

## 更新時の注意
- 現行Wixサイトで確認できた大会部門・紹介文・公式X・NovaCup Vol.1/Vol.2の実績を初期反映しています。
- 旧サイトに掲載されていた2026年9月の開催日程は過去日程のため、次回大会としては掲載していません。
- ランクポイントの具体的な配点は確認できなかったため、数値を創作せず「詳細確定後に掲載」としています。
- 管理画面・データベース連携は今回含めていません。今後、Google Sheets / Firebase等との連携を追加できる構成です。
- フォントはGoogle Fontsを使用しています。外部フォントを使わない場合はCSSのfont-familyを変更してください。

## ブランド
FUTURISTIC ESPORTS / Black × Purple × Cyan
