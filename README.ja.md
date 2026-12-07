<div align="center">

🌐 **[한국어](./README.md)** | **[English](./README.en.md)** | **日本語** | **[简体中文](./README.zh.md)**

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/images/logo-dark.png" />
  <img src="assets/images/logo-light.png" alt="devlog" width="72" />
</picture>

# devlog

**投稿して終わりのブログはたくさんあります。devlog は書き始めた瞬間から読まれる瞬間まで面倒を見ます。**

書く → 自動保存 → 公開 → 読む → 反応する。開発者のための velog 風ブログプラットフォーム

[![License: Apache-2.0](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](LICENSE)
[![Release](https://img.shields.io/github/v/release/AIGJ-01-002-blog/devlog?color=10b981&label=release)](https://github.com/AIGJ-01-002-blog/devlog/releases/latest)
[![Backend CI](https://github.com/AIGJ-01-002-blog/devlog/actions/workflows/backend-ci.yml/badge.svg)](https://github.com/AIGJ-01-002-blog/devlog/actions/workflows/backend-ci.yml)
[![Frontend CI](https://github.com/AIGJ-01-002-blog/devlog/actions/workflows/frontend-ci.yml/badge.svg)](https://github.com/AIGJ-01-002-blog/devlog/actions/workflows/frontend-ci.yml)
[![Domain](https://img.shields.io/badge/domain-devlog.life-0ea5e9.svg)](https://devlog.life)
[![Stack](https://img.shields.io/badge/Java%2021%20·%20Spring%20Boot%204.1%20·%20React%2019-f97316.svg)](#技術スタック)

[自分で動かす](#自分で動かす) · [変更履歴](CHANGELOG.md)（韓国語） · [リリース](https://github.com/AIGJ-01-002-blog/devlog/releases) · [設計ドキュメント](https://github.com/AIGJ-01-002-blog/docs)（韓国語） · [機能仕様](specs/)（韓国語）

</div>

<p align="center">
  <img src="assets/images/home.webp" alt="devlog のホーム画面。最新・トレンドのタブと記事カード" width="860" />
</p>

名前は **development log（開発記録）** から取りました。[devlog.life](https://devlog.life) で運営しています。

> サービスの画面と設計ドキュメントは韓国語です。下のスクリーンショットも韓国語の画面です。

## 1枚まとめ

**AI エージェントが書いた開発日誌を人が確認してから公開する velog 風の開発ブログを、一人で企画・運営しています。** 問題 → 決定 → 結果の数字でまとめた画面は [devlog.life/portfolio](https://devlog.life/portfolio)（韓国語）で、印刷すると A4 1枚です。

```mermaid
flowchart LR
    U[ブラウザ · AI ツール · MCP] -->|HTTPS| CF[Cloudflare Tunnel]
    CF --> I[ingress-nginx]
    I --> A[blog-app<br/>Spring Boot 4.1 · React<br/>Pod 2つ、ローリングデプロイ]
    A --> P[(PostgreSQL 17<br/>pgvector)]
    A --> R[(Redis<br/>セッション · レート制限)]
    A --> M[(MinIO<br/>画像 · 動画)]
    GH[GitHub Actions] -->|イメージ · rollout.sh 自動ロールバック| A
```

手元で動かす（Docker、JDK 21、Node.js 22）:

```bash
docker compose -f app/compose.yaml up -d
cd app/backend && DEV_LOGIN_ENABLED=true SITE_BASE_URL=http://localhost:5173 ./mvnw spring-boot:run &
cd app/frontend && npm install
npm run dev   # http://localhost:5173
# 開発用ログインで登録 → 執筆 → 公開まで試せます
```

| 事例 | 結果の数字 | 根拠の記事（韓国語） |
| --- | --- | --- |
| 1. デプロイ中も止まらないサービス | 42秒の再起動中にリクエスト892件、失敗0件。壊れたバージョンは60秒後に自動ロールバック | [無停止デプロイ・自動ロールバック・トンネル](https://devlog.life/@kim755030/posts/17) · [無停止デプロイとロールバック](https://devlog.life/@kim755030/posts/50) |
| 2. 一覧画面の N+1 クエリをなくす | 記事20件の一覧で SQL 61回 → 1回、p95 16.75ms → 3.93ms（実測） | [DB 性能 — インデックス、実行計画、N+1](https://devlog.life/@kim755030/posts/60) · [測定テスト](https://github.com/AIGJ-01-002-blog/devlog/blob/main/app/backend/src/test/java/com/team/blog/post/PostListQueryCountTest.java) |
| 3. 黙って抜けていたデフォルト値を探す | セキュリティ点検1次で7項目、DB 接続待ち30秒 → 3秒 | [セキュリティ点検1次で直した7つ](https://devlog.life/@kim755030/posts/140) (PR #358) · [鍵はコマンドラインに置かない](https://devlog.life/@kim755030/posts/149) |
| 4. AI がブログに記事を書ける MCP サーバー | ツール24個のうち既定で17個だけ公開、会員ごとに1分60回・書き込み1時間30回まで、トークンは SHA-256 ハッシュのみ保存 | [MCP の活用と実装 — 自分のサービスを AI の道具として渡す](https://devlog.life/@kim755030/posts/44) |

要件・優先順位・設計の決定とレビューは運営者が担い、コードは AI エージェントが仕様（[specs/](specs/)）に沿って書き、テストと CI で確認します。

## 目次

- [1枚まとめ](#1枚まとめ)
- [なぜ devlog か](#なぜ-devlog-か)
- [クイックスタート](#クイックスタート)
- [主な機能](#主な機能)
- [アーキテクチャ](#アーキテクチャ)
- [リポジトリ構成](#リポジトリ構成)
- [自分で動かす](#自分で動かす)
- [技術スタック](#技術スタック)
- [リリース](#リリース)
- [コントリビュート](#コントリビュート)
- [ライセンス](#ライセンス)

## なぜ devlog か

| | よくあるブログサービス | devlog |
| --- | --- | --- |
| 書きかけの記事 | 保存ボタンを押したときだけ残る | **サーバー自動保存 + ブラウザのバックアップ**。通信が切れてもタブを閉じても残り、2 台の端末で編集すると差分を見比べて選べます |
| 公開範囲 | 公開 / 非公開 | 全体公開・**友だちのみ**・自分だけ。見る権限のない記事は「存在しない記事」と同じ 404 を返し、存在自体を隠します |
| 削除した記事 | すぐに消える | **ゴミ箱 30 日**。その間ならいつでも復元できます |
| タグ | 手入力 | **AI タグ提案**。Google Gemini の上限に達すると自前の AI サーバー（Ollama）に切り替わり、両方止まっても執筆はそのまま続けられます |
| ネタのメモ | 別のアプリに書いておく | **Telegram ボットに送ったメモが下書きになります**。新しい通知も Telegram で受け取れます |
| 読む体験 | 本文だけ | 目次・読了時間、シリーズと前後の記事、コードハイライト、添付ファイル、RSS、ダークモード |
| アクセシビリティ | 後回し | 本文へのスキップリンク、画面遷移後のタイトル読み上げ、ダイアログ内のフォーカス制御、WCAG AA のコントラスト |

## クイックスタート

### サービスとして使う

https://devlog.life でそのまま使えます。手元のマシンで動かすには下の手順に従います。

1. GitHub・Google・カカオ・NAVER・Facebook アカウントまたはメールで登録し、ブログアドレス（`/@your-id`）とニックネームを決めます。
2. **新規投稿** で Markdown で書きます。左側に書くと右側にすぐプレビューが出て、書いている間は自動で保存されます。
3. **公開** でタグと公開範囲を選ぶと、ホーム・タグ・検索・フォロワーのフィードに記事が載ります。

### 手元で 5 分で起動する

```bash
# ターミナル 1：依存サービスとバックエンド
docker compose -f app/compose.yaml up -d                 # PostgreSQL 16 · Redis 7
cd app/backend && DEV_LOGIN_ENABLED=true SITE_BASE_URL=http://localhost:5173 ./mvnw spring-boot:run

# ターミナル 2：フロントエンド（リポジトリのルートから）
cd app/frontend && npm install && npm run dev            # http://localhost:5173
```

`DEV_LOGIN_ENABLED=true` にすると、GitHub アプリのキーなしで開発用ログインを使い、登録から公開まで試せます。送信メール（認証・パスワード再設定）は実際には送られず、`/api/dev/mails` に溜まります。詳しくは [自分で動かす](#自分で動かす) を見てください。

### Telegram から書く

設定 → **Telegram 連携** を押すと、10 分間だけ使える 1 回限りのリンクが表示されます。そのリンクからボットを開始し、メモを送ると下書きになります。

```text
> 今日の Redis セッション障害の対応メモ。原因はコネクションプールの枯渇、503 で断るように変更
← （ボットが下書きの編集リンクを返信）
```

AI の利用に同意していれば AI がタイトルを付けて文章を整え、同意していなければメモのまま保存します（1 日 20 件、各 4,000 文字まで）。

## 主な機能

<table>
<tr>
<td width="50%"><img src="assets/images/editor.webp" alt="エディター" /><br/><b>執筆</b>：Markdown とリアルタイムプレビュー、自動保存、シリーズ、添付ファイル</td>
<td width="50%"><img src="assets/images/post-detail.webp" alt="記事ページ" /><br/><b>閲覧</b>：目次、読了時間、タグ、コードハイライト、公開範囲の切り替え</td>
</tr>
<tr>
<td width="50%"><img src="assets/images/blog.webp" alt="個人ブログ" /><br/><b>個人ブログ</b>：記事・シリーズ・紹介タブ、ブログ内検索、タグ別の記事数、RSS</td>
<td width="50%"><img src="assets/images/notifications.webp" alt="通知" /><br/><b>通知</b>：コメント・返信・いいね・フォローをまとめて、Telegram・Discord にも</td>
</tr>
<tr>
<td width="50%"><img src="assets/images/search.webp" alt="検索" /><br/><b>検索</b>：記事・人のタブ、関連度順、検索語のハイライト</td>
<td width="50%"><img src="assets/images/home-dark.webp" alt="ダークモード" /><br/><b>ダークモード</b>：システム・ライト・ダーク、読み込み時のちらつきなし</td>
</tr>
</table>

### 執筆

- **Markdown エディター**：左に書き、右でサーバーがサニタイズした結果をすぐ確認できます。表・取り消し線・チェックリスト・自動リンク・見出しアンカー（GFM）とコードハイライトに対応しています。
- **自動保存と競合の比較**：書いている間はサーバーに保存し、通信が切れるとブラウザ（IndexedDB）にバックアップして、再接続したら送ります。別の端末で先に編集されていれば、2 つの本文の差分を見せて選んでもらいます。
- **公開と公開範囲**：全体公開・友だちのみ・自分だけ。公開済みの記事を編集している間、読者には前回公開した版が表示されます。
- **画像・GIF・添付ファイル**：貼り付けかドラッグ＆ドロップでアップロードします。添付は pdf・zip・docx など 8 種類、1 ファイル 20 MB、1 記事 20 個まで。サーバーが拡張子と実際の中身の両方を検査します。
- **シリーズ**：記事をまとめて順番を並べ替えます。記事の上にシリーズボックスと前後の記事へのリンクが出ます。
- **AI タグ提案**：タイトルと本文の冒頭からタグを最大 5 個提案します。初回に外部サービスへの送信について同意を求め、1 日 20 回まで使えます。
- **記事管理とゴミ箱**：状態・公開範囲で絞り込み、削除した記事は 30 日以内なら復元できます。
- **変更履歴**：公開するたびに版が残り（最新 50 版）、以前の版を今の内容と比べたり、エディターに読み込んで戻したりできます。
- **公開前チェック**：公開画面で紹介文・タグ・代表画像・画像の代替テキスト・コードブロック・空のリンクを確認し、見落としを知らせます。公開は止めません。
- **記事のエクスポート**：設定から自分の記事すべてを、前付け（タイトル・日付・タグ・シリーズ）付きの Markdown zip でダウンロードできます。

### 閲覧と発見

- **ホーム**：最新タブとトレンドタブ。トレンドは直近 7 日間が対象で、いいね・コメント・閲覧を記事の経過時間で減衰させてスコアを付け、10 分ごとに更新し、1 人の記事は 3 件までです。AI 日記はホームとトレンドには出ず、書いた人のブログにだけ表示されます。
- **記事ページ**：目次、読了時間、シリーズ、前後の記事、著者紹介とソーシャルリンク、共有ボタン、リンクプレビュー（Open Graph）。
- **タグと検索**：タグ別の記事一覧、タイトル・タグ・本文のキーワードと意味を合わせて見るハイブリッド検索（関連度順・新しい順）、人の検索。
- **RSS**：ブログごとの `/@your-id/rss` とサイト全体の `/rss`。
- **検索エンジン**：公開記事を載せた `/sitemap.xml` と `/robots.txt` で、Google や NAVER が新しい記事を見つけます。本文が 1,000 字未満の記事（コードブロック・画像・リンク URL を除く）と AI 日記は公開したまま検索収集・サイトマップから外し、ほかの会員の記事は運営者が管理者ダッシュボードで［수집 허락］（収集を許可）を押してから検索エンジンに出ます。広告は `ADS_PROVIDER` スイッチでオンにし、既定はオフです。

### 反応とつながり

- **いいね・コメント・返信**：いいねは押した瞬間に反映し、返信にさらに返信でき、続く返信は Git のブランチのように線でつなぎます。返信が 5 件以下なら「もっと見る」なしで全部表示します。いいねした記事は別の一覧で見られます。
- **閲覧数**：同じ人が同じ記事を見た場合は 24 時間に 1 回だけ数えます。元の IP アドレスはどこにも保存しません。
- **フォローとフィード**：`/feed` にはフォローしている人の全体公開の記事だけが並びます。
- **友だち**：友だち申請と承認、友だちの最近の活動、友だちのみの記事。
- **通知**：同じ記事へのいいねは「○○さん他 N 人」とまとめ、種類ごとにオフにできます。Telegram・Discord でも受け取れます。90 日間保存します。

### アカウントと運営

- **登録・ログイン**：GitHub・Google・カカオ・NAVER・Facebook の OAuth2、またはメール（認証メール、パスワード再設定）。ブログアドレスとニックネームのルール、予約語。
- **プロフィールと設定**：写真のトリミング、ニックネームと自己紹介、ブログの紹介タブ、ソーシャルリンク、既定の公開範囲、フォロワー・フォロー中リストの公開設定、通知設定。画面は韓国語・English・日本語・中文から選べます。
- **通報・非表示・停止**：記事とコメントの通報（理由 6 種類）、管理者向けの通報処理画面、1 日から無期限までの利用停止。
- **退会と復旧**：30 日の猶予期間中にログインすればアカウントを復旧できます。その後は毎日 1 人ずつ、1 つのトランザクションで削除します。

### 作って残す

- **ショート動画スタジオ**：自分の AI が MCP で書いたショート動画の台本を、シーン（字幕・読み上げ文・コード・説明図）ごとに整えます。［動画を作る］を押すと、自分のパソコンのレンダーワーカーがキャラクターが演じる 9:16 の MP4 にしてアップロードします。作る前に量産型チェックで、ほかの台本との重複や記事の丸写しを防ぎ、最初の画面の色（ルック）はショートタブの 1 行に合わせて 3 本ずつ同じ系統にまとめ（2026-10-21 15:00 韓国時間以降に描き終えた動画から。公開済みの動画はそのまま）、トランジション・カメラ・BGM と台本の型・フックは直近 5 本と重ならないように選びます。1 つの記事を小さなテーマ複数本に分けることもできます。最初のシーンは 1 フレーム目から大きなタイトルとキャラクターを見せてそのままカバーになり、推奨の長さは 30〜45 秒です。［台本キュー］で、まだ動画にしていない台本を書いた順に確認できます。
- **投稿ガイド**：YouTube Shorts・Instagram Reels・TikTok ごとにタイトル・説明・固定コメントをコピーボタン付きで表示し、投稿手順を案内します。スタジオで YouTube アカウントをつなぎ［시험 올리기］（テスト投稿）を通ると自動投稿がオンになります。レンダリングを終えたショートは YouTube にすぐ非公開でのみ上がり、公開は YouTube Studio で手動で行います。Instagram の自動投稿は Meta 側のログイン方式が開いていないため使わず、Instagram・TikTok は手動で投稿します。手動で投稿した場合は動画の URL を記録すると、ブログの［ショート］タブと元記事の下に 9:16 カードで表示されます。YouTube・Instagram・TikTok のチャンネルもブログにつなげられます。記事ショートのタイトルとキャプション 1 行目の先頭には「[백엔드 면접]」（バックエンド面接）を付け、YouTube の説明 1 行目は元記事のリンクです。ショートごとに再生リストの分類（デプロイ・DB・セキュリティ・性能・AI 協業）を選ぶと入れる再生リスト名を、手順では毎日夜 8 時（韓国時間）の予約公開を案内します。
- **マイダッシュボード**：自分の記事の閲覧数・いいね・受け取ったコメントを 7・30・90 日で見て、前の期間と比べます。よく読まれた記事とショート動画の状況も 1 画面にまとめます。
- **売買日誌**：売買ボットが MCP で記録した株・暗号資産の現物・先物の約定を通貨ごとの日別損益で見て、実取引とペーパートレードを分けて表示します。約定ごとにボットが残した判断の記録（セットアップ・損切り・利確・決済理由・R 倍数）と、手法バージョン・セットアップ別の勝率・平均 R で振り返ります。その日のメモから要約の下書きとショート動画の台本を、選んだ約定から売買再現ショートを作ります。devlog は実際の注文を出しません。
- **ブログポイントとショップ**：出席（連続日数に応じて増える報酬）・連続出席バッジ・記事の公開でクレジットを貯め、アイアン〜チャレンジャーの 9 ティアのテーマ色・プロフィール枠・ブログ表紙を買ってブログを飾ります。
- **クレジットでペーパートレード**：登録時にもらう基本クレジットで、ビットコインなど 5 種類のコインを取引所風チャート（移動平均線・出来高・1 秒〜1 週足・平均取得単価線）を見ながら成行・指値で売買し、出した指値は取引履歴から取り消します。売却益はショップで使えるクレジットになります。
- **自動売買ペーパー画面**：`/trade` で［ペーパーボットをオン］を押すと、サーバーが移動平均のルールでウォン・Binance 現物・Binance 3 倍先物の口座のペーパー売買を回し、口座・保有・最近の約定と理由を表示します。コイン・足の間隔・損切り・利確・1回の金額は、同じ画面の［ペーパーボットの基準］で会員ごとに選びます。
- **AI 記録の根拠リンク**：AI が開発日誌や日記メモにコミット・PR・Issue の URL を添えると、記事末尾の `## 근거`（根拠）と日記の段落の下にリンクとして付きます。MCP で作成・編集・公開した記事と AI 日記には記事の下に「AI 보조 작성」（AI 補助作成）が付き、毎週日曜 22 時（韓国時間）にその週の日記をまとめた週間ふりかえりの下書きができます。週間ふりかえりは、人が導入・学んだことを 100 字以上書かないと公開できません。
- **自宅パソコンへの移行**：DB とファイルストレージを 1 つのフォルダーに取得し、Windows・Mac の Docker で同じブログを復元するバックアップ・復元スクリプト（`deploy/home/`）。

## アーキテクチャ

devlog は **モジュラーモノリス** です。1 つの Spring Boot アプリが React の画面（静的ファイル）と API を両方返し、機能はパッケージ単位のモジュールに分けています。モジュール同士はドメインイベント（例：いいねが付く → 通知）でゆるくつながります。設計の根拠は [docs/02-architecture.md](https://github.com/AIGJ-01-002-blog/docs/blob/main/design/02-architecture.md)（韓国語）にあります。

```mermaid
flowchart LR
    B[ブラウザ<br/>React SPA] -->|HTTPS| I[Ingress<br/>nginx]
    T[Telegram] -->|Bot API| A
    I -->|/ · /api · /rss| A[blog-app<br/>Spring Boot 4.1 · Java 21<br/>複数 Pod]
    I -->|/blog-images| M[(MinIO / S3<br/>画像・添付)]
    A --> P[(PostgreSQL<br/>Flyway V1~V64)]
    A --> R[(Redis<br/>セッション・レート制限・閲覧数・キャッシュ)]
    A --> M
    A -.任意.-> G[Google Gemini]
    A -.任意.-> O[Ollama<br/>自前の AI]
    A -.任意.-> S[SMTP<br/>Gmail]
```

### モジュール

| モジュール | 役割 | ストレージ |
| --- | --- | --- |
| **account** | 登録・ログイン（GitHub・Google・カカオ・NAVER・Facebook・メール）、ブログアドレス・ニックネーム、プロフィール・設定、紹介、ソーシャルリンク、退会・復旧 | PostgreSQL、Redis（セッション） |
| **post** | 執筆・自動保存・公開・編集、公開範囲、ゴミ箱、記事管理、Markdown プレビュー | PostgreSQL、Redis（自動保存・冪等キー） |
| **media** | 画像・GIF・添付ファイルのアップロードと検査、使われていないファイルの整理 | MinIO/S3（未設定ならローカルフォルダー） |
| **discovery · page** | ホーム・ブログ・記事ページ、前後の記事、RSS、リンクプレビュー用の head 情報を入れた画面シェル | PostgreSQL |
| **tag · search · trending** | タグ一覧、記事・人の検索、トレンド順位（10 分ごと） | PostgreSQL（pg_trgm・pgvector があれば使用）、埋め込み bge-m3 |
| **comment · like · view** | コメント・返信、いいね、閲覧数（Redis に集めて 1 分ごとに移す） | PostgreSQL、Redis |
| **follow · friend · notification** | フォローとフィード、友だち、アプリ内通知 | PostgreSQL |
| **series** | シリーズのまとめと並び順 | PostgreSQL |
| **revision · export** | 記事の変更履歴、自分の記事の Markdown エクスポート | PostgreSQL |
| **ai** | AI タグ提案（Gemini → Ollama）、メモを記事に整える | Redis（結果の保存・上限の状態） |
| **telegram** | アカウント連携、通知の送信、メモ → 下書き | PostgreSQL |
| **moderation** | 通報、非表示、利用停止、管理画面 | PostgreSQL |
| **admin** | 管理者ダッシュボード、記事・会員管理（各モジュールの集計を組み立て、SQLなし） | - |
| **shorts** | ショート動画の台本、量産型チェック、レンダー待ち行列、投稿記録 | PostgreSQL、MinIO/S3（動画） |
| **trade · dashboard** | 売買日誌、自分の記事・ショート動画の成果ダッシュボード | PostgreSQL |
| **mcp** | AI 連携（MCP）ツール：下書き・メモ・根拠リンク・ショート動画の台本 | PostgreSQL |
| **point · shop · paper** | ポイント台帳・出席・バッジ、クレジットショップ、クレジットでのペーパートレード、サーバーのペーパーボット | PostgreSQL |
| **shared** | Markdown のレンダリングと HTML サニタイズ、レート制限、定期ジョブのロック、エラー形式、メール | Redis |

### リクエストの流れ

**ログインと API 呼び出し**：ログイン状態は Redis に保存したサーバーセッション（クッキー）で持ちます。そのためアプリの Pod を複数動かしても、どの Pod でも同じユーザーを認識できます。書き込みリクエストには CSRF トークン（`XSRF-TOKEN` クッキー → `X-XSRF-TOKEN` ヘッダー）を付けます。

```mermaid
sequenceDiagram
    participant B as ブラウザ
    participant A as blog-app
    participant G as GitHub / Google
    participant R as Redis
    participant P as PostgreSQL
    B->>A: GET /oauth2/authorization/github
    A->>G: OAuth2 ログイン
    G-->>A: ユーザー情報
    A->>P: 会員を検索 · 初回なら登録完了画面へ
    A->>R: セッションを保存
    A-->>B: セッションクッキー + XSRF-TOKEN クッキー
    B->>A: POST /api/posts (X-XSRF-TOKEN)
    A->>R: セッション確認 · レート制限
    A->>P: 保存
    A-->>B: レスポンス（権限はサーバーが判定、他人のリソースは 404）
```

**公開**：本文の Markdown はサーバーで HTML に変換し、OWASP HTML Sanitizer で許可リスト外のタグ・属性を取り除きます。同じ公開リクエストが 2 回来ても冪等キーで 1 回だけ処理し、編集バージョンが違えば上書きせずに競合として知らせます。

```mermaid
sequenceDiagram
    participant B as ブラウザ
    participant A as blog-app
    participant R as Redis
    participant P as PostgreSQL
    B->>A: POST /api/posts/{id}/publish (Idempotency-Key, baseVersion)
    A->>R: 同じキーの結果があればそのまま返す
    A->>A: Markdown → HTML → サニタイズ
    A->>P: 編集バージョンを確認して公開版を保存 · タグを紐付け
    A-->>B: 記事の URL
    A--)P: イベント：フォロワーに新着記事を通知
```

**閲覧数**：記事が 1 秒以上画面に表示されると 1 回送ります。重複判定は Redis スクリプト 1 つで行うので、同時に 50 回送っても 1 回しか数えません。集めた閲覧は 1 分ごとに 1 つの Pod だけが PostgreSQL に移します（定期ジョブのロック）。

**AI タグ提案**：同じ内容は 30 日間、少し直した内容（3-gram 類似度 0.9 以上）は 7 日間、保存した結果で答え、1 日の回数を消費しません。Gemini の上限に達すると同じリクエストを Ollama で処理し、両方だめなら「今は提案できません」とだけ表示します。

### セキュリティとデータ保護

- **本文のサニタイズ**：サーバーが Markdown をレンダリングし、許可リストでサニタイズします。コメントは文字としてのみ表示します。パスごとのコンテンツセキュリティポリシー（CSP）を設定し、画面ではインラインスクリプトを使いません。
- **存在を隠す 404**：非公開・友だちのみ・ゴミ箱・非表示の記事は、見る権限がなければ存在しない記事と同じ 404 です。
- **レート制限**：執筆・自動保存・画像アップロード・いいね・検索・通報・AI 提案のように繰り返されうるリクエストごとに回数制限（429、`Retry-After`）を設けています。
- **個人情報の最小化**：閲覧数に元の IP を保存せず、検索語も記録しません。メール送信の失敗や不正なトークンは例外の種類だけを記録し、アドレスやトークンがログに残らないようにしています。`X-Forwarded-For` は信頼するプロキシの範囲から来たものだけを信じます。
- **画像バケット**：匿名ユーザーには画像（`images/`・`profiles/`）とショート動画（`shorts/`）のファイル取得（GetObject）だけを許し、バケットの一覧取得は止めています。そのため一覧から非公開記事の画像 URL を見つけることはできませんが、画像 URL を知っている人はそのファイルを取得できます。
- **ネットワークポリシー**：PostgreSQL と Redis にはアプリの Pod からだけ、MinIO にはアプリと Ingress からだけ接続できます。
- **シークレット**：接続情報はリポジトリに入れず、Kubernetes Secret と GitHub Secret でだけ渡します。`deploy/scripts/check-no-secrets.sh` が CI で漏れを検査します。

### デプロイ

GitHub Actions でテストし、イメージを作って GHCR に上げたあと、kustomize のオーバーレイで Kubernetes にデプロイします。`deploy/scripts/rollout.sh` は新しい Pod がすべて準備完了（`/actuator/health/readiness`）になるのを待ち、時間内にならなければ直前のバージョンに自動でロールバックします。新しい Pod の準備ができるまで古い Pod を止めない（`maxUnavailable: 0`）ので、デプロイ中もロールバック中もサービスは止まりません。

現在の本番の基準は `overlays/selfhosted` です。PostgreSQL 17・Redis 7.4・MinIO を同じクラスター内に永続ボリューム付きで動かし、テストクラスター（k3s）で登録 → 画像入りの記事の公開 → 未ログインでの閲覧まで確認しました。学校の共用インフラ（`overlays/nhn`）は学内ネットワークからしか届かないため移行を保留しています。現在はこの構成で [devlog.life](https://devlog.life) を運営し、外部からのリクエストは Cloudflare Tunnel 経由で入ります（[デプロイの記事](https://devlog.life/@kim755030/posts/17)、韓国語）。学校の実習サーバーが 11 月末に閉じるため、2026-11-02 に本番を Oracle Cloud 無料 VM（Ampere A1、arm64）へ移しました。外からのリクエストは引き続き Cloudflare Tunnel から入ります。サーバー移行ワークフロー（v2.24.0）が試しコピーでテーブルごとの行数とファイル数を比べ、すべて一致したときだけドメインを移しました。学校サーバーは 11 月末まで戻し先として残します。詳しくは [deploy/README.md](deploy/README.md)（韓国語）にあります。

## リポジトリ構成

コードはこのリポジトリで、設計ドキュメントはドキュメント用リポジトリ [AIGJ-01-002-blog/docs](https://github.com/AIGJ-01-002-blog/docs) で管理しています。

| パス | 説明 |
| --- | --- |
| [app/backend](app/backend) | バックエンド：Spring Boot 4.1、Java 21。機能モジュール、Flyway マイグレーション（V1~V64）、テスト |
| [app/frontend](app/frontend) | フロントエンド：React 19 SPA、TypeScript、Vite。画面、自動保存（IndexedDB）、ダークモード |
| [deploy](deploy) | デプロイ：Dockerfile、Kubernetes マニフェスト（base・selfhosted・nhn・local）、デプロイ・ロールバック・シークレット検査のスクリプト |
| [app/render-worker](app/render-worker) | ショート動画のレンダーワーカー：Python 3.10、ffmpeg、Remotion（Node）。自分のパソコンで待ち行列の台本を 9:16 の MP4 にしてアップロードします |
| [.github](.github) | CI/CD：バックエンドと画面のテスト、イメージのビルドとデプロイ、リリース、Discord・Telegram 通知 |
| [specs](specs) | 機能仕様：[GitHub Spec Kit](https://github.com/github/spec-kit) の流れに沿った機能ごとの spec・plan・tasks（001~109） |
| [docs](https://github.com/AIGJ-01-002-blog/docs) | 設計ドキュメント：共通要件、アーキテクチャ、統合 ERD、機能別設計、権限表 |
| [erd](erd) · [scripts](scripts) | 基準スキーマとその動作テスト、設計検証スクリプトとレポート |

## 自分で動かす

### 必要なもの

| ツール | バージョン | 用途 |
| --- | --- | --- |
| Java (Temurin) | 21 | バックエンド（Maven は `./mvnw` が取得します） |
| Node.js / npm | 22 | フロントエンド |
| PostgreSQL | 16 以上 | サービス DB（`blog` データベース） |
| Redis | 7 以上 | セッション、レート制限、閲覧数、キャッシュ |
| Docker | — | 上の 2 つを `app/compose.yaml` で起動する場合 |

テーブルはアプリの起動時に Flyway が作ります。

### ローカルのポート

| 対象 | ポート | 備考 |
| --- | --- | --- |
| フロントエンド (Vite) | 5173 | `/api` へのリクエストをバックエンド（8080）に転送します |
| バックエンド (Spring Boot) | 8080 | 本番では画面の静的ファイルも返します |
| PostgreSQL | 5432 | アカウント `blog` / `blog`（ローカル専用） |
| Redis | 6379 | |

### 環境変数

ローカルは既定値で動きます。本番の値は Kubernetes Secret でだけ渡し、全一覧と説明は [deploy/README.md](deploy/README.md) と `deploy/k8s/overlays/*/secret.env.example` にあります。

| 変数 | 説明 | 空のとき |
| --- | --- | --- |
| `DB_URL` / `DB_USERNAME` / `DB_PASSWORD` | PostgreSQL の接続 | ローカルの `blog` DB |
| `REDIS_HOST` / `REDIS_PORT` / `REDIS_PASSWORD` | Redis の接続 | `localhost:6379` |
| `SITE_BASE_URL` | メールのリンク・RSS・リンクプレビューに使うサイトのアドレス | `http://localhost:8080` |
| `GITHUB_CLIENT_ID` / `GITHUB_CLIENT_SECRET` | GitHub OAuth アプリ | 開発用の値（実際の GitHub ログインは不可） |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Google OAuth クライアント | Google ログインを非表示 |
| `KAKAO_CLIENT_ID` / `KAKAO_CLIENT_SECRET` / `KAKAO_SCOPES` | Kakao ログインアプリ(REST API キー・Client Secret・同意項目) | Kakao ログインを非表示 |
| `FACEBOOK_CLIENT_ID` / `FACEBOOK_CLIENT_SECRET` | Facebook ログインアプリ(アプリ ID・app secret) | Facebook ログインを非表示 |
| `NAVER_CLIENT_ID` / `NAVER_CLIENT_SECRET` | NAVER ログインアプリ(Client ID・Client Secret) | NAVER ログインを非表示 |
| `SMTP_HOST` / `SMTP_USERNAME` / `SMTP_PASSWORD` | 認証・再設定メールの送信 | 送らずに保管 |
| `S3_ENDPOINT` / `S3_BUCKET` / `S3_ACCESS_KEY` / `S3_SECRET_KEY` | 画像・添付の保存先（MinIO・S3） | ローカルフォルダーに保存 |
| `GEMINI_API_KEY` / `OLLAMA_BASE_URL` | AI タグ提案 | 両方空なら機能オフ |
| `TELEGRAM_BOT_TOKEN` | Telegram ボット | 機能オフ |
| `DEV_LOGIN_ENABLED` | 開発用ログイン | オフ（本番では必ずオフ） |

### 実行

```bash
# 依存サービス
docker compose -f app/compose.yaml up -d

# バックエンド（ターミナル 1）
cd app/backend
DEV_LOGIN_ENABLED=true SITE_BASE_URL=http://localhost:5173 ./mvnw spring-boot:run

# フロントエンド（ターミナル 2、リポジトリのルートから）
cd app/frontend
npm install
npm run dev        # http://localhost:5173
```

Kubernetes で試すなら、kind・k3s・Docker Desktop のどれでも `kubectl apply -k deploy/k8s/overlays/local` で同じ構成を起動できます。

## 技術スタック

### バックエンド

| 技術 | バージョン | 使う場所 | 理由・用途 |
| --- | --- | --- | --- |
| Java | 21 | アプリ全体 | LTS 版。レコードでリクエスト・レスポンスの形を短く書けます |
| Spring Boot | 4.1.1 | アプリ全体 | Web MVC、バリデーション、セキュリティ、メール、Actuator のヘルスチェック（Kubernetes の準備確認）を 1 つのバージョンにそろえます |
| Spring Security · OAuth2 Client | Boot 4.1 | account | GitHub・Google・カカオ・NAVER・Facebook ログイン、セッション、CSRF、パスごとの権限 |
| Spring Data JPA (Hibernate) | Boot 4.1 | ドメイン全体 | 会員・記事・コメントなどドメインデータの保存 |
| Spring Session Data Redis · Spring Data Redis | Boot 4.1 | セッション、レート制限、閲覧数、キャッシュ | 複数の Pod が同じセッションを共有し、同時リクエストも Redis スクリプト 1 つで判定します |
| Flyway | Boot 4.1 | DB | スキーマを V1~V64 のマイグレーションで管理し、起動時に適用します |
| commonmark-java (+ GFM 拡張) | 0.30.0 | 本文のレンダリング | Markdown → HTML。表・取り消し線・チェックリスト・自動リンク・見出しアンカー |
| OWASP Java HTML Sanitizer | 20260924.2 | 本文のサニタイズ | レンダリングした HTML を許可リストでサニタイズし XSS を防ぎます |
| AWS SDK for Java (S3) | 2.55.12 | media | MinIO・S3 に画像と添付をアップロードします |
| Google Gemini · Ollama | gemini-2.5-flash-lite · qwen2.5:3b | ai | タグ提案とメモの整形。上限に達すると Ollama に切り替えます（どちらも任意） |
| YouTube Data API | v3 | shorts | レンダリング済みショートを YouTube に非公開で自動投稿。SDK を使わず HTTP で直接呼びます（任意） |

### フロントエンド

| 技術 | バージョン | 使う場所と理由 |
| --- | --- | --- |
| React | 19.2 | 画面全体。ページは必要なときに分けて読み込み、初回の JS を小さくします |
| TypeScript | 5.9 | API レスポンスと画面の状態を型チェックします |
| Vite | 8.3 | 開発サーバー（バックエンドへのプロキシ）とビルド |
| highlight.js | 11.12 | コードブロックのハイライト。テーマに合わせて GitHub / GitHub Dark の色を使います |
| jsdiff | 9 | 2 台の端末で編集した本文の差分を見せる競合比較 |
| TradingView Lightweight Charts | 5.2 | ペーパートレードと自動売買の取引所風ローソク足チャート（移動平均線・出来高・平均取得単価線・約定の矢印）。軽くて Apache 2.0 なので選びました |
| IndexedDB | ブラウザ | オフライン自動保存のバックアップ |

### データとインフラ

| 技術 | 使う場所 | 役割 |
| --- | --- | --- |
| PostgreSQL 16 · 17 | ローカル · クラスター | サービス DB。検索に `pg_trgm` と `pgvector` があれば使います |
| Redis 7 · 7.4 | ローカル · クラスター | セッション、レート制限、閲覧数の集計、レンダリングキャッシュ、自動保存、定期ジョブのロック |
| MinIO | クラスター | 画像・添付の保存（S3 互換）。初回デプロイ時にバケットを作り、公開は取得のみにします |
| Python 3.10 · ffmpeg · Remotion | レンダーワーカー（自分のパソコン） | ショート動画の作成。画面は Remotion（React で動画を作るツール）で描き、音声は無料のニューラル音声（edge-tts）、使えなければ端末内のニューラル音声（Supertonic）、さらに端末の標準音声に切り替えます |
| Docker · GHCR | イメージ | 画面をビルドしてバックエンドに入れ、1 つのイメージにします。root 以外のユーザーで実行します |
| Kubernetes · kustomize | デプロイ | Deployment・HPA・PDB・NetworkPolicy、オーバーレイ 3 種（selfhosted・nhn・local） |
| nginx Ingress | 前段 | TLS とパスごとの振り分け（`/blog-images` は MinIO へ） |
| Caddy | 動画の直接ダウンロード（任意） | ショート動画（`/shorts/…mp4`）だけを MinIO から直接返し、Cloudflare を通さずサーバーから受け取れるようにします。証明書は Let's Encrypt で自動発行（v2.25.0） |
| GitHub Actions | CI/CD | テスト、マニフェスト検証（kubeconform）、シークレット検査、イメージのビルド、デプロイ（デプロイ後に公開アドレスを開いて確かめ、開かなければ直前のバージョンに戻す）、リリース、通知。外部アクションはコミット SHA で固定 |
| SonarQube · SonarCloud · CodeRabbit | 品質 | 静的解析（学校の SonarQube または SonarCloud、任意）、PR ごとの AI レビュー（韓国語） |

### テスト

| 技術 | 使う場所 | 役割 |
| --- | --- | --- |
| JUnit 5 · Spring Boot Test · Spring Security Test | バックエンド | 単体・結合テスト 946 件（v2.23.0 時点） |
| Testcontainers (PostgreSQL) | バックエンド | 本物の PostgreSQL でマイグレーション・クエリ・並行処理を検証します |
| JaCoCo | バックエンド | 行カバレッジ 40% の基準を CI で確認します |
| Vitest · Testing Library · jsdom | フロントエンド | 画面とロジックのテスト 445 件（v2.23.0 時点） |
| fake-indexeddb | フロントエンド | オフライン自動保存のテスト |

## リリース

[Semantic Versioning](https://semver.org/lang/ja/) に従います。機能が増えればマイナー、修正だけならパッチを上げ、API・スキーマの互換性が壊れる変更ではメジャーを上げます。[CHANGELOG.md](CHANGELOG.md) の先頭のバージョンが `main` に入ると、`release.yml` が git タグ（`vX.Y.Z`）と [GitHub Release](https://github.com/AIGJ-01-002-blog/devlog/releases) を作ります。リリースノートは韓国語です。

| バージョン | 日付 | 主な内容 | リリースノート |
| --- | --- | --- | --- |
| v2.29.1 | 2026-12-08 | Maven サーバーの一時的な拒否でデプロイ用イメージのビルドが止まる問題を修正（最大3回再試行） | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v2.29.1) |
| v2.29.0 | 2026-12-08 | ホーム・紹介（/about）を最初に開いたときに内容がずれる問題（CLS）を修正 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v2.29.0) |
| v2.28.0 | 2026-12-05 | ポートフォリオ画面に TRACE プロジェクトカードと11月の運用状況（Oracle Cloud、記事160本以上）を反映 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v2.28.0) |
| v2.27.2 | 2026-11-17 | 修正：ショート動画の直接ダウンロードサーバーの Caddy が実行ファイルのファイル権限（setcap）で起動しなかった問題 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v2.27.2) |
| v2.27.1 | 2026-11-17 | 修正：ショート動画の直接ダウンロードサーバーが本番で起動しなかった問題（hostPort → k3s ServiceLB、blog 名前空間のセキュリティ水準は維持） | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v2.27.1) |
| v2.27.0 | 2026-11-16 | AdSense 3回目の対応：運営者が記事を検索収集・サイトマップ・広告からだけ外せる機能（管理ダッシュボード）、10/12 に一度に公開した講義まとめ連載57本を除外（サイトマップの記事 126→69） | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v2.27.0) |
| v2.26.0 | 2026-11-16 | ショートの最後のナレーションが読点で途切れる問題を修正（ループ締めを廃止、既存台本はサーバーが末尾の途切れた句を外してレンダー） | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v2.26.0) |
| v2.25.0 | 2026-11-04 | ショーツスタジオの［動画を保存］を東京サーバーから直接受け取る経路（mediaホスト）を追加し、失敗時は従来のCloudflare経路へ自動切り替え。区間別「ダウンロード速度点検」ワークフロー | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v2.25.0) |
| v2.24.1 | 2026-11-02 | サーバー移行のファイル数比較がコピーのログと混ざり、常に不一致と出ていた問題を修正 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v2.24.1) |
| v2.24.0 | 2026-11-02 | 本番サーバーを学校の実習サーバーからOracle Cloud無料VMへ移すサーバー移行ワークフロー（試しコピー・本移行・切り戻し） | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v2.24.0) |
| v2.23.0 | 2026-10-29 | ショート自動投稿のYouTubeはレンダー完了後すぐ非公開でアップロードし、公開はYouTube Studioで自分で行う | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v2.23.0) |
| v2.22.0 | 2026-10-29 | ショート自動投稿：スタジオでYouTube・Instagramを連携しテスト投稿に通ると、レンダー済みショートを毎日1本20時(KST)に公開（初期はオフ） | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v2.22.0) |
| v2.21.0 | 2026-10-28 | ショート投稿ガイドのキャプションに「毎晩20時に1本」の登録・フォロー案内、Instagramはプロフィールリンクへ誘導 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v2.21.0) |
| v2.20.0 | 2026-10-28 | ショートの冒頭と長さ: AI台本は50秒まで(30〜45秒推奨)、最初の場面は質問ではなく障害の場面、最後の3秒はフォローの呼びかけ | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v2.20.0) |
| v2.19.0 | 2026-10-28 | 検索インデックス整理: 画面ごとに生じていたログイン・問い合わせリンクの`?redirect=`・`?from=`をhrefから外し、Search Consoleの未登録URLを削減 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v2.19.0) |
| v2.18.0 | 2026-10-26 | ショートの声を1.05倍速に、字幕・図が従う単語時刻を実際の最初の音に合わせる(見本で0.07〜0.13秒先行していた字幕を補正) | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v2.18.0) |
| v2.17.1 | 2026-10-22 | ポートフォリオ印刷の後続: 運用画面で空白の1枚目が出て3枚になる問題(本文以外を印刷時に非表示) | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v2.17.1) |
| v2.17.0 | 2026-10-22 | ポートフォリオを応募用 PDF と同じデザインに: 印刷で A4 2枚(1枚目は要約: 数字4つ・プロジェクト2つ・技術4つ、2枚目は事例6件)、デザイントークンと Pretendard・JetBrains Mono | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v2.17.0) |
| v2.16.0 | 2026-10-22 | ポートフォリオのフィードバック反映: 事例2を実測(SQL 61回 → 1回、p95 16.75ms → 3.93ms)と測定テストに、紹介文・技術行の整理、事例5の照合記録 99 → 192件・確認曲 42 → 91、事例6の発見経緯、YouTube リンク | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v2.16.0) |
| v2.15.0 | 2026-10-22 | ポートフォリオ事例6件: AI がブログに記事を書ける MCP サーバー事例(ツール24個のうち既定17個、1分60回・書き込み1時間30回)、「LLM 連携」技術行、紹介文を「LLM をサービスに組み込む過程を記録」に、A4 1枚を維持 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v2.15.0) |
| v2.14.0 | 2026-10-22 | ポートフォリオ1枚: `/portfolio` を A4 1枚で印刷(リンク横に URL、背景・アイコンなし)、GitHub・jpop.today のリンク行と schema.org Person 構造化データ、事例5を jpop.today のインデックス方針に、初回表示のずれ(CLS)を軽減、README の1枚要約(構成図・実行5行・事例リンク) | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v2.14.0) |
| v2.13.0 | 2026-10-22 | ポートフォリオブログと検索インデックスの整理: `/portfolio`(課題 → 判断 → 結果の数値を5件、A4 1枚)・`/contact`・紹介ページの AI 利用範囲、日記・未審査の外部会員記事・短い記事・タグは `noindex, follow`、サイトマップを3ファイルに分割、「AI 補助作成」表示と日曜の週次振り返り下書き、広告スイッチは既定でオフ、ショートスタジオの台本キュー | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v2.13.0) |
| v2.12.0 | 2026-10-21 | ショート「1日1本、7週間」運用: 記事ショートのタイトル先頭に「[백엔드 면접]」(バックエンド面接)、YouTube の説明1行目は元記事リンク、毎日夜8時の予約公開を案内、ショートごとに再生リストの分類(デプロイ・DB・セキュリティ・性能・AI協業)を選択 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v2.12.0) |
| v2.11.0 | 2026-10-21 | ショートタブの1行(3本)を同じ色系統に: 最初の画面の色を3本ずつまとめ、明るい系統と暗い系統を交互に切り替え(ミント → ナイト → サンセット → オーシャン → グレープ → モノ → ペーパー)、行がずれないよう1人の記事ショートは1本ずつ順に描画 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v2.11.0) |
| v2.10.0 | 2026-10-20 | ショート再生数の分析を反映: 最初のフレームをカバーに(大きなタイトル・ステージ配置)、推奨の長さ30〜45秒、開発ショート13チャンネルから取り入れた11項目(3秒カット・症状から・ループエンディング・固定コメントの質問など)、シリーズ名「에러로그 30초」 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v2.10.0) |
| v2.9.0 | 2026-10-20 | AdSense に承認された類似ブログにならい: 広告コードは記事画面だけに載せ、ホーム・ブログ・タグなどの一覧画面には所有確認メタだけ、サイトマップからブログのトップを外して記事本文だけに | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v2.9.0) |
| v2.8.0 | 2026-10-20 | AdSense 再審査準備: 本文 1,000 字未満の記事(コードブロック・画像・リンク先を除く)を検索インデックス・広告・サイトマップから除外し記事は公開のまま、ブログ・タグのインデックス基準も同じ記事数で、ホームのサーバー HTML にサイト紹介の段落 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v2.8.0) |
| v2.7.1 | 2026-10-19 | AdSense 承認準備の続き: ホームフィード(シリーズ・トピックのブランチを含む)とトレンドから AI 日記を除外し、日記は書き手のブログ一覧にそのまま表示 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v2.7.1) |
| v2.7.0 | 2026-10-19 | AdSense 承認準備: 記事のないブログ・空のシリーズ一覧・AI 日記だけのタグを検索インデックスと広告から除外、トレンドタブの正規 URL をホームに、スクリプトなしで受け取る公開画面にサイトフッター、紹介・問い合わせ画面にログインなしの連絡方法 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v2.7.0) |
| v2.6.1 | 2026-10-19 | 自宅PCバックアップがMinIOのアクセスキーをコマンド引数で渡し、同じサーバーの他アカウントから見えた問題を修正(環境変数のみで渡す) | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v2.6.1) |
| v2.6.0 | 2026-10-18 | ショートのチャンネルをブログにつなぐ: ソーシャル情報に YouTube・Instagram・TikTok のチャンネル欄とスタジオの「自分のチャンネルを開く」、アップロードしたショートをブログの「ショート」タブと元記事の下に9:16カードで表示(YouTube はその場で再生)、ショートごとにブログ表示を切り替え、キャラクターの動き・表情と説明図が台本の内容に合わせて変わる | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v2.6.0) |
| v2.5.0 | 2026-10-18 | ショート動画の多様化: 動画ごとに異なるルック・トランジション・カメラ・配置・BGM、長い場面のジャンプカットと1〜2語字幕、説明図3種(年表・定義カード・数値変化)、直近5本と演出・台本構成・フックが重ならない、レンダー後の静止画面検査、自宅PCバックアップがMinIOのダウンロード終了で止まらない | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v2.5.0) |
| v2.4.0 | 2026-10-17 | セキュリティの後続対応: JSON リクエスト本文のパス別上限、本番デプロイ後の公開 URL 確認と失敗時のロールバック、ダッシュボード読み取り権限と名前空間の外向き通信の制限、デバッグ用ワークフロー整理と外部アクションのコミット SHA 固定、MCP 管理者ツールは有効にしたトークンだけ、セッション 30 日の絶対期限とメール登録の IP 別制限 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v2.4.0) |
| v2.3.0 | 2026-10-16 | ボット判断の記録と振り返り: 約定ごとに戦略バージョン・バスケット・セットアップ・損切り利確・決済理由・R倍数を残し、売買日誌・要約記事・ショートに手法別成績、サーバー模擬ボットのBinance口座のUSDT両替と3倍先物、取引所風チャート(移動平均線・出来高・1秒〜1週足・平均単価線)、レンダーワーカーがサーバー再起動で止まる問題を修正 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v2.3.0) |
| v2.2.1 | 2026-10-16 | セキュリティ修正: 指値注文に非常に大きな数量を入れるとクレジットがほぼ拘束されずに買えた問題(注文金額・数量の上限) | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v2.2.1) |
| v2.2.0 | 2026-10-16 | クレジット模擬投資: Upbit 風の注文欄と指値注文・取消、チャート上に自分と Bot の約定、サーバー模擬 Bot が基本クレジットでウォン・Binance 口座を売買し会員ごとの基準(コイン・足の間隔・損切り・利確・金額)を選択、ウォン足を Korbit から取得、管理者ショップの種類別タブ、ショート動画末尾 3 秒のブログ広告、SonarQube 指摘 0 件 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v2.2.0) |
| v2.1.3 | 2026-10-16 | ポイント模擬投資で相場が表示されなかった問題を修正(学校サーバーから Upbit に接続できないため Korbit の相場に) | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v2.1.3) |
| v2.1.2 | 2026-10-16 | 完成したショート動画が AccessDenied で開けなかった問題を修正 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v2.1.2) |
| v2.1.1 | 2026-10-15 | ショートの子犬キャラクター「ドゥブ」と元記事の全件検索、売買日誌の実取引・模擬の切り替え、サーバーが動かす模擬ボット、ヘッダーを共通ツールとまとめメニューに分割、ショップのプロフィール枠を円形に・スマホのショップを短く、テスト環境の開発用ログインを無効化 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v2.1.1) |
| v2.1.0 | 2026-10-15 | devlog 2.0 完成：暗号資産の現物・先物の売買日誌（通貨別の合計）、選んだ約定から作る売買再現ショート、ブログポイント（出席・連続出席バッジ・記事公開クレジット）とティア制ショップでのブログ装飾、ポイントでの暗号資産模擬取引、自動売買の模擬画面 `/trade`、Remotion とニューラル音声のショート、本番でショート・売買日誌・ポイントを有効化 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v2.1.0) |
| v2.0.0 | 2026-10-14 | ショート動画スタジオ：記事をショート台本に仕上げ自分のPCのレンダーワーカーでMP4を作成、動画作成前の量産型チェック、YouTube・Instagram・TikTokへの手動アップロード案内、マイダッシュボード、MCPの根拠リンクとショート候補、自動売買ボットの売買日誌、自宅PCへ移すバックアップ・復元（ショートと売買日誌は既定でオフ） | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v2.0.0) |
| v1.70.0 | 2026-10-14 | ハイブリッド検索の復旧と登録・記事管理の仕上げ：意味検索の結果が再び混ざるよう検索インデックスを修正、初回ログイン時のAI連携ガイド、ニックネームのリアルタイム確認、記事管理は公開記事タブから、プロフィール写真切り抜きの円の境界、返信5件以下はすべて表示、Naverのメールとプロフィール写真の取り込み | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.70.0) |
| v1.69.0 | 2026-10-14 | 読みやすさの仕上げ：存在しないアドレスにアプリの404画面、韓国語の助詞が続く太字の修正、コードブロックのコピー・折り返し、スマホの折りたたみ目次、画像の拡大表示、最近読んだ記事、検索開始画面 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.69.0) |
| v1.68.0 | 2026-10-14 | 本番と分けたテスト環境（dev.devlog.life）へ develop をデプロイする仕組み（現在はオフ）、検索用埋め込みモデルを使うときだけ読み込んで学校サーバーのメモリを節約、学校サーバーのSSHキー固定 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.68.0) |
| v1.67.0 | 2026-10-13 | 初の目標単位リリース（デプロイの信頼性とリリース記録）：NAVERログイン、トップ画面とフッターのGitHubリンク、返信をGitブランチのように線でつなぐ表示、画面の動き、画像付きリリースノート | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.67.0) |
| v1.66.2 | 2026-10-12 | 何も書かずにエディタを出ると、空の下書きをゴミ箱を通さずすぐ削除 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.66.2) |
| v1.66.1 | 2026-10-12 | 記事のないタグのURLは404に(検索エンジンのソフト404を防止)、サイトマップにAI接続案内とリリースノートを追加 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.66.1) |
| v1.66.0 | 2026-10-12 | タグ画面を検索・並べ替えとタグごとの人気記事の横スクロール列に刷新 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.66.0) |
| v1.65.6 | 2026-10-12 | サムネイル未設定の記事・シリーズの表紙を devlog ロゴに | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.65.6) |
| v1.65.5 | 2026-10-12 | ホームの記事一覧のサムネイルを大きくし、表紙画像の文字が読めるように(PCは280px 16:9、モバイルは記事の上に画面幅で) | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.65.5) |
| v1.65.4 | 2026-10-12 | リリースノートの[以前のバージョンをもっと見る]ボタンの形と「DB」など英字の見出しフォントを修正 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.65.4) |
| v1.65.3 | 2026-10-12 | Sonarの新規コード指摘2件を直し品質ゲートを再び通過(画面・動作は変わらず) | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.65.3) |
| v1.65.2 | 2026-10-12 | SonarQubeの指摘を整理: 信頼性0件、全体384件→74件、動的SQLの数値をバインドに(画面・動作は変わらず) | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.65.2) |
| v1.65.1 | 2026-10-12 | 最初の画面で受け取るファイルを半分に(フォントをCSSの外へ、選んだ言語の辞書だけ)、静的ファイルがCloudflareのキャッシュに乗るように | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.65.1) |
| v1.65.0 | 2026-10-12 | AI日記はブログにはそのまま表示し、検索収集(noindex)・サイトマップ・広告の対象からのみ外す | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.65.0) |
| v1.64.2 | 2026-10-11 | 利用規約・プライバシーポリシー画面のタイトル・施行日・リンクも英語・日本語・中国語に(本文は韓国語原文である旨を案内)、spec一覧の抜けを補完 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.64.2) |
| v1.64.1 | 2026-10-11 | ChatGPT案内に、Plusでも下書きの作成・公開・削除まで動いたことを追記 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.64.1) |
| v1.64.0 | 2026-10-11 | 設定 › AI接続に ChatGPT・Claudeアプリ・Claude Code の接続手順とよくある質問を追加 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.64.0) |
| v1.63.0 | 2026-10-11 | AIが書いた記事にトークンやAPIキーなどの秘密値があると、AIによる公開とAI日記の自動公開を止めて下書きに残す | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.63.0) |
| v1.62.0 | 2026-10-11 | AdSense不承認への対応：プライバシーポリシー・利用規約をサーバーで描画しクローラーや審査が読めるように、記事が1件だけのタグ画面はインデックス対象外 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.62.0) |
| v1.61.2 | 2026-10-11 | 画面コードの .js コピーを整理(古いコードが配信される恐れをなくす) | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.61.2) |
| v1.61.1 | 2026-10-10 | 英語・日本語・中国語画面のスマホでの改行を整理(はみ出し・1文字だけの改行) | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.61.1) |
| v1.61.0 | 2026-10-10 | Facebook ログイン(`fb-` アドレス、Facebook のキーを入れるとボタンが表示) | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.61.0) |
| v1.60.0 | 2026-10-10 | 管理者が退会会員を30日待たずにすぐ整理できるように | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.60.0) |
| v1.59.3 | 2026-10-10 | カカオで登録するとプロフィール写真が設定されない問題を修正 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.59.3) |
| v1.59.2 | 2026-10-10 | スマホで文字がボックス内で不自然に折り返される問題を修正（語単位の改行、ブログのタブ、エディタの公開ボタン） | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.59.2) |
| v1.59.1 | 2026-10-10 | 🌐 言語メニューをフッターからヘッダー（テーマボタンの隣）へ移動 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.59.1) |
| v1.59.0 | 2026-10-10 | 画面の多言語対応 第2段階（執筆・設定・記事管理・お問い合わせ・AI連携画面も英語・日本語・中国語に） | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.59.0) |
| v1.58.0 | 2026-10-10 | 画面の多言語対応 第1段階（英語・日本語・中国語、フッターの 🌐 言語選択） | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.58.0) |
| v1.57.0 | 2026-10-10 | Kakao ログイン（`ka-` アドレス、Kakao のキーを設定するとボタンが表示） | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.57.0) |
| v1.56.0 | 2026-10-10 | フォロワー・フォロー中リストの公開/非公開設定（非公開なら「非公開アカウントです」、数はそのまま） | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.56.0) |
| v1.55.0 | 2026-10-10 | 友達リクエストの受信と承認を通知（Telegram・Discordにも、通知設定でオフ可能） | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.55.0) |
| v1.54.0 | 2026-10-10 | Discord Webhookでブログ通知を受け取る（設定 › 通知） | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.54.0) |
| v1.53.2 | 2026-10-10 | フォロー解除後に再フォローすると同じ通知がTelegramに2回届く問題を修正 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.53.2) |
| v1.53.1 | 2026-10-10 | ChatGPTコネクタのOAuth接続を補強（Basicで送るclient_id）、GoogleログインをGitHub Secretで有効化 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.53.1) |
| v1.53.0 | 2026-10-10 | サイト紹介画面（/about）とフッターのリンク、広告・Cookieの項目を加えたプライバシーポリシーへの再同意 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.53.0) |
| v1.52.0 | 2026-10-10 | Google AdSense：公開画面に広告コード、広告画面用の厳格なCSP、ads.txt、プライバシーポリシーに広告・Cookieの案内 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.52.0) |
| v1.51.3 | 2026-10-10 | AI日記を人が書いたように：時刻リストの代わりにトピック別の段落、日記調メモの案内 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.51.3) |
| v1.51.2 | 2026-10-09 | 運用ダッシュボード（Kubernetes Dashboard、読み取り専用ログイン）を導入（デプロイ構成） | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.51.2) |
| v1.51.1 | 2026-10-09 | `suggest_topics` が「デプロイした」「カラートークン」などの語で観点を誤判定する問題を修正 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.51.1) |
| v1.51.0 | 2026-10-09 | MCP `suggest_topics`: メモ・日記・提案・下書きからエンジニア向けの記事ネタを提案 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.51.0) |
| v1.50.2 | 2026-10-09 | ホームのブランチボタンを1つ選んでも他のボタンが残り、長い名前はボタン内で省略 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.50.2) |
| v1.50.1 | 2026-10-09 | GitHub・Googleログインが「redirect_uriが登録されていない」と止まる問題を修正 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.50.1) |
| v1.50.0 | 2026-10-09 | 管理者ダッシュボードの指標を訪問・会員と記事・反応にグループ化し、増減表示と日別推移バーを追加 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.50.0) |
| v1.49.1 | 2026-10-09 | スマートフォンでポートフォリオのプロジェクトカードが画面からはみ出す問題を修正 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.49.1) |
| v1.49.0 | 2026-10-09 | AI連携(MCP)でシリーズ作成・記事の追加・ポートフォリオのプロジェクト欄の記入 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.49.0) |
| v1.48.2 | 2026-10-09 | トピックブランチ名にほぼ全記事が使うタグではなく、そのブランチ固有のタグを使用。ブランチのツールチップに自動でまとめたことを明記 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.48.2) |
| v1.48.1 | 2026-10-09 | セレクトボックスの矢印をボックスの内側に配置 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.48.1) |
| v1.48.0 | 2026-10-09 | 新デザイン第3段階: ポートフォリオモード(グラフロゴ、ポートフォリオに表示するシリーズ=プロジェクト、チームの仕事と自分の役割) | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.48.0) |
| v1.47.0 | 2026-10-09 | 新デザイン第2段階: 記事画面のブランチボックスと似た記事、シリーズの続きから読む・新着通知、公開時のブランチ提案 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.47.0) |
| v1.46.0 | 2026-10-09 | 新デザイン第1段階: ホームのブランチグラフ(シリーズ・似たトピックの自動グループ)、ブランチ絞り込み、新フォントと配色、読書位置バー | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.46.0) |
| v1.45.0 | 2026-10-09 | AI投稿提案の通知、日記の時刻選択と自動公開、Mermaid図、トピック別の開発日誌下書き | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.45.0) |
| v1.44.0 | 2026-10-09 | 管理者ダッシュボードに流入元（検索・SNS・直接）とよく見られた画面 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.44.0) |
| v1.43.0 | 2026-10-09 | 一覧の無限スクロール：最後までスクロールすると次の記事を自動で読み込み、失敗時は［再試行］ | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.43.0) |
| v1.42.1 | 2026-10-09 | 管理者ダッシュボードの訪問者数に管理者・マネージャーの訪問も含める | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.42.1) |
| v1.42.0 | 2026-10-09 | UX/UI 再点検：フォーカス表示・スマホのタップ領域・エラー通知・確認ダイアログ、カード効果を控えめに | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.42.0) |
| v1.41.0 | 2026-10-09 | 記事カードにタグ・閲覧数・コメント数、記事画面の公開設定を文字ボタン風に | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.41.0) |
| v1.40.0 | 2026-10-09 | 管理者ダッシュボードに日別のアクティブ会員グラフ | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.40.0) |
| v1.39.0 | 2026-10-09 | 登録画面で ID(メール)の確認と認証コードによるメール認証 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.39.0) |
| v1.38.0 | 2026-10-09 | 管理者ダッシュボードにサイト訪問者数（ユニーク訪問者・訪問回数） | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.38.0) |
| v1.37.2 | 2026-10-09 | ヘッダー値が不正なリクエスト(改行付きトークンなど)を 500 ではなく 400 で案内 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.37.2) |
| v1.37.1 | 2026-10-08 | /mcp の案内に Claude アプリのコネクタ接続方法を追加 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.37.1) |
| v1.37.0 | 2026-10-08 | ヘッダーメニューの並べ替え、タブに分けたマイ設定、ブログと記事管理の新デザイン、ブラウザ向けRSS案内 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.37.0) |
| v1.36.0 | 2026-10-08 | 検索エンジン登録：サイトマップ、robots.txt、NAVER所有確認 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.36.0) |
| v1.35.0 | 2026-10-08 | 管理者ページ：統計ダッシュボード、記事・会員管理、マネージャー権限 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.35.0) |
| v1.34.0 | 2026-10-08 | AIの記事提案（話題が終わるとタイトルと範囲を提案）と深夜の日記のオン・オフ | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.34.0) |
| v1.33.1 | 2026-10-08 | 意味検索の有効状態を起動ログに、クラスター状態に埋め込みの進み具合を表示 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.33.1) |
| v1.33.0 | 2026-10-08 | 変更履歴、公開前チェック、記事の Markdown エクスポート | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.33.0) |
| v1.32.1 | 2026-10-08 | 学校サーバーのクラスター状態を読み取り専用で見る「クラスター状態」ワークフロー（デプロイ構成） | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.32.1) |
| v1.32.0 | 2026-10-08 | ハイブリッド検索：検索語がなくても意味の近い記事を探す | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.32.0) |
| v1.31.0 | 2026-10-08 | AI が公開済み記事の修正・画像アップロード・自分の記事全体の検索まで | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.31.0) |
| v1.30.0 | 2026-10-08 | ボタンのツールチップ、モバイルの下部タブ、エディターの書式ツールバー | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.30.0) |
| v1.29.0 | 2026-10-08 | お問い合わせ・通報の受付、AI のバグ報告（report_bug）、リリースノート画面 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.29.0) |
| v1.28.1 | 2026-10-08 | AI の公開・削除をオンにした後は再接続するよう案内 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.28.1) |
| v1.28.0 | 2026-10-08 | 設定でオンにすると AI が公開・削除まで可能に（既定はオフ） | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.28.0) |
| v1.27.7 | 2026-10-08 | 学校 MinIO のアドレスを 8000 番ポートに（nhn、デプロイ構成） | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.27.7) |
| v1.27.6 | 2026-10-08 | main へのマージで学校サーバーへ自動デプロイ（デプロイ構成） | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.27.6) |
| v1.27.5 | 2026-10-08 | デプロイ時に学校サーバーの SSH トンネルが開くまで待つ（トンネル切断の修正、デプロイ構成） | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.27.5) |
| v1.27.4 | 2026-10-08 | 学校サーバーのクラスターが学校の DNS で外部名を解決（ドメイン接続の復旧、デプロイ構成） | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.27.4) |
| v1.27.3 | 2026-10-08 | 学校サーバーでドメイン接続（cloudflared）が動くよう http2 で接続、失敗時の原因ログ（デプロイ構成） | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.27.3) |
| v1.27.2 | 2026-10-08 | ソースコードとドキュメントのリポジトリを分離（ドキュメントは AIGJ-01-002-blog/docs） | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.27.2) |
| v1.27.1 | 2026-10-08 | 学校の実習サーバーに Kubernetes（k3d）でデプロイ（デプロイ構成） | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.27.1) |
| v1.27.0 | 2026-10-08 | devlog MCP サーバー、ChatGPT・Codex 接続、自宅 PC の AI 優先 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.27.0) |
| v1.26.1 | 2026-10-08 | デプロイが Gemini キーと自宅 PC の Ollama 設定をアプリに渡す（デプロイ構成） | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.26.1) |
| v1.26.0 | 2026-10-08 | MCP 開発日誌中心のトップ画面と AI 接続ガイド | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.26.0) |
| v1.25.2 | 2026-10-08 | 記事一覧・詳細の取得を記事モジュールへ移して整理（動作の変更なし） | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.25.2) |
| v1.25.1 | 2026-10-08 | 本番 DB を pgvector 入りの PostgreSQL に変更（デプロイ構成） | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.25.1) |
| v1.25.0 | 2026-10-08 | 登録画面で AI 機能への同意を任意項目として受け付ける | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.25.0) |
| v1.24.0 | 2026-10-08 | モダンな開発ブログの見た目 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.24.0) |
| v1.23.2 | 2026-10-08 | 本番メールアカウントのアドレスを修正 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.23.2) |
| v1.23.1 | 2026-10-08 | SonarQube のセキュリティ・信頼性の指摘を整理 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.23.1) |
| v1.23.0 | 2026-10-08 | 記事のサムネイル選択 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.23.0) |
| v1.22.3 | 2026-10-08 | Oracle 無料 VM の本番サーバーと devlog.life 接続の準備（デプロイ構成） | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.22.3) |
| v1.22.2 | 2026-10-08 | DB バックアップ、無停止デプロイの文書化、メールのパスワードがないときは送信オフ（デプロイ構成） | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.22.2) |
| v1.22.1 | 2026-10-08 | 新しいロゴ | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.22.1) |
| v1.22.0 | 2026-10-08 | 記事の短い紹介文 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.22.0) |
| v1.21.0 | 2026-10-08 | 記事の下に著者のソーシャル情報 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.21.0) |
| v1.20.0 | 2026-10-08 | ブログのソーシャル情報（メール・GitHub・X・Facebook・ホームページ） | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.20.0) |
| v1.19.0 | 2026-10-08 | ブログの紹介タブ | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.19.0) |
| v1.18.1 | 2026-10-08 | メール送信失敗の記録から宛先アドレスを除外 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.18.1) |
| v1.18.0 | 2026-10-08 | 前後の記事 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.18.0) |
| v1.17.0 | 2026-10-08 | 記事の共有ボタン | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.17.0) |
| v1.16.1 ~ v1.16.11 | 2026-10-08 | 性能（初回の JS、キャッシュ・圧縮、画像の領域確保）、アクセシビリティ（スキップリンク、ダイアログのフォーカス、動きを減らす）、エラー処理・ログ保護 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.16.11) |
| v1.16.0 | 2026-10-08 | いいねした記事の一覧 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.16.0) |
| v1.15.0 | 2026-10-08 | RSS 購読（ブログ別・全体） | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.15.0) |
| v1.14.0 | 2026-10-08 | 目次と読了時間 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.14.0) |
| v1.13.0 | 2026-10-08 | シリーズ | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.13.0) |
| v1.12.0 | 2026-10-07 | Telegram 連携（通知の受信、メモを下書きに） | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.12.0) |
| v1.11.0 | 2026-10-07 | 添付ファイル | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.11.0) |
| v1.10.0 | 2026-10-07 | ダークモード | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.10.0) |

