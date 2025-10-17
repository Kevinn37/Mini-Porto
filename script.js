// ============================================
// FUNGSI WELCOME MESSAGE
// ============================================
// Fungsi ini dipanggil otomatis saat halaman selesai dimuat (onload di <body>)
// Menampilkan alert popup sebagai sambutan kepada pengunjung
function welcomeMessage() {
  alert("Halo! Selamat datang di Mini Portofolio Kami 🚀");
}

// ============================================
// FUNGSI UBAH TEKS (TOGGLE)
// ============================================
// Variable penanda status: false = teks asli, true = teks alternatif
let isChanged = false;

// Menyimpan teks asli
const originalText =
  "Halo! Kami berdua di sini ingin berbagi sedikit tentang diri kami. Ini adalah mini portfolio yang merangkum passion dan hobi yang kami jalani bersama - dari dunia coding yang penuh kreativitas, aksi seru di lapangan basket, hingga momen santai saat memancing.";

// Menyimpan teks alternatif / pengganti
const changedText =
  "Ngoding itu kayak main puzzle, satisfying banget kalau berhasil. Basket buat gerak dan kompetisi sehat. Mancing? Itu momen kami buat slow down, duduk sambil ngobrol atau diem aja nikmatin suasana. Beda-beda tapi semuanya penting buat kami.";

// Fungsi untuk toggle (ganti bolak-balik) antara dua teks
// Dipanggil saat tombol "Ubah Pesan" diklik
function ubahTeks() {
  // Ambil elemen paragraf berdasarkan ID
  const paragraf = document.getElementById("paragraf");

  // Cek status: jika belum diubah (false)
  if (!isChanged) {
    paragraf.innerHTML = changedText; // Ganti ke teks casual
    isChanged = true; // Ubah status jadi true
  } else {
    // Jika sudah diubah (true), kembalikan ke teks asli
    paragraf.innerHTML = originalText;
    isChanged = false; // Ubah status jadi false
  }
}

// ============================================
// DATA HOBI UNTUK MODAL
// ============================================
// Object yang menyimpan detail lengkap setiap hobi
// Key (1, 2, 3) digunakan sebagai ID untuk mengakses data
// Setiap hobi punya: img (path gambar), title (judul), desc (deskripsi lengkap)
const hobiData = {
  1: {
    img: "images/basketball.jpg",
    title: "Basketball",
    desc: "Basket bukan sekadar hobi, tapi passion yang mengalir di setiap dribble dan tembakan. Di lapangan, kamu belajar tentang kerja keras, kegagalan, dan bangkit lagi. Setiap keringat yang jatuh adalah bukti dedikasi, setiap bola yang masuk adalah hasil dari ribuan latihan. Basket mengajarkan bahwa untuk menjadi hebat, kamu harus konsisten dan pantang menyerah. Jadikan lapangan sebagai rumah kedua, dan bola sebagai sahabat terbaikmu.",
  },
  2: {
    img: "images/coding.jpg",
    title: "Coding",
    desc: "Coding adalah seni menulis solusi dengan bahasa yang dipahami mesin. Setiap baris kode adalah puzzle yang menantang logika dan kreativitas. Di balik layar yang gelap dengan teks berwarna-warni, ada kepuasan luar biasa saat program akhirnya berjalan sempurna. Hobi ini mengajarkan kesabaran, problem solving, dan cara berpikir sistematis. Dari debugging yang menjengkelkan hingga eureka moment saat menemukan solusi, coding adalah perjalanan tanpa akhir yang selalu menawarkan sesuatu yang baru untuk dipelajari.",
  },
  3: {
    img: "images/mancing.jpg",
    title: "Mancing",
    desc: "Mancing bukan hanya tentang menangkap ikan, tapi tentang menemukan ketenangan di tengah hiruk pikuk kehidupan. Duduk di tepi sungai atau laut dengan senar terulur, kamu belajar arti kesabaran yang sesungguhnya. Suara air yang mengalir, angin sepoi-sepoi, dan matahari terbit atau terbenam menjadi teman terbaik. Hobi ini mengajarkan bahwa tidak semua hal perlu terburu-buru. Kadang hasil tangkapan besar, kadang pulang dengan tangan kosong, tapi kedamaian yang didapat selalu sama berharganya. Mancing adalah meditasi dengan umpan.",
  },
};

// ============================================
// FUNGSI BUKA MODAL
// ============================================
// Dipanggil saat user klik salah satu card hobi
// Parameter 'id' menentukan hobi mana yang akan ditampilkan (1, 2, atau 3)
function openModal(id) {
  // Tampilkan modal dengan mengubah display menjadi flex
  // Flex digunakan agar modal content bisa di-center secara horizontal & vertikal
  document.getElementById("modal").style.display = "flex";

  // Isi gambar modal dengan data dari hobiData sesuai ID
  document.getElementById("modal-img").src = hobiData[id].img;

  // Isi judul modal dengan data dari hobiData sesuai ID
  document.getElementById("modal-title").innerText = hobiData[id].title;

  // Isi deskripsi modal dengan data dari hobiData sesuai ID
  document.getElementById("modal-desc").innerText = hobiData[id].desc;
}

