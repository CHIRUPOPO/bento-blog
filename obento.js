/* ==========================================================
   ★ お弁当の記録はこのファイルに追加します ★

   新しいお弁当を追加するときは、下のお手本をコピーして
   「obentoList = [」のすぐ下の行に貼り付けて、
   日付・写真のファイル名・コメントを書きかえてください。

   ─── お手本（この5行をコピー） ───────────────
  {
    date: "2026-06-15",
    photo: "images/2026-06-15.jpg",
    comment: "ここにひとことコメントを書きます",
  },
   ─────────────────────────────

   ※ コメントは空（""）のままでもOK。写真だけ表示されます。
   ========================================================== */

const obentoList = [

  {
    date: "2026-12-22",
    photo: "images/2026-12-22.webp",
    comment: "自宅学習日だけど、オムライス弁当つくったよ♡",
  },

  {
    date: "2026-12-21",
    photo: "images/2026-12-21.webp",
    comment: "自宅学習日　讃岐うどんが美味しすぎる♡",
  },

  {
    date: "2026-12-18",
    photo: "images/2026-12-18.webp",
    comment: "今日から自宅学習日　秋のきのこご飯いっぱい食べてね♡",
  },

  {
    date: "2026-12-17",
    photo: "images/2026-12-17.webp",
    comment: "うまく出来なくてバタバタしちゃった💦美味しく食べられますように",
  },

  {
    date: "2026-12-16",
    photo: "images/2026-12-16.webp",
    comment: "今日はグラタン＆ミニクロワッサンたまごサンドだよ〜",
  },

  {
    date: "2026-12-14",
    photo: "images/2026-12-14.webp",
    comment: "野菜いためは娘のリクエスト　好みがじいじといっしょ",
  },

  {
    date: "2026-12-11",
    photo: "images/2026-12-11.webp",
    comment: "サンドイッチ弁当　蓋無しラップでもたせたよ♡",
  },

  {
    date: "2026-12-10",
    photo: "images/2026-12-10.webp",
    comment: "肉豆腐弁当　美味しくたべてね〜♡",
  },

  {
    date: "2026-12-09",
    photo: "images/2026-12-09.webp",
    comment: "アジの蒲焼き弁当　お魚しっかり食べてね♡",
  },

  {
    date: "2026-12-08",
    photo: "images/2026-12-08.jpg",
    comment: "山本ゆりさんのザクザクチキンつくってみたよ♡",
  },

  {
    date: "2026-12-07",
    photo: "images/2026-12-07.webp",
    comment: "ふるさと納税の常陸牛をつかったビビンパ弁当で元気になあれ",
  },

  {
    date: "2026-12-04",
    photo: "images/2026-12-04.webp",
    comment: "柿が熟してきてとっても甘いけどそろそろ終わりかな",
  },

  {
    date: "2026-12-03",
    photo: "images/2026-12-03.webp",
    comment: "ふっくらやわらかぶりで美味しく出来た♡",
  },

  {
    date: "2026-12-01",
    photo: "images/2026-12-01.webp",
    comment: "煮込んでつくったドライカレーの匂いが制服について娘激怒💢めちゃくちゃ怒られた😭",
  },

  {
    date: "2026-11-30",
    photo: "images/2026-11-30.webp",
    comment: "いただいたさぬきうどんで、うどん弁当できたよ",
  },

  {
    date: "2026-11-27",
    photo: "images/2026-11-27.webp",
    comment: "焼き鮭としらすのハーフ＆ハーフ　今日も試験頑張って♡",
  },

  {
    date: "2026-11-26",
    photo: "images/2026-11-26.webp",
    comment: "ハンバーグ弁当　期末試験がんばれ〜♡",
  },

  {
    date: "2026-11-25",
    photo: "images/2026-11-25.webp",
    comment: "カジキのから揚げはお肉みたいな食感で食べやすいね♡",
  },

  {
    date: "2026-11-24",
    photo: "images/2026-11-24.webp",
    comment: "てりやきチキンにチーズをのせてみたよ♡",
  },

  {
    date: "2026-11-20",
    photo: "images/2026-11-20.webp",
    comment: "今日は自宅学習だけど、お仕事だからヤンニョムチキンつくったよ",
  },

  {
    date: "2026-11-19",
    photo: "images/2026-11-19.jpg",
    comment: "今日はミートソースドリア♡　ホワイトソースが美味しく出来たよ♡",
  },

  {
    date: "2026-11-18",
    photo: "images/2026-11-18.jpg",
    comment: "あじフライ弁当〜♡　タルタルソースつきだよ♡",
  },

  {
    date: "2026-11-17",
    photo: "images/2026-11-17.jpg",
    comment: "ふるさと納税の千葉県銚子市の鮭　脂ものって美味しい〜〜〜♡",
  },

  {
    date: "2026-11-16",
    photo: "images/2026-11-16.jpg",
    comment: "大好きなオムライス〜♡　グルメ卵でつくったよ♡",
  },

  {
    date: "2026-11-13",
    photo: "images/2026-11-13.webp",
    comment: "お魚弁当　味噌味で美味しく召し上がれ♡",
  },

  {
    date: "2026-11-12",
    photo: "images/2026-11-12.jpg",
    comment: "今日は、山本ゆりさんレシピの鶏肉　美味しくできたかな？",
  },

  {
    date: "2026-11-11",
    photo: "images/2026-11-11.webp",
    comment: "ビビンパ弁当　お野菜たっぷりだよ♡",
  },

  {
    date: "2026-11-10",
    photo: "images/2026-11-10.jpg",
    comment: "今日はぶり大根♡　お魚しっかり食べて元気な身体でありますように♡",
  },

  {
    date: "2026-11-09",
    photo: "images/2026-11-09.jpg",
    comment: "今日からまた1週間、頑張ってね♡",
  },

  {
    date: "2026-11-06",
    photo: "images/2026-11-06.jpg",
    comment: "ふるさと納税の、釜あげしらす丼　お醤油かけて食べてみてね♡",
  },

  {
    date: "2026-11-05",
    photo: "images/2026-11-05.jpg",
    comment: "今日は角煮つけ麺　たまには麺も食べたいよね♡",
  },

  {
    date: "2026-11-04",
    photo: "images/2026-11-04.jpg",
    comment: "ふるさと納税でいただいた常陸牛　おいしいといいな♡",
  },

  {
    date: "2026-11-02",
    photo: "images/2026-11-02.jpg",
    comment: "ふるさと納税の美味しい鮭がやっと届いたよ〜🐟️",
  },

  {
    date: "2026-10-30",
    photo: "images/2026-10-30.jpg",
    comment: "今日はミートソース　お口の周り赤くならないかな　笑",
  },

  {
    date: "2026-10-29",
    photo: "images/2026-10-29.jpg",
    comment: "鮭のホイル焼き　美味しく食べれますように♡",
  },

  {
    date: "2026-10-28",
    photo: "images/2026-10-28.jpg",
    comment: "今日はハロウィンパーティだね♡　楽しんできてね♡",
  },

  {
    date: "2026-10-27",
    photo: "images/2026-10-27.webp",
    comment: "山本ゆりさんレシピのブロッコリー塩そぼろ♡",
  },

  {
    date: "2026-10-26",
    photo: "images/2026-10-26.jpg",
    comment: "今日は久しぶりのおさかな弁当♡",
  },

  {
    date: "2026-10-23",
    photo: "images/2026-10-23.webp",
    comment: "身体疲れてるから、しっかり食べれますように♡",
  },

  {
    date: "2026-10-22",
    photo: "images/2026-10-22.jpg",
    comment: "パンにグラタンのせて食べてみてね♡",
  },

  {
    date: "2026-10-21",
    photo: "images/2026-10-21.webp",
    comment: "ミートオムレツにケチャップたっぷり♡",
  },

  {
    date: "2026-10-20",
    photo: "images/2026-10-20.jpg",
    comment: "あんかけ焼きそば　あたたかく食べれるといいな♡",
  },

  {
    date: "2026-10-19",
    photo: "images/2026-10-19.jpg",
    comment: "お誕生日おめでとう♡",
  },

  {
    date: "2026-10-16",
    photo: "images/2026-10-16.webp",
    comment: "お母さんの残った力を振り絞ってつくったお弁当　笑",
  },

  {
    date: "2026-10-15",
    photo: "images/2026-10-15.jpg",
    comment: "秋の味覚　きのこご飯　角煮と一緒に　身体元気になりますように♡",
  },

  {
    date: "2026-10-14",
    photo: "images/2026-10-14.jpg",
    comment: "牛丼弁当　卵のせてとろ〜りで食べてね♡",
  },

  {
    date: "2026-10-13",
    photo: "images/2026-10-13.jpg",
    comment: "今日はぶり大根🐟️体調悪かったけど食べれたかな？",
  },

  {
    date: "2026-10-09",
    photo: "images/2026-10-09.jpg",
    comment: "ごまドレッシングをつけたよ♡",
  },

  {
    date: "2026-10-08",
    photo: "images/2026-10-08.jpg",
    comment: "お弁当で元気になりますように♡",
  },

  {
    date: "2026-10-07",
    photo: "images/2026-10-07.jpg",
    comment: "お野菜いっぱい食べてね♡",
  },

  {
    date: "2026-10-06",
    // ファイル名の「ド」は特殊な文字コードのため ゙ で指定しています
    photo: "images/かわいいトルティーヤサンド弁当.png",
    comment: "おてふきつけ忘れちゃった💦ごめんね💦",
  },

  {
    date: "2026-10-05",
    photo: "images/かわいい娘弁当とフルーツの記録.png",
    comment: "お魚しっかり食べて身体元気になりますように♡今週も頑張ろう♡",
  },

  {
    date: "2026-10-02",
    photo: "images/今日の娘弁当とフルーツ添え.png",
    comment: "から揚げ弁当♡梅ひじきはちょっと苦手かな？",
  },

  {
    date: "2026-10-01",
    // ファイル名の「ベ」は特殊な文字コードのため ゙ で指定しています
    photo: "images/春色手描きラベルの彩り弁当.png",
    comment: "美味しく食べられますように〜♡",
  },

  {
    date: "2026-09-30",
    photo: "images/ChatGPT 画像 2026年9月30日 07_55_18.png",
    comment: "毎日雨が続いているけどお弁当で元気になりますように",
  },

  {
    date: "2026-09-29",
    photo: "images/ChatGPT 画像 2026年9月29日 08_36_05.png",
    comment: "おにぎらず食べやすいといいなぁ",
  },

  {
    date: "2026-09-28",
    photo: "images/ChatGPT 画像 2026年9月28日 19_20_53.png",
    comment: "大好きな鶏そぼろ♡だよ",
  },

  {
    date: "2026-09-25",
    photo: "images/ChatGPT Image 2026年9月25日 07_40_22.png",
    comment: "文化祭開けで身体疲れているかな？　しっかり食べてね♡",
  },

  {
    date: "2026-09-19",
    photo: "images/ChatGPT Image 2026年9月19日 19_05_57.png",
    comment: "御飯しっかり食べて文化祭準備頑張れ〜",
  },

  {
    date: "2026-09-18",
    photo: "images/ChatGPT Image 2026年9月18日 08_29_39.png",
    comment: "チーズチキンカツ元気に召し上がれ♡　文化祭準備、頑張ってね♡",
  },

  {
    date: "2026-09-17",
    photo: "images/ChatGPT Image 2026年9月17日 07_35_30.png",
    comment: "久しぶりのお魚弁当　健康でいてね♡",
  },

  {
    date: "2026-09-16",
    photo: "images/ChatGPT Image 2026年9月16日 09_07_55.png",
    comment: "ビビンパで野菜いっぱい食べてね〜♡　さつまいも付き",
  },

  {
    date: "2026-09-15",
    photo: "images/ChatGPT Image 2026年9月15日 08_07_01.png",
    comment: "今日はお好み焼き✨",
  },

  {
    date: "2026-09-14",
    photo: "images/ChatGPT Image 2026年9月14日 08_28_16.png",
    comment: "今日はタコライス　お野菜いっぱい食べられますように♡",
  },

  {
    date: "2026-09-11",
    photo: "images/ChatGPT Image 2026年9月11日 08_21_38.png",
    comment: "オムライスは娘の大好物♡　元気もりもりになりますように♡",
  },

  {
    date: "2026-09-10",
    photo: "images/ChatGPT Image 2026年9月10日 08_27_27.png",
    comment: "今日は鮭のり弁　はじめてのり弁してみた♡",
  },

  {
    date: "2026-09-09",
    photo: "images/ChatGPT Image 2026年9月9日 07_58_16.png",
    comment: "娘の大好きなヤンニョムチキン♡",
  },

  {
    date: "2026-09-08",
    photo: "images/ChatGPT Image 2026年9月8日 08_24_26.png",
    comment: "秋だねぇ〜きのこご飯とさんまだよ〜",
  },

  {
    date: "2026-09-07",
    photo: "images/ChatGPT Image 2026年9月7日 08_52_28.png",
    comment: "大好きなトウモロコシ祭　青森の獄きみをお取り寄せしたよ〜♡",
  },

  {
    date: "2026-09-04",
    photo: "images/ChatGPT Image 2026年9月4日 07_49_46.png",
    comment: "冷めちゃうと美味しくなくなっちゃうかな？美味しく食べられますように☆",
  },

  {
    date: "2026-09-03",
    photo: "images/ChatGPT Image 2026年9月3日 07_53_27.png",
    comment: "今日はお魚のお弁当♡　しっかり食べて健康でいてね♡",
  },

  {
    date: "2026-09-02",
    photo: "ChatGPT Image 2026年9月2日 08_25_10.png",
    comment: "紅茶で煮込んだチャーシュー美味しいといいな♡",
  },

  {
    date: "2026-09-01",
    photo: "images/ChatGPT Image 2026年9月1日 08_04_43.png",
    comment: "今日から2学期のお弁当スタート♡",
  },

  {
    date: "2026-07-10",
    photo: "images/2026-07-10.jpg",
    comment: "初パンケーキ弁当　どうかな♡",
  },

  {
    date: "2026-07-09",
    photo: "images/2026-07-09.jpg",
    comment: "娘の好きな銀鱈の煮付け　美味しく召し上がれ♡",
  },

  {
    date: "2026-07-08",
    photo: "images/2026-07-08.jpg",
    comment: "石垣島のパイナップル♡めっちゃ甘〜い♡",
  },

  {
    date: "2026-07-06",
    photo: "images/2026-07-06.jpg",
    comment: "今日は体育祭　食べやすくおにぎりにしたよ♡",
  },

  {
    date: "2026-07-03",
    photo: "",
    comment: "定期テスト4日目",
  },

  {
    date: "2026-07-02",
    photo: "",
    comment: "定期テスト3日目",
  },

  {
    date: "2026-07-01",
    photo: "images/2026-07-01.jpg",
    comment: "定期テスト2日目　今日も頑張れ〜💕 フルーツだけ準備したよ",
  },

  {
    date: "2026-06-30",
    photo: "images/2026-06-30.jpg",
    comment: "定期テスト1日目　頑張ってね",
  },

  {
    date: "2026-06-29",
    photo: "images/2026-06-29.jpg",
    comment: "娘からのリクエストでチキンカツにチェダーチーズをのせてみた♡　Fuuさんのスイカはみずみずしいです",
  },

  {
    date: "2026-06-26",
    photo: "images/2026-06-26.jpg",
    comment: "パスタが大盛りだと言われたけど、そのまま持たせてしまった💦ごめんね💦",
  },

  {
    date: "2026-06-25",
    photo: "images/2026-06-25.jpg",
    comment: "なるべくお魚メニューを増やしたいなぁ",
  },

  {
    date: "2026-06-24",
    photo: "images/2026-06-24.jpg",
    comment: "娘の大好きなヤンニョムチキン💕岩手県の花巻市のはちみつを加えてとっても美味しくできました✌",
  },

  {
    date: "2026-06-23",
    photo: "images/2026-06-23.jpg",
    comment: "ふるさと納税の千葉県銚子市の塩銀鮭は本当に美味しい💕茅乃舎のお出汁でつくるだし巻きたまごも娘のお気に入り💕",
  },

  {
    date: "2026-06-22",
    photo: "images/2026-06-22.jpg",
    comment: "",
  },

  {
    date: "2026-06-19",
    photo: "images/2026-06-19.jpg",
    comment: "",
  },

  {
    date: "2026-06-18",
    photo: "images/2026-06-18.jpg",
    comment: "",
  },

  {
    date: "2026-06-16",
    photo: "images/2026-06-16.jpg",
    comment: "",
  },

  {
    date: "2026-06-15",
    photo: "images/2026-06-15.jpg",
    comment: "",
  },

  {
    date: "2026-06-12",
    photo: "images/2026-06-12.jpg",
    comment: "",
  },

  {
    date: "2026-05-08",
    photo: "images/2026-05-08.jpg",
    comment: "",
  },

  {
    date: "2026-04-30",
    photo: "images/2026-04-30.jpg",
    comment: "",
  },

  {
    date: "2026-04-10",
    photo: "images/2026-04-10.jpg",
    comment: "",
  },

  {
    date: "2026-04-09",
    photo: "images/2026-04-09.jpg",
    comment: "",
  },

  {
    date: "2026-06-11",
    photo: "images/2026-06-11.jpg",
    comment: "おにぎり弁当　ネギ入りたまご焼き　肉きんぴら　フルーツ",
  },

  {
    date: "2026-06-10",
    photo: "images/2026-06-10.jpg",
    comment: "",
  },

  {
    date: "2026-06-09",
    photo: "images/2026-06-09.jpg",
    comment: "",
  },

  {
    date: "2026-06-08",
    photo: "images/2026-06-08.jpg",
    comment: "豚丼　たまご焼き　とうもろこし　フルーツ",
  },

  {
    date: "2026-06-05",
    photo: "images/2026-06-05.jpg",
    comment: "",
  },

  {
    date: "2026-06-04",
    photo: "images/2026-06-04.jpg",
    comment: "雑穀ごはん　ぶり大根　にんじんオムレツ　フルーツ",
  },

  {
    date: "2026-06-02",
    photo: "images/2026-06-02.jpg",
    comment: "",
  },

  {
    date: "2026-06-01",
    photo: "images/2026-06-01.jpg",
    comment: "",
  },

  {
    date: "2026-05-29",
    photo: "images/2026-05-29.jpg",
    comment: "",
  },

  {
    date: "2026-05-27",
    photo: "images/2026-05-27.jpg",
    comment: "",
  },

  {
    date: "2026-05-26",
    photo: "images/2026-05-26.jpg",
    comment: "",
  },

  {
    date: "2026-05-25",
    photo: "images/2026-05-25.jpg",
    comment: "",
  },

  {
    date: "2026-05-22",
    photo: "images/2026-05-22.jpg",
    comment: "",
  },

  {
    date: "2026-05-21",
    photo: "images/2026-05-21.jpg",
    comment: "",
  },

  {
    date: "2026-05-20",
    photo: "images/2026-05-20.jpg",
    comment: "",
  },

  {
    date: "2026-05-19",
    photo: "images/2026-05-19.jpg",
    comment: "",
  },

  {
    date: "2026-05-18",
    photo: "images/2026-05-18.jpg",
    comment: "",
  },

  {
    date: "2026-05-15",
    photo: "images/2026-05-15.jpg",
    comment: "",
  },

  {
    date: "2026-05-14",
    photo: "images/2026-05-14.jpg",
    comment: "",
  },

  {
    date: "2026-05-13",
    photo: "images/2026-05-13.jpg",
    comment: "",
  },

  {
    date: "2026-05-12",
    photo: "images/2026-05-12.jpg",
    comment: "",
  },

  {
    date: "2026-05-11",
    photo: "images/2026-05-11.jpg",
    comment: "",
  },

  {
    date: "2026-05-07",
    photo: "images/2026-05-07.jpg",
    comment: "",
  },

  {
    date: "2026-04-28",
    photo: "images/2026-04-28.jpg",
    comment: "",
  },

  {
    date: "2026-04-27",
    photo: "images/2026-04-27.jpg",
    comment: "",
  },

  {
    date: "2026-04-23",
    photo: "images/2026-04-23.jpg",
    comment: "",
  },

  {
    date: "2026-04-22",
    photo: "images/2026-04-22.jpg",
    comment: "",
  },

  {
    date: "2026-04-21",
    photo: "images/2026-04-21.jpg",
    comment: "",
  },

  {
    date: "2026-04-20",
    photo: "images/2026-04-20.jpg",
    comment: "",
  },

  {
    date: "2026-04-17",
    photo: "images/2026-04-17.jpg",
    comment: "",
  },

  {
    date: "2026-04-16",
    photo: "images/2026-04-16.jpg",
    comment: "",
  },

  {
    date: "2026-04-15",
    photo: "images/2026-04-15.jpg",
    comment: "",
  },

  {
    date: "2026-04-14",
    photo: "images/2026-04-14.jpg",
    comment: "",
  },

  {
    date: "2026-04-13",
    photo: "images/2026-04-13.jpg",
    comment: "",
  },

  {
    date: "2026-04-08",
    photo: "images/2026-04-08.jpg",
    comment: "お弁当初日　お赤飯でお祝い✨入学おめでとう✨",
  },

];

