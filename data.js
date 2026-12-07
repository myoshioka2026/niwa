// ここを書き換えるとサイトの中身が変わります
// トップの題字と名前（name は筆文字で大きく出ます）
const SITE={title:'庭',en:'GARDEN',name:'吉岡真宏',pos:[48.6,31],
 // 座右の銘（習字の写真）。用意できたら assets/ に置いて、motto:'assets/motto.png' のように書く。null の間は表示しない
 motto:null,mottoAlt:''};
// 各ページ：en=英語（主）k=日本語（補助）d=説明 c=色 pos=トップの絵の上の札の位置（左から%、上から%）
const PAGES={
 garden:{en:'GARDEN',k:'庭',d:'自己紹介',c:'#3f4a3a',c2:'#e7e8dc'},
 root:{pos:[27,74],en:'TRACKS',k:'轍',d:'経歴の深掘り',c:'#7a5536',c2:'#efe1d2'},
 tools:{pos:[92.1,77],en:'TOOL',k:'道具箱',d:'つくったもの',c:'#b0742c',c2:'#f4e4cc'},
 verses:{pos:[45.5,80.8],en:'VERSES',k:'詠',d:'自作の短歌',c:'#2f5d73',c2:'#dce8ee'},
 readings:{pos:[27.4,42],en:'READINGS',k:'鑑',d:'好きな短歌の解説',c:'#8a3d5a',c2:'#f3dfe6'},
 journeys:{pos:[69.9,19.7],en:'JOURNEYS',k:'旅',d:'旅の写真と思索',c:'#3f6b4a',c2:'#e1ece2'},
 engawa:{pos:[90.9,47.8],en:'ENGAWA',k:'縁側',d:'人とのつながり',c:'#c06a26',c2:'#f6e2cf'}};
const ORDER=['garden','root','tools','verses','readings','journeys','engawa'];
// 各ページの中身。sections の中は rows（一覧）/ years（年ごと）/ empty（準備中の一文）のどれか
// rows の各行：en=左の英語ラベル ja=その日本語 t=見出し s=補足 link=リンク
// shot=画面の写真（null なら「準備中」の枠、横長の写真は wide:true）。more=TOOL ページで見せる中身（en/ja=左ラベル t=本文）
const WORKS=[
 {en:'2026',ja:'公開中',t:'カップル用記念日カウンター',s:'ふたりの記念日を数えるアプリ',link:'https://myoshioka2026.github.io/anniversary-counter/',
  shot:'assets/work-anniversary.jpg',shotAlt:'記念日カウンターの画面。付き合った日からの経過と、次のキリ（555日など）が並ぶ',
  more:[
   {en:'WHY',ja:'きっかけ',t:'パソコンを触り始めたばかりだったので、まずは手ごろなものを作りたいと思った。'},
   {en:'FOR',ja:'だれに',t:'大切な人と過ごしている人に。盛大に祝うほどではなくても、笑っちゃうくらい細かい記念日にも気づいて、大切な人といられる時間に感謝するきっかけになればと思った。'},
   {en:'POINT',ja:'こだわり',t:'記念日は何カ月、何年だけではなく、ぞろ目の日数や分数までカウントする。'}]},
 {en:'2026',ja:'制作中',t:'現代短歌推敲ツール',s:'短歌の推敲を手伝うツール',shot:'assets/work-tanka.jpg',wide:true,shotAlt:'短歌推敲ツールの画面。「このツールは、答えを出しません。考える材料と問いを渡します。」の言葉と、目指す短歌の型を決める最初の手順',
  more:[
   {en:'AIM',ja:'めざす形',t:'自分の目指す短歌の形を設定したうえで、どのような基準で批評を出すかを決め、本当に目指す短歌に向かえるよう最善の気づきを与えるツールを目指している。'},
   {en:'NOW',ja:'いま',t:'基本的な部分はできているので、身近な人から実験的に使ってもらっている。'}],
  story:'root'},
 {en:'2026',ja:'制作中',t:'接客業ファン管理システム',s:'接客業向けのファン管理',shot:null,
  more:[
   {en:'WHY',ja:'きっかけ',t:'新時代の接客では「自分に会うためにまた来店してくれるお客様」の獲得が目標。そのためにお客様のことを少しずつ知り、覚えようとしている。しかし普通のメモだと、どこにどのお客様のことをメモしたか覚えていられない。'},
   {en:'WHAT',ja:'できること',t:'あいまいな記憶でも自分のメモを検索できる。そのお客様との会話のログを続けて記録できる。AIがログを要約して、思い出す手助けもしてくれる。'},
   {en:'NOW',ja:'いま',t:'自分で使う分にはツールが完成したので、お店で使えるように機能を整えている。'}]}];
