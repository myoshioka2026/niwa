// ここを書き換えるとサイトの中身が変わります
// トップの題字と名前（name は筆文字で大きく出ます）
const SITE={title:'庭',en:'GARDEN',name:'吉岡真宏',pos:[49,22]};
// 各ページ：en=英語（主）k=日本語（補助）d=説明 c=色 pos=トップの絵の上の札の位置（左から%、上から%）
// uta / yomu / tabi の名前は仮。決まったら en・k・d を書き換える
const PAGES={
 garden:{en:'GARDEN',k:'庭',d:'自己紹介',c:'#3f4a3a',c2:'#e7e8dc'},
 root:{pos:[9.5,58],en:'ROOT',k:'根',d:'経歴の深掘り',c:'#7a5536',c2:'#efe1d2'},
 tools:{pos:[88,80],en:'TOOLS',k:'道具箱',d:'つくったもの',c:'#b0742c',c2:'#f4e4cc'},
 uta:{pos:[35,86],en:'TANKA',k:'歌',d:'自作の短歌（仮の名前）',c:'#2f5d73',c2:'#dce8ee'},
 yomu:{pos:[68,36],en:'READING',k:'読む',d:'好きな短歌の解説（仮の名前）',c:'#c25a7a',c2:'#f6dde5'},
 tabi:{pos:[52,46],en:'JOURNEY',k:'旅',d:'旅先の写真と考えたこと（仮の名前）',c:'#5f8a2e',c2:'#e5efd2'},
 engawa:{pos:[91,49],en:'ENGAWA',k:'縁側',d:'人とのつながり',c:'#c06a26',c2:'#f6e2cf'}};
const ORDER=['garden','root','tools','uta','yomu','tabi','engawa'];
// 各ページの中身。sections の中は rows（一覧）/ years（年ごと）/ empty（準備中の一文）のどれか
// rows の各行：en=左の英語ラベル ja=その日本語 t=見出し s=補足 link=リンク
const WORKS=[
 {en:'2026',ja:'公開中',t:'カップル用記念日カウンター',s:'ふたりの記念日を数えるアプリ',link:'https://myoshioka2026.github.io/anniversary-counter/'},
 {en:'2026',ja:'制作中',t:'現代短歌推敲ツール',s:'短歌の推敲を手伝うツール'},
 {en:'2026',ja:'制作中',t:'接客業ファン管理システム',s:'接客業向けのファン管理'}];
const CONTENT={
 garden:{lead:'東京大学で経済を学びながら、短歌を詠み、居酒屋で働き、パソコンでアプリをつくっています。',sections:[
  {en:'PROFILE',ja:'いま',rows:[
   {en:'STUDY',ja:'学び',t:'東京大学 経済学部 2年'},
   {en:'TANKA',ja:'ことば',t:'東京大学Q短歌会'},
   {en:'WORK',ja:'働く',t:'居酒屋 新時代 吉祥寺南口店'},
   {en:'MAKE',ja:'つくる',t:'パソコンでアプリを作っている'}]},
  {en:'HISTORY',ja:'経歴',more:'root',rows:[
   {en:'〜2024',ja:'高校',t:'金沢大学附属高校。起業、エストニア研修、書初め展 特選'},
   {en:'2025',ja:'大学',t:'東京大学経済学部に推薦で入学。伝統工芸品事業者の支援に参加'},
   {en:'2026',ja:'いま',t:'Q短歌会に入り、アプリづくりを始める'}]},
  {en:'WORKS',ja:'成果物',more:'tools',rows:WORKS.map(w=>({...w,s:''}))}]},
 root:{sections:[
  {en:'HISTORY',ja:'経歴',years:[
   {y:'2026',items:['東京大学Q短歌会に入る','カップル用記念日カウンターを作成','現代短歌推敲ツールを作成中','接客業ファン管理システムを作成中']},
   {y:'2025',items:['東京大学経済学部に推薦で入学','新時代 吉祥寺南口店でバイトを始める','合同会社心動の活動に参加。日本の伝統工芸品事業者を支援する取り組み']},
   {y:'〜2024',items:['金沢大学附属高校に入学','バスケットボール部、野球部に入部','個人事業主ラピスチェーンとして起業。高校生の探究活動を社会とマッチングする事業','VIVITA VISTA for youth のエストニア研修に参加','石川県書初め展 特選']}]},
  {en:'STORY',ja:'深掘り',empty:'それぞれの経験の背景や、そこで考えたことを、これから書き足していきます。'}]},
 tools:{sections:[{en:'WORKS',ja:'つくったもの',rows:WORKS}]},
 uta:{sections:[{en:'TANKA',ja:'自作の短歌',empty:'自作の短歌を、ここに並べていきます。'}]},
 yomu:{sections:[{en:'READING',ja:'好きな短歌',empty:'好きな短歌と、その読み解きを書いていきます。'}]},
 tabi:{sections:[{en:'JOURNEY',ja:'旅',empty:'旅先の写真と、そこで考えたことを残していきます。'}]},
 engawa:{sections:[{en:'TIES',ja:'つながり',rows:[
  {en:'TANKA',ja:'短歌',t:'東京大学Q短歌会',s:'短歌の仲間'},
  {en:'WORK',ja:'働く',t:'新時代 吉祥寺南口店',s:'バイト先'},
  {en:'CRAFT',ja:'支援',t:'合同会社心動',s:'伝統工芸品事業者の支援'},
  {en:'TRAINING',ja:'研修',t:'VIVITA VISTA for youth',s:'エストニア研修'},
  {en:'ORIGIN',ja:'原点',t:'金沢大学附属高校',s:'部活、起業、研修'}]}]}};
