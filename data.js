// Data kosakata & pelajaran mandarin.id
// Format kata: [hanzi, pinyin, arti, kategori]
// Pinyin: "-" memisahkan suku kata dalam satu kata, spasi memisahkan kata.
window.CATS = {
  dasar: 'Salam & dasar',
  ganti: 'Kata ganti & tanya',
  angka: 'Angka & satuan',
  orang: 'Keluarga & orang',
  waktu: 'Waktu',
  makan: 'Makan & minum',
  tempat: 'Tempat & arah',
  kerja: 'Kata kerja',
  sifat: 'Sifat & keterangan',
  benda: 'Benda & lainnya'
};

window.WORDS = [
  ['你好', 'nǐ hǎo', 'halo', 'dasar'],
  ['谢谢', 'xiè-xie', 'terima kasih', 'dasar'],
  ['不客气', 'bú kè-qi', 'sama-sama', 'dasar'],
  ['对不起', 'duì-bu-qǐ', 'maaf', 'dasar'],
  ['没关系', 'méi guān-xi', 'tidak apa-apa', 'dasar'],
  ['再见', 'zài-jiàn', 'sampai jumpa', 'dasar'],
  ['请', 'qǐng', 'silakan; tolong', 'dasar'],
  ['是', 'shì', 'adalah; ya', 'dasar'],
  ['不', 'bù', 'tidak', 'dasar'],
  ['没有', 'méi-yǒu', 'tidak punya; tidak ada', 'dasar'],
  ['喂', 'wéi', 'halo (di telepon)', 'dasar'],
  ['名字', 'míng-zi', 'nama', 'dasar'],
  ['汉语', 'hàn-yǔ', 'bahasa Mandarin', 'dasar'],
  ['字', 'zì', 'aksara; karakter', 'dasar'],

  ['我', 'wǒ', 'saya; aku', 'ganti'],
  ['你', 'nǐ', 'kamu; Anda', 'ganti'],
  ['他', 'tā', 'dia (laki-laki)', 'ganti'],
  ['她', 'tā', 'dia (perempuan)', 'ganti'],
  ['我们', 'wǒ-men', 'kami; kita', 'ganti'],
  ['你们', 'nǐ-men', 'kalian', 'ganti'],
  ['他们', 'tā-men', 'mereka', 'ganti'],
  ['这', 'zhè', 'ini', 'ganti'],
  ['那', 'nà', 'itu', 'ganti'],
  ['哪', 'nǎ', 'yang mana', 'ganti'],
  ['谁', 'shéi', 'siapa', 'ganti'],
  ['什么', 'shén-me', 'apa', 'ganti'],
  ['几', 'jǐ', 'berapa (jumlah kecil)', 'ganti'],
  ['多少', 'duō-shao', 'berapa (banyak)', 'ganti'],
  ['怎么', 'zěn-me', 'bagaimana (caranya)', 'ganti'],
  ['怎么样', 'zěn-me-yàng', 'bagaimana (keadaannya)', 'ganti'],
  ['哪儿', 'nǎr', 'di mana', 'ganti'],
  ['吗', 'ma', 'partikel tanya ya/tidak', 'ganti'],
  ['呢', 'ne', 'partikel tanya "bagaimana dengan…"', 'ganti'],

  ['零', 'líng', 'nol', 'angka'],
  ['一', 'yī', 'satu', 'angka'],
  ['二', 'èr', 'dua', 'angka'],
  ['三', 'sān', 'tiga', 'angka'],
  ['四', 'sì', 'empat', 'angka'],
  ['五', 'wǔ', 'lima', 'angka'],
  ['六', 'liù', 'enam', 'angka'],
  ['七', 'qī', 'tujuh', 'angka'],
  ['八', 'bā', 'delapan', 'angka'],
  ['九', 'jiǔ', 'sembilan', 'angka'],
  ['十', 'shí', 'sepuluh', 'angka'],
  ['百', 'bǎi', 'ratus', 'angka'],
  ['千', 'qiān', 'ribu', 'angka'],
  ['两', 'liǎng', 'dua (untuk jumlah)', 'angka'],
  ['个', 'gè', 'kata bantu bilangan umum', 'angka'],
  ['岁', 'suì', 'tahun (usia)', 'angka'],
  ['本', 'běn', 'kata bantu untuk buku', 'angka'],
  ['块', 'kuài', 'yuan (uang, lisan)', 'angka'],
  ['些', 'xiē', 'beberapa', 'angka'],

  ['爸爸', 'bà-ba', 'ayah', 'orang'],
  ['妈妈', 'mā-ma', 'ibu', 'orang'],
  ['儿子', 'ér-zi', 'anak laki-laki', 'orang'],
  ['女儿', 'nǚ-ér', 'anak perempuan', 'orang'],
  ['朋友', 'péng-you', 'teman', 'orang'],
  ['老师', 'lǎo-shī', 'guru', 'orang'],
  ['学生', 'xué-sheng', 'murid; mahasiswa', 'orang'],
  ['同学', 'tóng-xué', 'teman sekelas', 'orang'],
  ['医生', 'yī-shēng', 'dokter', 'orang'],
  ['先生', 'xiān-sheng', 'tuan; bapak', 'orang'],
  ['小姐', 'xiǎo-jiě', 'nona', 'orang'],
  ['人', 'rén', 'orang', 'orang'],

  ['今天', 'jīn-tiān', 'hari ini', 'waktu'],
  ['明天', 'míng-tiān', 'besok', 'waktu'],
  ['昨天', 'zuó-tiān', 'kemarin', 'waktu'],
  ['上午', 'shàng-wǔ', 'pagi (sebelum siang)', 'waktu'],
  ['中午', 'zhōng-wǔ', 'tengah hari', 'waktu'],
  ['下午', 'xià-wǔ', 'sore', 'waktu'],
  ['年', 'nián', 'tahun', 'waktu'],
  ['月', 'yuè', 'bulan', 'waktu'],
  ['号', 'hào', 'tanggal', 'waktu'],
  ['星期', 'xīng-qī', 'minggu; hari dalam seminggu', 'waktu'],
  ['点', 'diǎn', 'jam (pukul)', 'waktu'],
  ['分钟', 'fēn-zhōng', 'menit', 'waktu'],
  ['现在', 'xiàn-zài', 'sekarang', 'waktu'],
  ['时候', 'shí-hou', 'waktu; saat', 'waktu'],

  ['吃', 'chī', 'makan', 'makan'],
  ['喝', 'hē', 'minum', 'makan'],
  ['米饭', 'mǐ-fàn', 'nasi', 'makan'],
  ['水', 'shuǐ', 'air', 'makan'],
  ['茶', 'chá', 'teh', 'makan'],
  ['水果', 'shuǐ-guǒ', 'buah', 'makan'],
  ['苹果', 'píng-guǒ', 'apel', 'makan'],
  ['菜', 'cài', 'sayur; lauk', 'makan'],
  ['饭店', 'fàn-diàn', 'restoran; hotel', 'makan'],
  ['杯子', 'bēi-zi', 'gelas; cangkir', 'makan'],

  ['中国', 'zhōng-guó', 'Tiongkok', 'tempat'],
  ['北京', 'běi-jīng', 'Beijing', 'tempat'],
  ['家', 'jiā', 'rumah; keluarga', 'tempat'],
  ['学校', 'xué-xiào', 'sekolah', 'tempat'],
  ['商店', 'shāng-diàn', 'toko', 'tempat'],
  ['医院', 'yī-yuàn', 'rumah sakit', 'tempat'],
  ['火车站', 'huǒ-chē-zhàn', 'stasiun kereta', 'tempat'],
  ['上', 'shàng', 'atas; naik', 'tempat'],
  ['下', 'xià', 'bawah; turun', 'tempat'],
  ['前面', 'qián-miàn', 'depan', 'tempat'],
  ['后面', 'hòu-miàn', 'belakang', 'tempat'],
  ['里', 'lǐ', 'dalam', 'tempat'],
  ['这儿', 'zhèr', 'sini', 'tempat'],
  ['那儿', 'nàr', 'sana', 'tempat'],

  ['去', 'qù', 'pergi', 'kerja'],
  ['来', 'lái', 'datang', 'kerja'],
  ['回', 'huí', 'kembali; pulang', 'kerja'],
  ['看', 'kàn', 'melihat; membaca', 'kerja'],
  ['听', 'tīng', 'mendengar', 'kerja'],
  ['说', 'shuō', 'berbicara', 'kerja'],
  ['读', 'dú', 'membaca (bersuara)', 'kerja'],
  ['写', 'xiě', 'menulis', 'kerja'],
  ['学习', 'xué-xí', 'belajar', 'kerja'],
  ['工作', 'gōng-zuò', 'bekerja; pekerjaan', 'kerja'],
  ['买', 'mǎi', 'membeli', 'kerja'],
  ['开', 'kāi', 'membuka; menyetir', 'kerja'],
  ['坐', 'zuò', 'duduk; naik (kendaraan)', 'kerja'],
  ['住', 'zhù', 'tinggal', 'kerja'],
  ['叫', 'jiào', 'bernama; memanggil', 'kerja'],
  ['有', 'yǒu', 'punya; ada', 'kerja'],
  ['在', 'zài', 'berada di; sedang', 'kerja'],
  ['想', 'xiǎng', 'ingin; berpikir; rindu', 'kerja'],
  ['喜欢', 'xǐ-huan', 'suka', 'kerja'],
  ['爱', 'ài', 'cinta; sangat suka', 'kerja'],
  ['会', 'huì', 'bisa (hasil belajar)', 'kerja'],
  ['能', 'néng', 'dapat; mampu', 'kerja'],
  ['认识', 'rèn-shi', 'kenal', 'kerja'],
  ['做', 'zuò', 'membuat; melakukan', 'kerja'],
  ['打电话', 'dǎ diàn-huà', 'menelepon', 'kerja'],
  ['睡觉', 'shuì-jiào', 'tidur', 'kerja'],

  ['好', 'hǎo', 'baik; bagus', 'sifat'],
  ['大', 'dà', 'besar', 'sifat'],
  ['小', 'xiǎo', 'kecil', 'sifat'],
  ['多', 'duō', 'banyak', 'sifat'],
  ['少', 'shǎo', 'sedikit', 'sifat'],
  ['冷', 'lěng', 'dingin', 'sifat'],
  ['热', 'rè', 'panas', 'sifat'],
  ['高兴', 'gāo-xìng', 'senang', 'sifat'],
  ['漂亮', 'piào-liang', 'cantik', 'sifat'],
  ['很', 'hěn', 'sangat', 'sifat'],
  ['太', 'tài', 'terlalu', 'sifat'],
  ['都', 'dōu', 'semua', 'sifat'],

  ['书', 'shū', 'buku', 'benda'],
  ['东西', 'dōng-xi', 'barang', 'benda'],
  ['电脑', 'diàn-nǎo', 'komputer', 'benda'],
  ['电视', 'diàn-shì', 'televisi', 'benda'],
  ['电影', 'diàn-yǐng', 'film', 'benda'],
  ['衣服', 'yī-fu', 'baju', 'benda'],
  ['桌子', 'zhuō-zi', 'meja', 'benda'],
  ['椅子', 'yǐ-zi', 'kursi', 'benda'],
  ['钱', 'qián', 'uang', 'benda'],
  ['飞机', 'fēi-jī', 'pesawat', 'benda'],
  ['出租车', 'chū-zū-chē', 'taksi', 'benda'],
  ['猫', 'māo', 'kucing', 'benda'],
  ['狗', 'gǒu', 'anjing', 'benda'],
  ['天气', 'tiān-qì', 'cuaca', 'benda'],
  ['下雨', 'xià yǔ', 'hujan', 'benda']
];

