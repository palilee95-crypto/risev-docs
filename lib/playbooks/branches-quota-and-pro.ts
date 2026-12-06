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
          caption: {
            en: 'Check your Customer Quota ring anytime on the Home dashboard.',
            ms: 'Semak graf Kuota Pelanggan anda bila-bila masa pada papan pemuka Utama.',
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
        en: 'Top Up One-Time Slots or Upgrade to Risev PRO',
        ms: 'Tambah Slot Sekali Bayar atau Naik Taraf ke Risev PRO',
      },
      duration: { en: '2 minutes', ms: '2 minit' },
      path: {
        en: 'Profile → Upgrade PRO (Subscription)',
        ms: 'Profil → Naik PRO (Langganan)',
      },
      intro: {
        en: 'Every core feature in Risev — loyalty cards, POS, rewards, vouchers, staff commission, and Google reviews — is already open to all merchants. You only pay when you want higher limits:',
        ms: 'Semua ciri teras Risev — kad kesetiaan, POS, ganjaran, baucar, komisen staf, dan ulasan Google — sudah terbuka untuk semua peniaga. Anda hanya perlu bayar jika mahu had yang lebih tinggi:',
      },
      table: {
        title: {
          en: 'Quick Comparison: One-Time Slot Top-Up vs Risev PRO',
          ms: 'Perbandingan Ringkas: Tambah Slot Sekali Bayar vs Risev PRO',
        },
        headers: {
          en: ['What You Need', 'NFC Stand / Slot Top-Up', 'Risev PRO'],
          ms: ['Keperluan Kedai', 'Stand NFC / Tambah Slot', 'Risev PRO'],
        },
        rows: {
          en: [
            { cells: ['Monthly fee', 'RM 0 (One-time)', 'Monthly / Yearly (Save 20%)'] },
            { cells: ['Customer Quota', 'Add lifetime packs from RM 59', 'Unlimited'], highlightLast: true },
            { cells: ['Online Bookings', 'Up to 50 / month', 'Unlimited'], highlightLast: true },
            { cells: ['Product Stamp Cards', 'Up to 2 active cards', 'Unlimited'], highlightLast: true },
            { cells: ['Staff & Branches', 'Up to 5 active staff', 'Unlimited'], highlightLast: true },
            { cells: ['Loyalty, POS, Rewards & Slip Gaji', 'Included', 'Included'], boldRow: true },
          ],
          ms: [
            { cells: ['Yuran bulanan', 'RM 0 (Sekali bayar)', 'Bulanan / Tahunan (Jimat 20%)'] },
            { cells: ['Kuota Pelanggan', 'Tambah pek seumur hidup dari RM 59', 'Tanpa Had'], highlightLast: true },
            { cells: ['Tempahan Dalam Talian', 'Sehingga 50 / bulan', 'Tanpa Had'], highlightLast: true },
            { cells: ['Kad Setem Produk', 'Sehingga 2 kad aktif', 'Tanpa Had'], highlightLast: true },
            { cells: ['Staf & Cawangan', 'Sehingga 5 staf aktif', 'Tanpa Had'], highlightLast: true },
            { cells: ['Kesetiaan, POS, Ganjaran & Slip Gaji', 'Termasuk', 'Termasuk'], boldRow: true },
          ],
        },
      },
      instructions: {
        en: [
          'Open Profile and tap the yellow Upgrade PRO badge (or Get more customers? on Home).',
          'If you run a single shop and just want more customer capacity with zero monthly bills, tap Add customer slots to buy a lifetime pack.',
          'If you run a busy shop, accept regular online bookings, or manage multiple staff & outlets, choose Risev PRO (switch to Annually to save 20%).',
          'Need an extra physical NFC stand for a second counter or outlet? Tap Get an NFC stand or message Risev Support on WhatsApp.',
          'Want a full side-by-side table to share with your team? Open our dedicated "No PRO (Free) vs Risev PRO" guide.',
        ],
        ms: [
          'Buka Profil dan tekan lencana kuning Naik PRO (atau Dapatkan lebih ramai pelanggan? di Utama).',
          'Jika anda menjalankan satu kedai dan cuma mahu kapasiti pelanggan lebih besar tanpa bil bulanan, tekan Tambah slot pelanggan untuk beli pek seumur hidup.',
          'Jika kedai anda sibuk, menerima tempahan dalam talian secara aktif, atau mengurus ramai staf & cawangan, pilih Risev PRO (tukar ke Tahunan untuk jimat 20%).',
          'Perlukan stand NFC fizikal tambahan untuk kaunter kedua atau cawangan baharu? Tekan Dapatkan stand NFC atau hubungi Sokongan Risev di WhatsApp.',
          'Mahu jadual perbandingan lengkap untuk dikongsi bersama rakan kongsi? Buka panduan khas "Tanpa PRO (Percuma) vs Risev PRO".',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/branches-quota-and-pro/en/02_subscription_quota.png',
            ms: '/guides/branches-quota-and-pro/ms/02_subscription_quota.png',
          },
          figureNo: '02',
          caption: {
            en: 'Manage your Risev PRO subscription, buy one-time lifetime customer slots, or check your active NFC bundle.',
            ms: 'Urus langganan Risev PRO, beli slot pelanggan seumur hidup sekali bayar, atau semak baki bundle stand NFC anda.',
          },
          alt: {
            en: 'Risev Subscription and Customer Quota Screen',
            ms: 'Skrin Langganan dan Kuota Pelanggan Risev',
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
          'Open Profile → Manage Branches (or Branches in the desktop sidebar) (Figure 03A). The top bar summarises your total branches and active stands across three clean tabs: Branches (outlet list with HQ badge, sales, and stamps), Stands (assign or move Risev Stands across outlets in 1 tap), and Performance (combined sales overview, All time / This month toggle, and revenue share bar — also reachable via Overview).',
          'Tap any branch row to open Branch Details for its join QR code, join link, assigned team, Google Review status, and branch editor.',
          'To open a new outlet, tap the yellow + Add Branch button (Figure 03B). Fill in Branch details (Branch name, City / Area, Full address), enter your new stand\'s activation code under Stand activation (Activate Risev Stand), and configure Branch settings (Branch Manager, Contact Number, Google Review, Payment Settings, or Set as HQ).',
          'Tap Create Branch — your new outlet and its Risev Stand are bound in one step so every tap, sale, and staff shift is tracked per branch automatically.',
        ],
        ms: [
          'Buka Profil → Pengurusan Cawangan (atau Cawangan di menu sisi desktop) (Rajah 03A). Bar atas meringkaskan jumlah cawangan dan stand aktif merentasi tiga tab kemas: Cawangan (senarai outlet dengan lencana HQ, jualan, dan setem), Stand (tetapkan atau pindahkan Risev Stand antara cawangan dengan 1 ketik), dan Prestasi (ringkasan jualan gabungan, penapis Sepanjang masa / Bulan ini, serta bar pecahan hasil — juga boleh dibuka melalui butang Ringkasan).',
          'Ketik mana-mana baris cawangan untuk membuka Butiran Cawangan bagi kod QR keahlian, pautan sertai, staf bertugas, status Ulasan Google, dan suntingan maklumat cawangan.',
          'Untuk menambah cawangan baharu, tekan butang kuning + Tambah Cawangan (Rajah 03B). Lengkapkan Maklumat cawangan (Nama cawangan, Bandar / Kawasan, Alamat penuh), masukkan kod pengaktifan stand baharu di bawah Pengaktifan stand (Aktifkan Risev Stand), dan laraskan Tetapan cawangan (Pengurus Cawangan, Nombor Telefon, Google Review, Tetapan Bayaran, atau Tetapkan sebagai HQ).',
          'Tekan Daftar Cawangan — cawangan baharu dan Risev Stand anda terus dipautkan dalam satu langkah supaya setiap tap, jualan, dan syif staf direkod secara berasingan mengikut cawangan.',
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
          caption: {
            en: 'Manage Branches screen: switch between Branches, Stands, and Performance tabs, view per-branch Sales & Stamps, or tap Overview / + Add Branch.',
            ms: 'Skrin Urus Cawangan: tukar antara tab Cawangan, Stand, dan Prestasi, semak Jualan & Setem setiap cawangan, atau tekan Ringkasan / + Tambah Cawangan.',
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
        en: 'No! Your NFC stand includes a lifetime hardware licence and built-in customer quota. Risev PRO is completely optional if you want unlimited quota, unlimited bookings, and unlimited branches/staff.',
        ms: 'Tidak wajib! Stand NFC anda dilengkapi lesen perkakasan seumur hidup dan kuota pelanggan terbina. Risev PRO adalah pilihan jika anda mahu kuota tanpa had, tempahan tanpa had, serta cawangan dan staf tanpa had.',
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
