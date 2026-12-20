import type { Playbook } from './types';

export const staffCommissionBarbershop: Playbook = {
  slug: 'staff-commission-barbershop',
  topic: 'staff-payroll',
  edition: {
    en: 'Barbershop Edition',
    ms: 'Edisi Barbershop',
  },
  kicker: {
    en: 'MERCHANT GUIDE · BARBERSHOP EDITION · ILLUSTRATED',
    ms: 'PANDUAN PENIAGA · EDISI BARBERSHOP · PANDUAN BERGAMBAR',
  },
  badge: {
    en: 'RISEV PRO (RM97/MO) · FULL COMMISSION · NO FIXED SALARY',
    ms: 'RISEV PRO (RM97/BLN) · KOMISEN PENUH · TIADA GAJI TETAP',
  },
  title: {
    en: 'How to Add Barbers & Set Up Commission',
    ms: 'Cara Tambah Barber & Tetapkan Komisen',
  },
  summary: {
    en: 'Most barbershops pay barbers by percentage share or per-cut rate with no fixed monthly salary (RM 0 Basic Pay). Follow these five visual steps to add barbers, configure commission, credit every cut at the counter, and manage weekly or monthly payouts in Risev.',
    ms: 'Kebanyakan kedai gunting rambut membayar barber secara komisen peratusan atau kadar setiap potongan tanpa gaji tetap bulanan (Gaji Asas RM 0). Ikuti lima langkah bergambar ini untuk menambah barber, menetapkan komisen, merekod setiap potongan di kaunter, dan mengurus bayaran mingguan atau bulanan di Risev.',
  },
  readTime: {
    en: '5 min read',
    ms: '5 min bacaan',
  },
  icon: 'scissors',
  keywords: [
    'barber', 'barbershop', 'komisen', 'commission', 'gaji', 'tiada gaji tetap',
    'no basic pay', 'rm 0', 'tambah staf', 'add staff', 'served by', 'dilayan oleh',
    'payout', 'bayaran mingguan', 'slip gaji', 'salon', 'gunting rambut',
  ],
  overview: [
    {
      stepNo: '01',
      label: { en: 'Role (RM 0)', ms: 'Peranan (RM 0)' },
      detail: { en: 'Create a barber role with no fixed pay', ms: 'Cipta peranan barber tanpa gaji tetap' },
    },
    {
      stepNo: '02',
      label: { en: 'Add Barbers', ms: 'Tambah Barber' },
      detail: { en: 'Invite by phone & WhatsApp link', ms: 'Jemput guna telefon & pautan WhatsApp' },
    },
    {
      stepNo: '03',
      label: { en: 'Commission Rule', ms: 'Peraturan Komisen' },
      detail: { en: 'Everyone, By Staff, or By Item', ms: 'Semua, Ikut Staf, atau Ikut Item' },
    },
    {
      stepNo: '04',
      label: { en: 'POS "Served by"', ms: '"Dilayan oleh" POS' },
      detail: { en: 'Tag the barber on every checkout', ms: 'Pilih nama barber setiap jualan' },
    },
    {
      stepNo: '05',
      label: { en: 'Payout & Payslip', ms: 'Bayaran & Slip Gaji' },
      detail: { en: 'Record payouts & close the month', ms: 'Rekod bayaran & tutup bulan' },
    },
  ],
  steps: [
    {
      number: '01',
      title: {
        en: 'Create a Commission-Only Barber Role (RM 0 Basic Pay)',
        ms: 'Cipta Peranan Barber Tanpa Gaji Tetap (Gaji Asas RM 0)',
      },
      duration: { en: '~1 min', ms: '~1 minit' },
      path: {
        en: 'Profile → Staff → Team tab → Roles & Pay → + (top right)',
        ms: 'Profil → Staf → tab Pasukan → Peranan & Gaji → + (kanan atas)',
      },
      instructions: {
        en: [
          'Open Role Details and enter a clear role name such as Barber (or separate roles like Senior Barber and Junior Barber if needed).',
          'Open Basic Pay and leave Monthly basic (RM) at 0. Because barbers are paid 100% by commission, fixed monthly pay stays RM 0.',
          'Leave Allowances empty unless your shop pays separate meal, transport, or attendance allowances.',
          'Under Statutory & Benefits, leave EPF / SOCSO / EIS unchecked for commission-only barbers (enable only if your shop contributes).',
          'Confirm the summary card reads Fixed monthly pay: RM 0, then tap Save Role. Commission percentages or fixed RM rates are configured in Step 03.',
        ],
        ms: [
          'Buka Butiran Peranan dan masukkan nama peranan yang jelas, contohnya Barber (atau cipta peranan berasingan seperti Senior Barber dan Junior Barber jika perlu).',
          'Buka Gaji Asas dan biarkan Gaji asas bulanan (RM) pada 0. Oleh sebab barber dibayar melalui komisen penuh, gaji tetap bulanan kekal RM 0.',
          'Biarkan bahagian Elaun kosong melainkan kedai anda memberi elaun makan, pengangkutan, atau kehadiran secara berasingan.',
          'Di bawah Caruman & Faedah, biarkan KWSP (EPF) / PERKESO (SOCSO) / EIS tidak dipilih jika barber bekerja secara komisen penuh tanpa caruman (aktifkan hanya jika kedai anda mencarum).',
          'Pastikan kad ringkasan memaparkan Gaji bulanan tetap: RM 0, kemudian ketik Simpan Peranan. Kadar komisen (%) atau RM akan ditetapkan dalam Langkah 03.',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/staff-commission-barbershop/en/01_role_editor.png',
            ms: '/guides/staff-commission-barbershop/ms/01_role_editor.png',
          },
          figureNo: '01',
          caption: {
            en: 'Roles & Pay editor: keep Basic Pay at RM 0 / month and Statutory unchecked, then tap Save Role.',
            ms: 'Skrin Peranan & Gaji: biarkan Gaji Asas pada RM 0 / bulan dan Caruman tidak dipilih, kemudian ketik Simpan Peranan.',
          },
          alt: {
            en: 'Risev Roles and Pay screen showing RM0 monthly basic pay',
            ms: 'Skrin Peranan dan Gaji Risev menunjukkan gaji asas RM0 sebulan',
          },
        },
      ],
      table: {
        title: {
          en: 'Recommended Barbershop Role Settings',
          ms: 'Cadangan Tetapan Peranan Barbershop',
        },
        headers: {
          en: ['Field', 'Recommended Setting'],
          ms: ['Medan', 'Cadangan Tetapan'],
        },
        rows: {
          en: [
            { cells: ['Role name', 'Barber'] },
            { cells: ['Monthly basic pay', 'RM 0 / month'], highlightLast: true },
            { cells: ['Allowances', 'None (optional)'] },
            { cells: ['EPF / SOCSO / EIS', 'Unchecked (off)'] },
            { cells: ['Commission rate', 'Set in Pay → Commission Rules'] },
          ],
          ms: [
            { cells: ['Nama peranan', 'Barber'] },
            { cells: ['Gaji asas bulanan', 'RM 0 / bulan'], highlightLast: true },
            { cells: ['Elaun', 'Tiada (pilihan)'] },
            { cells: ['Caruman KWSP / PERKESO', 'Tiada dipilih (tutup)'] },
            { cells: ['Kadar komisen', 'Tetap di Gaji → Peraturan Komisen'] },
          ],
        },
      },
      callout: {
        kind: 'tip',
        title: { en: 'Why RM 0 Basic Pay?', ms: 'Mengapa Gaji Asas RM 0?' },
        body: {
          en: 'Leaving basic pay at RM 0 ensures payslips stay accurate for commission-only shops — every ringgit earned comes directly from the barber\'s cuts and sales.',
          ms: 'Membiarkan gaji asas pada RM 0 memastikan slip gaji sentiasa tepat untuk kedai komisen penuh — setiap ringgit yang dikira datang terus daripada potongan dan jualan barber tersebut.',
        },
      },
    },
    {
      number: '02',
      title: {
        en: 'Add Your Barbers & Send the Invite Link',
        ms: 'Tambah Barber & Hantar Pautan Jemputan',
      },
      duration: { en: '~1 min each', ms: '~1 minit seorang' },
      path: {
        en: 'Profile → Staff → Team tab → + Add Staff (yellow button bottom right)',
        ms: 'Profil → Staf → tab Pasukan → + Tambah Staf (butang kuning di kanan bawah)',
      },
      instructions: {
        en: [
          'On the Team tab (Figure 02), tap the yellow + Add Staff button at the bottom right to open the Invite Staff form.',
          'Enter the Staff name (e.g. Barber Ijat). This name appears on digital receipts, the POS counter, bookings, and commission statements.',
          'Enter the barber\'s Phone number (default MY +60).',
          'Pick the Branch where they work and select the Barber (RM 0) role created in Step 01. Confirm Pay & Benefits shows RM 0 / month.',
          'Tap Send Invite. Risev generates an invite link you can Copy or share straight to the barber\'s WhatsApp.',
        ],
        ms: [
          'Di tab Pasukan (Rajah 02), ketik butang kuning + Tambah Staf di bahagian kanan bawah untuk membuka borang Jemput Staf.',
          'Masukkan Nama staf (contohnya Barber Ijat). Nama ini akan dipaparkan pada resit digital, skrin POS, tempahan, dan laporan komisen.',
          'Masukkan Nombor telefon barber (kod negara lalai MY +60).',
          'Pilih Cawangan tempat barber bertugas dan pilih peranan Barber (RM 0) yang dicipta tadi. Semak kad Gaji & Faedah memaparkan RM 0 / bulan.',
          'Ketik Hantar Jemputan. Risev akan menjana pautan jemputan untuk anda Salin atau kongsi terus ke WhatsApp barber tersebut.',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/staff-commission-barbershop/en/02_staff_team.png',
            ms: '/guides/staff-commission-barbershop/ms/02_staff_team.png',
          },
          figureNo: '02',
          caption: {
            en: 'Manage Staff → Team: tap Roles & Pay (left) for Step 01, and + Add Staff (yellow) to invite each barber.',
            ms: 'Skrin Urus Staf → Pasukan: ketik Peranan & Gaji (kiri) untuk Langkah 01, dan + Tambah Staf (kuning) untuk menambah barber.',
          },
          alt: {
            en: 'Risev Manage Staff Team tab with Roles and Pay and Add Staff buttons',
            ms: 'Skrin Urus Staf tab Pasukan dengan butang Peranan dan Gaji serta Tambah Staf',
          },
        },
        {
          src: {
            en: '/guides/staff-commission-barbershop/en/03_invite_staff.png',
            ms: '/guides/staff-commission-barbershop/ms/03_invite_staff.png',
          },
          figureNo: '03',
          caption: {
            en: 'Invite Staff form: fill in name, phone, branch, and role. The pay card confirms RM 0 / month with commission managed under Staff.',
            ms: 'Borang Jemput Staf: isi nama, telefon, cawangan, dan peranan. Kad gaji mengesahkan RM 0 / bulan dengan komisen diurus di Staf.',
          },
          alt: {
            en: 'Risev Invite Staff modal showing RM0 per month pay preview',
            ms: 'Borang Jemput Staf Risev menunjukkan gaji RM0 sebulan',
          },
        },
      ],
      callout: {
        kind: 'tip',
        title: { en: 'Email Login & Online Booking Tip', ms: 'Tip Log Masuk E-mel & Tempahan Dalam Talian' },
        body: {
          en: 'If a barber wants email login later, open Team → tap the barber → Edit Staff → Email Address and enter their Gmail or Outlook (avoid iCloud) to send a password setup link. If you accept online bookings, also set their Booking Schedule and assign their services in Catalogue.',
          ms: 'Jika barber ingin log masuk menggunakan e-mel kemudian hari, buka Pasukan → ketik barber → Edit Staf → Alamat E-mel dan masukkan e-mel Gmail atau Outlook mereka (elakkan iCloud) untuk menghantar pautan tetapan kata laluan. Jika kedai anda menerima tempahan dalam talian, tetapkan Jadual tempahan barber tersebut dan pautkan servis mereka di Katalog.',
        },
      },
    },
    {
      number: '03',
      title: {
        en: 'Choose & Activate Your Shop Commission Rule',
        ms: 'Pilih & Tetapkan Peraturan Komisen Kedai',
      },
      duration: { en: '~2 min', ms: '~2 minit' },
      path: {
        en: 'Profile → Staff → Pay tab → Commission Rules',
        ms: 'Profil → Staf → tab Gaji → Peraturan Komisen',
      },
      intro: {
        en: 'Risev runs one active commission rule at a time so calculations stay transparent and never conflict. Pick the model that matches how your barbershop pays:',
        ms: 'Risev menjalankan satu peraturan komisen aktif pada satu masa supaya pengiraan sentiasa jelas dan tidak pernah bertindih. Pilih model yang sesuai dengan cara bayaran barbershop anda:',
      },
      optionCards: [
        {
          badge: { en: 'OPTION A · EVERYONE', ms: 'PILIHAN A · SEMUA' },
          popular: true,
          title: { en: 'Same rate for every barber', ms: 'Kadar sama untuk semua' },
          lead: { en: 'Every barber earns the exact same share.', ms: 'Semua barber menerima kadar bahagian yang sama.' },
          body: {
            en: 'Choose % of each sale (on final paid bill) or fixed RM per sale.',
            ms: 'Pilih % setiap jualan (dikira atas bil akhir dibayar) atau RM tetap setiap jualan.',
          },
          example: {
            en: 'Example: 50% (50/50 split), or RM 12 per haircut.',
            ms: 'Contoh: 50% (bahagi 50/50), atau RM 12 setiap potongan rambut.',
          },
        },
        {
          badge: { en: 'OPTION B · BY STAFF', ms: 'PILIHAN B · IKUT STAF' },
          title: { en: 'Different rate per barber', ms: 'Kadar berbeza ikut staf' },
          lead: { en: 'Senior and junior barbers get different shares.', ms: 'Senior & junior barber mendapat % berlainan.' },
          body: {
            en: 'Set a % or RM rate for each barber. Leave blank for RM 0. Owners are auto-exempt.',
            ms: 'Tetapkan % atau RM bagi setiap barber. Biarkan kosong untuk RM 0. Pemilik dikecualikan secara automatik.',
          },
          example: {
            en: 'Example: Senior 50% · Junior 40% · Trainee 30%',
            ms: 'Contoh: Senior 50% · Junior 40% · Pelatih 30%',
          },
        },
        {
          badge: { en: 'OPTION C · BY ITEM', ms: 'PILIHAN C · IKUT ITEM' },
          title: { en: 'Different rate per service', ms: 'Kadar berbeza ikut servis' },
          lead: { en: 'Haircuts, beard trims & pomade pay different rates.', ms: 'Gunting, warna & pomade mempunyai kadar berbeza.' },
          body: {
            en: 'Set RM per unit or % per catalogue item, plus an Other items rate for custom bills.',
            ms: 'Tetapkan RM seunit atau % bagi setiap item, serta kadar Item lain untuk bil tersuai.',
          },
          example: {
            en: 'Example: Fade RM 12 · Beard RM 8 · Pomade 10%',
            ms: 'Contoh: Fade RM 12 · Janggut RM 8 · Pomade 10%',
          },
        },
      ],
      instructions: {
        en: [
          'Pick Everyone, By Staff, or By Item at the top of Commission Rules (Figure 04).',
          'Enter your rate (e.g. 50%) and type a sample bill (e.g. RM 30) into Try an example sale to verify the exact payout.',
          'Check this month\'s live preview, then tap Save & Enable Commission (or Save Changes).',
        ],
        ms: [
          'Pilih tab Semua, Ikut Staf, atau Ikut Item di bahagian atas Peraturan Komisen (Rajah 04).',
          'Masukkan kadar (cth. 50%) dan taip contoh bil (cth. RM 30) di Cuba contoh jualan untuk semak jumlah tepat.',
          'Semak pratonton bulan ini, kemudian ketik Simpan & Aktifkan Komisen (atau Simpan Perubahan).',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/staff-commission-barbershop/en/04_commission_rate.png',
            ms: '/guides/staff-commission-barbershop/ms/04_commission_rate.png',
          },
          figureNo: '04',
          caption: {
            en: 'Commission Rules: select Everyone, By Staff, or By Item, enter 50%, and test an RM 30 haircut live (RM 15.00 earned).',
            ms: 'Peraturan komisen: pilih Semua, Ikut Staf, atau Ikut Item, masukkan 50%, dan uji bil RM 30 secara langsung (RM 15.00 diperoleh).',
          },
          alt: {
            en: 'Risev Commission Rules screen testing 50 percent on RM 30 sale',
            ms: 'Skrin Peraturan Komisen Risev menguji 50 peratus pada jualan RM 30',
          },
        },
      ],
      table: {
        title: {
          en: 'Real-World Comparison — Barber Commission Per Bill',
          ms: 'Perbandingan Sebenar — Komisen Barber Setiap Bil',
        },
        subtitle: {
          en: 'Sample menu: Fade / Haircut RM 30, Beard Trim RM 15, and Hair Pomade RM 35.',
          ms: 'Contoh harga: Fade / Gunting RM 30, Trim Janggut RM 15, dan Pomade RM 35.',
        },
        headers: {
          en: ['Service / Product', 'Bill', 'All 50%', 'Jr 40%', 'By Item'],
          ms: ['Servis / Produk', 'Bil', 'Semua 50%', 'Jr 40%', 'Ikut Item'],
        },
        rows: {
          en: [
            { cells: ['Fade / Haircut', 'RM 30', 'RM 15.00', 'RM 12.00', 'RM 12.00'] },
            { cells: ['Beard Trim', 'RM 15', 'RM 7.50', 'RM 6.00', 'RM 8.00'] },
            { cells: ['Hair Pomade / Wax', 'RM 35', 'RM 17.50', 'RM 14.00', 'RM 3.50'] },
            { cells: ['All 3 Together', 'RM 80', 'RM 40.00', 'RM 32.00', 'RM 23.50'], boldRow: true },
          ],
          ms: [
            { cells: ['Fade / Gunting Rambut', 'RM 30', 'RM 15.00', 'RM 12.00', 'RM 12.00'] },
            { cells: ['Trim Janggut', 'RM 15', 'RM 7.50', 'RM 6.00', 'RM 8.00'] },
            { cells: ['Pomade / Wax Rambut', 'RM 35', 'RM 17.50', 'RM 14.00', 'RM 3.50'] },
            { cells: ['Semua 3 Sekali', 'RM 80', 'RM 40.00', 'RM 32.00', 'RM 23.50'], boldRow: true },
          ],
        },
      },
      callout: {
        kind: 'tip',
        title: { en: 'Optional — Sales Targets (Tiers)', ms: 'Pilihan Tambahan — Sasaran Jualan (Tier)' },
        body: {
          en: 'Want to bump a barber from 40% to 50% once they hit RM 5,000 in monthly sales? Add tiers under Team → Roles & Pay → choose role → Sales targets. Tiers apply retroactively to that month\'s eligible sales.',
          ms: 'Mahu naikkan komisen dari 40% ke 50% bila barber capai jualan RM 5,000 sebulan? Tambah tier di Pasukan → Peranan & Gaji → pilih peranan → Sasaran jualan. Tier bersifat retroaktif untuk keseluruhan jualan bulan tersebut.',
        },
      },
    },
    {
      number: '04',
      title: {
        en: 'Daily Counter Habit: Always Select "Served by"',
        ms: 'Amalan Harian di Kaunter: Sentiasa Pilih "Dilayan oleh"',
      },
      duration: { en: 'Every checkout', ms: 'Setiap bayaran' },
      instructions: {
        en: [
          'When a customer taps the NFC stand (Quick Bill) or checks out in POS, tap the Served by row before completing payment.',
          'Pick the barber who cut the customer\'s hair (Figure 05). If left on Store Owner, commission stays RM 0 automatically.',
          'Complete payment (Cash, QR, or Card). Customer stamps, points, and barber commission update immediately.',
        ],
        ms: [
          'Apabila pelanggan tap stand NFC (Bayaran Pantas) atau membayar di Sistem POS, ketik baris Dilayan oleh sebelum selesai pembayaran.',
          'Pilih nama barber yang menggunting rambut pelanggan (Rajah 05). Jika dibiarkan pada Pemilik Kedai, komisen adalah RM 0 secara automatik.',
          'Lengkapkan bayaran (Tunai, QR, atau Kad). Setem pelanggan, mata, dan komisen barber dikemas kini serta-merta.',
        ],
      },
      notes: {
        en: [
          {
            lead: 'Two barbers served one customer?',
            text: 'You can split transaction credit by percentage so each barber earns commission on their own share.',
          },
          {
            lead: 'Recorded by mistake or customer tapped twice?',
            text: 'Open Customers → Transactions → tap the customer → edit icon → Void sale. Voided sales are excluded from commission.',
          },
        ],
        ms: [
          {
            lead: 'Dua barber melayan seorang pelanggan?',
            text: 'Anda boleh membahagikan peratusan kredit transaksi supaya setiap barber menerima komisen mengikut bahagian masing-masing.',
          },
          {
            lead: 'Tersilap rekod atau pelanggan tap dua kali?',
            text: 'Buka Pelanggan → Transaksi → ketik pelanggan → ikon edit → Batalkan jualan. Jualan dibatalkan tidak dikira dalam komisen.',
          },
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/staff-commission-barbershop/en/05_pos_served_by.png',
            ms: '/guides/staff-commission-barbershop/ms/05_pos_served_by.png',
          },
          figureNo: '05',
          caption: {
            en: 'Always select the barber under Served by. Owner sales automatically show Commission RM 0.',
            ms: 'Sentiasa pilih barber di bawah Dilayan oleh. Jualan pemilik sentiasa memaparkan Komisen RM 0 secara automatik.',
          },
          alt: {
            en: 'Risev POS Served by selector listing barbers',
            ms: 'Pemilih Dilayan oleh POS Risev menyenaraikan barber',
          },
        },
      ],
    },
    {
      number: '05',
      title: {
        en: 'Weekly Payouts, Closing the Month & PDF Payslips',
        ms: 'Bayaran Mingguan, Tutup Bulan & Slip Gaji PDF',
      },
      duration: { en: 'Weekly / Monthly', ms: 'Mingguan / Bulanan' },
      path: {
        en: 'Profile → Staff → Pay tab → tap any barber',
        ms: 'Profil → Staf → tab Gaji → ketik nama mana-mana barber',
      },
      instructions: {
        en: [
          'Open the Pay tab and tap a barber (Figure 06) to see live Estimated net pay plus Earned, Paid, and Unpaid commission.',
          'Paying weekly (e.g. every Sunday)? Tap Record payout → choose Commission advance, enter the RM amount and method (Cash / DuitNow). Risev subtracts every advance from month-end balance automatically.',
          'Bonus or deduction? Tap + Add adjustment to log weekend bonuses or cash advances.',
          'Month end: tap Close Month (under ••• in the Pay tab) to freeze totals, then tap View Payslip → Share to WhatsApp. Barbers can also download their own payslips under Profile → My Payslips.',
        ],
        ms: [
          'Buka tab Gaji dan ketik nama barber (Rajah 06) untuk melihat Anggaran gaji bersih, komisen Diperoleh, Dibayar, dan Belum dibayar secara langsung.',
          'Bayar mingguan (contoh setiap Ahad)? Ketik Rekod bayar → pilih Pendahuluan komisen, masukkan jumlah RM dan kaedah (Tunai / DuitNow). Risev menolak setiap pendahuluan daripada baki akhir bulan secara automatik.',
          'Bonus atau potongan? Ketik + Tambah pelarasan untuk merekod bonus hujung minggu atau pendahuluan tunai.',
          'Akhir bulan: Ketik Tutup Bulan (di menu ••• tab Gaji) untuk mengunci jumlah, kemudian ketik Lihat Slip Gaji → Kongsi ke WhatsApp. Barber juga boleh muat turun slip gaji sendiri di Profil → Slip Gaji Saya.',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/staff-commission-barbershop/en/06_barber_payout.png',
            ms: '/guides/staff-commission-barbershop/ms/06_barber_payout.png',
          },
          figureNo: '06',
          caption: {
            en: 'Barber payroll screen: record weekly payouts with Record payout, add bonuses under + Add adjustment, and export under View Payslip.',
            ms: 'Skrin gaji barber: rekod bayaran mingguan dengan Rekod bayar, tambah bonus di + Tambah pelarasan, dan eksport di Lihat Slip Gaji.',
          },
          alt: {
            en: 'Risev Barber Payroll screen with View Payslip and Record payout buttons',
            ms: 'Skrin Gaji Barber Risev dengan butang Lihat Slip Gaji dan Rekod bayar',
          },
        },
      ],
      settlement: {
        title: { en: 'Sample Settlement — Barber Ijat', ms: 'Contoh Penyelesaian — Barber Ijat' },
        subtitle: { en: 'No Fixed Salary (RM 0) · 50% Commission', ms: 'Tiada Gaji Tetap (RM 0) · Komisen 50%' },
        monthBadge: 'NOV 2026',
        rows: {
          en: [
            { label: 'Monthly basic pay & EPF / SOCSO', amount: 'RM 0.00' },
            { label: 'Eligible sales (120 cuts) → 50% commission', amount: 'RM 1,800.00' },
            { label: 'Less: Weekly payouts via Record payout', amount: '− RM 800.00', negative: true },
          ],
          ms: [
            { label: 'Gaji asas bulanan & KWSP / PERKESO', amount: 'RM 0.00' },
            { label: 'Jualan layak (120 potongan) → 50% komisen', amount: 'RM 1,800.00' },
            { label: 'Tolak: Bayaran mingguan via Rekod bayar', amount: '− RM 800.00', negative: true },
          ],
        },
        totalLabel: { en: 'Remaining balance to pay', ms: 'Baki perlu dibayar' },
        totalAmount: 'RM 1,000.00',
      },
    },
  ],
  checklistTitle: {
    en: '10-Minute Barbershop Launch Checklist',
    ms: 'Senarai Semak Pantas 10 Minit Barbershop',
  },
  checklists: [
    {
      heading: { en: 'Before Opening', ms: 'Sebelum Mula Operasi' },
      items: {
        en: [
          'Create a Barber role with RM 0 basic pay (and EPF/SOCSO unchecked if not applicable).',
          'Invite every barber in the Team tab and send their WhatsApp invite link.',
          'Pick one active rule in Commission Rules (Everyone, By Staff, or By Item).',
          'Test an RM 30 haircut in Try an example sale and tap Save & Enable.',
        ],
        ms: [
          'Cipta peranan Barber dengan gaji asas RM 0 (dan tutup KWSP/PERKESO jika tidak berkaitan).',
          'Jemput semua barber di tab Pasukan dan kongsi pautan jemputan di WhatsApp.',
          'Pilih satu peraturan di Peraturan Komisen (Semua, Ikut Staf, atau Ikut Item).',
          'Uji contoh guntingan RM 30 di Cuba contoh jualan dan ketik Simpan & Aktifkan.',
        ],
      },
    },
    {
      heading: { en: 'Week 1 Check-In', ms: 'Semakan Minggu Pertama' },
      items: {
        en: [
          'Remind cashiers and barbers to always select Served by during checkout.',
          'Check the Pay tab at the end of Day 1 to confirm commissions are flowing in.',
          '(If using bookings) Set weekly working hours and link services in Catalogue.',
          'Log your first weekly payout via Record payout and verify the balance drops.',
        ],
        ms: [
          'Ingatkan juruwang dan barber supaya sentiasa memilih Dilayan oleh semasa bayaran.',
          'Semak tab Gaji pada penghujung Hari 1 untuk pastikan komisen masuk dengan betul.',
          '(Jika guna tempahan) Tetapkan waktu bekerja mingguan dan pautkan servis barber di Katalog.',
          'Rekod bayaran mingguan pertama melalui Rekod bayar dan semak rekod pembayaran.',
        ],
      },
    },
  ],
  faqs: [
    {
      question: {
        en: 'Which Risev plan includes Staff Commission Rules, Payout Logs & Slip Gaji?',
        ms: 'Pelan Risev manakah yang merangkumi Peraturan Komisen Staf, Rekod Bayaran & Slip Gaji?',
      },
      answer: {
        en: 'HR Payroll, Commission Rules (Everyone / By Staff / By Item), Payout Logs, and monthly PDF Slip Gaji unlock on Risev PRO (RM 97/mo or RM 931/yr) together with unlimited barber accounts and multi-branch management.',
        ms: 'Gaji HR, Peraturan Komisen (Semua / Ikut Staf / Ikut Item), Rekod Bayaran, dan PDF Slip Gaji bulanan dibuka pada Risev PRO (RM 97/bln atau RM 931/thn) berserta akaun barber tanpa had dan pengurusan pelbagai cawangan.',
      },
    },
    {
      question: {
        en: 'My barber cut 10 customers today — why is their commission still RM 0?',
        ms: 'Barber saya dah gunting 10 pelanggan hari ini — kenapa komisen masih RM 0?',
      },
      answer: {
        en: 'Check three things: (a) Served by at checkout was left on Store Owner, (b) commission is not enabled yet in Commission Rules, or (c) in By Staff / By Item mode, no rate has been entered for that barber or service.',
        ms: 'Semak tiga perkara: (a) Dilayan oleh di kaunter masih tertinggal pada Pemilik Kedai, (b) komisen masih belum diaktifkan di Peraturan Komisen, atau (c) dalam mod Ikut Staf / Ikut Item, kadar bagi barber atau servis itu belum diisi.',
      },
    },
    {
      question: {
        en: 'Our shop pays barbers every Sunday instead of monthly. Can Risev track that?',
        ms: 'Kedai kami bayar barber setiap hari Ahad, bukan sebulan sekali. Boleh ke?',
      },
      answer: {
        en: 'Yes. Every Sunday, open Pay → tap the barber → Record payout, choose Commission advance, and record the Cash or DuitNow amount paid. Risev tracks every advance and shows RM 0 remaining once settled.',
        ms: 'Boleh. Setiap Ahad, buka Gaji → ketik barber → Rekod bayar, pilih Pendahuluan komisen, dan catat jumlah yang dibayar secara Tunai atau DuitNow. Risev simpan semua rekod bayaran dan memaparkan RM 0 baki apabila habis dibayar.',
      },
    },
    {
      question: {
        en: 'What if I (the store owner) also cut hair?',
        ms: 'Bagaimana kalau saya (pemilik kedai) juga turut menggunting rambut?',
      },
      answer: {
        en: 'Select yourself under Served by so your sales and cut counts appear in performance reports. Owner commission automatically stays RM 0.00 so it never mixes with staff payroll.',
        ms: 'Pilih nama anda sendiri di bawah Dilayan oleh supaya jualan dan bilangan potongan anda direkodkan dalam laporan prestasi. Komisen pemilik kekal RM 0.00 secara automatik agar tidak bercampur dengan gaji staf.',
      },
    },
    {
      question: {
        en: 'Can barbers see each other\'s commission or edit rates?',
        ms: 'Bolehkah barber melihat komisen barber lain atau mengubah kadar komisen?',
      },
      answer: {
        en: 'No. Commission rules, payout logs, staff setup, and billing are Owner-only. Each barber can only view their own closed payslips under My Payslips.',
        ms: 'Tidak. Peraturan komisen, rekod pembayaran, pengurusan staf, dan bil langganan adalah khusus untuk Pemilik Kedai sahaja. Setiap barber hanya boleh melihat slip gaji mereka sendiri yang telah ditutup di Slip Gaji Saya.',
      },
    },
    {
      question: {
        en: 'What happens if I raise a barber\'s rate from 40% to 50% mid-month?',
        ms: 'Apa jadi jika saya naikkan kadar barber daripada 40% kepada 50% di pertengahan bulan?',
      },
      answer: {
        en: 'Rule edits only recalculate the current Open month. Previous Closed months remain locked at their original figures. Close last month first before changing rates.',
        ms: 'Perubahan peraturan hanya mengira semula bulan semasa yang masih Terbuka. Bulan-bulan lepas yang sudah Ditutup kekal terkunci pada jumlah asal. Tutup bulan sebelumnya dahulu sebelum menukar kadar baharu.',
      },
    },
    {
      question: {
        en: 'A customer accidentally tapped the NFC stand twice — how do I remove the duplicate sale?',
        ms: 'Pelanggan ter-tap stand NFC dua kali — macam mana nak buang jualan berganda itu?',
      },
      answer: {
        en: 'Do NOT tap Remove from this store (that wipes the customer\'s loyalty card and all their records). Instead, open Customers → Transactions → tap the customer → edit icon → Void sale to cancel just that single transaction and reverse its stamps, points, and commission.',
        ms: 'Jangan ketik Alih keluar dari kedai ini (itu akan membuang kad kesetiaan dan semua rekod pelanggan tersebut). Sebaliknya, buka Pelanggan → Transaksi → ketik pelanggan → ikon edit → Batalkan jualan untuk membatalkan satu jualan itu serta membalikkan setem, mata, dan komisennya.',
      },
    },
  ],
  glossary: [
    {
      term: { en: 'Basic Pay', ms: 'Gaji Asas (Basic Pay)' },
      definition: { en: 'Fixed monthly salary — leave at RM 0 for commission-only staff', ms: 'Gaji tetap bulanan — biarkan RM 0 untuk komisen penuh' },
    },
    {
      term: { en: 'Served by', ms: 'Dilayan oleh (Served by)' },
      definition: { en: 'The barber who cut the customer\'s hair at checkout', ms: 'Nama barber yang memotong rambut di kaunter POS' },
    },
    {
      term: { en: 'Commission Advance', ms: 'Pendahuluan Komisen' },
      definition: { en: 'Weekly payout or cash advance recorded before month-end close', ms: 'Bayaran mingguan atau pendahuluan sebelum tutup bulan' },
    },
    {
      term: { en: 'Close Month', ms: 'Tutup Bulan (Close Month)' },
      definition: { en: 'Freeze month-end totals & issue official PDF payslips', ms: 'Kunci jumlah akhir bulan & jana slip gaji rasmi (PDF)' },
    },
  ],
  pdfFileName: {
    en: 'Risev-Barbershop-Staff-Commission-Guide-EN.pdf',
    ms: 'Risev-Panduan-Staf-Komisen-Barbershop-BM.pdf',
  },
};
