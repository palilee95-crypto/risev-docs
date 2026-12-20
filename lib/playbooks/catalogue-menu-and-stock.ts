import type { Playbook } from './types';

export const catalogueMenuAndStock: Playbook = {
  order: 3,
  slug: 'catalogue-menu-and-stock',
  topic: 'counter-pos',
  kicker: {
    en: 'GUIDE 03 · CATALOGUE & STOCK · BEGINNER GUIDE',
    ms: 'PANDUAN 03 · KATALOG & STOK · PANDUAN ASAS',
  },
  badge: {
    en: 'CATALOGUE (FREE) · STOCK TRACKING (PLUS & PRO)',
    ms: 'KATALOG (PERCUMA) · PENJEJAKAN STOK (PLUS & PRO)',
  },
  title: {
    en: 'Set Up Your Catalogue, Categories, Add-Ons & Stock',
    ms: 'Tetapkan Katalog, Kategori, Pilihan Tambahan & Stok',
  },
  summary: {
    en: 'Your Catalogue lives inside Manage POS and powers your entire shop. Organise categories, add tailored products, services, or add-ons once — and Risev automatically syncs them across Full POS, your online booking page, staff commissions, Free-Item rewards, and Stocks tracking.',
    ms: 'Katalog anda terletak di dalam Urus POS dan menggerakkan keseluruhan kedai anda. Susun kategori, tambah produk, servis, atau pilihan tambahan sekali sahaja — dan Risev terus menyegerakkannya ke Sistem POS, halaman tempahan online, komisen staf, ganjaran Item Percuma, dan pemantauan Stok.',
  },
  readTime: {
    en: '4 min read',
    ms: '4 min bacaan',
  },
  icon: 'package',
  keywords: [
    'catalogue', 'katalog', 'menu', 'services', 'servis', 'products', 'produk',
    'add item', 'tambah item', 'add-on', 'tambahan', 'harga', 'price', 'stock', 'stok',
    'inventory', 'inventori', 'category', 'kategori', 'categories', 'reorder', 'susun',
    'photo', 'gambar', 'gallery', 'galeri', 'pos management', 'pengurusan pos', 'manage pos',
  ],
  overview: [
    {
      stepNo: '01',
      label: { en: 'Manage POS & Catalogue', ms: 'Urus POS & Katalog' },
      detail: { en: 'Browse items, search & filter', ms: 'Semak item, cari & tapis' },
    },
    {
      stepNo: '02',
      label: { en: 'Categories & Reorder', ms: 'Kategori & Susunan' },
      detail: { en: 'Suggested ideas & custom order', ms: 'Cadangan & susunan tersuai' },
    },
    {
      stepNo: '03',
      label: { en: 'Add Item & Settings', ms: 'Tambah Item & Tetapan' },
      detail: { en: 'Tailored types, options & photos', ms: 'Jenis item, pilihan & gambar' },
    },
    {
      stepNo: '04',
      label: { en: 'Track Stock Levels', ms: 'Pantau Baki Stok' },
      detail: { en: 'Low-stock alerts & restock log', ms: 'Amaran stok rendah & rekod' },
    },
  ],
  steps: [
    {
      number: '01',
      title: {
        en: 'Open Manage POS & Browse Your Catalogue',
        ms: 'Buka Urus POS & Semak Katalog Kedai Anda',
      },
      duration: { en: '~1 min', ms: '~1 minit' },
      path: {
        en: 'Profile → POS Management (or Sidebar → POS Management) → Catalogue tab → Catalogue',
        ms: 'Profil → Pengurusan POS (atau Menu Sisi → Pengurusan POS) → tab Katalog → Katalog',
      },
      instructions: {
        en: [
          'Open Profile → POS Management (or POS Management in the desktop sidebar) to enter the Manage POS hub (Figure 01A). Under the Catalogue tab, tap Catalogue to manage your menu or Inventory to manage stock.',
          'Inside Catalogue (Figure 01B), check the summary bar showing total items and active count, switch between Items and Add-ons, search by name or category, or tap a category filter pill.',
          'Tap any item row to edit its price, photo, options, stock, or toggle it inactive temporarily without deleting it.',
        ],
        ms: [
          'Buka Profil → Pengurusan POS (atau Pengurusan POS di menu sisi desktop) untuk masuk ke hab Urus POS (Rajah 01A). Di bawah tab Katalog, ketik Katalog untuk mengurus menu atau Inventori untuk mengurus stok.',
          'Di dalam Katalog (Rajah 01B), semak bar ringkasan jumlah item serta bilangan aktif, tukar antara tab Item dan Tambahan, cari mengikut nama atau kategori, atau ketik pil penapis kategori.',
          'Ketik mana-mana baris item untuk menyunting harga, gambar, pilihan, stok, atau menyahaktifkannya sementara tanpa memadamnya.',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/catalogue-menu-and-stock/en/00_pos_management_hub.png',
            ms: '/guides/catalogue-menu-and-stock/ms/00_pos_management_hub.png',
          },
          figureNo: '01A',
          wide: true,
          caption: {
            en: 'Manage POS hub (Catalogue tab): jump straight into Catalogue to edit products & services, or Inventory to track stock quantities.',
            ms: 'Hab Urus POS (tab Katalog): terus ke Katalog untuk urus produk & perkhidmatan, atau Inventori untuk pantau kuantiti stok.',
          },
          alt: {
            en: 'Risev Manage POS screen showing Catalogue and Inventory rows under the Catalogue tab',
            ms: 'Skrin Urus POS Risev memaparkan baris Katalog dan Inventori di bawah tab Katalog',
          },
        },
        {
          src: {
            en: '/guides/catalogue-menu-and-stock/en/01_catalogue_items.png',
            ms: '/guides/catalogue-menu-and-stock/ms/01_catalogue_items.png',
          },
          figureNo: '01B',
          wide: true,
          caption: {
            en: 'Catalogue screen: live item summary bar, Items / Add-ons tabs, search, category pills, grouped list, and Categories + Add Item actions.',
            ms: 'Skrin Katalog: bar ringkasan item langsung, tab Item / Tambahan, carian, pil kategori, senarai berkumpulan, serta butang Kategori dan Tambah Item.',
          },
          alt: {
            en: 'Risev Catalogue screen showing grouped items, active status, Categories, and Add Item buttons',
            ms: 'Skrin Katalog Risev memaparkan item mengikut kategori, status aktif, serta butang Kategori dan Tambah Item',
          },
        },
      ],
    },
    {
      number: '02',
      title: {
        en: 'Organise & Reorder Your Categories',
        ms: 'Susun & Atur Semula Kategori Kedai Anda',
      },
      duration: { en: '~1 min', ms: '~1 minit' },
      path: {
        en: 'Catalogue → Categories (bottom left on mobile · top right on desktop)',
        ms: 'Katalog → Kategori (bawah kiri di telefon · kanan atas di desktop)',
      },
      instructions: {
        en: [
          'Tap Categories at the bottom of the Catalogue screen (Figure 02) to view all categories split neatly into In Use and Unused tabs.',
          'Tap Suggested Categories for one-tap category ideas tailored to your business type (such as Haircuts, Grooming, Drinks, or Rooms), or tap + Add Category to create your own.',
          'Tap Reorder next to Your Categories and tap the up/down arrows to move categories into the exact order you want cashiers and online booking customers to see.',
        ],
        ms: [
          'Ketik Kategori di bahagian bawah skrin Katalog (Rajah 02) untuk melihat semua kategori yang diasingkan kemas kepada tab Digunakan dan Belum Digunakan.',
          'Ketik Kategori Cadangan untuk cadangan 1-ketik mengikut jenis perniagaan anda (seperti Haircuts, Grooming, Minuman, atau Bilik), atau ketik + Tambah Kategori untuk mencipta kategori sendiri.',
          'Ketik Susun di sebelah Kategori Anda untuk menyusun semula turutan kategori mengikut paparan yang anda mahu di kaunter POS dan halaman tempahan online.',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/catalogue-menu-and-stock/en/04_categories_manager.png',
            ms: '/guides/catalogue-menu-and-stock/ms/04_categories_manager.png',
          },
          figureNo: '02',
          caption: {
            en: 'Categories screen: filter In Use vs Unused, add one-tap Suggested Categories, Reorder your menu sections, or tap + Add Category.',
            ms: 'Skrin Kategori: tapis Digunakan vs Belum Digunakan, tambah Kategori Cadangan dengan 1 ketik, Susun bahagian menu, atau tekan + Tambah Kategori.',
          },
          alt: {
            en: 'Risev Categories manager screen showing In Use and Unused tabs, Suggested Categories, and Your Categories list',
            ms: 'Skrin pengurus Kategori Risev memaparkan tab Digunakan dan Belum Digunakan, Kategori Cadangan, serta senarai Kategori Anda',
          },
        },
      ],
    },
    {
      number: '03',
      title: {
        en: 'Choose an Item Type & Fill Out Item Details',
        ms: 'Pilih Jenis Item & Lengkapkan Maklumat Item',
      },
      duration: { en: '~2 min', ms: '~2 minit' },
      path: {
        en: 'Catalogue → + Add Item → pick item type → Save Product / Save Service',
        ms: 'Katalog → + Tambah Item → pilih jenis item → Simpan Produk / Simpan Servis',
      },
      instructions: {
        en: [
          'Tap the yellow + Add Item button to open Add to Catalogue (Figure 03A). Risev highlights Recommended for you types based on your business category (e.g. Product, Service, and Add-on) and lists Other item types below (Court & Facility, Dining Table, Auto & Workshop, Event & Catering, Class & Session, or Room & Stay).',
          'On the New Product / New Service sheet (Figure 03B), tap Add photo to upload a real image, enter the item name, Selling price (RM), and optional Cost price (RM) to unlock live profit margins, COGS tracking, and stock valuation — then tap Category to pick or create a category.',
          'Need to key in the price at checkout (for example: live fish, fresh produce by weight, or custom repairs)? Switch on Variable price instead of entering a fixed selling price. Variable-price items stay POS-only so cashiers type the exact selling price when ringing up while Risev still tracks cost and stock automatically.',
          'Use the Product settings / Service settings rows below to configure Options & Sizes (with optional per-option cost overrides), Add-ons & Extras, Track Stock, Online Booking & Rules (or Online Booking & Staff for services), and Description & Visibility.',
          'Tap Save & Add More to enter several items quickly in a row, or tap Save Product / Save Service when done.',
        ],
        ms: [
          'Ketik butang kuning + Tambah Item untuk membuka Tambah ke Katalog (Rajah 03A). Risev menonjolkan pilihan Disyorkan untuk anda mengikut kategori perniagaan anda (cth. Produk, Servis, dan Tambahan) serta menyenaraikan Jenis item lain di bawah (Gelanggang & Fasiliti, Meja Makan, Auto & Bengkel, Acara & Katering, Kelas & Sesi, atau Bilik & Penginapan).',
          'Pada skrin Produk Baharu / Servis Baharu (Rajah 03B), ketik Tambah foto untuk muat naik foto sebenar, masukkan nama item, Harga jualan (RM), dan Harga kos (RM) pilihan untuk mengaktifkan margin untung langsung, pemantauan COGS, dan penilaian stok — kemudian ketik Kategori untuk memilih atau mencipta kategori.',
          'Perlu masukkan harga secara manual semasa bayaran (contohnya: haiwan peliharaan/ikan hidup, barang timbang, atau kerja baiki khusus)? Aktifkan suis Harga terbuka tanpa menetapkan harga jualan tetap. Item harga terbuka hanya muncul di POS supaya juruwang boleh menaip harga jualan sebenar di kaunter sambil Risev kekal merekod kos dan menolak stok secara automatik.',
          'Gunakan baris Tetapan produk / Tetapan servis di bawah untuk menetapkan Pilihan & Saiz (termasuk kos pilihan bagi setiap varian), Tambahan & Ekstra, Jejak Stok, Tempahan Dalam Talian & Peraturan (atau Tempahan Dalam Talian & Staf untuk servis), dan Penerangan & Keterlihatan.',
          'Ketik Simpan & Tambah Lagi untuk memasukkan beberapa item secara pantas berturut-turut, atau ketik Simpan Produk / Simpan Servis apabila selesai.',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/catalogue-menu-and-stock/en/02_add_item_modal.png',
            ms: '/guides/catalogue-menu-and-stock/ms/02_add_item_modal.png',
          },
          figureNo: '03A',
          caption: {
            en: 'Add to Catalogue screen: shows Recommended for you tailored to your store category plus Other item types below.',
            ms: 'Skrin Tambah ke Katalog: memaparkan Disyorkan untuk anda mengikut kategori perniagaan anda serta Jenis item lain di bawah.',
          },
          alt: {
            en: 'Risev Add to Catalogue screen showing business category banner, Recommended for you, and Other item types',
            ms: 'Skrin Tambah ke Katalog Risev memaparkan sepanduk kategori perniagaan, Disyorkan untuk anda, dan Jenis item lain',
          },
        },
        {
          src: {
            en: '/guides/catalogue-menu-and-stock/en/03_add_item_form.png',
            ms: '/guides/catalogue-menu-and-stock/ms/03_add_item_form.png',
          },
          figureNo: '03B',
          caption: {
            en: 'New Product sheet: add photo, name, selling price, category, options, add-ons, Track Stock switch, and Save & Add More.',
            ms: 'Skrin Produk Baharu: muat naik gambar, nama, harga jualan, kategori, pilihan, tambahan, suis Jejak Stok, dan Simpan & Tambah Lagi.',
          },
          alt: {
            en: 'Risev New Product form showing Product details, Selling price, Category, Product settings, and Save actions',
            ms: 'Borang Produk Baharu Risev memaparkan Butiran produk, Harga jualan, Kategori, Tetapan produk, dan butang Simpan',
          },
        },
      ],
      table: {
        title: {
          en: 'Which Item Type Should You Pick?',
          ms: 'Jenis Item Mana Yang Patut Anda Pilih?',
        },
        headers: {
          en: ['What You Sell', 'Pick This Type', 'Key Settings'],
          ms: ['Apa Yang Anda Jual', 'Pilih Jenis Ini', 'Tetapan Utama'],
        },
        rows: {
          en: [
            { cells: ['Coffee, Food, Pomade, Retail', 'Product', 'Selling price (RM) + Options & Sizes + Track Stock'] },
            { cells: ['Haircut, Massage, Facial, Spa', 'Service', 'Selling price (RM) + duration + Online Booking & Staff'] },
            { cells: ['Oat Milk, Hair Wash, Topping', 'Add-on', 'Extra RM price attached to main items or categories'] },
            { cells: ['Hotel Room / Futsal Court / Workshop', 'Other item types', 'Nightly stay rules, hourly courts, or tailored booking rules'] },
          ],
          ms: [
            { cells: ['Kopi, Makanan, Pomade, Runcit', 'Produk', 'Harga jualan (RM) + Pilihan & Saiz + Jejak Stok'] },
            { cells: ['Gunting, Urutan, Rawatan Muka, Spa', 'Servis', 'Harga jualan (RM) + tempoh + Tempahan Dalam Talian & Staf'] },
            { cells: ['Susu Oat, Cuci Rambut, Topping', 'Tambahan', 'Harga tambahan RM dipaut pada item utama atau kategori'] },
            { cells: ['Bilik Hotel / Gelanggang Futsal / Bengkel', 'Jenis item lain', 'Peraturan penginapan, gelanggang sejam, atau tempahan khusus'] },
          ],
        },
      },
    },
    {
      number: '04',
      title: {
        en: 'Track Stock Quantities & Movement Ledger in Manage Stock',
        ms: 'Pantau Baki Stok & Rekod Pergerakan di Urus Stok',
      },
      duration: { en: '~1 min', ms: '~1 minit' },
      path: {
        en: 'Profile → POS Management → Catalogue tab → Inventory',
        ms: 'Profil → Pengurusan POS → tab Katalog → Inventori',
      },
      instructions: {
        en: [
          'Open Manage POS → Catalogue tab → Inventory to open the Manage Stock screen (Figure 04A). Stock tracking and automatic POS deduction unlock on Risev Plus (RM 49/mo) & Risev PRO (RM 97/mo), while owner-only Stock Valuation at Cost unlocks on Risev PRO.',
          'Switch branches inline next to Your Products, search or tap the filter icon (All, Tracked, In stock, Low, Out, or Not tracked), or tap any product row to adjust its stock count and low-stock threshold directly.',
          'Use the bottom Adjust Stock button to quickly pick any tracked product for restocking or stock counts, or tap + Enable Stock to turn on stock tracking for one or more physical products at once.',
          'Switch to the Movement tab (Figure 04B) to review your full store-wide stock-in and stock-out ledger — filter by All, Stock In, or Stock Out, or search by product or reason. Paid POS checkouts deduct tracked stock automatically.',
        ],
        ms: [
          'Buka Urus POS → tab Katalog → Inventori untuk membuka skrin Urus Stok (Rajah 04A). Penjejakan stok dan tolakan stok POS automatik dibuka pada Risev Plus (RM 49/bln) & Risev PRO (RM 97/bln), manakala Nilai Stok mengikut kos khusus pemilik dibuka pada Risev PRO.',
          'Tukar cawangan secara terus di sebelah Produk Anda, cari atau ketik ikon penapis (Semua, Dipantau, Ada stok, Rendah, Habis, atau Belum dipantau), atau ketik mana-mana baris produk untuk melaras kuantiti serta had amaran stok rendah.',
          'Gunakan butang bawah Laras Stok untuk memilih mana-mana produk dipantau bagi tambah stok atau kiraan stok dengan pantas, atau ketik + Aktifkan Stok untuk mengaktifkan penjejakan stok bagi satu atau beberapa produk fizikal serentak.',
          'Tukar ke tab Pergerakan (Rajah 04B) untuk menyemak rekod penuh stok masuk dan keluar kedai anda — tapis mengikut Semua, Masuk, atau Keluar, atau cari mengikut produk atau sebab. Bayaran POS menolak stok yang dipantau secara automatik.',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/catalogue-menu-and-stock/en/05_stocks_management.png',
            ms: '/guides/catalogue-menu-and-stock/ms/05_stocks_management.png',
          },
          figureNo: '04A',
          caption: {
            en: 'Manage Stock (Stock tab): compact summary card with status dots & owner-only Stock Value pill, inline outlet selector, search & filter, and pinned Adjust Stock / + Enable Stock actions.',
            ms: 'Urus Stok (tab Stok): kad ringkasan padat dengan titik status & pil Nilai Stok khusus pemilik, pemilih cawangan terus, carian & penapis, serta butang bawah Laras Stok / + Aktifkan Stok.',
          },
          alt: {
            en: 'Risev Manage Stock screen (Stock tab) showing summary pill, Stock and Movement tabs, product list, and Adjust Stock / Enable Stock buttons',
            ms: 'Skrin Urus Stok Risev (tab Stok) memaparkan kad ringkasan, tab Stok dan Pergerakan, senarai produk, serta butang Laras Stok dan Aktifkan Stok',
          },
        },
        {
          src: {
            en: '/guides/catalogue-menu-and-stock/en/05b_stocks_movement.png',
            ms: '/guides/catalogue-menu-and-stock/ms/05b_stocks_movement.png',
          },
          figureNo: '04B',
          caption: {
            en: 'Manage Stock (Movement tab): store-wide stock movement ledger with search and All / Stock In / Stock Out filter pills.',
            ms: 'Urus Stok (tab Pergerakan): rekod pergerakan stok seluruh kedai dengan carian dan pil penapis Semua / Masuk / Keluar.',
          },
          alt: {
            en: 'Risev Manage Stock screen (Movement tab) showing stock-in and stock-out ledger entries with running balances',
            ms: 'Skrin Urus Stok Risev (tab Pergerakan) memaparkan rekod stok masuk dan keluar berserta baki semasa',
          },
        },
      ],
      callout: {
        kind: 'tip',
        title: { en: 'Do I have to add every single item before opening?', ms: 'Perlukah saya masukkan semua item sebelum mula guna Risev?' },
        body: {
          en: 'No! Start with your top 5–10 best-selling services or products (takes 3 minutes using Save & Add More). For anything unlisted, cashiers can always type a custom RM amount right at checkout.',
          ms: 'Tidak perlu! Mulakan dengan 5–10 servis atau produk paling laris dahulu (ambil masa 3 minit sahaja dengan Simpan & Tambah Lagi). Untuk item lain yang belum disenaraikan, juruwang sentiasa boleh menaip jumlah RM tersuai di kaunter.',
        },
      },
    },
  ],
  checklistTitle: {
    en: 'Catalogue & Stock Quick Checklist',
    ms: 'Senarai Semak Pantas Katalog & Stok',
  },
  checklists: [
    {
      heading: { en: 'Menu & Categories', ms: 'Menu & Kategori' },
      items: {
        en: [
          'Organised 2–4 clean categories under Catalogue → Categories (and set your preferred order with Reorder).',
          'Added your top 5–10 best-selling services or products with accurate RM prices and real photos.',
          'Added optional Add-ons (extras) and Options & Sizes if your shop offers upgrades.',
        ],
        ms: [
          'Sudah susun 2–4 kategori kemas di bawah Katalog → Kategori (dan tetapkan turutan pilihan dengan Susun).',
          'Sudah masukkan 5–10 servis atau produk paling laris dengan harga RM tepat serta gambar sebenar.',
          'Sudah tambah pilihan Tambahan (ekstra) dan Pilihan & Saiz jika kedai anda menawarkan naik taraf.',
        ],
      },
    },
    {
      heading: { en: 'Stock & Rewards Ready', ms: 'Stok & Ganjaran Sedia' },
      items: {
        en: [
          'Turned on Track Stock (or Enable Stock under Manage POS → Inventory) for physical retail items.',
          'Linked your Free-Item loyalty reward to the matching item in your Catalogue.',
        ],
        ms: [
          'Sudah hidupkan Jejak Stok (atau Aktifkan Stok di bawah Urus POS → Inventori) untuk produk runcit fizikal.',
          'Sudah pautkan ganjaran Item Percuma kesetiaan kepada item sepadan dalam Katalog anda.',
        ],
      },
    },
  ],
  faqs: [
    {
      question: {
        en: 'If an item is out of stock today, should I delete it?',
        ms: 'Jika satu item habis stok hari ini, perlukah saya padamkannya?',
      },
      answer: {
        en: 'No — tap the item in Catalogue, open Description & Visibility, and toggle it off temporarily (or track its quantity in Inventory so it marks Out of Stock automatically). Turn it back on anytime without re-typing anything.',
        ms: 'Tidak perlu — ketik item tersebut di Katalog, buka Penerangan & Keterlihatan, dan nyahaktifkannya sementara (atau pantau kuantitinya di Inventori supaya ditanda Habis Stok secara automatik). Hidupkan semula bila-bila masa tanpa menaip semula.',
      },
    },
    {
      question: {
        en: 'Can I sell an unlisted item at the counter without adding it to Catalogue first?',
        ms: 'Bolehkah saya jual item yang tiada dalam Katalog di kaunter?',
      },
      answer: {
        en: 'Yes. In Full POS there is an "Add an unlisted item" RM box, and Quick Bill lets you key in any total amount directly.',
        ms: 'Boleh. Di Sistem POS terdapat ruangan "Tambah item luar katalog", dan Bayaran Pantas membolehkan anda menaip sebarang jumlah bil secara terus.',
      },
    },
  ],
  glossary: [
    {
      term: { en: 'Manage POS', ms: 'Urus POS' },
      definition: { en: 'Central hub under Profile → POS Management for Catalogue, Inventory, Counter Settings, and Devices', ms: 'Hab utama di bawah Profil → Pengurusan POS untuk Katalog, Inventori, Tetapan Kaunter, dan Peranti' },
    },
    {
      term: { en: 'Service', ms: 'Servis' },
      definition: { en: 'Time-based work like haircuts, facials, or car washes with duration and booking rules', ms: 'Perkhidmatan bermasa seperti gunting rambut, rawatan muka, atau cuci kereta dengan tempoh dan peraturan tempahan' },
    },
    {
      term: { en: 'Product', ms: 'Produk' },
      definition: { en: 'Physical items sold at the counter with optional Options & Sizes and Track Stock', ms: 'Barangan fizikal dijual di kaunter dengan pilihan Pilihan & Saiz serta Jejak Stok' },
    },
    {
      term: { en: 'Add-on', ms: 'Tambahan' },
      definition: { en: 'Optional paid upgrades attached to main drinks, services, or categories', ms: 'Pilihan naik taraf berbayar yang dipautkan pada minuman, servis, atau kategori utama' },
    },
  ],
  pdfFileName: {
    en: 'Risev-Guide-03-Catalogue-Menu-Stock-EN.pdf',
    ms: 'Risev-Panduan-03-Katalog-Menu-Stok-BM.pdf',
  },
};
