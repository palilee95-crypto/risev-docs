import type { Playbook } from './types';

export const branchesQuotaAndPro: Playbook = {
  order: 8,
  slug: 'branches-quota-and-pro',
  topic: 'growth',
  kicker: {
    en: 'MERCHANT HANDBOOK · GUIDE 08',
    ms: 'BUKU PANDUAN PENIAGA · PANDUAN 08',
  },
  badge: {
    en: 'GUIDE 08 · BRANCHES, QUOTA & PRO',
    ms: 'PANDUAN 08 · CAWANGAN, KUOTA & PRO',
  },
  title: {
    en: 'Multi-Outlet Branches, Customer Quota & Risev PRO',
    ms: 'Urus Banyak Cawangan, Kuota Pelanggan & Pelan Risev PRO',
  },
  summary: {
    en: 'Understand how your lifetime customer quota works, when to top up extra slots versus upgrading to Risev PRO, and how to connect multiple branches under one owner dashboard.',
    ms: 'Fahami bagaimana kuota pelanggan seumur hidup berfungsi, bila perlu tambah slot berbanding naik taraf ke Risev PRO, dan cara menyambung banyak cawangan di bawah satu akaun pemilik.',
  },
  readTime: {
    en: '5 min read',
    ms: '5 minit bacaan',
  },
  icon: 'building',
  keywords: [
    'branch',
    'branches',
    'cawangan',
    'outlet',
    'hq',
    'multi outlet',
    'quota',
    'kuota',
    'customer quota',
    'kuota pelanggan',
    'slot',
    'top up',
    'tambah slot',
    'pro',
    'risev pro',
    'upgrade',
    'naik taraf',
    'subscription',
    'langganan',
    'stand',
    'extra stand',
    'lifetime',
    'seumur hidup',
  ],
  overview: [
    {
      stepNo: '01',
      label: { en: 'Customer Quota', ms: 'Kuota Pelanggan' },
      detail: { en: 'One-time lifetime slots explained', ms: 'Maksud slot seumur hidup' },
    },
    {
      stepNo: '02',
      label: { en: 'Top Up vs PRO', ms: 'Tambah Slot vs PRO' },
      detail: { en: 'Pick the plan that fits your shop', ms: 'Pilih pelan sesuai dengan kedai' },
    },
    {
      stepNo: '03',
      label: { en: 'Add Branches', ms: 'Tambah Cawangan' },
      detail: { en: 'Track all outlets from one phone', ms: 'Pantau semua cawangan dari satu telefon' },
    },
  ],
  steps: [
    {
      number: '01',
      title: {
        en: 'Understand Your Lifetime Customer Quota',
        ms: 'Fahami Kuota Pelanggan Seumur Hidup Anda',
      },
      duration: { en: '2 minutes', ms: '2 minit' },
      path: {
        en: 'Home → Customer Quota Card',
        ms: 'Utama → Kad Kuota Pelanggan',
      },
      intro: {
        en: 'Your Risev NFC Stand comes with a built-in Lifetime Customer Quota (no monthly fee required). Here is the simple rule that surprises most merchants in a good way:',
        ms: 'Stand NFC Risev anda hadir bersama Kuota Pelanggan Seumur Hidup terbina (tiada yuran bulanan wajib). Ini satu fakta penting yang sangat menguntungkan peniaga:',
      },
      instructions: {
        en: [
          'Every unique phone number that joins your loyalty card counts as 1 customer slot — only once.',
          'When that same customer returns 5, 20, or 100 times to collect stamps and redeem vouchers, it uses ZERO extra quota!',
          'Your Home dashboard always shows your live ring: how many unique customers you have collected and how many slots remain.',
          'Your quota never expires at the end of the month — it stays yours for life.',
        ],
        ms: [
          'Setiap nombor telefon unik yang menyertai kad kesetiaan anda dikira sebagai 1 slot pelanggan — sekali sahaja.',
          'Apabila pelanggan yang sama datang semula 5, 20, atau 100 kali untuk kumpul setem dan tebus baucar, ia menggunakan SIFAR kuota tambahan!',
          'Papan pemuka Utama sentiasa memaparkan graf langsung: jumlah pelanggan unik terkumpul dan baki slot yang tinggal.',
          'Kuota anda tidak luput pada hujung bulan — ia kekal milik kedai anda seumur hidup.',
        ],
      },
      callout: {
        kind: 'tip',
        title: { en: 'Good news for growing shops', ms: 'Berita baik untuk kedai yang berkembang' },
        body: {
          en: 'You never lose existing customers even if your quota reaches 100%. Existing members can keep collecting stamps and redeeming rewards while you add more slots or upgrade.',
          ms: 'Anda tidak akan kehilangan pelanggan sedia ada walaupun kuota mencapai 100%. Ahli sedia ada masih boleh mengumpul setem dan menebus ganjaran sementara anda menambah slot atau naik taraf.',
        },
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
            en: 'Check your Customer Quota ring and Upgrade Plan card anytime on the Bento Dashboard.',
            ms: 'Semak graf Kuota Pelanggan dan kad Naik Taraf Pelan bila-bila masa pada Papan Pemuka Bento.',
          },
          alt: {
            en: 'Risev Home Dashboard Customer Quota Ring',
            ms: 'Graf Kuota Pelanggan Papan Pemuka Utama Risev',
          },
        },
      ],
    },
    {
      number: '02',
      title: {
        en: 'Top Up +1,500 Lifetime Slots, or Upgrade to Plus / PRO',
        ms: 'Tambah +1,500 Slot Seumur Hidup, atau Naik Taraf ke Plus / PRO',
      },
      duration: { en: '2 minutes', ms: '2 minit' },
      path: {
        en: 'Profile → Subscription & Plan (or Dashboard → Get more customers?)',
        ms: 'Profil → Langganan & Pelan (atau Papan Pemuka → Dapatkan lebih pelanggan?)',
      },
      intro: {
        en: 'Risev gives you three flexible ways to grow as your customer base expands — zero forced upgrades:',
        ms: 'Risev memberi anda tiga cara fleksibel untuk berkembang apabila bilangan pelanggan semakin ramai — tiada paksaan naik taraf:',
      },
      table: {
        title: {
          en: 'Quick Comparison: +1,500 Quota Pack vs Risev Plus vs Risev PRO',
          ms: 'Perbandingan Ringkas: Pek Kuota +1,500 vs Risev Plus vs Risev PRO',
        },
        textColumns: true,
        headers: {
          en: ['What You Need', 'One-Time +1,500 Pack', 'Risev Plus (RM 49/mo)', 'Risev PRO (RM 97/mo)'],
          ms: ['Keperluan Kedai', 'Pek Sekali Bayar +1,500', 'Risev Plus (RM 49/bln)', 'Risev PRO (RM 97/bln)'],
        },
        rows: {
          en: [
            { cells: ['Price', 'RM 199 one-time', 'RM 49/mo · RM 470/yr', 'RM 97/mo · RM 931/yr'], boldRow: true },
            { cells: ['Customer Quota', '+1,500 lifetime slots', 'Stand quota (+RM 199 pack)', 'Unlimited'], highlightLast: true },
            { cells: ['Counter Power Tools (Walk-in POS, Print, Stock, SST)', 'Free tier', 'Included', 'Included'] },
            { cells: ['Online Bookings, Rewards & Product Stamp Cards', 'Free caps', 'Unlimited', 'Unlimited'] },
            { cells: ['Staff Accounts', '1 staff account', 'Up to 5 active staff', 'Unlimited'], highlightLast: true },
            { cells: ['Multi-Branch & Additional Outlets', '1 branch (HQ)', '1 branch (HQ)', '1 HQ + RM 30/mo (RM 288/yr) per extra branch'], highlightLast: true },
            { cells: ['Payroll, Profit, Table QR & KDS', 'Locked', 'Locked', 'Included'], highlightLast: true },
          ],
          ms: [
            { cells: ['Harga', 'RM 199 sekali bayar', 'RM 49/bln · RM 470/thn', 'RM 97/bln · RM 931/thn'], boldRow: true },
            { cells: ['Kuota Pelanggan', '+1,500 slot seumur hidup', 'Kuota stand (+pek RM 199)', 'Tanpa Had'], highlightLast: true },
            { cells: ['Alat Kuasa Kaunter (POS Walk-in, Cetak, Stok, SST)', 'Pelan Percuma', 'Termasuk', 'Termasuk'] },
            { cells: ['Tempahan Dalam Talian, Ganjaran & Kad Setem Produk', 'Had Percuma', 'Tanpa Had', 'Tanpa Had'] },
            { cells: ['Akaun Staf', '1 akaun staf', 'Sehingga 5 staf aktif', 'Tanpa Had'], highlightLast: true },
            { cells: ['Pelbagai Cawangan & Outlet Tambahan', '1 cawangan (HQ)', '1 cawangan (HQ)', '1 HQ + RM 30/bln (RM 288/thn) setiap cawangan'], highlightLast: true },
            { cells: ['Slip Gaji, Untung, QR Meja & KDS', 'Terkunci', 'Terkunci', 'Termasuk'], highlightLast: true },
          ],
        },
      },
      instructions: {
        en: [
          'Open Profile → Subscription & Plan (or click the gold Get more customers? card on your Dashboard).',
          'Need more unique customer slots with zero monthly bills? Tap the gold Get more customers? card on your Dashboard (or Add Customer Slots on Subscription) to open the Add Customer Quota sheet (Figure 02) and buy the one-time +1,500 lifetime customer pack for RM 199 via FPX, Card, or DuitNow QR.',
          'Running a busy single-outlet counter? Upgrade to Risev Plus (RM 49/mo or RM 470/yr) for Walk-in Guest POS, Thermal Printing, Barcode Scanner, Stock Tracking, Open Tickets, Split Payments, SST, Campaigns, and Booking Deposits.',
          'Expanding to 2+ branches, 6+ staff, or full restaurant & payroll operations? Upgrade to Risev PRO (RM 97/mo or RM 931/yr for 1 HQ, plus RM 30/mo or RM 288/yr per additional branch) for Unlimited Customers, Unlimited Staff, Multi-Branch, COGS & Profit, Slip Gaji, Table QR, and KDS.',
          'See our full side-by-side breakdown in the dedicated Plans & Pricing Guide (/docs/guides/plans-and-pricing).',
        ],
        ms: [
          'Buka Profil → Langganan & Pelan (atau klik kad emas Dapatkan lebih pelanggan? di Papan Pemuka anda).',
          'Perlukan lebih banyak slot pelanggan unik tanpa bil bulanan? Klik kad emas Dapatkan lebih pelanggan? di Papan Pemuka (atau Tambah Slot Pelanggan pada Langganan) untuk membuka tetingkap Tambah Kuota Pelanggan (Rajah 02) dan beli pek sekali bayar +1,500 kuota seumur hidup pada RM 199 melalui FPX, Kad, atau DuitNow QR.',
          'Mengurus kaunter satu cawangan yang sibuk? Naik taraf ke Risev Plus (RM 49/bln atau RM 470/thn) untuk POS Tetamu Walk-in, Cetakan Terma, Pengimbas Kod Bar, Penjejakan Stok, Tiket Terbuka, Bayaran Pecah, SST, Kempen, dan Deposit Tempahan.',
          'Berkembang ke 2+ cawangan, 6+ staf, atau operasi restoran & slip gaji penuh? Naik taraf ke Risev PRO (RM 97/bln atau RM 931/thn untuk 1 HQ, ditambah RM 30/bln atau RM 288/thn setiap cawangan tambahan) untuk Pelanggan Tanpa Had, Staf Tanpa Had, Pelbagai Cawangan, COGS & Untung, Slip Gaji, QR Meja, dan KDS.',
          'Lihat pecahan penuh sebelah-menyebelah dalam Panduan Pelan & Harga (/ms/docs/guides/plans-and-pricing).',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/branches-quota-and-pro/en/02_subscription_quota.png',
            ms: '/guides/branches-quota-and-pro/ms/02_subscription_quota.png',
          },
          figureNo: '02',
          wide: true,
          caption: {
            en: 'Add Customer Quota sheet: add the one-time +1,500 lifetime customer pack for RM 199 anytime on Free or Risev Plus via FPX, Card, or DuitNow QR.',
            ms: 'Tetingkap Tambah Kuota Pelanggan: tambah pek sekali bayar +1,500 kuota pelanggan seumur hidup pada RM 199 bila-bila masa pada Percuma atau Risev Plus melalui FPX, Kad, atau DuitNow QR.',
          },
          alt: {
            en: 'Risev Subscription and Lifetime Customer Quota Top-Up Screen',
            ms: 'Skrin Langganan dan Tambah Kuota Pelanggan Seumur Hidup Risev',
          },
        },
      ],
    },
    {
      number: '03',
      title: {
        en: 'Add a New Branch & Monitor All Outlets in One Place',
        ms: 'Tambah Cawangan Baharu & Pantau Semua Outlet di Satu Tempat',
      },
      duration: { en: '2 minutes', ms: '2 minit' },
      path: {
        en: 'Profile → Manage Branches (or Sidebar → Branches)',
        ms: 'Profil → Pengurusan Cawangan (atau Menu Sisi → Cawangan)',
      },
      intro: {
        en: 'Opening outlet #2, #3, or a weekend kiosk? Connect all your branches under your HQ account so customers can collect stamps at any outlet while you manage stands and compare sales side by side.',
        ms: 'Membuka cawangan ke-2, ke-3, atau kiosk hujung minggu? Sambungkan semua cawangan di bawah akaun HQ anda supaya pelanggan boleh mengumpul setem di mana-mana cawangan sementara anda mengurus stand dan membandingkan jualan semua outlet sekali gus.',
      },
      instructions: {
        en: [
          'Open Profile → Manage Branches (or Branches in the desktop sidebar) (Figure 03A). The top card displays your active outlet slots (1 HQ included with Risev PRO + any extra branch slots purchased at RM 30/mo or RM 288/yr via Chip-In), followed by three clean tabs: Branches, Stands, and Performance.',
          'Need another outlet slot? Tap + Add Slot on the Branches screen (or include extra branch slots during PRO checkout) to purchase via Chip-In — once active, tap + Add Branch (Figure 03B) to create the outlet immediately (physical NFC stands are optional and can be paired anytime under the Stands tab).',
          'When adding retail products in Catalogue, choose All Outlets so every branch shares one master product while tracking stock independently per outlet in Stocks and POS.',
          'Inside Full POS, store owners can switch active outlets in 1 tap from the outlet pill in the header (sales, Open Tickets, Cash Register shifts, and stock deductions automatically apply to the selected outlet), while branch staff stay locked to their assigned outlet.',
        ],
        ms: [
          'Buka Profil → Pengurusan Cawangan (atau Cawangan di menu sisi desktop) (Rajah 03A). Kad atas memaparkan kapasiti slot cawangan aktif anda (1 HQ termasuk dalam Risev PRO + sebarang slot cawangan tambahan yang dibeli pada RM 30/bln atau RM 288/thn melalui Chip-In), diikuti tiga tab kemas: Cawangan, Stand, dan Prestasi.',
          'Perlukan slot cawangan tambahan? Tekan + Tambah Slot pada skrin Cawangan (atau sertakan slot cawangan tambahan semasa checkout PRO) untuk membayar melalui Chip-In — sebaik aktif, tekan + Tambah Cawangan (Rajah 03B) untuk mencipta cawangan serta-merta (stand NFC fizikal adalah pilihan dan boleh dipadankan bila-bila masa pada tab Stand).',
          'Semasa menambah produk runcit dalam Katalog, pilih Semua Cawangan (All Outlets) supaya semua cawangan berkongsi satu senarai produk induk sambil menjejak stok secara berasingan bagi setiap cawangan di Stok dan POS.',
          'Di dalam POS Penuh, pemilik kedai boleh menukar cawangan aktif dengan 1 ketik daripada pil cawangan di bahagian atas (jualan, Tiket Terbuka, syif Daftar Tunai, dan tolakan stok terus direkodkan ke cawangan dipilih), manakala staf cawangan kekal dikunci pada cawangan tugasan mereka.',
        ],
      },
      callout: {
        kind: 'example',
        title: { en: 'Replacing a damaged stand without double quota?', ms: 'Mengganti stand rosak atau hilang?' },
        body: {
          en: 'Just snap a photo of your new stand’s QR sticker and send it to Risev Support on WhatsApp — our team can bind it directly to your HQ or specific branch in minutes.',
          ms: 'Ambil gambar pelekat QR stand baharu anda dan hantar ke Sokongan Risev di WhatsApp — pasukan kami boleh sambungkan terus ke HQ atau cawangan pilihan anda dalam beberapa minit.',
        },
      },
      figures: [
        {
          src: {
            en: '/guides/branches-quota-and-pro/en/03_branches_list.png',
            ms: '/guides/branches-quota-and-pro/ms/03_branches_list.png',
          },
          figureNo: '03A',
          wide: true,
          caption: {
            en: 'Manage Branches screen (Risev PRO for 2+ branches): switch between Branches, Stands, and Performance tabs, view per-branch Sales & Stamps, or tap Overview / + Add Branch.',
            ms: 'Skrin Urus Cawangan (Risev PRO untuk 2+ cawangan): tukar antara tab Cawangan, Stand, dan Prestasi, semak Jualan & Setem setiap cawangan, atau tekan Ringkasan / + Tambah Cawangan.',
          },
          alt: {
            en: 'Risev Manage Branches screen showing Branches, Stands, and Performance tabs with outlet sales and stamps',
            ms: 'Skrin Urus Cawangan Risev memaparkan tab Cawangan, Stand, dan Prestasi bersama jualan dan setem outlet',
          },
        },
        {
          src: {
            en: '/guides/branches-quota-and-pro/en/04_add_branch_form.png',
            ms: '/guides/branches-quota-and-pro/ms/04_add_branch_form.png',
          },
          figureNo: '03B',
          caption: {
            en: 'Add Branch sheet: enter Branch details, link your Risev Stand activation code, and configure Manager, Contact Number, Google Review, Payment Settings, and HQ toggle.',
            ms: 'Skrin Tambah Cawangan: masukkan Maklumat cawangan, pautkan kod pengaktifan Risev Stand, dan tetapkan Pengurus, Nombor Telefon, Google Review, Tetapan Bayaran, serta suis HQ.',
          },
          alt: {
            en: 'Risev Add Branch form showing Branch details, Stand activation required row, and Branch settings',
            ms: 'Borang Tambah Cawangan Risev memaparkan Maklumat cawangan, baris wajib Pengaktifan stand, dan Tetapan cawangan',
          },
        },
      ],
    },
  ],
  checklistTitle: {
    en: 'Multi-Branch & Expansion Checklist',
    ms: 'Senarai Semak Pengembangan & Cawangan',
  },
  checklists: [
    {
      heading: { en: 'Before Opening a New Outlet', ms: 'Sebelum Membuka Cawangan Baharu' },
      items: {
        en: [
          'Create the new branch under Profile → Manage Branches',
          'Assign branch staff accounts so sales and commissions stay per-outlet',
          'Bind the new NFC stand to the new branch location',
        ],
        ms: [
          'Cipta cawangan baharu di Profil → Pengurusan Cawangan',
          'Tetapkan akaun staf cawangan supaya rekod jualan dan komisen terasing mengikut lokasi',
          'Sambungkan stand NFC baharu ke lokasi cawangan tersebut',
        ],
      },
    },
    {
      heading: { en: 'Keep Operations Running Smoothly', ms: 'Pastikan Operasi Sentiasa Lancar' },
      items: {
        en: [
          'Check your Customer Quota ring monthly before busy festive peaks',
          'Review combined multi-branch sales weekly under Manage Branches → Performance tab',
          'Save Risev WhatsApp Support (+60 10-464 8598) for fast hardware or branch help',
        ],
        ms: [
          'Semak graf Kuota Pelanggan setiap bulan sebelum musim perayaan yang sibuk',
          'Pantau jualan gabungan semua cawangan setiap minggu di bawah Urus Cawangan → tab Prestasi',
          'Simpan WhatsApp Sokongan Risev (+60 10-464 8598) untuk bantuan pantas stand atau cawangan',
        ],
      },
    },
  ],
  faqs: [
    {
      question: {
        en: 'Do I need to pay a monthly fee to keep using my Risev NFC stand?',
        ms: 'Adakah saya wajib bayar yuran bulanan untuk terus guna stand NFC Risev?',
      },
      answer: {
        en: 'No! Your NFC stand includes the Free plan forever with a built-in lifetime customer quota. Risev Plus (RM 49/mo) and Risev PRO (RM 97/mo) are completely optional upgrades when you want counter power tools, unlimited bookings, unlimited customers, or multi-branch management.',
        ms: 'Tidak wajib! Stand NFC anda disertakan pelan Percuma selamanya dengan kuota pelanggan seumur hidup terbina. Risev Plus (RM 49/bln) dan Risev PRO (RM 97/bln) adalah naik taraf pilihan apabila anda mahu alat kuasa kaunter, tempahan tanpa had, pelanggan tanpa had, atau pengurusan pelbagai cawangan.',
      },
    },
    {
      question: {
        en: 'Can customers collect stamps at Branch A and redeem at Branch B?',
        ms: 'Bolehkah pelanggan kumpul setem di Cawangan A dan tebus di Cawangan B?',
      },
      answer: {
        en: 'Yes! Because your branches are linked under your HQ brand, customers carry one loyalty card that works smoothly across all your outlets.',
        ms: 'Boleh! Kerana semua cawangan anda dipautkan di bawah jenama HQ yang sama, pelanggan hanya perlu satu kad kesetiaan yang berfungsi di semua cawangan anda.',
      },
    },
    {
      question: {
        en: 'What happens if I buy a second NFC stand for the same shop?',
        ms: 'Apa yang berlaku jika saya beli stand NFC kedua untuk kedai yang sama?',
      },
      answer: {
        en: 'Both stands connect to your shop seamlessly (great for shops with two counters or tables), and any included customer quota stacks onto your store’s total quota.',
        ms: 'Kedua-dua stand disambungkan ke kedai anda dengan lancar (sesuai untuk kedai berbilang kaunter atau meja), dan sebarang kuota pelanggan yang disertakan akan ditambah ke jumlah kuota kedai anda.',
      },
    },
    {
      question: {
        en: 'Can I cancel Risev PRO anytime?',
        ms: 'Bolehkah saya batalkan langganan Risev PRO bila-bila masa?',
      },
      answer: {
        en: 'Yes. There is no lock-in contract — if you cancel PRO later, your shop simply falls back to your lifetime NFC hardware quota and you keep all your existing customer records.',
        ms: 'Boleh. Tiada kontrak mengikat — jika anda batalkan PRO kemudian, kedai anda hanya kembali kepada kuota perkakasan seumur hidup dan semua rekod pelanggan sedia ada kekal selamat.',
      },
    },
  ],
  glossary: [
    {
      term: { en: 'Lifetime Quota', ms: 'Kuota Seumur Hidup' },
      definition: {
        en: 'The number of unique customer phone numbers your shop can collect with zero monthly expiry.',
        ms: 'Bilangan nombor telefon pelanggan unik yang boleh dikumpul oleh kedai anda tanpa tarikh luput bulanan.',
      },
    },
    {
      term: { en: 'HQ (Headquarters)', ms: 'HQ (Ibu Pejabat)' },
      definition: {
        en: 'Your main store account that owns your shared brand, loyalty card, and connected branches.',
        ms: 'Akaun kedai utama anda yang memiliki jenama, kad kesetiaan bersama, dan semua cawangan yang disambungkan.',
      },
    },
    {
      term: { en: 'Risev PRO', ms: 'Risev PRO' },
      definition: {
        en: 'Optional upgrade unlocking unlimited customer quota, unlimited online bookings, and unlimited staff & branches.',
        ms: 'Pelan naik taraf pilihan yang membuka kuota pelanggan tanpa had, tempahan online tanpa had, serta staf & cawangan tanpa had.',
      },
    },
    {
      term: { en: 'Slot Top-Up', ms: 'Tambah Slot' },
      definition: {
        en: 'A one-time pack that permanently adds more unique customer slots to your shop.',
        ms: 'Pek sekali bayar yang menambah slot pelanggan unik secara kekal untuk kedai anda.',
      },
    },
  ],
  pdfFileName: {
    en: 'Risev-Guide-08-Branches-Quota-PRO-EN.pdf',
    ms: 'Risev-Panduan-08-Cawangan-Kuota-PRO-BM.pdf',
  },
};