// 旅 JOURNEYS：1つの旅＝メイン写真(cover)＋写真5〜8枚(photos)＋短歌1首(tanka)。新しい順に自動で並ぶ。
// id はページの住所（journeys.html?trip=id）。写真は assets/trips/ に置いて、パスを書く。
const TRIPS=[
 {id:'estonia',place:'エストニア',when:'2024-02',cover:'assets/trips/estonia/01.jpg',photos:['assets/trips/estonia/01.jpg','assets/trips/estonia/02.jpg','assets/trips/estonia/03.jpg','assets/trips/estonia/04.jpg','assets/trips/estonia/06.jpg','assets/trips/estonia/07.jpg','assets/trips/estonia/08.jpg','assets/trips/estonia/09.jpg','assets/trips/estonia/10.jpg','assets/trips/estonia/11.jpg'],tanka:''},
 {id:'aomori',place:'青森',when:'2025-08',cover:'assets/trips/aomori/01.jpg',photos:['assets/trips/aomori/01.jpg','assets/trips/aomori/02.jpg','assets/trips/aomori/03.jpg','assets/trips/aomori/05.jpg','assets/trips/aomori/06.jpg','assets/trips/aomori/07.jpg'],tanka:''},
 {id:'kusatsu',place:'草津',when:'2025-09',cover:'assets/trips/kusatsu/01.jpg',photos:['assets/trips/kusatsu/01.jpg','assets/trips/kusatsu/02.jpg','assets/trips/kusatsu/03.jpg','assets/trips/kusatsu/04.jpg','assets/trips/kusatsu/05.jpg'],tanka:''},
 {id:'kyoto',place:'京都',when:'2025-09',cover:'assets/trips/kyoto/01.jpg',photos:['assets/trips/kyoto/01.jpg','assets/trips/kyoto/02.jpg','assets/trips/kyoto/03.jpg','assets/trips/kyoto/04.jpg','assets/trips/kyoto/05.jpg'],tanka:''},
 {id:'hokkaido',place:'北海道',when:'2026-02',cover:'assets/trips/hokkaido/01.jpg',photos:['assets/trips/hokkaido/01.jpg','assets/trips/hokkaido/02.jpg','assets/trips/hokkaido/03.jpg','assets/trips/hokkaido/04.jpg','assets/trips/hokkaido/05.jpg','assets/trips/hokkaido/06.jpg','assets/trips/hokkaido/07.jpg','assets/trips/hokkaido/08.jpg','assets/trips/hokkaido/09.jpg'],tanka:''},
 {id:'cambodia',place:'カンボジア',when:'2026-03',cover:'assets/trips/cambodia/01.jpg',photos:['assets/trips/cambodia/01.jpg','assets/trips/cambodia/02.jpg','assets/trips/cambodia/03.jpg','assets/trips/cambodia/04.jpg','assets/trips/cambodia/05.jpg','assets/trips/cambodia/06.jpg','assets/trips/cambodia/07.jpg','assets/trips/cambodia/08.jpg','assets/trips/cambodia/09.jpg','assets/trips/cambodia/10.jpg','assets/trips/cambodia/11.jpg','assets/trips/cambodia/12.jpg','assets/trips/cambodia/13.jpg'],tanka:''},
 {id:'kanazawa',place:'金沢',when:'2026-03',cover:'assets/trips/kanazawa/01.jpg',photos:['assets/trips/kanazawa/01.jpg','assets/trips/kanazawa/02.jpg','assets/trips/kanazawa/03.jpg','assets/trips/kanazawa/04.jpg','assets/trips/kanazawa/05.jpg','assets/trips/kanazawa/06.jpg','assets/trips/kanazawa/07.jpg','assets/trips/kanazawa/08.jpg','assets/trips/kanazawa/09.jpg'],tanka:''},
 {id:'okinawa',place:'沖縄',when:'2026-09',cover:'assets/trips/okinawa/01.jpg',photos:['assets/trips/okinawa/01.jpg','assets/trips/okinawa/02.jpg','assets/trips/okinawa/03.jpg','assets/trips/okinawa/04.jpg','assets/trips/okinawa/05.jpg','assets/trips/okinawa/06.jpg','assets/trips/okinawa/07.jpg','assets/trips/okinawa/08.jpg','assets/trips/okinawa/09.jpg','assets/trips/okinawa/10.jpg'],tanka:''},
 {id:'kanuma',place:'鹿沼',when:'2026-10',cover:'assets/trips/kanuma/01.jpg',photos:['assets/trips/kanuma/01.jpg','assets/trips/kanuma/02.jpg','assets/trips/kanuma/03.jpg','assets/trips/kanuma/04.jpg','assets/trips/kanuma/05.jpg','assets/trips/kanuma/06.jpg','assets/trips/kanuma/07.jpg','assets/trips/kanuma/08.jpg'],tanka:''}];
