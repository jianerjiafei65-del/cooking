/*
 * サンプルレシピ
 * 栄養素はレシピ全体（servings 人分）の合計。
 * 作り方の {材料名} は表示人数に合わせた分量に置き換わる（{材料名|1/2} はその半量）。和食20品は ingredients.js の材料データから計算した目安値です。
 */
window.SAMPLE_RECIPES = [
  {
    id: "sample_nikujaga", category: "main", emoji: "🥔", photo: "images/nikujaga-photo.jpg",
    name: "肉じゃが",
    servings: 2,
    ingredients: [
      { name: "じゃがいも", amount: 300, unit: "g" },
      { name: "牛こま切れ肉", amount: 150, unit: "g" },
      { name: "玉ねぎ", amount: 1, unit: "個" },
      { name: "にんじん", amount: 0.5, unit: "本" },
      { name: "しょうゆ", amount: 2, unit: "大さじ" },
      { name: "砂糖", amount: 1.5, unit: "大さじ" },
      { name: "みりん", amount: 2, unit: "大さじ" },
      { name: "だし汁", amount: 300, unit: "ml" }
    ],
    nutrition: { kcal: 820, protein: 34, fat: 30, carbs: 98, salt: 5.2 },
    steps: [
      "{じゃがいも}は皮をむいて4等分に切り、水に5分さらしてでんぷんを落とす（煮崩れしにくくなる）。",
      "{玉ねぎ}は1.5cm幅のくし切り、{にんじん}は小さめの乱切りにする。{牛こま切れ肉}は大きければ食べやすく切る。",
      "鍋を中火で熱し、牛肉を広げて炒める。色が半分ほど変わったら、水気をきったじゃがいも・にんじん・玉ねぎを加え、全体に脂が回るまで1〜2分炒める。",
      "{だし汁}を加えて強火にし、煮立ったらアクを取る。{砂糖}と{みりん}を加え、落としぶたをして中火で10分煮る（甘みを先に入れると味が染みやすい）。",
      "{しょうゆ}を加え、落としぶたをしたまま弱めの中火でさらに10分煮る。じゃがいもに竹串がすっと通ればOK。",
      "火を止めてそのまま10分ほどおくと、冷める間に味がしっかり染み込む。食べる直前に温め直す。"
    ]
  },
  {
    id: "sample_oyakodon", photo: "images/oyakodon.jpg", category: "staple", emoji: "🍚",
    name: "親子丼",
    servings: 2,
    ingredients: [
      { name: "鶏もも肉", amount: 200, unit: "g" },
      { name: "卵", amount: 3, unit: "個" },
      { name: "玉ねぎ", amount: 0.5, unit: "個" },
      { name: "ごはん", amount: 400, unit: "g" },
      { name: "めんつゆ（3倍濃縮）", amount: 3, unit: "大さじ" },
      { name: "水", amount: 100, unit: "ml" },
      { name: "三つ葉", amount: null, unit: "" }
    ],
    nutrition: { kcal: 1360, protein: 62, fat: 38, carbs: 178, salt: 4.4 },
    steps: [
      "{鶏もも肉}は余分な脂を取り、2cm角に切る。{玉ねぎ}は5mm幅の薄切り、{三つ葉}は3cm長さに切る。",
      "{卵}はボウルに割り入れ、白身を切るように2〜3回ざっくり混ぜる（混ぜすぎないと、ふんわり仕上がる）。",
      "小さめのフライパンに{水}と{めんつゆ（3倍濃縮）}を入れて中火で煮立て、鶏肉と玉ねぎを加える。",
      "ときどき返しながら5〜6分煮て、鶏肉に火が通り玉ねぎがしんなりしたら、溶き卵の2/3量を回し入れる。",
      "ふたをして弱火で30秒煮たら、残りの卵を回し入れ、すぐに火を止めてふたをしたまま30秒蒸らす。",
      "丼に{ごはん}を盛り、フライパンを傾けて汁ごとすべらせるようにのせる。三つ葉をのせる。"
    ]
  },
  {
    id: "sample_salad", photo: "images/salad.jpg", category: "side", emoji: "🥗",
    name: "アボカドとトマトのサラダ",
    servings: 2,
    ingredients: [
      { name: "アボカド", amount: 1, unit: "個" },
      { name: "ミニトマト", amount: 8, unit: "個" },
      { name: "オリーブオイル", amount: 1, unit: "大さじ" },
      { name: "レモン汁", amount: 2, unit: "小さじ" },
      { name: "塩", amount: 0.5, unit: "g" },
      { name: "黒こしょう", amount: null, unit: "" }
    ],
    nutrition: { kcal: 420, protein: 5, fat: 38, carbs: 18, salt: 0.6 },
    steps: [
      "{アボカド}は縦に包丁を入れてぐるりと一周し、ねじって2つに割る。種を取って皮をむき、2cm角に切る。",
      "{ミニトマト}はへたを取り、縦半分に切る。",
      "ボウルに{レモン汁}と{塩}を入れて混ぜ、塩が溶けたら{オリーブオイル}を少しずつ加えて混ぜ、ドレッシングを作る。",
      "アボカドをすぐにドレッシングに加えて絡める（レモン汁で変色を防ぐ）。ミニトマトを加え、崩さないようにさっくり和える。",
      "器に盛り、{黒こしょう}をふる。"
    ]
  },
  {
    id: "sample_misosoup", photo: "images/misosoup.jpg", category: "soup", emoji: "🍲",
    name: "豆腐とわかめの味噌汁",
    servings: 2,
    ingredients: [
      { name: "絹ごし豆腐", amount: 150, unit: "g" },
      { name: "乾燥わかめ", amount: 2, unit: "g" },
      { name: "長ねぎ", amount: 10, unit: "cm" },
      { name: "だし汁", amount: 400, unit: "ml" },
      { name: "味噌", amount: 2, unit: "大さじ" }
    ],
    nutrition: { kcal: 140, protein: 11, fat: 6, carbs: 10, salt: 3.0 },
    steps: [
      "{乾燥わかめ}はたっぷりの水に5分つけて戻し、水気をきる。",
      "{絹ごし豆腐}は1.5cm角のさいの目に切る。{長ねぎ}は小口切りにする。",
      "鍋に{だし汁}を入れて中火で温め、ふつふつしてきたら豆腐を入れて1〜2分温める。",
      "わかめを加えたら弱火にし、お玉に{味噌}をとって菜箸で溶きながら加える。",
      "長ねぎを加え、沸騰直前（鍋の縁がふつふつする程度）で火を止める。味噌を入れたあとに沸騰させると香りが飛ぶので注意。"
    ]
  },

  /* ---------- 和食20品 ---------- */
  {
    id: "washoku_w01", category: "main", name: "豚の生姜焼き", emoji: "🐖", photo: "images/shogayaki.jpg", servings: 2,
    ingredients: [
      { name: "豚ロース薄切り肉", amount: 200, unit: "g" },
      { name: "玉ねぎ", amount: 0.5, unit: "個" },
      { name: "しょうが", amount: 1, unit: "片" },
      { name: "しょうゆ", amount: 2, unit: "大さじ" },
      { name: "みりん", amount: 2, unit: "大さじ" },
      { name: "酒", amount: 1, unit: "大さじ" },
      { name: "サラダ油", amount: 2, unit: "小さじ" },
      { name: "キャベツ", amount: 2, unit: "枚" }
    ],
    nutrition: { kcal: 720, protein: 41.4, fat: 42.3, carbs: 34.1, salt: 5.4 },
    steps: [
      "{しょうが}はすりおろし、{しょうゆ}・{みりん}・{酒}と混ぜてたれを作る。",
      "{豚ロース薄切り肉}は筋を数か所切っておく（焼いたときに縮みにくい）。{玉ねぎ}は5mm幅の薄切り、{キャベツ}は千切りにして冷水にさらし、水気をきる。",
      "フライパンに{サラダ油}を入れて中火で熱し、豚肉を重ならないように広げて焼く。焼き色がついたら裏返し、両面をさっと焼く。",
      "玉ねぎを加えて1〜2分炒め、しんなりしたらたれを回し入れる。",
      "強めの中火で、たれを煮詰めながら全体に絡める。とろみと照りが出たら火を止める。",
      "器にキャベツと一緒に盛り付け、フライパンに残ったたれをかける。"
    ]
  },
  {
    id: "washoku_w02", category: "main", name: "鶏の照り焼き", emoji: "🍗", photo: "images/teriyaki.jpg", servings: 2,
    ingredients: [
      { name: "鶏もも肉", amount: 1, unit: "枚" },
      { name: "しょうゆ", amount: 2, unit: "大さじ" },
      { name: "みりん", amount: 2, unit: "大さじ" },
      { name: "砂糖", amount: 2, unit: "小さじ" },
      { name: "酒", amount: 1, unit: "大さじ" },
      { name: "サラダ油", amount: 1, unit: "小さじ" }
    ],
    nutrition: { kcal: 664, protein: 44.4, fat: 39.5, carbs: 25.1, salt: 5.7 },
    steps: [
      "{鶏もも肉}は余分な脂と筋を取り、厚い部分に包丁を入れて開き、厚さを均一にする。皮目をフォークで数か所刺す（縮みを防ぐ）。",
      "{しょうゆ}・{みりん}・{砂糖}・{酒}を混ぜ合わせておく。",
      "フライパンに{サラダ油}を入れ、鶏肉を皮目を下にして置いてから中火にかける。フライ返しで押さえながら6〜7分、皮がパリッときつね色になるまで焼く。",
      "裏返してふたをし、弱火で5分蒸し焼きにして中まで火を通す。",
      "出てきた脂をキッチンペーパーで拭き取り、合わせ調味料を加える。中火にしてスプーンでたれをかけながら、とろみが出るまで2〜3分煮詰める。",
      "火を止めて少し落ち着かせてから1.5cm幅に切り、器に盛ってフライパンのたれをかける。"
    ]
  },
  {
    id: "washoku_w03", category: "main", name: "さばの味噌煮", emoji: "🐟", photo: "images/saba-misoni.jpg", servings: 2,
    ingredients: [
      { name: "さば", amount: 2, unit: "切れ" },
      { name: "しょうが", amount: 1, unit: "片" },
      { name: "味噌", amount: 2, unit: "大さじ" },
      { name: "砂糖", amount: 1, unit: "大さじ" },
      { name: "酒", amount: 2, unit: "大さじ" },
      { name: "みりん", amount: 1, unit: "大さじ" },
      { name: "水", amount: 150, unit: "ml" }
    ],
    nutrition: { kcal: 518, protein: 37.8, fat: 29.1, carbs: 27.5, salt: 4.9 },
    steps: [
      "{さば}は皮に十字の切り込みを入れ、ざるにのせて熱湯を回しかける（霜降り）。すぐに冷水にとり、血合いや汚れを洗って水気を拭く。",
      "{しょうが}は皮つきのまま薄切りにする。",
      "フライパンか浅い鍋に{水}・{酒}・{砂糖}・{みりん}・しょうがを入れて中火で煮立てる。",
      "さばを皮目を上にして重ならないように並べる。{味噌|1/2}を煮汁で溶いて加え、落としぶたをして中火で10分煮る。",
      "落としぶたを取り、残りの{味噌|1/2}を煮汁で溶いて加える。",
      "スプーンで煮汁をさばにかけながら、とろみがつくまで3〜4分煮詰める。器に盛り、煮汁としょうがをのせる。"
    ]
  },
  {
    id: "washoku_w04", photo: "images/w04.jpg", category: "main", name: "鮭の塩焼き", emoji: "🐟", servings: 2,
    ingredients: [
      { name: "生鮭", amount: 2, unit: "切れ" },
      { name: "塩", amount: 1, unit: "g" },
      { name: "大根", amount: 4, unit: "cm" },
      { name: "しょうゆ", amount: 1, unit: "小さじ" }
    ],
    nutrition: { kcal: 221, protein: 36.7, fat: 6.7, carbs: 5.6, salt: 2.2 },
    steps: [
      "{生鮭}の両面に{塩}をまんべんなくふり、10分おく。",
      "表面に出てきた水分をキッチンペーパーでしっかり拭き取る（臭みが抜け、身が締まる）。",
      "魚焼きグリルを2〜3分予熱する。盛り付けたときに表になる面を上にして並べ、中火で5〜6分焼く。",
      "焼き色がついたら裏返し、さらに3〜4分焼く（片面焼きグリルの場合）。両面焼きなら7〜8分が目安。",
      "{大根}はすりおろして、ざるで軽く水気をきる。",
      "器に鮭を盛り、大根おろしを添えて{しょうゆ}をかける。"
    ]
  },
  {
    id: "washoku_w05", photo: "images/w05.jpg", category: "main", name: "ぶり大根", emoji: "🐟", servings: 2,
    ingredients: [
      { name: "ぶり", amount: 2, unit: "切れ" },
      { name: "大根", amount: 10, unit: "cm" },
      { name: "しょうが", amount: 1, unit: "片" },
      { name: "しょうゆ", amount: 2, unit: "大さじ" },
      { name: "みりん", amount: 2, unit: "大さじ" },
      { name: "砂糖", amount: 1, unit: "大さじ" },
      { name: "酒", amount: 2, unit: "大さじ" },
      { name: "水", amount: 300, unit: "ml" }
    ],
    nutrition: { kcal: 586, protein: 38.9, fat: 28.5, carbs: 42.6, salt: 5.4 },
    steps: [
      "{大根}は2cm厚さの半月切りにして皮をむき、角を薄くそぎ取る（面取り：煮崩れを防ぐ）。",
      "鍋に大根とかぶるくらいの水（分量外）を入れて火にかけ、竹串がすっと通るまで15分ほど下ゆでする。",
      "{ぶり}は食べやすく切り、ざるにのせて熱湯を回しかける。冷水にとり、血合いやうろこを洗い流して水気を拭く。{しょうが}は薄切りにする。",
      "鍋に{水}・{酒}・{砂糖}・しょうがを入れて煮立て、大根とぶりを加える。アクを取り、落としぶたをして中火で10分煮る。",
      "{しょうゆ}と{みりん}を加え、ときどき煮汁を回しかけながら、煮汁が1/3程度になるまで15分ほど煮る。",
      "火を止めて10分ほどおき、大根に味を含ませてから器に盛る。"
    ]
  },
  {
    id: "washoku_w06", photo: "images/w06.jpg", category: "side", name: "筑前煮", emoji: "🥕", servings: 3,
    ingredients: [
      { name: "鶏もも肉", amount: 150, unit: "g" },
      { name: "ごぼう", amount: 0.5, unit: "本" },
      { name: "にんじん", amount: 0.5, unit: "本" },
      { name: "れんこん", amount: 100, unit: "g" },
      { name: "こんにゃく", amount: 0.5, unit: "枚" },
      { name: "生しいたけ", amount: 4, unit: "個" },
      { name: "ごま油", amount: 2, unit: "小さじ" },
      { name: "だし汁", amount: 200, unit: "ml" },
      { name: "しょうゆ", amount: 2, unit: "大さじ" },
      { name: "みりん", amount: 2, unit: "大さじ" },
      { name: "砂糖", amount: 1, unit: "大さじ" }
    ],
    nutrition: { kcal: 667, protein: 34.1, fat: 29.8, carbs: 68.2, salt: 5.7 },
    steps: [
      "{生しいたけ}は石づきを取って半分に切る。{こんにゃく}はスプーンで一口大にちぎり、沸騰した湯で2分ゆでてアクを抜く。",
      "{ごぼう}は皮をたわしでこすり洗いして乱切りにし、水にさらす。{にんじん}と{れんこん}も乱切りにし、れんこんは酢水（分量外）にさらす。",
      "{鶏もも肉}は一口大に切る。",
      "鍋に{ごま油}を入れて中火で熱し、鶏肉を炒める。表面の色が変わったら、水気をきった野菜としいたけ、こんにゃくを加え、全体に油が回るまで2分炒める。",
      "{だし汁}・{砂糖}・{みりん}を加えて煮立て、アクを取る。落としぶたをして中火で10分煮る。",
      "{しょうゆ}を加え、落としぶたを取って、ときどき鍋をゆすって混ぜながら、煮汁がほとんどなくなるまで5〜8分煮る。照りが出たら完成。"
    ]
  },
  {
    id: "washoku_w07", photo: "images/w07.jpg", category: "side", name: "きんぴらごぼう", emoji: "🥢", servings: 2,
    ingredients: [
      { name: "ごぼう", amount: 1, unit: "本" },
      { name: "にんじん", amount: 0.3, unit: "本" },
      { name: "ごま油", amount: 2, unit: "小さじ" },
      { name: "しょうゆ", amount: 1, unit: "大さじ" },
      { name: "みりん", amount: 1, unit: "大さじ" },
      { name: "砂糖", amount: 1, unit: "小さじ" },
      { name: "白ごま", amount: 1, unit: "小さじ" }
    ],
    nutrition: { kcal: 261, protein: 5.1, fat: 9.9, carbs: 39.7, salt: 2.6 },
    steps: [
      "{ごぼう}は皮をたわしでこすり洗いし、5cm長さの細切りにする。水に3分ほどさらしてアクを抜き、水気をよくきる。",
      "{にんじん}も5cm長さの細切りにする。",
      "{砂糖}・{みりん}・{しょうゆ}を混ぜておく。",
      "フライパンに{ごま油}を入れて中火で熱し、ごぼうを2〜3分炒める。にんじんを加えてさらに1分炒める。",
      "ごぼうが少し透き通ってきたら合わせ調味料を加え、汁気がなくなるまで炒め合わせる。",
      "火を止めて{白ごま}をふり、全体を混ぜる。"
    ]
  },
  {
    id: "washoku_w08", photo: "images/w08.jpg", category: "side", name: "ほうれん草のおひたし", emoji: "🥬", servings: 2,
    ingredients: [
      { name: "ほうれん草", amount: 1, unit: "束" },
      { name: "だし汁", amount: 2, unit: "大さじ" },
      { name: "しょうゆ", amount: 2, unit: "小さじ" },
      { name: "かつお節", amount: 1, unit: "パック" }
    ],
    nutrition: { kcal: 52, protein: 6.9, fat: 0.9, carbs: 7.3, salt: 1.8 },
    steps: [
      "{ほうれん草}は根元に十字の切り込みを入れ、ボウルに張った水の中で根元の泥をよく洗う。",
      "鍋にたっぷりの湯を沸かして塩少々（分量外）を入れ、ほうれん草を根元から入れて30秒、葉まで沈めてさらに30秒ゆでる。",
      "すぐに冷水にとって色止めし、粗熱が取れたら根元をそろえて水気をしっかり絞る。",
      "{だし汁}と{しょうゆ}を混ぜてひたし地を作る。ほうれん草を4cm長さに切り、ひたし地の半量をかけて軽く絞る（しょうゆ洗い：水っぽくならない）。",
      "残りのひたし地に5分以上ひたして味をなじませる。",
      "器に盛り、{かつお節}をのせる。"
    ]
  },
  {
    id: "washoku_w09", photo: "images/w09.jpg", category: "side", name: "だし巻き卵", emoji: "🍳", servings: 2,
    ingredients: [
      { name: "卵", amount: 3, unit: "個" },
      { name: "だし汁", amount: 3, unit: "大さじ" },
      { name: "砂糖", amount: 1, unit: "小さじ" },
      { name: "しょうゆ", amount: 0.5, unit: "小さじ" },
      { name: "塩", amount: 0.5, unit: "g" },
      { name: "サラダ油", amount: 1, unit: "小さじ" }
    ],
    nutrition: { kcal: 263, protein: 18.7, fat: 19.3, carbs: 4, salt: 1.6 },
    steps: [
      "ボウルに{卵}を割り入れ、菜箸をボウルの底につけたまま左右に動かし、白身を切るように溶きほぐす（泡立てない）。",
      "{だし汁}・{砂糖}・{しょうゆ}・{塩}を加えて混ぜる。",
      "卵焼き器を中火で熱し、キッチンペーパーで{サラダ油}を薄くなじませる。菜箸で卵液を少し落とし、ジュッと音がすれば適温。",
      "卵液の1/3量を流し入れて全体に広げ、ふくらんだ泡を菜箸でつぶす。表面が半熟のうちに、奥から手前へ3〜4回に分けて巻く。",
      "巻いた卵を奥へ移し、空いたところに油をなじませる。残りの卵液の半量を流し入れ、巻いた卵の下にも流し込んで同様に巻く。もう一度繰り返す。",
      "熱いうちに巻きすで包んで形を整え、5分おいて落ち着かせてから切り分ける。"
    ]
  },
  {
    id: "washoku_w10", photo: "images/w10.jpg", category: "soup", name: "豚汁", emoji: "🍲", servings: 3,
    ingredients: [
      { name: "豚バラ薄切り肉", amount: 100, unit: "g" },
      { name: "大根", amount: 4, unit: "cm" },
      { name: "にんじん", amount: 0.3, unit: "本" },
      { name: "ごぼう", amount: 0.3, unit: "本" },
      { name: "こんにゃく", amount: 0.25, unit: "枚" },
      { name: "長ねぎ", amount: 0.5, unit: "本" },
      { name: "ごま油", amount: 1, unit: "小さじ" },
      { name: "だし汁", amount: 600, unit: "ml" },
      { name: "味噌", amount: 3, unit: "大さじ" }
    ],
    nutrition: { kcal: 456, protein: 29, fat: 24.5, carbs: 35.2, salt: 7.4 },
    steps: [
      "{豚バラ薄切り肉}は3cm幅に切る。{大根}は5mm厚さのいちょう切り、{にんじん}は3mm厚さの半月切りにする。",
      "{ごぼう}はたわしで洗ってささがきにし、水にさらす。{こんにゃく}は小さめにちぎって2分下ゆでする。{長ねぎ}は小口切りにする。",
      "鍋に{ごま油}を入れて中火で熱し、豚肉を炒める。色が変わったら長ねぎ以外の具材を加え、2分ほど炒める。",
      "{だし汁}を加えて強火にし、煮立ったらアクを取る。弱めの中火にしてふたをし、大根がやわらかくなるまで10〜15分煮る。",
      "火を弱め、{味噌}をお玉で溶きながら加える。",
      "長ねぎを加え、沸騰直前で火を止める。お好みで七味唐辛子をふる。"
    ]
  },
  {
    id: "washoku_w11", photo: "images/w11.jpg", category: "staple", name: "牛丼", emoji: "🍚", servings: 2,
    ingredients: [
      { name: "牛こま切れ肉", amount: 200, unit: "g" },
      { name: "玉ねぎ", amount: 1, unit: "個" },
      { name: "ごはん", amount: 400, unit: "g" },
      { name: "だし汁", amount: 150, unit: "ml" },
      { name: "しょうゆ", amount: 3, unit: "大さじ" },
      { name: "みりん", amount: 2, unit: "大さじ" },
      { name: "砂糖", amount: 1, unit: "大さじ" },
      { name: "酒", amount: 2, unit: "大さじ" },
      { name: "紅しょうが", amount: null, unit: "" }
    ],
    nutrition: { kcal: 1389, protein: 50.8, fat: 39.4, carbs: 196.5, salt: 8.2 },
    steps: [
      "{玉ねぎ}は1cm幅のくし切りにする。{牛こま切れ肉}は大きければ食べやすく切る。",
      "鍋に{だし汁}・{しょうゆ}・{みりん}・{砂糖}・{酒}を入れて中火で煮立てる。",
      "玉ねぎを加え、ふたをして弱めの中火で5分煮て、しんなりさせる。",
      "牛肉を1枚ずつほぐしながら加え、アクを丁寧に取る。",
      "弱めの中火で5分ほど煮て、牛肉に味を含ませる（煮すぎると肉がかたくなるので注意）。",
      "丼に{ごはん}を盛り、牛肉と玉ねぎを煮汁ごとのせ、{紅しょうが}を添える。"
    ]
  },
  {
    id: "washoku_w12", photo: "images/w12.jpg", category: "main", name: "鶏の唐揚げ", emoji: "🍗", servings: 2,
    ingredients: [
      { name: "鶏もも肉", amount: 300, unit: "g" },
      { name: "しょうゆ", amount: 1.5, unit: "大さじ" },
      { name: "酒", amount: 1, unit: "大さじ" },
      { name: "しょうが", amount: 1, unit: "片" },
      { name: "にんにく", amount: 1, unit: "片" },
      { name: "片栗粉", amount: 4, unit: "大さじ" },
      { name: "揚げ油（吸油分）", amount: 1.5, unit: "大さじ" },
      { name: "レモン", amount: null, unit: "" }
    ],
    nutrition: { kcal: 899, protein: 52.4, fat: 60.7, carbs: 34.6, salt: 4.5 },
    steps: [
      "{鶏もも肉}は余分な脂を取り、1枚を6〜8等分（約40g）に切る。{しょうが}と{にんにく}はすりおろす。",
      "ポリ袋に鶏肉・{しょうゆ}・{酒}・しょうが・にんにくを入れてよくもみ込み、冷蔵庫で15分〜1時間おく。",
      "鶏肉の汁気を軽くきり、{片栗粉}を入れたバットで1切れずつ全体にまぶす。",
      "揚げ油を170℃に熱し（菜箸を入れて細かい泡が出る程度）、鶏肉を入れて3分揚げ、いったん網に取り出して4分休ませる（余熱で中まで火が通る）。",
      "油を180℃に上げ、鶏肉を戻して1分ほど二度揚げする。表面がカラッときつね色になったら引き上げ、油をきる。",
      "器に盛り、{レモン}を添える。※栄養素の計算では揚げ油は衣に吸われる量（{揚げ油（吸油分）}）としています。"
    ]
  },
  {
    id: "washoku_w13", photo: "images/w13.jpg", category: "side", name: "揚げ出し豆腐", emoji: "⬜", servings: 2,
    ingredients: [
      { name: "木綿豆腐", amount: 1, unit: "丁" },
      { name: "片栗粉", amount: 2, unit: "大さじ" },
      { name: "揚げ油（吸油分）", amount: 1, unit: "大さじ" },
      { name: "だし汁", amount: 150, unit: "ml" },
      { name: "しょうゆ", amount: 1, unit: "大さじ" },
      { name: "みりん", amount: 1, unit: "大さじ" },
      { name: "大根", amount: 3, unit: "cm" },
      { name: "長ねぎ", amount: 5, unit: "cm" }
    ],
    nutrition: { kcal: 465, protein: 23.6, fat: 26.8, carbs: 33.8, salt: 2.8 },
    steps: [
      "{木綿豆腐}はキッチンペーパーで包み、平らな皿などで重しをして20分水切りする。4等分に切る。",
      "{大根}はすりおろして軽く水気をきり、{長ねぎ}は小口切りにする。",
      "小鍋に{だし汁}・{しょうゆ}・{みりん}を入れてひと煮立ちさせ、つゆを作る。",
      "豆腐の水気を拭き取り、{片栗粉}を全面にまんべんなくまぶす。",
      "揚げ油を170℃に熱し、豆腐を入れて触らずに2分、裏返して2分、全体がきつね色になるまで揚げる。",
      "器に盛ってつゆを注ぎ、大根おろしと長ねぎをのせる。※栄養素の計算では揚げ油は衣に吸われる量（{揚げ油（吸油分）}）としています。"
    ]
  },
  {
    id: "washoku_w14", photo: "images/w14.jpg", category: "side", name: "かぼちゃの煮物", emoji: "🎃", servings: 2,
    ingredients: [
      { name: "かぼちゃ", amount: 300, unit: "g" },
      { name: "だし汁", amount: 200, unit: "ml" },
      { name: "砂糖", amount: 1, unit: "大さじ" },
      { name: "みりん", amount: 1, unit: "大さじ" },
      { name: "しょうゆ", amount: 1, unit: "大さじ" }
    ],
    nutrition: { kcal: 330, protein: 7.7, fat: 0.9, carbs: 80.5, salt: 2.8 },
    steps: [
      "{かぼちゃ}はスプーンで種とわたを取り、3〜4cm角に切る。皮をところどころむき、角を薄くそぎ取る（面取り：煮崩れを防ぐ）。",
      "鍋にかぼちゃを皮目を下にして重ならないように並べる（皮側からゆっくり火が入り、崩れにくい）。",
      "{だし汁}・{砂糖}・{みりん}を加えて中火にかける。",
      "煮立ったら落としぶたをして、弱めの中火で8分煮る。",
      "{しょうゆ}を加え、さらに5分煮る。竹串がすっと通ればOK。",
      "火を止めてそのまま冷まし、味を含ませる。冷めるときに味が染み込み、ほくほくに仕上がる。"
    ]
  },
  {
    id: "washoku_w15", photo: "images/w15.jpg", category: "side", name: "ひじきの煮物", emoji: "🌿", servings: 4,
    ingredients: [
      { name: "乾燥ひじき", amount: 15, unit: "g" },
      { name: "にんじん", amount: 0.3, unit: "本" },
      { name: "油揚げ", amount: 1, unit: "枚" },
      { name: "大豆（水煮）", amount: 50, unit: "g" },
      { name: "ごま油", amount: 1, unit: "小さじ" },
      { name: "だし汁", amount: 150, unit: "ml" },
      { name: "しょうゆ", amount: 1.5, unit: "大さじ" },
      { name: "砂糖", amount: 1, unit: "大さじ" },
      { name: "みりん", amount: 1, unit: "大さじ" }
    ],
    nutrition: { kcal: 356, protein: 17.7, fat: 18.2, carbs: 36.3, salt: 5 },
    steps: [
      "{乾燥ひじき}はたっぷりの水で20分ほど戻し、ざるにあげて流水でさっと洗い、水気をきる。",
      "{にんじん}は3cm長さの細切りにする。{油揚げ}は熱湯を回しかけて油抜きし、縦半分に切ってから細切りにする。{大豆（水煮）}は水気をきる。",
      "鍋に{ごま油}を入れて中火で熱し、ひじきとにんじんを2分炒める。",
      "油揚げと大豆を加えてさっと炒め合わせる。",
      "{だし汁}・{砂糖}・{みりん}・{しょうゆ}を加えて煮立て、落としぶたをして弱めの中火で10分煮る。",
      "落としぶたを取り、ときどき混ぜながら汁気が少なくなるまで煮詰める。冷めると味がなじむので、作り置きにも向いている。"
    ]
  },
  {
    id: "washoku_w16", photo: "images/w16.jpg", category: "side", name: "きゅうりとわかめの酢の物", emoji: "🥒", servings: 2,
    ingredients: [
      { name: "きゅうり", amount: 1, unit: "本" },
      { name: "乾燥わかめ", amount: 2, unit: "g" },
      { name: "塩", amount: 0.5, unit: "g" },
      { name: "酢", amount: 2, unit: "大さじ" },
      { name: "砂糖", amount: 1, unit: "大さじ" },
      { name: "しょうゆ", amount: 0.5, unit: "小さじ" },
      { name: "白ごま", amount: null, unit: "" }
    ],
    nutrition: { kcal: 61, protein: 1.5, fat: 0.1, carbs: 13.7, salt: 1.3 },
    steps: [
      "{乾燥わかめ}は水に5分つけて戻し、水気をきって食べやすく切る。",
      "{きゅうり}は薄い輪切りにしてボウルに入れ、{塩}をふって軽く混ぜ、5分おく。",
      "きゅうりがしんなりしたら、両手でぎゅっと水気を絞る（水っぽくならないコツ）。",
      "別のボウルに{酢}・{砂糖}・{しょうゆ}を入れ、砂糖が溶けるまでよく混ぜて合わせ酢を作る。",
      "きゅうりとわかめを合わせ酢で和え、冷蔵庫で10分ほど冷やして味をなじませる。",
      "器に盛り、{白ごま}をふる。"
    ]
  },
  {
    id: "washoku_w17", photo: "images/w17.jpg", category: "side", name: "茶碗蒸し", emoji: "🥚", servings: 2,
    ingredients: [
      { name: "卵", amount: 1, unit: "個" },
      { name: "だし汁", amount: 200, unit: "ml" },
      { name: "しょうゆ", amount: 0.5, unit: "小さじ" },
      { name: "みりん", amount: 0.5, unit: "小さじ" },
      { name: "塩", amount: 0.5, unit: "g" },
      { name: "鶏ささみ", amount: 1, unit: "本" },
      { name: "えび", amount: 2, unit: "尾" },
      { name: "生しいたけ", amount: 2, unit: "個" },
      { name: "三つ葉", amount: null, unit: "" }
    ],
    nutrition: { kcal: 172, protein: 27.2, fat: 5.7, carbs: 4.4, salt: 1.5 },
    steps: [
      "{卵}をボウルに割り入れ、泡立てないように菜箸で白身を切りながら溶きほぐす。",
      "人肌程度に冷ました{だし汁}に{しょうゆ}・{みりん}・{塩}を加えて混ぜ、卵に加えてよく混ぜる。こし器（または茶こし）でこす（なめらかに仕上がる）。",
      "{鶏ささみ}は筋を取ってそぎ切りにする。{えび}は殻と背わたを取る。{生しいたけ}は石づきを取って薄切りにする。",
      "器に具材を等分に入れ、卵液を静かに注ぐ。表面の泡をスプーンですくい取り、アルミホイルでふたをする。",
      "鍋に器の高さの1/3まで湯を沸かし、器を並べる。ふたを少しずらしてのせ、最初の2分は中火、その後弱火で10〜12分蒸す（強火だと「す」が立つ）。",
      "竹串を刺して澄んだ汁が出れば完成。{三つ葉}をのせる。"
    ]
  },
  {
    id: "washoku_w18", photo: "images/w18.jpg", category: "staple", name: "鶏ごぼうの炊き込みご飯", emoji: "🍚", servings: 4,
    ingredients: [
      { name: "米", amount: 2, unit: "合" },
      { name: "鶏もも肉", amount: 100, unit: "g" },
      { name: "ごぼう", amount: 0.3, unit: "本" },
      { name: "にんじん", amount: 0.3, unit: "本" },
      { name: "しめじ", amount: 0.5, unit: "パック" },
      { name: "油揚げ", amount: 0.5, unit: "枚" },
      { name: "しょうゆ", amount: 2, unit: "大さじ" },
      { name: "みりん", amount: 1, unit: "大さじ" },
      { name: "酒", amount: 1, unit: "大さじ" },
      { name: "だし汁", amount: 330, unit: "ml" }
    ],
    nutrition: { kcal: 1419, protein: 44.8, fat: 22.4, carbs: 258.5, salt: 5.8 },
    steps: [
      "{米}は洗ってざるにあげ、30分おいて水気をきる。",
      "{鶏もも肉}は1.5cm角に切る。{ごぼう}はささがきにして水にさらす。{にんじん}は3cm長さの細切り、{しめじ}は石づきを取ってほぐす。{油揚げ}は油抜きして細切りにする。",
      "炊飯器の内釜に米を入れ、{しょうゆ}・{みりん}・{酒}を加える。",
      "{だし汁}を2合の目盛りまで注ぎ、底から軽く混ぜる（調味料を入れてから水量を合わせるのがコツ）。",
      "具材を米の上に平らに広げてのせ、混ぜずに普通モードで炊く（混ぜると炊きムラの原因になる）。",
      "炊き上がったら10分蒸らし、しゃもじで底から全体をさっくり混ぜる。"
    ]
  },
  {
    id: "washoku_w19", photo: "images/w19.jpg", category: "staple", name: "ざるそば", emoji: "🍜", servings: 2,
    ingredients: [
      { name: "そば（乾麺）", amount: 200, unit: "g" },
      { name: "めんつゆ（3倍濃縮）", amount: 4, unit: "大さじ" },
      { name: "水", amount: 180, unit: "ml" },
      { name: "長ねぎ", amount: 10, unit: "cm" },
      { name: "焼きのり", amount: 0.5, unit: "枚" },
      { name: "わさび", amount: null, unit: "" }
    ],
    nutrition: { kcal: 774, protein: 32.3, fat: 4.7, carbs: 151, salt: 11.5 },
    steps: [
      "{めんつゆ（3倍濃縮）}を{水}で割り、冷蔵庫で冷やしておく。",
      "{長ねぎ}は小口切りにし、水にさっとさらして水気をきる。{焼きのり}はキッチンばさみで細く切る。",
      "大きめの鍋にたっぷりの湯を沸かし、{そば（乾麺）}をほぐしながら入れる。",
      "菜箸で軽く混ぜ、吹きこぼれそうになったら火を少し弱めて、袋の表示時間どおりにゆでる。",
      "ざるにあげ、流水の中で手でもみ洗いしてぬめりを取る。氷水にくぐらせて締め、水気をしっかりきる。",
      "器に盛ってのりをのせ、つゆ・長ねぎ・{わさび}を添える。※食塩はつゆを全部飲んだ場合の値です。"
    ]
  },
  {
    id: "washoku_w20", photo: "images/w20.jpg", category: "main", name: "鶏つくね", emoji: "🍢", servings: 2,
    ingredients: [
      { name: "鶏ひき肉", amount: 250, unit: "g" },
      { name: "長ねぎ", amount: 0.5, unit: "本" },
      { name: "しょうが", amount: 1, unit: "片" },
      { name: "卵", amount: 0.5, unit: "個" },
      { name: "片栗粉", amount: 1, unit: "大さじ" },
      { name: "塩", amount: 0.5, unit: "g" },
      { name: "サラダ油", amount: 2, unit: "小さじ" },
      { name: "しょうゆ", amount: 1.5, unit: "大さじ" },
      { name: "みりん", amount: 1.5, unit: "大さじ" },
      { name: "砂糖", amount: 1, unit: "小さじ" }
    ],
    nutrition: { kcal: 684, protein: 49.8, fat: 40.7, carbs: 29.4, salt: 4.8 },
    steps: [
      "{長ねぎ}はみじん切り、{しょうが}はすりおろす。",
      "ボウルに{鶏ひき肉}・長ねぎ・しょうが・溶いた{卵}・{片栗粉}・{塩}を入れ、粘りが出て白っぽくなるまで1〜2分よく練る。",
      "手に水をつけ、6等分にして1.5cm厚さの小判形に整える。",
      "フライパンに{サラダ油}を入れて中火で熱し、つくねを並べて2〜3分焼く。焼き色がついたら裏返す。",
      "ふたをして弱火で4分蒸し焼きにし、中まで火を通す。",
      "余分な脂を拭き取り、{しょうゆ}・{みりん}・{砂糖}を加えて中火にし、フライパンをゆすりながら照りが出るまで煮絡める。"
    ]
  },

  /* ---------- 追加：中華 ---------- */
  {
    id: "chuka_mapo", photo: "images/mapo.jpg", category: "main", name: "麻婆豆腐", emoji: "🌶️", servings: 2,
    ingredients: [
      { name: "木綿豆腐", amount: 1, unit: "丁" },
      { name: "豚ひき肉", amount: 150, unit: "g" },
      { name: "長ねぎ", amount: 0.5, unit: "本" },
      { name: "にんにく", amount: 1, unit: "片" },
      { name: "しょうが", amount: 1, unit: "片" },
      { name: "豆板醤", amount: 1, unit: "小さじ" },
      { name: "甜麺醤", amount: 1, unit: "大さじ" },
      { name: "鶏がらスープの素", amount: 1, unit: "小さじ" },
      { name: "水", amount: 150, unit: "ml" },
      { name: "しょうゆ", amount: 2, unit: "小さじ" },
      { name: "酒", amount: 1, unit: "大さじ" },
      { name: "砂糖", amount: 1, unit: "小さじ" },
      { name: "片栗粉", amount: 2, unit: "小さじ" },
      { name: "サラダ油", amount: 2, unit: "小さじ" },
      { name: "ごま油", amount: 1, unit: "小さじ" }
    ],
    nutrition: { kcal: 785, protein: 51.9, fat: 54.4, carbs: 30.1, salt: 5.7 },
    steps: [
      "{木綿豆腐}は2cm角に切り、塩少々（分量外）を入れた湯で2分ゆでてざるにあげる（崩れにくくなり、水っぽくならない）。",
      "{長ねぎ}・{にんにく}・{しょうが}はみじん切りにする。",
      "{鶏がらスープの素}を{水}に溶き、{しょうゆ}・{酒}・{砂糖}を混ぜてスープを作る。{片栗粉}は同量の水（分量外）で溶いておく。",
      "フライパンに{サラダ油}を入れて中火で熱し、{豚ひき肉}をほぐしながら、パラパラになって脂が透き通るまでしっかり炒める。",
      "弱火にして、にんにく・しょうが・{豆板醤}・{甜麺醤}を加え、香りと辛みが立つまで1分ほど炒める（焦げやすいので弱火で）。",
      "スープを加えて煮立て、豆腐を入れてやさしく混ぜる。中火で3分煮て、豆腐に味を含ませる。",
      "長ねぎを加えて火を弱め、水溶き片栗粉を回し入れる。すぐに混ぜずに20秒ほど待ってから鍋をゆすって全体にとろみをつけ、さらに1分煮立ててとろみを安定させる。",
      "仕上げに{ごま油}を回しかけ、器に盛る。お好みで花椒や粉山椒をふる。"
    ]
  }
];

// 以前の作り方（この内容のまま保存されているサンプルは、新しい作り方に置き換える）
window.SAMPLE_OLD_STEP_HASHES = {"sample_nikujaga": "4p7jl5", "sample_oyakodon": "1h32rvd", "sample_salad": "ryuhuy", "sample_misosoup": "56jvi", "washoku_w01": "sf6xq4", "washoku_w02": "vbennz", "washoku_w03": "1mkxi8o", "washoku_w04": "jmw625", "washoku_w05": "1ys3sjj", "washoku_w06": "8udlyf", "washoku_w07": "1k8qgh5", "washoku_w08": "171xbh6", "washoku_w09": "2m0gst", "washoku_w10": "zx96ea", "washoku_w11": "1l2o50x", "washoku_w12": "xcoptl", "washoku_w13": "1op4k1g", "washoku_w14": "5q8517", "washoku_w15": "h2tsts", "washoku_w16": "vm9z5t", "washoku_w17": "lcywl8", "washoku_w18": "16sgi03", "washoku_w19": "1mqjpb6", "washoku_w20": "1d94grc"};
