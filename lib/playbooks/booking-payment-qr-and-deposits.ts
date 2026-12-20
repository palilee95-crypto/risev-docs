import type { Playbook } from './types';

export const bookingPaymentQrAndDeposits: Playbook = {
  slug: 'booking-payment-qr-and-deposits',
  topic: 'bookings',
  edition: {
    en: 'DuitNow QR & Deposits',
    ms: 'DuitNow QR & Deposit',
  },
  kicker: {
    en: 'MERCHANT GUIDE · BOOKING DEPOSITS · ILLUSTRATED',
    ms: 'PANDUAN PENIAGA · DEPOSIT TEMPAHAN · PANDUAN BERGAMBAR',
  },
  badge: {
    en: 'RISEV PLUS & PRO · DUITNOW QR · RECEIPT VERIFY',
    ms: 'RISEV PLUS & PRO · DUITNOW QR · SAHKAN RESIT',
  },
  title: {
    en: 'Collect Booking Deposits with DuitNow QR & Receipt Verification',
    ms: 'Kutip Deposit Tempahan dengan DuitNow QR & Pengesahan Resit',
  },
  summary: {
    en: 'Reduce no-shows across appointments, homestays, and sports courts. Upload your DuitNow QR once, hold customer slots with a live countdown timer, let customers upload transfer screenshots or PDF receipts, and confirm or reject payments in one tap.',
    ms: 'Kurangkan pelanggan tidak hadir untuk janji temu, homestay, dan gelanggang sukan. Muat naik DuitNow QR anda sekali sahaja, kunci slot pelanggan dengan pemasa undur, benarkan pelanggan muat naik tangkap layar atau resit PDF, dan sahkan atau tolak bayaran dalam satu sentuhan.',
  },
  readTime: {
    en: '5 min read',
    ms: '5 minit bacaan',
  },
  icon: 'qr-code',
  keywords: [
    'deposit',
    'duitnow',
    'duitnow qr',
    'qr',
    'payment qr',
    'qr bayaran',
    'receipt',
    'resit',
    'resit bayaran',
    'pdf',
    'screenshot',
    'tangkap layar',
    'bank transfer',
    'pindahan bank',
    'pending deposit',
    'menunggu deposit',
    'verify deposit',
    'sahkan deposit',
    'reject receipt',
    'tolak resit',
    'booking',
    'tempahan',
    'hold timer',
    'no show',
    'tidak hadir',
    'crop',
    'crop qr',
    'auto-trim',
    'trim',
    'potong qr',
  ],
  overview: [
    {
      stepNo: '01',
      label: { en: 'Upload DuitNow QR', ms: 'Muat Naik DuitNow QR' },
      detail: { en: 'Set bank details & deposit rule', ms: 'Tetapkan bank & syarat deposit' },
    },
    {
      stepNo: '02',
      label: { en: 'Customer Holds Slot', ms: 'Pelanggan Kunci Slot' },
      detail: { en: 'Live countdown + scannable QR', ms: 'Pemasa undur + QR boleh diimbas' },
    },
    {
      stepNo: '03',
      label: { en: 'Upload Receipt', ms: 'Muat Naik Resit' },
      detail: { en: 'Image or PDF proof (up to 10 MB)', ms: 'Gambar atau PDF (sehingga 10 MB)' },
    },
    {
      stepNo: '04',
      label: { en: 'Verify or Reject', ms: 'Sahkan atau Tolak' },
      detail: { en: 'Zoom receipt & confirm in 1 tap', ms: 'Zum resit & sahkan dalam 1 sentuhan' },
    },
  ],
  steps: [
    {
      number: '01',
      title: {
        en: 'Upload Your DuitNow QR, Bank Details & Default Deposit Rule',
        ms: 'Muat Naik DuitNow QR, Butiran Bank & Tetapan Deposit Lalai',
      },
      duration: { en: '2 minutes', ms: '2 minit' },
      path: {
        en: 'Home → Bookings → Booking Page → Deposit Payment QR & Bank Details',
        ms: 'Utama → Tempahan → Halaman Tempahan → Deposit Payment QR & Bank Details',
      },
      intro: {
        en: 'Booking Payment QR & Deposits is unlocked on Risev Plus (RM 49/mo) and Risev PRO (RM 97/mo). Set up your store-wide payment instructions once under Booking Page. Multi-outlet PRO businesses can optionally upload a separate QR and bank account per outlet under Branches, and individual services or bookable products can override the deposit rule in Catalogue.',
        ms: 'QR Bayaran & Deposit Tempahan dibuka pada pelan Risev Plus (RM 49/bln) dan Risev PRO (RM 97/bln). Tetapkan arahan bayaran kedai anda sekali sahaja di bawah Halaman Tempahan. Perniagaan berbilang cawangan PRO boleh memuat naik QR dan akaun bank berasingan bagi setiap cawangan di bahagian Cawangan, dan setiap servis atau produk boleh tempah juga boleh mempunyai kadar deposit tersendiri di Katalog.',
      },
      instructions: {
        en: [
          'Open Bookings → Booking Page and scroll down to Deposit Payment QR & Bank Details.',
          'Upload your DuitNow QR poster or bank-app screenshot (PNG, JPG, or WebP — up to 15 MB before cropping on web). The Crop Payment QR modal automatically trims empty margins from tall MAE, TNG eWallet, or CIMB OCTO screenshots while keeping a safe QR quiet zone; adjust corners or choose Auto-Trim, Square 1:1, or Full Image, then tap Use Cropped QR.',
          'Fill in your Bank Name, Account Number, Account Holder Name, and optional DuitNow ID (Phone / SSM).',
          'Under Appointment Deposit Default, choose Off, Fixed RM, Percentage (%), or Full 100%, then pick the Slot Hold Window (15m, 20m, 30m, or 60m) before unpaid slots auto-release.',
          'Tap Save Payment & Deposit Settings to publish immediately to your public booking page.',
        ],
        ms: [
          'Buka Tempahan → Halaman Tempahan dan tatal ke bawah ke bahagian Deposit Payment QR & Bank Details.',
          'Muat naik poster DuitNow QR atau tangkap layar aplikasi bank anda (PNG, JPG, atau WebP — sehingga 15 MB sebelum dipotong di web). Alat Crop Payment QR akan memotong ruang kosong daripada tangkap layar MAE, TNG eWallet, atau CIMB OCTO secara automatik sambil mengekalkan ruang tepi QR yang selamat; laraskan bucu atau pilih Auto-Trim, Square 1:1, atau Full Image, kemudian tekan Use Cropped QR.',
          'Isi Nama Bank, Nombor Akaun, Nama Pemegang Akaun, dan ID DuitNow (Telefon / SSM) jika ada.',
          'Di bawah Tetapan Deposit Lalai, pilih Tutup, RM Tetap, Peratus (%), atau Penuh 100%, kemudian pilih Tempoh Kunci Slot (15m, 20m, 30m, atau 60m) sebelum slot yang tidak dibayar dilepaskan secara automatik.',
          'Tekan Save Payment & Deposit Settings untuk mengaktifkan serta-merta di halaman tempahan awam anda.',
        ],
      },
      notes: {
        en: [
          {
            lead: 'Per-branch override:',
            text: 'Go to Branches → Edit Branch → Payment QR & Bank Override (Optional) to give an outlet its own DuitNow QR and bank details.',
          },
          {
            lead: 'Per-service or product override:',
            text: 'Open any item in Catalogue → Online Booking → Booking deposit to inherit Store default, turn off deposit (No deposit), or set a Custom amount.',
          },
        ],
        ms: [
          {
            lead: 'Tetapan khas cawangan:',
            text: 'Pergi ke Cawangan → Kemaskini Cawangan → QR Bayaran & Bank Cawangan (Pilihan) jika cawangan tertentu menggunakan DuitNow QR dan akaun bank berbeza.',
          },
          {
            lead: 'Tetapan khas servis atau produk:',
            text: 'Buka mana-mana item di Katalog → Tempahan Dalam Talian → Deposit tempahan untuk ikut tetapan kedai, matikan deposit, atau tetapkan jumlah tersuai.',
          },
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/booking-payment-qr-and-deposits/en/01_merchant_qr_setup.png',
            ms: '/guides/booking-payment-qr-and-deposits/ms/01_merchant_qr_setup.png',
          },
          figureNo: '01A',
          caption: {
            en: 'Upload your DuitNow QR, bank details, and slot hold window once under Bookings → Booking Page.',
            ms: 'Muat naik DuitNow QR, butiran bank, dan tempoh kunci slot sekali sahaja di bawah Tempahan → Halaman Tempahan.',
          },
          alt: {
            en: 'Merchant Deposit Payment QR and Bank Details setup card in Risev',
            ms: 'Kad tetapan DuitNow QR dan butiran bank peniaga di Risev',
          },
        },
        {
          src: {
            en: '/guides/booking-payment-qr-and-deposits/en/01b_merchant_qr_crop.png',
            ms: '/guides/booking-payment-qr-and-deposits/ms/01b_merchant_qr_crop.png',
          },
          figureNo: '01B',
          caption: {
            en: 'Crop Payment QR automatically trims empty bank-app margins with draggable corners and Auto-Trim, Square 1:1, or Full Image presets.',
            ms: 'Crop Payment QR memotong ruang kosong tangkap layar bank secara automatik dengan bucu boleh laras serta pilihan Auto-Trim, Square 1:1, atau Full Image.',
          },
          alt: {
            en: 'Crop Payment QR modal showing auto-trimmed margins around a DuitNow QR screenshot',
            ms: 'Modal Crop Payment QR yang memotong ruang kosong tangkap layar DuitNow QR secara automatik',
          },
        },
      ],
    },
    {
      number: '02',
      title: {
        en: 'Customer Books Online & Pays via DuitNow QR While Slot Is Held',
        ms: 'Pelanggan Menempah Dalam Talian & Bayar Guna DuitNow QR Semasa Slot Dikunci',
      },
      duration: { en: '1 minute', ms: '1 minit' },
      path: {
        en: 'Public Booking Page (risev.app/b/yourshop) → Appointment Pass',
        ms: 'Halaman Tempahan Awam (risev.app/b/kedaiku) → Pas Tempahan',
      },
      intro: {
        en: 'When a customer submits an online booking that requires a deposit, Risev immediately holds their slot as Pending Deposit and displays the payment QR, live countdown timer, and receipt uploader right on their pass. Counter walk-in bookings created by staff skip this hold automatically.',
        ms: 'Apabila pelanggan menghantar tempahan dalam talian yang memerlukan deposit, Risev terus mengunci slot mereka sebagai Menunggu Deposit dan memaparkan QR bayaran, pemasa undur langsung, serta butang muat naik resit pada pas tempahan mereka. Tempahan walk-in yang direkod oleh staf di kaunter melangkau langkah ini secara automatik.',
      },
      instructions: {
        en: [
          'The customer sees PENDING DEPOSIT badges and a ticking hold timer (for example, 29m 33s left) showing how long the slot is reserved.',
          'They can tap the QR code to enlarge it full-screen, tap Save QR Image (for MAE / TNG / Bank App) to save it to their gallery, or tap Account / DuitNow ID to copy your bank details in one tap.',
          'After completing payment in their banking app, they return to the pass, tap Upload Receipt (PDF / Image), add an optional transfer reference note, and tap Submit Proof.',
        ],
        ms: [
          'Pelanggan melihat lencana PENDING DEPOSIT dan pemasa undur langsung (contohnya 29m 33s berbaki) yang menunjukkan baki masa slot dikunci.',
          'Mereka boleh tekan kod QR untuk besarkan ke skrin penuh, tekan butang Save QR Image untuk menyimpan DuitNow QR ke galeri telefon (untuk MAE / TNG / aplikasi bank), atau tekan Nombor Akaun / ID DuitNow untuk salin butiran bank dalam satu sentuhan.',
          'Selepas selesai membuat pindahan di aplikasi bank, mereka kembali ke pas tempahan, tekan Upload Receipt (PDF / Image), isi nota rujukan jika mahu, dan tekan Submit Proof.',
        ],
      },
      callout: {
        kind: 'tip',
        title: {
          en: 'Built for mobile banking app switches',
          ms: 'Direka khas untuk pertukaran aplikasi bank di telefon',
        },
        body: {
          en: 'If iPhone Safari reloads the page while the customer switches to Maybank MAE, CIMB OCTO, or TNG eWallet, Risev automatically restores their active Pending Deposit pass so they land straight back on the upload box without losing their slot.',
          ms: 'Jika Safari di iPhone memuat semula halaman semasa pelanggan bertukar ke aplikasi Maybank MAE, CIMB OCTO, atau TNG eWallet, Risev memulihkan semula pas Menunggu Deposit mereka secara automatik supaya mereka terus kembali ke kotak muat naik resit tanpa kehilangan slot.',
        },
      },
      figures: [
        {
          src: {
            en: '/guides/booking-payment-qr-and-deposits/en/02_customer_pay_qr.png',
            ms: '/guides/booking-payment-qr-and-deposits/ms/02_customer_pay_qr.png',
          },
          figureNo: '02A',
          caption: {
            en: 'Customer Booking Pass showing Pending Deposit status, live countdown timer, and scannable DuitNow QR.',
            ms: 'Pas Tempahan pelanggan yang memaparkan status Menunggu Deposit, pemasa undur langsung, dan DuitNow QR.',
          },
          alt: {
            en: 'Customer Appointment Pass with Pending Deposit badge and DuitNow QR',
            ms: 'Pas Tempahan Pelanggan dengan lencana Menunggu Deposit dan DuitNow QR',
          },
        },
        {
          src: {
            en: '/guides/booking-payment-qr-and-deposits/en/03_customer_upload_receipt.png',
            ms: '/guides/booking-payment-qr-and-deposits/ms/03_customer_upload_receipt.png',
          },
          figureNo: '02B',
          caption: {
            en: 'Save QR button, tap-to-copy bank and DuitNow details, and mandatory receipt uploader (JPG, PNG, WebP, HEIC, or PDF up to 10 MB).',
            ms: 'Butang Simpan QR, butiran bank dan DuitNow yang boleh disalin, serta muat naik resit wajib (JPG, PNG, WebP, HEIC, atau PDF sehingga 10 MB).',
          },
          alt: {
            en: 'Customer deposit payment details and receipt upload controls',
            ms: 'Butiran bayaran deposit dan kawalan muat naik resit pelanggan',
          },
        },
      ],
    },
    {
      number: '03',
      title: {
        en: 'Review the Uploaded Receipt & Confirm Deposit in One Tap',
        ms: 'Semak Resit yang Dimuat Naik & Sahkan Deposit dalam Satu Sentuhan',
      },
      duration: { en: '1 minute', ms: '1 minit' },
      path: {
        en: 'Home → Bookings → Tap Pending Deposit Booking → Deposit & Receipt',
        ms: 'Utama → Tempahan → Tekan Tempahan Menunggu Deposit → Deposit & Receipt',
      },
      intro: {
        en: 'Once the customer uploads their receipt, the hold timer stops expiring, their pass shows Deposit Receipt Submitted, and your store receives an instant notification. Owners and staff assigned to that outlet can preview the receipt and confirm in seconds.',
        ms: 'Sebaik sahaja pelanggan memuat naik resit mereka, tempoh luput slot dihentikan, pas mereka bertukar kepada Deposit Receipt Submitted, dan kedai anda menerima notifikasi segera. Pemilik dan staf cawangan tersebut boleh menyemak resit dan mengesahkan dalam beberapa saat.',
      },
      instructions: {
        en: [
          'Open Bookings and tap the Pending Deposit appointment — the Deposit & Receipt panel expands automatically.',
          'Inspect the inline receipt thumbnail directly in the drawer. Tap the image for the full-screen zoom viewer, or tap Open full-size receipt (for PDFs or full downloads).',
          'Check that the transfer has landed in your bank account, then tap the green Confirm Deposit button.',
          'The booking immediately turns Confirmed, the remaining balance carries automatically to POS counter checkout, and the customer receives a confirmation notification.',
        ],
        ms: [
          'Buka Tempahan dan tekan tempahan berstatus Menunggu Deposit — panel Deposit & Receipt akan terbuka secara automatik.',
          'Semak pratonton resit terus di dalam panel butiran. Tekan gambar untuk paparan skrin penuh (zum), atau tekan Open full-size receipt bagi fail PDF atau muat turun penuh.',
          'Pastikan bayaran telah masuk ke akaun bank anda, kemudian tekan butang hijau Confirm Deposit.',
          'Status tempahan terus bertukar kepada Disahkan, baki bayaran dibawa secara automatik ke skrin POS di kaunter, dan pelanggan menerima notifikasi pengesahan.',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/booking-payment-qr-and-deposits/en/04_customer_receipt_submitted.png',
            ms: '/guides/booking-payment-qr-and-deposits/ms/04_customer_receipt_submitted.png',
          },
          figureNo: '03A',
          caption: {
            en: 'Customer pass immediately updates to Deposit Receipt Submitted while awaiting merchant confirmation.',
            ms: 'Pas pelanggan terus dikemas kini kepada Deposit Receipt Submitted sementara menunggu pengesahan peniaga.',
          },
          alt: {
            en: 'Customer Booking Pass showing Deposit Receipt Submitted confirmation',
            ms: 'Pas Tempahan Pelanggan memaparkan pengesahan Resit Deposit Dihantar',
          },
        },
        {
          src: {
            en: '/guides/booking-payment-qr-and-deposits/en/05_merchant_verify_drawer.png',
            ms: '/guides/booking-payment-qr-and-deposits/ms/05_merchant_verify_drawer.png',
          },
          figureNo: '03B',
          caption: {
            en: 'Merchant Booking Detail Drawer showing the private inline receipt preview, Tap to zoom badge, and Confirm Deposit / Reject buttons.',
            ms: 'Panel Butiran Tempahan peniaga dengan pratonton resit terus di dalam panel, lencana zum, dan butang Confirm Deposit / Reject.',
          },
          alt: {
            en: 'Merchant Booking Detail Drawer with inline payment receipt preview',
            ms: 'Panel Butiran Tempahan Peniaga dengan pratonton resit bayaran',
          },
        },
      ],
    },
    {
      number: '04',
      title: {
        en: 'Reject an Unclear or Wrong Receipt & Request Re-upload',
        ms: 'Tolak Resit Tidak Jelas atau Salah & Minta Muat Naik Semula',
      },
      duration: { en: '30 seconds', ms: '30 saat' },
      path: {
        en: 'Booking Detail Drawer → Deposit & Receipt → Reject',
        ms: 'Panel Butiran Tempahan → Deposit & Receipt → Reject',
      },
      intro: {
        en: 'If the amount is wrong, the image is unreadable, or the transfer has not arrived in your bank account yet, reject the receipt with a clear reason so the customer can fix it without rebooking from scratch.',
        ms: 'Jika jumlah bayaran salah, gambar resit kabur, atau wang belum diterima di akaun bank anda, tolak resit tersebut dengan sebab yang jelas supaya pelanggan boleh memuat naik semula tanpa perlu menempah dari awal.',
      },
      instructions: {
        en: [
          'Tap Reject beside Confirm Deposit to expand the inline Reject Receipt composer.',
          'Choose a quick reason chip (Wrong amount transferred, Receipt is blurry or unreadable, Payment not received yet, or Wrong bank account) or type your own message.',
          'Tap Request Re-upload. Risev sends the exact reason to the customer, displays a red banner on their pass, and automatically resets their hold timer so they have fresh time to upload a valid receipt.',
        ],
        ms: [
          'Tekan Reject di sebelah Confirm Deposit untuk membuka borang sebab penolakan terus di dalam kad deposit.',
          'Pilih salah satu sebab pantas (jumlah salah, resit kabur, bayaran belum diterima, atau akaun bank salah) atau taip catatan anda sendiri.',
          'Tekan Request Re-upload. Risev menghantar sebab tersebut kepada pelanggan, memaparkan notis merah pada pas mereka, dan menetapkan semula pemasa kunci slot secara automatik supaya mereka mempunyai masa baharu untuk memuat naik resit yang sah.',
        ],
      },
      callout: {
        kind: 'warning',
        title: {
          en: 'Always verify funds in your banking app first',
          ms: 'Sentiasa semak baki di aplikasi bank anda dahulu',
        },
        body: {
          en: 'A receipt screenshot proves upload, not settlement. Confirm the incoming transfer inside your bank app before tapping Confirm Deposit. All uploaded receipts are stored privately and accessible only to your store.',
          ms: 'Tangkap layar resit hanya bukti muat naik, bukan pengesahan wang masuk. Semak kemasukan wang di aplikasi bank anda sebelum menekan Confirm Deposit. Semua resit pelanggan disimpan secara peribadi dan hanya boleh diakses oleh kedai anda.',
        },
      },
      figures: [
        {
          src: {
            en: '/guides/booking-payment-qr-and-deposits/en/06_merchant_reject_composer.png',
            ms: '/guides/booking-payment-qr-and-deposits/ms/06_merchant_reject_composer.png',
          },
          figureNo: '04',
          caption: {
            en: 'Inline Reject Receipt composer with one-tap reason chips and automatic customer hold-timer reset.',
            ms: 'Borang Reject Receipt sebaris dengan pilihan sebab pantas dan tetapan semula pemasa pelanggan secara automatik.',
          },
          alt: {
            en: 'Merchant inline Reject Receipt reason selector in Risev',
            ms: 'Pemilih sebab tolak resit sebaris untuk peniaga di Risev',
          },
        },
      ],
    },
  ],
  checklistTitle: {
    en: 'Deposit & Payment QR Launch Checklist',
    ms: 'Senarai Semak Pelancaran Deposit & QR Bayaran',
  },
  checklists: [
    {
      heading: { en: 'Store & Outlet Setup', ms: 'Tetapan Kedai & Cawangan' },
      items: {
        en: [
          'Uploaded and auto-trimmed your DuitNow QR poster or bank screenshot under Bookings → Booking Page',
          'Filled in Bank Name, Account Holder Name, and Account Number for manual transfers',
          'Picked your default deposit amount (Fixed RM, %, or 100%) and slot hold window (15m–60m)',
          'Added per-branch QR overrides in Branches if outlets use separate bank accounts',
        ],
        ms: [
          'Muat naik dan potong ruang kosong poster DuitNow QR atau tangkap layar bank di Tempahan → Halaman Tempahan',
          'Isi Nama Bank, Nama Pemegang Akaun, dan Nombor Akaun untuk pindahan manual',
          'Pilih kadar deposit lalai (RM Tetap, %, atau 100%) dan tempoh kunci slot (15m–60m)',
          'Tambah tetapan QR khas cawangan di Cawangan jika cawangan guna akaun bank berbeza',
        ],
      },
    },
    {
      heading: { en: 'Team Counter Readiness', ms: 'Kesediaan Pasukan di Kaunter' },
      items: {
        en: [
          'Tested one public booking on your phone from Booking Page → Preview',
          'Briefed outlet staff on checking Pending Deposit rows and tapping Confirm Deposit only after verifying bank funds',
          'Confirmed high-value items or packages have custom deposit overrides in Catalogue if needed',
        ],
        ms: [
          'Cuba satu tempahan awam di telefon anda melalui Halaman Tempahan → Pratonton',
          'Maklumkan staf cawangan cara menyemak rekod Menunggu Deposit dan hanya tekan Confirm Deposit selepas semak wang masuk di bank',
          'Pastikan servis atau pakej bernilai tinggi telah ditetapkan deposit tersuai di Katalog jika perlu',
        ],
      },
    },
  ],
  faqs: [
    {
      question: {
        en: 'Which booking types support DuitNow QR deposits and receipt uploads?',
        ms: 'Jenis tempahan manakah yang menyokong deposit DuitNow QR dan muat naik resit?',
      },
      answer: {
        en: 'All three online booking types — Appointments (including bookable products), Stays / Homestays, and Courts / Facilities. Walk-in counter bookings added by staff skip the deposit hold automatically.',
        ms: 'Ketiga-tiga jenis tempahan dalam talian — Janji Temu (termasuk produk boleh tempah), Penginapan / Homestay, dan Gelanggang / Fasiliti. Tempahan walk-in di kaunter yang ditambah oleh staf melangkau kunci deposit secara automatik.',
      },
    },
    {
      question: {
        en: 'Can a customer submit without attaching an actual receipt file?',
        ms: 'Bolehkah pelanggan menghantar pengesahan tanpa memuat naik fail resit sebenar?',
      },
      answer: {
        en: 'No. Both the Booking Pass and the server require an actual uploaded image (JPG, PNG, WebP, HEIC/HEIF) or PDF receipt up to 10 MB. The text reference note is optional.',
        ms: 'Tidak boleh. Kedua-dua Pas Tempahan dan pelayan mewajibkan fail gambar sebenar (JPG, PNG, WebP, HEIC/HEIF) atau resit PDF sehingga 10 MB. Nota rujukan teks adalah pilihan.',
      },
    },
    {
      question: {
        en: 'What happens if a customer never uploads a receipt before the timer runs out?',
        ms: 'Apa yang berlaku jika pelanggan tidak memuat naik resit sebelum masa tamat?',
      },
      answer: {
        en: 'Once the hold window expires, the server blocks late uploads (preventing double-bookings) and automatically releases the slot so other customers can book it.',
        ms: 'Apabila tempoh kunci tamat, pelayan akan menyekat muat naik lewat (bagi mengelakkan tempahan bertindih) dan melepaskan slot tersebut secara automatik supaya pelanggan lain boleh menempahnya.',
      },
    },
    {
      question: {
        en: 'Can staff at Branch A verify a deposit for a booking at Branch B?',
        ms: 'Bolehkah staf di Cawangan A mengesahkan deposit untuk tempahan di Cawangan B?',
      },
      answer: {
        en: 'No. Deposit verification and rejection are scoped strictly to the store owner and active staff assigned to that booking’s outlet.',
        ms: 'Tidak boleh. Pengesahan dan penolakan deposit dihadkan secara ketat kepada pemilik kedai dan staf aktif yang ditugaskan di cawangan tempahan tersebut sahaja.',
      },
    },
    {
      question: {
        en: 'Can I upload a full phone screenshot from Maybank MAE, TNG eWallet, or CIMB OCTO?',
        ms: 'Bolehkah saya muat naik tangkap layar telefon daripada Maybank MAE, TNG eWallet, atau CIMB OCTO?',
      },
      answer: {
        en: 'Yes. Upload the screenshot directly (up to 15 MB on web) — the Crop Payment QR tool automatically trims empty outer margins while keeping a safe QR quiet zone, and lets you drag corners or switch between Auto-Trim, Square 1:1, and Full Image before saving. On mobile apps, the native cropper opens right after you pick the image.',
        ms: 'Boleh. Muat naik tangkap layar tersebut terus (sehingga 15 MB di web) — alat Crop Payment QR akan memotong ruang kosong di sekeliling secara automatik sambil mengekalkan ruang tepi QR yang selamat, dan anda boleh seret bucu atau pilih Auto-Trim, Square 1:1, atau Full Image sebelum simpan. Di aplikasi telefon, alat potong gambar akan terbuka terus selepas anda memilih gambar.',
      },
    },
  ],
  glossary: [
    {
      term: { en: 'Pending Deposit', ms: 'Menunggu Deposit' },
      definition: {
        en: 'A temporary slot hold created when a customer books online and still needs to upload or verify their deposit receipt.',
        ms: 'Kunci slot sementara yang diwujudkan apabila pelanggan menempah dalam talian dan masih perlu memuat naik atau menunggu pengesahan resit deposit.',
      },
    },
    {
      term: { en: 'Slot Hold Window', ms: 'Tempoh Kunci Slot' },
      definition: {
        en: 'How long (15, 20, 30, or 60 minutes) Risev reserves an unpaid online slot before releasing it back to your calendar.',
        ms: 'Tempoh masa (15, 20, 30, atau 60 minit) Risev mengunci slot tempahan yang belum dibayar sebelum melepaskannya semula ke kalendar anda.',
      },
    },
    {
      term: { en: 'Branch QR Override', ms: 'Tetapan Khas QR Cawangan' },
      definition: {
        en: 'An optional outlet-specific DuitNow QR and bank account configured in Branches that replaces the store default for bookings at that outlet.',
        ms: 'DuitNow QR dan akaun bank khusus mengikut cawangan yang ditetapkan di bahagian Cawangan bagi menggantikan tetapan lalai kedai untuk tempahan di cawangan tersebut.',
      },
    },
  ],
  pdfFileName: {
    en: 'booking-payment-qr-and-deposits-en.pdf',
    ms: 'booking-payment-qr-and-deposits-ms.pdf',
  },
};
