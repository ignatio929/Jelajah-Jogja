// =====================================================
// DATA WEBSITE – edit file ini untuk menambah/mengubah konten.
// Catatan: harga tiket & jam buka sengaja tidak dicantumkan karena
// sering berubah. Tambahkan field "tiket" / "jam" bila sudah diverifikasi.
// Untuk foto, isi field "foto" dengan path, mis. "img/prambanan.jpg".
// =====================================================

const KATEGORI = ["Semua", "Budaya", "Alam", "Pantai", "Belanja"];

const DESTINASI = [
  {
    id: "prambanan",
    nama: "Candi Prambanan",
    kategori: "Budaya",
    lokasi: "Sleman (perbatasan DIY–Jawa Tengah)",
    emoji: "🛕",
    warna: "#c9a27a",
    foto: "img/destinasi/prambanan.jpg",
    ringkas: "Kompleks candi Hindu abad ke-9 dengan relief Ramayana.",
    deskripsi: "Salah satu candi Hindu terbesar di Indonesia dan situs Warisan Dunia UNESCO. Waktu terbaik berkunjung adalah sore hari saat cahaya matahari terbenam menyinari candi.",
    tips: "Datang sore hari dan siapkan topi karena area terbuka."
  },
  {
    id: "keraton",
    nama: "Keraton Yogyakarta",
    kategori: "Budaya",
    lokasi: "Kota Yogyakarta",
    emoji: "🏯",
    warna: "#b98b5e",
    foto: "img/destinasi/keraton.jpg",
    ringkas: "Istana Sultan sekaligus pusat budaya Jawa yang masih hidup.",
    deskripsi: "Kompleks keraton masih menjadi kediaman Sultan dan pusat tradisi Jawa. Pengunjung dapat melihat museum, pusaka, dan pertunjukan seni di hari tertentu.",
    tips: "Gunakan pakaian sopan dan cek jadwal pertunjukan sebelum datang."
  },
  {
    id: "tamansari",
    nama: "Taman Sari",
    kategori: "Budaya",
    lokasi: "Kota Yogyakarta",
    emoji: "⛲",
    warna: "#8fb7b0",
    foto: "img/destinasi/tamansari.jpg",
    ringkas: "Bekas taman dan pemandian kerajaan dengan lorong bawah tanah.",
    deskripsi: "Kompleks bekas tempat peristirahatan keluarga kerajaan. Lokasinya dekat Keraton sehingga mudah digabung dalam satu hari.",
    tips: "Pakai alas kaki nyaman; jalurnya berupa lorong dan tangga."
  },
  {
    id: "malioboro",
    nama: "Jalan Malioboro",
    kategori: "Belanja",
    lokasi: "Kota Yogyakarta",
    emoji: "🛍️",
    warna: "#e0a458",
    foto: "img/destinasi/malioboro.jpeg",
    ringkas: "Pusat belanja oleh-oleh, batik, dan kuliner jalanan.",
    deskripsi: "Jalan ikonik Jogja yang ramai sepanjang hari. Cocok untuk berburu batik, kerajinan, dan jajan malam hari.",
    tips: "Bandingkan harga dan tawar dengan sopan; jaga barang bawaan di keramaian."
  },
  {
    id: "parangtritis",
    nama: "Pantai Parangtritis",
    kategori: "Pantai",
    lokasi: "Bantul",
    emoji: "🌅",
    warna: "#6fa8c7",
    foto: "img/destinasi/parangtritis.jpg",
    ringkas: "Pantai selatan terkenal dengan gumuk pasir dan sunset.",
    deskripsi: "Pantai paling populer di Jogja dengan pemandangan sunset. Di dekatnya terdapat kawasan gumuk pasir yang unik.",
    tips: "Ombak selatan kuat — jangan berenang terlalu jauh dan patuhi rambu petugas."
  },
  {
    id: "indrayanti",
    nama: "Pantai Indrayanti",
    kategori: "Pantai",
    lokasi: "Gunungkidul",
    emoji: "🏖️",
    warna: "#7cc3d1",
    foto: "img/destinasi/indrayanti.jpg",
    ringkas: "Pantai berpasir putih dengan deretan kafe dan warung seafood.",
    deskripsi: "Salah satu pantai di Gunungkidul dengan pasir putih dan suasana yang relatif tertata. Cocok untuk bersantai dan makan seafood.",
    tips: "Perjalanan dari kota cukup jauh, berangkat pagi agar tidak terburu-buru."
  },
  {
    id: "merapi",
    nama: "Lereng Merapi (Kaliurang)",
    kategori: "Alam",
    lokasi: "Sleman",
    emoji: "🌋",
    warna: "#8aa66c",
    foto: "img/destinasi/kaliurang.jpg",
    ringkas: "Udara sejuk, pemandangan gunung, dan wisata jeep lava tour.",
    deskripsi: "Kawasan di lereng Gunung Merapi dengan udara sejuk dan beragam aktivitas alam, termasuk tur jeep melewati bekas jalur erupsi.",
    tips: "Cek status aktivitas Merapi dan kondisi cuaca sebelum naik."
  },
  {
    id: "mangunan",
    nama: "Hutan Pinus Mangunan",
    kategori: "Alam",
    lokasi: "Bantul",
    emoji: "🌲",
    warna: "#6f9a6a",
    foto: "img/destinasi/hutanpinus.jpg",
    ringkas: "Hutan pinus teduh dengan spot foto dan pemandangan lembah.",
    deskripsi: "Kawasan hutan pinus yang populer untuk foto dan menikmati kabut pagi. Banyak spot pandang di sekitar Dlingo.",
    tips: "Pagi hari lebih sepi dan udara lebih segar."
  },
  {
    id: "ullensentalu",
    nama: "Museum Ullen Sentalu",
    kategori: "Budaya",
    lokasi: "Kaliurang, Sleman",
    emoji: "🏛️",
    warna: "#a58d79",
    foto: "img/destinasi/ullensentalu.jpg",
    ringkas: "Museum budaya Jawa dengan koleksi batik dan kisah keluarga kerajaan.",
    deskripsi: "Museum privat yang memamerkan budaya Jawa, termasuk batik dan kisah kerajaan, dengan kunjungan berpemandu.",
    tips: "Biasanya perlu reservasi/antre, cek ketentuan terbaru sebelum datang."
  },
  {
    id: "obelix",
    nama: "Obelix Hills",
    kategori: "Alam",
    lokasi: "Prambanan, Sleman",
    warna: "#d99a5b",
    foto: "img/destinasi/obelix.jpg",
    ringkas: "Wisata bukit dengan pemandangan lembah dan sunset yang populer untuk foto.",
    deskripsi: "Destinasi di perbukitan kawasan Prambanan yang terkenal dengan panorama lembah dan matahari terbenam. Tersedia banyak spot foto dan tempat bersantai, jadi cocok untuk dikunjungi sore hari.",
    tips: "Datang menjelang sore untuk sunset, tetapi hindari akhir pekan jika tidak suka ramai."
  },
  {
    id: "breksi",
    nama: "Tebing Breksi",
    kategori: "Alam",
    lokasi: "Prambanan, Sleman",
    warna: "#c9b08a",
    foto: "img/destinasi/breksi.jpg",
    ringkas: "Bekas tambang batu kapur yang dipahat menjadi tebing berukir dengan pemandangan kota.",
    deskripsi: "Bekas area penambangan batu breksi yang kini menjadi tempat wisata dengan dinding tebing berukir, area duduk bertingkat, dan pemandangan perbukitan serta lampu kota dari atas. Letaknya tidak jauh dari Candi Prambanan sehingga mudah digabung dalam satu rute.",
    tips: "Pakai alas kaki yang nyaman karena banyak anak tangga dan permukaan batu."
  },
  {
    id: "beringharjo",
    nama: "Pasar Beringharjo",
    kategori: "Belanja",
    lokasi: "Kota Yogyakarta (ujung selatan Malioboro)",
    warna: "#b9774e",
    foto: "img/destinasi/beringharjo.jpg",
    ringkas: "Pasar tradisional legendaris untuk batik, jajanan pasar, dan oleh-oleh khas Jogja.",
    deskripsi: "Pasar tradisional yang sudah ada sejak masa Kesultanan dan letaknya berdekatan dengan Malioboro. Cocok untuk berburu batik, pakaian, kerajinan, rempah, hingga jajanan pasar dengan harga yang bisa ditawar.",
    tips: "Tawar dengan sopan, dan datang pagi hari agar lebih leluasa memilih."
  },
  {
    id: "drini",
    nama: "Pantai Drini",
    kategori: "Pantai",
    lokasi: "Tanjungsari, Gunungkidul",
    warna: "#6fb3c4",
    foto: "img/destinasi/drini.jpg",
    ringkas: "Pantai berpasir putih dengan pulau karang kecil yang bisa didekati saat air surut.",
    deskripsi: "Pantai di Gunungkidul dengan pasir putih dan sebuah pulau karang kecil di tepinya. Pemandangannya cocok untuk foto dan bersantai, dan lokasinya berdekatan dengan pantai-pantai lain di kawasan Tanjungsari.",
    tips: "Perhatikan jadwal pasang surut dan patuhi rambu karena ombak pantai selatan kuat."
  },
  {
    id: "krakal",
    nama: "Pantai Krakal",
    kategori: "Pantai",
    lokasi: "Tanjungsari, Gunungkidul",
    warna: "#7cc3d1",
    foto: "img/destinasi/krakal.jpg",
    ringkas: "Pantai pasir putih yang luas dengan ombak besar dan banyak warung seafood.",
    deskripsi: "Pantai luas berpasir putih di Gunungkidul yang cocok untuk jalan santai, menikmati ombak dari tepi, dan makan seafood di warung sekitar. Letaknya satu jalur dengan beberapa pantai lain sehingga mudah dikunjungi sekaligus.",
    tips: "Hindari berenang di area berombak besar dan ikuti arahan petugas pantai."
  },
  {
    id: "depok",
    nama: "Pantai Depok",
    kategori: "Pantai",
    lokasi: "Kretek, Bantul",
    warna: "#6a9fb5",
    foto: "img/destinasi/depok.jpg",
    ringkas: "Pantai nelayan di Bantul yang terkenal dengan pasar ikan dan seafood segar.",
    deskripsi: "Pantai di Bantul dekat Parangtritis yang dikenal sebagai tempat nelayan mendaratkan hasil tangkapan. Pengunjung bisa membeli ikan segar dan memilih langsung untuk dimasak di warung sekitar.",
    tips: "Tanyakan dan sepakati harga ikan serta biaya masak sebelum memesan."
  },
  {
    id: "kukup",
    nama: "Pantai Kukup",
    kategori: "Pantai",
    lokasi: "Tanjungsari, Gunungkidul",
    warna: "#7fbfcc",
    foto: "img/destinasi/kukup.jpg",
    ringkas: "Pantai dengan bukit karang dan pulau kecil yang bisa dijelajahi saat air surut.",
    deskripsi: "Pantai di Gunungkidul dengan formasi batu karang dan pulau kecil yang dapat dicapai lewat jalur karang. Saat air surut, pengunjung bisa melihat genangan air di sela karang dan menikmati suasana pantai yang lebih tenang.",
    tips: "Gunakan sandal anti licin saat berjalan di karang, dan jangan menunggu air pasang."
  }
];

