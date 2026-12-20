import type { Playbook } from './types';

export const staffPayrollAndCommission: Playbook = {
  order: 5,
  slug: 'staff-payroll-and-commission',
  topic: 'staff-payroll',
  kicker: {
    en: 'MERCHANT HANDBOOK · GUIDE 05',
    ms: 'BUKU PANDUAN PENIAGA · PANDUAN 05',
  },
  badge: {
    en: 'STAFF (FREE 1 · PLUS 5 · PRO UNLIMITED) · PAYROLL & SLIP GAJI (PRO)',
    ms: 'STAF (PERCUMA 1 · PLUS 5 · PRO TANPA HAD) · GAJI & SLIP GAJI (PRO)',
  },
  title: {
    en: 'Add Staff, Set Shifts, Track Attendance, Commission & Slip Gaji',
    ms: 'Tambah Staf, Tetapkan Syif, Kehadiran, Komisen & Slip Gaji',
  },
  summary: {
    en: 'Give each worker their own cashier login, set weekly shift schedules and off days, track clock-ins automatically, calculate fixed salary and sales commission, and review monthly Slip Gaji totals before payday.',
    ms: 'Beri setiap pekerja akses juruwang sendiri, tetapkan jadual syif mingguan dan hari cuti, rekod waktu masuk kerja secara automatik, kira gaji asas serta komisen jualan, dan semak Slip Gaji bulanan sebelum hari gaji.',
  },
  readTime: {
    en: '8 min read',
    ms: '8 minit bacaan',
  },
  icon: 'users',
  keywords: [
    'staff',
    'staf',
    'employee',
    'pekerja',
    'pin',
    'role',
    'peranan',
    'attendance',
    'kehadiran',
    'clock in',
    'shift',
    'syif',
    'work schedule',
    'jadual kerja',
    'weekly pattern',
    'jadual mingguan',
    'roster',
    'day off',
    'hari cuti',
    'overnight shift',
    'syif malam',
    'commission',
    'komisen',
    'salary',
    'gaji',
    'basic salary',
    'gaji asas',
    'slip gaji',
    'payslip',
    'payroll',
    'ot',
    'overtime',
    'epf',
    'kwsp',
    'socso',
    'perkeso',
    'barber',
  ],
  overview: [
    {
      stepNo: '01',
      label: { en: 'Add Staff & Role', ms: 'Tambah Staf & Peranan' },
      detail: { en: 'Control what each worker can see', ms: 'Kawal skrin yang staf boleh lihat' },
    },
    {
      stepNo: '02',
      label: { en: 'Set Staff Shifts', ms: 'Tetapkan Syif Staf' },
      detail: { en: 'Weekly pattern, off days & overnight', ms: 'Jadual mingguan, hari cuti & syif malam' },
    },
    {
      stepNo: '03',
      label: { en: 'Track Attendance', ms: 'Rekod Kehadiran' },
      detail: { en: 'Clock-in, grace period & shift lock', ms: 'Masuk kerja, tempoh lewat & kunci syif' },
    },
    {
      stepNo: '04',
      label: { en: 'Salary & Commission', ms: 'Gaji & Komisen' },
      detail: { en: 'Fixed salary, mixed, or 100% split', ms: 'Gaji tetap, campuran, atau komisen penuh' },
    },
    {
      stepNo: '05',
      label: { en: 'Monthly Slip Gaji', ms: 'Slip Gaji Bulanan' },
      detail: { en: 'Review net pay & share PDF', ms: 'Semak gaji bersih & kongsi PDF' },
    },
  ],
  steps: [
    {
      number: '01',
      title: {
        en: 'Create a Staff Role & Add Your Team Member',
        ms: 'Cipta Peranan Staf & Tambah Ahli Pasukan',
      },
      duration: { en: '2 minutes', ms: '2 minit' },
      path: {
        en: 'Profile → Manage Staff → Team (Roles & Pay / + Add Staff)',
        ms: 'Profil → Urus Staf → Pasukan (Peranan & Gaji / + Tambah Staf)',
      },
      intro: {
        en: 'Never share your owner login with staff. Instead, set up a Role & Pay profile (like Cashier, Senior Staff, or Barber) and invite each worker under their own phone number — you can adjust screen permissions anytime in the Access tab.',
        ms: 'Jangan kongsi akaun pemilik dengan staf. Sebaliknya, cipta profil Peranan & Gaji (seperti Juruwang, Staf Senior, atau Barber) dan jemput setiap pekerja menggunakan nombor telefon mereka sendiri — kebenaran skrin boleh diubah bila-bila masa di tab Akses.',
      },
      instructions: {
        en: [
          'Open Profile and tap Manage Staff.',
          'Under Team → Roles & Pay, create or edit a role — set its Basic Pay (or RM 0 for commission-only), optional Allowances, and statutory Contributions, then tap Save Role.',
          'Tap + Add Staff (Invite Staff), enter the worker’s name, phone number, branch, and role, then send the invite.',
          'Optional: Switch to the Access tab anytime to control which screens each worker can open (for example: POS & loyalty counter only, hiding shop settings).',
        ],
        ms: [
          'Buka Profil dan tekan Urus Staf.',
          'Di bahagian Pasukan → Peranan & Gaji, cipta atau sunting peranan — tetapkan Gaji Asas (atau RM 0 untuk komisen penuh), Elaun pilihan, dan Caruman berkanun, kemudian tekan Simpan Peranan.',
          'Tekan + Tambah Staf (Jemput Staf), masukkan nama pekerja, nombor telefon, cawangan, dan peranan, kemudian hantar jemputan.',
          'Pilihan: Buka tab Akses bila-bila masa untuk mengawal skrin yang boleh dibuka oleh setiap pekerja (contohnya: kaunter POS & kesetiaan sahaja, tanpa tetapan kedai).',
        ],
      },
      callout: {
        kind: 'tip',
        title: { en: 'Why separate staff accounts matter', ms: 'Kenapa akaun staf berasingan penting' },
        body: {
          en: 'Every sale, stamp, and booking records who served the customer. That makes commission calculation automatic and keeps your daily cash count honest.',
          ms: 'Setiap jualan, setem, dan tempahan akan merekod siapa yang melayan pelanggan. Ini membolehkan pengiraan komisen berlaku secara automatik dan rekod tunai sentiasa telus.',
        },
      },
      figures: [
        {
          src: {
            en: '/guides/staff-commission-barbershop/en/01_role_editor.png',
            ms: '/guides/staff-commission-barbershop/ms/01_role_editor.png',
          },
          figureNo: '01',
          caption: {
            en: 'Role & Pay editor: set Basic Pay, Allowances, and statutory Contributions for each role.',
            ms: 'Editor Peranan & Gaji: tetapkan Gaji Asas, Elaun, dan Caruman berkanun bagi setiap peranan.',
          },
          alt: {
            en: 'Risev Role and Pay Editor Screen',
            ms: 'Skrin Editor Peranan dan Gaji Risev',
          },
        },
        {
          src: {
            en: '/guides/staff-commission-barbershop/en/03_invite_staff.png',
            ms: '/guides/staff-commission-barbershop/ms/03_invite_staff.png',
          },
          figureNo: '02',
          caption: {
            en: 'Invite Staff sheet: enter the worker’s name, phone number, branch, and role to grant store access.',
            ms: 'Borang Jemput Staf: masukkan nama pekerja, nombor telefon, cawangan, dan peranan untuk memberi akses kedai.',
          },
          alt: {
            en: 'Risev Invite Staff Form',
            ms: 'Borang Jemput Staf Risev',
          },
        },
      ],
    },
    {
      number: '02',
      title: {
        en: 'Set Weekly Staff Shifts & One-Day Overrides',
        ms: 'Tetapkan Jadual Syif Mingguan & Perubahan Harian',
      },
      duration: { en: '2 minutes', ms: '2 minit' },
      path: {
        en: 'Profile → Manage Staff → Team → Tap a Staff Member → Work Schedule',
        ms: 'Profil → Urus Staf → Pasukan → Ketik Nama Staf → Jadual Kerja',
      },
      intro: {
        en: 'Set each worker’s recurring weekly shift once, then adjust individual dates whenever someone swaps shifts, covers a teammate, or takes a special day off.',
        ms: 'Tetapkan jadual syif mingguan setiap pekerja sekali sahaja, kemudian ubah tarikh tertentu bila-bila masa staf bertukar syif, menggantikan rakan, atau mengambil hari cuti khas.',
      },
      instructions: {
        en: [
          'Open Manage Staff → Team, tap a staff member to open their Staff Profile, then tap Work Schedule to expand the 7-day strip.',
          'Tap Set a weekly pattern to create their repeating schedule. Choose which weekdays apply (use Mon–Sat or Every day for one-tap selection), set Start and End hours using the − / + steppers or exact HH:MM input, and tap Save shift.',
          'For regular rest days (such as Sunday), select that weekday and switch on Day off — scheduled off days are never counted as absent. For overnight shifts that run past midnight (e.g. 22:00 to 02:00), tick Ends next day.',
          'To change just one date (e.g. covering a colleague), use ‹ / › to pick the week, tap that date on the strip, edit the hours or add an optional note, and tap Save shift. Tap Use the weekly pattern instead anytime to revert a date back to the usual rule.',
        ],
        ms: [
          'Buka Urus Staf → Pasukan, ketik nama pekerja untuk membuka Profil Staf, kemudian tekan Jadual Kerja untuk memaparkan jadual 7 hari.',
          'Tekan Tetapkan jadual mingguan untuk cipta jadual berulang. Pilih hari bekerja (guna pintasan Isnin–Sabtu atau Setiap hari), tetapkan waktu Mula dan Tamat dengan butang − / + atau taip format HH:MM, kemudian tekan Simpan syif.',
          'Untuk hari rehat tetap (contohnya Ahad), pilih hari tersebut dan aktifkan Hari cuti — hari cuti dijadualkan tidak akan dikira tidak hadir. Untuk syif malam melepasi tengah malam (cth. 22:00 hingga 02:00), tandakan Tamat esok hari.',
          'Untuk ubah satu tarikh khas sahaja (cth. ganti rakan sekerja), guna anak panah ‹ / › untuk pilih minggu, ketik tarikh berkenaan, ubah waktu atau tambah nota pilihan, dan tekan Simpan syif. Tekan Guna jadual mingguan bila-bila masa untuk kembali ke jadual biasa.',
        ],
      },
      callout: {
        kind: 'tip',
        title: {
          en: 'Why setting staff shifts saves time everywhere',
          ms: 'Kenapa tetapan syif menjimatkan masa di seluruh sistem',
        },
        body: {
          en: 'Your shift schedule automatically powers late-arrival checks, hides off-day staff from customer online booking slots, enforces POS Shift Lock, and groups counter transactions into Sales by shift reports (including overnight shifts).',
          ms: 'Jadual syif anda menggerakkan semakan lewat hadir secara automatik, menyembunyikan staf yang bercuti daripada slot tempahan pelanggan, menguatkuasakan Kunci Syif POS, dan menyusun transaksi kaunter ke dalam laporan Jualan ikut syif (termasuk syif malam).',
        },
      },
      figures: [
        {
          src: {
            en: '/guides/attendance-shift-lock-payslip/en/05_work_schedule.png',
            ms: '/guides/attendance-shift-lock-payslip/ms/05_work_schedule.png',
          },
          figureNo: '03',
          caption: {
            en: 'Staff Profile → Work Schedule: tap any day for a one-off override, or tap Set a weekly pattern for repeating shifts.',
            ms: 'Profil Staf → Jadual Kerja: ketik mana-mana hari untuk perubahan khas, atau tekan Tetapkan jadual mingguan untuk syif berulang.',
          },
          alt: {
            en: 'Risev Staff Profile Work Schedule Strip',
            ms: 'Paparan Jadual Kerja Profil Staf Risev',
          },
        },
        {
          src: {
            en: '/guides/attendance-shift-lock-payslip/en/06_weekly_pattern_sheet.png',
            ms: '/guides/attendance-shift-lock-payslip/ms/06_weekly_pattern_sheet.png',
          },
          figureNo: '04',
          caption: {
            en: 'Weekly pattern editor: apply the same shift across Mon–Sat at once, toggle Day off, or enable Ends next day for overnight hours.',
            ms: 'Editor Jadual Mingguan: tetapkan syif sama untuk Isnin–Sabtu serentak, aktifkan Hari cuti, atau tandakan Tamat esok hari untuk syif malam.',
          },
          alt: {
            en: 'Risev Weekly Shift Pattern Editor',
            ms: 'Editor Jadual Syif Mingguan Risev',
          },
        },
      ],
    },
    {
      number: '03',
      title: {
        en: 'Track Daily Attendance & Optional Shift Lock',
        ms: 'Rekod Kehadiran Harian & Kunci Syif (Pilihan)',
      },
      duration: { en: '2 minutes', ms: '2 minit' },
      path: {
        en: 'Profile → Manage Staff → Attend (Attendance & Policy)',
        ms: 'Profil → Urus Staf → Hadir (Kehadiran & Polisi)',
      },
      intro: {
        en: 'No more paper punch cards. Staff clock in and out from their phone, and you can see who is currently on duty from anywhere.',
        ms: 'Tiada lagi kad perakam kertas. Staf boleh rekod masuk dan keluar terus dari telefon, dan anda boleh pantau siapa sedang bertugas dari mana-mana sahaja.',
      },
      instructions: {
        en: [
          'Open the Attend tab to see Today’s live list — who has clocked in, who is late, and who is on leave.',
          'Tap Policy to set your late grace period and yearly annual, medical, and emergency leave quotas.',
          'Optional: Turn on Shift Lock if you only want clocked-in staff to be able to record sales at the POS counter.',
          'Tap Save Policy. Attendance and approved leave records feed directly into each worker’s monthly Slip Gaji.',
        ],
        ms: [
          'Buka tab Hadir untuk melihat senarai langsung hari ini — siapa sudah masuk kerja, siapa lewat, dan siapa bercuti.',
          'Tekan Polisi untuk tetapkan tempoh kelonggaran lewat serta kuota cuti tahunan, sakit, dan kecemasan.',
          'Pilihan: Aktifkan Kunci Syif jika anda hanya mahu staf yang sudah rekod masuk kerja dibenarkan merekod jualan di kaunter POS.',
          'Tekan Simpan Polisi. Rekod kehadiran dan cuti diluluskan akan terus masuk ke Slip Gaji bulanan setiap pekerja.',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/attendance-shift-lock-payslip/en/01_attendance_today.png',
            ms: '/guides/attendance-shift-lock-payslip/ms/01_attendance_today.png',
          },
          figureNo: '05',
          caption: {
            en: 'See who is clocked in right now, total hours worked, and any late arrivals at a glance.',
            ms: 'Lihat siapa yang sedang bertugas, jumlah jam bekerja, dan rekod lewat dalam satu paparan.',
          },
          alt: {
            en: 'Risev Daily Attendance Overview',
            ms: 'Paparan Kehadiran Harian Risev',
          },
        },
        {
          src: {
            en: '/guides/attendance-shift-lock-payslip/en/02_attendance_policy.png',
            ms: '/guides/attendance-shift-lock-payslip/ms/02_attendance_policy.png',
          },
          figureNo: '06',
          caption: {
            en: 'Set late grace periods, yearly leave quotas, and Shift Lock rules for your shop.',
            ms: 'Tetapkan tempoh kelonggaran lewat, kuota cuti tahunan, dan peraturan Kunci Syif untuk kedai anda.',
          },
          alt: {
            en: 'Risev Attendance Policy Settings',
            ms: 'Tetapan Polisi Kehadiran Risev',
          },
        },
      ],
    },
    {
      number: '04',
      title: {
        en: 'Choose How You Pay Each Worker (Fixed Salary, Commission, or Both)',
        ms: 'Pilih Cara Bayaran Setiap Pekerja (Gaji Tetap, Komisen, atau Kedua-duanya)',
      },
      duration: { en: '2 minutes', ms: '2 minit' },
      path: {
        en: 'Profile → Manage Staff → Commission / Payroll',
        ms: 'Profil → Urus Staf → Komisen / Gaji',
      },
      intro: {
        en: 'Every shop pays differently. Risev supports full-time fixed salaries, base salary plus sales commission, and 100% commission-only splits (common for barbershops and salons).',
        ms: 'Setiap kedai ada cara bayaran berbeza. Risev menyokong gaji tetap sepenuh masa, gaji asas campur komisen jualan, dan komisen 100% tanpa gaji asas (biasa untuk kedai gunting rambut dan salon).',
      },
      optionCards: [
        {
          badge: { en: 'OPTION A · RETAIL & F&B', ms: 'PILIHAN A · RUNCIT & F&B' },
          title: { en: 'Fixed Basic Salary', ms: 'Gaji Asas Tetap' },
          lead: { en: 'Same monthly base pay + optional allowances', ms: 'Gaji asas bulanan tetap + elaun pilihan' },
          body: {
            en: 'Best for cashiers, kitchen crew, and receptionists who earn a steady monthly salary without sales commission.',
            ms: 'Sesuai untuk juruwang, kru dapur, dan penyambut tetamu yang menerima gaji bulanan tetap tanpa komisen jualan.',
          },
          example: {
            en: 'Example: RM 1,700 basic + RM 100 meal allowance',
            ms: 'Contoh: RM 1,700 asas + RM 100 elaun makan',
          },
        },
        {
          badge: { en: 'OPTION B · SALON, SPA & SALES', ms: 'PILIHAN B · SALON, SPA & JUALAN' },
          popular: true,
          title: { en: 'Basic Salary + Commission', ms: 'Gaji Asas + Komisen' },
          lead: { en: 'Monthly base pay plus a % of every sale they serve', ms: 'Gaji asas bulanan campur % bagi setiap jualan' },
          body: {
            en: 'Rewards staff for upselling services or add-ons while giving them steady income on quieter weeks.',
            ms: 'Memberi ganjaran kepada staf yang rajin buat jualan tambahan sambil mengekalkan pendapatan stabil.',
          },
          example: {
            en: 'Example: RM 1,500 basic + 10% service commission',
            ms: 'Contoh: RM 1,500 asas + 10% komisen servis',
          },
        },
        {
          badge: { en: 'OPTION C · BARBERSHOP & FREELANCE', ms: 'PILIHAN C · BARBERSHOP & BEBAS' },
          title: { en: '100% Commission Split', ms: 'Komisen 100% (Gaji Asas RM 0)' },
          lead: { en: 'Set Basic Salary to RM 0 and keep a % split per job', ms: 'Tetapkan Gaji Asas RM 0 dan ambil % bagi setiap servis' },
          body: {
            en: 'Every haircut or service tagged to the barber automatically adds their percentage share to their monthly payout.',
            ms: 'Setiap potongan rambut atau servis yang dipilih atas nama barber akan terus dikira ke dalam bayaran bulanan mereka.',
          },
          example: {
            en: 'Example: RM 0 basic + 50% haircut split',
            ms: 'Contoh: RM 0 asas + 50% kongsi hasil gunting',
          },
        },
      ],
      instructions: {
        en: [
          'Open Manage Staff → Commission to set your shop’s default commission percentage or fixed RM per service.',
          'If certain items pay a different rate (for example: 50% on haircuts, 10% on retail pomade), add an Item Override so Risev calculates each line accurately.',
          'When recording a sale at POS or Give Stamps, always pick the staff member under Served By so their commission is credited automatically.',
        ],
        ms: [
          'Buka Urus Staf → Komisen untuk tetapkan peratus komisen lalai kedai atau jumlah RM tetap bagi setiap servis.',
          'Jika item tertentu ada kadar berbeza (contohnya: 50% untuk gunting rambut, 10% untuk produk pomade), tambah kadar khas item supaya Risev mengira setiap baris dengan tepat.',
          'Semasa merekod jualan di POS atau Beri Setem, sentiasa pilih nama pekerja di bahagian Dilayan Oleh supaya komisen mereka direkodkan automatik.',
        ],
      },
      callout: {
        kind: 'example',
        title: { en: 'Running a Barbershop?', ms: 'Menjalankan Kedai Gunting Rambut?' },
        body: {
          en: 'Check our dedicated Barbershop Edition guide on the homepage for a full walkthrough of RM 0 Basic + 50% / 60% haircut splits and barber-only payout sheets.',
          ms: 'Rujuk panduan khas Edisi Barbershop di halaman utama untuk penerangan penuh tetapan Gaji Asas RM 0 + komisen 50% / 60% dan slip bayaran barber.',
        },
      },
      figures: [
        {
          src: {
            en: '/guides/staff-commission-barbershop/en/04_commission_rate.png',
            ms: '/guides/staff-commission-barbershop/ms/04_commission_rate.png',
          },
          figureNo: '07',
          caption: {
            en: 'Configure a percentage or fixed-RM commission rule (for Everyone, Per Staff, or Per Item) and preview live sample payouts.',
            ms: 'Tetapkan peraturan komisen peratus atau RM tetap (untuk Semua, Ikut Staf, atau Ikut Item) dan uji contoh kiraan secara langsung.',
          },
          alt: {
            en: 'Risev Commission Rule Configuration',
            ms: 'Tetapan Peraturan Komisen Risev',
          },
        },
      ],
    },
    {
      number: '05',
      title: {
        en: 'Review Monthly Slip Gaji & Pay Your Team',
        ms: 'Semak Slip Gaji Bulanan & Bayar Pasukan Anda',
      },
      duration: { en: '2 minutes', ms: '2 minit' },
      path: {
        en: 'Profile → Manage Staff → Pay (Payroll / Slip Gaji)',
        ms: 'Profil → Urus Staf → Gaji (Slip Gaji)',
      },
      intro: {
        en: 'At the end of the month, Risev brings together basic salary, earned commission, overtime, allowances, and statutory deductions (EPF, SOCSO, EIS) into one clear Slip Gaji per worker.',
        ms: 'Di hujung bulan, Risev menggabungkan gaji asas, komisen terkumpul, kerja lebih masa, elaun, dan potongan berkanun (KWSP, PERKESO, SIP) ke dalam satu Slip Gaji yang jelas untuk setiap pekerja.',
      },
      instructions: {
        en: [
          'Open Manage Staff → Pay and choose the month you want to settle.',
          'Check the top summary card showing your shop’s total monthly payroll across all active staff.',
          'Tap any staff card to inspect their itemised Slip Gaji: Basic Salary, Commission earned, Allowances/OT, minus any advances or statutory deductions.',
          'Once verified, tap Record pay after transferring via online banking — and export or share the PDF Slip Gaji directly to your worker on WhatsApp.',
        ],
        ms: [
          'Buka Urus Staf → Gaji dan pilih bulan yang ingin diselesaikan.',
          'Semak kad ringkasan di atas yang memaparkan jumlah keseluruhan gaji kedai bagi semua staf aktif.',
          'Tekan mana-mana kad staf untuk semak butiran Slip Gaji: Gaji Asas, Komisen terkumpul, Elaun/OT, tolak pendahuluan atau potongan berkanun.',
          'Selepas disemak, tekan Rekod bayar setelah buat pindahan bank — dan muat turun atau kongsi PDF Slip Gaji terus ke WhatsApp pekerja.',
        ],
      },
      settlement: {
        title: {
          en: 'Sample Monthly Slip Gaji (Mixed Basic + Commission)',
          ms: 'Contoh Slip Gaji Bulanan (Gaji Asas + Komisen)',
        },
        subtitle: {
          en: 'Aina Rahman · Senior Stylist',
          ms: 'Aina Rahman · Staf Senior',
        },
        monthBadge: { en: 'DEC 2026', ms: 'DIS 2026' },
        rows: {
          en: [
            { label: 'Basic Monthly Salary', amount: 'RM 1,700.00' },
            { label: 'Sales Commission (10% of RM 6,400)', amount: '+ RM 640.00' },
            { label: 'Attendance & Meal Allowance', amount: '+ RM 150.00' },
            { label: 'Staff Salary Advance (Mid-month)', amount: '- RM 200.00', negative: true },
          ],
          ms: [
            { label: 'Gaji Asas Bulanan', amount: 'RM 1,700.00' },
            { label: 'Komisen Jualan (10% daripada RM 6,400)', amount: '+ RM 640.00' },
            { label: 'Elaun Kehadiran & Makan', amount: '+ RM 150.00' },
            { label: 'Pendahuluan Gaji (Tengah bulan)', amount: '- RM 200.00', negative: true },
          ],
        },
        totalLabel: {
          en: 'Net Take-Home Pay (Transfer to Bank)',
          ms: 'Gaji Bersih Diterima (Pindahan Bank)',
        },
        totalAmount: 'RM 2,290.00',
      },
      figures: [
        {
          src: {
            en: '/guides/attendance-shift-lock-payslip/en/03_payroll_overview.png',
            ms: '/guides/attendance-shift-lock-payslip/ms/03_payroll_overview.png',
          },
          figureNo: '08',
          caption: {
            en: 'Monthly Payroll Overview shows every worker’s total earnings and payment status.',
            ms: 'Ringkasan Gaji Bulanan memaparkan jumlah pendapatan setiap pekerja dan status bayaran.',
          },
          alt: {
            en: 'Risev Monthly Payroll Overview',
            ms: 'Ringkasan Gaji Bulanan Risev',
          },
        },
        {
          src: {
            en: '/guides/attendance-shift-lock-payslip/en/04_staff_payslip_card.png',
            ms: '/guides/attendance-shift-lock-payslip/ms/04_staff_payslip_card.png',
          },
          figureNo: '09',
          caption: {
            en: 'Open any worker’s Slip Gaji breakdown to inspect basic pay, commission, deductions, and export PDF.',
            ms: 'Buka butiran Slip Gaji mana-mana pekerja untuk semak gaji asas, komisen, potongan, dan eksport PDF.',
          },
          alt: {
            en: 'Risev Staff Slip Gaji Detail Card',
            ms: 'Kad Butiran Slip Gaji Staf Risev',
          },
        },
      ],
    },
  ],
  checklistTitle: {
    en: 'Staff & Payroll Setup Checklist',
    ms: 'Senarai Semak Tetapan Staf & Gaji',
  },
  checklists: [
    {
      heading: { en: 'Before Staff Start Working', ms: 'Sebelum Staf Mula Bertugas' },
      items: {
        en: [
          'Every worker has their own staff account (no shared owner password)',
          'Weekly shift pattern and regular rest days are saved under Work Schedule',
          'Role permissions hide sensitive shop settings from cashiers',
          'Basic salary and/or commission rate is saved for each worker',
        ],
        ms: [
          'Setiap pekerja mempunyai akaun staf sendiri (tidak berkongsi kata laluan pemilik)',
          'Jadual syif mingguan dan hari cuti tetap telah disimpan di bahagian Jadual Kerja',
          'Kebenaran peranan menyembunyikan tetapan sensitif daripada juruwang',
          'Gaji asas dan/atau kadar komisen telah disimpan untuk setiap pekerja',
        ],
      },
    },
    {
      heading: { en: 'End-of-Month Payday Routine', ms: 'Rutin Hari Gaji Hujung Bulan' },
      items: {
        en: [
          'Check attendance list for any missed clock-outs or approved leave',
          'Review each worker’s Slip Gaji total and any mid-month advances',
          'Transfer net pay, mark as Paid, and send PDF Slip Gaji on WhatsApp',
        ],
        ms: [
          'Semak senarai kehadiran untuk rekod lupa keluar kerja atau cuti diluluskan',
          'Semak jumlah Slip Gaji setiap pekerja termasuk sebarang pendahuluan gaji',
          'Buat pindahan gaji bersih, tandakan Dibayar, dan hantar PDF Slip Gaji di WhatsApp',
        ],
      },
    },
  ],
  faqs: [
    {
      question: {
        en: 'How do I set a night shift that ends after midnight?',
        ms: 'Bagaimanakah cara menetapkan syif malam yang tamat selepas tengah malam?',
      },
      answer: {
        en: 'Open the worker’s Work Schedule, enter the start and end hours (for example, Start 22:00 and End 02:00), and tick Ends next day before tapping Save shift. Risev calculates the full overnight duration and attributes midnight-crossing POS sales to that same shift.',
        ms: 'Buka Jadual Kerja pekerja, masukkan masa mula dan tamat (contohnya Mula 22:00 dan Tamat 02:00), dan tandakan Tamat esok hari sebelum menekan Simpan syif. Risev akan mengira tempoh penuh syif malam dan memadankan jualan POS selepas tengah malam kepada syif yang sama.',
      },
    },
    {
      question: {
        en: 'Can I change a staff member’s shift for just one day without editing their weekly pattern?',
        ms: 'Bolehkah saya tukar syif staf untuk satu hari sahaja tanpa mengubah jadual mingguan?',
      },
      answer: {
        en: 'Yes. Tap that specific date on the 7-day Work Schedule strip to set a one-day override (new hours, a special day off, or a cover note). Your repeating weekly pattern stays untouched, and you can tap Use the weekly pattern instead anytime to revert that date.',
        ms: 'Boleh. Ketik tarikh tertentu pada jalur Jadual Kerja 7 hari untuk menetapkan perubahan satu hari (waktu baharu, hari cuti khas, atau nota ganti). Jadual mingguan biasa kekal tidak berubah, dan anda boleh menekan Guna jadual mingguan bila-bila masa untuk kembali ke jadual asal.',
      },
    },
    {
      question: {
        en: 'Is the Risev Payslip an official monthly Slip Gaji?',
        ms: 'Adakah Payslip Risev ini sama dengan Slip Gaji bulanan?',
      },
      answer: {
        en: 'Yes. It shows the full breakdown of how much a worker earned that month — Basic Salary, Commission, Allowances, OT, and any EPF/SOCSO/EIS or advance deductions — ready to download and hand to staff.',
        ms: 'Ya. Ia memaparkan pecahan lengkap pendapatan pekerja pada bulan tersebut — Gaji Asas, Komisen, Elaun, OT, serta potongan KWSP/PERKESO/SIP atau pendahuluan — sedia dimuat turun untuk diberikan kepada staf.',
      },
    },
    {
      question: {
        en: 'Can I turn off EPF/SOCSO for part-timers or commission-only barbers?',
        ms: 'Bolehkah saya tutup potongan KWSP/PERKESO untuk pekerja sambilan atau barber komisen?',
      },
      answer: {
        en: 'Yes. Statutory deductions are optional per worker. If a worker is a freelancer or part-timer, leave those toggles off so their Slip Gaji shows clean commission earnings only.',
        ms: 'Boleh. Potongan berkanun boleh ditetapkan mengikut individu. Jika pekerja adalah pekerja bebas atau sambilan, biarkan tetapan itu ditutup supaya Slip Gaji hanya menunjukkan pendapatan komisen bersih.',
      },
    },
    {
      question: {
        en: 'Why did a sale not give commission to my staff?',
        ms: 'Kenapa satu jualan tidak mengira komisen untuk staf saya?',
      },
      answer: {
        en: 'Check who was selected under “Served By” on that sale. Owner sales never earn staff commission, so make sure the cashier picks the staff member’s name before tapping Complete Sale.',
        ms: 'Semak siapa yang dipilih di bahagian "Dilayan Oleh" pada jualan tersebut. Jualan atas nama pemilik tidak menjana komisen staf, jadi pastikan juruwang memilih nama staf sebelum menekan Selesaikan Jualan.',
      },
    },
    {
      question: {
        en: 'How many staff members can I add?',
        ms: 'Berapa ramai staf yang boleh saya tambah?',
      },
      answer: {
        en: 'Free accounts include 1 staff account, Risev Plus (RM 49/mo) unlocks up to 5 active staff, and Risev PRO (RM 97/mo or RM 931/yr) unlocks unlimited staff accounts, multi-branch management, and full HR Payroll, Commission Rules & Slip Gaji PDFs.',
        ms: 'Akaun Percuma disertakan 1 akaun staf, Risev Plus (RM 49/bln) membuka sehingga 5 staf aktif, dan Risev PRO (RM 97/bln atau RM 931/thn) membuka akaun staf tanpa had, pengurusan pelbagai cawangan, serta Gaji HR penuh, Peraturan Komisen & PDF Slip Gaji.',
      },
    },
  ],
  glossary: [
    {
      term: { en: 'Slip Gaji (Payslip)', ms: 'Slip Gaji' },
      definition: {
        en: 'The monthly earnings statement showing basic salary, commission, deductions, and net take-home pay.',
        ms: 'Penyata pendapatan bulanan yang memaparkan gaji asas, komisen, potongan, dan gaji bersih.',
      },
    },
    {
      term: { en: 'Served By', ms: 'Dilayan Oleh' },
      definition: {
        en: 'The staff tag chosen during checkout that tells Risev who gets credit and commission for that sale.',
        ms: 'Nama staf yang dipilih semasa bayaran supaya Risev tahu siapa layak menerima rekod jualan dan komisen.',
      },
    },
    {
      term: { en: 'Weekly Pattern', ms: 'Jadual Mingguan' },
      definition: {
        en: 'A staff member’s repeating weekday shift rule (hours, overnight flag, and regular off days) that automatically fills each week.',
        ms: 'Peraturan syif berulang mengikut hari bekerja (waktu syif, tanda syif malam, dan hari cuti tetap) yang mengisi jadual setiap minggu secara automatik.',
      },
    },
    {
      term: { en: 'Shift Lock', ms: 'Kunci Syif' },
      definition: {
        en: 'An optional rule requiring staff to clock in for their shift before they can record sales at the counter.',
        ms: 'Peraturan pilihan yang mewajibkan staf merekod masuk syif terlebih dahulu sebelum boleh merekod jualan di kaunter.',
      },
    },
    {
      term: { en: 'Role & Pay', ms: 'Peranan & Gaji' },
      definition: {
        en: 'A reusable pay template (basic salary, allowances, contributions) that you assign to staff members.',
        ms: 'Templat gaji boleh guna semula (gaji asas, elaun, caruman) yang ditetapkan kepada staf.',
      },
    },
  ],
  pdfFileName: {
    en: 'Risev-Guide-05-Staff-Payroll-Commission-EN.pdf',
    ms: 'Risev-Panduan-05-Staf-Gaji-Komisen-BM.pdf',
  },
};