// Huruf awal (shengmu) dengan contoh & tips untuk penutur bahasa Indonesia
window.INITIALS = [
  ['b', '爸', 'bà', 'Seperti "p" lembut tanpa hembusan.'],
  ['p', '怕', 'pà', '"p" dengan hembusan udara kuat.'],
  ['m', '妈', 'mā', 'Sama seperti "m".'],
  ['f', '发', 'fā', 'Sama seperti "f".'],
  ['d', '大', 'dà', 'Seperti "t" lembut tanpa hembusan.'],
  ['t', '他', 'tā', '"t" dengan hembusan kuat.'],
  ['n', '那', 'nà', 'Sama seperti "n".'],
  ['l', '拉', 'lā', 'Sama seperti "l".'],
  ['g', '哥', 'gē', 'Seperti "k" lembut tanpa hembusan.'],
  ['k', '可', 'kě', '"k" dengan hembusan kuat.'],
  ['h', '喝', 'hē', '"h" yang agak serak dari tenggorokan.'],
  ['j', '鸡', 'jī', 'Mirip "j" Indonesia, ujung lidah di belakang gigi bawah.'],
  ['q', '七', 'qī', 'Mirip "c" Indonesia dengan hembusan.'],
  ['x', '西', 'xī', 'Antara "s" dan "sy", bibir tersenyum.'],
  ['zh', '知', 'zhī', 'Mirip "j" dengan lidah digulung ke atas.'],
  ['ch', '吃', 'chī', 'Mirip "c" dengan lidah digulung, berhembus.'],
  ['sh', '是', 'shì', 'Seperti "sy" dengan lidah digulung.'],
  ['r', '日', 'rì', 'Mirip "r" Inggris, lidah tidak bergetar.'],
  ['z', '字', 'zì', 'Seperti "ds" pada kata "kids".'],
  ['c', '次', 'cì', 'Seperti "ts" dengan hembusan, bukan "c" Indonesia.'],
  ['s', '四', 'sì', 'Sama seperti "s".'],
  ['y', '一', 'yī', 'Seperti "y"; yi dibaca "i".'],
  ['w', '我', 'wǒ', 'Seperti "w"; wu dibaca "u".']
];

