import type { Playbook } from './types';

export const onlineBookingsGuide: Playbook = {
  order: 6,
  slug: 'online-bookings-guide',
  topic: 'bookings',
  kicker: {
    en: 'MERCHANT HANDBOOK · GUIDE 06',
    ms: 'BUKU PANDUAN PENIAGA · PANDUAN 06',
  },
  badge: {
    en: 'GUIDE 06 · ONLINE BOOKINGS',
    ms: 'PANDUAN 06 · TEMPAHAN DALAM TALIAN',
  },
  title: {
    en: 'Accept Online Bookings from Your Own Shop Link',
    ms: 'Terima Tempahan Dalam Talian Melalui Pautan Kedai Anda',
  },
  summary: {
    en: 'Let customers book appointments, hotel or homestay rooms, or sports courts 24/7 from your Instagram bio or WhatsApp — with live availability and zero double-bookings.',
    ms: 'Benarkan pelanggan menempah janji temu, bilik hotel/homestay, atau gelanggang sukan 24 jam melalui bio Instagram atau WhatsApp — dengan kekosongan langsung dan sifar tempahan bertindih.',
  },
  readTime: {
    en: '6 min read',
    ms: '6 minit bacaan',
  },
  icon: 'calendar',
  keywords: [
    'booking',
    'bookings',
    'tempahan',
    'appointment',
    'janji temu',
    'slot',
    'schedule',
    'jadual',
    'hotel',
    'homestay',
    'chalet',
    'room tape',
    'carta bilik',
    'court',
    'gelanggang',
    'futsal',
    'badminton',
    'pickleball',
    'block date',
    'sekat tarikh',
    'deposit',
    'link',
    'pautan',
  ],
  overview: [
    {
      stepNo: '01',
      label: { en: 'Share Shop Link', ms: 'Kongsi Pautan Kedai' },
      detail: { en: 'Your 24/7 booking page', ms: 'Halaman tempahan 24 jam anda' },
    },
    {
      stepNo: '02',
      label: { en: 'Manage Bookings', ms: 'Urus Tempahan' },
      detail: { en: 'Today, upcoming & walk-ins', ms: 'Hari ini, akan datang & walk-in' },
    },
    {
      stepNo: '03',
      label: { en: 'Room Tape & Grid', ms: 'Carta Bilik & Jadual' },
      detail: { en: 'Visual calendar for stays & staff', ms: 'Kalendar visual bilik & staf' },
    },
    {
      stepNo: '04',
      label: { en: 'Block Dates', ms: 'Sekat Tarikh' },
      detail: { en: 'Holidays, maintenance & closures', ms: 'Cuti umum, selenggara & tutup kedai' },
    },
  ],
  steps: [
    {
      number: '01',
      title: {
        en: 'Share Your Public Booking Link Everywhere',
        ms: 'Kongsi Pautan Tempahan Awam Anda di Mana-Mana',
      },
      duration: { en: '1 minute', ms: '1 minit' },
      path: {
        en: 'Home → Bookings → Booking Page',
        ms: 'Utama → Tempahan → Halaman Tempahan',
      },
      intro: {
        en: 'Every Risev shop automatically gets its own clean mobile booking page showing your cover photo, opening hours, Google rating, vouchers, and bookable items — no app download required for customers.',
        ms: 'Setiap kedai Risev mendapat halaman tempahan mudah alih sendiri yang memaparkan gambar kedai, waktu operasi, rating Google, baucar, dan senarai tempahan — pelanggan tidak perlu muat turun aplikasi.',
      },
      instructions: {
        en: [
          'Open Bookings from your Home screen and switch to the Booking Page tab.',
          'Make sure online booking is switched On and copy your shop link (for example: risev.app/b/yourshop).',
          'Paste this link into your Instagram bio, TikTok profile, Facebook page, Google Maps listing, and WhatsApp auto-reply.',
          'Tip: Tap your own link once to preview exactly what customers see on their phone.',
        ],
        ms: [
          'Buka Tempahan dari skrin Utama dan tukar ke tab Halaman Tempahan.',
          'Pastikan tempahan dalam talian diaktifkan dan salin pautan kedai anda (contoh: risev.app/b/kedaiku).',
          'Tampal pautan ini di bio Instagram, profil TikTok, halaman Facebook, Google Maps, dan balasan automatik WhatsApp anda.',
          'Tip: Tekan pautan anda sendiri sekali untuk melihat paparan sebenar di telefon pelanggan.',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/online-bookings-stays-courts/en/01_public_booking_page.png',
            ms: '/guides/online-bookings-stays-courts/ms/01_public_booking_page.png',
          },
          figureNo: '01',
          caption: {
            en: 'Customers see your shop banner, live hours, rating, loyalty stamps, and tap Book straight from their browser.',
            ms: 'Pelanggan melihat gambar kedai, waktu operasi, rating, setem kesetiaan, dan boleh terus tekan Tempah dari pelayar telefon.',
          },
          alt: {
            en: 'Risev Public Customer Booking Page',
            ms: 'Halaman Tempahan Awam Pelanggan Risev',
          },
        },
      ],
    },
    {
      number: '02',
      title: {
        en: 'Check Today’s Bookings & Add Walk-In Appointments',
        ms: 'Semak Tempahan Hari Ini & Tambah Tempahan Walk-In',
      },
      duration: { en: '2 minutes', ms: '2 minit' },
      path: {
        en: 'Home → Bookings → Appointments',
        ms: 'Utama → Tempahan → Tempahan',
      },
      intro: {
        en: 'See every booking in one tidy schedule. Filter by Today, Upcoming, Completed, or Cancelled, and record phone or WhatsApp bookings manually in seconds.',
        ms: 'Lihat semua tempahan dalam satu jadual kemas. Tapis mengikut Hari Ini, Akan Datang, Selesai, atau Dibatalkan, dan masukkan tempahan telefon atau WhatsApp secara manual dalam beberapa saat.',
      },
      instructions: {
        en: [
          'Open Bookings to see your live counters at the top: Today, Upcoming, and Completed.',
          'Tap any customer row to check details, contact the customer, mark them Completed, or check them out directly at POS.',
          'If a customer calls or messages on WhatsApp to reserve a slot, tap the yellow + New Booking button so that time slot is locked immediately for everyone else.',
        ],
        ms: [
          'Buka Tempahan untuk melihat bilangan langsung di bahagian atas: Hari Ini, Akan Datang, dan Selesai.',
          'Tekan mana-mana nama pelanggan untuk semak butiran, hubungi pelanggan, tandakan Selesai, atau terus bawa ke bayaran POS.',
          'Jika pelanggan menelefon atau menghantar WhatsApp untuk menempah slot, tekan butang kuning + Tempahan Baharu supaya slot tersebut terus dikunci daripada pelanggan lain.',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/online-bookings-stays-courts/en/02_bookings_console.png',
            ms: '/guides/online-bookings-stays-courts/ms/02_bookings_console.png',
          },
          figureNo: '02',
          caption: {
            en: 'The Bookings console lists today’s arrivals, amounts, and status pills in one place.',
            ms: 'Konsol Tempahan menyenaraikan ketibaan hari ini, jumlah bayaran, dan status tempahan di satu tempat.',
          },
          alt: {
            en: 'Risev Merchant Bookings Console',
            ms: 'Konsol Tempahan Peniaga Risev',
          },
        },
      ],
    },
    {
      number: '03',
      title: {
        en: 'Use Staff Grid & Room Tape Chart for Multi-Staff or Overnight Stays',
        ms: 'Guna Jadual Staf & Carta Bilik untuk Ramai Staf atau Penginapan',
      },
      duration: { en: '2 minutes', ms: '2 minit' },
      path: {
        en: 'Bookings → Switch between List · Staff Grid · Room Tape',
        ms: 'Tempahan → Tukar antara Senarai · Jadual Staf · Carta Bilik',
      },
      intro: {
        en: 'Switch views depending on your business type — barbershops and clinics love Staff Grid, while homestays, hotels, and chalets use Room Tape to see multi-night check-ins across every room.',
        ms: 'Tukar paparan mengikut jenis perniagaan anda — kedai gunting dan klinik gemarkan Jadual Staf, manakala homestay, hotel, dan chalet menggunakan Carta Bilik untuk memantau penginapan bermalam bagi setiap unit.',
      },
      instructions: {
        en: [
          'Tap List for a simple chronological checklist of today’s customers.',
          'Tap Staff Grid to see side-by-side columns for each barber, therapist, or court.',
          'Tap Room Tape (for hotels, homestays, and glamping) to view a 7-night, 14-night, or 30-night timeline showing which room numbers are occupied and how many units are still free.',
        ],
        ms: [
          'Tekan Senarai untuk semakan ringkas mengikut urutan masa pelanggan hari ini.',
          'Tekan Jadual Staf untuk melihat lajur bersebelahan bagi setiap tukang gunting, ahli terapi, atau gelanggang.',
          'Tekan Carta Bilik (untuk hotel, homestay, dan glamping) bagi paparan 7 malam, 14 malam, atau 30 malam yang menunjukkan bilik mana telah diisi dan baki unit kosong.',
        ],
      },
      callout: {
        kind: 'tip',
        title: { en: 'Works for hourly courts too', ms: 'Sesuai untuk gelanggang sukan juga' },
        body: {
          en: 'Running badminton, futsal, or pickleball courts? Add each court as a bookable item in Guide 03 and set hourly durations so players pick their exact court and time slot online.',
          ms: 'Menjalankan gelanggang badminton, futsal, atau pickleball? Tambah setiap gelanggang sebagai item dalam Panduan 03 dan tetapkan tempoh jam supaya pemain boleh pilih gelanggang dan masa sendiri secara dalam talian.',
        },
      },
      figures: [
        {
          src: {
            en: '/guides/online-bookings-stays-courts/en/03_room_tape_chart.png',
            ms: '/guides/online-bookings-stays-courts/ms/03_room_tape_chart.png',
          },
          figureNo: '03',
          caption: {
            en: 'Room Tape Chart shows every room and night clearly, highlighting Full days and remaining units.',
            ms: 'Carta Bilik memaparkan setiap bilik dan malam dengan jelas, termasuk hari Penuh dan baki unit kosong.',
          },
          alt: {
            en: 'Risev Room Tape Chart Calendar',
            ms: 'Kalendar Carta Bilik Risev',
          },
        },
      ],
    },
    {
      number: '04',
      title: {
        en: 'Block Holidays, Maintenance, or External Bookings',
        ms: 'Sekat Tarikh Cuti, Penyelenggaraan, atau Tempahan Luar',
      },
      duration: { en: '1 minute', ms: '1 minit' },
      path: {
        en: 'Bookings → Block',
        ms: 'Tempahan → Sekat (Block)',
      },
      intro: {
        en: 'Closing for Raya, repairing a room, or received a booking from Agoda/Airbnb? Block that date or hour in 5 seconds so nobody can accidentally double-book online.',
        ms: 'Tutup kedai sempena cuti perayaan, membaiki bilik, atau terima tempahan daripada Agoda/Airbnb? Sekat tarikh atau jam tersebut dalam 5 saat supaya tiada pelanggan tersilap menempah secara dalam talian.',
      },
      instructions: {
        en: [
          'Tap the Block button beside + New Booking.',
          'Choose What to Block: either Entire Store (Holiday / Closed) or a specific room, court, or service.',
          'Pick All Day or specific Hours, tap the dates on the calendar, and tap Block Selected Date(s).',
          'Those slots immediately disappear from your public booking page until you remove the block.',
        ],
        ms: [
          'Tekan butang Sekat (Block) di sebelah + Tempahan Baharu.',
          'Pilih Apa yang Hendak Disekat: sama ada Seluruh Kedai (Cuti / Tutup) atau bilik, gelanggang, atau servis tertentu sahaja.',
          'Pilih Sepanjang Hari atau Jam tertentu, tekan tarikh pada kalendar, dan tekan Sekat Tarikh Dipilih.',
          'Slot tersebut akan terus hilang daripada halaman tempahan awam sehingga anda membuang sekatan tersebut.',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/online-bookings-stays-courts/en/04_block_dates.png',
            ms: '/guides/online-bookings-stays-courts/ms/04_block_dates.png',
          },
          figureNo: '04',
          caption: {
            en: 'Block the whole shop for a holiday or pause a single room/court for maintenance in two taps.',
            ms: 'Sekat seluruh kedai untuk cuti atau tutup satu bilik/gelanggang sahaja untuk penyelenggaraan dengan dua sentuhan.',
          },
          alt: {
            en: 'Risev Block Dates and Hours Sheet',
            ms: 'Skrin Sekat Tarikh dan Masa Risev',
          },
        },
      ],
    },
  ],
  checklistTitle: {
    en: 'Online Booking Launch Checklist',
    ms: 'Senarai Semak Pelancaran Tempahan Online',
  },
  checklists: [
    {
      heading: { en: 'Before Sharing Your Link', ms: 'Sebelum Kongsi Pautan Anda' },
      items: {
        en: [
          'Store opening hours are accurate in Edit Store Profile',
          'Bookable services, rooms, or courts are added in Catalogue (Guide 03)',
          'Upcoming public holidays or off-days are blocked on the calendar',
        ],
        ms: [
          'Waktu operasi kedai tepat di Sunting Profil Kedai',
          'Servis, bilik, atau gelanggang yang boleh ditempah telah ditambah di Katalog (Panduan 03)',
          'Cuti umum atau hari tutup kedai akan datang telah disekat pada kalendar',
        ],
      },
    },
    {
      heading: { en: 'Get Your First Online Bookings', ms: 'Dapatkan Tempahan Online Pertama' },
      items: {
        en: [
          'Place your booking link in Instagram bio, TikTok bio, and Google Maps',
          'Set a WhatsApp Business auto-reply pointing customers to your booking link',
          'Do one test booking on your own phone to experience the customer flow',
        ],
        ms: [
          'Letakkan pautan tempahan di bio Instagram, bio TikTok, dan Google Maps',
          'Tetapkan balasan automatik WhatsApp Business yang menghala ke pautan tempahan anda',
          'Cuba buat satu tempahan ujian di telefon anda untuk merasai pengalaman pelanggan',
        ],
      },
    },
  ],
  faqs: [
    {
      question: {
        en: 'Do customers have to download an app to book?',
        ms: 'Adakah pelanggan perlu muat turun aplikasi untuk menempah?',
      },
      answer: {
        en: 'No! Your booking link opens directly inside Safari, Chrome, or the Instagram/WhatsApp browser — zero download friction.',
        ms: 'Tidak perlu! Pautan tempahan anda dibuka terus dalam Safari, Chrome, atau pelayar Instagram/WhatsApp tanpa perlu muat turun apa-apa.',
      },
    },
    {
      question: {
        en: 'How do I stop double-bookings if I also accept WhatsApp bookings?',
        ms: 'Macam mana nak elak tempahan bertindih jika saya juga terima tempahan melalui WhatsApp?',
      },
      answer: {
        en: 'Whenever someone books via WhatsApp or walk-in, tap + New Booking (or Block) right away. That immediately locks the time slot or room on your public page.',
        ms: 'Setiap kali pelanggan menempah melalui WhatsApp atau datang terus, segera tekan + Tempahan Baharu (atau Sekat). Slot masa atau bilik tersebut akan terus terkunci di halaman awam.',
      },
    },
    {
      question: {
        en: 'Can I turn off online bookings temporarily while keeping my loyalty card active?',
        ms: 'Bolehkah saya tutup tempahan online buat sementara sambil mengekalkan kad kesetiaan?',
      },
      answer: {
        en: 'Yes. Use the Booking Page toggle to pause online bookings anytime, or use Block Dates for specific holidays — your NFC stand and loyalty stamps keep working normally.',
        ms: 'Boleh. Gunakan suis di Halaman Tempahan untuk hentikan tempahan buat sementara, atau guna Sekat Tarikh untuk cuti tertentu — stand NFC dan setem kesetiaan anda terus berfungsi seperti biasa.',
      },
    },
    {
      question: {
        en: 'Is there a limit on how many bookings I can accept?',
        ms: 'Adakah had bagi bilangan tempahan yang boleh saya terima?',
      },
      answer: {
        en: 'You can try online bookings right away on your shop account, and upgrading to Risev PRO unlocks unlimited online bookings every month.',
        ms: 'Anda boleh cuba tempahan dalam talian terus pada akaun kedai anda, dan naik taraf ke Risev PRO membuka tempahan dalam talian tanpa had setiap bulan.',
      },
    },
  ],
  glossary: [
    {
      term: { en: 'Booking Link', ms: 'Pautan Tempahan' },
      definition: {
        en: 'Your shop’s personal web address where customers view availability and book slots 24/7.',
        ms: 'Alamat web khas kedai anda di mana pelanggan boleh melihat kekosongan dan menempah slot 24 jam.',
      },
    },
    {
      term: { en: 'Room Tape Chart', ms: 'Carta Bilik' },
      definition: {
        en: 'A horizontal multi-night calendar showing every room/unit row across 7, 14, or 30 days.',
        ms: 'Kalendar mendatar berbilang malam yang memaparkan setiap bilik atau unit untuk 7, 14, atau 30 hari.',
      },
    },
    {
      term: { en: 'Staff Grid', ms: 'Jadual Staf' },
      definition: {
        en: 'A side-by-side daily schedule showing each staff member’s or court’s booked slots.',
        ms: 'Jadual harian bersebelahan yang memaparkan slot tempahan bagi setiap staf atau gelanggang.',
      },
    },
    {
      term: { en: 'Date Block', ms: 'Sekatan Tarikh' },
      definition: {
        en: 'A manual pause that hides a day, hour, or specific room from online booking.',
        ms: 'Sekatan manual untuk menyembunyikan hari, jam, atau bilik tertentu daripada tempahan dalam talian.',
      },
    },
  ],
  pdfFileName: {
    en: 'Risev-Guide-06-Online-Bookings-EN.pdf',
    ms: 'Risev-Panduan-06-Tempahan-Online-BM.pdf',
  },
};
