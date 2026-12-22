# TUMUGI コーポレートサイト（仮）

株式会社TUMUGI（仮）のシングルページ・コーポレートサイトです。HTML / CSS / JavaScript のみで構成し、ビルド不要で動作します。

## 公開URL

- 本番: https://tumugi-inc.jp/ （GitHub Pages・独自ドメイン。DNS はお名前.com で管理）
- GitHub Pages 既定URL: https://bluelightsyndrome619-dot.github.io/office/
- 製品ページ: MediKataru https://medikataru.tumugi-inc.jp/ （second リポジトリ）／ MediKataru for pet https://pet.tumugi-inc.jp/ （petLP リポジトリ）

独自ドメインはリポジトリの Settings → Pages → Custom domain で設定する（保存するとルートに `CNAME` が自動コミットされる）。

## 構成

```
index.html        … ページ本体（全セクション）
css/style.css     … スタイル（デザイントークンは :root に集約）
js/main.js        … ヘッダー・メニュー・スクロール演出・糸のアニメーション・フォーム検証
assets/favicon.svg
```

## セクション

Hero / Mission・Vision・Value / Why We Exist / Services（MediKataru for pet・MediKataru）/ Strategy & Roadmap / Trust & Safety / Board Members / News / Company / Contact

## 仮置き情報（公開前に差し替え）

- 社名・設立日・所在地・電話番号・メールアドレス（`info@tumugi.example`）
- 役員の担当領域・経歴・写真
- お知らせの内容と日付
- 個人情報の取り扱い文面
- お問い合わせフォームは送信先未接続のデモ（`js/main.js` の submit 処理に送信 API を接続）

## ローカル確認

`index.html` をブラウザで開くだけで表示できます。