// ============================================
// FUNGSI TUTUP MODAL
// ============================================
// Dipanggil saat user klik tombol × atau klik di luar modal content
function closeModal() {
  // Sembunyikan modal dengan mengubah display menjadi none
  document.getElementById("modal").style.display = "none";
}

// ============================================
// EVENT LISTENER: TUTUP MODAL SAAT KLIK OVERLAY
// ============================================
// window.onclick = event listener global untuk semua klik di window
// Fungsi ini berjalan setiap kali user klik di mana saja di halaman
window.onclick = function (event) {
  // Ambil elemen modal
  const modal = document.getElementById("modal");

  // Cek apakah yang diklik adalah overlay modal itu sendiri
  // Bukan elemen di dalamnya (modal-content, gambar, teks, dll)
  // event.target = elemen yang benar-benar diklik
  if (event.target == modal) {
    // Jika yang diklik adalah overlay gelap, tutup modal
    closeModal();
  }
  // Jika yang diklik adalah elemen di dalam modal, tidak terjadi apa-apa
};

// ============================================
// EVENT LISTENER: FORM KONTAK
// ============================================
// Menangani submit form kontak tanpa reload halaman
// Tangkap elemen form berdasarkan ID-nya
// Pastikan ID di HTML sama persis dengan yang ada di sini (case-sensitive)
document.getElementById("ContactForm").addEventListener("submit", function (e) {
  // e.preventDefault() = mencegah behavior default form submit
  // Default form submit akan me-reload halaman setelah dikirim.
  // Kita cegah agar pengiriman bisa dilakukan lewat JavaScript (tanpa reload).
  e.preventDefault();

  // Buat objek FormData dari form ini
  // Objek ini otomatis mengambil semua input (nama, email, pesan, dll)
  const formData = new FormData(this);

  // Kirim data ke Formspree menggunakan metode fetch (AJAX)
  // fetch() memungkinkan kita mengirim data tanpa me-reload halaman
  fetch(this.action, {
    method: this.method, // Gunakan metode pengiriman yang sudah ditulis di HTML (POST)
    body: formData, // Kirim seluruh data input yang ada di form
    headers: { Accept: "application/json" }, // Minta respon dalam format JSON
  })
    // Tangani respon dari Formspree
    .then((response) => {
      // Jika respon berhasil (status 200 OK)
      if (response.ok) {
        // Tampilkan notifikasi sukses kepada pengguna
        alert("Pesanmu sudah terkirim ✅ Terima kasih!");

        // this.reset() = kosongkan semua input form
        // 'this' merujuk pada form yang sedang aktif
        this.reset();
      } else {
        // Jika server mengembalikan error (misalnya format salah)
        alert("Terjadi kesalahan saat mengirim pesan 😞 Coba lagi ya!");
      }
    })

    // Tangani error jika gagal terhubung ke server (misalnya jaringan mati)
    .catch(() => {
      alert("Koneksi error 😕 Periksa jaringan internetmu dan coba lagi.");
    });
});

// ============================================
// SMOOTH SCROLL UNTUK NAVBAR
// ============================================
// querySelectorAll mengambil semua link (<a>) di dalam <nav>
// forEach = loop untuk setiap link
document.querySelectorAll("nav a").forEach((anchor) => {
  // Tambahkan event listener click untuk setiap link
  anchor.addEventListener("click", function (e) {
    // Cegah behavior default link (jump langsung ke section)
    e.preventDefault();

    // this.getAttribute("href") = ambil nilai href dari link yang diklik
    // Misalnya: "#profil", "#hobi", "#kontak"
    // document.querySelector(...) = cari elemen dengan ID tersebut
    // scrollIntoView = scroll ke elemen tersebut
    // behavior: "smooth" = animasi scroll yang halus, bukan instant jump
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth",
    });
  });
});

// ============================================
// HAMBURGER MENU TOGGLE (MOBILE)
// ============================================
// Ambil elemen tombol hamburger (icon 3 garis)
const hamburger = document.querySelector(".hamburger");

// Ambil elemen menu navigasi (<ul> yang berisi list menu)
const navMenu = document.querySelector("nav ul");

// Tambahkan event listener click pada hamburger
hamburger.addEventListener("click", () => {
  // classList.toggle("active") = tambah class "active" jika belum ada,
  // hapus class "active" jika sudah ada
  // Class "active" biasanya di CSS mengatur tampilan menu mobile:
  // - display: block (tampilkan menu)
  // - display: none (sembunyikan menu)
  navMenu.classList.toggle("active");
});
