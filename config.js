// ================================================================
// ✏️  CONFIG — EDIT HANYA BLOK INI UNTUK MENGUBAH KONTEN
// ================================================================
const CONFIG = {

  /* ── Meta Halaman ─────────────────────────────────────────────── */
  title       : 'Undangan Pernikahan Ahmad & Salsabila | 20 September 2025',
  description : 'Dengan penuh kebahagiaan, kami mengundang Anda hadir dalam pernikahan Ahmad Rizky Pratama & Salsabila Putri Maharani, 20 September 2025 di Jakarta Selatan.',

  /* ── Mempelai Pria ────────────────────────────────────────────── */
  groom : {
    name   : 'Ahmad Rizky Pratama',
    father : 'Bapak Hendra Pratama',
    mother : 'Ibu Dewi Rahayu',
    photo  : 'https://picsum.photos/seed/groom1/300/300',
  },

  /* ── Mempelai Wanita ──────────────────────────────────────────── */
  bride : {
    name   : 'Salsabila Putri Maharani',
    father : 'Bapak Fajar Maharani',
    mother : 'Ibu Sari Wulandari',
    photo  : 'https://picsum.photos/seed/bride1/300/300',
  },

  /* ── Ayat Al-Quran (Section Mempelai) ────────────────────────── */
  ayat : {
    text   : '"Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu istri-istri dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya."',
    source : '— QS. Ar-Rum: 21 —',
  },

  /* ── Hero Section ─────────────────────────────────────────────── */
  heroLabel : '— Dengan Memohon Ridha Allah SWT —',

  /* ── Tanggal & Acara ──────────────────────────────────────────── */
  weddingDate : '2025-09-20T11:00:00+07:00',  // ISO — untuk countdown timer
  eventDate   : 'Sabtu, 20 September 2025',    // Teks — untuk tampilan

  akad : {
    date    : 'Sabtu, 20 September 2025',
    time    : '08.00 WIB',
    venue   : 'Gedung Serbaguna Grand Ballroom',
    address : 'Jl. Sudirman No. 99, Jakarta Selatan',
    calUrl  : 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Akad+Nikah+Ahmad+%26+Salsabila&dates=20250920T010000Z/20250920T030000Z&details=Akad+Nikah+di+Gedung+Grand+Ballroom&location=Jl.+Sudirman+No.+99,+Jakarta+Selatan',
  },

  resepsi : {
    date    : 'Sabtu, 20 September 2025',
    time    : '11.00 – 14.00 WIB',
    venue   : 'Gedung Serbaguna Grand Ballroom',
    address : 'Jl. Sudirman No. 99, Jakarta Selatan',
    calUrl  : 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Resepsi+Pernikahan+Ahmad+%26+Salsabila&dates=20250920T040000Z/20250920T070000Z&details=Resepsi+di+Gedung+Grand+Ballroom&location=Jl.+Sudirman+No.+99,+Jakarta+Selatan',
  },

  /* ── Timeline Kisah Cinta ─────────────────────────────────────── */
  // side: 'right' = kartu di kanan | 'left' = kartu di kiri
  loveStory : [
    {
      year  : '2020',
      icon  : '🌱',
      title : 'Pertama Kali Bertemu',
      desc  : 'Sebuah pertemuan sederhana di acara kampus yang tak pernah kami rencanakan. Satu tatapan, satu senyum, dan dunia terasa berbeda sejak saat itu.',
      side  : 'right',
    },
    {
      year  : '2021',
      icon  : '💛',
      title : 'Resmi Bersama',
      desc  : 'Dengan keberanian dan doa, kami memutuskan untuk melangkah bersama. Dimulailah babak baru yang penuh warna dan cerita.',
      side  : 'left',
    },
    {
      year  : '2024',
      icon  : '💍',
      title : 'Lamaran',
      desc  : 'Dengan sebentuk cincin dan ribuan kata yang tak terucap, dia memintaku untuk menemaninya seumur hidup. Dan jawabanku adalah iya, untuk selamanya.',
      side  : 'right',
    },
    {
      year  : '2025',
      icon  : '🌸',
      title : 'Hari Pernikahan',
      desc  : '20 September 2025 — Hari yang paling kami tunggu. Kami resmi menjadi sepasang suami istri di hadapan Allah SWT dan orang-orang yang kami cintai.',
      side  : 'left',
    },
  ],

  /* ── Dresscode ────────────────────────────────────────────────── */
  dresscode : {
    intro  : 'Kami dengan hormat mengharapkan kehadiran Anda dengan pakaian formal atau semi-formal sesuai palet warna yang telah kami siapkan.',
    men    : {
      icon  : '👔',
      title : 'Pria',
      desc  : 'Kemeja formal atau batik lengan panjang. Jas/blazer sangat dianjurkan. Celana panjang bahan. Hindari kaos dan sandal.',
    },
    women  : {
      icon  : '👗',
      title : 'Wanita',
      desc  : 'Gaun formal, kebaya, atau dress midi. Bagi yang berhijab dianjurkan pashmina atau ciput polos. Hindari pakaian terlalu terbuka.',
    },
    colors : [
      { hex: '#C8A0A0', name: 'Dusty Rose'  },
      { hex: '#B8C4BB', name: 'Sage Green'  },
      { hex: '#D4C5A9', name: 'Champagne'   },
      { hex: '#C9A84C', name: 'Soft Gold'   },
      { hex: '#9BA5B4', name: 'Dusty Blue'  },
      { hex: '#E8D5C4', name: 'Blush Nude'  },
    ],
    avoid  : 'Putih (warna mempelai), Hitam polos, Warna neon',
  },

  /* ── Galeri Foto ──────────────────────────────────────────────── */
  // Ganti URL dengan foto asli Anda
  // thumb = ukuran kecil (tampilan grid) | full = ukuran besar (lightbox)
  gallery : [
    { thumb: 'https://picsum.photos/seed/wedding1/400/500', full: 'https://picsum.photos/seed/wedding1/800/1000', alt: 'Kenangan 1' },
    { thumb: 'https://picsum.photos/seed/wedding2/400/600', full: 'https://picsum.photos/seed/wedding2/800/1200', alt: 'Kenangan 2' },
    { thumb: 'https://picsum.photos/seed/wedding3/400/500', full: 'https://picsum.photos/seed/wedding3/800/1000', alt: 'Kenangan 3' },
    { thumb: 'https://picsum.photos/seed/wedding4/600/350', full: 'https://picsum.photos/seed/wedding4/1200/700', alt: 'Kenangan 4' },
    { thumb: 'https://picsum.photos/seed/wedding5/400/500', full: 'https://picsum.photos/seed/wedding5/800/1000', alt: 'Kenangan 5' },
    { thumb: 'https://picsum.photos/seed/wedding6/400/500', full: 'https://picsum.photos/seed/wedding6/800/1000', alt: 'Kenangan 6' },
  ],

  /* ── Lokasi ───────────────────────────────────────────────────── */
  maps : {
    venue    : 'Gedung Serbaguna Grand Ballroom',
    address  : 'Jl. Jend. Sudirman No. 99, Senayan, Jakarta Selatan, DKI Jakarta 12190',
    embedUrl : 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.3265348427!2d106.80619731476978!3d-6.208763695494066!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f1421c0b5c85%3A0x200cd88e24f7fab3!2sJl.%20Jend.%20Sudirman%2C%20Jakarta%20Selatan!5e0!3m2!1sen!2sid!4v1630000000000!5m2!1sen!2sid',
    linkUrl  : 'https://maps.google.com',
  },

  /* ── Amplop Digital (Rekening Bank) ──────────────────────────── */
  // logo: 'bca' | 'mandiri' | 'bri' | 'bni'
  banks : [
    { bank: 'BCA',     logo: 'bca',     number: '1234 5678 90',      holder: 'Ahmad Rizky Pratama'      },
    { bank: 'Mandiri', logo: 'mandiri', number: '1100 0987 6543 21', holder: 'Salsabila Putri Maharani' },
  ],

  /* ── Penutup ──────────────────────────────────────────────────── */
  closing : {
    quote       : '"Semoga pernikahan ini menjadi langkah awal yang indah menuju kehidupan yang penuh cinta, kasih, dan berkah dari Allah SWT."',
    quoteSource : '— Keluarga Besar —',
    thankText   : 'Jazakumullahu Khairan',
    thankNote   : 'Terima kasih atas doa dan kehadiran Anda',
  },

  /* ── Kontak & Media ───────────────────────────────────────────── */
  whatsapp     : '6281234567890',  // Format internasional tanpa + (contoh: 628xxxxxxxxx)
  musicUrl     : 'https://assets.mixkit.co/music/preview/mixkit-romantic-cinematic-music-piece-2770.mp3',
  rsvpDeadline : '10 September 2025',
};
// ================================================================
// ── Akhir blok CONFIG ──────────────────────────────────────────
// ================================================================