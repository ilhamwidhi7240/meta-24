/* =====================================================================
   birthday-data.js  —  SEMUA ISI PERSONAL ADA DI SINI
   =====================================================================

   Cuma file ini yang perlu kamu edit untuk mengubah teks, foto, dan
   pertanyaan. Kamu tidak perlu menyentuh file lain.

   CARA BACA FILE INI
   - Teks dalam tanda kutip "..." adalah isi yang bisa kamu ganti.
   - Tulisan yang diawali [ISI ...] adalah PLACEHOLDER. Ganti semuanya
     dengan ceritamu sendiri sebelum website dibagikan.
   - Jangan hapus tanda koma (,) di ujung baris dan jangan hapus tanda
     kurung { } [ ]. Kalau website tiba-tiba kosong, biasanya ada koma
     atau kutip yang hilang. Buka Console browser (F12) untuk lihat errornya.

   CARA MENGGANTI FOTO
   1. Taruh foto di folder  assets/images/
   2. Tulis nama filenya di sini, contoh:  "assets/images/awalkenalan2.jpg"
   3. Nama file HARUS sama persis, termasuk huruf besar/kecil
      (GitHub Pages membedakan "Foto.JPG" dan "foto.jpg").
   Kalau foto belum ada, otomatis tampil kotak placeholder yang
   menunjukkan nama file yang harus kamu taruh.
   Tips: perkecil foto dulu (lebar sekitar 1000 px, di bawah 400 KB)
   supaya website cepat dibuka lewat data seluler.
   ===================================================================== */

