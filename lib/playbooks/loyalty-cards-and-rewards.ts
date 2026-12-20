import type { Playbook } from './types';

export const loyaltyCardsAndRewards: Playbook = {
  order: 2,
  slug: 'loyalty-cards-and-rewards',
  topic: 'rewards',
  kicker: {
    en: 'GUIDE 02 · LOYALTY & REWARDS · BEGINNER GUIDE',
    ms: 'PANDUAN 02 · KESETIAAN & GANJARAN · PANDUAN ASAS',
  },
  badge: {
    en: 'STAMPS · PRODUCT CARDS · CARD DESIGN · BIRTHDAY',
    ms: 'SETEM · KAD PRODUK · REKA KAD · HARI JADI',
  },
  title: {
    en: 'Loyalty Cards, Stamps, Points & Rewards',
    ms: 'Kad Kesetiaan, Setem, Mata & Ganjaran',
  },
  summary: {
    en: 'New to digital loyalty? Learn the difference between Stamps, Points, and Vouchers, customise your own branded digital card, set up automatic Birthday gifts, and create rewards customers genuinely come back for.',
    ms: 'Baru dengan kad kesetiaan digital? Fahami perbezaan antara Setem, Mata, dan Baucar, reka kad digital berjenama kedai anda sendiri, aktifkan hadiah Hari Jadi automatik, dan cipta ganjaran yang membuatkan pelanggan datang semula.',
  },
  readTime: {
    en: '5 min read',
    ms: '5 min bacaan',
  },
  icon: 'stamp',
  keywords: [
    'loyalty', 'kesetiaan', 'stamp', 'setem', 'points', 'mata', 'voucher', 'baucar',
    'card design', 'reka kad', 'birthday', 'hari jadi', 'free item', 'item percuma',
    'minimum spend', 'belanja minimum', 'ganjaran', 'rewards',
    'product stamp card', 'product stamp cards', 'kad setem produk', 'per item stamp',
  ],
  overview: [
    {
      stepNo: '01',
      label: { en: 'Stamps vs Points', ms: 'Setem vs Mata' },
      detail: { en: 'Pick your loyalty engine', ms: 'Pilih sistem kesetiaan anda' },
    },
    {
      stepNo: '02',
      label: { en: 'Design Your Card', ms: 'Reka Kad Anda' },
      detail: { en: 'Colours, logo & live flip', ms: 'Warna, logo & pratonton kad' },
    },
    {
      stepNo: '03',
      label: { en: 'Birthday Auto-Gift', ms: 'Hadiah Hari Jadi' },
      detail: { en: 'Automatic voucher on birthday', ms: 'Baucar automatik hari lahir' },
    },
    {
      stepNo: '04',
      label: { en: 'Reward Catalogue', ms: 'Katalog Ganjaran' },
      detail: { en: 'Free items & RM/percent off', ms: 'Item percuma & diskaun RM/%' },
    },
    {
      stepNo: '05',
      label: { en: 'Product Stamp Cards', ms: 'Kad Setem Produk' },
      detail: { en: 'Per-item auto-stamping', ms: 'Setem automatik ikut produk' },
    },
  ],
  steps: [
    {
      number: '01',
      title: {
        en: 'Understand Stamps vs Points & Set Your Main Rules',
        ms: 'Fahami Setem vs Mata & Tetapkan Peraturan Utama',
      },
      duration: { en: '~2 min', ms: '~2 minit' },
      path: {
        en: 'Home → Rewards (or Profile → Manage Rewards)',
        ms: 'Utama → Ganjaran (atau Profil → Urus Ganjaran)',
      },
      intro: {
        en: 'At the top of Loyalty Settings (Figure 01), the Loyalty Engines card shows Stamps, Points, and your active Product Cards count (tap Manage › to jump straight to them). Most small shops start with Stamps because every customer immediately understands "Collect 5 stamps, get 1 free".',
        ms: 'Di bahagian atas Tetapan Kesetiaan (Rajah 01), kad Enjin Kesetiaan memaparkan Setem, Mata, dan bilangan Kad Produk aktif anda (ketik Urus › untuk terus ke bahagian tersebut). Kebanyakan kedai bermula dengan Setem kerana pelanggan terus faham "Kumpul 5 setem, dapat 1 percuma".',
      },
      instructions: {
        en: [
          'Open Loyalty Settings (Figure 01) and toggle Stamps ON (and Points ON if you also want customers to earn points per RM spent). If you run Product Stamp Cards only, you can switch the general Stamps toggle OFF once at least 1 Product Card is active.',
          'Tap Stamps Required to pick your goal — 5, 8, or 10 stamps works best for cafés, barbershops, and car washes.',
          'Tap Completion Reward to choose what the customer automatically wins once their card is full (e.g. Free Classic Cut, Free Drink, or RM 10 Off).',
          'Check Minimum Spend per Stamp carefully: if your basic haircut or drink costs RM 10 and should earn a stamp, set Minimum Spend to RM 10 (or leave at No minimum spend).',
        ],
        ms: [
          'Buka Tetapan Kesetiaan (Rajah 01) dan hidupkan suis Setem (serta Mata jika anda juga mahu pelanggan mengumpul mata bagi setiap RM dibelanjakan). Jika anda guna Kad Setem Produk sahaja, suis Setem umum boleh dimatikan sebaik sahaja sekurang-kurangnya 1 Kad Produk aktif.',
          'Ketik Setem Diperlukan untuk pilih sasaran — 5, 8, atau 10 setem paling berkesan untuk kafe, barbershop, dan car wash.',
          'Ketik Ganjaran Tamat Setem untuk pilih hadiah automatik apabila kad penuh (cth. Free Classic Cut, Minuman Percuma, atau Diskaun RM 10).',
          'Semak Belanja Minimum per Setem dengan teliti: jika servis asas atau minuman anda berharga RM 10 dan sepatutnya dapat setem, tetapkan Belanja Minimum kepada RM 10 (atau biarkan Tiada belanja minimum).',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/loyalty-cards-and-rewards/en/01_loyalty_rules.png',
            ms: '/guides/loyalty-cards-and-rewards/ms/01_loyalty_rules.png',
          },
          figureNo: '01',
          wide: true,
          caption: {
            en: 'Loyalty Settings: manage Stamps, Points, and Product Cards in the Loyalty Engines panel, then set your stamp goal, completion reward, card expiry, and minimum spend.',
            ms: 'Tetapan Kesetiaan: urus Setem, Mata, dan Kad Produk di panel Enjin Kesetiaan, kemudian tetapkan bilangan setem, ganjaran tamat setem, tamat tempoh kad, dan belanja minimum.',
          },
          alt: {
            en: 'Risev Loyalty Settings screen showing Loyalty Engines (Stamps, Points, Product Cards) and core stamp rules',
            ms: 'Skrin Tetapan Kesetiaan Risev memaparkan Enjin Kesetiaan (Setem, Mata, Kad Produk) serta peraturan utama setem',
          },
        },
      ],
      table: {
        title: {
          en: 'Stamps vs Points vs Vouchers — Plain Shopkeeper Guide',
          ms: 'Setem vs Mata vs Baucar — Penjelasan Mudah',
        },
        headers: {
          en: ['Term', 'What It Is', 'Best Example'],
          ms: ['Istilah', 'Maksud Sebenar', 'Contoh Terbaik'],
        },
        rows: {
          en: [
            { cells: ['Stamps', '1 visit (or qualifying bill) = 1 stamp', '10 haircuts → 1 free haircut'] },
            { cells: ['Points', 'Earned from every RM spent', 'Spend RM 1 = 1 pt; 100 pts = RM 5 off'] },
            { cells: ['Voucher', 'The reward ticket saved in customer\'s phone', 'Customer shows QR at counter to redeem'] },
          ],
          ms: [
            { cells: ['Setem', '1 kunjungan (atau bil layak) = 1 setem', '10 kali gunting → 1 gunting percuma'] },
            { cells: ['Mata', 'Dikumpul daripada setiap RM dibelanjakan', 'Belanja RM 1 = 1 mata; 100 mata = RM 5 off'] },
            { cells: ['Baucar', 'Tiket ganjaran disimpan di telefon pelanggan', 'Pelanggan tunjuk kod QR di kaunter untuk tebus'] },
          ],
        },
      },
    },
    {
      number: '02',
      title: {
        en: 'Design Your Own Branded Digital Card',
        ms: 'Reka Kad Kesetiaan Digital Berjenama Kedai Anda',
      },
      duration: { en: '~2 min', ms: '~2 minit' },
      path: {
        en: 'Rewards → Card tab (or tap Customize card)',
        ms: 'Ganjaran → tab Kad (atau ketik Reka kad)',
      },
      instructions: {
        en: [
          'Switch to the Card tab (Figure 02) to see a Live Preview Card of exactly how your loyalty card looks on your customers\' phones.',
          'Pick your Background colour (or upload your own custom card artwork), choose your Stamp Slots colour, and set a high-contrast Text Color so numbers stay crisp.',
          'Tap "Tap card to flip" to preview both the front and back of the card before saving.',
        ],
        ms: [
          'Tukar ke tab Kad (Rajah 02) untuk melihat Pratonton Kad Langsung seperti yang dilihat oleh pelanggan di telefon mereka.',
          'Pilih warna Latar Belakang (atau muat naik rekaan gambar kad sendiri), tetapkan warna Slot Setem, dan pilih Warna Teks yang jelas dibaca.',
          'Ketik "Ketik kad untuk terbalikkan" untuk menyemak bahagian depan dan belakang kad sebelum selesai.',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/loyalty-cards-and-rewards/en/02_card_design.png',
            ms: '/guides/loyalty-cards-and-rewards/ms/02_card_design.png',
          },
          figureNo: '02',
          caption: {
            en: 'Card Design tab: live flippable preview card with background colour, stamp slots, and text colour pickers.',
            ms: 'Tab Reka Kad: pratonton kad langsung yang boleh dipusing dengan pilihan warna latar, slot setem, dan warna teks.',
          },
          alt: {
            en: 'Risev Card Design screen with live loyalty card preview',
            ms: 'Skrin Reka Kad Risev dengan pratonton kad kesetiaan langsung',
          },
        },
      ],
    },
    {
      number: '03',
      title: {
        en: 'Turn On Automatic Birthday Vouchers',
        ms: 'Aktifkan Baucar Hadiah Hari Jadi Automatik',
      },
      duration: { en: '~1 min', ms: '~1 minit' },
      path: {
        en: 'Rewards → Birthday tab',
        ms: 'Ganjaran → tab Hari Jadi',
      },
      instructions: {
        en: [
          'Switch to the Birthday tab (Figure 03) and toggle Birthday Pass Automation ON.',
          'Choose whether customers receive a special Birthday Voucher (e.g. Free Birthday Drink or 20% Off) or Bonus Stamps, and set how many days it stays valid (e.g. 3 or 7 days).',
          'Risev automatically delivers the pass straight to their phone wallet on their birthday morning — bringing them back with friends and family.',
        ],
        ms: [
          'Tukar ke tab Hari Jadi (Rajah 03) dan hidupkan suis Automasi Baucar Hari Jadi.',
          'Pilih sama ada pelanggan menerima Baucar Hari Jadi (cth. Minuman Hari Jadi Percuma atau Diskaun 20%) atau Setem Bonus, serta tempoh sahnya (cth. 3 atau 7 hari).',
          'Risev menghantar pas tersebut terus ke telefon pelanggan secara automatik pada pagi hari lahir mereka — menarik mereka datang bersama keluarga dan rakan.',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/loyalty-cards-and-rewards/en/03_birthday_rewards.png',
            ms: '/guides/loyalty-cards-and-rewards/ms/03_birthday_rewards.png',
          },
          figureNo: '03',
          caption: {
            en: 'Birthday tab: preview the exact Birthday Pass your customer receives and set automatic delivery with 1 toggle.',
            ms: 'Tab Hari Jadi: lihat pratonton sebenar Pas Hari Jadi yang diterima pelanggan dan aktifkan penghantaran automatik dengan 1 suis.',
          },
          alt: {
            en: 'Risev Birthday Pass automation screen with live voucher preview',
            ms: 'Skrin Automasi Pas Hari Jadi Risev dengan pratonton baucar langsung',
          },
        },
      ],
    },
    {
      number: '04',
      title: {
        en: 'Link Free-Item Rewards to Your Catalogue (Auto-Discount in POS)',
        ms: 'Pautkan Ganjaran Item Percuma ke Katalog (Diskaun Automatik di POS)',
      },
      duration: { en: '~1 min', ms: '~1 minit' },
      instructions: {
        en: [
          'Whenever you set up a Free-Item reward (such as a Free Coffee or Free Haircut), always select the actual matching item from your store\'s Catalogue.',
          'Linking the item tells Risev POS which exact service or product to discount to RM 0 when the customer redeems their voucher.',
          'You can pause or hide any reward anytime without cancelling vouchers that customers have already earned.',
        ],
        ms: [
          'Setiap kali anda mencipta ganjaran Item Percuma (seperti Kopi Percuma atau Gunting Percuma), sentiasa pilih item sebenar yang sepadan daripada Katalog kedai anda.',
          'Memautkan item membolehkan POS Risev tahu servis atau produk mana yang perlu didiskaun kepada RM 0 apabila pelanggan menebus baucar.',
          'Anda boleh menutup atau menyembunyikan mana-mana ganjaran bila-bila masa tanpa membatalkan baucar yang sudah dimiliki pelanggan.',
        ],
      },
      callout: {
        kind: 'tip',
        title: { en: 'Add your Catalogue items first!', ms: 'Tambah item Katalog dahulu!' },
        body: {
          en: 'If your Catalogue is still empty, jump to Guide 03 (Set Up Your Catalogue) to add your main services or drinks first — then link your Free-Item reward right to them.',
          ms: 'Jika Katalog anda masih kosong, rujuk Panduan 03 (Tetapkan Katalog) untuk menambah servis atau minuman utama dahulu — kemudian pautkan ganjaran Item Percuma anda terus padanya.',
        },
      },
    },
    {
      number: '05',
      title: {
        en: 'Set Up Per-Item Product Stamp Cards (Auto-Stamp in POS)',
        ms: 'Tetapkan Kad Setem Produk Ikut Item (Setem Automatik di POS)',
      },
      duration: { en: '~2 min', ms: '~2 minit' },
      path: {
        en: 'Rewards → Stamps tab → Product Stamp Cards',
        ms: 'Ganjaran → tab Setem → Kad Setem Produk',
      },
      intro: {
        en: 'Sell products at very different price tiers — such as Baju Melayu (RM 200), Kurta (RM 100), and Butang (RM 25), or Basic Wash vs Coating? Product Stamp Cards let you run separate per-item punch cards inside your store\'s single loyalty card.',
        ms: 'Menjual produk pada julat harga berbeza — seperti Baju Melayu (RM 200), Kurta (RM 100), dan Butang (RM 25), atau Cuci Asas vs Coating? Kad Setem Produk membolehkan anda menjalankan kad setem berasingan ikut produk di dalam satu kad kesetiaan kedai anda.',
      },
      instructions: {
        en: [
          'Scroll down on the Stamps tab to Product Stamp Cards (or tap Manage › on the Product Cards row under Loyalty Engines) (Figure 04) and tap + Add Card.',
          'Under Qualifying Products, tap Select products and tick one or more Catalogue items that earn stamps on this card — each item can belong to one active card at a time so customers never double-stamp accidentally.',
          'Under Card Rules (Figure 05), enter a clear Card name (e.g. Signature Fade Card), adjust Stamps required (2–50) with the − / + stepper, pick the Completion reward (Free Item, % Off, or RM Off), and set Voucher validity.',
          'Preview your live flippable Risev credit card under Card Preview — tap Customize to adjust card colour and stamp icon, and tap "Tap card to flip" to check the symmetrical stamp grid on the back before saving.',
          'At POS or Online Booking checkout, Risev reads the paid cart quantities automatically (e.g. buying 1× Baju Melayu + 2× Kurta credits +1 and +2 in one tap) and mints the reward voucher automatically on completion with overflow rollover. Quick Bill and Manual Give also show simple − / + steppers, and owners can adjust customer stamps anytime in CRM.',
        ],
        ms: [
          'Skrol ke bawah pada tab Setem ke bahagian Kad Setem Produk (atau ketik Urus › pada baris Kad Produk dalam Enjin Kesetiaan) (Rajah 04) dan tekan + Tambah Kad.',
          'Di bawah Produk Layak, ketik Pilih produk dan tandakan satu atau lebih item Katalog yang layak untuk kad ini — setiap item hanya boleh aktif pada satu kad pada satu masa bagi mengelak setem berganda secara tidak sengaja.',
          'Di bawah Peraturan Kad (Rajah 05), masukkan Nama kad yang jelas (cth. Signature Fade Card), laraskan Setem diperlukan (2–50) menggunakan butang − / +, pilih Ganjaran tamat kad (Item Percuma, Diskaun %, atau Diskaun RM), dan tetapkan Tempoh sah baucar.',
          'Semak pratonton kad kredit Risev langsung di bawah Pratonton Kad — ketik Ubah Suai untuk melaras warna kad serta ikon setem, dan ketik "Ketik kad untuk terbalikkan" bagi menyemak susunan grid setem yang seimbang di bahagian belakang sebelum menyimpan.',
          'Semasa bayaran POS atau Tempahan Dalam Talian, Risev mengira kuantiti item yang dibayar secara automatik (cth. beli 1× Baju Melayu + 2× Kurta terus kredit +1 dan +2 dalam satu ketikan) dan mengeluarkan baucar ganjaran secara automatik bersama baki setem lebihan. Bil Pantas dan Beri Manual turut menyediakan butang − / +, dan pemilik boleh melaras setem pelanggan bila-bila masa di CRM.',
        ],
      },
      callout: {
        kind: 'tip',
        title: {
          en: 'Coexist or go 100% Per-Item · Free = 1 Active · Plus & PRO = Unlimited',
          ms: 'Guna Bersama atau 100% Ikut Produk · Percuma = 1 Aktif · Plus & PRO = Tanpa Had',
        },
        body: {
          en: 'Want per-item stamp cards only? Simply toggle the General Stamp Card OFF at the top — your Product Stamp Cards stay live and automatically promote to the top of your customer\'s wallet card. Free accounts include up to 5 active rewards and 1 active Product Stamp Card; upgrade to Risev Plus (RM 49/mo) or Risev PRO (RM 97/mo) for unlimited rewards and unlimited Product Stamp Cards.',
          ms: 'Mahu guna kad setem ikut produk sahaja? Matikan sahaja Kad Setem Umum di bahagian atas — Kad Setem Produk anda kekal aktif dan automatik dipaparkan di bahagian teratas kad pelanggan. Akaun Percuma merangkumi sehingga 5 ganjaran aktif dan 1 Kad Setem Produk aktif; naik taraf ke Risev Plus (RM 49/bln) atau Risev PRO (RM 97/bln) untuk ganjaran dan Kad Setem Produk tanpa had.',
        },
      },
      figures: [
        {
          src: {
            en: '/guides/loyalty-cards-and-rewards/en/04_product_stamp_cards.png',
            ms: '/guides/loyalty-cards-and-rewards/ms/04_product_stamp_cards.png',
          },
          figureNo: '04',
          caption: {
            en: 'Product Stamp Cards section inside Rewards → Stamps: toggle individual cards on/off without losing customer progress, edit linked items, or tap + Add Card to create a new card.',
            ms: 'Bahagian Kad Setem Produk dalam Ganjaran → Setem: jeda atau aktifkan kad individu tanpa memadam kemajuan pelanggan, edit item berkaitan, atau tekan + Tambah Kad untuk cipta kad baharu.',
          },
          alt: {
            en: 'Risev Product Stamp Cards list with active toggles and PRO quota status',
            ms: 'Senarai Kad Setem Produk Risev dengan suis aktif dan status kuota PRO',
          },
        },
        {
          src: {
            en: '/guides/loyalty-cards-and-rewards/en/05_product_stamp_editor.png',
            ms: '/guides/loyalty-cards-and-rewards/ms/05_product_stamp_editor.png',
          },
          figureNo: '05',
          caption: {
            en: 'Edit Product Card screen: choose qualifying products, configure Card Rules (name, stamps required, completion reward, validity), and inspect the live flippable Risev credit card preview.',
            ms: 'Skrin Edit Kad Produk: pilih produk yang layak, tetapkan Peraturan Kad (nama, setem diperlukan, ganjaran tamat kad, tempoh sah), dan semak pratonton kad kredit Risev langsung yang boleh dipusing.',
          },
          alt: {
            en: 'Risev Product Stamp Card Editor showing Qualifying Products, Card Rules, and live flippable Risev credit card preview',
            ms: 'Editor Kad Setem Produk Risev memaparkan Produk Layak, Peraturan Kad, dan pratonton kad kredit Risev langsung yang boleh dipusing',
          },
        },
      ],
    },
  ],
  checklistTitle: {
    en: 'Loyalty Card Launch Checklist',
    ms: 'Senarai Semak Kad Kesetiaan',
  },
  checklists: [
    {
      heading: { en: 'Rules & Prize', ms: 'Peraturan & Hadiah' },
      items: {
        en: [
          'Enabled Stamps (and/or Points) and set a realistic stamp goal (5–10).',
          'Checked Minimum Spend per Stamp matches your lowest qualifying item.',
          'Linked Free-Item rewards to real items from your Catalogue.',
          'Optional: Created Product Stamp Cards for high-value or multi-tier products.',
        ],
        ms: [
          'Sudah aktifkan Setem (dan/atau Mata) serta sasaran realistik (5–10).',
          'Sudah semak Belanja Minimum per Setem sepadan dengan harga servis asas.',
          'Sudah pautkan ganjaran Item Percuma kepada item sebenar di Katalog.',
          'Pilihan: Sudah cipta Kad Setem Produk untuk produk berbeza harga atau kategori.',
        ],
      },
    },
    {
      heading: { en: 'Brand & Automation', ms: 'Jenama & Automasi' },
      items: {
        en: [
          'Customised card colours and checked both front & back preview.',
          'Turned on Birthday Pass Automation to delight regulars automatically.',
        ],
        ms: [
          'Sudah sesuaikan warna kad dan semak pratonton depan & belakang.',
          'Sudah aktifkan Automasi Baucar Hari Jadi untuk pelanggan tetap.',
        ],
      },
    },
  ],
  faqs: [
    {
      question: {
        en: 'Should I use Stamps or Points for my shop?',
        ms: 'Patutkah saya guna Setem atau Mata untuk kedai saya?',
      },
      answer: {
        en: 'Stamps work best when most customers buy similar items (barbershops, cafés, car washes — e.g. 10 cuts = 1 free). Points work best when bill sizes vary widely (retail, restaurants, clinics — e.g. spend RM 1 = 1 point). You can also enable both.',
        ms: 'Setem paling sesuai apabila pelanggan membeli servis yang hampir sama (barbershop, kafe, car wash — cth. 10 kali = 1 percuma). Mata paling sesuai jika jumlah bil berbeza-beza (kedai runcit, restoran, klinik — cth. belanja RM 1 = 1 mata). Anda juga boleh aktifkan kedua-duanya.',
      },
    },
    {
      question: {
        en: 'When should I use Product Stamp Cards instead of a General Stamp Card?',
        ms: 'Bilakah saya patut guna Kad Setem Produk berbanding Kad Setem Umum?',
      },
      answer: {
        en: 'Use Product Stamp Cards when you sell items at different price tiers and want separate rewards per item (e.g. 10× Baju Melayu = Free Kurta, 10× Kurta = Free Butang, 10× Butang = Free 1 Butang). Buying 3× Kurta in one receipt automatically awards +3 stamps on the Kurta card, while redeemed RM 0 free items never self-stamp. Free accounts include 1 active Product Stamp Card; Risev Plus (RM 49/mo) and Risev PRO (RM 97/mo) unlock unlimited cards.',
        ms: 'Gunakan Kad Setem Produk apabila anda menjual item pada tahap harga berbeza dan mahu ganjaran berasingan bagi setiap produk (cth. 10× Baju Melayu = Percuma Kurta, 10× Kurta = Percuma Butang, 10× Butang = Percuma 1 Butang). Pembelian 3× Kurta dalam satu resit akan memberi +3 setem secara automatik pada kad Kurta, manakala item percuma RM 0 yang ditebus tidak memberi setem pada dirinya sendiri. Akaun Percuma merangkumi 1 Kad Setem Produk aktif; Risev Plus (RM 49/bln) dan Risev PRO (RM 97/bln) membuka jumlah tanpa had.',
      },
    },
    {
      question: {
        en: 'Why did a customer spend RM 10 and not get a stamp?',
        ms: 'Kenapa pelanggan belanja RM 10 tetapi setem tidak naik?',
      },
      answer: {
        en: 'Check your Minimum Spend per Stamp under Rewards. If it is set to RM 15 or RM 20, an RM 10 bill will not automatically earn a stamp until you lower that minimum.',
        ms: 'Semak tetapan Belanja Minimum per Setem di bahagian Ganjaran. Jika ditetapkan kepada RM 15 atau RM 20, bil RM 10 tidak akan menaikkan setem secara automatik sehingga anda menurunkan had minimum tersebut.',
      },
    },
  ],
  glossary: [
    {
      term: { en: 'Stamp Goal', ms: 'Sasaran Setem' },
      definition: { en: 'Total stamps needed to unlock the main reward (e.g. 10 stamps)', ms: 'Jumlah setem diperlukan untuk membuka ganjaran utama (cth. 10 setem)' },
    },
    {
      term: { en: 'Min. Spend', ms: 'Belanja Minimum' },
      definition: { en: 'Lowest bill amount required to earn 1 stamp', ms: 'Jumlah bil paling rendah untuk melayakkan 1 setem' },
    },
    {
      term: { en: 'Birthday Pass', ms: 'Pas Hari Jadi' },
      definition: { en: 'Automatic voucher delivered to a customer\'s phone on their birthday', ms: 'Baucar automatik dihantar ke telefon pelanggan pada hari lahir mereka' },
    },
    {
      term: { en: 'Voucher', ms: 'Baucar' },
      definition: { en: 'Unlocked reward ticket with a QR code ready to scan at your counter', ms: 'Tiket ganjaran yang sudah dibuka lengkap dengan kod QR untuk diimbas di kaunter' },
    },
  ],
  pdfFileName: {
    en: 'Risev-Guide-02-Loyalty-Cards-Rewards-EN.pdf',
    ms: 'Risev-Panduan-02-Kad-Kesetiaan-Ganjaran-BM.pdf',
  },
};
