# Panopark

友だちと予定を共有し、達成するたびにみんなの公園を育てるアプリ。既存サイトの配信版から復元した画面と、再実装した Node.js / SQLite サーバーを同じオリジンで動かします。元サービスのDBや認証情報は含みません。

## 起動

Node.js 24 で npm start を実行し http://127.0.0.1:8080/ を開きます。ランタイムの追加依存はありません。テストは npm ci、npm test、npm run test:ui の順に実行します。UI テストには jsdom を使います。Ckd の authored route は `ckd.toml` にあります。OpenExplore staging のプロセス配路が現在扱う Python 3.12.7 上では `server.py` が同じ API を提供し、永続状態は `/data/park.sqlite` に置きます。Node.js 24 版は `server.js` / `run-capsule.js` として残し、同じテストを通します。

1. 「公園をつくる」で表示名を設定します。別ブラウザで招待リンクを開くと、その参加者専用の島から始まります。
2. 最初のお題「深呼吸を1回する」を完了すると、かざぐるまと橋が解放されます。「習慣の記録」では、毎日・週・月・マイペースの目標、28日間の実績、単発の予定を確認できます。
週・月の目標は数量の合計で判定します。週3冊なら、月曜に3冊でも、月曜に1冊と水曜に2冊でも達成です。記録はその日の合計を保存します。

3. 「ごほうび公園」で方向をタップすると道の端まで進みます。出口でもう一度タップすると隣のマップへ移動します。＋で分かれ道に戻れます。
4. 「島の地図」から友だちの島へ行くときは、自分のスターを1つ使います。残高は参加分1と自分の達成数の合計から使用分を引いた値です。自分の島と公園へは無料で戻れます。公園の報酬は全員の達成数で決まり、移動費は影響しません。地図の下からアイテムを配置できます。
5. 「自分をリセット」で自分のタスク、個人記録、島を削除して退出します。共有アイテムは他のメンバーがいる限り残ります。最後の参加者が退出すると公園も削除されます。

## 運用上の前提

単一サーバーで DB_PATH（既定は park.sqlite）を永続化します。HOST と PORT は npm start 用です。HTTPS 配信時は PUBLIC_ORIGIN に公開元を末尾スラッシュなしで設定します。参加者はブラウザの HttpOnly Cookie で識別します。別端末へのログイン復元や Cookie 紛失時の復旧は未実装です。招待コードを持つ人は公園に参加できます。テスト用の非公開利用を想定しています。

## OpenExplore staging

現在の staging 配信は Cloudflare Worker `panopark-staging` と Durable Object `PanoparkRoom` で、公開 URL は https://panopark.stg-app.atousercontent.com/ です。Worker はリポジトリ内の `worker.js` と `wrangler.toml` から配備し、全公園の SQLite 相当の状態を単一の Durable Object に保存します。`PUBLIC_ORIGIN` は同じオリジンです。別の共有インスタンスには分かれません。

```
npx wrangler@4.129.0 deploy --config wrangler.toml
```

Cloudflare の認証情報はリポジトリに含めません。Ckd のローカル配備用には Python 版 `server.py` と `ckd.toml` がありますが、現行 staging の利用経路は Worker です。

## ライセンス

MIT License。全文は [LICENSE](LICENSE) を参照してください。

## 画面の更新

画面の編集元は `src/` の TSX と CSS です。`npm ci && npm run build` で `public/board.js` と `public/board.css` を再生成し、生成物もコミットします。復元版の React ランタイムを継続利用します。旧 Board と Atlas のチャンクは読み込まれません。

独立版はCookieで参加者を識別します。ChatGPT Sites版とデータは同期しません。サーバー変更時は `server.js`、`worker.js`、`server.py` の整合を確認し、`npm test`、`npm run test:ui`、`python -m unittest test_server` を実行してください。

[OpenExplore への導入指示](OPENEXPLORE.md)
