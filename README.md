# Meta's 24th Birthday Adventure 💗

> *A little adventure, made with lots of love.*

Website game petualangan romantis buat ulang tahun ke-24 Meta (2 Januari 2027), dibuat oleh Ilham.
Cuma HTML + CSS + JavaScript biasa. Tanpa login, tanpa database, tanpa backend, jadi gampang di-host gratis di GitHub Pages dan dibuka lewat QR Code.

---

## 1. Isi petualangannya

| Urutan | Bagian | Isi |
|---|---|---|
| Welcome | Sambutan | Animasi pembuka, "Happy 24th Birthday, Meta!", maskot + kado, pesan singkat dari Ilham |
| Level 1 | How Well Do You Remember? | Kuis pilihan ganda, skor, feedback lucu |
| Level 2 | Memory Puzzle | Cocokkan kartu, hitung langkah + waktu, 3 pilihan ukuran, bisa pakai foto sendiri |
| Level 3 | Teka-Teki Silang | TTS mini dengan petunjuk personal, papan huruf di layar |
| Level 4 | Guess Our Memories | Tebak foto polaroid + cerita di baliknya (5 slot, bisa ditambah) |
| Level 5 | Treasure Hunt | Cari 6 benda di peta mini, tiap benda membuka pesan rahasia, lalu hadiah terakhir |
| Bonus | Our Little Story | Scrapbook 5 bab + timeline hubungan |
| Bonus | 24 Reasons | 24 kartu flip berisi alasan Meta spesial |
| Finale | Final Surprise | Kado terbuka, "One Last Thing...", surat, foto spesial, pesan terakhir |

Progres: tiap level punya status **terkunci / terbuka / selesai**. Level berikutnya terbuka setelah level sebelumnya selesai.
Progres disimpan di `localStorage` HP Meta, jadi aman walau browser ditutup.
**Our Little Story** dan **24 Reasons** bisa dibuka dan dibaca lagi kapan saja dari peta setelah ditemukan.

---

## 2. Struktur folder

```
meta-birthday-adventure/
├── index.html              ← halaman utama (jangan diubah kecuali perlu)
├── birthday-data.js        ← ✏️ SEMUA isi personal ada di sini
├── README.md               ← panduan ini
├── .nojekyll               ← biar GitHub Pages menayangkan semua file apa adanya
├── assets/
│   └── images/             ← 📸 taruh foto kalian di sini
│       └── README.txt
├── css/
│   └── style.css           ← tampilan (warna, animasi, layout)
└── js/
    ├── art.js              ← ilustrasi SVG: maskot Mochi, kado, peta
    ├── core.js             ← mesin: progres, navigasi, modal, konfeti
    ├── main.js             ← titik mulai
    └── screens/
        ├── welcome.js      ← layar sambutan
        ├── map.js          ← peta perjalanan + progres
        ├── quiz.js         ← Level 1
        ├── memory.js       ← Level 2
        ├── crossword.js    ← Level 3
        ├── photos.js       ← Level 4
        ├── treasure.js     ← Level 5
        ├── story.js        ← Our Little Story
        ├── reasons.js      ← 24 Reasons
        └── final.js        ← Final Surprise
```

Kamu **cukup mengedit `birthday-data.js` dan mengisi folder `assets/images`**. File lain tidak perlu disentuh.

---

## 3. Mengganti teks dan foto

### Teks
Buka `birthday-data.js` pakai editor teks (VS Code, atau Notepad juga bisa).
Semua tulisan yang diawali **`[ISI ...]`** adalah placeholder. Ganti dengan ceritamu.
Setiap bagian punya komentar penjelasan di atasnya.

Aturan kecil biar nggak error:
- Teks harus di dalam tanda kutip `"..."`.
- Kalau teksmu mengandung tanda kutip ganda, tulis `\"` atau pakai tanda petik tunggal `'`.
- Jangan hapus koma `,` di ujung baris dan tanda kurung `{ } [ ]`.
- Nomor jawaban (`answer`) **mulai dari 0**: `0` = pilihan pertama, `1` = kedua, dst.

