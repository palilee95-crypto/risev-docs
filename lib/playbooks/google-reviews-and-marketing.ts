import type { Playbook } from './types';

export const googleReviewsAndMarketing: Playbook = {
  order: 7,
  slug: 'google-reviews-and-marketing',
  topic: 'growth',
  kicker: {
    en: 'MERCHANT HANDBOOK · GUIDE 07',
    ms: 'BUKU PANDUAN PENIAGA · PANDUAN 07',
  },
  badge: {
    en: 'GOOGLE REVIEWS (FREE) · CAMPAIGNS (RISEV PLUS & PRO)',
    ms: 'ULASAN GOOGLE (PERCUMA) · KEMPEN (RISEV PLUS & PRO)',
  },
  title: {
    en: 'Get More 5-Star Google Reviews & Repeat Customers',
    ms: 'Dapatkan Lebih Banyak Ulasan 5 Bintang Google & Pelanggan Berulang',
  },
  summary: {
    en: 'Turn happy walk-in customers into 5-star Google Maps reviews automatically, launch simple comeback promotions, and spot your best VIP regulars in one tap.',
    ms: 'Tukar pelanggan yang berpuas hati menjadi ulasan 5 bintang di Google Maps secara automatik, jalankan kempen promosi mudah, dan kenali pelanggan VIP anda dengan satu sentuhan.',
  },
  readTime: {
    en: '5 min read',
    ms: '5 minit bacaan',
  },
  icon: 'megaphone',
  keywords: [
    'google',
    'review',
    'reviews',
    'ulasan',
    '5 star',
    '5 bintang',
    'google maps',
    'marketing',
    'pemasaran',
    'campaign',
    'kempen',
    'promo',
    'promosi',
    'repeat customer',
    'pelanggan berulang',
    'vip',
    'analytics',
    'analitik',
    'blast',
    'growth',
  ],
  overview: [
    {
      stepNo: '01',
      label: { en: 'Google Reviews', ms: 'Ulasan Google' },
      detail: { en: 'Link Google Maps & reward reviews', ms: 'Pautkan Google Maps & beri ganjaran' },
    },
    {
      stepNo: '02',
      label: { en: 'Promo Campaigns', ms: 'Kempen Promosi' },
      detail: { en: 'Bring quiet-day buyers back', ms: 'Tarik pelanggan kembali pada hari perlahan' },
    },
    {
      stepNo: '03',
      label: { en: 'Customer Health', ms: 'Kesihatan Pelanggan' },
      detail: { en: 'Track VIPs & repeat visits', ms: 'Pantau VIP & kunjungan berulang' },
    },
  ],
  steps: [
    {
      number: '01',
      title: {
        en: 'Connect Your Google Business Review Link',
        ms: 'Sambungkan Pautan Ulasan Google Business Anda',
      },
      duration: { en: '2 minutes', ms: '2 minit' },
      path: {
        en: 'Profile → Google Reviews Integration',
        ms: 'Profil → Integrasi Ulasan Google',
      },
      intro: {
        en: 'Shops with more 5-star Google reviews rank higher on Google Maps and win more walk-in customers for free. Risev makes asking for a review automatic right after a customer taps your NFC stand.',
        ms: 'Kedai yang mempunyai banyak ulasan 5 bintang Google muncul lebih tinggi di Google Maps dan menarik lebih ramai pelanggan baharu secara percuma. Risev membantu meminta ulasan secara automatik selepas pelanggan tap stand NFC anda.',
      },
      instructions: {
        en: [
          'Open the Profile tab at the bottom navigation bar and tap Google Reviews Integration.',
          'Follow the on-screen 3-step guide to open Google Maps, find your shop, tap Share → Copy link, and paste your link into the Google Maps link box.',
          'Tap Save link. Happy customers will now see a friendly one-tap Google Review button right after collecting their stamp.',
          'If you manage multiple branches, pick the branch from the top dropdown and save each outlet’s Google Maps link separately.',
        ],
        ms: [
          'Buka tab Profil di bar bawah dan tekan Integrasi Ulasan Google.',
          'Ikuti panduan 3 langkah di skrin untuk buka Google Maps, cari kedai anda, ketik Kongsi → Salin pautan, dan tampal di ruangan Pautan Google Maps.',
          'Tekan Simpan pautan. Pelanggan yang berpuas hati kini akan melihat butang Ulasan Google satu sentuhan sejurus selepas menerima setem.',
          'Jika anda mengurus beberapa cawangan, pilih cawangan pada menu di atas dan simpan pautan Google Maps bagi setiap cawangan.',
        ],
      },
      callout: {
        kind: 'tip',
        title: { en: 'Pro habit for busy counters', ms: 'Tabiat terbaik di kaunter' },
        body: {
          en: 'When a customer compliments your food, haircut, or service, simply say: “Thank you! If you tap the stand, there’s a quick Google Review button right there — it really helps our small shop.”',
          ms: 'Apabila pelanggan memuji makanan, potongan rambut, atau servis anda, katakan sahaja: "Terima kasih! Lepas tap stand nanti ada butang Ulasan Google terus di skrin — sangat membantu kedai kami."',
        },
      },
      figures: [
        {
          src: {
            en: '/guides/google-reviews-and-marketing/en/01_google_reviews_setup.png',
            ms: '/guides/google-reviews-and-marketing/ms/01_google_reviews_setup.png',
          },
          figureNo: '01',
          caption: {
            en: 'Link your Google Business listing once and track how many customers click through to review.',
            ms: 'Pautkan penyenaraian Google Business anda sekali sahaja dan pantau berapa ramai pelanggan menekan untuk memberi ulasan.',
          },
          alt: {
            en: 'Risev Google Reviews Setup Screen',
            ms: 'Skrin Tetapan Ulasan Google Risev',
          },
        },
      ],
    },
    {
      number: '02',
      title: {
        en: 'Launch Simple Marketing Campaigns to Fill Quiet Days',
        ms: 'Lancarkan Kempen Pemasaran Ringkas untuk Penuhkan Hari Perlahan',
      },
      duration: { en: '2 minutes', ms: '2 minit' },
      path: {
        en: 'Marketing → Campaigns',
        ms: 'Pemasaran → Kempen',
      },
      intro: {
        en: 'You already worked hard to get customers into your shop once. Use the Marketing hub to invite them back during slow weekdays, festive seasons, or new menu launches.',
        ms: 'Anda sudah berusaha keras menarik pelanggan datang buat kali pertama. Gunakan pusat Pemasaran untuk menjemput mereka datang semula pada hari biasa yang perlahan, musim perayaan, atau pelancaran menu baharu.',
      },
      instructions: {
        en: [
          'Open the Marketing tab (unlocked on Risev Plus RM 49/mo & Risev PRO RM 97/mo) to view your Campaign overview, ready-made Campaign recipes, and active campaigns.',
          'Tap + Create Campaign (or pick a ready-made recipe like “Bring customers back” for buyers who haven’t visited in 30 days).',
          'Set clear start and end dates so customers feel urgency to visit this week.',
          'Check Rewards redeemed and Sales with rewards at the top of the screen to see how much extra revenue each campaign brought in.',
        ],
        ms: [
          'Buka tab Pemasaran (dibuka pada Risev Plus RM 49/bln & Risev PRO RM 97/bln) untuk melihat Gambaran kempen, Resipi kempen sedia ada, dan kempen aktif anda.',
          'Tekan + Cipta Kempen (atau pilih cadangan sedia ada seperti "Bawa pelanggan kembali" bagi pembeli yang tiada lawatan dalam 30 hari lalu).',
          'Tetapkan tarikh mula dan tamat yang jelas supaya pelanggan berasa teruja untuk datang minggu ini.',
          'Semak Ganjaran ditebus dan Jualan dengan ganjaran di bahagian atas skrin untuk melihat hasil jualan tambahan daripada setiap kempen.',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/google-reviews-and-marketing/en/02_marketing_campaigns.png',
            ms: '/guides/google-reviews-and-marketing/ms/02_marketing_campaigns.png',
          },
          figureNo: '02',
          wide: true,
          caption: {
            en: 'The Marketing hub puts your campaign overview, ready-made promotion recipes, and active offers in one clean place.',
            ms: 'Pusat Pemasaran menghimpunkan gambaran kempen, resipi promosi sedia guna, dan tawaran aktif anda di satu tempat kemas.',
          },
          alt: {
            en: 'Risev Marketing Hub and Campaigns',
            ms: 'Pusat Pemasaran dan Kempen Risev',
          },
        },
      ],
    },
    {
      number: '03',
      title: {
        en: 'Spot Your Repeat Regulars & VIP Customers',
        ms: 'Kenali Pelanggan Setia & Pelanggan VIP Anda',
      },
      duration: { en: '1 minute', ms: '1 minit' },
      path: {
        en: 'Customers → Customer List & Analytics',
        ms: 'Pelanggan → Senarai & Analitik Pelanggan',
      },
      intro: {
        en: 'Every tap builds your own private customer list — no social media algorithm needed. See who visits most often, who hasn’t been back in a while, and how fast your repeat rate is growing.',
        ms: 'Setiap tap membina senarai pelanggan peribadi kedai anda — tidak bergantung pada algoritma media sosial. Lihat siapa yang paling kerap datang, siapa yang sudah lama tidak berkunjung, dan perkembangan pelanggan berulang anda.',
      },
      instructions: {
        en: [
          'Tap the Customers tab at the bottom navigation bar.',
          'Use the search bar or filters to view New Customers, Repeat Customers, or Top Spenders.',
          'Tap any customer’s name to see their total visits, current stamp balance, active vouchers, and past sales history.',
        ],
        ms: [
          'Tekan tab Pelanggan di bar bawah.',
          'Gunakan bar carian atau penapis untuk melihat Pelanggan Baharu, Pelanggan Berulang, atau Pembeli Tertinggi.',
          'Tekan nama mana-mana pelanggan untuk melihat jumlah kunjungan, baki setem semasa, baucar aktif, dan rekod jualan terdahulu.',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/google-reviews-and-marketing/en/03_customers_analytics.png',
            ms: '/guides/google-reviews-and-marketing/ms/03_customers_analytics.png',
          },
          figureNo: '03',
          wide: true,
          caption: {
            en: 'Track your growing customer database, repeat visits, and top VIP regulars at a glance.',
            ms: 'Pantau pangkalan data pelanggan anda yang semakin membesar, kunjungan berulang, dan pelanggan VIP utama.',
          },
          alt: {
            en: 'Risev Customers List and Analytics',
            ms: 'Senarai dan Analitik Pelanggan Risev',
          },
        },
      ],
    },
  ],
  checklistTitle: {
    en: 'Shop Growth Quick Checklist',
    ms: 'Senarai Semak Pertumbuhan Kedai',
  },
  checklists: [
    {
      heading: { en: 'Set Once, Runs Automatically', ms: 'Tetap Sekali, Berjalan Automatik' },
      items: {
        en: [
          'Google Business review link is connected under Profile → Google Reviews Integration',
          'Birthday auto-reward is enabled in Rewards (Guide 02)',
          'NFC stand is placed right next to the payment QR so every buyer taps',
        ],
        ms: [
          'Pautan ulasan Google Business telah disambungkan di Profil → Integrasi Ulasan Google',
          'Ganjaran automatik Hari Lahir telah diaktifkan di Ganjaran (Panduan 02)',
          'Stand NFC diletakkan bersebelahan QR pembayaran supaya setiap pembeli tap',
        ],
      },
    },
    {
      heading: { en: 'Monthly Growth Habit (10 Mins)', ms: 'Tabiat Bulanan (10 Minit)' },
      items: {
        en: [
          'Reply to new 5-star Google reviews to boost your Google Maps ranking',
          'Check Repeat Customer count on your Home dashboard',
          'Run one simple weekday or payday promo when sales feel quieter',
        ],
        ms: [
          'Balas ulasan 5 bintang baharu di Google untuk naikkan kedudukan Google Maps anda',
          'Semak angka Pelanggan Berulang pada papan pemuka Utama',
          'Jalankan satu promosi mudah hari bekerja atau minggu gaji jika jualan agak perlahan',
        ],
      },
    },
  ],
  faqs: [
    {
      question: {
        en: 'Where do I find my Google Business review link?',
        ms: 'Di mana saya boleh dapatkan pautan ulasan Google Business saya?',
      },
      answer: {
        en: 'Search your shop name on Google while logged into your Google Business account, tap “Ask for reviews”, and copy the short g.page link — or message Risev Support on WhatsApp and we will grab it for you.',
        ms: 'Cari nama kedai anda di Google semasa log masuk ke akaun Google Business, tekan "Minta ulasan" (Ask for reviews), dan salin pautan pendek g.page — atau WhatsApp Sokongan Risev untuk kami bantu dapatkan.',
      },
    },
    {
      question: {
        en: 'Do I own my customer database on Risev?',
        ms: 'Adakah pangkalan data pelanggan di Risev milik kedai saya?',
      },
      answer: {
        en: 'Yes. Every customer who taps your stand belongs to your store’s private list so you can reward them and track repeat visits anytime.',
        ms: 'Ya. Setiap pelanggan yang tap stand anda disimpan dalam senarai peribadi kedai anda supaya anda boleh memberi ganjaran dan memantau kunjungan berulang bila-bila masa.',
      },
    },
    {
      question: {
        en: 'What is the easiest promotion to start with?',
        ms: 'Apakah promosi paling mudah untuk dimulakan?',
      },
      answer: {
        en: 'Turn on Birthday Auto-Rewards (Guide 02) and connect your Google Review link first. Both work automatically in the background with zero extra work for your staff.',
        ms: 'Aktifkan Ganjaran Hari Lahir Automatik (Panduan 02) dan sambungkan pautan Ulasan Google dahulu. Kedua-duanya berjalan automatik tanpa menambah kerja staf anda.',
      },
    },
    {
      question: {
        en: 'How can I get more customers to actually tap the stand?',
        ms: 'Bagaimana cara untuk galakkan lebih ramai pelanggan tap stand NFC?',
      },
      answer: {
        en: 'Keep the stand right beside your DuitNow QR and remind cashiers to say one sentence: “Tap here to collect your free stamp!” Shops that ask verbally get 4× more repeat customers.',
        ms: 'Letakkan stand betul-betul di sebelah QR DuitNow anda dan ajar juruwang sebut satu ayat: "Tap di sini untuk kumpul setem percuma!" Kedai yang menegur secara lisan mendapat 4× lebih ramai pelanggan berulang.',
      },
    },
  ],
  glossary: [
    {
      term: { en: 'Google Business Profile', ms: 'Profil Google Business' },
      definition: {
        en: 'Your shop’s free listing on Google Search and Google Maps where customers read reviews.',
        ms: 'Penyenaraian percuma kedai anda di Google Search dan Google Maps tempat pelanggan membaca ulasan.',
      },
    },
    {
      term: { en: 'Repeat Customer', ms: 'Pelanggan Berulang' },
      definition: {
        en: 'A customer who has visited and collected stamps at your shop more than once.',
        ms: 'Pelanggan yang telah datang dan mengumpul setem di kedai anda lebih daripada sekali.',
      },
    },
    {
      term: { en: 'Customer Health', ms: 'Kesihatan Pelanggan' },
      definition: {
        en: 'Your Home dashboard summary comparing new visitors versus loyal returning buyers.',
        ms: 'Ringkasan pada papan pemuka Utama yang membandingkan pengunjung baharu dan pembeli setia berulang.',
      },
    },
    {
      term: { en: 'Promo Campaign', ms: 'Kempen Promosi' },
      definition: {
        en: 'A limited-time offer or voucher drop designed to encourage customers to visit again.',
        ms: 'Tawaran masa terhad atau baucar khas untuk menggalakkan pelanggan datang semula ke kedai.',
      },
    },
  ],
  pdfFileName: {
    en: 'Risev-Guide-07-Google-Reviews-Marketing-EN.pdf',
    ms: 'Risev-Panduan-07-Ulasan-Google-Pemasaran-BM.pdf',
  },
};
