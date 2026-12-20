# 独自ドメイン設定手順（tumugi-inc.jp）

## 完成形

| サイト | 新しいアドレス | 中身（GitHub リポジトリ） |
|---|---|---|
| コーポレートサイト | `https://tumugi-inc.jp/`（`www.` 付きでも表示） | office |
| MediKataru 製品ページ | `https://medikataru.tumugi-inc.jp/` | second |
| MediKataru for pet 製品ページ | `https://pet.tumugi-inc.jp/` | petLP |
| 各アプリ | Render のアドレスのまま（変更なし） | — |

作業する場所は2つだけです。

- **お名前.com**：DNS（「このアドレスはこのサーバーに繋ぐ」という電話帳のような設定）
- **GitHub**：「このリポジトリをこのアドレスで公開する」という設定

---

## 第1部　コーポレートサイト（tumugi-inc.jp）

### ステップ0　ドメイン登録の完了を確認【お名前.com】
- ドメイン一覧で `tumugi-inc.jp` が「利用中」などの有効な状態になっていることを確認する。
- 完了したら Claude に伝える → インターネット上で見えているかを確認してもらう。

### ステップ1　お名前.com の DNS を使う設定にする【お名前.com】
1. 「ドメインDNS設定」を開く（「サーバーDNS設定」ではない）。
2. `tumugi-inc.jp` を選び、「DNSレコード設定を利用する」を選ぶ。
3. ネームサーバーをお名前.com のもの（`01.dnsv.jp`〜`04.dnsv.jp`）に変える確認が出たら、そのまま変更する。

> ※お名前.com の画面名は、公式ヘルプで確認できていない部分がある。表示が違ったら画面の文言を Claude に伝える。

### ステップ2　ドメインの所有確認（乗っ取り防止）【GitHub＋お名前.com】
1. https://github.com/settings/pages を開く（**アカウント**の設定画面。リポジトリの設定画面ではない）。
2. 「Add a domain」→ `tumugi-inc.jp` を入力 →「Add domain」。
3. 表示された TXT レコードを、お名前.com のステップ1の画面で追加する。

   | ホスト名 | TYPE | VALUE |
   |---|---|---|
   | `_github-pages-challenge-bluelightsyndrome619-dot` | TXT | GitHub に表示された値をそのままコピー |

4. 数分〜最大24時間待って、GitHub の画面で「Verify」を押す。

これで `pet.` や `medikataru.` などのサブドメインもまとめて保護される（第2部で TXT の追加は不要）。

### ステップ3　GitHub にアドレスを登録【GitHub】
1. office リポジトリ → Settings → Pages を開く。
2. 「Custom domain」に `tumugi-inc.jp` を入力して「Save」。

### ステップ4　DNS レコードを追加【お名前.com】
ステップ1の画面で、次の5件を追加する。

| ホスト名 | TYPE | VALUE |
|---|---|---|
| （空欄） | A | `185.199.108.153` |
| （空欄） | A | `185.199.109.153` |
| （空欄） | A | `185.199.110.153` |
| （空欄） | A | `185.199.111.153` |
| `www` | CNAME | `bluelightsyndrome619-dot.github.io` |

- CNAME の値にリポジトリ名（`/office`）は**付けない**。
- 最初から入っている不要な A レコードがあれば削除する。

### ステップ5　反映を確認【Claude】
- Claude に「DNS を設定した」と伝える → DNS の反映と、サイトが表示されるかを確認してもらう。
- office の Settings → Pages に「DNS check successful」と表示されれば、GitHub 側でも確認が取れている。

### ステップ6　HTTPS を有効にする【GitHub】
- office の Settings → Pages →「Enforce HTTPS」にチェックを入れる。
- チェックできないときは証明書を発行している途中なので、時間をおいて再度試す。

### ステップ7　サイトの中身を本番に反映【Claude】
- 正規 URL・SNS 共有用 URL を `https://tumugi-inc.jp/` にする変更（作業用ブランチで準備済み）を main に反映する。反映する前に、Claude があなたの許可を取る。

---

## 第2部　製品ページ（サブドメイン）

第1部の**ステップ2（所有確認）が完了していること**が前提です。

### ステップ1　GitHub に各アドレスを登録【GitHub】
| リポジトリ | Settings → Pages →「Custom domain」に入力する値 |
|---|---|
| second | `medikataru.tumugi-inc.jp` |
| petLP | `pet.tumugi-inc.jp` |

### ステップ2　DNS レコードを追加【お名前.com】
| ホスト名 | TYPE | VALUE |
|---|---|---|
| `medikataru` | CNAME | `bluelightsyndrome619-dot.github.io` |
| `pet` | CNAME | `bluelightsyndrome619-dot.github.io` |

- 2件とも向け先は同じでよい。どのリポジトリを表示するかは、ステップ1の登録をもとに GitHub が振り分ける。

### ステップ3　反映の確認と HTTPS【Claude → GitHub】
- Claude に反映を確認してもらってから、second と petLP の両方で「Enforce HTTPS」にチェックを入れる。

### ステップ4　リンクを新しいアドレスに書き換え【Claude】
- コーポレートサイト内にある製品ページへのリンク（6か所）を、新しいアドレスに書き換える。main に反映する前に、Claude があなたの許可を取る。
- 製品ページからアプリへのリンクは、Render のアドレスのままなので変更不要。

---

## 注意点
- `bluelightsyndrome619-dot.github.io` という名前のリポジトリには、独自ドメインを設定しない（設定すると、他の製品ページのアドレスまで変わってしまう）。
- `tumugi-inc.co.jp`（末尾が .co.jp）は別の誰かが使っているドメイン。名刺やメールで案内するときは、`.jp` と取り違えられないように注意する。

## 参考（GitHub 公式ドキュメント）
- 独自ドメインの設定：https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site
- ドメインの所有確認：https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages
- HTTPS：https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https
- ユーザーサイトとプロジェクトサイトの関係：https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/about-custom-domains-and-github-pages