/* ==========================================================
   ★ お弁当がなかった日のメモはこちら ★

   休校・行事などでお弁当がなかった日は、下のお手本のように
   1行追加すると、カレンダーのその日に文字で表示されます。

   ─── お手本① 1日だけのとき（この1行をコピー） ─────────
  { date: "2026-06-03", note: "ここに理由を書きます" },
   ─────────────────────────────────

   ─── お手本② 夏休みなど何日も続くとき ─────────────
  { from: "2026-07-21", to: "2026-08-30", note: "夏休み" },
   ─────────────────────────────────
   「from（はじまりの日）」から「to（おわりの日）」までの毎日に
   同じ文字が表示されます。冬休み・春休みにも使えます。

   ※ 国の祝日（GWや海の日など）は自動で表示されるので
      ここに書かなくて大丈夫です。
   ========================================================== */

const oyasumiList = [

  { date: "2026-12-15", note: "午前授業" },

  { date: "2026-12-02", note: "テスト返却・午前授業" },

  { date: "2026-11-30", note: "振替休日" },

  { date: "2026-09-24", note: "振替休日" },

  { from: "2026-09-20", to: "2026-09-21", note: "文化祭" },

  { date: "2026-08-31", note: "始業式" },

  { from: "2026-07-21", to: "2026-08-30", note: "夏休み" },

  { date: "2026-07-18", note: "終業式" },

  { date: "2026-07-17", note: "自宅学習日" },

  { date: "2026-07-16", note: "自宅学習日" },

  { date: "2026-07-15", note: "自宅学習日" },

  { date: "2026-07-14", note: "自宅学習日" },

  { date: "2026-07-13", note: "自宅学習日" },

  { date: "2026-07-07", note: "休校日" },

  { date: "2026-06-17", note: "午前授業" },

  { date: "2026-06-03", note: "台風のため休校" },

  { date: "2026-05-28", note: "自宅学習日" },

  { date: "2026-04-24", note: "移動教室" },

];

