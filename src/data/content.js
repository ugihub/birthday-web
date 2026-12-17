/**
 * Pusat konfigurasi konten & aset.
 * Seluruh foto sudah dipilihkan dari `assets/photos/`.
 * Untuk lagu asli "Sal Priadi - Serta Mulia", taruh file MP3-nya di
 * `assets/audio/serta-mulia.mp3` lalu ganti `audio.src` di bawah ini.
 */
export const CONTENT = {
  couple: {
    recipientNickname: 'Sayang',
    senderName: 'Aku',
    birthdayTitle: 'Happy Birthday, Sayang!',
    subtitle: 'Sedikit tempat nyimpen cerita kita buat hari spesial kamu.',
  },
  audio: {
    src: 'assets/audio/Serta Mulia [uzKvdD2nbdI].mp4',
    trackTitle: 'Sal Priadi — Serta Mulia',
    artistLabel: 'Sal Priadi · Serta Mulia',
  },
  opener: {
    teaserHeadline: 'PSST, ADA PESAN BUAT KAMU!',
    teaserCta: 'Buka dulu',
    readyHeadline: 'SIAP LIHAT KEJUTAN KECIL DARI AKU?',
    readyYesLabel: 'SIAP DONG!',
    readyTeaseLabel: 'bentar dulu...',
    teaseMessages: [
      'eh jangan kabur',
      'pencet yang biru ajaa',
      'keburu kuenya dingin nih!',
    ],
  },
  reveal: {
    headline: 'Happy Birthday, My Love!',
    subcopy:
      'Selamat tambah umur ya. Makasih udah jadi orang yang paling sering bikin aku ketawa hal-hal receh, nemenin cari bunga malam-malam, sampai foto-foto random nggak jelas kayak gini.',
    heroPhoto: {
      src: 'assets/photos/WhatsApp Image 2026-12-17 at 09.46.57 (1).jpeg',
      caption: 'Beli bunga malam-malam naik motor berdua',
      placeholderLabel: 'Foto Berdua Utama (Hero 4:3)',
      objectPosition: 'center center',
    },
    photoboothPhotos: [
      {
        src: 'assets/photos/WhatsApp Image 2026-12-17 at 09.46.59 (1).jpeg',
        caption: 'Pose manis dulu',
        placeholderLabel: 'Photobooth #1',
        objectPosition: 'center 25%',
      },
      {
        src: 'assets/photos/WhatsApp Image 2026-12-17 at 09.46.59 (2).jpeg',
        caption: 'Yang paling aku suka',
        placeholderLabel: 'Photobooth #2',
        objectPosition: 'center 20%',
      },
      {
        src: 'assets/photos/WhatsApp Image 2026-12-17 at 09.47.00.jpeg',
        caption: 'Baru keluar aslinya',
        placeholderLabel: 'Photobooth #3',
        objectPosition: 'center 25%',
      },
    ],
  },
  hub: {
    browserLabel: 'our little corner',
    vinylPrompt: 'PUTAR PIRINGANNYA DULU',
    hintText: 'Semua kartu di sini bisa kamu buka satu per satu, pelan-pelan aja.',
  },
  letter: {
    envelopeLabel: 'BUKA AMPLOPNYA',
    greeting: 'Buat kamu yang ulang tahun,',
    paragraphs: [
      'Selamat ulang tahun ya. Semoga hari ini dan hari-hari ke depan kamu dikelilingi hal-hal yang bikin hati kamu tenang dan senang.',
      'Aku suka banget setiap momen sederhana bareng kamu: mulai dari ngopi dadakan, keliling nyari bunga di pinggir jalan, sampai ketawa-ketawa hal nggak penting tiap malem.',
      'Di umur yang baru ini, aku doain semua yang lagi kamu kejar pelan-pelan ketemu jalannya. Jangan lupa tetap jaga diri, dan kalau capek, tinggal sandaran ke aku aja.',
    ],
    signature: 'Peluk hangat dari aku ♥',
    stickyNoteTitle: 'Catetan kecil',
    stickyNoteLines: [
      '• Make a wish sebelum tiup lilin',
      '• Hari ini bebas minta jajan apa aja',
      '• Makasih udah lahir & ketemu aku',
    ],
  },
  gifts: [
    {
      id: 'gift-1',
      iconType: 'giftBouquet',
      boxLabel: 'Titipan #1',
      title: 'Peluk Lama + Bunga Tambahan',
      description: 'Kupon peluk sepuasnya tanpa timer, boleh dicairkan kapan pun kamu lagi capek.',
      badge: 'BOLEH DIPAKAI KAPAN AJA',
    },
    {
      id: 'gift-2',
      iconType: 'giftCake',
      boxLabel: 'Titipan #2',
      title: 'Traktiran Makan & Kue Favorit',
      description: 'Kamu tinggal tunjuk mau makan atau beli cake di mana, biar aku yang beresin.',
      badge: 'KHUSUS YANG ULANG TAHUN',
    },
    {
      id: 'gift-3',
      iconType: 'giftTicket',
      boxLabel: 'Titipan #3',
      title: 'Satu Hari Jalan Berdua',
      description: 'Satu hari penuh rutenya kamu yang tentuin, dari pagi sampai malam aku ikut aja.',
      badge: 'TIKET SPESIAL',
    },
  ],
  memories: {
    polaroids: [
      {
        src: 'assets/photos/WhatsApp Image 2026-12-17 at 09.46.55 (1).jpeg',
        caption: 'Cozy close-up',
        backNote: 'Dekat kayak gini aja udah cukup bikin hari aku full senyum.',
        tiltDeg: -3,
        placeholderLabel: 'Memori #1 (1:1)',
        objectPosition: 'center 25%',
      },
      {
        src: 'assets/photos/WhatsApp Image 2026-12-17 at 09.46.56 (2).jpeg',
        caption: 'Ngedate tipis-tipis',
        backNote: 'Keluar sebentar aja rasanya selalu jadi quality time kalau sama kamu.',
        tiltDeg: 2.5,
        placeholderLabel: 'Memori #2 (1:1)',
        objectPosition: 'center 18%',
      },
      {
        src: 'assets/photos/WhatsApp Image 2026-12-17 at 09.46.57.jpeg',
        caption: '4 ekspresi favorit',
        backNote: 'Mau lagi kalem, jutek, atau bercanda, semuanya lucu di mata aku.',
        tiltDeg: -2,
        placeholderLabel: 'Memori #3 (1:1)',
        objectPosition: 'center 35%',
      },
      {
        src: 'assets/photos/WhatsApp Image 2026-12-17 at 09.46.58.jpeg',
        caption: 'Ketawa malem-malem',
        backNote: 'Biar fotonya agak goyang, yang penting ketawanya beneran lepas.',
        tiltDeg: 3,
        placeholderLabel: 'Memori #4 (1:1)',
        objectPosition: 'center 30%',
      },
      {
        src: 'assets/photos/WhatsApp Image 2026-12-17 at 09.46.58 (1).jpeg',
        caption: 'Santai berdua',
        backNote: 'Nggak perlu tempat fancy, yang penting orangnya kamu.',
        tiltDeg: -1.5,
        placeholderLabel: 'Memori #5 (1:1)',
        objectPosition: 'center 25%',
      },
      {
        src: 'assets/photos/WhatsApp Image 2026-12-17 at 09.46.56 (1).jpeg',
        caption: 'Malam bawa bunga',
        backNote: 'Sengaja nyimpen foto ini biar inget manisnya malam itu.',
        tiltDeg: 2,
        placeholderLabel: 'Memori #6 (1:1)',
        objectPosition: 'center 25%',
      },
    ],
    filmstrip: [
      {
        src: 'assets/photos/WhatsApp Image 2026-12-17 at 09.46.55 (2).jpeg',
        label: '01 · Ngopi & ngobrol',
        backNote: 'Ngopi santai sambil cerita ngalor-ngidul sampai lupa jam pulang.',
        placeholderLabel: 'Filmstrip #1',
        objectPosition: 'center center',
      },
      {
        src: 'assets/photos/WhatsApp Image 2026-12-17 at 09.46.55.jpeg',
        label: '02 · Pose random malam',
        backNote: 'Tiap malam bareng kamu nggak pernah kehabisan pose aneh-aneh.',
        placeholderLabel: 'Filmstrip #2',
        objectPosition: 'center center',
      },
      {
        src: 'assets/photos/WhatsApp Image 2026-12-17 at 09.47.02.jpeg',
        label: '03 · Cantik banget di sini',
        backNote: 'Candid paling favorit, auranya tenang banget lihat kamu di foto ini.',
        placeholderLabel: 'Filmstrip #3',
        objectPosition: 'center 32%',
      },
      {
        src: 'assets/photos/WhatsApp Image 2026-12-17 at 09.46.56.jpeg',
        label: '04 · Ngumpet di balik bunga',
        backNote: 'Malam beli bunga di pinggir jalan sambil ketawa-tawa di atas motor.',
        placeholderLabel: 'Filmstrip #4',
        objectPosition: 'center 42%',
      },
    ],
  },
  finale: {
    whyILoveYouTitle: 'HAL-HAL YANG AKU SUKA DARI KAMU',
    reasons: [
      'Senyummu yang selalu bikin capekku langsung reda',
      'Cara kamu ketawa lepas pas cerita hal-hal random',
      'Sabarnya kamu ngadepin aku kalau lagi banyak tingkah',
      'Hangatnya pelukan kamu yang selalu bikin tenang',
      'Perhatian kecil yang sering kamu kasih diam-diam',
      'Semangat kamu tiap lagi ngejar sesuatu yang kamu suka',
      'Karena kamu tetap jadi diri kamu sendiri ♥',
    ],
    favePhoto: {
      src: 'assets/photos/WhatsApp Image 2026-12-17 at 09.47.01.jpeg',
      caption: 'Foto strip favorit kita ♥',
      placeholderLabel: 'Foto Favorit Berdua',
      objectPosition: 'center center',
    },
    dateQuestion: 'Nanti malam jadi birthday date sama aku ya?',
    yesLabel: 'JADI DONG!',
    noLabels: ['Nggak ah', 'Yakin nih?', 'Masa iya nggak?', 'Eits, gabisa nolak!'],
    celebrationHeadline: 'YEY! SEE YOU TONIGHT, SAYANG!',
    celebrationSubtext: 'Pakai baju yang paling nyaman & jangan lupa bawa senyum manismu.',
    dateDetails: 'Malam ini · Dinner & dessert berdua · Tinggal siap-siap aja ♥',
  },
};