window.FINALS = [
  ['a', 'a'], ['o', 'o'], ['e', 'seperti "e" pada "emas"'], ['i', 'i'], ['u', 'u'],
  ['ü', 'bibir bulat seperti "u", ucapkan "i"'], ['ai', 'ai'], ['ei', 'ei'], ['ao', 'au'], ['ou', 'ou'],
  ['an', 'an'], ['en', 'en ("e" pepet)'], ['ang', 'ang'], ['eng', 'eng ("e" pepet)'], ['ong', 'ung'],
  ['ia', 'ya'], ['ie', 'ye'], ['iao', 'yau'], ['iu', 'yo-u'], ['ian', 'yen'],
  ['in', 'in'], ['ing', 'ing'], ['ua', 'wa'], ['uo', 'wo'], ['uai', 'wai'],
  ['ui', 'wei'], ['uan', 'wan'], ['un', 'wen'], ['üe', 'ü + e'], ['er', 'er dengan lidah digulung']
];

// Set latihan nada: [suku kata, [hanzi nada 1..4], arti]
window.TONESETS = [
  ['ma', ['妈', '麻', '马', '骂'], ['ibu', 'rami', 'kuda', 'memarahi']],
  ['ba', ['八', '拔', '把', '爸'], ['delapan', 'mencabut', 'memegang', 'ayah']],
  ['yi', ['一', '姨', '椅', '意'], ['satu', 'bibi', 'kursi', 'makna']],
  ['tang', ['汤', '糖', '躺', '烫'], ['sup', 'gula', 'berbaring', 'panas sekali']],
  ['shi', ['诗', '十', '使', '是'], ['puisi', 'sepuluh', 'menyuruh', 'adalah']],
  ['wu', ['屋', '无', '五', '雾'], ['rumah', 'tanpa', 'lima', 'kabut']],
  ['tu', ['突', '图', '土', '兔'], ['tiba-tiba', 'gambar', 'tanah', 'kelinci']]
];

