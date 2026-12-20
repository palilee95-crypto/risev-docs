import type { Playbook } from './types';

export const customersAndReports: Playbook = {
  slug: 'customers-and-reports',
  topic: 'growth',
  edition: {
    en: 'CRM & Analytics',
    ms: 'CRM & Analitik',
  },
  kicker: {
    en: 'CUSTOMERS & REPORTS · CRM DIRECTORY · RETENTION ACTIONS · 6 REPORTS · EXPORT HUB',
    ms: 'PELANGGAN & LAPORAN · DIREKTORI CRM · TINDAKAN PENGEKALAN · 6 LAPORAN · PUSAT EKSPORT',
  },
  badge: {
    en: 'FREE (30-DAY) · PLUS & PRO (FULL HISTORY & EXCEL)',
    ms: 'PERCUMA (30 HARI) · PLUS & PRO (REKOD PENUH & EXCEL)',
  },
  title: {
    en: 'Understand Your Customers, Follow Up & Read All 6 Reports',
    ms: 'Fahami Pelanggan Anda, Buat Susulan & Baca Semua 6 Laporan',
  },
  summary: {
    en: 'Everything inside the Customers tab in one guide. Track new vs returning visits, bring back regulars with one-tap WhatsApp actions, search and segment your customer directory by visit date, adjust stamps or issue vouchers on any profile, explore all 6 report tabs, and export Excel (.xlsx) spreadsheets anytime.',
    ms: 'Semua yang ada dalam tab Pelanggan dalam satu panduan. Pantau lawatan baharu berbanding berulang, panggil balik pelanggan dengan tindakan WhatsApp satu ketikan, cari dan segmenkan direktori pelanggan mengikut tarikh lawatan, laraskan setem atau keluarkan baucar pada mana-mana profil, terokai semua 6 tab laporan, dan eksport fail Excel (.xlsx) bila-bila masa.',
  },
  readTime: {
    en: '6 min read',
    ms: '6 minit bacaan',
  },
  icon: 'users',
  keywords: [
    'customers',
    'pelanggan',
    'customer analytics',
    'analitik pelanggan',
    'manage customers',
    'urus pelanggan',
    'crm',
    'directory',
    'direktori',
    'segments',
    'segmen',
    'vip',
    'inactive',
    'tidak aktif',
    'at-risk',
    'berisiko',
    'returning',
    'kembali',
    'visit trend',
    'trend lawatan',
    'visit frequency',
    'kekerapan lawatan',
    'visit date',
    'tarikh lawatan',
    'actions',
    'tindakan',
    'near reward',
    'hampir ganjaran',
    'birthday',
    'hari lahir',
    'whatsapp',
    'adjust stamps',
    'laraskan setem',
    'issue voucher',
    'keluarkan baucar',
    'void sale',
    'batalkan jualan',
    'refund',
    'pulangan wang',
    'reports',
    'laporan',
    'cash register',
    'daftar tunai',
    'loyalty report',
    'laporan kesetiaan',
    'reviews',
    'ulasan',
    'export hub',
    'pusat eksport',
    'customer database',
    'pangkalan data pelanggan',
    'excel',
    'xlsx',
  ],
  overview: [
    {
      stepNo: '01',
      label: { en: 'Read Overview & Trend', ms: 'Baca Ringkasan & Trend' },
      detail: { en: 'New vs returning & visit trend', ms: 'Baharu vs kembali & trend lawatan' },
    },
    {
      stepNo: '02',
      label: { en: 'Use Smart Actions', ms: 'Guna Tindakan Pintar' },
      detail: { en: '1-tap follow-ups via WhatsApp', ms: 'Susulan 1-ketikan melalui WhatsApp' },
    },
    {
      stepNo: '03',
      label: { en: 'Search & Segment', ms: 'Cari & Segmen Direktori' },
      detail: { en: 'Filter by date, outlet & segment', ms: 'Tapis tarikh, cawangan & segmen' },
    },
    {
      stepNo: '04',
      label: { en: 'Manage Profiles', ms: 'Urus Profil Pelanggan' },
      detail: { en: 'Stamps, vouchers & activity log', ms: 'Setem, baucar & rekod aktiviti' },
    },
    {
      stepNo: '05',
      label: { en: 'Explore 6 Reports', ms: 'Terokai 6 Tab Laporan' },
      detail: { en: 'Customers, Bookings, Sales, Cash, Loyalty & Reviews', ms: 'Pelanggan, Tempahan, Jualan, Tunai, Kesetiaan & Ulasan' },
    },
    {
      stepNo: '06',
      label: { en: 'Export Excel (.xlsx)', ms: 'Eksport Excel (.xlsx)' },
      detail: { en: 'Download Customer Database & more', ms: 'Muat turun Pangkalan Data Pelanggan' },
    },
  ],
  steps: [
    {
      number: '01',
      title: {
        en: 'Check Customer Activity & Visit Trend on Overview',
        ms: 'Semak Aktiviti Pelanggan & Trend Lawatan di Ringkasan',
      },
      duration: { en: '~1 min', ms: '~1 minit' },
      path: {
        en: 'Bottom bar → Customers (or Sidebar → Customers) → Overview',
        ms: 'Bar bawah → Pelanggan (atau Menu Sisi → Pelanggan) → Ringkasan',
      },
      intro: {
        en: 'Overview is your daily pulse check. At a glance, you see how many unique customers visited, how many were first-time visitors vs returning regulars, and which days or weeks drove the most foot traffic.',
        ms: 'Ringkasan ialah semakan nadi harian kedai anda. Sekilas pandang, anda boleh lihat berapa ramai pelanggan unik yang datang, berapa ramai pelawat kali pertama berbanding pelanggan kembali, serta hari atau minggu paling ramai pengunjung.',
      },
      instructions: {
        en: [
          'Open Customers from the bottom navigation bar (or Sidebar → Customers on desktop). Use the top filters to switch between All Branches or a specific outlet, and choose your period (Today, Last 7 days, Last 30 days, This month, Last month, or This year).',
          'Check the Your customers card (Figure 01) for total customers visited, percentage change vs the previous period, and the split between New customers and Returning customers.',
          'Scroll down to Visit Trend and tap any point on the chart to inspect exact visit counts for that day or week. Below the chart, tap View all transactions to open the full activity ledger.',
          'Tap Manage customers → inside the Your customers card whenever you want to look up an individual member or filter your full customer list.',
        ],
        ms: [
          'Buka Pelanggan daripada bar navigasi bawah (atau Menu Sisi → Pelanggan di desktop). Guna penapis di bahagian atas untuk bertukar antara Semua Cawangan atau cawangan tertentu, dan pilih tempoh (Hari ini, 7 hari lepas, 30 hari lepas, Bulan ini, Bulan lepas, atau Tahun ini).',
          'Semak kad Pelanggan anda (Rajah 01) untuk jumlah pelanggan yang datang, perubahan peratusan berbanding tempoh sebelumnya, serta pecahan Pelanggan Baharu dan Kembali.',
          'Tatal ke bawah ke Trend Lawatan dan ketik mana-mana titik pada carta untuk melihat bilangan lawatan tepat bagi hari atau minggu tersebut. Di bawah carta, ketik Lihat semua transaksi untuk membuka rekod aktiviti penuh.',
          'Ketik Urus pelanggan → di dalam kad Pelanggan anda bila-bila masa anda mahu mencari ahli tertentu atau menapis senarai penuh pelanggan.',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/customers-and-reports/en/01_customers_overview.png',
            ms: '/guides/customers-and-reports/ms/01_customers_overview.png',
          },
          figureNo: '01',
          wide: true,
          caption: {
            en: 'Customers → Overview: branch and period filters, Your customers KPI bar (Customers Visited, New, Returning), interactive Visit Trend chart, Bring customers back card, Smart Booking, and Recent Transactions.',
            ms: 'Pelanggan → Ringkasan: penapis cawangan dan tempoh, bar KPI Pelanggan anda (Pelanggan Hadir, Baharu, Kembali), carta Trend Lawatan interaktif, kad Bawa pelanggan kembali, Tempahan Pintar, dan Transaksi Terkini.',
          },
          alt: {
            en: 'Risev Customers Overview desktop Bento screen showing 10 customers visited (5 new, 5 returning), interactive Visit Trend chart, Bring customers back highlight card, Smart Booking, and Recent Transactions',
            ms: 'Skrin Bento desktop Ringkasan Pelanggan Risev memaparkan 10 pelanggan hadir (5 baharu, 5 kembali), carta Trend Lawatan interaktif, kad Bawa pelanggan kembali, Tempahan Pintar, dan Transaksi Terkini',
          },
        },
      ],
      callout: {
        kind: 'tip',
        title: {
          en: 'Why does returning rate matter more than raw visits?',
          ms: 'Mengapa kadar pelanggan kembali lebih penting daripada jumlah lawatan semata-mata?',
        },
        body: {
          en: 'A healthy returning rate means your loyalty card and counter service are turning first-time walk-ins into regulars. If New customers are high but Returning is low, jump straight to Step 02 (Actions) to message recent visitors before they forget your shop.',
          ms: 'Kadar pelanggan kembali yang sihat bermakna kad kesetiaan dan layanan kaunter anda berjaya menukar pengunjung kali pertama menjadi pelanggan tetap. Jika Pelanggan Baharu tinggi tetapi Kembali rendah, terus ke Langkah 02 (Tindakan) untuk menyapa pelawat terkini sebelum mereka melupakan kedai anda.',
        },
      },
    },
    {
      number: '02',
      title: {
        en: 'Follow Up Automatically with Recommended Actions',
        ms: 'Buat Susulan Pintar Melalui Tab Tindakan',
      },
      duration: { en: '~1 min', ms: '~1 minit' },
      path: {
        en: 'Customers → Actions',
        ms: 'Pelanggan → Tindakan',
      },
      intro: {
        en: 'Instead of guessing who to message on a quiet afternoon, Risev groups ready-to-contact customers for you inside the Actions tab — complete with editable WhatsApp message templates.',
        ms: 'Daripada meneka siapa yang patut dihubungi pada waktu petang yang perlahan, Risev menghimpunkan pelanggan yang sedia dihubungi dalam tab Tindakan — lengkap dengan templat mesej WhatsApp yang boleh diubah suai.',
      },
      instructions: {
        en: [
          'Tap Actions in the top segmented bar to view Recommended for you (Figure 02).',
          'Start with the highest-conversion audiences: Customers near reward (only 1–2 stamps away from a free reward or holding a valid voucher), Bring customers back (inactive visitors who have not returned recently), Not rebooked yet (past their usual return gap), and Upcoming birthdays.',
          'Tap any audience card to open the matching customer list. Edit the suggested message at the top if you want to add a personal touch, then tap Chat next to any customer to open the ready-to-send draft in WhatsApp.',
          'Need to reach new walk-ins instead? Tap Get new customers to copy your store join link to share on WhatsApp or social media, or tap View detailed reports at the bottom to jump directly into the Reports tab.',
        ],
        ms: [
          'Ketik Tindakan pada bar atas untuk melihat bahagian Disyorkan untuk anda (Rajah 02).',
          'Mulakan dengan kumpulan yang paling mudah kembali: Customers near reward (hanya 1–2 setem lagi untuk ganjaran percuma atau mempunyai baucar sah), Bring customers back (pelanggan yang sudah lama tidak berkunjung), Not rebooked yet (belum tempah semula), dan Upcoming birthdays (hari lahir yang akan datang).',
          'Ketik mana-mana kad audiens untuk membuka senarai pelanggan yang sepadan. Sunting mesej cadangan di bahagian atas jika mahu menambah sentuhan peribadi, kemudian ketik Sembang di sebelah pelanggan untuk membuka draf sedia dihantar dalam WhatsApp.',
          'Mahu menarik pelanggan baharu? Ketik Get new customers untuk menyalin pautan sertai kedai anda bagi dikongsi di WhatsApp atau media sosial, atau ketik Lihat laporan terperinci di bahagian bawah untuk terus ke tab Laporan.',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/customers-and-reports/en/02_customers_actions.png',
            ms: '/guides/customers-and-reports/ms/02_customers_actions.png',
          },
          figureNo: '02',
          wide: true,
          caption: {
            en: 'Customers → Actions: ready-made retention audiences (Bring customers back, Customers near reward, Not rebooked yet, Upcoming birthdays) plus quick tools and report links.',
            ms: 'Pelanggan → Tindakan: audiens pengekalan siap sedia (panggil balik, hampir ganjaran, belum tempah semula, hari lahir akan datang) serta pautan alatan dan laporan.',
          },
          alt: {
            en: 'Risev Customers Actions desktop screen listing Recommended for you cards including Bring customers back (11 customers) and Customers near reward (1 customer)',
            ms: 'Skrin desktop Tindakan Pelanggan Risev memaparkan kad Disyorkan untuk anda termasuk Bawa pelanggan kembali (11 pelanggan) dan Pelanggan hampir ganjaran (1 pelanggan)',
          },
        },
      ],
      callout: {
        kind: 'example',
        title: {
          en: 'Best 2-minute Tuesday afternoon routine',
          ms: 'Rutin 2 minit terbaik pada petang hari bekerja',
        },
        body: {
          en: 'Open Actions → Customers near reward and message the 3–5 regulars who are 1–2 stamps away from a free reward. A friendly reminder like "Hi Nadia, you are just 2 stamps away from your free grooming reward at Gaya Barbershop!" converts far better than generic promos.',
          ms: 'Buka Tindakan → pelanggan hampir ganjaran dan hantar mesej kepada 3–5 pelanggan tetap yang tinggal 1–2 setem lagi. Peringatan mesra seperti "Hai Nadia, tinggal 2 setem sahaja lagi untuk tebus ganjaran percuma di Gaya Barbershop!" jauh lebih berkesan berbanding promosi biasa.',
        },
      },
    },
    {
      number: '03',
      title: {
        en: 'Search, Filter by Visit Date & Segment Your Customer Directory',
        ms: 'Cari, Tapis Tarikh Lawatan & Lihat Segmen dalam Direktori Pelanggan',
      },
      duration: { en: '~1 min', ms: '~1 minit' },
      path: {
        en: 'Customers → Overview → Manage customers → (or Reports → Customers → Manage customers →)',
        ms: 'Pelanggan → Ringkasan → Urus pelanggan → (atau Laporan → Pelanggan → Urus pelanggan →)',
      },
      intro: {
        en: 'Manage customers is your complete CRM directory. Find any customer in seconds by name or phone number, check everyone who visited on a specific day, or browse all 7 automatic behaviour segments.',
        ms: 'Urus pelanggan ialah direktori CRM lengkap anda. Cari mana-mana pelanggan dalam beberapa saat melalui nama atau nombor telefon, semak semua yang melawat pada hari tertentu, atau lihat kesemua 7 segmen tingkah laku automatik.',
      },
      instructions: {
        en: [
          'Tap Manage customers → from Overview (or Reports → Customers) to open your full directory (Figure 03).',
          'Type into Search name or phone to locate any member instantly, or tap All visit dates to pick a specific date and list only customers who had a recorded visit on that day.',
          'Use the All outlets dropdown to filter by branch, switch the sort order (such as Last visit), or swipe the segment pills along the top. Expand Customer segments to see counts across all 7 automatic segments: New customers, First-time buyers, Returning customers, Regular customers, At-risk customers, Inactive customers (30+ days), and VIP customers.',
          'Each customer row displays their stamp readiness (for example, 2 stamps from a reward), total visits, last visit date, lifetime spend, and a green WhatsApp icon for one-tap messaging. Tap any row to open their full customer profile.',
        ],
        ms: [
          'Ketik Urus pelanggan → daripada Ringkasan (atau Laporan → Pelanggan) untuk membuka direktori penuh anda (Rajah 03).',
          'Taip pada Cari nama atau telefon untuk mencari ahli serta-merta, atau ketik Semua tarikh lawatan untuk memilih tarikh tertentu dan menyenaraikan hanya pelanggan yang mempunyai rekod lawatan pada hari itu.',
          'Guna pilihan cawangan untuk menapis mengikut outlet, tukar susunan (seperti lawatan terakhir), atau leret pil segmen di bahagian atas. Buka Segmen pelanggan untuk melihat kiraan kesemua 7 segmen automatik: Pelanggan baharu, Pembeli pertama kali, Pelanggan kembali, Pelanggan tetap, Pelanggan berisiko, Pelanggan tidak aktif (30+ hari), dan Pelanggan VIP.',
          'Setiap baris pelanggan memaparkan status setem (contohnya tinggal 2 setem untuk ganjaran), jumlah lawatan, tarikh lawatan terakhir, jumlah perbelanjaan, dan ikon WhatsApp hijau untuk mesej satu ketikan. Ketik mana-mana baris untuk membuka profil penuh mereka.',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/customers-and-reports/en/03_manage_customers_directory.png',
            ms: '/guides/customers-and-reports/ms/03_manage_customers_directory.png',
          },
          figureNo: '03',
          caption: {
            en: 'Manage customers directory: search bar, visit-date picker, outlet and sort filters, Customer segments drawer, and one-tap WhatsApp action on every row.',
            ms: 'Direktori Urus pelanggan: bar carian, pemilih tarikh lawatan, penapis cawangan dan susunan, laci Segmen pelanggan, serta ikon WhatsApp satu ketikan pada setiap baris.',
          },
          alt: {
            en: 'Risev Manage customers directory listing synthetic demo customers Farah, Aiman, Nadia, Hakim, Amir, and Mei Ling with visit counts, spend totals, stamp readiness, and WhatsApp buttons',
            ms: 'Direktori Urus pelanggan Risev memaparkan pelanggan demo Farah, Aiman, Nadia, Hakim, Amir dan Mei Ling dengan jumlah lawatan, perbelanjaan, baki setem dan butang WhatsApp',
          },
        },
      ],
      notes: {
        en: [
          {
            lead: 'Adding a customer manually (Desktop):',
            text: 'On desktop or iPad, the Manage Customers page also includes an Add Customer button in the header so you can register a walk-in by name and phone number without waiting for them to tap the NFC stand.',
          },
          {
            lead: 'Visit-date filter note:',
            text: 'Filtering by a specific date narrows the list to people who visited that day, while each row still shows their full lifetime visits, spend, and current loyalty segment.',
          },
        ],
        ms: [
          {
            lead: 'Menambah pelanggan secara manual (Desktop):',
            text: 'Di desktop atau iPad, skrin Urus Pelanggan turut menyediakan butang Tambah Pelanggan di bahagian atas supaya anda boleh mendaftarkan pelanggan walk-in menggunakan nama dan nombor telefon tanpa menunggu mereka menyentuh NFC stand.',
          },
          {
            lead: 'Nota penapis tarikh lawatan:',
            text: 'Menapis mengikut tarikh tertentu hanya menyenaraikan pelanggan yang hadir pada hari tersebut, manakala jumlah lawatan, perbelanjaan dan segmen pada setiap baris kekal memaparkan rekod seumur hidup semasa mereka.',
          },
        ],
      },
    },
    {
      number: '04',
      title: {
        en: 'Edit Profiles, Adjust Stamps, Issue Vouchers & Correct Bills',
        ms: 'Sunting Profil, Laras Setem, Keluarkan Baucar & Betulkan Bil',
      },
      duration: { en: '~1 min', ms: '~1 minit' },
      path: {
        en: 'Manage customers → tap any customer row',
        ms: 'Urus pelanggan → ketik mana-mana baris pelanggan',
      },
      intro: {
        en: 'Every member has a single profile screen holding their contact info, marketing opt-in status, lifetime spend, live digital stamp card, vouchers, and complete visit & bill history.',
        ms: 'Setiap ahli mempunyai satu skrin profil lengkap yang menyimpan maklumat hubungan, status kebenaran pemasaran, jumlah perbelanjaan seumur hidup, kad setem digital langsung, baucar, serta rekod lawatan dan bil penuh.',
      },
      instructions: {
        en: [
          'Tap any customer in Manage customers to open their Customer profile (Figure 04). At the top, review their tier, last visit, marketing opt-in status, and tap the green WhatsApp icon to draft a message using built-in templates (Follow up, Share active voucher, Reward reminder, or Write my own).',
          'Tap Edit to update their name, phone number, birthday, or internal staff notes (such as preferred haircut, coffee order, or allergies).',
          'Tap Stamps to manually add or subtract stamps (for example if a customer forgot their phone or double-tapped). Risev asks for a short reason and records every adjustment in their Activity History for full accountability.',
          'Under Vouchers, tap Issue voucher to grant any active reward from your catalogue (valid for 30 days) — once issued, tap Share on WhatsApp to send it straight to their chat, or Mark used when redeemed manually.',
          'Scroll down to Activity History to inspect individual sales. Tap the edit icon on a recorded sale if you ever need to Edit bill amount, record a full/partial Refund, or Void sale (which reverses credited stamps/points and excludes it from sales and commission without deleting the audit trail).',
        ],
        ms: [
          'Ketik mana-mana pelanggan dalam Urus pelanggan untuk membuka profil Pelanggan mereka (Rajah 04). Di bahagian atas, semak tahap ahli, lawatan terakhir, status kebenaran pemasaran, dan ketik ikon WhatsApp hijau untuk menyediakan mesej menggunakan templat siap (Susulan, Kongsi baucar aktif, Peringatan ganjaran, atau Tulis sendiri).',
          'Ketik Edit untuk mengemas kini nama, nombor telefon, hari lahir, atau nota dalaman staf (seperti gaya potongan pilihan, pesanan kopi, atau alahan).',
          'Ketik Setem untuk menambah atau menolak setem secara manual (contohnya jika pelanggan tertinggal telefon atau tersentuh dua kali). Risev akan meminta sebab ringkas dan menyimpan setiap pelarasan dalam Rekod Aktiviti untuk ketelusan penuh.',
          'Di bawah Baucar, ketik Keluarkan baucar untuk memberikan mana-mana ganjaran aktif daripada katalog anda (sah 30 hari) — selepas dikeluarkan, ketik Kongsi di WhatsApp untuk menghantarnya terus ke sembang mereka, atau Tanda guna apabila ditebus secara manual.',
          'Tatal ke bawah ke Rekod Aktiviti untuk menyemak setiap jualan. Ketik ikon sunting pada jualan jika perlu Edit jumlah bil, rekod Pulangan Wang penuh/separa, atau Batalkan jualan (yang membalikkan setem/mata dan mengecualikannya daripada jualan serta komisen tanpa memadam rekod audit).',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/customers-and-reports/en/04_customer_detail_profile.png',
            ms: '/guides/customers-and-reports/ms/04_customer_detail_profile.png',
          },
          figureNo: '04',
          caption: {
            en: 'Customer profile: Edit & Stamps shortcuts, Suggested Next Step prompt, lifetime visits & spend, live digital stamp card (3/5), and Vouchers → Issue voucher.',
            ms: 'Profil Pelanggan: pintasan Edit & Setem, cadangan Langkah Seterusnya, jumlah lawatan & perbelanjaan, kad setem digital langsung (3/5), dan Baucar → Keluarkan baucar.',
          },
          alt: {
            en: 'Risev Customer Detail screen for Nadia showing Edit and Stamps buttons, Suggested Next Step 2 stamps from a reward, 8 visits, RM 471.00 lifetime spend, Gaya Barbershop 3/5 stamp card, and Issue voucher button',
            ms: 'Skrin Profil Pelanggan Risev untuk Nadia memaparkan butang Edit dan Setem, Langkah Seterusnya Dicadangkan, 8 lawatan, jumlah perbelanjaan RM 471.00, kad setem Gaya Barbershop 3/5, dan butang Keluarkan baucar',
          },
        },
      ],
      callout: {
        kind: 'warning',
        title: {
          en: 'Need to fix a wrong sale? Void or Refund — do not delete the customer',
          ms: 'Perlu betulkan jualan tersilap? Batal atau Pulangkan Wang — jangan buang pelanggan',
        },
        body: {
          en: 'Removing a customer from your store erases their entire loyalty card, stamps, vouchers, and visit history. If only one transaction was entered wrongly, open that sale in Activity History and use Edit bill, Refund, or Void sale instead.',
          ms: 'Membuang pelanggan dari kedai akan memadam keseluruhan kad kesetiaan, setem, baucar dan rekod lawatan mereka. Jika hanya satu transaksi tersilap direkod, buka jualan itu dalam Rekod Aktiviti dan guna Edit bil, Pulangan Wang, atau Batalkan jualan.',
        },
      },
    },
    {
      number: '05',
      title: {
        en: 'Explore All 6 Detailed Report Tabs',
        ms: 'Terokai Kesemua 6 Tab Laporan Terperinci',
      },
      duration: { en: '~2 min', ms: '~2 minit' },
      path: {
        en: 'Customers → Reports → Customers / Bookings / Sales / Cash Register / Loyalty / Reviews',
        ms: 'Pelanggan → Laporan → Pelanggan / Tempahan / Jualan / Daftar Tunai / Kesetiaan / Ulasan',
      },
      intro: {
        en: 'Switch to Reports to drill into every part of your business without leaving the Customers workspace. Every tab respects your selected Branch and Period filter (except Reviews & live loyalty balances, which are merchant-wide).',
        ms: 'Tukar ke Laporan untuk meneliti setiap bahagian perniagaan anda tanpa meninggalkan ruang kerja Pelanggan. Setiap tab mengikut penapis Cawangan dan Tempoh yang dipilih (kecuali Ulasan & baki kesetiaan langsung yang merangkumi seluruh kedai).',
      },
      instructions: {
        en: [
          'Tap Reports in the top bar, then scroll horizontally across the 6 icon tabs: Customers, Bookings, Sales, Cash Register, Loyalty, and Reviews.',
          'Start on Customers (Figure 05A) to inspect Visit frequency (1 visit vs 2–3 visits vs 4+ visits), Top customers ranked by visits/spend, and Inactive customers who have not returned in 30+ days.',
          'Tap Loyalty (Figure 05B) to see your Loyalty Opportunity banner (customers almost at a reward), Live loyalty status (Active stamp cards and Customers with valid vouchers), Reward performance (vouchers issued vs redeemed conversion), and Stamp activity trend.',
          'Use Bookings for upcoming schedule & top booked services, Sales for recorded revenue, peak hours, outlet/staff attribution, and Profit & COGS (see our dedicated COGS, Gross Profit & Sales Report guide at https://docs.risev.app/docs/guides/cogs-profit-and-sales-reports), Cash Register for shift cash variance & Z-Reports, and Reviews to inspect 1–5★ feedback and assign Improvement Tasks to your team.',
        ],
        ms: [
          'Ketik Laporan pada bar atas, kemudian leret merentasi 6 tab ikon: Pelanggan, Tempahan, Jualan, Daftar Tunai, Kesetiaan, dan Ulasan.',
          'Mulakan pada Pelanggan (Rajah 05A) untuk menyemak Kekerapan lawatan (1 lawatan vs 2–3 lawatan vs 4+ lawatan), Pelanggan teratas mengikut lawatan/belanja, dan Pelanggan tidak aktif yang sudah 30+ hari tidak datang.',
          'Ketik Kesetiaan (Rajah 05B) untuk melihat sepanduk Peluang Kesetiaan (pelanggan hampir ganjaran), Status kesetiaan langsung (Kad setem aktif dan Pelanggan dengan baucar sah), Prestasi ganjaran (kadar penukaran baucar dikeluarkan vs ditebus), serta trend Aktiviti setem.',
          'Guna Tempahan untuk jadual akan datang & servis paling ditempah, Jualan untuk hasil direkodkan, waktu puncak, jualan ikut cawangan/staf, serta Untung & COGS (rujuk panduan khas COGS & Laporan Jualan di https://docs.risev.app/ms/docs/guides/cogs-profit-and-sales-reports), Daftar Tunai untuk baki syif tunai & Z-Report, dan Ulasan untuk menyemak maklum balas 1–5★ serta mencipta Tugasan Penambahbaikan bagi pasukan anda.',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/customers-and-reports/en/05_reports_customers_tab.png',
            ms: '/guides/customers-and-reports/ms/05_reports_customers_tab.png',
          },
          figureNo: '05A',
          caption: {
            en: 'Reports → Customers tab: quick switcher across all 6 report tabs, Your customers snapshot, and Visit frequency donut breakdown.',
            ms: 'Laporan → tab Pelanggan: penukar pantas merentas kesemua 6 tab laporan, ringkasan Pelanggan anda, dan pecahan donat Kekerapan lawatan.',
          },
          alt: {
            en: 'Risev Reports Customers tab showing Customers, Bookings, Sales, Cash Register tabs along the top and Visit frequency donut chart',
            ms: 'Tab Laporan Pelanggan Risev memaparkan tab Pelanggan, Tempahan, Jualan, Daftar Tunai di bahagian atas dan carta donat Kekerapan lawatan',
          },
        },
        {
          src: {
            en: '/guides/customers-and-reports/en/06_reports_loyalty_tab.png',
            ms: '/guides/customers-and-reports/ms/06_reports_loyalty_tab.png',
          },
          figureNo: '05B',
          caption: {
            en: 'Reports → Loyalty tab: Loyalty Opportunity banner with View reward-ready customers CTA, Live loyalty status, and Reward performance.',
            ms: 'Laporan → tab Kesetiaan: sepanduk Peluang Kesetiaan dengan butang Lihat pelanggan sedia ganjaran, Status kesetiaan langsung, dan Prestasi ganjaran.',
          },
          alt: {
            en: 'Risev Reports Loyalty tab showing 4 customers almost at a reward, 6 active stamp cards, valid vouchers count, and Reward performance section',
            ms: 'Tab Laporan Kesetiaan Risev memaparkan 4 pelanggan hampir ganjaran, 6 kad setem aktif, bilangan baucar sah, dan bahagian Prestasi ganjaran',
          },
        },
      ],
      table: {
        title: {
          en: 'All 6 Report Tabs at a Glance',
          ms: 'Ringkasan Kesemua 6 Tab Laporan',
        },
        subtitle: {
          en: 'Know exactly which tab to open for every business question.',
          ms: 'Ketahui tab mana yang perlu dibuka untuk setiap soalan perniagaan anda.',
        },
        textColumns: true,
        headers: {
          en: ['Report Tab', 'What It Tracks', 'Best Used For'],
          ms: ['Tab Laporan', 'Apa Yang Dijejaki', 'Paling Sesuai Untuk'],
        },
        rows: {
          en: [
            {
              cells: [
                'Customers',
                'Visit frequency (1 / 2–3 / 4+), Top customers, Inactive (30+ days)',
                'Spotting VIP regulars and customers drifting away',
              ],
            },
            {
              cells: [
                'Bookings',
                'Upcoming bookings, Next 7 days strip, Recorded value, Top services, Cancelled / No-show',
                'Checking next week’s workload and most-booked services',
              ],
            },
            {
              cells: [
                'Sales',
                'Recorded sales, Paid orders, AOV, Peak hours, New vs Returning mix, By outlet, Staff & Shift sales, Profit & COGS',
                'Daily revenue checks, staff attribution, and gross profit tracking',
              ],
            },
            {
              cells: [
                'Cash Register',
                'Open/closed register shifts, opening float, cash sales, cash refunds, expected vs counted variance',
                'End-of-day drawer reconciliation & spotting cash shortages',
              ],
            },
            {
              cells: [
                'Loyalty',
                'Reward-ready customers, Active stamp cards, Valid vouchers, Issued vs Redeemed conversion, Stamp trend',
                'Measuring whether rewards drive repeat visits',
              ],
            },
            {
              cells: [
                'Reviews',
                '1–5★ feedback breakdown, private 1–3★ comments, Improvement Tasks tracker',
                'Catching service issues early before they hit Google Maps',
              ],
            },
          ],
          ms: [
            {
              cells: [
                'Pelanggan',
                'Kekerapan lawatan (1 / 2–3 / 4+), Pelanggan teratas, Tidak aktif (30+ hari)',
                'Mengenal pasti pelanggan VIP dan pelanggan yang semakin senyap',
              ],
            },
            {
              cells: [
                'Tempahan',
                'Tempahan akan datang, jadual 7 hari, Nilai tempahan, Perkhidmatan teratas, Batal / Tidak hadir',
                'Menyemak jadual minggu hadapan dan servis paling laris',
              ],
            },
            {
              cells: [
                'Jualan',
                'Jualan direkodkan, Pesanan berbayar, Purata pesanan, Waktu puncak, Baharu vs Kembali, Cawangan, Staf & Syif, Untung & COGS',
                'Semakan hasil harian, atribusi staf, dan pemantauan untung kasar',
              ],
            },
            {
              cells: [
                'Daftar Tunai',
                'Syif daftar tunai dibuka/ditutup, modal awal, jualan tunai, pulangan tunai, jangkaan vs kiraan fizikal',
                'Imbangan laci tunai akhir hari & mengesan selisih tunai',
              ],
            },
            {
              cells: [
                'Kesetiaan',
                'Pelanggan sedia ganjaran, Kad setem aktif, Baucar sah, Penukaran baucar, Trend setem',
                'Mengukur sama ada ganjaran mendorong kunjungan berulang',
              ],
            },
            {
              cells: [
                'Ulasan',
                'Pecahan penilaian 1–5★, komen peribadi 1–3★, penjejak Tugasan Penambahbaikan',
                'Menangani isu perkhidmatan awal sebelum tular di Google Maps',
              ],
            },
          ],
        },
      },
    },
    {
      number: '06',
      title: {
        en: 'Export Your Customer Database & Business Reports to Excel (.xlsx)',
        ms: 'Eksport Pangkalan Data Pelanggan & Laporan Perniagaan ke Excel (.xlsx)',
      },
      duration: { en: '~30 sec', ms: '~30 saat' },
      path: {
        en: 'Customers → Export (top header) → Export Hub',
        ms: 'Pelanggan → Eksport (bahagian atas) → Pusat Eksport',
      },
      intro: {
        en: 'Whenever you need a clean spreadsheet for your accountant, WhatsApp broadcast tool, or monthly business review, tap Export in the top header to open Export Hub.',
        ms: 'Bila-bila masa anda perlukan fail hamparan kemas untuk akauntan, kempen WhatsApp, atau semakan bulanan, ketik Eksport di bahagian atas untuk membuka Pusat Eksport.',
      },
      instructions: {
        en: [
          'Tap the Export button next to your store name in the Customers header to open Export Hub (Figure 06).',
          'Pick one of the 4 styled .xlsx workbooks: Customer Database (every customer with total spend, visits, stamps, and phone number), Sales Report (executive summary, bills, items sold, daily, staff, shift sales & COGS), Staff Attendance (monthly roll-call matrix, hours & leave), or Staff Commissions (monthly sales, tiers, earned & unpaid).',
          'For Customer Database, choose either All customers (your entire member list) or Visited in month (only customers who visited in a chosen month). For Sales, Attendance, or Commissions, pick your date range or month.',
          'Tap Download .xlsx — Risev builds and downloads the ready-to-open Excel file immediately.',
        ],
        ms: [
          'Ketik butang Eksport di sebelah nama kedai pada bahagian atas skrin Pelanggan untuk membuka Pusat Eksport (Rajah 06).',
          'Pilih satu daripada 4 buku kerja .xlsx bergaya: Pangkalan Data Pelanggan (semua pelanggan dengan jumlah belanja, lawatan, setem & nombor telefon), Laporan Jualan (ringkasan eksekutif, bil, item terjual, harian, staf, syif & COGS), Kehadiran Staf (matriks kehadiran bulanan, jam kerja & cuti), atau Komisen Staf (jualan bulanan, peringkat, komisen diperoleh & belum dibayar).',
          'Untuk Pangkalan Data Pelanggan, pilih sama ada Semua pelanggan (keseluruhan senarai ahli) atau Datang pada bulan dipilih (hanya pelanggan yang berkunjung dalam bulan tertentu). Untuk Jualan, Kehadiran, atau Komisen, pilih julat tarikh atau bulan.',
          'Ketik Muat turun .xlsx — Risev akan menjana dan memuat turun fail Excel sedia dibuka serta-merta.',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/customers-and-reports/en/07_export_hub.png',
            ms: '/guides/customers-and-reports/ms/07_export_hub.png',
          },
          figureNo: '06',
          caption: {
            en: 'Export Hub: select Customer Database (All customers or Visited in month) or any of the 3 other .xlsx reports, then tap Download .xlsx.',
            ms: 'Pusat Eksport: pilih Pangkalan Data Pelanggan (Semua pelanggan atau Datang pada bulan dipilih) atau mana-mana 3 laporan .xlsx lain, kemudian ketik Muat turun .xlsx.',
          },
          alt: {
            en: 'Risev Export Hub sheet with Customer Database selected, All customers vs Visited in month toggle, and yellow Download .xlsx button',
            ms: 'Helaian Pusat Eksport Risev dengan Pangkalan Data Pelanggan dipilih, pilihan Semua pelanggan vs Datang pada bulan dipilih, dan butang kuning Muat turun .xlsx',
          },
        },
      ],
      callout: {
        kind: 'tip',
        title: {
          en: 'Want full COGS & Gross Profit columns in your Sales Report?',
          ms: 'Mahu lajur COGS & Untung Kasar penuh dalam Laporan Jualan?',
        },
        body: {
          en: 'Free accounts include 30-day live analytics and your full Customer Directory. Risev Plus (RM 49/mo) unlocks full historical reports and Sales Report (.xlsx) exports; Risev PRO (RM 97/mo) adds COGS & Gross Profit columns plus Staff Payroll & Commission exports. Read our COGS & Profit guide at https://docs.risev.app/docs/guides/cogs-profit-and-sales-reports.',
          ms: 'Akaun Percuma merangkumi analitik langsung 30 hari serta Direktori Pelanggan penuh. Risev Plus (RM 49/bln) membuka rekod laporan penuh serta eksport Laporan Jualan (.xlsx); Risev PRO (RM 97/bln) menambah lajur COGS & Untung Kasar serta eksport Gaji & Komisen Staf. Baca panduan COGS & Untung kami di https://docs.risev.app/ms/docs/guides/cogs-profit-and-sales-reports.',
        },
      },
    },
  ],
  checklistTitle: {
    en: 'Weekly Customers & Reports Routine',
    ms: 'Rutin Mingguan Pelanggan & Laporan',
  },
  checklists: [
    {
      heading: {
        en: 'Every Week (5 Minutes)',
        ms: 'Setiap Minggu (5 Minit)',
      },
      items: {
        en: [
          'Open Customers → Overview and compare Returning customers against last week.',
          'Open Actions → Customers near reward and send friendly WhatsApp reminders to members 1–2 stamps away.',
          'Open Reports → Reviews and check any 1–3★ private feedback; create an Improvement Task if needed.',
          'Spot-check Reports → Cash Register to verify every closed shift has zero unexplained cash variance.',
        ],
        ms: [
          'Buka Pelanggan → Ringkasan dan bandingkan Pelanggan Kembali dengan minggu sebelumnya.',
          'Buka Tindakan → Customers near reward (pelanggan hampir ganjaran) dan hantar peringatan WhatsApp mesra kepada ahli yang tinggal 1–2 setem lagi.',
          'Buka Laporan → Ulasan dan semak sebarang maklum balas peribadi 1–3★; cipta Tugasan Penambahbaikan jika perlu.',
          'Semak Laporan → Daftar Tunai untuk memastikan setiap syif yang ditutup tiada selisih tunai tanpa sebab.',
        ],
      },
    },
    {
      heading: {
        en: 'Every Month-End',
        ms: 'Setiap Hujung Bulan',
      },
      items: {
        en: [
          'Open Actions → Bring customers back to re-engage Inactive customers (30+ days since last visit).',
          'Open Export Hub and download Sales Report (.xlsx) and Customer Database (.xlsx) for your monthly backup and accountant.',
          'Check Reports → Loyalty to confirm issued vouchers are actually being redeemed at the counter.',
        ],
        ms: [
          'Buka Tindakan → Bring customers back (panggil balik pelanggan) untuk menyapa semula Pelanggan tidak aktif (30+ hari sejak lawatan terakhir).',
          'Buka Pusat Eksport dan muat turun Laporan Jualan (.xlsx) serta Pangkalan Data Pelanggan (.xlsx) untuk simpanan bulanan dan akauntan.',
          'Semak Laporan → Kesetiaan untuk memastikan baucar yang dikeluarkan benar-benar ditebus di kaunter.',
        ],
      },
    },
  ],
  faqs: [
    {
      question: {
        en: 'Why can’t my staff see the Sales or Profit numbers inside Customers?',
        ms: 'Mengapa staf saya tidak dapat melihat angka Jualan atau Untung dalam skrin Pelanggan?',
      },
      answer: {
        en: 'Financial Analytics and Cost/Profit data are restricted by per-staff permissions to protect your store privacy. Owners always see everything; to grant a manager access, open Profile → Manage Staff → Access (Desktop: Sidebar → Staff → Permissions), pick the staff member, and enable CRM & Stamp Adjustments, Financial Analytics & Revenue, or View Cost & Profit (COGS).',
        ms: 'Analitik Kewangan serta data Kos/Untung dihadkan mengikut kebenaran setiap staf untuk melindungi privasi kedai anda. Pemilik sentiasa dapat melihat semuanya; untuk memberi akses kepada pengurus, buka Profil → Urus Staf → Akses (Desktop: Menu Sisi → Staf → Kebenaran), pilih akaun staf tersebut, dan aktifkan CRM & Pelarasan Setem, Analitik Kewangan & Hasil, atau Lihat Kos & Untung (COGS).',
      },
    },
    {
      question: {
        en: 'Does Risev send WhatsApp messages automatically when I tap Chat?',
        ms: 'Adakah Risev menghantar mesej WhatsApp secara automatik apabila saya ketik Sembang?',
      },
      answer: {
        en: 'No — tapping Chat or Open message in WhatsApp opens a pre-filled draft directly in your own WhatsApp app so you can review, personalize, and hit Send yourself. This keeps your WhatsApp number safe and personal, and respects customers who have opted out of promotional messages.',
        ms: 'Tidak — mengetik Sembang atau Buka mesej dalam WhatsApp akan membuka draf siap diisi terus dalam aplikasi WhatsApp anda supaya anda boleh menyemak, mengubah suai dan menekan Hantar sendiri. Ini memastikan nombor WhatsApp anda kekal selamat dan peribadi, serta menghormati pelanggan yang menolak mesej promosi.',
      },
    },
    {
      question: {
        en: 'What is the difference between Void sale and Refund on a customer’s profile?',
        ms: 'Apakah perbezaan antara Batalkan jualan dan Pulangan Wang pada profil pelanggan?',
      },
      answer: {
        en: 'Use Void sale when a transaction was recorded by mistake (wrong amount, duplicate tap, or test entry) — it strikes the sale out of revenue and commission and reverses its stamps/points. Use Refund when a real payment was collected and you later returned full or partial money to the customer — cash refunds also automatically adjust your open Cash Register shift.',
        ms: 'Guna Batalkan jualan apabila transaksi tersilap direkod (jumlah salah, sentuhan berganda, atau rekod ujian) — ia mengecualikan jualan tersebut daripada hasil serta komisen dan membalikkan setem/matanya. Guna Pulangan Wang apabila bayaran sebenar telah diterima dan anda memulangkan bayaran penuh atau separa kepada pelanggan — pulangan tunai juga akan melaraskan syif Daftar Tunai anda yang sedang dibuka secara automatik.',
      },
    },
    {
      question: {
        en: 'How does Risev decide which customers are VIP, At-risk, or Inactive?',
        ms: 'Bagaimanakah Risev menentukan pelanggan mana yang VIP, Berisiko, atau Tidak Aktif?',
      },
      answer: {
        en: 'Segments update automatically from each customer’s all-time visit and spend history: New customers just joined, First-time buyers have 1 recorded purchase, Returning customers visited more than once, Regular customers visit frequently, VIP customers are your highest-value spenders, At-risk customers are slowing down compared to their usual pace, and Inactive customers have not visited in 30+ days.',
        ms: 'Segmen dikemas kini secara automatik berdasarkan rekod lawatan dan perbelanjaan sepanjang masa setiap pelanggan: Pelanggan baharu baru menyertai, Pembeli pertama kali mempunyai 1 pembelian direkodkan, Pelanggan kembali melawat lebih daripada sekali, Pelanggan tetap kerap berkunjung, Pelanggan VIP ialah pembelanja tertinggi anda, Pelanggan berisiko semakin kurang aktif berbanding kebiasaan, dan Pelanggan tidak aktif tiada lawatan selama 30+ hari.',
      },
    },
    {
      question: {
        en: 'Why does the Reviews report show all branches even when I select one outlet?',
        ms: 'Mengapa laporan Ulasan memaparkan semua cawangan walaupun saya memilih satu cawangan?',
      },
      answer: {
        en: 'Customer feedback and live loyalty card balances are tracked merchant-wide across your brand so returning regulars earn and keep their loyalty status at any branch. Revenue, transactions, bookings, and register shifts always filter strictly to the branch you select at the top.',
        ms: 'Maklum balas pelanggan dan baki kad kesetiaan langsung dijejaki merentas seluruh jenama anda supaya pelanggan tetap kekal menikmati status kesetiaan di mana-mana cawangan. Hasil jualan, transaksi, tempahan dan syif daftar tunai sentiasa ditapis tepat mengikut cawangan yang anda pilih di bahagian atas.',
      },
    },
  ],
  glossary: [
    {
      term: { en: 'Customer Segments', ms: 'Segmen Pelanggan' },
      definition: {
        en: 'Seven automatic all-time behaviour groups (New, First-time, Returning, Regular, At-risk, Inactive 30+ days, VIP) updated after every visit.',
        ms: 'Tujuh kumpulan tingkah laku sepanjang masa automatik (Baharu, Kali pertama, Kembali, Tetap, Berisiko, Tidak aktif 30+ hari, VIP) yang dikemas kini selepas setiap lawatan.',
      },
    },
    {
      term: { en: 'Reward-Ready Customer', ms: 'Pelanggan Sedia Ganjaran' },
      definition: {
        en: 'A member who is 1–2 stamps away from completing their card or already holds an active, unredeemed reward voucher.',
        ms: 'Ahli yang tinggal 1–2 setem lagi untuk melengkapkan kad mereka atau sudah mempunyai baucar ganjaran aktif yang belum ditebus.',
      },
    },
    {
      term: { en: 'Activity History', ms: 'Rekod Aktiviti' },
      definition: {
        en: 'The complete chronological audit log on a customer profile showing every purchase, stamp/point earn, manual adjustment, voucher redemption, refund, or voided sale.',
        ms: 'Log audit kronologi lengkap pada profil pelanggan yang memaparkan setiap pembelian, perolehan setem/mata, pelarasan manual, penebusan baucar, pulangan wang, atau jualan dibatalkan.',
      },
    },
    {
      term: { en: 'Export Hub', ms: 'Pusat Eksport' },
      definition: {
        en: 'One-tap Excel (.xlsx) download sheet in the Customers header covering Customer Database, Sales Report, Staff Attendance, and Staff Commissions.',
        ms: 'Helaian muat turun Excel (.xlsx) satu ketikan di bahagian atas skrin Pelanggan yang merangkumi Pangkalan Data Pelanggan, Laporan Jualan, Kehadiran Staf, dan Komisen Staf.',
      },
    },
  ],
  pdfFileName: {
    en: 'Risev_Customers_and_Reports_Guide.pdf',
    ms: 'Risev_Panduan_Pelanggan_dan_Laporan_BM.pdf',
  },
};
