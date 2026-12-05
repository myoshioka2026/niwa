# 庭

吉岡真宏の個人活動記録サイト。墨絵の庭がトップで、庭の札（ROOT・TOOL・VERSES・READINGS・JOURNEYS・ENGAWA）や題字の「庭 GARDEN」をタップするとそれぞれのページへ進みます。

- 公開ページ: https://myoshioka2026.github.io/niwa/
- 中身を変えるときは `data.js` だけを書き換えます。
- 更新後に古い表示が残るときは、各 HTML の `?v=数字` を一つ上げてください。

## トップの絵の季節と動き
- 背景は `assets/garden-{spring,summer,autumn,winter}.jpg`（スマホ用は `-sm`）。構図は四季とも同じで、札の位置は変わらない。
- 季節は日本時間の月で自動（春3〜5月・夏6〜8月・秋9〜11月・冬12〜2月）。`index.html?season=summer` のように付けると確認できる。
- 動きは `motion.js`。先頭の `FX` で演出ごとに止められる（koi 鯉 / ripple 波紋 / glint 水面の光 / mist 霞 / lantern 灯籠 / shadow 障子の人影 / season 季節の粒子 / explore 札にふれた所を明るく）。確認用に `?fx=-koi,-mist` でも止められる。
- 「動きを減らす」設定では動かさない。画面外やタブが隠れている間は止まる。
