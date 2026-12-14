import type { Playbook } from './types';

export const kitchenDisplayKds: Playbook = {
  slug: 'kitchen-display-kds',
  topic: 'counter-pos',
  edition: {
    en: 'F&B & Cafe Edition',
    ms: 'Edisi F&B & Kafe',
  },
  nextUpdateBanner: {
    en: {
      badge: 'Next Update',
      title: 'Coming in the Next Risev Update',
      body: 'Kitchen Display System (KDS), Online Booking -> KDS Auto-Fire, and the Live Customer Kitchen Tracker are launching in our upcoming release. Use this preview guide to plan your stations, tablets, and menu routing ahead of launch.',
    },
    ms: {
      badge: 'Kemas Kini Seterusnya',
      title: 'Akan Datang dalam Kemas Kini Risev Seterusnya',
      body: 'Sistem Paparan Dapur (KDS), Hantaran Automatik Tempahan -> KDS, dan Penjejak Dapur Pelanggan secara langsung akan dilancarkan dalam kemas kini akan datang. Gunakan panduan awal ini untuk merancang stesen, tablet, dan laluan menu kedai anda.',
    },
  },
  kicker: {
    en: 'SPECIALTY GUIDE · F&B KITCHEN DISPLAY (KDS) · NEXT UPDATE',
    ms: 'PANDUAN KHAS · PAPARAN DAPUR F&B (KDS) · KEMAS KINI SETERUSNYA',
  },
  badge: {
    en: 'KITCHEN DISPLAY (KDS)',
    ms: 'PAPARAN DAPUR (KDS)',
  },
  title: {
    en: 'Kitchen Display System (KDS): Live Tickets, Multi-Station Routing, Booking Auto-Fire & Customer Order Tracker',
    ms: 'Sistem Paparan Dapur (KDS): Tiket Langsung, Laluan Stesen, Hantaran Tempahan & Penjejak Pesanan Pelanggan',
  },
  summary: {
    en: 'Replace paper kitchen chits with a live multi-station Kitchen Display screen. Route mains, drinks, and desserts automatically to separate iPads or tablets, share one daily order queue across POS walk-ins, Open Tickets, and Online Bookings, and let customers track their order live from In Kitchen Queue -> Preparing -> Ready for Pickup.',
    ms: 'Gantikan kertas pesanan dapur dengan skrin Paparan Dapur (KDS) secara langsung. Agihkan hidangan utama, minuman, dan pencuci mulut secara automatik ke tablet atau iPad berasingan, kongsi satu giliran nombor pesanan harian untuk POS, Tiket Terbuka, dan Tempahan Dalam Talian, serta benarkan pelanggan memantau status pesanan mereka daripada Giliran Dapur -> Sedang Disediakan -> Sedia untuk Diambil.',
  },
  readTime: {
    en: '7 min read',
    ms: '7 min bacaan',
  },
  icon: 'chef-hat',
  keywords: [
    'kds', 'kitchen display', 'paparan dapur', 'dapur', 'kitchen', 'station', 'stesen',
    'main kitchen', 'beverage station', 'dessert station', 'ipad', 'tablet', 'pairing code',
    'kod gandingan', 'kanban', 'grid', 'sla', 'timer', 'pemasa', 'order ready', 'pesanan sedia',
    'preparing', 'sedang disediakan', 'booking kds', 'tempahan dapur', 'auto-fire',
    'customer tracker', 'penjejak pesanan', 'next update', 'kemas kini seterusnya',
  ],
  overview: [
    {
      stepNo: '01',
      label: { en: 'Enable KDS', ms: 'Aktifkan KDS' },
      detail: { en: 'Turn on in POS Settings', ms: 'Hidupkan di Tetapan POS' },
    },
    {
      stepNo: '02',
      label: { en: 'Stations & Routing', ms: 'Stesen & Laluan' },
      detail: { en: 'Split food, drinks & desserts', ms: 'Asingkan makanan & minuman' },
    },
    {
      stepNo: '03',
      label: { en: 'Pair Kitchen Screens', ms: 'Gandingkan Tablet' },
      detail: { en: '6-digit code at risev.app/kds', ms: 'Kod 6 digit di risev.app/kds' },
    },
    {
      stepNo: '04',
      label: { en: 'Run Live Board', ms: 'Urus Papan Langsung' },
      detail: { en: 'Kanban, timers & item ticks', ms: 'Kanban, pemasa & tanda item' },
    },
    {
      stepNo: '05',
      label: { en: 'Booking -> KDS', ms: 'Tempahan -> KDS' },
      detail: { en: 'Auto-fire before slot + Arrival', ms: 'Hantar awal + apabila Tiba' },
    },
    {
      stepNo: '06',
      label: { en: 'Customer Tracker', ms: 'Penjejak Pelanggan' },
      detail: { en: 'Live Preparing bar & Ready push', ms: 'Status langsung & notifikasi' },
    },
  ],
  steps: [
    {
      number: '01',
      title: {
        en: 'Turn On Kitchen Display (KDS) & Configure Order Workflow',
        ms: 'Aktifkan Paparan Dapur (KDS) & Tetapkan Aliran Pesanan',
      },
      duration: { en: '2 mins (Owner)', ms: '2 minit (Pemilik)' },
      path: {
        en: 'POS Management -> Settings -> Kitchen Display (KDS) -> Open Kitchen Display -> Kitchen Settings',
        ms: 'Pengurusan POS -> Tetapan -> Paparan Dapur (KDS) -> Buka Paparan Dapur -> Tetapan Dapur',
      },
      intro: {
        en: 'Once enabled, a Kitchen Display shortcut appears directly in your desktop sidebar for 1-click access.',
        ms: 'Sebaik sahaja diaktifkan, pintasan Paparan Dapur akan muncul terus di bar sisi desktop anda untuk akses 1 klik.',
      },
      instructions: {
        en: [
          'Open POS Management -> Settings -> Kitchen Display (KDS), switch Kitchen Display ON (auto-saved), then tap Open Kitchen Display -> Kitchen Settings.',
          'Under General -> Order Workflow, configure toggles to match your kitchen: Auto receive orders (sends POS sales and Open Tickets straight to KDS), Require manual start (places new tickets in New Orders until a chef taps Start preparing), Item-level completion (lets staff tick off individual dishes), and Notify when order is ready (pops a Ready banner on the cashier POS).',
          'Open Timers & Alerts to set your SLA warning and overdue thresholds (default: amber warning at 5 mins, red overdue at 10 mins), then open Display & Sound to pick your alert chime tone and volume.',
          'Tap Save changes — your store is now ready for live kitchen tickets (Figures 01 & 02).',
        ],
        ms: [
          'Buka Pengurusan POS -> Tetapan -> Paparan Dapur (KDS), hidupkan suis Paparan Dapur (disimpan automatik), kemudian ketik Buka Paparan Dapur -> Tetapan Dapur.',
          'Di bawah Umum -> Aliran Pesanan, tetapkan suis mengikut gaya dapur anda: Terima pesanan secara automatik (menghantar jualan POS dan Tiket Terbuka terus ke KDS), Perlu mula secara manual (tiket baharu masuk ke Pesanan Baharu sehingga tukang masak menekan Mula sediakan), Penandaan mengikut item (membolehkan staf menanda setiap hidangan), dan Maklumkan apabila pesanan sedia (memaparkan sepanduk Sedia di skrin POS juruwang).',
          'Buka Pemasa & Amaran untuk menetapkan had amaran dan lewat SLA (lalai: kuning amaran pada 5 minit, merah lewat pada 10 minit), kemudian buka Paparan & Bunyi untuk memilih nada bunyi amaran dan tahap kelantangan.',
          'Ketik Simpan perubahan — kedai anda kini sedia menerima tiket dapur secara langsung (Rajah 01 & 02).',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/kitchen-display-kds/en/01_pos_settings_kds.png',
            ms: '/guides/kitchen-display-kds/ms/01_pos_settings_kds.png',
          },
          figureNo: '01',
          caption: {
            en: 'Manage POS -> Settings -> Kitchen Display (KDS): switch KDS ON, tap Open Kitchen Display, or generate a quick iPad pairing code.',
            ms: 'Urus POS -> Tetapan -> Paparan Dapur (KDS): hidupkan suis KDS, ketik Buka Paparan Dapur, atau jana kod pautan iPad pantas.',
          },
          alt: {
            en: 'Risev Manage POS Settings modal showing Enable Kitchen Display System toggled on with Open Kitchen Display and Generate iPad Pairing Code buttons',
            ms: 'Modal Tetapan Urus POS Risev memaparkan suis Aktifkan Sistem Paparan Dapur yang dihidupkan bersama butang Buka Paparan Dapur dan Jana Kod Pautan iPad',
          },
        },
        {
          src: {
            en: '/guides/kitchen-display-kds/en/02_kds_kitchen_settings.png',
            ms: '/guides/kitchen-display-kds/ms/02_kds_kitchen_settings.png',
          },
          figureNo: '02',
          caption: {
            en: 'Kitchen settings -> General: configure Order Workflow switches and Online Bookings Auto-Fire with your preferred prep lead time (10m–60m).',
            ms: 'Tetapan dapur -> Umum: tetapkan suis Aliran Pesanan dan Hantar Tempahan Automatik Sebelum Waktu dengan pilihan masa persediaan awal (10m–60m).',
          },
          alt: {
            en: 'Risev Kitchen settings General tab showing Order Workflow toggles and Online Bookings auto-fire with prep lead time chips from 10m to 60m before slot',
            ms: 'Tab Umum Tetapan Dapur Risev memaparkan suis aliran pesanan dan Hantar tempahan automatik sebelum waktu dengan pilihan masa persediaan awal 10m hingga 60m',
          },
        },
      ],
      callout: {
        kind: 'tip',
        title: {
          en: 'Works seamlessly with Open Tickets',
          ms: 'Berfungsi serentak dengan Tiket Terbuka',
        },
        body: {
          en: 'When a waiter saves a table order (e.g. Table 5) as an Open Ticket, it fires straight to KDS immediately. If the table orders extra drinks 15 minutes later, only the newly added items are sent as a clean add-on ticket — nothing gets cooked twice.',
          ms: 'Apabila pelayan menyimpan pesanan meja (cth. Meja 5) sebagai Tiket Terbuka, pesanan terus dihantar ke KDS. Jika meja itu menambah minuman 15 minit kemudian, hanya item tambahan baharu sahaja dihantar sebagai tiket tambahan — tiada hidangan dimasak dua kali.',
        },
      },
    },
    {
      number: '02',
      title: {
        en: 'Set Up Kitchen Stations & Automatic Menu Routing',
        ms: 'Tetapkan Stesen Dapur & Laluan Menu Automatik',
      },
      duration: { en: '3 mins', ms: '3 minit' },
      path: {
        en: 'KDS -> Settings -> Kitchen Stations & Order Routing',
        ms: 'KDS -> Tetapan -> Stesen Dapur & Haluan Pesanan',
      },
      intro: {
        en: 'Every store starts with three ready-to-use stations: Main Kitchen, Beverage Station, and Dessert Station. Free stores include up to 3 stations (rename the defaults as needed); Risev PRO unlocks unlimited custom stations like Grill or Pastry.',
        ms: 'Setiap kedai bermula dengan tiga stesen sedia guna: Dapur Utama, Stesen Minuman, dan Stesen Pencuci Mulut. Pelan Percuma menyertakan sehingga 3 stesen (tukar nama stesen lalai mengikut keperluan); Risev PRO membuka stesen tambahan tanpa had seperti Panggang atau Pastri.',
      },
      instructions: {
        en: [
          'Open KDS Settings -> Kitchen Stations (Figure 03) to review, rename, or add stations (up to 3 on Free, unlimited on PRO), choose each station icon, and mark one station as your Default fallback.',
          'Switch to the Order Routing tab -> By Category and map each Catalogue category (e.g. Mains & Grill -> Main Kitchen, Beverages -> Beverage Station, Desserts -> Dessert Station).',
          'Need an exception for one dish? Switch to Per-Item Override to route a single menu item to a specific station regardless of its category.',
          'Routing precedence is always: Per-Item Override -> Category Rule -> Default Station, so no dish is ever lost.',
        ],
        ms: [
          'Buka Tetapan KDS -> Stesen Dapur (Rajah 03) untuk menyemak, menukar nama, atau menambah stesen (sehingga 3 untuk Percuma, tanpa had untuk PRO), memilih ikon stesen, dan menandakan satu stesen sebagai stesen lalai.',
          'Tukar ke tab Haluan Pesanan -> Mengikut Kategori dan padankan setiap kategori Katalog (cth. Hidangan Utama & Panggang -> Dapur Utama, Minuman -> Stesen Minuman, Pencuci Mulut -> Stesen Pencuci Mulut).',
          'Perlukan pengecualian untuk satu menu? Tukar ke Pilihan Mengikut Item untuk menghantar satu hidangan khusus ke stesen tertentu tanpa mengira kategorinya.',
          'Keutamaan haluan sentiasa: Pilihan Mengikut Item -> Peraturan Kategori -> Stesen Lalai, jadi tiada pesanan yang tercicir.',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/kitchen-display-kds/en/03_kds_stations.png',
            ms: '/guides/kitchen-display-kds/ms/03_kds_stations.png',
          },
          figureNo: '03',
          caption: {
            en: 'Kitchen settings -> Kitchen stations: Main Kitchen (Default), Beverage Station, and Dessert Station ready out of the box, with + Add station for extra stations on PRO.',
            ms: 'Tetapan dapur -> Stesen dapur: Dapur Utama (Lalai), Stesen Minuman, dan Stesen Pencuci Mulut tersedia terus, bersama + Tambah stesen untuk stesen tambahan di PRO.',
          },
          alt: {
            en: 'Risev Kitchen stations list showing Main Kitchen marked Default, Beverage Station, and Dessert Station with edit and delete controls',
            ms: 'Senarai Stesen dapur Risev memaparkan Main Kitchen bertanda Lalai, Beverage Station, dan Dessert Station dengan butang sunting dan padam',
          },
        },
      ],
      table: {
        title: {
          en: 'Example Restaurant Station Routing',
          ms: 'Contoh Laluan Stesen Restoran',
        },
        textColumns: true,
        headers: {
          en: ['Catalogue Category', 'Target KDS Station', 'What the Screen Sees'],
          ms: ['Kategori Katalog', 'Stesen KDS Sasaran', 'Apa yang Dipaparkan di Skrin'],
        },
        rows: {
          en: [
            { cells: ['Mains, Grill & Sides', 'Main Kitchen (Default)', 'Hot food lines + spice/doneness modifiers & notes'] },
            { cells: ['Beverages', 'Beverage Station', 'Coffee, tea & juices + ice/sugar options & add-ons'] },
            { cells: ['Desserts', 'Dessert Station', 'Cakes, waffles & cendol + scoop/plating notes'] },
            { cells: ['All Stations / Expeditor', 'Pass / Counter Screen', 'Full ticket overview + Ready-to-serve bump queue'] },
          ],
          ms: [
            { cells: ['Hidangan Utama, Panggang & Sampingan', 'Dapur Utama (Lalai)', 'Hidangan panas + tahap pedas/masakan & nota'] },
            { cells: ['Minuman', 'Stesen Minuman', 'Kopi, teh & jus + pilihan ais/gula & tambahan'] },
            { cells: ['Pencuci Mulut', 'Stesen Pencuci Mulut', 'Kek, wafel & cendol + pilihan aiskrim & nota'] },
            { cells: ['Semua Stesen / Ekspeditor', 'Skrin Kaunter / Pass', 'Paparan penuh tiket + giliran sedia dihidang'] },
          ],
        },
      },
    },
    {
      number: '03',
      title: {
        en: 'Pair Dedicated Kitchen Tablets or iPads (No Staff Login Needed)',
        ms: 'Gandingkan Tablet atau iPad Dapur Khas (Tanpa Log Masuk Staf)',
      },
      duration: { en: '1 min per screen', ms: '1 minit setiap skrin' },
      path: {
        en: 'KDS Settings -> Devices -> Generate 6-digit code',
        ms: 'Tetapan KDS -> Peranti -> Jana kod 6 digit',
      },
      instructions: {
        en: [
          'As the store owner, open KDS Settings -> Devices (Figure 04), enter a screen name (e.g. "Barista iPad"), pick its default station (e.g. Beverage Station), and tap Generate 6-digit code.',
          'On the kitchen iPad or Android tablet, open a browser to risev.app/kds and type the 6-digit code (codes expire after 15 minutes for security).',
          'The tablet locks straight into a clean full-screen Kitchen Display with Keep Screen Awake enabled — kitchen staff never need your Risev password.',
          'Need to remove an old tablet? Tap Revoke in KDS Settings -> Devices to disconnect it remotely in one click.',
        ],
        ms: [
          'Sebagai pemilik kedai, buka Tetapan KDS -> Peranti (Rajah 04), masukkan nama skrin (cth. "iPad Barista"), pilih stesen lalainya (cth. Stesen Minuman), dan ketik Jana kod 6 digit.',
          'Pada iPad atau tablet Android di dapur, buka pelayar ke risev.app/kds dan masukkan kod 6 digit tersebut (kod tamat tempoh selepas 15 minit demi keselamatan).',
          'Tablet terus masuk ke mod Paparan Dapur skrin penuh dengan ciri Kekalkan Skrin Menyala — staf dapur tidak perlu kata laluan akaun Risev anda.',
          'Perlu menanggalkan tablet lama? Ketik Putuskan di Tetapan KDS -> Peranti untuk memutuskan sambungannya dari jauh dengan satu klik.',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/kitchen-display-kds/en/04_kds_paired_screens.png',
            ms: '/guides/kitchen-display-kds/ms/04_kds_paired_screens.png',
          },
          figureNo: '04',
          caption: {
            en: 'Kitchen settings -> Devices: copy the /kds pairing link, generate a 6-digit code for a named station screen, or revoke any connected iPad remotely.',
            ms: 'Tetapan dapur -> Peranti: salin pautan /kds, jana kod 6 digit untuk skrin stesen tertentu, atau putuskan sambungan mana-mana iPad dapur dari jauh.',
          },
          alt: {
            en: 'Risev KDS Paired devices tab showing 1 of 1 paired device used on Free plan, Copy /kds link button, Generate 6-digit code form, and connected Kitchen iPad 01 with Revoke button',
            ms: 'Tab Peranti dipautkan KDS Risev memaparkan kuota 1 daripada 1 peranti Pelan Percuma, butang Salin pautan /kds, borang Jana kod 6 digit, dan Kitchen iPad 01 berstatus Disambungkan dengan butang Putuskan',
          },
        },
      ],
      notes: {
        en: [
          {
            lead: 'Plan allowance:',
            text: 'Free stores include up to 3 kitchen stations and 1 paired KDS device (plus unlimited in-app KDS access from the merchant dashboard). Risev PRO unlocks unlimited stations and paired kitchen screens across all outlets.',
          },
        ],
        ms: [
          {
            lead: 'Had pelan:',
            text: 'Pelan Percuma menyertakan sehingga 3 stesen dapur dan 1 peranti KDS terganding (serta akses KDS tanpa had melalui papan pemuka peniaga). Risev PRO membuka stesen dan skrin dapur terganding tanpa had untuk semua cawangan.',
          },
        ],
      },
    },
    {
      number: '04',
      title: {
        en: 'Run Live Kitchen Orders, Item Ticks & Order History',
        ms: 'Urus Pesanan Dapur Langsung, Tanda Item & Rekod Pesanan',
      },
      duration: { en: 'Daily service', ms: 'Operasi harian' },
      path: {
        en: 'Sidebar -> Kitchen Display (or risev.app/kds)',
        ms: 'Bar Sisi -> Paparan Dapur (atau risev.app/kds)',
      },
      instructions: {
        en: [
          'New tickets appear in the New Orders column (Figure 05) with a sound chime, order number (#1001+), table or order type label, modifiers (e.g. Less Ice, Extra Pedas), and special notes.',
          'Tap Start Preparing to move the ticket to Preparing. Chefs can tap individual item checkboxes as dishes finish — once all items across all stations are ticked, the ticket rolls up to Ready automatically.',
          'Tap Mark Served (dine-in) or Mark Collected (takeaway/pickup) to clear the ticket into Order History and update your live Average Prep Time KPI.',
          'Made an accidental bump? Open Order History, find the ticket, and tap Recall Order to bring it straight back to Preparing.',
        ],
        ms: [
          'Tiket baharu muncul dalam lajur Pesanan Baharu (Rajah 05) bersama bunyi amaran, nombor pesanan (#1001+), label meja atau jenis pesanan, pilihan tambahan (cth. Kurang Ais, Ekstra Pedas), dan nota khas.',
          'Ketik Mula sediakan untuk memindahkan tiket ke Menyediakan. Tukang masak boleh menanda kotak semak bagi setiap hidangan yang siap — apabila semua item di semua stesen ditanda, tiket bergerak ke Sedia secara automatik.',
          'Ketik Tanda dihidang (makan di sini) atau Tanda diambil (bawa pulang/ambil sendiri) untuk mengosongkan tiket ke Rekod Pesanan dan mengemas kini KPI Purata Masa Penyediaan.',
          'Tersilap tekan selesai? Buka Rekod Pesanan, cari tiket tersebut, dan ketik Panggil Semula Pesanan untuk mengembalikannya ke Menyediakan.',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/kitchen-display-kds/en/05_kds_live_board.png',
            ms: '/guides/kitchen-display-kds/ms/05_kds_live_board.png',
          },
          figureNo: '05',
          wide: true,
          caption: {
            en: 'Live Kitchen Display Board (landscape): New Orders, Preparing, and Ready columns with live SLA timers, per-item completion ticks, Booking badge (#104 · 08:30 PM), and Average Prep KPI.',
            ms: 'Papan Paparan Dapur Langsung (landskap): lajur Pesanan Baharu, Menyediakan, dan Sedia bersama pemasa SLA langsung, tanda semak setiap item, lencana Tempahan (#104 · 08:30 PM), dan KPI Purata Penyediaan.',
          },
          alt: {
            en: 'Risev Live Kitchen Display board in landscape view showing New orders (#103 Takeaway), Preparing (#102 Table 5 and #104 Booking 08:30 PM), and Ready (#101 Table 2) with live elapsed timers and Average prep 04m 46s',
            ms: 'Papan Paparan Dapur Langsung Risev dalam paparan landskap memaparkan Pesanan baharu (#103 Takeaway), Menyediakan (#102 Table 5 dan #104 Tempahan 08:30 PM), dan Sedia (#101 Table 2) dengan pemasa langsung dan Purata penyediaan 04m 46s',
          },
        },
      ],
    },
    {
      number: '05',
      title: {
        en: 'Connect Online Bookings to KDS (Auto-Fire, Arrival & Shared Queue)',
        ms: 'Sambungkan Tempahan Dalam Talian ke KDS (Hantar Awal, Tiba & Giliran Sama)',
      },
      duration: { en: '2 mins setup', ms: '2 minit tetapan' },
      path: {
        en: 'KDS Settings -> General -> Online Bookings',
        ms: 'Tetapan KDS -> Umum -> Tempahan Dalam Talian',
      },
      intro: {
        en: 'Accept food pre-orders and scheduled pickup slots through your Risev Booking page without flooding the kitchen hours too early.',
        ms: 'Terima pra-pesanan makanan dan slot pengambilan berjadual melalui halaman Tempahan Risev tanpa memenuhkan skrin dapur terlalu awal.',
      },
      instructions: {
        en: [
          'In KDS Settings -> General -> Online Bookings, keep Auto-fire bookings before slot ON and choose your prep lead time (10m, 15m, 20m default, 30m, 45m, or 60m before the booking time).',
          'Keep Send to kitchen on arrival ON so if a customer arrives early and staff taps Arrived, their order fires to KDS immediately. Staff can also check live KDS status or tap Send to Kitchen anytime inside the Booking Detail Drawer (Figure 06).',
          'Order numbers are shared in one daily per-branch queue with POS walk-ins and allocated at fire time: e.g. if an 11:00 PM booking auto-fires at 10:40 PM as #1004, the next walk-in customer at 10:41 PM automatically gets #1005.',
          'Full lifecycle sync keeps the kitchen accurate: unpaid pending-deposit bookings and item-less table reservations are never cooked prematurely; cancelling or marking No-Show auto-cancels the KDS ticket; checking out the booking at POS links the existing KDS ticket without duplicating (only newly added extra items fire).',
        ],
        ms: [
          'Di Tetapan KDS -> Umum -> Tempahan Dalam Talian, kekalkan Hantar tempahan automatik sebelum waktu hidup dan pilih masa persediaan awal (10m, 15m, lalai 20m, 30m, 45m, atau 60m sebelum waktu tempahan).',
          'Kekalkan Hantar ke dapur apabila tiba hidup supaya jika pelanggan tiba lebih awal dan staf menanda Tiba, pesanan terus masuk ke KDS. Staf juga boleh menyemak status KDS langsung atau menekan Hantar ke Dapur pada bila-bila masa dalam panel butiran tempahan (Rajah 06).',
          'Nombor pesanan berkongsi satu giliran harian mengikut cawangan bersama pelanggan walk-in POS dan diagihkan ketika dihantar ke dapur: cth. jika tempahan 11:00 malam masuk ke dapur pada 10:40 malam sebagai #1004, pelanggan walk-in seterusnya pada 10:41 malam akan mendapat #1005.',
          'Penyegerakan penuh memastikan dapur sentiasa tepat: tempahan deposit belum disahkan dan tempahan meja tanpa makanan tidak dihantar awal; pembatalan atau tidak hadir akan membatalkan tiket KDS secara automatik; pembayaran tempahan di POS memautkan tiket KDS sedia ada tanpa duplikasi (hanya item tambahan baharu dihantar).',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/kitchen-display-kds/en/06_booking_detail_kds.png',
            ms: '/guides/kitchen-display-kds/ms/06_booking_detail_kds.png',
          },
          figureNo: '06',
          caption: {
            en: 'Bookings -> Booking Detail Drawer: booked dishes and notes appear alongside a live Kitchen Display status card (Preparing in kitchen #104) or a 1-tap Send to Kitchen button before firing.',
            ms: 'Tempahan -> Butiran Tempahan: hidangan dan nota tempahan dipaparkan bersama kad status Paparan Dapur langsung (Sedang disediakan di dapur #104) atau butang 1-ketikan Hantar ke Dapur sebelum dihantar.',
          },
          alt: {
            en: 'Risev Merchant Booking Detail Drawer for Aiman Hakim showing pre-ordered food items and the Kitchen Display card with Preparing in kitchen status and blue #104 order badge',
            ms: 'Panel Butiran Tempahan Peniaga Risev bagi Aiman Hakim memaparkan senarai makanan pra-pesanan dan kad Paparan Dapur berstatus Sedang disediakan di dapur dengan lencana pesanan #104',
          },
        },
      ],
      optionCards: [
        {
          badge: { en: 'AUTOMATIC', ms: 'AUTOMATIK' },
          popular: true,
          title: { en: 'Scheduled Auto-Fire', ms: 'Hantar Automatik Sebelum Slot' },
          lead: { en: 'Drops into KDS X mins before slot time', ms: 'Masuk ke KDS X minit sebelum waktu slot' },
          body: {
            en: 'A server check runs every minute so pre-ordered meals land on the kitchen screen right on schedule — even if the cashier is busy.',
            ms: 'Semakan pelayan berjalan setiap minit supaya hidangan pra-pesanan muncul di skrin dapur tepat pada waktunya walaupun juruwang sibuk.',
          },
          example: {
            en: '11:00 PM pickup + 20m lead time -> fires at 10:40 PM as #1004.',
            ms: 'Ambil 11:00 malam + 20m awal -> masuk dapur jam 10:40 malam sebagai #1004.',
          },
        },
        {
          badge: { en: 'COUNTER TRIGGER', ms: 'KAUNTER' },
          title: { en: 'On Arrival / Send to Kitchen', ms: 'Apabila Tiba / Hantar ke Dapur' },
          lead: { en: 'Fire early the moment the customer walks in', ms: 'Hantar awal sebaik pelanggan tiba di kedai' },
          body: {
            en: 'Tap Arrived or Send to Kitchen inside Bookings. Idempotency guarantees the cron will never send a second copy.',
            ms: 'Ketik Tiba atau Hantar ke Dapur dalam halaman Tempahan. Perlindungan automatik memastikan sistem tidak menghantar salinan kedua.',
          },
          example: {
            en: 'Customer arrives 35 mins early -> staff taps Send to Kitchen -> live instantly.',
            ms: 'Pelanggan tiba 35 minit awal -> staf ketik Hantar ke Dapur -> terus dipaparkan.',
          },
        },
        {
          badge: { en: 'DEDUPLICATED', ms: 'TANPA DUPLIKASI' },
          title: { en: 'POS Checkout Sync', ms: 'Segerak Bayaran POS' },
          lead: { en: 'Only newly added items fire at checkout', ms: 'Hanya item tambahan baharu dihantar semasa bayar' },
          body: {
            en: 'When the customer pays their booking at POS and adds 1 Iced Latte, only the Iced Latte sends as an add-on ticket.',
            ms: 'Apabila pelanggan membayar tempahan di POS dan menambah 1 Iced Latte, hanya Iced Latte sahaja dihantar sebagai tiket tambahan.',
          },
          example: {
            en: 'Pre-order #1004 stays linked; extra drink fires cleanly as #1006.',
            ms: 'Pra-pesanan #1004 kekal terpaut; minuman tambahan masuk sebagai #1006.',
          },
        },
      ],
    },
    {
      number: '06',
      title: {
        en: 'Live Customer Kitchen Tracker & Automatic "Order Ready" Push',
        ms: 'Penjejak Dapur Pelanggan Langsung & Notifikasi "Pesanan Sedia"',
      },
      duration: { en: 'Automatic', ms: 'Automatik' },
      path: {
        en: 'Customer App -> My Bookings & Public Pass (/b/your-store)',
        ms: 'Aplikasi Pelanggan -> Tempahan Saya & Pas Awam (/b/kedai-anda)',
      },
      instructions: {
        en: [
          'As soon as a customer\'s booking enters KDS, a live 3-step Kitchen Order Tracker (Figure 07) appears automatically on their My Bookings card, their Booking Pass modal, and their public Booking Confirmation Pass link.',
          'The tracker refreshes automatically every 10 seconds with their order number badge (#104) and live stage: In Kitchen Queue (amber) -> Preparing Your Order (blue with pulsing indicator) -> Ready for Pickup! / Order Ready! (green).',
          'When your kitchen taps Mark Ready (or ticks off the final item), Risev automatically sends a one-time push notification: "Order #104 Ready for Pickup! Your order #104 at [Store] is ready for pickup."',
          'Internal kitchen notes, station details, and other customers\' orders stay strictly private — customers only ever see their own order number and live stage.',
        ],
        ms: [
          'Sebaik sahaja tempahan pelanggan masuk ke KDS, Penjejak Pesanan Dapur 3 langkah secara langsung (Rajah 07) akan muncul pada kad Tempahan Saya, modal Pas Tempahan, dan pautan Pas Pengesahan Tempahan awam mereka.',
          'Penjejak dikemas kini secara automatik setiap 10 saat bersama lencana nombor pesanan (#104) dan status langsung: Dalam Giliran Dapur (kuning) -> Sedang Menyediakan Pesanan (biru berdenyut) -> Sedia untuk Diambil! / Pesanan Sudah Sedia! (hijau).',
          'Apabila dapur menekan Tanda Sedia (atau menanda item terakhir), Risev menghantar notifikasi secara automatik sekali sahaja: "Pesanan #104 sedia untuk diambil di [Nama Kedai]."',
          'Nota dalaman dapur, maklumat stesen, dan pesanan pelanggan lain kekal sulit — pelanggan hanya melihat nombor pesanan dan status langsung milik mereka sendiri.',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/kitchen-display-kds/en/07_customer_kitchen_tracker.png',
            ms: '/guides/kitchen-display-kds/ms/07_customer_kitchen_tracker.png',
          },
          figureNo: '07',
          caption: {
            en: 'Customer App -> Bookings: live Kitchen Order Tracker inside Today\'s booking card showing #104, Preparing Your Order, and the 3-step In Queue -> Preparing -> Ready progress bar.',
            ms: 'Aplikasi Pelanggan -> Tempahan: Penjejak Pesanan Dapur secara langsung dalam kad tempahan Hari Ini memaparkan #104, Sedang Menyediakan Pesanan, dan bar kemajuan 3 langkah Giliran -> Menyediakan -> Sedia.',
          },
          alt: {
            en: 'Risev Customer Bookings screen showing Today booking at Dapur Kopi and Grill with live Kitchen Order Tracker displaying Preparing Your Order, #104 badge, and active Preparing step',
            ms: 'Skrin Tempahan Pelanggan Risev memaparkan tempahan Hari Ini di Dapur Kopi & Grill dengan Penjejak Pesanan Dapur langsung berstatus Sedang Menyediakan Pesanan, lencana #104, dan langkah Menyediakan aktif',
          },
        },
      ],
      callout: {
        kind: 'example',
        title: {
          en: 'No notification spam on recalls',
          ms: 'Tiada notifikasi berulang jika dipanggil semula',
        },
        body: {
          en: 'Each booking stores a durable one-time Ready marker, so if a chef recalls a ticket or unticks an item and bumps it Ready again, the customer will never receive duplicate push alerts.',
          ms: 'Setiap tempahan menyimpan penanda Sedia sekali guna, jadi jika tukang masak memanggil semula tiket atau menanda semula item, pelanggan tidak akan menerima notifikasi berulang.',
        },
      },
    },
  ],
  cheatSheet: {
    title: {
      en: 'Kitchen Staff Quick Cheat Sheet (Next Update)',
      ms: 'Panduan Ringkas Staf Dapur (Kemas Kini Seterusnya)',
    },
    subtitle: {
      en: 'Pin this beside your kitchen screen so every chef and barista follows the same flow.',
      ms: 'Tampalkan di sebelah skrin dapur supaya setiap tukang masak dan barista mengikut aliran yang sama.',
    },
    steps: {
      en: [
        { badge: '1 · NEW', title: 'Hear Chime -> Tap Start', detail: 'Check modifiers & notes (e.g. No taugeh, Less Ice), then tap Start Preparing.' },
        { badge: '2 · PREP', title: 'Tick Dishes as You Cook', detail: 'Tap each item checkbox as it finishes. Booking tickets show a purple Booking + time badge.' },
        { badge: '3 · READY', title: 'Tap Mark Ready', detail: 'Alerts the cashier POS and sends the customer their automatic "Order Ready" push.' },
        { badge: '4 · CLEAR', title: 'Tap Mark Served / Collected', detail: 'Clears the board. Need it back? Open Order History and tap Recall Order.' },
      ],
      ms: [
        { badge: '1 · BAHARU', title: 'Dengar Bunyi -> Tekan Mula', detail: 'Semak pilihan & nota (cth. Tanpa taugeh, Kurang Ais), kemudian ketik Mula sediakan.' },
        { badge: '2 · SEDIAKAN', title: 'Tanda Setiap Hidangan', detail: 'Ketik kotak semak item apabila siap. Tiket tempahan memaparkan lencana Tempahan + masa.' },
        { badge: '3 · SEDIA', title: 'Ketik Tanda sedia', detail: 'Memberi amaran ke POS juruwang dan menghantar notifikasi "Pesanan Sedia" kepada pelanggan.' },
        { badge: '4 · SELESAI', title: 'Ketik Tanda dihidang / diambil', detail: 'Mengosongkan papan. Tersilap tekan? Buka Rekod pesanan dan ketik Panggil semula.' },
      ],
    },
  },
  checklistTitle: {
    en: 'KDS Launch Readiness Checklist',
    ms: 'Senarai Semak Sedia Pelancaran KDS',
  },
  checklists: [
    {
      heading: { en: 'Before Opening Shift', ms: 'Sebelum Buka Kedai' },
      items: {
        en: [
          'Kitchen Display (KDS) switched ON under POS Management -> Settings',
          'All menu categories mapped to Main Kitchen, Beverage, or Dessert stations',
          'Kitchen tablet(s) paired at risev.app/kds and pinned to the right station',
          'Sound chime unmuted and SLA warning/overdue thresholds set (e.g. 5m / 10m)',
        ],
        ms: [
          'Paparan Dapur (KDS) dihidupkan di bawah Pengurusan POS -> Tetapan',
          'Semua kategori menu dipadankan ke stesen Dapur Utama, Minuman, atau Pencuci Mulut',
          'Tablet dapur digandingkan di risev.app/kds dan ditetapkan pada stesen yang betul',
          'Bunyi amaran tidak dibisukan dan had pemasa amaran/lewat ditetapkan (cth. 5m / 10m)',
        ],
      },
    },
    {
      heading: { en: 'If Accepting Online Pre-Orders', ms: 'Jika Menerima Pra-Pesanan Dalam Talian' },
      items: {
        en: [
          'Auto-fire bookings before slot enabled with realistic lead time (e.g. 20 mins)',
          'Send to kitchen on arrival enabled for early walk-ins',
          'Notify customer when ready enabled for pickup & dine-in alerts',
          'Test 1 booking end-to-end and verify the customer pass shows Preparing -> Ready',
        ],
        ms: [
          'Hantar tempahan automatik sebelum waktu diaktifkan dengan masa persediaan sesuai (cth. 20 minit)',
          'Hantar ke dapur apabila tiba diaktifkan untuk pelanggan yang datang awal',
          'Maklumkan pelanggan apabila sedia diaktifkan untuk notifikasi ambil sendiri & makan di sini',
          'Uji 1 tempahan penuh dan pastikan pas pelanggan memaparkan Menyediakan -> Sedia',
        ],
      },
    },
  ],
  faqs: [
    {
      question: {
        en: 'When will KDS and the Customer Kitchen Tracker be live on my account?',
        ms: 'Bilakah KDS dan Penjejak Dapur Pelanggan akan tersedia di akaun saya?',
      },
      answer: {
        en: 'KDS, Booking -> KDS Auto-Fire, and the Live Customer Kitchen Tracker are scheduled for our next Risev release. Watch for the release announcement banner in your merchant dashboard.',
        ms: 'KDS, Hantaran Automatik Tempahan -> KDS, dan Penjejak Dapur Pelanggan dijadualkan untuk kemas kini Risev seterusnya. Nantikan pengumuman pelancaran di papan pemuka peniaga anda.',
      },
    },
    {
      question: {
        en: 'Do Online Bookings and POS walk-ins share the same order numbers?',
        ms: 'Adakah Tempahan Dalam Talian dan pelanggan walk-in POS berkongsi nombor pesanan yang sama?',
      },
      answer: {
        en: 'Yes. Each branch uses one daily sequential counter starting at #1001. Numbers are assigned when the order enters KDS, so if a booking fires as #1004, the very next walk-in gets #1005.',
        ms: 'Ya. Setiap cawangan menggunakan satu pembilang harian berturutan bermula dari #1001. Nombor diagihkan semasa pesanan masuk ke KDS, jadi jika tempahan masuk sebagai #1004, pelanggan walk-in seterusnya akan mendapat #1005.',
      },
    },
    {
      question: {
        en: 'What if a customer books at 2:00 PM for an 11:00 PM pickup?',
        ms: 'Bagaimana jika pelanggan menempah pada jam 2:00 petang untuk pengambilan jam 11:00 malam?',
      },
      answer: {
        en: 'It stays cleanly in Bookings and will NOT clutter your kitchen screen at 2:00 PM. With a 20-minute lead time, it auto-fires to KDS at 10:40 PM so the food is cooked fresh right before pickup.',
        ms: 'Tempahan kekal kemas di halaman Tempahan dan TIDAK akan memenuhi skrin dapur pada jam 2:00 petang. Dengan masa persediaan 20 minit, ia akan masuk ke KDS secara automatik pada jam 10:40 malam supaya makanan dimasak segar sebelum diambil.',
      },
    },
    {
      question: {
        en: 'What happens to a table reservation that has no food items?',
        ms: 'Apa berlaku kepada tempahan meja yang tiada item makanan?',
      },
      answer: {
        en: 'Item-less table reservations and unpaid pending-deposit bookings are automatically skipped so your kitchen only receives real dishes to prepare.',
        ms: 'Tempahan meja tanpa makanan dan tempahan dengan deposit belum disahkan akan dilangkau secara automatik supaya dapur hanya menerima hidangan sebenar untuk disediakan.',
      },
    },
  ],
  glossary: [
    {
      term: { en: 'KDS (Kitchen Display System)', ms: 'KDS (Sistem Paparan Dapur)' },
      definition: {
        en: 'A live digital screen in the kitchen that displays incoming POS, Open Ticket, and Booking orders by station.',
        ms: 'Skrin digital langsung di dapur yang memaparkan pesanan POS, Tiket Terbuka, dan Tempahan mengikut stesen.',
      },
    },
    {
      term: { en: 'Prep Lead Time', ms: 'Masa Persediaan Awal' },
      definition: {
        en: 'How many minutes before a scheduled booking slot (default 20 mins) Risev automatically fires the order to KDS.',
        ms: 'Berapa minit sebelum waktu slot tempahan (lalai 20 minit) Risev menghantar pesanan ke KDS secara automatik.',
      },
    },
    {
      term: { en: 'Expeditor View', ms: 'Paparan Ekspeditor' },
      definition: {
        en: 'A counter/pass screen view focused on Ready orders across all stations so runners can plate and hand over complete meals.',
        ms: 'Paparan skrin kaunter yang memfokuskan pesanan Sedia merentasi semua stesen supaya pelayan dapat menyerahkan hidangan lengkap.',
      },
    },
    {
      term: { en: 'SLA Timer', ms: 'Pemasa SLA' },
      definition: {
        en: 'A live elapsed timer on every ticket that turns green -> amber (warning) -> red (overdue) based on your target prep times.',
        ms: 'Pemasa langsung pada setiap tiket yang bertukar hijau -> kuning (amaran) -> merah (lewat) mengikut sasaran masa penyediaan anda.',
      },
    },
  ],
  pdfFileName: {
    en: 'kitchen-display-kds-en.pdf',
    ms: 'kitchen-display-kds-ms.pdf',
  },
};