// Pelajaran: setiap baris dialog [pembicara, hanzi, pinyin, arti]
window.LESSONS = [
  {
    id: 'salam', title: 'Salam & perkenalan',
    intro: 'Menyapa, menyebut nama, dan bertanya nama orang lain. Kalimat Mandarin memakai pola Subjek–Predikat–Objek, sama seperti bahasa Indonesia.',
    dialog: [
      ['A', '你好！', 'Nǐ hǎo!', 'Halo!'],
      ['B', '你好！你叫什么名字？', 'Nǐ hǎo! Nǐ jiào shénme míngzi?', 'Halo! Siapa namamu?'],
      ['A', '我叫王明。你呢？', 'Wǒ jiào Wáng Míng. Nǐ ne?', 'Nama saya Wang Ming. Kamu?'],
      ['B', '我叫Sari。认识你很高兴。', 'Wǒ jiào Sari. Rènshi nǐ hěn gāoxìng.', 'Nama saya Sari. Senang berkenalan denganmu.'],
      ['A', '我也很高兴。再见！', 'Wǒ yě hěn gāoxìng. Zàijiàn!', 'Saya juga senang. Sampai jumpa!']
    ],
    grammar: [
      ['我叫 + nama', 'Cara paling umum menyebut nama: 我叫Sari = Nama saya Sari.'],
      ['… 呢？', 'Mengembalikan pertanyaan: 你呢？= Kalau kamu?'],
      ['很 + sifat', 'Sifat biasanya didahului 很 walau tanpa arti "sangat": 我很好 = Saya baik.']
    ]
  },
  {
    id: 'angka', title: 'Angka & usia',
    intro: 'Bertanya umur dan menyebut angka. Angka Mandarin sangat teratur: 11 = 十一 (sepuluh-satu), 20 = 二十 (dua-sepuluh).',
    dialog: [
      ['A', '你今年几岁？', 'Nǐ jīnnián jǐ suì?', 'Tahun ini kamu umur berapa? (untuk anak)'],
      ['B', '我八岁。', 'Wǒ bā suì.', 'Saya delapan tahun.'],
      ['A', '你多大？', 'Nǐ duō dà?', 'Umurmu berapa? (untuk sebaya)'],
      ['B', '我二十五岁。', 'Wǒ èrshíwǔ suì.', 'Saya dua puluh lima tahun.']
    ],
    grammar: [
      ['几 vs 多少', '几 untuk jumlah yang diperkirakan kecil (di bawah 10), 多少 untuk jumlah apa pun.'],
      ['Tanpa 是', 'Untuk usia, 是 boleh dihilangkan: 我二十岁 (bukan 我是二十岁).'],
      ['两 vs 二', 'Sebelum kata bantu bilangan pakai 两: 两个人 = dua orang.']
    ]
  },
  {
    id: 'keluarga', title: 'Keluarga',
    intro: 'Bercerita tentang anggota keluarga dengan 有 (punya) dan kata bantu bilangan 个.',
    dialog: [
      ['A', '你家有几口人？', 'Nǐ jiā yǒu jǐ kǒu rén?', 'Keluargamu ada berapa orang?'],
      ['B', '我家有四口人：爸爸、妈妈、哥哥和我。', 'Wǒ jiā yǒu sì kǒu rén: bàba, māma, gēge hé wǒ.', 'Keluarga saya empat orang: ayah, ibu, kakak laki-laki, dan saya.'],
      ['A', '你有没有女儿？', 'Nǐ yǒu méiyǒu nǚ\'ér?', 'Kamu punya anak perempuan atau tidak?'],
      ['B', '我没有女儿，我有一个儿子。', 'Wǒ méiyǒu nǚ\'ér, wǒ yǒu yí ge érzi.', 'Saya tidak punya anak perempuan, saya punya satu anak laki-laki.']
    ],
    grammar: [
      ['有 / 没有', 'Kebalikan 有 adalah 没有, bukan 不有.'],
      ['Angka + 个 + benda', 'Benda dihitung dengan kata bantu: 一个朋友 = seorang teman.'],
      ['V 没 V', 'Bentuk tanya pilihan: 有没有 = punya atau tidak?']
    ]
  },
  {
    id: 'makan', title: 'Makan & minum',
    intro: 'Memesan dan menawarkan makanan. Tambahkan 吗 di akhir kalimat untuk membuat pertanyaan ya/tidak.',
    dialog: [
      ['A', '你想喝什么？', 'Nǐ xiǎng hē shénme?', 'Kamu mau minum apa?'],
      ['B', '我想喝茶。你呢？', 'Wǒ xiǎng hē chá. Nǐ ne?', 'Saya mau minum teh. Kamu?'],
      ['A', '我喝水。你吃米饭吗？', 'Wǒ hē shuǐ. Nǐ chī mǐfàn ma?', 'Saya minum air. Kamu makan nasi?'],
      ['B', '吃，谢谢！', 'Chī, xièxie!', 'Mau, terima kasih!']
    ],
    grammar: [
      ['想 + kata kerja', 'Menyatakan keinginan: 我想吃 = saya ingin makan.'],
      ['… 吗？', 'Kalimat berita + 吗 = pertanyaan ya/tidak: 你喝茶吗？'],
      ['Menjawab ya', 'Tidak ada kata "ya" khusus; ulangi kata kerjanya: 吃 (mau makan) / 不吃.']
    ]
  },
  {
    id: 'waktu', title: 'Waktu & tanggal',
    intro: 'Menanyakan hari, tanggal, dan jam. Urutan waktu dari besar ke kecil: tahun → bulan → tanggal → hari → jam.',
    dialog: [
      ['A', '今天几月几号？', 'Jīntiān jǐ yuè jǐ hào?', 'Hari ini tanggal berapa bulan berapa?'],
      ['B', '今天十二月二十号。', 'Jīntiān shí\'èr yuè èrshí hào.', 'Hari ini tanggal 20 Desember.'],
      ['A', '今天星期几？', 'Jīntiān xīngqī jǐ?', 'Hari ini hari apa?'],
      ['B', '今天星期天。', 'Jīntiān xīngqītiān.', 'Hari ini hari Minggu.'],
      ['A', '现在几点？', 'Xiànzài jǐ diǎn?', 'Sekarang jam berapa?'],
      ['B', '现在下午三点。', 'Xiànzài xiàwǔ sān diǎn.', 'Sekarang jam tiga sore.']
    ],
    grammar: [
      ['Nama bulan', 'Angka + 月: 一月 = Januari, 十二月 = Desember.'],
      ['Nama hari', '星期 + angka: 星期一 = Senin … 星期六 = Sabtu; Minggu = 星期天.'],
      ['Waktu di depan', 'Keterangan waktu diletakkan sebelum kata kerja: 我明天去北京.']
    ]
  },
  {
    id: 'belanja', title: 'Belanja',
    intro: 'Menanyakan harga dan membeli barang di toko. 块 adalah sebutan lisan untuk yuan.',
    dialog: [
      ['A', '你好，这个多少钱？', 'Nǐ hǎo, zhège duōshao qián?', 'Halo, yang ini berapa harganya?'],
      ['B', '三十块。', 'Sānshí kuài.', 'Tiga puluh yuan.'],
      ['A', '太贵了！二十块，好吗？', 'Tài guì le! Èrshí kuài, hǎo ma?', 'Terlalu mahal! Dua puluh yuan, boleh?'],
      ['B', '好吧。你买几个？', 'Hǎo ba. Nǐ mǎi jǐ ge?', 'Baiklah. Kamu beli berapa?'],
      ['A', '我买两个。', 'Wǒ mǎi liǎng ge.', 'Saya beli dua.']
    ],
    grammar: [
      ['这个 / 那个', 'Ini / itu + kata bantu bilangan: 这个 = yang ini.'],
      ['太 … 了', 'Terlalu …: 太贵了 = terlalu mahal, 太好了 = bagus sekali.'],
      ['…, 好吗？', 'Meminta persetujuan: 二十块，好吗？ = dua puluh yuan, boleh?']
    ]
  }
];
