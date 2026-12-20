import type { Playbook } from './types';

export const dailyCounterAndPos: Playbook = {
  order: 4,
  slug: 'daily-counter-and-pos',
  topic: 'counter-pos',
  kicker: {
    en: 'GUIDE 04 · DAILY COUNTER & FULL POS · INCLUDES CASHIER CHEAT SHEET',
    ms: 'PANDUAN 04 · KAUNTER HARIAN & POS PENUH · TERMASUK PANDUAN JURUWANG',
  },
  badge: {
    en: 'FULL POS OPERATIONS · PRINT FOR STAFF',
    ms: 'OPERASI POS PENUH · CETAK UNTUK STAF',
  },
  title: {
    en: 'Daily Counter & Full POS Guide: Shifts, Split Pay, Open Tickets & Printers',
    ms: 'Panduan Kaunter & POS Penuh: Daftar Tunai, Pecah Bayaran, Tiket Terbuka & Pencetak',
  },
  summary: {
    en: 'Everything you and your cashiers need to run the counter like a pro: approving NFC taps, using Full POS, redeeming vouchers, managing Cash Register & Closing Day shifts with petty cash, taking split payments with change calculation, parking Open Tickets, configuring optional SST & Service Charge, and printing 58mm/80mm thermal receipts & Z-Reports.',
    ms: 'Segala yang anda dan juruwang perlukan untuk mengurus kaunter dengan lancar: meluluskan tap NFC, menggunakan Sistem POS, menebus baucar, mengurus Daftar Tunai & Tutup Hari bersama duit runcit, menerima pecah bayaran dengan kiraan baki, menyimpan Tiket Terbuka, menetapkan SST & Caj Perkhidmatan pilihan, serta mencetak resit terma 58mm/80mm & Laporan Z.',
  },
  readTime: {
    en: '9 min read',
    ms: '9 min bacaan',
  },
  icon: 'smartphone',
  keywords: [
    'counter', 'kaunter', 'pos', 'nfc', 'approve', 'luluskan', 'cashier', 'juruwang',
    'voucher', 'baucar', 'redeem', 'tebus', 'qr', 'scan', 'imbas', 'give stamps', 'beri setem',
    'double tap', 'tap dua kali', 'void', 'batalkan jualan', 'remove', 'alih keluar', 'mistake',
    'cash register', 'daftar tunai', 'laci tunai', 'petty cash', 'duit runcit', 'pay in', 'pay out', 'z-report',
    'laporan z', 'closing day', 'tutup hari', 'blind close', 'float', 'modal tunai',
    'split payment', 'pecah bayaran', 'change', 'baki', 'cash tendered', 'refund', 'pulangan wang',
    'open ticket', 'tiket terbuka', 'table', 'meja', 'sst', 'tax', 'cukai', 'service charge', 'caj perkhidmatan',
    'thermal printer', 'pencetak terma', '58mm', '80mm', 'esc/pos', 'webusb', 'bluetooth', 'cash drawer',
  ],
  overview: [
    {
      stepNo: '01',
      label: { en: 'Approve & POS', ms: 'Luluskan & POS' },
      detail: { en: 'Quick Bill or Full POS checkout', ms: 'Bayaran Pantas atau Sistem POS' },
    },
    {
      stepNo: '02',
      label: { en: 'Scan Voucher QR', ms: 'Imbas QR Baucar' },
      detail: { en: 'Redeem rewards in 10 seconds', ms: 'Tebus ganjaran dalam 10 saat' },
    },
    {
      stepNo: '03',
      label: { en: 'No-NFC Backup', ms: 'Jika Tiada NFC' },
      detail: { en: 'Give stamps by phone number', ms: 'Beri setem guna no. telefon' },
    },
    {
      stepNo: '04',
      label: { en: 'Fix Mistakes Safely', ms: 'Betulkan Kesilapan' },
      detail: { en: 'Void 1 sale or adjust balance', ms: 'Batal 1 jualan atau laras baki' },
    },
    {
      stepNo: '05',
      label: { en: 'Cash Register & Z-Report', ms: 'Daftar Tunai & Laporan Z' },
      detail: { en: 'Float, petty cash & Closing Day', ms: 'Modal, duit runcit & Tutup Hari' },
    },
    {
      stepNo: '06',
      label: { en: 'Change, Splits & Refunds', ms: 'Baki, Pecah Bayaran & Pulangan' },
      detail: { en: 'MYR pills, split methods & refunds', ms: 'Pil tunai MYR, pecah & pulangan' },
    },
    {
      stepNo: '07',
      label: { en: 'Open Tickets & SST', ms: 'Tiket Terbuka & SST' },
      detail: { en: 'Park tables/bays + optional Tax/SC', ms: 'Simpan meja/bay + Cukai/Caj pilihan' },
    },
    {
      stepNo: '08',
      label: { en: 'Thermal Printer & Drawer', ms: 'Pencetak Terma & Laci' },
      detail: { en: '58mm/80mm print, USB/BT & drawer kick', ms: 'Cetak 58mm/80mm, USB/BT & buka laci' },
    },
  ],
  steps: [
    {
      number: '01',
      title: {
        en: 'Approve Customer NFC Taps & Ring Up Sales in POS',
        ms: 'Luluskan Tap NFC Pelanggan & Rekod Jualan di POS',
      },
      duration: { en: 'Every customer', ms: 'Setiap pelanggan' },
      path: {
        en: 'Home → tap incoming NFC Request OR open POS System',
        ms: 'Utama → ketik Permintaan NFC masuk ATAU buka Sistem POS',
      },
      instructions: {
        en: [
          'Step 1 — Build the Cart (Figure 01): Open Full POS from Quick Actions (or tap an incoming NFC Request), tap Catalogue items (or scan barcodes on Risev Plus) and check Served by so staff commission is recorded accurately. Have a large catalogue? Tap the pinned Categories button on the left of the category bar to search and jump straight to any category with item counts — and tapping any Variable-price item pops up a quick price prompt right at the counter.',
          'Step 2 — Connect Customer or Walk-in Guest: Link the customer via NFC tap, QR scan, or phone search so stamps and vouchers apply automatically. On Risev Plus & PRO, cashiers can also tap Skip · Walk-in guest for fast no-phone counter checkout.',
          'Step 3 — Complete Payment & Digital Receipt: Choose Cash, DuitNow QR, Card, Bank Transfer (or Split Payments on Plus/PRO), then tap Checkout — the customer immediately receives their stamp, points, and digital receipt.',
        ],
        ms: [
          'Langkah 1 — Bina Troli (Rajah 01): Buka Sistem POS dari Tindakan Pantas (atau ketik Permintaan NFC masuk), pilih item Katalog (atau imbas kod bar pada Risev Plus) dan semak Dilayan oleh supaya komisen staf direkod dengan tepat. Mempunyai katalog besar? Ketik butang Kategori yang dipin di sebelah kiri bar kategori untuk mencari dan terus lompat ke mana-mana kategori berserta jumlah item — dan mengetik item Harga terbuka akan memaparkan tetingkap harga pantas terus di kaunter.',
          'Langkah 2 — Sambung Pelanggan atau Tetamu Walk-in: Pautkan pelanggan melalui tap NFC, imbasan QR, atau carian telefon supaya setem dan baucar digunakan secara automatik. Pada Risev Plus & PRO, juruwang juga boleh ketik Langkau · Tetamu walk-in untuk bayaran pantas tanpa nombor telefon.',
          'Langkah 3 — Selesaikan Bayaran & Resit Digital: Pilih Tunai, DuitNow QR, Kad, Pindahan Bank (atau Pecah Bayaran pada Plus/PRO), kemudian ketik Bayar — pelanggan terus menerima setem, mata, dan resit digital serta-merta.',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/pos-nfc-and-void-sales/en/01_pos_checkout.png',
            ms: '/guides/pos-nfc-and-void-sales/ms/01_pos_checkout.png',
          },
          figureNo: '01',
          wide: true,
          caption: {
            en: 'Full POS workspace: browse categorized items, search or scan barcodes, track Served by staff, and tap Checkout to advance to the Customer & Payment steps.',
            ms: 'Ruang kerja Sistem POS: layari item mengikut kategori, cari atau imbas kod bar, semak staf Dilayan oleh, dan ketik Bayar untuk ke langkah Pelanggan & Bayaran.',
          },
          alt: {
            en: 'Risev Full POS screen showing catalogue items, current order, served by, and checkout',
            ms: 'Skrin Sistem POS Risev memaparkan item katalog, pesanan semasa, dilayan oleh, dan bayar',
          },
        },
      ],
    },
    {
      number: '02',
      title: {
        en: 'Scan & Redeem Customer Voucher QR Codes',
        ms: 'Imbas & Tebus Kod QR Baucar Pelanggan',
      },
      duration: { en: '~10 sec', ms: '~10 saat' },
      path: {
        en: 'Center yellow QR button → Issue & Redeem → Redeem Voucher',
        ms: 'Butang QR kuning di tengah bawah → Beri & Tebus → Tebus Baucar',
      },
      instructions: {
        en: [
          'When a customer comes to claim a reward (like a Free Drink or RM 10 Off), ask them to open their voucher QR on their phone.',
          'Tap the big yellow QR button at the bottom center of your screen (Figure 02).',
          'Tap Open Camera Scanner and point at their QR code (or tap Enter Voucher Code Manually if needed).',
          'Verify the prize shown on screen and tap Confirm Redemption — the voucher is marked Used right away so it can never be redeemed twice.',
        ],
        ms: [
          'Apabila pelanggan mahu menebus ganjaran (seperti Minuman Percuma atau Diskaun RM 10), minta mereka tunjukkan kod QR baucar di telefon mereka.',
          'Ketik butang QR kuning besar di bahagian tengah bawah skrin anda (Rajah 02).',
          'Ketik Buka Pengimbas Kamera dan halakan pada kod QR mereka (atau ketik Masukkan Kod Baucar Secara Manual jika perlu).',
          'Semak hadiah yang terpapar dan ketik Sahkan Tebusan — baucar terus ditandakan sebagai Digunakan supaya tidak boleh ditebus dua kali.',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/rewards-vouchers-free-items/en/03_issue_redeem.png',
            ms: '/guides/rewards-vouchers-free-items/ms/03_issue_redeem.png',
          },
          figureNo: '02',
          caption: {
            en: 'Issue & Redeem hub: scan customer voucher QR codes in 1 tap or enter a voucher code manually.',
            ms: 'Hab Beri & Tebus: imbas kod QR baucar pelanggan dengan 1 ketik atau masukkan kod baucar secara manual.',
          },
          alt: {
            en: 'Risev Issue and Redeem voucher scanner screen',
            ms: 'Skrin pengimbas tebus baucar Beri dan Tebus Risev',
          },
        },
      ],
    },
    {
      number: '03',
      title: {
        en: 'Customer\'s Phone Has No Battery or No NFC? Give Stamps Manually',
        ms: 'Telefon Pelanggan Habis Bateri atau Tiada NFC? Beri Setem Manual',
      },
      duration: { en: '~15 sec', ms: '~15 saat' },
      path: {
        en: 'Center yellow QR button → Give Stamps tab',
        ms: 'Butang QR kuning di tengah bawah → tab Beri Setem',
      },
      instructions: {
        en: [
          'Tap the center yellow QR button and switch to the Give Stamps tab (Figure 03).',
          'Ask for the customer\'s phone number and enter it (existing regulars appear automatically; new customers are enrolled on the spot).',
          'Key in the bill amount, confirm stamps/points, and press Issue — done!',
        ],
        ms: [
          'Ketik butang QR kuning di tengah bawah dan tukar ke tab Beri Setem (Rajah 03).',
          'Minta nombor telefon pelanggan dan masukkannya (pelanggan sedia ada muncul secara automatik; pelanggan baharu terus didaftarkan).',
          'Masukkan jumlah bil, sahkan setem/mata, dan tekan Beri Setem — siap!',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/rewards-vouchers-free-items/en/04_give_stamps.png',
            ms: '/guides/rewards-vouchers-free-items/ms/04_give_stamps.png',
          },
          figureNo: '03',
          caption: {
            en: 'Give Stamps tab: easy counter backup whenever a customer cannot tap or scan the stand.',
            ms: 'Tab Beri Setem: alternatif pantas di kaunter apabila pelanggan tidak dapat tap atau imbas stand.',
          },
          alt: {
            en: 'Risev Give Stamps manual counter screen',
            ms: 'Skrin Beri Setem manual di kaunter Risev',
          },
        },
      ],
    },
    {
      number: '04',
      title: {
        en: 'Made a Mistake or Customer Tapped Twice? Fix It Safely (Owner)',
        ms: 'Tersilap Rekod atau Pelanggan Tap Dua Kali? Betulkan Dengan Selamat (Pemilik)',
      },
      duration: { en: '~30 sec', ms: '~30 saat' },
      path: {
        en: 'Customers → tap customer → Recent activity → Pencil icon → Void sale',
        ms: 'Pelanggan → ketik pelanggan → Aktiviti terkini → ikon pensel → Batalkan jualan',
      },
      instructions: {
        en: [
          'Open the Customers tab, find the customer, and open their Customer Detail card (Figure 04).',
          'To cancel ONE mistaken or duplicate sale (Owner only): scroll to Recent activity, tap the pencil icon on that single row, and tap Void sale. Only that sale\'s stamps, points, and commission are reversed.',
          'To add or subtract stamps or points manually (e.g. customer forgot to tap yesterday): tap the Stamps or Points button near the top of their card and enter a short reason.',
        ],
        ms: [
          'Buka tab Pelanggan, cari nama pelanggan tersebut, dan buka kad Butiran Pelanggan mereka (Rajah 04).',
          'Untuk membatalkan SATU jualan tersilap atau berganda (Pemilik sahaja): tatal ke Aktiviti terkini, ketik ikon pensel pada baris itu sahaja, dan ketik Batalkan jualan. Setem, mata, dan komisen bagi satu jualan itu sahaja akan dibalikkan.',
          'Untuk tambah atau tolak setem/mata secara manual (cth. pelanggan terlupa tap semalam): ketik butang Setem atau Mata di bahagian atas kad mereka dan tulis sebab ringkas.',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/pos-nfc-and-void-sales/en/04_customer_detail.png',
            ms: '/guides/pos-nfc-and-void-sales/ms/04_customer_detail.png',
          },
          figureNo: '04',
          caption: {
            en: 'Customer Detail card: view visit count, stamp card, vouchers, adjust stamps/points, or edit & void a single transaction.',
            ms: 'Kad Butiran Pelanggan: lihat bilangan kunjungan, kad setem, baucar, laras setem/mata, atau sunting & batalkan satu transaksi.',
          },
          alt: {
            en: 'Risev Customer Detail screen showing loyalty card and action buttons',
            ms: 'Skrin Butiran Pelanggan Risev memaparkan kad kesetiaan dan butang tindakan',
          },
        },
      ],
      callout: {
        kind: 'warning',
        title: {
          en: 'Never tap "Remove from this store" to undo one sale!',
          ms: 'Jangan ketik "Alih keluar dari kedai ini" untuk memadam satu jualan!',
        },
        body: {
          en: 'Remove from this store wipes the entire customer and ALL their stamps and records from your shop. Always use the pencil icon → Void sale for a duplicate or mistaken transaction.',
          ms: 'Alih keluar dari kedai ini akan membuang keseluruhan profil pelanggan serta SEMUA setem dan rekod mereka daripada kedai anda. Sentiasa guna ikon pensel → Batalkan jualan untuk transaksi berganda atau tersilap.',
        },
      },
    },
    {
      number: '05',
      title: {
        en: 'Cash Register & Closing Day Shifts, Petty Cash & Z-Report',
        ms: 'Daftar Tunai & Tutup Hari, Duit Runcit & Laporan Z',
      },
      duration: { en: 'Open & close daily', ms: 'Buka & tutup harian' },
      path: {
        en: 'Profile → POS Management (or Sidebar → POS Management) → Settings tab → Cash Register · POS top bar → Petty Cash / Close Day',
        ms: 'Profil → Pengurusan POS (atau Menu Sisi → Pengurusan POS) → tab Tetapan → Daftar Tunai · Bar atas POS → Duit Runcit / Tutup Hari',
      },
      intro: {
        en: 'Track every ringgit in the drawer from morning opening float to night closing count — per branch/outlet, with optional Blind Close so staff count honestly without seeing the expected total first.',
        ms: 'Jejak setiap ringgit dalam laci tunai dari modal pembukaan pagi hingga kiraan tutup malam — mengikut cawangan, dengan pilihan Tutup Buta supaya staf mengira secara jujur tanpa melihat jumlah dijangka terlebih dahulu.',
      },
      instructions: {
        en: [
          'Enable once (Owner): Open Profile → POS Management (or Sidebar → POS Management), switch to the Settings tab (Figure 05A), tap Cash Register, and switch it ON. Existing stores stay OFF by default until you opt in.',
          'Open Shift each morning: Open POS, enter your Opening Float (RM) (e.g. RM 200.00 using quick presets or custom RM), and tap Open Register. Cashiers cannot ring up sales until their branch shift is open.',
          'Record Petty Cash anytime: Tap Petty Cash in the POS top bar whenever cash enters or leaves the drawer mid-day — choose Pay Out (−) (e.g. buying ice, runner fee, supplier COD) or Pay In (+) (adding small change), enter the reason, and optionally tap Attach receipt photo.',
          'Close Day & Z-Report at night: Tap Close Day in the POS top bar, count physical notes & coins (or expand the built-in MYR Counter from RM100 down to 5 sen), add an optional closing note, and tap Close Shift & Save Z-Report (Figure 05B).',
          'Share or print Z-Report: Immediately share the Closing Day Z-Report via WhatsApp or tap Print Z-Report for a 58mm/80mm thermal slip. Owners can review all past shifts and petty cash receipt photos anytime under Customers → Reports → Cash Register.',
        ],
        ms: [
          'Aktifkan sekali (Pemilik): Buka Profil → Pengurusan POS (atau Menu Sisi → Pengurusan POS), tukar ke tab Tetapan (Rajah 05A), ketik Daftar Tunai, dan hidupkannya. Kedai sedia ada kekal MATI secara lalai sehingga anda mengaktifkannya.',
          'Buka Syif setiap pagi: Buka POS, masukkan Modal Awal (RM) (cth. RM 200.00 menggunakan pratetap atau jumlah sendiri), dan ketik Buka Daftar Tunai. Juruwang tidak boleh merekod jualan selagi syif cawangan belum dibuka.',
          'Rekod Duit Runcit bila-bila masa: Ketik Duit Runcit di bar atas POS apabila tunai masuk atau keluar pada waktu bekerja — pilih Tunai Keluar (−) (cth. beli ais, upah runner, bayar pembekal) atau Tunai Masuk (+) (tambah duit kecil), tulis sebab, dan ketik Lampir gambar resit jika ada.',
          'Tutup Hari & Laporan Z waktu malam: Ketik Tutup Hari di bar atas POS, kira wang kertas & syiling fizikal (atau guna Kira Wang MYR dari RM100 hingga 5 sen), tambah nota penutup jika perlu, dan ketik Tutup Syif & Simpan Laporan Z (Rajah 05B).',
          'Kongsi atau cetak Laporan Z: Kongsi Laporan Z Tutup Hari terus ke WhatsApp atau ketik Cetak Laporan Z untuk slip terma 58mm/80mm. Pemilik boleh menyemak semua syif terdahulu dan gambar resit duit runcit bila-bila masa di bawah Pelanggan → Laporan → Daftar Tunai.',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/pos-nfc-and-void-sales/en/08_pos_settings_hub.png',
            ms: '/guides/pos-nfc-and-void-sales/ms/08_pos_settings_hub.png',
          },
          figureNo: '05A',
          wide: true,
          caption: {
            en: 'Manage POS hub: configure Catalogue, Stock, Cash Register, Tax & Charges (Plus), Order Types, Thermal Printers (Plus), Table QR & KDS (PRO) from one clean workspace.',
            ms: 'Hab Urus POS: urus Katalog, Stok, Daftar Tunai, Cukai & Caj (Plus), Jenis Pesanan, Pencetak Terma (Plus), QR Meja & KDS (PRO) dalam satu ruang kerja kemas.',
          },
          alt: {
            en: 'Risev Manage POS hub showing Catalogue, Settings, and Devices tabs',
            ms: 'Hab Urus POS Risev memaparkan tab Katalog, Tetapan, dan Peranti',
          },
        },
        {
          src: {
            en: '/guides/pos-nfc-and-void-sales/en/05_register_shifts_bento.png',
            ms: '/guides/pos-nfc-and-void-sales/ms/05_register_shifts_bento.png',
          },
          figureNo: '05B',
          wide: true,
          caption: {
            en: 'Cash Register Report (Customers → Reports → Cash Register): live Bento KPI cards for Net Sales, Shifts, Petty Cash Out, and Net Variance with detailed shift audit rows.',
            ms: 'Laporan Daftar Tunai (Pelanggan → Laporan → Daftar Tunai): kad KPI Bento langsung untuk Jualan Bersih, Syif, Duit Runcit Keluar, dan Jumlah Beza bersama senarai audit syif.',
          },
          alt: {
            en: 'Risev Register Shifts Bento KPI report showing Net Sales, Shifts, Petty Cash Out, and Net Variance',
            ms: 'Laporan KPI Bento Syif Daftar Tunai Risev memaparkan Jualan Bersih, Syif, Duit Runcit Keluar, dan Varians Bersih',
          },
        },
      ],
      table: {
        title: {
          en: 'How Expected Cash Is Reconciled Automatically',
          ms: 'Cara Tunai Dijangka Dikira Secara Automatik',
        },
        headers: {
          en: ['Line Item', 'Effect on Drawer', 'Example (MYR)'],
          ms: ['Baris Rekod', 'Kesan Pada Laci', 'Contoh (MYR)'],
        },
        rows: {
          en: [
            { cells: ['Opening Float', 'Starting drawer cash', 'RM 200.00'] },
            { cells: ['Cash Sales (incl. cash leg of split sales)', '+ Added', '+RM 480.00'] },
            { cells: ['Cash Refunds', '− Deducted', '−RM 20.00'] },
            { cells: ['Petty Cash Pay In (e.g. small change)', '+ Added', '+RM 50.00'] },
            { cells: ['Petty Cash Pay Out (e.g. ice & cups)', '− Deducted', '−RM 35.00'] },
            { cells: ['Expected Cash in Drawer', 'Formula total', 'RM 675.00'], boldRow: true, highlightLast: true },
          ],
          ms: [
            { cells: ['Modal Permulaan', 'Tunai awal laci', 'RM 200.00'] },
            { cells: ['Jualan Tunai (termasuk bahagian tunai pecah)', '+ Ditambah', '+RM 480.00'] },
            { cells: ['Pulangan Tunai', '− Ditolak', '−RM 20.00'] },
            { cells: ['Tunai Masuk (+) Duit Runcit (cth. duit kecil)', '+ Ditambah', '+RM 50.00'] },
            { cells: ['Tunai Keluar (−) Duit Runcit (cth. ais & cawan)', '− Ditolak', '−RM 35.00'] },
            { cells: ['Tunai Dijangka Dalam Laci', 'Jumlah formula', 'RM 675.00'], boldRow: true, highlightLast: true },
          ],
        },
      },
      callout: {
        kind: 'tip',
        title: {
          en: 'Want Blind Close for cashiers?',
          ms: 'Mahu Tutup Buta untuk juruwang?',
        },
        body: {
          en: 'Open Staff → Permissions and turn View Shift Report OFF (it is ON by default). Staff can still open shifts, record petty cash, and enter their counted cash at closing — while only the owner sees Expected Cash, Variance, and full Z-Reports.',
          ms: 'Buka Staf → Kebenaran dan matikan Lihat Laporan Syif (ia AKTIF secara lalai). Staf masih boleh membuka syif, merekod duit runcit, dan memasukkan kiraan tunai penutup — manakala hanya pemilik melihat Tunai Dijangka, Perbezaan, dan Laporan Z penuh.',
        },
      },
    },
    {
      number: '06',
      title: {
        en: 'Cash Tendered, Change Calculator, Split Payments & Cash Refunds',
        ms: 'Tunai Diterima, Pengira Baki, Pecah Bayaran & Pulangan Tunai',
      },
      duration: { en: 'Every checkout', ms: 'Setiap pembayaran' },
      path: {
        en: 'POS Checkout → Payment step (Cash / Split Payment) · Owner Refunds: Customers → tap customer → Recent activity → Pencil icon → Refund',
        ms: 'Bayaran POS → Langkah pembayaran (Tunai / Pecah Bayaran) · Pulangan Pemilik: Pelanggan → ketik pelanggan → Aktiviti terkini → ikon pensel → Pulangan Wang',
      },
      instructions: {
        en: [
          'Cash Tendered & Instant Change: Select Cash at checkout and tap one of the smart MYR cash pills (e.g. Exact, RM 20, RM 50, RM 100 — tailored automatically to the bill) or type the cash handed over. Risev calculates Change Due immediately and prints it on both the cashier banner and the customer receipt.',
          'Split Payments (2+ methods): Tap Split Payment (Figure 06) when a customer pays part Cash and part DuitNow QR / Card / Bank Transfer. Key in the first amount and tap Fill RM... on the remaining row to balance the remainder (or tap Add Another Payment for 3+ methods), enter Cash Tendered if cash is included, and tap Confirm.',
          'Accurate shift & Z-Report attribution: Split sales automatically credit each payment method to its own bucket (only the cash portion increases Expected Cash in your drawer!).',
          'Cash Refunds linked to your open shift (Owner only): Need to refund a customer from the till? Open Customers → tap customer → Recent activity → tap the pencil icon on that sale → switch to the Refund tab, pick Cash (or QR/Card/Transfer), and enter the amount and reason. Cash refunds automatically tag the active branch register shift so your Z-Report balances to the sen.',
        ],
        ms: [
          'Tunai Diterima & Baki Serta-Merta: Pilih Tunai semasa bayaran dan ketik pil tunai MYR pintar (cth. Tepat, RM 20, RM 50, RM 100 — dijana automatik mengikut jumlah bil) atau taip jumlah tunai diterima. Risev mengira Baki Pulangan secara automatik dan memaparkannya pada skrin juruwang serta resit pelanggan.',
          'Pecah Bayaran (2+ kaedah): Ketik Pecah Bayaran (Rajah 06) apabila pelanggan membayar sebahagian Tunai dan sebahagian DuitNow QR / Kad / Pindahan Bank. Masukkan jumlah pertama dan ketik Isi RM... pada baris seterusnya untuk melaras baki (atau ketik Tambah Kaedah Bayaran untuk 3+ kaedah), masukkan Tunai Diterima jika ada tunai, dan ketik Sahkan.',
          'Rekod syif & Laporan Z tepat: Jualan pecah bayaran secara automatik mengasingkan setiap kaedah bayaran ke lajur masing-masing (hanya bahagian tunai sahaja menambah Tunai Dijangka dalam laci!).',
          'Pulangan Tunai disambung ke syif aktif (Pemilik sahaja): Perlu pulangkan wang dari laci? Buka Pelanggan → ketik pelanggan → Aktiviti terkini → ketik ikon pensel pada jualan itu → buka tab Pulangan Wang, pilih Tunai (atau QR/Kad/Pindahan), dan masukkan jumlah serta sebab. Pulangan tunai secara automatik menolak Tunai Dijangka syif aktif supaya Laporan Z sentiasa tepat.',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/pos-nfc-and-void-sales/en/06_split_payment_change.png',
            ms: '/guides/pos-nfc-and-void-sales/ms/06_split_payment_change.png',
          },
          figureNo: '06',
          caption: {
            en: 'Split Payment screen: combine Cash + QR / Card / Bank Transfer with live balanced status, Service Charge & SST summary, and Confirm Payment.',
            ms: 'Skrin Pecah Bayaran: gabungkan Tunai + QR / Kad / Pindahan Bank dengan status jumlah seimbang langsung, ringkasan Caj Perkhidmatan & SST, dan Sahkan Bayaran.',
          },
          alt: {
            en: 'Risev Split Payment screen showing balanced Cash and QR payment rows ready to confirm',
            ms: 'Skrin Pecah Bayaran Risev memaparkan baris Tunai dan Bayaran QR yang seimbang dan sedia disahkan',
          },
        },
      ],
      notes: {
        en: [
          { lead: 'Plan availability:', text: 'Cash Tendered & Change works on all plans. Split Payments is unlocked on Risev Plus (RM 49/mo) & Risev PRO (RM 97/mo).' },
          { lead: 'Shortfall protection:', text: 'Risev blocks checkout if split legs do not add up to the bill total or if Cash Tendered is less than the cash amount due.' },
        ],
        ms: [
          { lead: 'Kelayakan pelan:', text: 'Tunai Diterima & Baki berfungsi pada semua pelan. Pecah Bayaran dibuka pada Risev Plus (RM 49/bln) & Risev PRO (RM 97/bln).' },
          { lead: 'Perlindungan ralat jumlah:', text: 'Risev menyekat bayaran jika jumlah pecahan tidak sepadan dengan jumlah bil atau jika Tunai Diterima kurang daripada jumlah tunai yang perlu dibayar.' },
        ],
      },
    },
    {
      number: '07',
      title: {
        en: 'Open Tickets (Tables / Bays) & Optional Store Tax / SST + Service Charge',
        ms: 'Tiket Terbuka (Meja / Bay) & Pilihan Cukai / SST + Caj Perkhidmatan',
      },
      duration: { en: '~2 min setup', ms: '~2 min tetapan' },
      path: {
        en: 'POS → Save / Tickets (N) · Profile → POS Management → Settings tab → Tax & Charges / Order Types',
        ms: 'POS → Simpan / Tiket (N) · Profil → Pengurusan POS → tab Tetapan → Cukai & Caj / Jenis Pesanan',
      },
      intro: {
        en: 'Open Tickets and POS Tax/SST & Service Charge are unlocked on Risev Plus (RM 49/mo) and Risev PRO (RM 97/mo). Park dine-in tables or car wash bays across devices and optionally calculate SST & Service Charge automatically.',
        ms: 'Tiket Terbuka dan Cukai/SST & Caj Perkhidmatan POS dibuka pada Risev Plus (RM 49/bln) dan Risev PRO (RM 97/bln). Simpan pesanan meja makan atau bay cuci kereta merentas peranti dan kira SST & Caj Perkhidmatan secara automatik jika perlu.',
      },
      instructions: {
        en: [
          'Park an Open Ticket: Building a dine-in table, car wash bay, or salon chair tab? Add items in Full POS and tap Save in the cart footer to open the Save Open Ticket sheet. Pick a preset chip (e.g. Table 1, Bay 2 — customizable anytime under Manage POS → Settings → Order Types) or type any custom name + note, then tap Save Ticket.',
          'Multi-device sync per branch: Open Tickets save straight to the server per outlet. Any tablet or phone signed into the same branch can tap Tickets (N) in the POS top bar (Figure 07A), tap Resume & Edit to add items or take payment, or cancel an abandoned ticket.',
          'Auto-close on checkout: When you settle a resumed ticket, Risev automatically marks it Closed once payment succeeds so no paid table stays stuck in the open list.',
          'Optional Tax / SST & Service Charge (Owner): Open Profile → POS Management → Settings tab → Tax & Charges (Figure 07B). Both are OFF by default so non-SST stores see zero change. Toggle Enable Tax / SST ON (choose Added to bill or Included in prices, e.g. 6% or 8%), optionally toggle Enable Service Charge ON (e.g. 10%), check the Live Preview (RM 100.00 Order), and tap Save.',
        ],
        ms: [
          'Simpan Tiket Terbuka: Mengurus pesanan meja makan, bay cuci kereta, atau kerusi salun? Pilih item dalam Sistem POS dan ketik Simpan di bahagian bawah troli untuk membuka paparan Simpan Tiket Terbuka. Pilih cip pratetap (cth. Meja 1, Bay 2 — boleh diubah suai bila-bila masa di bawah Urus POS → Tetapan → Jenis Pesanan) atau taip nama tersuai + nota, kemudian ketik Simpan Tiket.',
          'Segerak berbilang peranti ikut cawangan: Tiket Terbuka disimpan terus ke pelayan bagi setiap cawangan. Mana-mana tablet atau telefon di cawangan yang sama boleh mengetik Tiket (N) di bar atas POS (Rajah 07A), ketik Sambung & Edit untuk tambah item atau terima bayaran, atau batalkan tiket yang tidak jadi.',
          'Tutup automatik selepas bayaran: Apabila anda menyelesaikan tiket yang disambung, Risev menandakannya Ditutup secara automatik sebaik sahaja bayaran berjaya.',
          'Pilihan Cukai / SST & Caj Perkhidmatan (Pemilik): Buka Profil → Pengurusan POS → tab Tetapan → Cukai & Caj (Rajah 07B). Kedua-duanya MATI secara lalai supaya kedai tanpa SST tidak terjejas. Hidupkan Aktifkan Cukai / SST (pilih Ditambah pada bil atau Termasuk dalam harga, cth. 6% atau 8%), hidupkan Aktifkan Caj Perkhidmatan jika perlu (cth. 10%), semak Pratonton Langsung (Pesanan RM 100.00), dan ketik Simpan.',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/pos-nfc-and-void-sales/en/07_open_tickets.png',
            ms: '/guides/pos-nfc-and-void-sales/ms/07_open_tickets.png',
          },
          figureNo: '07A',
          caption: {
            en: 'Open Tickets modal: branch-synced table/bay tabs with notes, one-tap Resume & Edit, or cancel.',
            ms: 'Skrin Tiket Terbuka: pesanan meja/bay yang disegerak mengikut cawangan dengan nota, Sambung & Edit, atau batal.',
          },
          alt: {
            en: 'Risev Open Tickets modal listing Table 2 and Table 4 with Resume and Edit buttons',
            ms: 'Skrin Tiket Terbuka Risev menyenaraikan Table 2 dan Table 4 dengan butang Sambung dan Edit',
          },
        },
        {
          src: {
            en: '/guides/pos-nfc-and-void-sales/en/08_pos_tax_settings.png',
            ms: '/guides/pos-nfc-and-void-sales/ms/08_pos_tax_settings.png',
          },
          figureNo: '07B',
          caption: {
            en: 'Tax & Service Charge modal: toggle SST (Added or Included), Service Charge %, and verify live RM 100.00 order math.',
            ms: 'Tetapan Cukai & Caj Perkhidmatan: aktifkan SST (Ditambah atau Termasuk), Caj Perkhidmatan %, dan semak kiraan langsung pesanan RM 100.00.',
          },
          alt: {
            en: 'Risev Tax and Service Charge settings modal showing Enable Tax / SST, Enable Service Charge, and live RM 100.00 order preview',
            ms: 'Skrin tetapan Cukai dan Caj Perkhidmatan Risev memaparkan suis SST, Caj Perkhidmatan, dan pratonton langsung pesanan RM 100.00',
          },
        },
      ],
      table: {
        title: {
          en: 'Added vs. Included Tax Example (RM 100.00 Order)',
          ms: 'Contoh Cukai Ditambah vs. Termasuk (Pesanan RM 100.00)',
        },
        headers: {
          en: ['Configuration', 'Service Charge', 'SST', 'Customer Pays'],
          ms: ['Tetapan', 'Caj Perkhidmatan', 'SST', 'Pelanggan Bayar'],
        },
        rows: {
          en: [
            { cells: ['Both OFF (Default)', 'RM 0.00', 'RM 0.00', 'RM 100.00'] },
            { cells: ['6% SST Included in Menu Prices', 'RM 0.00', 'RM 5.66 (incl.)', 'RM 100.00'] },
            { cells: ['6% SST Added to Bill', 'RM 0.00', 'RM 6.00', 'RM 106.00'] },
            { cells: ['10% Service Charge + 6% SST Added', 'RM 10.00', 'RM 6.60', 'RM 116.60'], boldRow: true, highlightLast: true },
          ],
          ms: [
            { cells: ['Kedua-dua MATI (Lalai)', 'RM 0.00', 'RM 0.00', 'RM 100.00'] },
            { cells: ['6% SST Termasuk Dalam Harga Menu', 'RM 0.00', 'RM 5.66 (termasuk)', 'RM 100.00'] },
            { cells: ['6% SST Ditambah Pada Bil', 'RM 0.00', 'RM 6.00', 'RM 106.00'] },
            { cells: ['10% Caj Perkhidmatan + 6% SST Ditambah', 'RM 10.00', 'RM 6.60', 'RM 116.60'], boldRow: true, highlightLast: true },
          ],
        },
      },
    },
    {
      number: '08',
      title: {
        en: 'Thermal Receipt Printers (58mm / 80mm), Direct ESC/POS & Cash Drawer Kick',
        ms: 'Pencetak Resit Terma (58mm / 80mm), ESC/POS Terus & Buka Laci Tunai',
      },
      duration: { en: '~2 min setup', ms: '~2 min tetapan' },
      path: {
        en: 'Profile → POS Management (or Sidebar → POS Management) → Devices tab → Printer & Cash Drawer · OR tap the Printer chip inside POS / Receipt Preview',
        ms: 'Profil → Pengurusan POS (atau Menu Sisi → Pengurusan POS) → tab Peranti → Pencetak & Laci Tunai · ATAU ketik cip Pencetak di dalam POS / Pratonton Resit',
      },
      intro: {
        en: 'Thermal Receipt Printing & RJ11 Cash Drawer Kick are unlocked on Risev Plus (RM 49/mo) and Risev PRO (RM 97/mo). Printer settings save locally on each counter device (so your front counter 80mm USB printer and mobile 58mm Bluetooth printer each keep their own settings) and are accessible to both owners and counter cashiers.',
        ms: 'Cetakan Resit Terma & Buka Laci Tunai RJ11 dibuka pada Risev Plus (RM 49/bln) dan Risev PRO (RM 97/bln). Tetapan pencetak disimpan pada setiap peranti kaunter secara berasingan (supaya pencetak USB 80mm di kaunter depan dan pencetak Bluetooth 58mm mudah alih mengekalkan tetapan masing-masing) dan boleh diakses oleh pemilik serta juruwang.',
      },
      instructions: {
        en: [
          'Choose Paper Width: Select 58mm (compact portable printers, 32 chars/line) or 80mm (standard counter printers like Epson TM-T82 / Xprinter XP-80, 48 chars/line) in Receipt Printer Settings (Figure 08).',
          'Pick your Print Method: Keep Universal Print for iPad, iPhone, Android, Mac & Windows (works with any AirPrint, Android Print Service, or OS thermal driver), OR pick Direct USB (WebUSB) / Direct Bluetooth (BLE) on Chrome or Edge and tap Connect for instant silent ESC/POS printing.',
          'Optional Auto-Print & RJ11 Cash Drawer Kick: Toggle Auto-Print After Checkout to print receipts automatically after each sale, and toggle Kick Cash Drawer on Cash Sale to pop open your RJ11 drawer automatically on Cash and Split-Cash payments (requires Direct USB or Bluetooth ESC/POS).',
          'Add an optional Custom Receipt Footer (e.g. "Thank you! Goods sold are not refundable."), tap Test Print to check alignment on your paper roll, and tap Save Printer Settings.',
          'Print Receipts & Z-Reports anytime: Tap Print on the Receipt Preview screen after checkout, or tap Print Z-Report when closing a Cash Register shift (or under Customers → Reports → Cash Register).',
        ],
        ms: [
          'Pilih Lebar Kertas: Pilih 58mm (pencetak mudah alih, 32 aksara/baris) atau 80mm (pencetak kaunter standard seperti Epson TM-T82 / Xprinter XP-80, 48 aksara/baris) dalam Tetapan Pencetak Resit (Rajah 08).',
          'Pilih Kaedah Cetakan: Kekalkan Cetakan Universal untuk iPad, iPhone, Android, Mac & Windows (serasi dengan AirPrint, Android Print Service, atau pemacu terma OS), ATAU pilih USB Terus (WebUSB) / Bluetooth Terus (BLE) di Chrome atau Edge dan ketik Sambung untuk cetakan ESC/POS pantas tanpa dialog.',
          'Pilihan Cetak Automatik & Buka Laci Tunai RJ11: Hidupkan Cetak Automatik Selepas Bayaran untuk mencetak resit terus selepas jualan, dan hidupkan Buka Laci Tunai Untuk Jualan Tunai supaya laci RJ11 terbuka secara automatik bagi bayaran Tunai dan Pecah-Tunai (perlukan USB atau Bluetooth ESC/POS terus).',
          'Tambah Nota Kaki Resit pilihan (cth. "Terima kasih! Barangan dijual tidak boleh dipulangkan."), ketik Uji Cetak untuk menyemak penjajaran kertas, dan ketik Simpan Tetapan Pencetak.',
          'Cetak Resit & Laporan Z bila-bila masa: Ketik Cetak pada skrin Pratonton Resit selepas bayaran, atau ketik Cetak Laporan Z semasa menutup syif Daftar Tunai (atau di bawah Pelanggan → Laporan → Daftar Tunai).',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/pos-nfc-and-void-sales/en/09_printer_settings.png',
            ms: '/guides/pos-nfc-and-void-sales/ms/09_printer_settings.png',
          },
          figureNo: '08',
          caption: {
            en: 'Receipt Printer Settings modal: pick 58mm or 80mm paper, choose Universal Print vs Direct USB/Bluetooth ESC/POS, and run a Test Print.',
            ms: 'Tetapan Pencetak Resit: pilih kertas 58mm atau 80mm, pilih Cetakan Universal atau USB/Bluetooth ESC/POS Terus, dan jalankan Uji Cetak.',
          },
          alt: {
            en: 'Risev Receipt Printer Settings modal showing 58mm and 80mm paper options, Universal Print, Direct USB, Direct Bluetooth, and Test Print button',
            ms: 'Skrin Tetapan Pencetak Resit Risev memaparkan pilihan kertas 58mm dan 80mm, Cetakan Universal, USB Terus, Bluetooth Terus, dan butang Uji Cetak',
          },
        },
      ],
      optionCards: [
        {
          badge: { en: 'WORKS EVERYWHERE', ms: 'SERASI SEMUA PERANTI' },
          popular: true,
          title: { en: 'Universal 58mm / 80mm Print', ms: 'Cetakan Universal 58mm / 80mm' },
          lead: { en: 'iPad, iPhone, Android, Mac & Windows', ms: 'iPad, iPhone, Android, Mac & Windows' },
          body: {
            en: 'Uses clean 58mm or 80mm thermal page CSS through your device\'s built-in print dialog. Zero cables or Chrome flags needed.',
            ms: 'Menggunakan format kertas terma 58mm atau 80mm melalui dialog cetak sistem peranti anda. Tiada konfigurasi rumit diperlukan.',
          },
          example: { en: 'Best for: iPads, iPhones & AirPrint / OS thermal drivers', ms: 'Terbaik untuk: iPad, iPhone & pemacu pencetak sistem' },
        },
        {
          badge: { en: 'SILENT + DRAWER KICK', ms: 'PANTAS + LACI TUNAI' },
          title: { en: 'Direct USB / Bluetooth ESC/POS', ms: 'USB / Bluetooth ESC/POS Terus' },
          lead: { en: 'Chrome & Edge on Windows, Mac & Android', ms: 'Chrome & Edge di Windows, Mac & Android' },
          body: {
            en: 'Sends raw ESC/POS bytes straight to your thermal printer with auto paper-cut and automatic RJ11 cash drawer pulse on cash sales.',
            ms: 'Menghantar arahan ESC/POS terus ke pencetak terma dengan potongan kertas automatik dan isyarat buka laci tunai RJ11 bagi jualan tunai.',
          },
          example: { en: 'Best for: High-volume counter PCs & Android POS tablets', ms: 'Terbaik untuk: PC kaunter sibuk & tablet POS Android' },
        },
      ],
      callout: {
        kind: 'tip',
        title: {
          en: 'Unplugged printer never blocks checkout',
          ms: 'Pencetak terputus tidak akan menyekat jualan',
        },
        body: {
          en: 'If a USB or Bluetooth printer gets disconnected mid-shift, sales still complete normally and Risev automatically falls back to Universal Print so your queue never stops.',
          ms: 'Jika pencetak USB atau Bluetooth terputus di tengah syif, jualan tetap selesai seperti biasa dan Risev kembali ke Cetakan Universal secara automatik supaya barisan pelanggan tidak tergendala.',
        },
      },
    },
  ],
  cheatSheet: {
    title: {
      en: 'Staff Counter Quick-Reference (Print & Stick Behind Counter)',
      ms: 'Panduan Ringkas Juruwang Kaunter (Cetak & Tampal di Kaunter)',
    },
    subtitle: {
      en: 'Hand this 6-step card to any new cashier on their first day.',
      ms: 'Serahkan kad 6 langkah ini kepada mana-mana juruwang baharu pada hari pertama bertugas.',
    },
    steps: {
      en: [
        {
          badge: '1 · OPEN',
          title: 'Open Cash Register Shift (if enabled)',
          detail: 'Key in starting float RM before taking the first sale of the day.',
        },
        {
          badge: '2 · TAP / TICKET',
          title: 'Tap yellow stand OR park a Table Ticket',
          detail: 'Tap Save for dine-in/bays; open Tickets (N) → Resume & Edit when ready to pay.',
        },
        {
          badge: '3 · PAY & SPLIT',
          title: 'Check total RM, Stamps & Served by, then pay',
          detail: 'Use MYR cash pills for instant change, or Split Payment (tap Fill RM...) for Cash + QR/Card.',
        },
        {
          badge: '4 · VOUCHER',
          title: 'Tap center yellow QR button to scan rewards',
          detail: 'Verify the reward name and tap Confirm Redemption.',
        },
        {
          badge: '5 · MISTAKE',
          title: 'Wrong amount, refund, or tapped twice?',
          detail: 'Alert the store owner to Void sale or Refund (owner-only under Customer → Pencil icon). NEVER press Remove!',
        },
        {
          badge: '6 · CLOSE DAY',
          title: 'Record Petty Cash & tap Close Day at night',
          detail: 'Count drawer with MYR Counter, then Print or WhatsApp the Closing Day Z-Report.',
        },
      ],
      ms: [
        {
          badge: '1 · BUKA SYIF',
          title: 'Buka Syif Daftar Tunai (jika diaktifkan)',
          detail: 'Masukkan modal tunai permulaan sebelum merekod jualan pertama hari ini.',
        },
        {
          badge: '2 · TAP / TIKET',
          title: 'Pelawa tap stand kuning ATAU simpan Tiket Meja',
          detail: 'Ketik Simpan untuk meja/bay; buka Tiket (N) → Sambung & Edit bila sedia bayar.',
        },
        {
          badge: '3 · BAYAR',
          title: 'Semak jumlah RM, Setem & Dilayan oleh',
          detail: 'Guna pil tunai MYR untuk kira baki pantas, atau Pecah Bayaran (ketik Isi RM...) untuk Tunai + QR/Kad.',
        },
        {
          badge: '4 · BAUCAR',
          title: 'Tekan butang QR kuning di tengah untuk imbas',
          detail: 'Semak nama ganjaran dan tekan Sahkan Tebusan.',
        },
        {
          badge: '5 · SILAP',
          title: 'Tersilap jumlah, pulangan, atau tap dua kali?',
          detail: 'Maklumkan pemilik kedai untuk Batalkan jualan atau Pulangan Wang (pemilik sahaja di Pelanggan → Ikon pensel). JANGAN tekan Alih keluar!',
        },
        {
          badge: '6 · TUTUP HARI',
          title: 'Rekod Duit Runcit & ketik Tutup Hari waktu malam',
          detail: 'Kira laci guna Kira Wang MYR, kemudian Cetak atau WhatsApp Laporan Z Tutup Hari.',
        },
      ],
    },
  },
  checklistTitle: {
    en: 'Daily Counter & POS Checklist',
    ms: 'Senarai Semak Kaunter & POS Harian',
  },
  checklists: [
    {
      heading: { en: 'Opening Shift', ms: 'Buka Syif' },
      items: {
        en: [
          'Keep the counter phone/tablet logged in with NFC Claim Alerts on.',
          'Check the yellow stand is clean and right beside your QR payment stand.',
          'If Cash Register & Closing Day is ON: count the opening float and tap Open Register.',
          'If using a thermal printer: verify paper roll is loaded and run a quick Test Print if reconnected.',
        ],
        ms: [
          'Pastikan telefon/tablet kaunter log masuk dengan Amaran Tuntutan NFC aktif.',
          'Pastikan stand kuning bersih dan diletakkan di sebelah kod QR bayaran.',
          'Jika Daftar Tunai & Tutup Hari AKTIF: kira modal awal dan ketik Buka Daftar Tunai.',
          'Jika guna pencetak terma: pastikan kertas mencukupi dan jalankan Uji Cetak jika baru disambung.',
        ],
      },
    },
    {
      heading: { en: 'Closing Shift', ms: 'Tutup Hari' },
      items: {
        en: [
          'Settle or cancel any leftover Open Tickets before closing.',
          'Record any remaining Petty Cash pay-outs (with attached receipt photos) and owner cash refunds.',
          'Count physical cash using the MYR Counter, tap Close Day, and share/print the Z-Report.',
          'Review today\'s Transactions to verify every sale was credited to the right staff under Served by.',
        ],
        ms: [
          'Selesaikan atau batalkan sebarang Tiket Terbuka yang masih tinggal sebelum tutup.',
          'Rekod baki keluar tunai Duit Runcit (berserta gambar resit dilampirkan) dan pulangan tunai oleh pemilik.',
          'Kira tunai fizikal menggunakan Kira Wang MYR, ketik Tutup Hari, dan kongsi/cetak Laporan Z.',
          'Semak Transaksi hari ini untuk pastikan setiap jualan dikreditkan kepada staf yang betul di bawah Dilayan oleh.',
        ],
      },
    },
  ],
  faqs: [
    {
      question: {
        en: 'Two customers tapped at the same time — how do I know who is who?',
        ms: 'Dua pelanggan tap serentak — macam mana nak tahu mana satu?',
      },
      answer: {
        en: 'Every pending NFC claim shows the customer\'s name/phone number AND the exact tap time (HH:mm), so you can match them cleanly.',
        ms: 'Setiap tuntutan NFC yang masuk memaparkan nama/nombor telefon pelanggan DAN masa tap yang tepat (HH:mm), jadi anda mudah memadankannya.',
      },
    },
    {
      question: {
        en: 'Does voiding a sale erase the record completely?',
        ms: 'Adakah membatalkan jualan memadam rekodnya terus?',
      },
      answer: {
        en: 'No. Voided sales stay visible in Transactions marked "Voided" for clear accounting, while the RM total, stamps, points, and commission are cleanly reversed.',
        ms: 'Tidak. Jualan yang dibatalkan kekal kelihatan dalam senarai Transaksi bertanda "Dibatalkan" untuk rekod perakaunan, manakala jumlah RM, setem, mata, dan komisen dibalikkan dengan kemas.',
      },
    },
    {
      question: {
        en: 'If I have multiple branches, do Cash Register Shifts and Open Tickets mix across outlets?',
        ms: 'Jika saya ada banyak cawangan, adakah Daftar Tunai dan Tiket Terbuka bercampur antara cawangan?',
      },
      answer: {
        en: 'Never. Both Cash Register Shifts and Open Tickets are strictly isolated per branch/outlet. Staff assigned to Branch A only see and manage Branch A\'s cash drawer and open tables.',
        ms: 'Tidak sekali-kali. Kedua-dua Daftar Tunai dan Tiket Terbuka diasingkan sepenuhnya mengikut cawangan. Staf yang ditugaskan di Cawangan A hanya melihat dan mengurus laci tunai serta tiket terbuka Cawangan A.',
      },
    },
    {
      question: {
        en: 'Will turning on SST or Cash Register & Closing Day break my existing store setup?',
        ms: 'Adakah ciri SST atau Daftar Tunai & Tutup Hari akan mengganggu tetapan kedai sedia ada saya?',
      },
      answer: {
        en: 'No — both features are opt-in and OFF by default. Your store keeps its current fast checkout flow until the owner explicitly turns them on under Profile → POS Management → Settings tab.',
        ms: 'Tidak — kedua-dua ciri ini adalah pilihan dan MATI secara lalai. Kedai anda kekal dengan aliran bayaran pantas sedia ada sehingga pemilik mengaktifkannya di bawah Profil → Pengurusan POS → tab Tetapan.',
      },
    },
    {
      question: {
        en: 'Which thermal printers work with Direct USB / Bluetooth ESC/POS vs Universal Print?',
        ms: 'Pencetak terma manakah yang serasi dengan USB / Bluetooth ESC/POS Terus berbanding Cetakan Universal?',
      },
      answer: {
        en: 'Standard 58mm and 80mm ESC/POS thermal printers (Epson TM series, Xprinter, Rongta, Gprinter, Bixolon, Citizen, Munbyn, Goojprt) work via Direct USB/Bluetooth in Chrome or Edge on Desktop/Android — including automatic RJ11 cash drawer kick. On iPad/iPhone Safari, choose Universal Print (58mm or 80mm) to print cleanly via AirPrint or your printer\'s iOS print service.',
        ms: 'Pencetak terma ESC/POS 58mm dan 80mm standard (siri Epson TM, Xprinter, Rongta, Gprinter, Bixolon, Citizen, Munbyn, Goojprt) berfungsi melalui USB/Bluetooth Terus di Chrome atau Edge pada Desktop/Android — termasuk buka laci tunai RJ11 automatik. Di Safari iPad/iPhone, pilih Cetakan Universal (58mm atau 80mm) untuk cetakan kemas melalui AirPrint atau perkhidmatan cetak iOS.',
      },
    },
  ],
  glossary: [
    {
      term: { en: 'Quick Bill', ms: 'Bayaran Pantas' },
      definition: { en: 'Fast counter approval by typing only the final RM amount', ms: 'Kelulusan pantas di kaunter dengan menaip jumlah bil RM sahaja' },
    },
    {
      term: { en: 'Full POS', ms: 'Sistem POS' },
      definition: { en: 'Itemised checkout selecting products/services from Catalogue', ms: 'Kaunter bayaran terperinci memilih produk/servis daripada Katalog' },
    },
    {
      term: { en: 'Cash Register & Z-Report', ms: 'Daftar Tunai & Laporan Z' },
      definition: { en: 'Per-branch daily drawer tracking from opening float through petty cash to closing reconciliation', ms: 'Penjejakan laci tunai harian ikut cawangan dari modal permulaan, duit runcit hingga pelarasan tutup hari' },
    },
    {
      term: { en: 'Open Ticket', ms: 'Tiket Terbuka' },
      definition: { en: 'A saved unpaid table/bay tab synced across all counter devices in the same branch', ms: 'Pesanan meja/bay belum dibayar yang disegerakkan pada semua peranti kaunter di cawangan sama' },
    },
    {
      term: { en: 'Direct ESC/POS', ms: 'ESC/POS Terus' },
      definition: { en: 'Silent USB or Bluetooth thermal printing with auto paper-cut and RJ11 cash drawer kick', ms: 'Cetakan terma USB atau Bluetooth tanpa dialog dengan potongan kertas automatik dan isyarat buka laci tunai RJ11' },
    },
    {
      term: { en: 'Void Sale', ms: 'Batalkan Jualan' },
      definition: { en: 'Owner-only action to safely cancel 1 mistaken transaction without deleting the customer', ms: 'Tindakan pemilik sahaja untuk membatalkan 1 transaksi tersilap dengan selamat tanpa membuang pelanggan' },
    },
  ],
  pdfFileName: {
    en: 'Risev-Guide-04-Daily-Counter-POS-EN.pdf',
    ms: 'Risev-Panduan-04-Kaunter-Harian-POS-BM.pdf',
  },
};