const CONTENT={
 garden:{lead:'東京大学で経済を学びながら、短歌を詠み、居酒屋で働き、パソコンでアプリをつくっています。',sections:[
  {en:'PROFILE',ja:'いま',rows:[
   {en:'STUDY',ja:'学び',t:'東京大学 経済学部 2年'},
   {en:'TANKA',ja:'ことば',t:'東京大学Q短歌会'},
   {en:'WORK',ja:'働く',t:'居酒屋 新時代 吉祥寺南口店'},
   {en:'MAKE',ja:'つくる',t:'パソコンでアプリを作っている'}]},
  {en:'HISTORY',ja:'経歴',more:'root',rows:[
   {en:'〜2024',ja:'高校',t:'金沢大学附属高校。個人事業主ラピスチェーンとして起業'},
   {en:'2025',ja:'大学',t:'東京大学経済学部に入学。合同会社心動の活動に参加'},
   {en:'2026',ja:'いま',t:'東京大学Q短歌会に入り、ウェブアプリをつくり始める'}]},
  {en:'WORKS',ja:'成果物',more:'tools',rows:WORKS.map(w=>({en:w.en,ja:w.ja,t:w.t,link:w.link}))}]},
 // stories の各項目：y=時期 t=見出し p=本文（段落ごと）note=note記事のURL（null の間は「準備中」と出る）
 root:{lead:'いまの自分につながる出来事を、時期ごとに。',sections:[
  {en:'HIGH SCHOOL',ja:'〜2024 高校',stories:[
   {y:'〜2024',t:'金沢大学附属高校',p:['自由な校風に憧れ、片道1時間半かかる附属高校を選んだ。','野球部とバスケ部の両方に全力で取り組み、最高の友達と思い出を得た。部活のほかにも、課外活動を活発に行った。'],note:null,noteLabel:'課外活動と実績'},
   {y:'〜2024',t:'ラピスチェーンを起業',p:['高校生の探究的な学習の時間での成果が、学校内の発表で終わってしまっている。そこにもったいなさを感じ、探究と社会をマッチングする事業で起業できるのではと考えた。','一番大変だったのは、自分を必要としてくれる高校生を見つけることだった。'],note:null,noteLabel:'高校生を見つけるまで'},
   {y:'〜2024',t:'エストニア研修',p:['起業家と若者が議論する「スタートアップサウナ」をつくろうという計画をもって、VIVITA VISTA for youth の研修でエストニアへ。','Skype など多くのユニコーン企業を生んだ起業家大国で、自分の事業のリアルな収益化の方法や起業家としてのメンタルを学び、フィンランドのアアルト大学でも現場の話を聞いた。'],note:null,noteLabel:'エストニアで見たもの'},
   {y:'〜2024',t:'書初め',p:['小学3年生から中学3年生まで、学校の書初め大会に備えて、冬休みのあいだ祖母に習字を習った。7年間の書初めはすべて金賞。','高校では石川県書初め展で特選をいただいた。']}]},
  {en:'UNIVERSITY',ja:'2025 大学',stories:[
   {y:'2025',t:'東京大学 経済学部へ',p:['高校生の探究と社会をつなぐなかで、適切なマッチングはより良い結果を生む可能性に満ちていると感じた。そんなとき、経済学に「マッチング理論」があると知った。','マッチング理論の実践的な研究をしている小島武仁先生のもとで学びたいと思い、東京大学経済学部を志望した。']},
   {y:'2025',t:'合同会社心動',p:['日本の伝統工芸品の事業者を支援する活動に参加。有楽町の阪急で行われたふくべ鍛冶のポップアップイベント、ECサイトの設計、伝統工芸品産業に関わる方への営業に携わった。']}]},
  {en:'NOW',ja:'2026 いま',stories:[
   {y:'2026',t:'短歌との出会い',p:['YouTubeチャンネル「雷獣」のベテランちこと青松輝さんが、動画で短歌の面白さを語っているのを見て興味を持った。','大学1年の4月、入学祝いの図書券のうち教科書を買った残りをすべて使って短歌の本を12冊買い、一気にはまった。']},
   {y:'2026',t:'推敲ツールをつくる',p:['自分でも詠むようになったが、自作に自信が持てず、誰にも見せずにただつくる日々が続いた。AIに批評してもらっても、音数ばかり気にされたり、一般論でほめられたり、自分では納得している部分を責められたりして満足できなかった。','それは、自分がうまくなりたい方向を自分でもわかっておらず、AIにも伝えられていないからだと思い、この状況を破るためのツールをつくり始めた。','自分用に使って自信が持てたところで東京大学Q短歌会に入り、歌会に参加している。']}]}]},
 tools:{lead:'これまでにつくったものと、いまつくっているもの。',sections:[{en:'WORKS',ja:'つくったもの',works:WORKS}]},
 verses:{sections:[{en:'VERSES',ja:'自作の短歌',poems:[
  // 1首ずつ：t=歌 when=詠んだ時期(YYYY-MM) note=背景のひとこと photo=写真 photoAlt=写真の説明 credit=写真の出どころ(あれば写真の下に小さく) photoHidden=いったん隠している写真(photo に戻せば再表示) hidden:true=歌ごといったん非表示。新しい順に自動で並ぶ
  {t:'線香花火　二周目がしたいなら自分の指を燃やせよ、泥棒',when:'2025-08',note:'寮の友達と花火をした夜。最後にみんなで一本ずつ線香花火をすることになったが、ひとりだけ早く終わらせて人の分を取ろうとした友達に、「泥棒」と言っている。',photo:'assets/verse-senkohanabi.jpg',photoAlt:'夜、地面のまわりにしゃがんで線香花火を持つ友達の手元'},
  {t:'原色の花冠じゃ済まなくてもう永遠の追放かもね',when:'2026-04',note:'仲直りの印に鮮やかな花を贈っても、これ以上やらかしたらもう縁が切れちゃうかもよ、と脅された恐怖の経験。',photo:'assets/verse-kakan.jpg',photoAlt:'チューリップやパンジーが色とりどりに咲く花壇'},
  {t:'足湯でかき氷飲み干しストローで風を吸い込む音りんりんと',when:'2025-09',note:'友達と草津温泉に行ったとき。足湯で足はとても熱かったけれど、風と風鈴の音が涼しくて、楽しい短歌をつくりたいと思った。',photo:'assets/verse-ashiyu-furin.jpg',photoHidden:'assets/verse-ashiyu.jpg',photoAlt:'草津温泉の足湯のあずまやに下がる赤と青の風鈴'},
  {t:'金星とシンクロナイズして踊る女の髪や背中のシルク',when:'2024-10',note:'受験勉強のころ、アイドルにはまった。滑らかな旋律で踊る姿をきれいだと思った。',photo:'assets/verse-kinsei.jpg',photoAlt:'白い雲に覆われた金星（マリナー10号の画像）',credit:'画像：NASA/JPL-Caltech（マリナー10号）'},
  {hidden:true,t:'真昼でもカフェでも悪夢を見ていても起こさずに待ってくれる優しさ',when:'2026-12',note:'友達とカフェで勉強していて、自分だけ疲れて寝てしまった。遅い時間になっても、起こさずに待っていてくれた。ありがとう。',photo:null,photoHidden:'assets/verse-mahiru.jpg',photoAlt:'カフェの机に突っ伏して眠る自分'}]}]},
 readings:{sections:[{en:'READINGS',ja:'好きな短歌の解説',empty:'好きな短歌と、その読み解きを書いていきます。'}]},
 journeys:{sections:[{en:'JOURNEYS',ja:'旅の一覧',trips:TRIPS}]},
 engawa:{sections:[{en:'TIES',ja:'つながり',rows:[
  {en:'TANKA',ja:'短歌',t:'東京大学Q短歌会',s:'短歌の仲間'},
  {en:'WORK',ja:'働く',t:'新時代 吉祥寺南口店',s:'バイト先'},
  {en:'CRAFT',ja:'支援',t:'合同会社心動',s:'伝統工芸品事業者の支援'},
  {en:'TRAINING',ja:'研修',t:'VIVITA VISTA for youth',s:'エストニア研修'},
  {en:'ORIGIN',ja:'原点',t:'金沢大学附属高校',s:'部活、起業、研修'}]}]}};