<details>
<summary>以前のバージョン（v0.1.0 ~ v1.9.0）</summary>

| バージョン | 日付 | 主な内容 | リリースノート |
| --- | --- | --- | --- |
| v1.9.0 | 2026-10-07 | 退会と復旧 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.9.0) |
| v1.8.0 | 2026-10-07 | 通報・非表示・停止 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.8.0) |
| v1.7.0 | 2026-10-07 | AI タグ提案 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.7.0) |
| v1.6.0 | 2026-10-07 | ホームのトレンドタブ | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.6.0) |
| v1.5.0 | 2026-10-07 | フォローとフォロー中フィード | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.5.0) |
| v1.4.0 | 2026-10-07 | アプリ内通知 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.4.0) |
| v1.3.0 | 2026-10-07 | 記事・人の検索 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.3.0) |
| v1.2.0 | 2026-10-07 | 閲覧数 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.2.0) |
| v1.1.0 | 2026-10-07 | いいね | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.1.0) |
| v1.0.0 | 2026-10-07 | 最初の正式版。クラスター内構成（selfhosted）で最初から最後まで動作を確認 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v1.0.0) |
| v0.12.0 | 2026-10-07 | 友だちのみ公開 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v0.12.0) |
| v0.11.0 | 2026-10-07 | コメントと返信 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v0.11.0) |
| v0.10.0 | 2026-10-07 | タグ | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v0.10.0) |
| v0.9.0 | 2026-10-07 | 画像と GIF、クラスター内デプロイ構成 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v0.9.0) |
| v0.8.0 | 2026-10-07 | 友だちと最近の活動 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v0.8.0) |
| v0.7.0 | 2026-10-07 | ゴミ箱 30 日 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v0.7.0) |
| v0.6.0 | 2026-10-07 | オフライン自動保存 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v0.6.0) |
| v0.5.0 | 2026-10-07 | プロフィールと設定 | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v0.5.0) |
| v0.4.0 · v0.4.1 | 2026-10-07 | メール・Google での登録とログイン | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v0.4.1) |
| v0.3.0 | 2026-10-07 | DB 構造の正規化（V3） | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v0.3.0) |
| v0.2.0 | 2026-10-07 | 画面（React）を接続。登録から執筆・公開・閲覧まで | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v0.2.0) |
| v0.1.0 | 2026-10-07 | バックエンドの最初のリリース | [見る](https://github.com/AIGJ-01-002-blog/devlog/releases/tag/v0.1.0) |

</details>

## コントリビュート

バグ報告、機能の提案、プルリクエストはどれも歓迎です。Issue とプルリクエストは韓国語でも英語でもかまいません。

- **バグ・提案**：[Issue](https://github.com/AIGJ-01-002-blog/devlog/issues) に書いてください。再現手順、期待した動作、実際の動作、スクリーンショットがあると早く直せます。
- **機能の追加**：[Spec Kit](https://github.com/github/spec-kit) の流れに従います。先に `specs/NNN-name/` に spec・plan・tasks を書き、その仕様どおりに実装します。原則は [.specify/memory/constitution.md](.specify/memory/constitution.md) にあります。
- **プルリクエスト**：変更は小さく分け、テストも一緒に出してください。バックエンドは `./mvnw verify`（行カバレッジ 40% 以上）、画面は `npm run typecheck && npm test && npm run build` が通る必要があります。変更内容は [CHANGELOG.md](CHANGELOG.md) の先頭に書きます。
- **シークレット**：接続情報やパスワードはコミットしないでください。`deploy/scripts/check-no-secrets.sh` が CI で止めます。
- **セキュリティの問題**：公開の Issue ではなく、まずリポジトリの管理者に知らせてください。

## ライセンス

[Apache License 2.0](LICENSE) で配布しています。