window.BIRTHDAY_DATA = {

  /* ===================================================================
     1. PENGATURAN UMUM + WELCOME SCREEN
     =================================================================== */
  config: {
    projectTitle: "Meta's 24th Birthday Adventure",
    tagline: "A little adventure, made with lots of love.",

    playerName: "Meta",
    creatorName: "Ilham",

    birthday: "2027-01-02",     // format TAHUN-BULAN-TANGGAL
    age: 24,

    // Kunci penyimpanan progres di HP Meta. Ganti angka v1 -> v2 kalau
    // kamu mau semua orang mulai dari nol lagi setelah update besar.
    storageKey: "meta24-adventure-progress-v1",

    welcome: {
      headline: "Happy 24th Birthday, Meta!",
      message:
        "Hai Sayang! Aku bikin ini khusus buat kamu. " +
        "Isinya potongan cerita kita, beberapa game kecil, dan satu kejutan di akhir. " +
        "Mainnya santai aja ya, nggak usah buru-buru.",
      signature: "Ilham"
    }
  },

  /* ===================================================================
     2. LEVEL 1 — HOW WELL DO YOU REMEMBER? (kuis pilihan ganda)
     ===================================================================
     Tiap pertanyaan:
       question : teks pertanyaan
       options  : daftar pilihan (isi 2 sampai 5 pilihan)
       answer   : nomor jawaban yang benar, MULAI DARI 0
                  (0 = pilihan pertama, 1 = kedua, 2 = ketiga, dst.)
       correctFeedback / wrongFeedback : (opsional) komentar khusus untuk
                  pertanyaan ini. Kalau dikosongkan, dipilih acak dari
                  daftar "correctLines" / "wrongLines" di bawah.
     Tambah pertanyaan dengan menyalin satu blok { ... } lalu beri koma.
     =================================================================== */
  quiz: {
    shuffleOptions: true,    // true = urutan pilihan diacak tiap main

    questions: [
      {
        question: "Dari mana awalnya kita saling mengenal?",
        options: ["Dari Merpati Putih", "Dari satu kelas kuliah", "Dari teman satu organisasi kampus", "Dari acara keluarga"],
        answer: 0,
        correctFeedback: "Iya, dari Merpati Putih. Siapa sangka ya. 🥹"
      },
      {
        question: "Di kegiatan apa kita juga punya cerita bersama?",
        options: ["Pencak silat Merpati Putih", "Paduan suara", "Klub fotografi", "Pramuka"],
        answer: 0,
        correctFeedback: "Betul. Dari situ cerita kita jalan. 💙"
      },
      {
        question: "Tanggal berapa kita resmi memulai cerita sebagai pasangan?",
        options: ["12 November 2024", "12 Oktober 2024", "11 November 2024", "12 Desember 2024"],
        answer: 0,
        correctFeedback: "12 November 2024. Tanggal yang nggak bakal aku lupa. 💙"
      },
      {
        question: "Tanggal berapa ulang tahun Meta?",
        options: ["2 Januari", "1 Januari", "2 Februari", "12 Januari"],
        answer: 0,
        correctFeedback: "Yap. Gara-gara tanggal ini aku bikin semua ini. 🎂"
      },
      {
        question: "Apa panggilan yang biasa Ilham gunakan untuk Meta?",
        options: ["Sayang", "Cantik", "Dek", "Bund"],
        answer: 0,
        correctFeedback: "Hehe iya, Sayang. Cuma itu aja udah cukup. ❤️"
      }
    ],

    // Komentar acak kalau jawaban benar / salah (boleh ditambah atau diubah)
    correctLines: [
      "Yeay, kamu masih inget! 🥰",
      "Bener! Aku seneng kamu inget. 💙",
      "Tepat banget, Meta! Satu hati buat kamu. ✨"
    ],
    wrongLines: [
      "Hehe, lupa ya? Nggak apa-apa, kita bikin kenangan baru. 💕",
      "Belum pas, tapi kamu tetep favoritku kok. 🌷",
      "Yah, meleset. Lanjut yuk, masih banyak."
    ],

    // Komentar di akhir kuis, tergantung persentase jawaban benar
    resultLines: {
      high: "Wah, ingetanmu bagus banget. Kamu simpen semuanya ya 🥹",
      mid:  "Lumayan! Masih ada yang bisa kita ulang bareng 💞",
      low:  "Nggak apa-apa lupa, nanti kita bikin yang baru lagi 🌷"
    }
  },

  /* ===================================================================
     3. LEVEL 2 — MEMORY PUZZLE (mencocokkan kartu)
     ===================================================================
     Tiap kartu = satu PASANGAN gambar.
       emoji : gambar default kalau belum ada foto
       label : (opsional) tulisan kecil di bawah gambar
       photo : (opsional) foto kalian, contoh "assets/images/puzzle-1.jpg"
               Kalau diisi dan filenya ada, foto dipakai menggantikan emoji.
               Kalau filenya tidak ketemu, otomatis kembali ke emoji.
     Foto kotak (1:1) paling cocok. Isi minimal sebanyak pasangan terbesar
     di "sizes" (default 10).
     =================================================================== */
  memoryPuzzle: {
    sizes: [
      { label: "Mudah",  pairs: 6  },    // 12 kartu
      { label: "Sedang", pairs: 8  },    // 16 kartu
      { label: "Susah",  pairs: 10 }     // 20 kartu
    ],
    defaultSize: 0,                      // 0 = "Mudah" terpilih duluan

    cards: [
      { emoji: "💗", label: "Awal cerita", photo: "assets/images/awalpacaran2.jpg" },
      { emoji: "🥋", label: "Merpati Putih", photo: "assets/images/awalkenalan2.jpg" },
      { emoji: "🌸", label: "Meta", photo: "assets/images/makan12.jpg" },
      { emoji: "💌", label: "Kenangan", photo: "assets/images/jalan3.jpg" },
      { emoji: "✨", label: "Petualangan", photo: "assets/images/olahraga2.jpg" },
      { emoji: "🎂", label: "Hari spesial", photo: "assets/images/selamat-ulang-tahun.jpg" },
      { emoji: "🧸", label: "Momen lucu", photo: "assets/images/random3.jpg" },
      { emoji: "🌈", label: "Hari bersama", photo: "assets/images/mieayam1.jpg" },
      { emoji: "🤍", label: "Kita", photo: "assets/images/jalan4.jpg" },
      { emoji: "🎀", label: "Cerita baru", photo: "assets/images/fotoutamakejutan.jpg" }
    ]
  },

  /* ===================================================================
     VIDEO DI BAWAH PETA (hapus blok ini kalau tidak mau ada video)
     Taruh file di assets/video/timelapse-cross-stitch.mp4
     =================================================================== */
  video: {
    youtube: "https://youtu.be/ALx_a4oaiMo",   /* isi link YouTube "Tidak publik" di sini kalau videonya besar; kalau diisi, src di bawah diabaikan */
    src: "assets/video/timelapse-cross-stitch.mp4",
    poster: "",
    title: "Timelapse cross stitch",
    text: "Ini prosesnya dari awal sampai jadi. Dijahit pelan-pelan, satu silang demi satu silang."
  },

  /* ===================================================================
     4. LEVEL 3 — TEKA-TEKI SILANG
     =================================================================== */
  crossword: {
    title: "Teka-Teki Silang",
    intro: "Isi teka-teki silang ini. Hampir semua jawabannya tentang kita.",

    // Tiap kata: answer (huruf besar tanpa spasi), row & col (posisi huruf pertama, mulai dari 0),
    // dir: "A" = mendatar, "D" = menurun, clue = petunjuk.
    // Kalau mengubah kata, pastikan huruf yang saling bersilangan sama. Kalau bertabrakan,
    // ada peringatan di konsol browser.
    words: [
      { answer: "NOVEMBER", row: 0, col: 3, dir: "A", clue: "Bulan ke-(3² + 2) dalam setahun; di bulan ini kita saling mengaku suka" },
      { answer: "META", row: 0, col: 7, dir: "D", clue: "Namamu; anagramnya TEMA" },
      { answer: "VEKTOR", row: 1, col: 2, dir: "D", clue: "Besaran yang punya nilai sekaligus arah" },
      { answer: "ILHAM", row: 2, col: 0, dir: "D", clue: "Namaku; anagramnya LIMAH" },
      { answer: "SILAT", row: 3, col: 4, dir: "A", clue: "Olahraga bela diri yang punya kategori tanding, tunggal, ganda, dan regu" },
      { answer: "LIMIT", row: 3, col: 6, dir: "D", clue: "Nilai yang didekati fungsi saat x mendekati suatu titik" },
      { answer: "KUCING", row: 3, col: 10, dir: "D", clue: "Hewan berkumis yang katanya punya 9 nyawa dan tidur sekitar 16 jam sehari" },
      { answer: "MATRIKS", row: 5, col: 4, dir: "D", clue: "Susunan bilangan baris-kolom yang punya determinan" },
      { answer: "MERPATI", row: 6, col: 0, dir: "A", clue: "Burung pembawa pesan zaman dulu, juga lambang perguruan tempat kita bertemu" },
      { answer: "TAHUN", row: 7, col: 6, dir: "A", clue: "Satuan waktu; 1 ... kabisat punya 366 hari" },
      { answer: "CAPIBARA", row: 9, col: 1, dir: "A", clue: "Pengerat terbesar di dunia yang suka berendam dan dijuluki \"raja santai\"" },
      { answer: "SAYANG", row: 11, col: 4, dir: "A", clue: "Dalam bahasa Inggris \"darling\"; panggilanku buat kamu" }
    ],

    reveal: "Semua kata itu cerita kita. Dan masih banyak kata lain yang pengen kutulis bareng kamu. 💙",
    finishLine: "Semua kata terisi. Kamu memang jago teka-teki 💙"
  },

  /* ===================================================================
     5. LEVEL 4 — GUESS OUR MEMORIES (tebak foto kenangan)
     ===================================================================
     Tiap slot = satu foto + satu pertanyaan. Minimal 5, boleh lebih.
       photo   : file foto di assets/images/
       caption : tulisan di bawah polaroid (jangan bocorkan jawabannya)
       question: pertanyaan tentang foto itu
       options : pilihan jawaban
       answer  : nomor jawaban benar, MULAI DARI 0
       story   : cerita singkat yang muncul setelah Meta menjawab
     =================================================================== */
  guessMemories: {
    photos: [
      {
        photo: "assets/images/awalkenalan3.jpg",
        caption: "Waktu kita baru kenal 🥋",
        question: "Kita pertama kenal lewat apa?",
        options: ["Merpati Putih", "Satu kelas kuliah", "Teman satu kos", "Acara kampus"],
        answer: 0,
        story: "Iya, dari Merpati Putih. Waktu itu aku belum kepikiran bakal sedekat ini sama kamu."
      },
      {
        photo: "assets/images/awalpacaran2.jpg",
        caption: "Awal-awal kita jadian",
        question: "Tanggal berapa kita resmi jadian?",
        options: ["12 November 2024", "12 Oktober 2024", "11 November 2024", "12 Desember 2024"],
        answer: 0,
        story: "12 November 2024. Hari kita akhirnya saling mengakui perasaan, dan ternyata kita sama-sama suka. ❤️"
      },
      {
        photo: "assets/images/jalan3.jpg",
        caption: "Jalan bareng, seperti biasa",
        question: "Kalau lagi jalan bareng kamu, aku paling suka apa?",
        options: ["Nyobain hal-hal baru bareng kamu", "Diem-dieman sepanjang jalan", "Cuma foto-foto", "Pulang cepet"],
        answer: 0,
        story: "Jujur, hampir semua hal jadi seru kalau sama kamu. Apalagi pas nyobain hal baru."
      },
      {
        photo: "assets/images/makan12.jpg",
        caption: "Makan dulu, baru cerita",
        question: "Makan bareng kayak gini, yang bikin enak apa?",
        options: ["Ada kamu di depanku", "Menunya mahal", "Tempatnya terkenal", "Porsinya banyak"],
        answer: 0,
        story: "Makanannya biasa aja pun, kalau makannya sama kamu jadi enak."
      },
      {
        photo: "assets/images/olahraga2.jpg",
        caption: "Satu lagi hari bareng kamu",
        question: "Habis ini, aku pengen ngumpulin apa lagi bareng kamu?",
        options: ["Cerita dan pengalaman baru", "Piala", "Barang mahal", "Followers"],
        answer: 0,
        story: "Masih banyak yang pengen aku coba bareng kamu. Kita bikin lagi ya."
      }
    ],

    correctLines: [
      "Bener! Kamu inget semuanya 🥹",
      "Tepat! Ingetanmu kuat banget 💕",
      "Yeay! Satu kenangan selamat ✨"
    ],
    wrongLines: [
      "Hampir! Ini jawabannya 👇",
      "Ups, belum tepat. Nih ceritanya 👇",
      "Nggak apa-apa, aku ceritain ya 👇"
    ]
  },

  /* ===================================================================
     6. LEVEL 5 — TREASURE HUNT (cari benda tersembunyi)
     ===================================================================
     Ilustrasi dunia kecilnya sudah dibuat di dalam website. Kamu cukup
     mengatur benda apa yang disembunyikan dan pesan rahasianya.
       emoji   : bentuk benda
       name    : nama benda (tampil di daftar yang harus dicari)
       x, y    : posisi benda di peta, dalam persen.
                 x: 0 = tepi kiri, 100 = tepi kanan
                 y: 0 = tepi atas, 100 = tepi bawah
       hint    : petunjuk saat tombol "Petunjuk" ditekan
       message : PESAN RAHASIA yang terbuka saat benda ditemukan
     Posisi bawaan sudah disesuaikan dengan gambar petanya. Kalau kamu
     ubah x/y, pastikan benda tidak tertutup tombol lain.
     =================================================================== */
  treasureHunt: {
    objects: [
      {
        id: "key", emoji: "🔑", name: "Kunci kecil",
        x: 27, y: 69,
        hint: "Coba lihat di dekat akar pohon sakura.",
        message: "Kadang hal kecil yang bikin hari jadi bagus. Buatku, salah satunya ya kenal sama kamu."
      },
      {
        id: "star", emoji: "⭐", name: "Bintang",
        x: 60, y: 24,
        hint: "Ada yang berkilau di dalam awan.",
        message: "Kamu nggak harus selalu bersinar kok. Di hari biasa pun, ada kamu udah cukup buatku."
      },
      {
        id: "heart", emoji: "💗", name: "Hati mungil",
        x: 55, y: 82,
        hint: "Mungkin ada yang tenggelam di kolam…",
        message: "Kalau lagi capek atau harinya berat, inget ya, kamu nggak sendirian. Ada aku."
      },
      {
        id: "letter", emoji: "💌", name: "Surat cinta",
        x: 90, y: 66,
        hint: "Cek kotak surat di dekat rumah.",
        message: "Banyak hal yang kadang susah kusampaikan langsung. Semoga lewat sini kamu bisa baca maksudku."
      },
      {
        id: "ribbon", emoji: "🎀", name: "Pita",
        x: 42, y: 73,
        hint: "Dekat papan penunjuk jalan.",
        message: "Cuma pita kecil, tapi kalau dikasih dengan tulus, tetep rasanya kayak hadiah."
      },
      {
        id: "teddy", emoji: "🧸", name: "Boneka beruang",
        x: 17, y: 91,
        hint: "Dia sembunyi di antara bunga-bunga.",
        message: "Di umur 24 ini, jangan lupa ketawa, istirahat, dan jadi diri kamu sendiri ya."
      }
    ],

    // Hadiah terakhir yang terbuka setelah SEMUA benda ditemukan
    finalGift: {
      title: "Hadiah kecil untukmu",
      emoji: "🎁",
      message: "Wah, semuanya ketemu! Tapi hadiah yang paling aku mau bukan yang ada di peta ini. Aku cuma pengen terus bikin cerita bareng kamu."
    }
  },

  /* ===================================================================
     7. OUR LITTLE STORY (scrapbook digital)
     ===================================================================
     Ada 5 bab. Tiap bab punya "entries" (kartu kenangan). Tambah/kurangi
     kartu sesukamu. Tiap kartu:
       date  : tanggal / waktu (teks bebas, contoh "14 Februari 2024")
       title : judul kenangan
       text  : cerita singkat
       photo : (opsional) foto. Kosongkan ""  kalau tidak pakai foto.
     Bab "Our Journey" mengambil isinya dari daftar "timeline" di bawah.
     =================================================================== */
  story: {
    chapters: [
      {
        id: "started", emoji: "🌱", title: "How It Started",
        intro: "Awalnya biasa aja, tapi ternyata jadi cerita yang berarti banget buatku.",
        entries: [
          {
            date: "Awal kenal",
            title: "Kita ketemu lewat Merpati Putih",
            text: "Dari Merpati Putih kita pertama kali kenal. Waktu itu aku belum kepikiran kalau ini bakal jadi awal dari sesuatu yang sepenting ini.",
            photo: "assets/images/awalkenalan3.jpg"
          },
          {
            date: "12 November 2024",
            title: "Hari kita resmi jadian",
            text: "Sejak hari itu, aku jadi lebih sering nungguin ngobrol sama kamu, ketemu kamu, dan nyobain hal baru bareng kamu. Makasih ya, Sayang, udah mau mulai ini sama aku.",
            photo: "assets/images/awalpacaran2.jpg"
          }
        ]
      },
      {
        id: "first", emoji: "📸", title: "Our First Memories",
        intro: "Fotonya biasa aja sih, tapi aku suka banget semuanya.",
        entries: [
          {
            date: "Makan bareng",
            title: "Makan sama kamu itu seru",
            text: "Makan sama kamu nggak pernah cuma soal makanannya. Ada ngobrol, ada bercanda, ada foto yang kuambil diem-diem.",
            photo: "assets/images/makan12.jpg"
          },
          {
            date: "Semangkuk mie ayam",
            title: "Tempat makan favorit kita",
            text: "Tempatnya biasa, duduknya seadanya, tapi ada kamu di depanku. Itu udah cukup bikin harinya enak.",
            photo: "assets/images/mieayam1.jpg"
          },
          {
            date: "Olahraga bareng",
            title: "Gerak bareng, senyum bareng",
            text: "Aku kan pelatih silat, jadi gerak sama keringetan udah biasa. Tapi olahraga bareng kamu rasanya beda, lebih seru.",
            photo: "assets/images/olahraga2.jpg"
          },
          {
            date: "Di antara tenda",
            title: "Santai di alam terbuka",
            text: "Udaranya seger, tendanya berjajar, kita berdua santai banget. Aku suka momen yang nggak ribet kayak gini.",
            photo: "assets/images/random3.jpg"
          }
        ]
      },
      {
        id: "little", emoji: "🧸", title: "Little Things I Remember",
        intro: "Hal-hal kecil dari kamu yang sering kuinget.",
        entries: [
          { date: "Obrolan kita", title: "Aku suka kalau kamu cerita", text: "Aku suka kalau kamu udah mulai cerita panjang. Hal sepele pun jadi seru kalau kamu yang cerita.", photo: "assets/images/jalan3.jpg" },
          { date: "Hal yang kusuka", title: "Kamu sayang banget sama anak kecil", text: "Kamu tuh suka banget sama anak kecil. Aku suka lihat sisi kamu yang itu, lembut banget.", photo: "" },
          { date: "Satu hal lagi", title: "Kamu pinter, serius", text: "Kamu pinter dan bisa banyak hal. Mungkin aku jarang bilang, tapi aku bangga dan kagum sama kamu.", photo: "" }
        ]
      },
      {
        id: "holiday", emoji: "🏞️", title: "Our Holiday",
        intro: "Liburan bareng kamu selalu jadi bagian yang paling kutunggu.",
        entries: [
          {
            date: "Liburan kita",
            title: "Kita, dan badak di belakang kita",
            text: "Kita foto berdua, badaknya ikut nongol di belakang. Sambil pegangan tangan, aku nggak terlalu peduli sama badaknya sih.",
            photo: "assets/images/kebunbinatang.jpg"
          },
          {
            date: "Liburan kita",
            title: "Kamu dan gunung di belakangmu",
            text: "Langitnya mendung, tapi kamu tetap senyum sambil gaya begitu. Foto ini jadi salah satu favoritku dari liburan kita.",
            photo: "assets/images/metagunung.jpg"
          },
          {
            date: "Liburan kita",
            title: "Foto berdua lewat cermin",
            text: "Fotonya mungkin nggak sempurna, tapi justru karena itu aku suka. Kita berdua, apa adanya, di tengah liburan.",
            photo: "assets/images/cermin.jpg"
          }
        ]
      },
      {
        id: "gal1", emoji: "🍜", title: "Our Makan-Makan",
        intro: "Kita ini pasangan yang paling sering ketemu di meja makan.",
        entries: [
          { date: "Makan-Makan", title: "Mie ayam, lagi", text: "Selfie berdua di warung terbuka. Kayaknya mie ayam memang tempat favorit kita.", photo: "assets/images/mieayam2.jpg" },
          { date: "Makan-Makan", title: "Meja penuh makanan", text: "Kamu duduk manis di depan makanan yang udah siap disantap.", photo: "assets/images/jalan2.jpg" },
          { date: "Makan-Makan", title: "Piring pink kamu", text: "Piringnya pink, kamu juga manis. Cocok.", photo: "assets/images/makan2.jpg" },
          { date: "Makan-Makan", title: "Makan lagi, tentu saja", text: "Kamu dan makananmu. Hubungan yang sudah teruji.", photo: "assets/images/makan4.jpg" },
          { date: "Makan-Makan", title: "Makan sambil senyum", text: "Kamu kalau makan kelihatan senang banget, dan itu menular.", photo: "assets/images/makan5.jpg" },
          { date: "Makan-Makan", title: "Satu foto, satu suapan", text: "Aku suka banget ambil foto kamu pas lagi makan. Natural, nggak dibuat-buat.", photo: "assets/images/makan6.jpg" },
          { date: "Makan-Makan", title: "Pesenan kita datang", text: "Foto ini artinya satu: lapar sudah selesai.", photo: "assets/images/makan7.jpg" },
          { date: "Makan-Makan", title: "Makan bareng, selfie bareng", text: "Kita berdua nyempetin foto dulu sebelum makanannya habis.", photo: "assets/images/makan8.jpg" },
          { date: "Makan-Makan", title: "Makan siang kamu", text: "Makan siangnya kelihatan enak, tapi yang bikin aku senyum tetap kamunya.", photo: "assets/images/makan9.jpg" },
          { date: "Makan-Makan", title: "Lagi lahap", text: "Kalau kamu sudah makan, jangan diganggu. Aku tahu.", photo: "assets/images/makan10.jpg" },
          { date: "Makan-Makan", title: "Satu lagi dari meja makan", text: "Koleksi foto makan kamu banyak banget. Dan aku nggak mau berhenti nambah.", photo: "assets/images/makan11.jpg" },
          { date: "Makan-Makan", title: "Jajan di pinggir jalan", text: "Duduk santai di bangku dekat jalan, bendera merah putih di belakang.", photo: "assets/images/jajan.jpg" },
          { date: "Makan-Makan", title: "Kamu di dapur", text: "Kamu lagi masak. Aku cuma bagian nungguin dan nyicip.", photo: "assets/images/buatmakan.jpg" },
          { date: "Makan-Makan", title: "Masak lagi", text: "Kamu serius banget di dapur. Hasilnya selalu bikin aku nambah.", photo: "assets/images/buatmakan2.jpg" }
        ]
      },
      {
        id: "gal2", emoji: "😴", title: "Our Sleepy Meta",
        intro: "Kamu manis banget waktu tidur, meski kamu mungkin nggak mau tahu aku punya fotonya.",
        entries: [
          { date: "Sleepy Meta", title: "Ketiduran di meja", text: "Capek kayaknya, sampai tidurnya nggak pilih tempat.", photo: "assets/images/tidur1.jpg" },
          { date: "Sleepy Meta", title: "Tidur lagi", text: "Aku diam-diam foto, soalnya terlalu lucu kalau dilewatkan.", photo: "assets/images/tidur2.jpg" },
          { date: "Sleepy Meta", title: "Pulas banget", text: "Tenang banget mukanya. Jangan dibangunin dulu.", photo: "assets/images/tidur3.jpg" },
          { date: "Sleepy Meta", title: "Di sofa", text: "Sofa jadi tempat tidur favoritmu.", photo: "assets/images/tidur4.jpg" },
          { date: "Sleepy Meta", title: "Nyenyak", text: "Kalau kamu tidur, dunia ikut tenang.", photo: "assets/images/tidur5.jpg" },
          { date: "Sleepy Meta", title: "Masih tidur", text: "Iya, ini juga kamu lagi tidur. Aku punya banyak.", photo: "assets/images/tidur6.jpg" },
          { date: "Sleepy Meta", title: "Tidur yang terakhir", text: "Koleksi tidurmu lengkap. Kamu nggak boleh protes.", photo: "assets/images/tidur7.jpg" },
          { date: "Sleepy Meta", title: "Tidur di atas aku", text: "Kamu ketiduran bersandar padaku. Aku nggak berani gerak sama sekali.", photo: "assets/images/sakit2.jpg" },
          { date: "Sleepy Meta", title: "Lagi nggak enak badan", text: "Kamu rebahan sambil lihat kamera. Cepat sembuh ya, aku di sini.", photo: "assets/images/sakit.jpg" },
          { date: "Sleepy Meta", title: "Capek habis kegiatan", text: "Duduk di lantai dengan seragam putih. Kamu hebat sudah berjuang.", photo: "assets/images/capek.jpg" },
          { date: "Sleepy Meta", title: "Rebahan sambil pegang kamera", text: "Capek, tapi masih sempat pegang kamera. Dasar kamu.", photo: "assets/images/capek2.jpg" },
          { date: "Sleepy Meta", title: "Capek, tapi ada bubur", text: "Mukanya lelah, tapi buburnya pink. Semoga bikin kamu semangat lagi.", photo: "assets/images/capek3.jpg" }
        ]
      },
      {
        id: "gal3", emoji: "😤", title: "Our Lucu-Lucuan",
        intro: "Banyak sisi kamu yang cuma aku yang tahu, dan semuanya lucu.",
        entries: [
          { date: "Lucu-Lucuan", title: "Muka lucumu", text: "Gaya pakai baju pink sambil bikin ekspresi begitu. Aku nggak kuat.", photo: "assets/images/lucu.jpg" },
          { date: "Lucu-Lucuan", title: "Ngambek sembunyi muka", text: "Kamu ngambek sambil sembunyi. Malah makin gemas.", photo: "assets/images/marah1.jpg" },
          { date: "Lucu-Lucuan", title: "Ngambek, tapi tetap selfie", text: "Mukanya ngambek, tapi tetap mau foto bareng. Aku suka.", photo: "assets/images/marah2.jpg" },
          { date: "Lucu-Lucuan", title: "Ditutupin bantal", text: "Muka ditutup bantal. Aku tahu kamu mau diajak baikan.", photo: "assets/images/marah3.jpg" },
          { date: "Lucu-Lucuan", title: "Santai di sofa", text: "Baju oranye, duduk santai. Kamu kelihatan nyaman banget.", photo: "assets/images/random.jpg" },
          { date: "Lucu-Lucuan", title: "Selfie dekat", text: "Foto dekat yang aku suka. Kamu cantik banget dari sudut mana pun.", photo: "assets/images/random1.jpg" },
          { date: "Lucu-Lucuan", title: "Berdua di sofa", text: "Foto biasa, tapi aku suka karena kita kelihatan tenang.", photo: "assets/images/random2.jpg" },
          { date: "Lucu-Lucuan", title: "Dekat dinding tanaman", text: "Pakai hitam-hitam, di depan dinding tanaman. Gayamu bagus.", photo: "assets/images/jalan1.jpg" }
        ]
      },
      {
        id: "gal4", emoji: "🎒", title: "Our Dulu & Sekarang",
        intro: "Dari awal sampai sekarang, aku senang kita tumbuh bareng.",
        entries: [
          { date: "Dulu & Sekarang", title: "Awal kita kenal", text: "Di bawah spanduk MPLS, pakai seragam putih. Waktu itu belum kebayang kita bakal sampai sini.", photo: "assets/images/awalkenalan1.jpg" },
          { date: "Dulu & Sekarang", title: "Awal kita pacaran", text: "Selfie dekat di atas sofa merah bermotif. Awal yang manis.", photo: "assets/images/awalpacaran1.jpg" },
          { date: "Dulu & Sekarang", title: "Seragam sekolah", text: "Kita foto pakai seragam. Ada rasa nostalgia di foto ini.", photo: "assets/images/sekolah.jpg" },
          { date: "Dulu & Sekarang", title: "Pakai batik", text: "Selfie berdua pakai batik, dengan dinding hijau di belakang.", photo: "assets/images/sekolah2.jpg" },
          { date: "Dulu & Sekarang", title: "Pramuka bareng", text: "Berseragam pramuka berdua. Siap, Bu.", photo: "assets/images/pramuka.jpg" },
          { date: "Dulu & Sekarang", title: "Selfie batik", text: "Satu lagi foto berdua pakai batik. Kamu nggak berubah, tetap bikin aku senyum.", photo: "assets/images/puzzle1.jpg" },
          { date: "Dulu & Sekarang", title: "Dekat danau", text: "Pakai jaket biru, di tepi air. Anginnya adem, apalagi kalau sama kamu.", photo: "assets/images/olahraga1.jpg" }
        ]
      },
      {
        id: "journey", emoji: "🗓️", title: "Our Journey",
        intro: "Nggak harus selalu sempurna. Yang penting kita jalan terus bareng.",
        source: "timeline"
      },
      {
        id: "ahead", emoji: "🌈", title: "More Adventures Ahead",
        intro: "Halamannya masih banyak yang kosong.",
        entries: [
          { date: "Suatu hari nanti", title: "Lebih banyak tempat baru", text: "Aku pengen kita ke lebih banyak tempat baru, terus pulang bawa cerita yang bisa kita ketawain nanti.", photo: "" },
          { date: "Hari-hari biasa", title: "Lebih banyak waktu bareng", text: "Aku pengen tetep ngobrol panjang sama kamu, denger cerita kamu, ketawa bareng, dan ngelewatin hari biasa yang jadi spesial karena ada kamu.", photo: "" },
          { date: "Ke depannya", title: "Tumbuh bareng", text: "Kita belajar dengerin satu sama lain, saling dukung, dan ikut seneng kalau salah satu berhasil.", photo: "" }
        ]
      }
    ]
  },

  /* TIMELINE HUBUNGAN — tanggal yang diketahui, tanpa mengarang tanggal spesifik. */
  timeline: [
    { date: "Awal kita kenal", emoji: "🥋", title: "Berawal dari Merpati Putih", text: "Dari Merpati Putih kita pertama kali kenal. Aku nggak nyangka perkenalan itu bakal bawa aku ke orang yang sepenting kamu.", photo: "assets/images/awalkenalan3.jpg" },
    { date: "12 November 2024", emoji: "💗", title: "Hari kita resmi bareng", text: "Tanggal ini selalu punya tempat khusus buatku. Sejak hari itu kita mulai nulis cerita sebagai Ilham dan Meta, lengkap sama tawa, obrolan, dan hal-hal baru yang kita coba bareng.", photo: "assets/images/awalpacaran2.jpg" },
    { date: "Hari-hari kita", emoji: "🌈", title: "Nyobain banyak hal baru", text: "Bukan cuma satu dua momen besar yang berkesan. Hampir semua momen sama kamu ada ceritanya sendiri, apalagi pas kita nyobain hal baru bareng.", photo: "assets/images/jalan3.jpg" },
    { date: "2 Januari 2027", emoji: "🎂", title: "Meta umur 24", text: "Aku bikin petualangan kecil ini buat ngerayain kamu. Semoga tahun ke-24 ngasih kamu banyak hal baik, tawa, dan pengalaman baru. Makasih udah jadi bagian dari ceritaku.", photo: "assets/images/fotoutamakejutan.jpg" }
  ],

  /* ===================================================================
     8. 24 REASONS WHY YOU ARE SPECIAL
     =================================================================== */
  reasons: [
    "Karena lewat Merpati Putih, aku ketemu kamu.",
    "Karena 12 November 2024 jadi tanggal yang nggak mau kulupa.",
    "Karena aku suka dengerin kamu cerita, soal apa aja.",
    "Karena ngobrol sama kamu bikin hariku lebih enak.",
    "Karena kamu suka anak kecil, dan itu manis banget.",
    "Karena kamu pinter, dan aku sering kagum sendiri.",
    "Karena kamu bikin hari-hari biasa jadi lebih hidup.",
    "Karena makin lama kenal kamu, aku makin betah.",
    "Karena nyobain hal baru sama kamu selalu seru.",
    "Karena hampir semua momen sama kamu jadi kenangan buatku.",
    "Karena cerita kita ya cerita kita, nggak sama kayak orang lain.",
    "Karena nemuin hal baru bareng kamu itu menyenangkan.",
    "Karena kamu temen cerita sekaligus orang yang kusayang.",
    "Karena aku sering belajar dari caramu ngelihat sesuatu.",
    "Karena kamu apa adanya, lengkap sama semua keunikanmu.",
    "Karena aku suka denger pendapatmu.",
    "Karena nggak direncanain pun, waktu sama kamu tetep seru.",
    "Karena hal sederhana jadi spesial kalau bareng kamu.",
    "Karena sama kamu, aku jadi pengen foto lebih banyak.",
    "Karena aku pengen jadi orang yang selalu bisa kamu ajak cerita.",
    "Karena aku pengen ngedukung apa pun yang kamu impikan.",
    "Karena masih banyak hal yang pengen kucoba bareng kamu.",
    "Karena aku bersyukur kita mulai di 12 November 2024.",
    "Karena apa pun alasannya, aku tetep milih sayang sama kamu, Sayang."
  ],

  /* ===================================================================
     9. FINAL SURPRISE
     =================================================================== */
  finalSurprise: {
    openingText: "One Last Thing...",

    letter: {
      greeting: "Untuk Meta,",
      paragraphs: [
        "Selamat ulang tahun yang ke-24, Meta. ❤️ Aku bikin petualangan kecil ini biar hari spesialmu ada yang beda. Mungkin sederhana, tapi tiap bagiannya kubikin sambil mikirin kamu.",
        "Aku masih sering inget, kita pertama kenal lewat Merpati Putih. Terus 12 November 2024 kita resmi mulai jadi kita. Sejak itu banyak banget hari yang kita lewatin. Hampir semuanya berkesan buatku, apalagi pas kita nyobain hal baru bareng.",
        "Banyak yang aku suka dari kamu. Kamu suka cerita ke aku, kamu sayang banget sama anak kecil, dan aku selalu kagum sama pinternya kamu. Aku emang nggak jago ngomongin ini langsung, tapi semua itu bikin aku makin sayang. Di umur 24 ini aku cuma pengen kamu sehat, bahagia, dan berani ngejar yang kamu mau.",
        "Makasih ya udah jadi temen cerita, temen nyobain hal baru, dan orang yang bikin banyak hal terasa berarti. Aku pengen kita masih punya banyak waktu buat ketawa, jalan-jalan, dan bikin kenangan baru. Selamat menikmati harimu, Sayang. Semua ini kubikin khusus buat kamu."
      ],
      closing: "Dari aku,",
      signature: "Ilham"
    },

    specialPhoto: {
      photo: "assets/images/fotoutamakejutan.jpg",
      caption: "Satu foto dari banyak cerita kita."
    },

    lastMessage: "Selamat ulang tahun ke-24, Sayang. Semoga tahun ini isinya hal-hal baik, ngobrol panjang, ketawa, dan banyak pengalaman baru bareng aku. Aku sayang kamu. ❤️",

    finalLine: "Happy 24th Birthday, My Favorite Person."
  }
};
