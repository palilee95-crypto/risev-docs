import type { Playbook } from './types';

export const gettingStartedSetup: Playbook = {
  order: 1,
  slug: 'getting-started-setup',
  topic: 'getting-started',
  kicker: {
    en: 'GUIDE 01 · GETTING STARTED · FOR NEW MERCHANTS',
    ms: 'PANDUAN 01 · MULA DI SINI · UNTUK PENIAGA BAHARU',
  },
  badge: {
    en: 'DAY 1 SETUP · 10 MINUTES',
    ms: 'TETAPAN HARI PERTAMA · 10 MINIT',
  },
  title: {
    en: 'Start Here: Unbox, Pair Your Stand & Set Up Your Shop',
    ms: 'Mula Di Sini: Pasang Stand & Tetapkan Kedai Anda',
  },
  summary: {
    en: 'Just opened your Risev box? Follow this beginner guide to connect your smart NFC/QR stand to your shop account, add your store logo and details, and test your very first customer tap in under 10 minutes — no technical skills needed.',
    ms: 'Baru buka kotak Risev anda? Ikuti panduan asas ini untuk menyambungkan stand NFC/QR pintar ke akaun kedai anda, memuat naik logo dan maklumat kedai, serta menguji tap pelanggan pertama dalam masa kurang 10 minit — tidak perlu kemahiran teknikal.',
  },
  readTime: {
    en: '4 min read',
    ms: '4 min bacaan',
  },
  icon: 'store',
  keywords: [
    'start', 'mula', 'unbox', 'pair', 'sambung stand', 'nfc stand', 'qr stand',
    'setup', 'kedai baharu', 'new merchant', 'logo', 'ssm', 'profile', 'profil kedai',
    'activation code', 'kod pengaktifan', 'first tap', 'tap pertama',
  ],
  overview: [
    {
      stepNo: '01',
      label: { en: 'Pair Your Stand', ms: 'Sambung Stand' },
      detail: { en: 'Tap phone or scan stand QR', ms: 'Tap telefon atau imbas QR stand' },
    },
    {
      stepNo: '02',
      label: { en: 'Meet Your Home', ms: 'Kenali Skrin Utama' },
      detail: { en: 'Sales, quota & live taps', ms: 'Jualan, kuota & tap langsung' },
    },
    {
      stepNo: '03',
      label: { en: 'Shop Details', ms: 'Butiran Kedai' },
      detail: { en: 'Logo, cover photo & address', ms: 'Logo, gambar kedai & alamat' },
    },
    {
      stepNo: '04',
      label: { en: 'Run 1 Test Tap', ms: 'Uji 1 Tap Pertama' },
      detail: { en: 'See what customers see', ms: 'Lihat paparan telefon pelanggan' },
    },
  ],
  steps: [
    {
      number: '01',
      title: {
        en: 'Unbox & Connect Your Risev Stand to Your Account',
        ms: 'Buka Kotak & Sambungkan Stand Risev ke Akaun Anda',
      },
      duration: { en: '~2 min', ms: '~2 minit' },
      intro: {
        en: 'Inside your box you will find 1 Smart NFC Stand (with a printed backup QR sticker on the front) and 1 Guide Card. Connecting the stand links it permanently to your shop and activates your lifetime customer quota.',
        ms: 'Di dalam kotak anda terdapat 1 Stand NFC Pintar (lengkap dengan pelekat kod QR sandaran di hadapan) dan 1 Kad Panduan. Menyambungkan stand akan memautkannya terus ke kedai anda dan mengaktifkan kuota pelanggan seumur hidup anda.',
      },
      instructions: {
        en: [
          'Open Safari (iPhone) or Chrome (Android) and log in to your Risev account at risev.app — or sign up with your phone number if this is your first time.',
          'Hold the top back of your phone against the yellow NFC Stand (or scan the printed QR code on the stand with your phone camera if your phone has no NFC).',
          'Your browser will open the Pair Stand screen automatically. Tap Confirm & Pair Stand.',
          'Place the stand right next to your DuitNow QR or payment terminal at the counter so every customer sees it when paying.',
        ],
        ms: [
          'Buka Safari (iPhone) atau Chrome (Android) dan log masuk ke akaun Risev di risev.app — atau daftar menggunakan nombor telefon anda jika ini kali pertama.',
          'Sentuhkan bahagian belakang atas telefon anda pada Stand NFC kuning (atau imbas kod QR pada stand menggunakan kamera telefon jika telefon tiada NFC).',
          'Pelayar anda akan membuka skrin Sambung Stand secara automatik. Ketik Sahkan & Sambung Stand.',
          'Letakkan stand bersebelahan kod QR DuitNow atau mesin bayaran di kaunter supaya setiap pelanggan mudah melihatnya semasa membayar.',
        ],
      },
      callout: {
        kind: 'tip',
        title: { en: 'Do customers need to download an app?', ms: 'Adakah pelanggan perlu muat turun aplikasi?' },
        body: {
          en: 'No! When a customer taps their phone or scans the QR code on your stand, Risev opens immediately in their normal phone browser — taking less than 5 seconds.',
          ms: 'Tidak perlu! Apabila pelanggan menyentuh telefon atau mengimbas kod QR pada stand anda, Risev terus terbuka dalam pelayar telefon biasa mereka — mengambil masa kurang 5 saat sahaja.',
        },
      },
    },
    {
      number: '02',
      title: {
        en: 'Get to Know Your Merchant Home Screen',
        ms: 'Kenali Skrin Utama Peniaga Anda',
      },
      duration: { en: '~1 min', ms: '~1 minit' },
      path: {
        en: 'Dashboard (Home) · Desktop Bento Workspace or Mobile Home',
        ms: 'Papan Pemuka (Utama) · Ruang Kerja Bento Desktop atau Mudah Alih',
      },
      instructions: {
        en: [
          'Sales Overview & Sales Trend (Figure 01) track your monthly revenue, daily/monthly bar chart, and live progress toward your monthly sales goal.',
          'Customer Quota shows how many lifetime customers you have registered, remaining slots, and a one-tap Upgrade Plan shortcut.',
          'Quick Actions give you 1-tap shortcuts to Bookings, Rewards, Customers, POS System, NFC Requests, and Marketing, while Customer Health & Recent Customers track new vs repeat visitors.',
          'Stamp Requests (Live) at the bottom shows incoming customer taps in real time so your cashier can approve stamps with one tap.',
        ],
        ms: [
          'Ringkasan Jualan & Trend Jualan (Rajah 01) menjejak hasil bulanan, carta bar harian/bulanan, dan kemajuan langsung ke arah sasaran jualan bulanan anda.',
          'Kuota Pelanggan memaparkan bilangan pelanggan seumur hidup yang berdaftar, baki slot tersedia, dan pintasan satu ketikan untuk Naik Taraf Pelan.',
          'Tindakan Pantas memberi pintasan 1-ketik ke Tempahan, Ganjaran, Pelanggan, Sistem POS, Permintaan NFC, dan Pemasaran, manakala Kesihatan Pelanggan & Pelanggan Terkini memantau pelanggan baharu vs berulang.',
          'Permintaan Setem (Langsung) di bahagian bawah memaparkan tap pelanggan yang masuk secara masa nyata supaya juruwang boleh meluluskan setem dengan satu ketikan.',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/getting-started-setup/en/01_home_dashboard.png',
            ms: '/guides/getting-started-setup/ms/01_home_dashboard.png',
          },
          figureNo: '01',
          wide: true,
          caption: {
            en: 'Merchant Bento Dashboard: live sales overview, sales trend chart, quick actions, lifetime customer quota, recent customers, and live Stamp Requests.',
            ms: 'Papan Pemuka Bento Peniaga: ringkasan jualan langsung, carta trend jualan, tindakan pantas, kuota pelanggan seumur hidup, pelanggan terkini, dan Permintaan Setem langsung.',
          },
          alt: {
            en: 'Risev Merchant Bento Dashboard',
            ms: 'Papan Pemuka Bento Peniaga Risev',
          },
        },
      ],
    },
    {
      number: '03',
      title: {
        en: 'Add Your Shop Logo, Cover Photo & Business Details',
        ms: 'Muat Naik Logo, Gambar Kedai & Maklumat Perniagaan',
      },
      duration: { en: '~3 min', ms: '~3 minit' },
      path: {
        en: 'Bottom menu → Profile → Edit icon (top right)',
        ms: 'Menu bawah → Profil → ikon Sunting (kanan atas)',
      },
      instructions: {
        en: [
          'Tap Profile in the bottom-right menu (Figure 02) — this is your Store Settings hub for branches, staff, catalogue, rewards, and language (EN / BM / 中文).',
          'Tap the top-right edit icon to open Edit Store Profile (Figure 03).',
          'Upload your real shop Logo and Cover Photo so customers immediately recognise your store when they tap the stand or open your digital receipt.',
          'Fill in your Store Name, Store Category, Street Address, Operating Hours, and (optional) Registered Business Name & SSM Number for official receipts and payslips. Tap Save.',
        ],
        ms: [
          'Ketik Profil di bahagian kanan bawah (Rajah 02) — ini ialah pusat Tetapan Kedai untuk cawangan, staf, katalog, ganjaran, dan bahasa (BM / EN / 中文).',
          'Ketik ikon sunting di kanan atas untuk membuka Sunting Profil Kedai (Rajah 03).',
          'Muat naik Logo sebenar dan Gambar Muka Depan kedai anda supaya pelanggan terus mengenali kedai anda apabila mereka tap stand atau membuka resit digital.',
          'Isi Nama Kedai, Kategori Kedai, Alamat, Waktu Operasi, serta (pilihan) Nama Perniagaan Berdaftar & No. SSM untuk resit rasmi dan slip gaji. Ketik Simpan.',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/getting-started-setup/en/02_profile_hub.png',
            ms: '/guides/getting-started-setup/ms/02_profile_hub.png',
          },
          figureNo: '02',
          wide: true,
          caption: {
            en: 'Store Settings (Profile): manage your subscription plan, branches, staff, bookings, catalogue, rewards, tap alerts, and switch language (EN / BM / 中文).',
            ms: 'Tetapan Kedai (Profil): urus pelan langganan, cawangan, staf, tempahan, katalog, ganjaran, notifikasi tap, dan tukar bahasa (BM / EN / 中文).',
          },
          alt: {
            en: 'Risev Store Settings profile hub',
            ms: 'Skrin Tetapan Kedai Profil Risev',
          },
        },
        {
          src: {
            en: '/guides/getting-started-setup/en/03_edit_store_profile.png',
            ms: '/guides/getting-started-setup/ms/03_edit_store_profile.png',
          },
          figureNo: '03',
          caption: {
            en: 'Edit Store Profile: add your logo, cover photo, business category, and shop address, then tap Save.',
            ms: 'Sunting Profil Kedai: tambah logo, gambar muka depan, kategori perniagaan, dan alamat kedai, kemudian ketik Simpan.',
          },
          alt: {
            en: 'Risev Edit Store Profile screen',
            ms: 'Skrin Sunting Profil Kedai Risev',
          },
        },
      ],
    },
    {
      number: '04',
      title: {
        en: 'Try Your First Test Tap (See What Customers Experience)',
        ms: 'Jalankan 1 Tap Ujian Pertama (Lihat Paparan Pelanggan)',
      },
      duration: { en: '~1 min', ms: '~1 minit' },
      instructions: {
        en: [
          'Borrow a staff member\'s phone (or open an incognito browser tab) and tap the yellow NFC Stand or scan its QR code.',
          'The customer\'s phone shows your branded welcome screen (Figure 04) with "NFC tap successful" and a simple phone-number box.',
          'Type a test phone number and tap Collect My Stamp — on your merchant Home screen, a live Stamp Request appears immediately for you to approve.',
          'Turn on NFC Claim Alerts under Profile so your counter phone chimes softly every time a customer taps.',
        ],
        ms: [
          'Pinjam telefon staf (atau buka tab pelayar privasi) dan sentuh Stand NFC kuning atau imbas kod QR padanya.',
          'Telefon pelanggan akan memaparkan skrin alu-aluan berjenama kedai anda (Rajah 04) dengan status "Imbasan NFC berjaya" dan ruangan nombor telefon ringkas.',
          'Taip nombor telefon ujian dan ketik Collect My Stamp — pada skrin Utama peniaga anda, Permintaan Setem muncul serta-merta untuk anda luluskan.',
          'Aktifkan Amaran Tuntutan NFC di bawah Profil supaya telefon kaunter anda berbunyi lembut setiap kali pelanggan tap.',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/getting-started-setup/en/04_nfc_customer_tap.png',
            ms: '/guides/getting-started-setup/ms/04_nfc_customer_tap.png',
          },
          figureNo: '04',
          caption: {
            en: 'Customer\'s phone screen after tapping your stand: branded welcome art, phone input, and 1-tap stamp claim.',
            ms: 'Skrin telefon pelanggan selepas tap stand anda: paparan jenama kedai, ruangan nombor telefon, dan tuntutan setem 1-ketik.',
          },
          alt: {
            en: 'Customer NFC tap screen showing branded welcome and phone input',
            ms: 'Skrin tap NFC pelanggan memaparkan jenama kedai dan nombor telefon',
          },
        },
      ],
    },
  ],
  checklistTitle: {
    en: 'Day 1 Launch Checklist',
    ms: 'Senarai Semak Pelancaran Hari Pertama',
  },
  checklists: [
    {
      heading: { en: 'Stand & Profile', ms: 'Stand & Profil' },
      items: {
        en: [
          'Paired your NFC stand to your Risev merchant account.',
          'Uploaded your real shop logo, cover photo, category, and address.',
          'Placed the stand right next to your counter QR / payment terminal.',
        ],
        ms: [
          'Sudah sambungkan stand NFC ke akaun peniaga Risev anda.',
          'Sudah muat naik logo sebenar, gambar kedai, kategori, dan alamat.',
          'Sudah letakkan stand bersebelahan kod QR / mesin bayaran di kaunter.',
        ],
      },
    },
    {
      heading: { en: 'First Test', ms: 'Ujian Pertama' },
      items: {
        en: [
          'Tested tapping or scanning the stand on another phone.',
          'Approved 1 test claim on your merchant Home screen.',
          'Enabled NFC Claim Alerts so cashiers hear new taps right away.',
        ],
        ms: [
          'Sudah uji tap atau imbas QR stand menggunakan telefon lain.',
          'Sudah luluskan 1 tuntutan ujian di skrin Utama peniaga.',
          'Sudah aktifkan Amaran Tuntutan NFC supaya juruwang dengar tap baharu.',
        ],
      },
    },
  ],
  faqs: [
    {
      question: {
        en: 'What if a customer\'s phone does not support NFC?',
        ms: 'Bagaimana jika telefon pelanggan tiada fungsi NFC?',
      },
      answer: {
        en: 'Every Risev stand has a QR code right on the front ("Can\'t tap? Scan here"). Customers simply point their normal phone camera at the QR code and it opens the exact same page.',
        ms: 'Setiap stand Risev mempunyai kod QR di bahagian hadapan ("Can\'t tap? Scan here"). Pelanggan hanya perlu imbas kod QR itu menggunakan kamera biasa dan halaman yang sama akan terus terbuka.',
      },
    },
    {
      question: {
        en: 'Can I use Risev on an iPad, Android tablet, or my own phone?',
        ms: 'Bolehkah saya guna Risev di iPad, tablet Android, atau telefon sendiri?',
      },
      answer: {
        en: 'Yes! Risev works on any iPhone, Android phone, iPad, or laptop browser at risev.app — and you can stay logged in on multiple counter devices at once.',
        ms: 'Boleh! Risev berfungsi di mana-mana iPhone, telefon Android, iPad, atau komputer melalui pelayar di risev.app — dan anda boleh log masuk di beberapa peranti kaunter serentak.',
      },
    },
  ],
  glossary: [
    {
      term: { en: 'NFC Stand', ms: 'Stand NFC' },
      definition: { en: 'Smart countertop stand that opens your shop page with 1 phone tap or QR scan', ms: 'Stand kaunter pintar yang membuka halaman kedai dengan 1 sentuhan atau imbasan QR' },
    },
    {
      term: { en: 'Customer Quota', ms: 'Kuota Pelanggan' },
      definition: { en: 'Lifetime number of unique customers your shop can register — never expires', ms: 'Bilangan pelanggan unik seumur hidup yang boleh didaftar — tidak tamat tempoh' },
    },
    {
      term: { en: 'Tap Alerts', ms: 'Amaran Tap' },
      definition: { en: 'Instant counter chime whenever a customer taps your stand', ms: 'Bunyi notifikasi serta-merta di kaunter setiap kali pelanggan tap stand' },
    },
    {
      term: { en: 'Personal Switch', ms: 'Tukar Akaun Peribadi' },
      definition: { en: 'Lets you switch between managing your shop and viewing your own customer cards', ms: 'Membolehkan anda bertukar antara konsol kedai dan kad pelanggan peribadi anda' },
    },
  ],
  pdfFileName: {
    en: 'Risev-Guide-01-Getting-Started-Setup-EN.pdf',
    ms: 'Risev-Panduan-01-Mula-Pasang-Stand-BM.pdf',
  },
};
