# Panopark

友だちと予定を共有し、毎日の達成を季節の公園に集めるアプリ。既存サイトの配信版から復元した画面と、再実装した Node.js / SQLite サーバーを同じオリジンで動かします。元サービスのDBや認証情報は含みません。

## 起動

Node.js 24 で npm start を実行し http://127.0.0.1:8080/ を開きます。ランタイムの追加依存はありません。テストは npm ci、npm test、npm run test:ui の順に実行します。UI テストには jsdom を使います。Ckd の authored route は `ckd.toml` にあります。OpenExplore staging のプロセス配路が現在扱う Python 3.12.7 上では `server.py` が同じ API を提供し、永続状態は `/data/park.sqlite` に置きます。Node.js 24 版は `server.js` / `run-capsule.js` として残し、同じテストを通します。

1. 「公園をつくる」で表示名を設定します。別ブラウザで招待リンクを開くと、その参加者専用の島から始まります。
2. やることを追加してチェックするか、習慣の目標を達成すると、初回だけ橋を渡って公園へ移動します。
3. 月を切り替え、日付の印を押すと参加者ごとの最初の達成と獲得日時が見られます。達成の取消後も獲得済みの記念品は残ります。時刻は日本時間です。
4. 累計達成で得たアイテムはマップ下から獲得日時を確認できます。「アイテム」で配置を編集できます。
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

配信版由来の Board、React ランタイム、CSS、アイコン類は public 以下にあります。編集の中心は server.js、public/_next/static/chunks/Atlas.js、public/atlas.css です。元のTSXには戻していません。一般公開前に同梱ライブラリと素材のライセンス表示を確認してください。

[OpenExplore への導入指示](OPENEXPLORE.md)
