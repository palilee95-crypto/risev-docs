import type { Playbook } from './types';

export const dailyCounterAndPos: Playbook = {
  order: 4,
  slug: 'daily-counter-and-pos',
  topic: 'counter-pos',
  kicker: {
    en: 'GUIDE 04 · DAILY COUNTER & POS · INCLUDES CASHIER CHEAT SHEET',
    ms: 'PANDUAN 04 · KAUNTER HARIAN & POS · TERMASUK PANDUAN JURUWANG',
  },
  badge: {
    en: 'EVERYDAY COUNTER FLOW · PRINT FOR STAFF',
    ms: 'OPERASI KAUNTER HARIAN · CETAK UNTUK STAF',
  },
  title: {
    en: 'Daily Counter Guide: NFC Taps, POS & Redeeming Vouchers',
    ms: 'Panduan Kaunter Harian: Tap NFC, POS & Tebus Baucar',
  },
  summary: {
    en: 'Everything you and your cashiers need to run the counter smoothly every day: approving customer NFC taps, using Full POS, scanning customer voucher QR codes, issuing manual stamps, and safely fixing mistakes.',
    ms: 'Segala yang anda dan juruwang perlukan untuk mengurus kaunter setiap hari dengan lancar: meluluskan tap NFC pelanggan, menggunakan Sistem POS, mengimbas QR baucar, memberi setem manual, dan membetulkan kesilapan dengan selamat.',
  },
  readTime: {
    en: '5 min read',
    ms: '5 min bacaan',
  },
  icon: 'smartphone',
  keywords: [
    'counter', 'kaunter', 'pos', 'nfc', 'approve', 'luluskan', 'cashier', 'juruwang',
    'voucher', 'baucar', 'redeem', 'tebus', 'qr', 'scan', 'imbas', 'give stamps', 'beri setem',
    'double tap', 'tap dua kali', 'void', 'batalkan jualan', 'remove', 'alih keluar', 'mistake',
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
          'Invite every customer at payment: "Tap your phone on the yellow stand to collect your free stamps!"',
          'When their request pops up on your counter screen, use Quick Bill for a 3-second approval (just key in total RM and pick Served by), OR switch to Full POS (Figure 01) to tap specific Catalogue items and apply vouchers.',
          'Always check three lines before pressing Checkout: total RM, Stamps (+1), and Served by (pick the staff who served them so commission is tracked).',
          'Tap Checkout — the customer immediately receives their stamp, points, and digital receipt.',
        ],
        ms: [
          'Pelawa setiap pelanggan semasa membayar: "Boleh tap telefon di stand kuning ini untuk kumpul setem percuma!"',
          'Apabila permintaan mereka muncul di skrin kaunter, guna Bayaran Pantas untuk kelulusan 3 saat (hanya masukkan jumlah RM dan pilih Dilayan oleh), ATAU buka Sistem POS (Rajah 01) untuk memilih item Katalog dan baucar.',
          'Sentiasa semak tiga perkara sebelum menekan Bayar: jumlah RM, Setem (+1), dan Dilayan oleh (pilih nama staf yang melayan supaya komisen direkod).',
          'Ketik Bayar — pelanggan terus menerima setem, mata, dan resit digital serta-merta.',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/pos-nfc-and-void-sales/en/01_pos_checkout.png',
            ms: '/guides/pos-nfc-and-void-sales/ms/01_pos_checkout.png',
          },
          figureNo: '01',
          caption: {
            en: 'Full POS screen: add catalogue items or an unlisted RM amount, check Stamps and Served by, then tap Checkout.',
            ms: 'Skrin Sistem POS: pilih item katalog atau jumlah RM tersuai, semak Setem dan Dilayan oleh, kemudian ketik Bayar.',
          },
          alt: {
            en: 'Risev Full POS screen showing voucher, stamps, served by, and checkout',
            ms: 'Skrin Sistem POS Risev memaparkan baucar, setem, dilayan oleh, dan bayar',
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
        en: 'Made a Mistake or Customer Tapped Twice? Fix It Safely',
        ms: 'Tersilap Rekod atau Pelanggan Tap Dua Kali? Betulkan Dengan Selamat',
      },
      duration: { en: '~30 sec', ms: '~30 saat' },
      path: {
        en: 'Customers → tap customer → Recent activity → Pencil icon → Void sale',
        ms: 'Pelanggan → ketik pelanggan → Aktiviti terkini → ikon pensel → Batalkan jualan',
      },
      instructions: {
        en: [
          'Open the Customers tab, find the customer, and open their Customer Detail card (Figure 04).',
          'To cancel ONE mistaken or duplicate sale: scroll to Recent activity, tap the pencil icon on that single row, and tap Void sale. Only that sale\'s stamps, points, and commission are reversed.',
          'To add or subtract stamps or points manually (e.g. customer forgot to tap yesterday): tap the Stamps or Points button near the top of their card and enter a short reason.',
        ],
        ms: [
          'Buka tab Pelanggan, cari nama pelanggan tersebut, dan buka kad Butiran Pelanggan mereka (Rajah 04).',
          'Untuk membatalkan SATU jualan tersilap atau berganda: tatal ke Aktiviti terkini, ketik ikon pensel pada baris itu sahaja, dan ketik Batalkan jualan. Setem, mata, dan komisen bagi satu jualan itu sahaja akan dibalikkan.',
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
  ],
  cheatSheet: {
    title: {
      en: 'Staff Counter Quick-Reference (Print & Stick Behind Counter)',
      ms: 'Panduan Ringkas Juruwang Kaunter (Cetak & Tampal di Kaunter)',
    },
    subtitle: {
      en: 'Hand this 4-step card to any new cashier on their first day.',
      ms: 'Serahkan kad 4 langkah ini kepada mana-mana juruwang baharu pada hari pertama bertugas.',
    },
    steps: {
      en: [
        {
          badge: '1 · TAP',
          title: 'Ask customer to tap yellow stand',
          detail: 'No NFC? Ask them to scan the QR sticker on the stand.',
        },
        {
          badge: '2 · APPROVE',
          title: 'Key in bill RM & pick "Served by"',
          detail: 'Double-check total RM & stamp count, then tap Confirm.',
        },
        {
          badge: '3 · VOUCHER',
          title: 'Tap center yellow QR button to scan',
          detail: 'Verify the reward name and tap Confirm Redemption.',
        },
        {
          badge: '4 · MISTAKE',
          title: 'Wrong amount or tapped twice?',
          detail: 'Open Customer → Pencil icon → Void sale. NEVER press Remove!',
        },
      ],
      ms: [
        {
          badge: '1 · TAP',
          title: 'Pelawa pelanggan tap stand kuning',
          detail: 'Tiada NFC? Minta mereka imbas pelekat QR pada stand.',
        },
        {
          badge: '2 · SAHKAN',
          title: 'Masukkan jumlah RM & pilih "Dilayan oleh"',
          detail: 'Semak jumlah RM & bilangan setem, kemudian tekan Sahkan.',
        },
        {
          badge: '3 · BAUCAR',
          title: 'Tekan butang QR kuning di tengah untuk imbas',
          detail: 'Semak nama ganjaran dan tekan Sahkan Tebusan.',
        },
        {
          badge: '4 · SILAP',
          title: 'Tersilap jumlah atau tap dua kali?',
          detail: 'Buka Pelanggan → Ikon pensel → Batalkan jualan. JANGAN tekan Alih keluar!',
        },
      ],
    },
  },
  checklistTitle: {
    en: 'Daily Counter Checklist',
    ms: 'Senarai Semak Kaunter Harian',
  },
  checklists: [
    {
      heading: { en: 'Opening Shift', ms: 'Buka Syif' },
      items: {
        en: [
          'Keep the counter phone/tablet logged in with NFC Claim Alerts on.',
          'Check the yellow stand is clean and right beside your QR payment stand.',
        ],
        ms: [
          'Pastikan telefon/tablet kaunter log masuk dengan Amaran Tuntutan NFC aktif.',
          'Pastikan stand kuning bersih dan diletakkan di sebelah kod QR bayaran.',
        ],
      },
    },
    {
      heading: { en: 'Closing Shift', ms: 'Tutup Syif' },
      items: {
        en: [
          'Review today\'s Transactions log and verify no pending taps were missed.',
          'Make sure every sale was credited to the right staff under Served by.',
        ],
        ms: [
          'Semak senarai Transaksi hari ini untuk pastikan tiada tap tertinggal.',
          'Pastikan setiap jualan dikreditkan kepada staf yang betul di bawah Dilayan oleh.',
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
      term: { en: 'Issue & Redeem', ms: 'Beri & Tebus' },
      definition: { en: 'Center yellow QR button for scanning vouchers & manual stamps', ms: 'Butang QR kuning di tengah untuk imbas baucar & beri setem manual' },
    },
    {
      term: { en: 'Void Sale', ms: 'Batalkan Jualan' },
      definition: { en: 'Safely cancel 1 mistaken transaction without deleting the customer', ms: 'Batalkan 1 transaksi tersilap dengan selamat tanpa membuang pelanggan' },
    },
  ],
  pdfFileName: {
    en: 'Risev-Guide-04-Daily-Counter-POS-EN.pdf',
    ms: 'Risev-Panduan-04-Kaunter-Harian-POS-BM.pdf',
  },
};
