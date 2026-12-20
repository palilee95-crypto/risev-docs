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
    en: 'Let customers book in-store appointments, door-to-door mobile services (with area transport fees), hotel or homestay rooms, or sports courts 24/7 from your Instagram bio or WhatsApp — with store-wide timing rules, live availability, and zero double-bookings.',
    ms: 'Benarkan pelanggan menempah janji temu di kedai, servis bergerak ke rumah (dengan caj pengangkutan ikut kawasan), bilik hotel/homestay, atau gelanggang sukan 24 jam melalui bio Instagram atau WhatsApp — lengkap dengan peraturan masa kedai, kekosongan langsung, dan sifar tempahan bertindih.',
  },
  readTime: {
    en: '9 min read',
    ms: '9 minit bacaan',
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
    'door to door',
    'door-to-door',
    'mobile service',
    'servis ke rumah',
    'car wash bergerak',
    'mobile detailing',
    'transport fee',
    'caj pengangkutan',
    'service area',
    'kawasan servis',
    'waze',
    'google maps',
    'timing rules',
    'peraturan masa',
    'advance notice',
    'notis awal',
    'cancellation cutoff',
    'had pembatalan',
    'buffer',
    'masa selang',
    'bulk apply',
    'festive',
    'musim perayaan',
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
    {
      stepNo: '05',
      label: { en: 'Door-to-Door Areas', ms: 'Kawasan Ke Rumah' },
      detail: { en: 'Address & transport fee by area', ms: 'Alamat & caj pengangkutan kawasan' },
    },
    {
      stepNo: '06',
      label: { en: 'Maps & Waze Crew', ms: 'Navigasi Waze & Maps' },
      detail: { en: '1-tap route & POS transport line', ms: 'Laluan 1-sentuh & caj di POS' },
    },
    {
      stepNo: '07',
      label: { en: 'Timing Rules', ms: 'Peraturan Masa' },
      detail: { en: '1-tap notice, cancel & buffer', ms: 'Notis, batal & selang 1-sentuh' },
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
        en: 'Every Risev shop automatically gets a clean, redesigned mobile booking storefront showing your cover photo, opening hours, Google rating, VIP loyalty card, and categorized menu/services — no app download required for customers (up to 30 bookings/month on Free; Unlimited on Risev Plus & PRO).',
        ms: 'Setiap kedai Risev mendapat halaman tempahan mudah alih rekaan baharu yang memaparkan gambar kedai, waktu operasi, rating Google, kad kesetiaan VIP, dan menu/servis mengikut kategori — pelanggan tidak perlu muat turun aplikasi (sehingga 30 tempahan/bulan pada Percuma; Tanpa Had pada Risev Plus & PRO).',
      },
      instructions: {
        en: [
          'Open Bookings from your Home screen and switch to the Booking Page tab.',
          'Make sure online booking is switched On and copy your shop link (for example: risev.app/b/yourshop). Need to publish existing POS items online? Tap Manage bookable items and switch between Online Booking and All items to turn any product or service on in seconds.',
          'Paste this link into your Instagram bio, TikTok profile, Facebook page, Google Maps listing, and WhatsApp auto-reply.',
          'Tip: Tap your own link once to preview exactly what customers see on their phone.',
        ],
        ms: [
          'Buka Tempahan dari skrin Utama dan tukar ke tab Halaman Tempahan.',
          'Pastikan tempahan dalam talian diaktifkan dan salin pautan kedai anda (contoh: risev.app/b/kedaiku). Perlu siarkan item POS sedia ada secara dalam talian? Ketik Urus item boleh tempah dan tukar antara Tempahan Online dan Semua item untuk mengaktifkan mana-mana produk atau servis dalam beberapa saat.',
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
          wide: true,
          caption: {
            en: 'Desktop Bookings Split View: Today’s gold KPI hero, monthly calendar, day agenda, Recent Appointments, and docked New Booking panel side by side.',
            ms: 'Paparan Belah Tempahan Desktop: kad KPI emas Hari Ini, kalendar bulanan, agenda harian, Tempahan Terkini, dan panel Tempahan Baharu sebelah-menyebelah.',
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
    {
      number: '05',
      title: {
        en: 'Set Up Door-to-Door Services & Retail Delivery / Postage Zones',
        ms: 'Tetapkan Servis Ke Rumah & Zon Penghantaran / Pos Runcit',
      },
      duration: { en: '3 minutes', ms: '3 minit' },
      path: {
        en: 'Bookings → Booking Page → Service Areas & Transport',
        ms: 'Tempahan → Halaman Tempahan → Kawasan Servis & Pengangkutan',
      },
      intro: {
        en: 'Run a mobile car wash, aircond service, home barber, makeup artist — or sell retail products like perfumes, cakes, or pet supplies with delivery or postage? Set your coverage zones and flat fees once, then let customers choose At Store / Self-Pickup or Delivery right at checkout.',
        ms: 'Menjalankan servis cuci kereta bergerak, aircond, gunting rambut ke rumah, jurusolek — atau menjual produk runcit seperti minyak wangi, kek, atau barangan haiwan peliharaan dengan penghantaran atau pos? Tetapkan zon liputan dan kadar caj tetap sekali sahaja, kemudian biarkan pelanggan pilih Di Kedai / Ambil Sendiri atau Penghantaran semasa pengesahan pesanan.',
      },
      instructions: {
        en: [
          'Open Bookings → Booking Page and expand Service Areas & Transport.',
          'Switch on Charge transport fee by area and add your coverage areas, postage zones, or distance tiers (for example: Shah Alam / Subang — RM15, Semenanjung Postage — RM8, Sabah & Sarawak — RM15). You can also tap Use sample tiers to fill 3 distance tiers in one tap, then press Save Service Areas.',
          'Next, open Catalogue, edit any service or retail product, expand Online Booking & Staff (or Online Booking & Rules for products), make sure Bookable online is switched on, and pick Location: choose At Customer Location (delivery / door-to-door only) or Store or Customer Location (lets customers choose Self-Pickup / At Store or Delivery / At Your Location at checkout).',
          'At checkout, customers choosing delivery or home service must pick their area/zone and enter their full address. Risev adds the fee once per order (even if they order multiple items) and verifies the fee on the server.',
        ],
        ms: [
          'Buka Tempahan → Halaman Tempahan dan kembangkan bahagian Kawasan Servis & Pengangkutan.',
          'Aktifkan Caj pengangkutan ikut kawasan dan masukkan kawasan liputan, zon pos, atau tahap jarak (contoh: Shah Alam / Subang — RM15, Pos Semenanjung — RM8, Sabah & Sarawak — RM15). Anda juga boleh tekan Guna contoh jarak untuk isi 3 tahap jarak terus, kemudian tekan Simpan Kawasan Servis.',
          'Seterusnya, buka Katalog, sunting mana-mana servis atau produk runcit, kembangkan Tempahan Dalam Talian & Staf (atau Tempahan Dalam Talian & Peraturan untuk produk), pastikan Boleh ditempah dalam talian diaktifkan, dan pilih Lokasi: pilih At Customer Location (penghantaran / ke rumah sahaja) atau Store or Customer Location (pelanggan boleh pilih Ambil Sendiri / Di Kedai atau Penghantaran / Di Lokasi Anda semasa pengesahan pesanan).',
          'Semasa pengesahan pesanan, pelanggan yang memilih penghantaran atau ke rumah wajib memilih kawasan/zon dan mengisi alamat penuh. Risev menambah caj sekali sahaja bagi setiap pesanan (walaupun lebih daripada satu item dipilih) dan mengesahkan jumlah di pelayan.',
        ],
      },
      callout: {
        kind: 'tip',
        title: {
          en: 'Works seamlessly with deposits & multi-service carts',
          ms: 'Berfungsi lancar bersama deposit & tempahan berbilang servis',
        },
        body: {
          en: 'Transport fees are charged once per trip — never doubled when a customer books 2 services together. If you turn on store percentage or full deposits, the transport fee is automatically included in the total.',
          ms: 'Caj pengangkutan dicaj sekali sahaja bagi setiap perjalanan — tidak digandakan walaupun pelanggan menempah 2 servis serentak. Jika anda aktifkan deposit peratusan atau penuh kedai, caj pengangkutan turut dikira secara automatik dalam jumlah keseluruhan.',
        },
      },
      figures: [
        {
          src: {
            en: '/guides/online-bookings-stays-courts/en/05a_service_areas_settings.png',
            ms: '/guides/online-bookings-stays-courts/ms/05a_service_areas_settings.png',
          },
          figureNo: '05A',
          caption: {
            en: 'Configure coverage areas or distance tiers and flat RM transport fees once in Booking Page settings.',
            ms: 'Tetapkan kawasan liputan atau jarak serta caj pengangkutan RM tetap sekali sahaja di tetapan Halaman Tempahan.',
          },
          alt: {
            en: 'Risev Service Areas and Transport Settings',
            ms: 'Tetapan Kawasan Servis dan Pengangkutan Risev',
          },
        },
        {
          src: {
            en: '/guides/online-bookings-stays-courts/en/05b_customer_door_to_door.png',
            ms: '/guides/online-bookings-stays-courts/ms/05b_customer_door_to_door.png',
          },
          figureNo: '05B',
          caption: {
            en: 'Customers switch between At Store and At Your Location, select their area, enter their address, and see the exact transport fee in Order Summary.',
            ms: 'Pelanggan memilih Di Kedai atau Di Lokasi Anda, pilih kawasan, isi alamat penuh, dan melihat caj pengangkutan tepat di Ringkasan Tempahan.',
          },
          alt: {
            en: 'Customer Door-to-Door Checkout with Area and Address',
            ms: 'Paparan Tempahan Ke Rumah Pelanggan dengan Kawasan dan Alamat',
          },
        },
      ],
    },
    {
      number: '06',
      title: {
        en: 'Navigate to Customer Locations with 1-Tap Google Maps & Waze',
        ms: 'Navigasi ke Lokasi Pelanggan dengan 1-Sentuh Google Maps & Waze',
      },
      duration: { en: '1 minute', ms: '1 minit' },
      path: {
        en: 'Bookings → Tap any Door-to-Door Booking',
        ms: 'Tempahan → Tekan mana-mana Tempahan Ke Rumah',
      },
      intro: {
        en: 'No more scrolling through WhatsApp chats to copy-paste house addresses. Every door-to-door booking stores the customer’s address, area, and transport fee right inside the Booking Detail drawer and digital pass.',
        ms: 'Tiada lagi pening mencari dan menyalin alamat rumah di WhatsApp. Setiap tempahan ke rumah menyimpan alamat pelanggan, kawasan, dan caj pengangkutan terus di dalam panel Butiran Tempahan dan pas digital.',
      },
      instructions: {
        en: [
          'Tap any upcoming door-to-door booking in Bookings to open its detail sheet.',
          'Check the itemized breakdown showing the service subtotal, transport fee line, and combined Total.',
          'Tap Google Maps or Waze inside the At Customer Location card to launch turn-by-turn navigation straight to the customer’s address.',
          'When you finish the job and check the booking out on POS, Risev automatically imports the transport fee line onto the bill (and excludes transport fees from staff percentage commission).',
        ],
        ms: [
          'Tekan mana-mana tempahan ke rumah di skrin Tempahan untuk membuka panel butiran.',
          'Semak pecahan harga yang memaparkan subjumlah servis, baris Caj Pengangkutan, dan Jumlah keseluruhan.',
          'Tekan Google Maps atau Waze di dalam kad Di Lokasi Pelanggan untuk terus membuka navigasi ke alamat pelanggan.',
          'Apabila tugasan selesai dan anda membuat bayaran di POS, Risev memasukkan baris caj pengangkutan secara automatik ke dalam bil (dan mengecualikan caj pengangkutan daripada kiraan komisen peratusan staf).',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/online-bookings-stays-courts/en/06_merchant_d2d_drawer.png',
            ms: '/guides/online-bookings-stays-courts/ms/06_merchant_d2d_drawer.png',
          },
          figureNo: '06',
          caption: {
            en: 'The merchant booking detail drawer shows the transport fee breakdown, full selectable address, and 1-tap Google Maps and Waze buttons.',
            ms: 'Panel butiran tempahan peniaga memaparkan pecahan caj pengangkutan, alamat penuh, dan butang 1-sentuh Google Maps serta Waze.',
          },
          alt: {
            en: 'Merchant Door-to-Door Booking Detail Drawer with Google Maps and Waze',
            ms: 'Panel Butiran Tempahan Ke Rumah dengan Butang Google Maps dan Waze',
          },
        },
      ],
    },
    {
      number: '07',
      title: {
        en: 'Set Store-Wide Timing Rules & Apply to All Services in One Tap',
        ms: 'Tetapkan Peraturan Masa Kedai & Guna pada Semua Servis dalam Satu Sentuhan',
      },
      duration: { en: '1 minute', ms: '1 minit' },
      path: {
        en: 'Bookings → Booking Page → Booking Timing Rules',
        ms: 'Tempahan → Halaman Tempahan → Peraturan Masa Tempahan',
      },
      intro: {
        en: 'Running 20 or 100 services in your catalogue? Instead of editing advance notice, cancellation cutoff, and slot buffer one service at a time, configure your store defaults once and apply them across every bookable service in a single tap — ideal for switching between normal days (e.g. 30 min notice) and festive seasons like Raya (e.g. 14–21 days).',
        ms: 'Ada 20 atau 100 servis dalam katalog anda? Daripada menyunting notis awal, had pembatalan, dan masa selang satu per satu, tetapkan peraturan kedai sekali sahaja dan gunakan pada semua servis yang boleh ditempah dengan satu sentuhan — sangat mudah untuk bertukar antara hari biasa (contoh: 30 minit) dan musim perayaan seperti Raya (contoh: 14–21 hari).',
      },
      instructions: {
        en: [
          'Open Bookings → Booking Page and expand Booking Timing Rules.',
          'Tap Advance booking notice, Cancellation cutoff, or Buffer between slots to adjust each rule using the − / + stepper (or type any number) and switch units between Min, Hours, and Days.',
          'Tap the yellow Save & Apply to All Services button to update your store defaults and every bookable service in your catalogue at once.',
          'Want to keep custom overrides on existing services? Tap Save as Default for New Services Only so only newly added services inherit these timing rules.',
        ],
        ms: [
          'Buka Tempahan → Halaman Tempahan dan kembangkan bahagian Peraturan Masa Tempahan.',
          'Tekan Notis tempahan awal, Had masa pembatalan, atau Masa selang antara slot untuk laraskan setiap peraturan menggunakan butang − / + (atau taip nombor) dan tukar unit antara Minit, Jam, dan Hari.',
          'Tekan butang kuning Simpan & Guna pada Semua Servis untuk mengemas kini tetapan kedai serta semua servis yang boleh ditempah dalam katalog anda serentak.',
          'Mahu kekalkan tetapan khas pada servis sedia ada? Tekan Simpan untuk Servis Baharu Sahaja supaya hanya servis yang baru ditambah mengikuti peraturan masa ini.',
        ],
      },
      callout: {
        kind: 'tip',
        title: {
          en: 'Customers only see bookable slots — even for 14-day festive windows',
          ms: 'Pelanggan hanya nampak slot yang sah — termasuk tempahan awal 14 hari musim perayaan',
        },
        body: {
          en: 'Your public booking page automatically hides slots inside your advance notice window. When you set multi-day festive notice (such as 7, 14, or 21 days), the calendar jumps straight to the earliest eligible date so customers never waste taps on unavailable days.',
          ms: 'Halaman tempahan awam anda menyembunyikan slot dalam tempoh notis awal secara automatik. Apabila anda menetapkan notis berbilang hari (seperti 7, 14, atau 21 hari), kalendar terus melompat ke tarikh terawal yang layak supaya pelanggan tidak membuang masa menekan hari yang tidak tersedia.',
        },
      },
      figures: [
        {
          src: {
            en: '/guides/online-bookings-stays-courts/en/07_booking_timing_rules.png',
            ms: '/guides/online-bookings-stays-courts/ms/07_booking_timing_rules.png',
          },
          figureNo: '07',
          caption: {
            en: 'Adjust Advance booking notice, Cancellation cutoff, and Buffer between slots in one place, then apply to your entire catalogue in one tap.',
            ms: 'Laraskan Notis tempahan awal, Had masa pembatalan, dan Masa selang antara slot di satu tempat, kemudian gunakan pada seluruh katalog dengan satu sentuhan.',
          },
          alt: {
            en: 'Risev Booking Timing Rules with Numeric Stepper, Unit Switcher, and Save & Apply to All Services',
            ms: 'Peraturan Masa Tempahan Risev dengan Pelaras Nombor, Unit Minit/Jam/Hari, dan Simpan & Guna pada Semua Servis',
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
          'For mobile/door-to-door services: Service Areas & Transport fees are saved and items are set to At Customer Location or Store or Customer Location',
          'Booking Timing Rules (advance notice, cancellation cutoff, buffer) are set and applied to your catalogue',
          'Upcoming public holidays or off-days are blocked on the calendar',
        ],
        ms: [
          'Waktu operasi kedai tepat di Sunting Profil Kedai',
          'Servis, bilik, atau gelanggang yang boleh ditempah telah ditambah di Katalog (Panduan 03)',
          'Untuk servis bergerak/ke rumah: Kawasan Servis & Pengangkutan disimpan dan item ditetapkan ke At Customer Location atau Store or Customer Location',
          'Peraturan Masa Tempahan (notis awal, had pembatalan, masa selang) ditetapkan dan digunakan pada katalog anda',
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
        en: 'Free accounts include up to 30 online bookings per month so you can start accepting bookings immediately. Upgrading to Risev Plus (RM 49/mo) or Risev PRO (RM 97/mo) unlocks unlimited online bookings every month.',
        ms: 'Akaun Percuma disertakan sehingga 30 tempahan dalam talian setiap bulan supaya anda boleh mula menerima tempahan serta-merta. Naik taraf ke Risev Plus (RM 49/bln) atau Risev PRO (RM 97/bln) membuka tempahan dalam talian tanpa had setiap bulan.',
      },
    },
    {
      question: {
        en: 'How does transport pricing work for door-to-door / mobile businesses?',
        ms: 'Bagaimana pengiraan caj pengangkutan berfungsi untuk servis bergerak / ke rumah?',
      },
      answer: {
        en: 'Set flat rates by area or distance tier (for example: Within 10 km RM15, 10–20 km RM25) once in Booking Page → Service Areas & Transport. When a customer selects At Your Location, they must choose their area and type their full address before confirming. The transport fee is added once per booking and carried into your POS bill automatically.',
        ms: 'Tetapkan kadar tetap ikut kawasan atau tahap jarak (contoh: Dalam 10 km RM15, 10–20 km RM25) sekali sahaja di Halaman Tempahan → Kawasan Servis & Pengangkutan. Apabila pelanggan memilih Di Lokasi Anda, mereka wajib pilih kawasan dan isi alamat penuh sebelum mengesahkan tempahan. Caj pengangkutan ditambah sekali bagi setiap tempahan dan dibawa ke bil POS secara automatik.',
      },
    },
    {
      question: {
        en: 'Can customers choose between coming to my shop or booking home service for the same package?',
        ms: 'Bolehkah pelanggan pilih sama ada datang ke kedai atau minta servis ke rumah untuk pakej yang sama?',
      },
      answer: {
        en: 'Yes! Edit the service in Catalogue and set its Location to Store or Customer Location. Customers will see an At Store vs At Your Location toggle at checkout — transport fees and address fields only appear when they choose At Your Location.',
        ms: 'Boleh! Sunting servis tersebut di Katalog dan tetapkan Lokasi kepada Store or Customer Location. Pelanggan akan nampak pilihan Di Kedai atau Di Lokasi Anda semasa tempahan — ruangan alamat dan caj pengangkutan hanya muncul apabila mereka pilih Di Lokasi Anda.',
      },
    },
    {
      question: {
        en: 'I have dozens of services — do I have to change advance booking notice one by one?',
        ms: 'Saya ada puluhan servis — adakah saya perlu ubah notis tempahan awal satu per satu?',
      },
      answer: {
        en: 'No! Open Bookings → Booking Page → Booking Timing Rules, set your advance notice (for example 30 min on normal days, or 14–21 days during festive seasons), cancellation cutoff, and buffer, then tap Save & Apply to All Services. Every bookable service updates in one tap, and you can still fine-tune individual items in Catalogue whenever needed.',
        ms: 'Tidak perlu! Buka Tempahan → Halaman Tempahan → Peraturan Masa Tempahan, tetapkan notis awal anda (contohnya 30 minit pada hari biasa, atau 14–21 hari ketika musim perayaan), had pembatalan, dan masa selang, kemudian tekan Simpan & Guna pada Semua Servis. Semua servis dikemas kini serentak dalam satu sentuhan, dan anda masih boleh melaras servis tertentu di Katalog bila-bila masa.',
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
    {
      term: { en: 'Service Area & Transport Fee', ms: 'Kawasan Servis & Caj Pengangkutan' },
      definition: {
        en: 'A flat travel charge configured by neighbourhood or distance tier, added once per door-to-door booking.',
        ms: 'Caj perjalanan tetap yang ditetapkan mengikut kawasan atau tahap jarak, ditambah sekali sahaja bagi setiap tempahan ke rumah.',
      },
    },
    {
      term: { en: 'Booking Timing Rules', ms: 'Peraturan Masa Tempahan' },
      definition: {
        en: 'Store-wide advance booking notice, cancellation cutoff, and slot buffer settings that can be applied across every bookable service in one tap.',
        ms: 'Tetapan notis tempahan awal, had pembatalan, dan masa selang peringkat kedai yang boleh digunakan pada semua servis dalam satu sentuhan.',
      },
    },
  ],
  pdfFileName: {
    en: 'Risev-Guide-06-Online-Bookings-EN.pdf',
    ms: 'Risev-Panduan-06-Tempahan-Online-BM.pdf',
  },
};