const KULINER = [
  {
    nama: "Gudeg", foto: "img/kuliner/gudeg.jpg", warna: "#e3c58a",
    deskripsi: "Nangka muda dimasak manis dengan santan, disajikan bersama ayam, telur, dan krecek.",
    detail: "Hidangan ikonik Jogja yang dimasak berjam-jam dengan santan dan gula jawa hingga manis legit. Biasanya disajikan dengan nasi, ayam kampung, telur pindang, tahu/tempe bacem, dan sambal krecek. Ada versi gudeg kering (tahan lama untuk oleh-oleh) dan gudeg basah.",
    rekomendasi: [
      { nama: "Gudeg Yu Djum", area: "Karangasem / Jl. Kaliurang, Sleman" },
      { nama: "Gudeg Wijilan", area: "Kawasan Wijilan, dekat Keraton" },
      { nama: "Gudeg Bu Tjitro", area: "Kota Yogyakarta" }
    ]
  },
  {
    nama: "Bakpia Pathok", foto: "img/kuliner/bakpia.jpg", warna: "#e3c58a",
    deskripsi: "Kue isi kacang hijau atau aneka rasa; oleh-oleh klasik dari Pathuk.",
    detail: "Kue kecil berkulit lembut berisi kacang hijau, yang kini juga hadir dalam rasa cokelat, keju, dan lainnya. Kampung Pathuk di dekat Malioboro adalah sentra bakpia, dan banyak toko menyediakan versi basah (dibeli hangat) maupun kering.",
    rekomendasi: [
      { nama: "Bakpia Pathok 25", area: "Kawasan Pathuk, dekat Malioboro" },
      { nama: "Bakpia Pathok 75", area: "Kawasan Pathuk, dekat Malioboro" },
      { nama: "Bakpia Kurnia Sari", area: "Kota Yogyakarta" }
    ]
  },
  {
    nama: "Sate Klathak", foto: "img/kuliner/sate-klathak.jpg", warna: "#e3c58a",
    deskripsi: "Sate kambing yang ditusuk jeruji besi, bumbu sederhana garam.",
    detail: "Sate kambing muda yang ditusuk jeruji sepeda dan dibumbui garam saja, lalu dibakar hingga harum. Jeruji besi membantu panas merambat ke dalam daging. Biasanya dimakan dengan kuah gulai atau tongseng.",
    rekomendasi: [
      { nama: "Sate Klathak Pak Pong", area: "Jl. Imogiri Timur, Bantul" },
      { nama: "Sate Klathak Pak Bari", area: "Jl. Imogiri Timur, Bantul" },
      { nama: "Sate Klathak Pak Jupaini", area: "Yogyakarta" }
    ]
  },
  {
    nama: "Kopi Joss", foto: "img/kuliner/kopi-joss.jpg", warna: "#e3c58a",
    deskripsi: "Kopi dengan arang membara yang dicelupkan; ikon angkringan Jogja.",
    detail: "Kopi hitam yang dicelupi arang panas hingga berbunyi \"joss\". Banyak yang percaya arang meredakan rasa asam kopi. Cocok dinikmati malam hari sambil duduk lesehan di angkringan.",
    rekomendasi: [
      { nama: "Angkringan Lik Man", area: "Dekat Stasiun Tugu" },
      { nama: "Angkringan sekitar Stasiun Tugu", area: "Jl. Wongsodirjan & sekitarnya" }
    ]
  },
  {
    nama: "Angkringan", foto: "img/kuliner/angkringan.jpg", warna: "#e3c58a",
    deskripsi: "Warung kaki lima dengan nasi kucing, gorengan, dan sate-satean murah meriah.",
    detail: "Warung gerobak yang buka sore hingga larut malam. Menunya nasi kucing (porsi kecil), aneka sate (usus, telur puyuh, bakso bakar), gorengan, dan teh/jahe panas. Suasananya santai dan ramah di kantong.",
    rekomendasi: [
      { nama: "Angkringan Lik Man", area: "Dekat Stasiun Tugu" },
      { nama: "Angkringan di Malioboro", area: "Sepanjang Jl. Malioboro (malam hari)" }
    ]
  },
  {
    nama: "Es Dawet / Wedang Ronde", foto: "img/kuliner/es-dawet.jpg", warna: "#e3c58a",
    deskripsi: "Minuman dan jajanan tradisional penyegar atau penghangat.",
    detail: "Es dawet berisi cendol, santan, dan gula jawa yang menyegarkan di siang hari. Wedang ronde adalah kuah jahe hangat berisi bola ketan isi kacang, pas untuk malam yang dingin.",
    rekomendasi: [
      { nama: "Wedang ronde di sekitar Malioboro", area: "Pedagang malam hari" },
      { nama: "Es dawet di Pasar Beringharjo", area: "Dekat Malioboro" }
    ]
  }
];