| Mau ubah apa | Cari bagian ini di `birthday-data.js` |
|---|---|
| Nama, tanggal lahir, pesan di welcome | `config` |
| Pertanyaan kuis & jawabannya | `quiz.questions` |
| Komentar benar/salah yang lucu | `quiz.correctLines`, `quiz.wrongLines` |
| Foto kartu memory puzzle | `memoryPuzzle.cards` (isi `photo`) |
| Kata dan petunjuk teka-teki silang | `crossword` |
| Foto + pertanyaan + cerita tebak foto | `guessMemories.photos` |
| Benda tersembunyi + pesan rahasia | `treasureHunt.objects` |
| Pesan hadiah Treasure Hunt | `treasureHunt.finalGift` |
| Bab scrapbook | `story.chapters` |
| Timeline hubungan | `timeline` |
| 24 alasan | `reasons` |
| Surat, foto spesial, pesan terakhir | `finalSurprise` |

### Foto
1. Perkecil foto (lebar ± 1000 px, di bawah 400 KB). Format `.jpg`, `.png`, atau `.webp`. (`.HEIC` dari iPhone tidak bisa tampil, ubah dulu ke `.jpg`.)
2. Masukkan ke folder `assets/images/`.
3. Tulis nama file di `birthday-data.js`, contoh: `photo: "assets/images/kenangan-1.jpg"`.
4. **Nama file harus sama persis**, termasuk huruf besar/kecil. GitHub Pages membedakan `Foto.JPG` dan `foto.jpg`.

Kalau foto belum ada atau namanya salah, otomatis muncul kotak placeholder yang menyebut nama file yang dicari. Foto yang dikosongkan (`photo: ""`) tidak ditampilkan.
Untuk Memory Puzzle, kalau `photo` kosong atau rusak, kartunya pakai emoji lucu.

Nama file bawaan: `puzzle-1..10.jpg`, `kenangan-1..5.jpg`, `story-1..3.jpg`, `spesial.jpg`.

### Menambah atau mengurangi isi
- **Soal kuis / slot foto / kartu story**: salin satu blok `{ ... }` lalu tempel dengan koma di antaranya.
- **Alasan**: jumlah alasan mengikuti isi daftar `reasons` (default 24).
- **Posisi benda treasure hunt**: atur `x` dan `y` (persen, 0 sampai 100). Gambar petanya sudah bawaan, jadi cukup geser angkanya.

### Alat bantu
- `index.html?check=1` → menampilkan jumlah teks `[ISI ...]` yang **belum diganti** (bagus buat cek terakhir).
- `index.html?unlock=all` → membuka semua level untuk pratinjau (progres tidak ikut tersimpan). Enak buat ngecek tampilan tiap level tanpa main dari awal.
- Mau ulang dari nol? Di peta ada tombol **"Ulangi petualangan dari awal"**. Pastikan kamu menekannya sebelum HP diberikan ke Meta kalau tadi kamu sempat ngetes.

---

## 4. Menjalankan secara lokal

**Cara paling gampang:** klik dua kali `index.html`. Semua level jalan karena tidak butuh server.

**Cara yang lebih rapi (disarankan):**
- **VS Code**: pasang ekstensi *Live Server*, klik kanan `index.html` → *Open with Live Server*.
- **Python** (kalau sudah terpasang): buka terminal di folder project, jalankan
  ```
  python -m http.server 8000
  ```
  lalu buka `http://localhost:8000` di browser.

**Tes di HP** (penting, karena Meta akan pakai HP): hubungkan HP dan laptop ke Wi-Fi yang sama, jalankan server di atas, lalu buka `http://IP-LAPTOP:8000` dari HP. Atau cukup tes setelah deploy (langkah 5).

Catatan: font (Fredoka, Nunito, Caveat) dimuat dari Google Fonts, jadi butuh internet. Kalau offline, website tetap jalan dengan font bawaan HP.

---

## 5. Deploy ke GitHub Pages

