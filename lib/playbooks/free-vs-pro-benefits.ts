import type { Playbook } from './types';

export const freeVsProBenefits: Playbook = {
  slug: 'free-vs-pro-benefits',
  topic: 'growth',
  edition: {
    en: 'Plan Comparison',
    ms: 'Perbandingan Pelan',
  },
  kicker: {
    en: 'PLANS & PRICING · NO PRO VS RISEV PRO',
    ms: 'PELAN & HARGA · TANPA PRO VS RISEV PRO',
  },
  badge: {
    en: 'NO PRO (FREE) · RISEV PRO · LIMITS & BENEFITS',
    ms: 'TANPA PRO (PERCUMA) · RISEV PRO · HAD & MANFAAT',
  },
  title: {
    en: 'No PRO (Free) vs Risev PRO: Full Benefits Comparison',
    ms: 'Tanpa PRO (Percuma) vs Risev PRO: Perbandingan Manfaat Penuh',
  },
  summary: {
    en: 'Risev never locks away core features. See exactly what comes included for free with every NFC Stand, and every unlimited cap you unlock when upgrading to Risev PRO.',
    ms: 'Risev tidak pernah menyekat ciri teras. Lihat senarai lengkap semua yang disertakan secara percuma bersama setiap Stand NFC, serta kelayakan tanpa had yang dibuka apabila anda naik taraf ke Risev PRO.',
  },
  readTime: {
    en: '3 min read',
    ms: '3 minit bacaan',
  },
  icon: 'sparkles',
  keywords: [
    'free',
    'no pro',
    'tanpa pro',
    'percuma',
    'pro',
    'risev pro',
    'pricing',
    'harga',
    'benefits',
    'manfaat',
    'limits',
    'had',
    'comparison',
    'perbandingan',
    'quota',
    'kuota',
    'product stamp cards',
    'kad setem produk',
    'bookings',
    'tempahan',
    'staff',
    'staf',
    'broadcast',
    'analytics',
  ],
  overview: [
    {
      stepNo: '01',
      label: { en: 'No Feature Lockout', ms: 'Tiada Sekatan Ciri' },
      detail: { en: 'Every core tool is open on Free', ms: 'Semua alat teras dibuka pada Percuma' },
    },
    {
      stepNo: '02',
      label: { en: 'Side-by-Side Table', ms: 'Jadual Perbandingan' },
      detail: { en: 'Exact Free vs PRO limits', ms: 'Had tepat Percuma vs PRO' },
    },
    {
      stepNo: '03',
      label: { en: 'When to Upgrade', ms: 'Bila Perlu Naik Taraf' },
      detail: { en: 'Pick what fits your shop size', ms: 'Pilih ikut saiz kedai anda' },
    },
  ],
  steps: [
    {
      number: '01',
      title: {
        en: 'Zero Feature Lockout — Included Free With Every Stand',
        ms: 'Tiada Sekatan Ciri — Percuma Bersama Setiap Stand NFC',
      },
      duration: { en: '~1 min', ms: '~1 minit' },
      intro: {
        en: 'Unlike traditional POS apps that put basic tools behind expensive monthly add-ons, Risev gives every merchant access to the full platform from Day 1 — with RM 0 monthly fee:',
        ms: 'Tidak seperti aplikasi POS biasa yang mengunci fungsi asas di sebalik bayaran bulanan mahal, Risev membuka akses penuh platform kepada setiap peniaga sejak Hari 1 — dengan yuran bulanan RM 0:',
      },
      instructions: {
        en: [
          'Full POS & Counter Checkout: Item catalogue, options & add-ons, Quick Bill, Cash/QR/Card/Transfer & Split Payments, optional Tax/SST & Service Charge, Open Tickets, Cash Register Shifts (Petty Cash & Closing Z-Reports), and 58mm/80mm Thermal Printing.',
          'Digital Loyalty & Automation: General Stamp Card, Points System, 2 active per-item Product Stamp Cards, Rewards Catalogue (up to 5 active rewards), automatic Birthday Vouchers, and Digital Receipts.',
          'Online Booking Storefront: Public booking link (risev.app/b/your-shop), in-store & Door-to-Door service areas with transport fee, advance notice & cancellation timing rules, and booking QR deposit verification.',
          'Team & Payroll Tools: Up to 5 staff accounts, role permissions (including blind cash counting & optional payslip sales hiding), GPS/shift attendance, commission tracking, and monthly Slip Gaji PDFs.',
        ],
        ms: [
          'POS Penuh & Kaunter: Katalog item, pilihan & add-on, Bil Pantas, Tunai/QR/Kad/Pindahan & Bayaran Pecah, Cukai/SST & Caj Servis pilihan, Tiket Terbuka, Syif Daftar Tunai (Petty Cash & Laporan Z), dan Cetakan Terma 58mm/80mm.',
          'Kesetiaan Digital & Automasi: Kad Setem Umum, Sistem Mata, 2 Kad Setem Produk aktif, Katalog Ganjaran (sehingga 5 ganjaran aktif), Baucar Hari Jadi automatik, dan Resit Digital.',
          'Laman Tempahan Dalam Talian: Pautan tempahan awam (risev.app/b/kedai-anda), tempahan di kedai & Door-to-Door dengan caj pengangkutan, peraturan masa tempahan, dan semakan deposit QR.',
          'Pengurusan Pasukan & Gaji: Sehingga 5 akaun staf, kebenaran peranan (termasuk kiraan tunai buta & sembunyi jumlah jualan slip gaji), kehadiran syif, komisen staf, dan PDF Slip Gaji bulanan.',
        ],
      },
      callout: {
        kind: 'tip',
        title: {
          en: 'Our golden rule: never gate features — only the amount',
          ms: 'Prinsip utama kami: tiada ciri disekat — hanya had jumlah',
        },
        body: {
          en: 'You can launch, run Full POS, collect stamps, accept online bookings, and pay staff commissions without ever paying a monthly subscription. Upgrade to PRO only when your shop outgrows the generous Free caps.',
          ms: 'Anda boleh mula berniaga, guna POS Penuh, kumpul setem, terima tempahan dalam talian, dan kira komisen staf tanpa yuran bulanan wajib. Naik taraf ke PRO hanya apabila kedai anda melebihi had Percuma.',
        },
      },
    },
    {
      number: '02',
      title: {
        en: 'Exact Comparison: No PRO (Free) vs Risev PRO',
        ms: 'Perbandingan Tepat: Tanpa PRO (Percuma) vs Risev PRO',
      },
      duration: { en: '~1 min', ms: '~1 minit' },
      path: {
        en: 'Profile → Subscription (Upgrade PRO)',
        ms: 'Profil → Langganan (Naik PRO)',
      },
      table: {
        title: {
          en: 'No PRO (Free Stand) vs Risev PRO — Complete Breakdown',
          ms: 'Tanpa PRO (Stand Percuma) vs Risev PRO — Pecahan Penuh',
        },
        subtitle: {
          en: 'Every limit below matches the live rules enforced in Risev.',
          ms: 'Setiap had di bawah sepadan tepat dengan peraturan langsung dalam sistem Risev.',
        },
        headers: {
          en: ['Capability', 'No PRO (Free)', 'Risev PRO'],
          ms: ['Keupayaan', 'Tanpa PRO (Percuma)', 'Risev PRO'],
        },
        rows: {
          en: [
            { cells: ['Monthly Subscription', 'RM 0 forever', 'Monthly or Yearly (Save 20%)'] },
            { cells: ['Customer Quota (Unique Members)', 'Stand lifetime quota (+ optional add-on packs)', 'Unlimited'], highlightLast: true },
            { cells: ['Online Bookings / Month', 'Up to 50 bookings / month', 'Unlimited'], highlightLast: true },
            { cells: ['Staff Accounts', 'Up to 5 active staff', 'Unlimited'], highlightLast: true },
            { cells: ['Product Stamp Cards (Per-Item)', 'Up to 2 active cards', 'Unlimited'], highlightLast: true },
            { cells: ['Active Rewards Catalogue', 'Up to 5 active rewards', 'Unlimited'], highlightLast: true },
            { cells: ['Analytics & Sales History', 'Last 30 days', 'Unlimited full history'], highlightLast: true },
            { cells: ['Broadcast Recipients / Blast', 'Up to 100 customers', 'Unlimited'], highlightLast: true },
            { cells: ['Full POS, Shifts, Z-Reports & Printing', 'Included Free', 'Included'], boldRow: true },
            { cells: ['General Stamp Card, Points & Birthday', 'Included Free', 'Included'], boldRow: true },
            { cells: ['Staff Attendance, Commissions & Slip Gaji', 'Included Free', 'Included'], boldRow: true },
          ],
          ms: [
            { cells: ['Langganan Bulanan', 'RM 0 selamanya', 'Bulanan atau Tahunan (Jimat 20%)'] },
            { cells: ['Kuota Pelanggan (Ahli Unik)', 'Kuota seumur hidup stand (+ pek tambahan)', 'Tanpa Had'], highlightLast: true },
            { cells: ['Tempahan Dalam Talian / Bulan', 'Sehingga 50 tempahan / bulan', 'Tanpa Had'], highlightLast: true },
            { cells: ['Akaun Staf', 'Sehingga 5 staf aktif', 'Tanpa Had'], highlightLast: true },
            { cells: ['Kad Setem Produk (Ikut Item)', 'Sehingga 2 kad aktif', 'Tanpa Had'], highlightLast: true },
            { cells: ['Katalog Ganjaran Aktif', 'Sehingga 5 ganjaran aktif', 'Tanpa Had'], highlightLast: true },
            { cells: ['Rekod Analitik & Jualan', '30 hari terakhir', 'Tanpa had (rekod penuh)'], highlightLast: true },
            { cells: ['Penerima Siaran / Hebahan', 'Sehingga 100 pelanggan', 'Tanpa Had'], highlightLast: true },
            { cells: ['POS Penuh, Syif, Laporan Z & Cetakan', 'Termasuk Percuma', 'Termasuk'], boldRow: true },
            { cells: ['Kad Setem Umum, Mata & Hari Jadi', 'Termasuk Percuma', 'Termasuk'], boldRow: true },
            { cells: ['Kehadiran Staf, Komisen & Slip Gaji', 'Termasuk Percuma', 'Termasuk'], boldRow: true },
          ],
        },
      },
      instructions: {
        en: [
          'Open Profile → Subscription (Figure 01) anytime to view live pricing, switch between Monthly and Annually (20% savings), or check your active entitlements.',
          'If you ever pause PRO later, your existing customers, vouchers, and historical sales stay completely safe — you simply return to the Free limits for newly added items.',
        ],
        ms: [
          'Buka Profil → Langganan (Rajah 01) bila-bila masa untuk melihat harga terkini, tukar antara Bulanan dan Tahunan (jimat 20%), atau semak kelayakan aktif anda.',
          'Jika anda menamatkan PRO kemudian hari, semua pelanggan sedia ada, baucar, dan rekod jualan kekal selamat — anda cuma kembali kepada had Percuma untuk penambahan baharu.',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/free-vs-pro-benefits/en/01_pro_plan_overview.png',
            ms: '/guides/free-vs-pro-benefits/ms/01_pro_plan_overview.png',
          },
          figureNo: '01',
          caption: {
            en: 'Subscription screen: compare Monthly vs Annual (Save 20%) billing and inspect your unlimited PRO entitlements in one tap.',
            ms: 'Skrin Langganan: bandingkan bil Bulanan vs Tahunan (Jimat 20%) dan semak semua kelayakan tanpa had PRO dalam satu ketikan.',
          },
          alt: {
            en: 'Risev PRO Subscription and Plan Benefits screen',
            ms: 'Skrin Langganan dan Manfaat Pelan Risev PRO',
          },
        },
      ],
    },
    {
      number: '03',
      title: {
        en: 'Which One Fits Your Business Right Now?',
        ms: 'Yang Mana Sesuai Untuk Bisnes Anda Sekarang?',
      },
      duration: { en: '~1 min', ms: '~1 minit' },
      optionCards: [
        {
          badge: { en: 'NO MONTHLY FEE', ms: 'TIADA YURAN BULANAN' },
          title: { en: 'Stay on No PRO (Free)', ms: 'Kekal Tanpa PRO (Percuma)' },
          lead: {
            en: 'Ideal for solo owners, new kiosks, and growing neighborhood shops.',
            ms: 'Sesuai untuk pemilik solo, kiosk baharu, dan kedai kejiranan yang sedang berkembang.',
          },
          body: {
            en: 'You get Full POS, General Stamp Card + Points, up to 2 Product Stamp Cards, 5 active catalogue rewards, 50 bookings/month, and up to 5 staff accounts at RM 0/month.',
            ms: 'Anda dapat POS Penuh, Kad Setem Umum + Mata, sehingga 2 Kad Setem Produk, 5 ganjaran katalog aktif, 50 tempahan/bulan, dan sehingga 5 akaun staf pada RM 0/bulan.',
          },
          example: {
            en: 'Example: A 3-chair barbershop or home baker doing ~30 online bookings/month with 1 General Stamp Card and 2 Product Stamp Cards.',
            ms: 'Contoh: Kedai gunting 3 kerusi atau pembuat kek rumah dengan ~30 tempahan/bulan, 1 Kad Setem Umum dan 2 Kad Setem Produk.',
          },
        },
        {
          badge: { en: 'BEST FOR GROWING SHOPS', ms: 'TERBAIK UNTUK KEDAI SIBUK' },
          popular: true,
          title: { en: 'Upgrade to Risev PRO', ms: 'Naik Taraf ke Risev PRO' },
          lead: {
            en: 'Built for busy outlets, multi-product boutiques, and high-volume teams.',
            ms: 'Direka untuk kedai sibuk, butik pelbagai produk, dan pasukan yang ramai.',
          },
          body: {
            en: 'Removes every cap at once: unlimited unique customers, unlimited monthly bookings, unlimited Product Stamp Cards (e.g. Kurta + Baju Melayu + Butang + Sampin), unlimited staff, full lifetime analytics, and unlimited broadcasts.',
            ms: 'Membuka semua had sekaligus: pelanggan unik tanpa had, tempahan bulanan tanpa had, Kad Setem Produk tanpa had (cth. Kurta + Baju Melayu + Butang + Sampin), staf tanpa had, rekod analitik penuh, dan hebahan tanpa had.',
          },
          example: {
            en: 'Example: An apparel boutique running 4 per-item stamp cards, a busy car wash with 120+ bookings/month, or a 2-branch salon with 8 staff.',
            ms: 'Contoh: Butik pakaian dengan 4 kad setem ikut produk, car wash sibuk dengan 120+ tempahan/bulan, atau salun 2 cawangan dengan 8 staf.',
          },
        },
      ],
      instructions: {
        en: [
          'Start on Free until you actually hit a cap — Risev will clearly show your live usage (e.g. "2 / 2 active" or "45 / 50 bookings") before you ever reach it.',
          'Prefer zero monthly bills when you only need extra customers? You can still buy one-time lifetime customer slot packs anytime (see Guide 08: Branches, Quota & PRO).',
        ],
        ms: [
          'Mula secara Percuma sehingga anda benar-benar mencapai had — Risev memaparkan penggunaan semasa dengan jelas (cth. "2 / 2 aktif" atau "45 / 50 tempahan") sebelum had dicapai.',
          'Mahu kekal tanpa bil bulanan dan cuma perlukan lebih ramai pelanggan? Anda masih boleh beli pek slot pelanggan seumur hidup sekali bayar (rujuk Panduan 08: Cawangan, Kuota & PRO).',
        ],
      },
    },
  ],
  checklistTitle: {
    en: 'Quick Self-Check: Do You Need PRO Today?',
    ms: 'Semakan Pantas: Adakah Anda Perlukan PRO Hari Ini?',
  },
  checklists: [
    {
      heading: { en: 'Upgrade to PRO if you answer YES to any of these:', ms: 'Naik taraf ke PRO jika anda jawab YA pada mana-mana satu:' },
      items: {
        en: [
          'You want 3 or more active Product Stamp Cards (e.g. Kurta, Baju Melayu, Butang).',
          'Your shop receives more than 50 online bookings in a month.',
          'You manage more than 5 active staff accounts or want unlimited customer growth with zero top-ups.',
          'You want full sales analytics beyond 30 days or broadcast promos to 100+ customers at once.',
        ],
        ms: [
          'Anda mahu 3 atau lebih Kad Setem Produk aktif (cth. Kurta, Baju Melayu, Butang).',
          'Kedai anda menerima lebih daripada 50 tempahan dalam talian sebulan.',
          'Anda mengurus lebih daripada 5 akaun staf aktif atau mahu pertumbuhan pelanggan tanpa had tanpa perlu tambah slot.',
          'Anda mahu rekod analitik jualan melebihi 30 hari atau hantar hebahan promosi kepada lebih 100 pelanggan sekaligus.',
        ],
      },
    },
  ],
  faqs: [
    {
      question: {
        en: 'If I do not subscribe to PRO, can I still use Full POS, Shift Reports, and Slip Gaji?',
        ms: 'Jika saya tidak melanggan PRO, bolehkah saya tetap guna POS Penuh, Laporan Syif, dan Slip Gaji?',
      },
      answer: {
        en: 'Yes, 100%. Every core feature — Full POS, Register Shifts & Z-Reports, Thermal Printing, Online Booking, Door-to-Door service areas, Attendance, Commissions, and Slip Gaji PDFs — is included free with your Risev Stand.',
        ms: 'Ya, 100%. Semua ciri teras — POS Penuh, Syif Daftar Tunai & Laporan Z, Cetakan Terma, Tempahan Dalam Talian, kawasan Door-to-Door, Kehadiran, Komisen, dan PDF Slip Gaji — disertakan percuma bersama Stand Risev anda.',
      },
    },
    {
      question: {
        en: 'What happens to my Product Stamp Cards or staff if my PRO plan expires?',
        ms: 'Apa terjadi kepada Kad Setem Produk atau staf saya jika pelan PRO tamat tempoh?',
      },
      answer: {
        en: 'Nothing is deleted and your existing active cards, staff, and customers keep working smoothly. You are only blocked from adding new active items above the Free cap until you pause extras or renew PRO.',
        ms: 'Tiada apa yang dipadam dan kad aktif, staf, serta pelanggan sedia ada tetap berfungsi seperti biasa. Anda cuma tidak boleh menambah item aktif baharu melebihi had Percuma sehingga anda menyahaktifkan lebihan atau menyambung semula PRO.',
      },
    },
  ],
  glossary: [
    {
      term: { en: 'No PRO (Free)', ms: 'Tanpa PRO (Percuma)' },
      definition: {
        en: 'The built-in RM 0/month plan included with every Risev NFC Stand, giving full feature access with generous starter limits.',
        ms: 'Pelan terbina RM 0/bulan yang disertakan bersama setiap Stand NFC Risev dengan akses penuh semua ciri dan had permulaan yang luas.',
      },
    },
    {
      term: { en: 'Risev PRO', ms: 'Risev PRO' },
      definition: {
        en: 'Optional monthly or yearly (Save 20%) subscription that removes all caps across customers, bookings, staff, Product Stamp Cards, catalogue rewards, analytics history, and broadcasts.',
        ms: 'Langganan bulanan atau tahunan (Jimat 20%) pilihan yang membuka semua had bagi pelanggan, tempahan, staf, Kad Setem Produk, katalog ganjaran, rekod analitik, dan hebahan.',
      },
    },
  ],
  pdfFileName: {
    en: 'Risev-No-PRO-vs-PRO-Benefits-EN.pdf',
    ms: 'Risev-Tanpa-PRO-vs-PRO-Manfaat-BM.pdf',
  },
};