const ITINERARY = {
  "1 Hari": [
    { judul: "Wisata Kota", item: [
      ["Pagi", "Sarapan gudeg, lalu Keraton Yogyakarta"],
      ["Siang", "Taman Sari dan makan siang di sekitar"],
      ["Sore", "Belanja di Malioboro"],
      ["Malam", "Jajan angkringan dan kopi joss"]
    ]}
  ],
  "2 Hari": [
    { judul: "Hari 1 – Budaya", item: [
      ["Pagi", "Keraton Yogyakarta & Taman Sari"],
      ["Siang", "Kuliner: sate klathak / gudeg"],
      ["Sore", "Malioboro, beli oleh-oleh"]
    ]},
    { judul: "Hari 2 – Candi & Pantai", item: [
      ["Pagi", "Hutan Pinus Mangunan"],
      ["Siang", "Candi Prambanan"],
      ["Sore", "Sunset di Pantai Parangtritis"]
    ]}
  ],
  "3 Hari": [
    { judul: "Hari 1 – Kota", item: [
      ["Pagi", "Keraton & Taman Sari"],
      ["Sore", "Malioboro"]
    ]},
    { judul: "Hari 2 – Alam", item: [
      ["Pagi", "Kaliurang / Lereng Merapi"],
      ["Siang", "Museum Ullen Sentalu"],
      ["Sore", "Candi Prambanan"]
    ]},
    { judul: "Hari 3 – Pantai", item: [
      ["Pagi", "Berangkat ke Gunungkidul"],
      ["Siang", "Pantai Indrayanti & seafood"],
      ["Sore", "Kembali via Parangtritis untuk sunset"]
    ]}
  ]
};

const TIPS = [
  { emoji: "📅", judul: "Waktu Terbaik", teks: "Musim kemarau (sekitar Mei–Oktober) umumnya lebih nyaman. Hindari libur panjang jika ingin suasana tenang." },
  { emoji: "🚗", judul: "Transportasi", teks: "Tersedia ojek/taksi online, sewa motor/mobil, dan TransJogja. Untuk pantai selatan, kendaraan sendiri lebih fleksibel." },
  { emoji: "👕", judul: "Etika Berpakaian", teks: "Berpakaian sopan saat mengunjungi keraton, candi, dan tempat ibadah." },
  { emoji: "💵", judul: "Pembayaran", teks: "Bawa uang tunai kecil untuk parkir, warung, dan pasar; QRIS makin banyak tersedia." },
  { emoji: "🌊", judul: "Keselamatan Pantai", teks: "Ikuti rambu dan arahan petugas karena arus pantai selatan kuat." },
  { emoji: "ℹ️", judul: "Cek Info Terbaru", teks: "Harga tiket dan jam buka bisa berubah; periksa situs/akun resmi pengelola." }
];