1. Masuk ke [github.com](https://github.com), klik **New repository**.
   - Nama contoh: `meta-birthday` (bebas, tanpa spasi).
   - Pilih **Public** (GitHub Pages gratis untuk repo public).
2. Upload semua isi folder project:
   - Di halaman repo, klik **Add file → Upload files**, lalu **seret semua file dan folder** dari dalam `meta-birthday-adventure/` (bukan folder luarnya). `index.html` harus ada di paling atas repo.
   - Pastikan folder `css`, `js`, `assets` ikut terunggah. Kalau drag-and-drop folder bermasalah, pakai **GitHub Desktop** atau Git lewat terminal.
   - Klik **Commit changes**.
3. Buka **Settings → Pages**.
   - *Source*: **Deploy from a branch**.
   - *Branch*: **main**, folder **/ (root)**, lalu **Save**.
4. Tunggu 1 sampai 3 menit. Alamat websitemu akan muncul di halaman yang sama:
   ```
   https://USERNAME-GITHUB-KAMU.github.io/meta-birthday/
   ```
5. Buka alamat itu di HP, lalu tes seluruh petualangan sekali dari awal sampai akhir.

**Update setelah deploy:** edit file di repo (atau upload ulang), commit, tunggu sebentar, lalu muat ulang dengan *hard refresh* (di HP: buka lewat tab baru atau hapus data situs).

Kalau foto tidak muncul di versi online tapi muncul di laptop, hampir pasti masalah **huruf besar/kecil nama file** atau ekstensi (`.JPG` vs `.jpg`).

---

## 6. Membuat QR Code

Yang kamu butuhkan hanya alamat websitemu dari langkah 5.

**Opsi A, tanpa instal apa-apa (Chrome di laptop):**
1. Buka alamat websitemu di Google Chrome.
2. Klik kanan di halaman → pilih **Buat Kode QR untuk halaman ini** (*Create QR code for this page*), atau klik ikon bagikan di kolom alamat.
3. Klik **Download** untuk menyimpan gambar QR.

**Opsi B:** pakai generator QR gratis seperti QRCode Monkey, atau aplikasi QR Code di Canva kalau kamu mau menaruhnya langsung di desain kartu.

**Tips cetak:**
- Ukuran minimal sekitar **3 × 3 cm** (lebih besar lebih aman), dan sisakan margin putih di sekelilingnya.
- Kontras tinggi: kode gelap di atas latar terang. Jangan pakai pink pucat untuk kodenya, kamu bisa pakai warna plum gelap supaya tetap lucu tapi terbaca.
- **Selalu tes scan** hasil cetaknya dengan HP (kalau bisa HP Meta atau yang mirip) sebelum diberikan.
- Tulis juga alamat websitenya kecil-kecil di bawah QR sebagai cadangan.

---

## 7. Checklist sebelum diberikan ke Meta 🎁

- [ ] `index.html?check=1` menampilkan **"Semua placeholder sudah diganti"**
- [ ] Semua foto muncul (tidak ada kotak placeholder bertuliskan nama file)
- [ ] Jawaban benar di tiap soal sudah sesuai (`answer` mulai dari 0)
- [ ] Sudah main dari Level 1 sampai Final di HP sendiri
- [ ] Sudah menekan **"Ulangi petualangan dari awal"** di HP yang dipakai ngetes
- [ ] QR Code sudah dicetak dan **berhasil di-scan**
- [ ] HP Meta punya internet saat pertama kali membuka

---

## 8. Kalau ada masalah

| Masalah | Kemungkinan penyebab |
|---|---|
| Halaman kosong / tulisan "Ups, ada yang error" | Ada koma atau tanda kutip hilang di `birthday-data.js`. Buka Console browser (F12) untuk melihat baris yang salah. |
| Foto tidak muncul | Nama file tidak sama persis, ekstensi beda, atau foto berformat HEIC. |
| Progres hilang | Meta membuka lewat mode **incognito/privat**, atau berpindah alamat website (progres tersimpan per alamat). |
| Level terkunci padahal sudah main | Level harus diselesaikan berurutan. Pakai `?unlock=all` untuk pratinjau. |
| TTS terlalu sulit/mudah | Ubah `clue` (petunjuk) di `crossword`. Kalau mengganti kata, huruf yang bersilangan harus tetap sama (kalau bertabrakan ada peringatan di konsol browser). |
| Perubahan tidak muncul setelah deploy | Tunggu 1 sampai 3 menit, lalu hard refresh. |

---

## 9. Catatan teknis singkat

- Tanpa framework dan tanpa proses build, jadi gampang dirawat.
- Mobile-first: dirancang untuk layar HP (dites di lebar 320 dan 390 px) dan tetap rapi di desktop.
- Animasi memakai CSS dan canvas ringan. Kalau HP Meta memakai mode "kurangi gerakan", animasi otomatis dikurangi.
- Tombol Back di Android membawa pemain kembali ke peta (bukan keluar dari website).
- Data personal tidak dikirim ke mana pun. Semuanya berjalan di browser.

Selamat ulang tahun, Meta! 💗