/* ==========================================================
   ▼ ここから下はプログラムです。さわらなくて大丈夫です ▼
   上の「お手本②」で書いた期間（from 〜 to）を、
   1日ずつのメモに自動で変換しています。
   ========================================================== */
(function expandOyasumiRanges() {
  // "2026-7-21" のような書き方でも "2026-07-21" に揃える
  function tidy(dateText) {
    const p = String(dateText).trim().split("-");
    if (p.length !== 3) return null;
    const y = Number(p[0]), m = Number(p[1]), d = Number(p[2]);
    if (!y || !m || !d) return null;
    return y + "-" + String(m).padStart(2, "0") + "-" + String(d).padStart(2, "0");
  }

  const expanded = [];
  for (const o of oyasumiList) {
    if (!o || !o.note) continue;

    // 1日だけのメモは、そのまま
    if (!o.from || !o.to) { expanded.push(o); continue; }

    // 期間のメモは、はじまりの日からおわりの日まで1日ずつに増やす
    const start = tidy(o.from), end = tidy(o.to);
    if (!start || !end) continue;
    const cur = new Date(start + "T00:00:00");
    const last = new Date(end + "T00:00:00");
    let guard = 0; // 書き間違えても止まるように、最大2年ぶんまで
    while (cur <= last && guard++ < 800) {
      expanded.push({
        date: cur.getFullYear() + "-" +
          String(cur.getMonth() + 1).padStart(2, "0") + "-" +
          String(cur.getDate()).padStart(2, "0"),
        note: o.note,
      });
      cur.setDate(cur.getDate() + 1);
    }
  }

  oyasumiList.length = 0;
  Array.prototype.push.apply(oyasumiList, expanded);
})();
