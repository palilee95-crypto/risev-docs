import type { Playbook } from './types';

export const catalogueMenuAndStock: Playbook = {
  order: 3,
  slug: 'catalogue-menu-and-stock',
  topic: 'counter-pos',
  kicker: {
    en: 'GUIDE 03 · CATALOGUE & MENU · BEGINNER GUIDE',
    ms: 'PANDUAN 03 · KATALOG & MENU · PANDUAN ASAS',
  },
  badge: {
    en: 'SERVICES · PRODUCTS · ADD-ONS · PHOTOS',
    ms: 'SERVIS · PRODUK · TAMBAHAN · GAMBAR',
  },
  title: {
    en: 'Set Up Your Catalogue, Services, Add-Ons & Stock',
    ms: 'Tetapkan Katalog, Servis, Pilihan Tambahan & Stok',
  },
  summary: {
    en: 'Your Catalogue is your shop\'s master menu. Add your services, drinks, retail products, or rooms once — and Risev automatically powers your POS counter, online booking page, per-item staff commissions, and Free-Item rewards.',
    ms: 'Katalog ialah menu utama kedai anda. Masukkan servis, minuman, produk runcit, atau bilik anda sekali sahaja — dan Risev terus menyambungkannya ke kaunter POS, halaman tempahan online, komisen ikut item, serta ganjaran Item Percuma.',
  },
  readTime: {
    en: '3 min read',
    ms: '3 min bacaan',
  },
  icon: 'package',
  keywords: [
    'catalogue', 'katalog', 'menu', 'services', 'servis', 'products', 'produk',
    'add item', 'tambah item', 'add-on', 'tambahan', 'harga', 'price', 'stock', 'stok',
    'category', 'kategori', 'photo', 'gambar', 'gallery', 'galeri',
  ],
  overview: [
    {
      stepNo: '01',
      label: { en: 'Organise Menu', ms: 'Susun Menu' },
      detail: { en: 'Group by clear categories', ms: 'Susun ikut kategori jelas' },
    },
    {
      stepNo: '02',
      label: { en: 'Pick Item Type', ms: 'Pilih Jenis Item' },
      detail: { en: 'Service, Product, or Add-on', ms: 'Servis, Produk, atau Tambahan' },
    },
    {
      stepNo: '03',
      label: { en: 'Photos & Stock', ms: 'Gambar & Stok' },
      detail: { en: 'Add real photos & track stock', ms: 'Muat naik gambar & jejak stok' },
    },
  ],
  steps: [
    {
      number: '01',
      title: {
        en: 'Open Your Catalogue & Organise Categories',
        ms: 'Buka Katalog & Susun Kategori Kedai',
      },
      duration: { en: '~1 min', ms: '~1 minit' },
      path: {
        en: 'Profile → Catalogue (or Sidebar → Catalogue)',
        ms: 'Profil → Katalog (atau Menu Sisi → Katalog)',
      },
      instructions: {
        en: [
          'Open Catalogue (Figure 01) to view every item your shop sells, grouped neatly under category tabs (e.g. Haircuts, Drinks, Pastries, Rooms, or Car Wash).',
          'Use the quick toggle switch on the right of any item to temporarily hide sold-out or seasonal items without deleting them.',
          'Tap the tag icon next to + Add Item to create or reorder your store categories first so your POS and booking page look clean from day one.',
        ],
        ms: [
          'Buka Katalog (Rajah 01) untuk melihat semua item yang dijual di kedai anda, disusun kemas mengikut tab kategori (cth. Gunting, Minuman, Pastri, Bilik, atau Cuci Kereta).',
          'Gunakan suis pantas di sebelah kanan mana-mana item untuk menyembunyikan sementara item yang habis stok atau bermusim tanpa memadamnya.',
          'Ketik ikon tag di sebelah + Tambah Item untuk mencipta atau menyusun kategori kedai dahulu supaya skrin POS dan halaman tempahan kelihatan kemas dari hari pertama.',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/catalogue-menu-and-stock/en/01_catalogue_items.png',
            ms: '/guides/catalogue-menu-and-stock/ms/01_catalogue_items.png',
          },
          figureNo: '01',
          caption: {
            en: 'Catalogue screen: browse items by category, toggle availability on/off in 1 tap, or press + Add Item to add new items.',
            ms: 'Skrin Katalog: semak item mengikut kategori, buka/tutup ketersediaan dengan 1 ketik, atau tekan + Tambah Item untuk menambah item baharu.',
          },
          alt: {
            en: 'Risev Catalogue items screen showing categories and toggles',
            ms: 'Skrin item Katalog Risev memaparkan kategori dan suis aktif',
          },
        },
      ],
    },
    {
      number: '02',
      title: {
        en: 'Add Services, Counter Products & Optional Add-Ons',
        ms: 'Tambah Servis, Produk Kaunter & Pilihan Tambahan',
      },
      duration: { en: '~2 min', ms: '~2 minit' },
      path: {
        en: 'Catalogue → + Add Item (yellow button top right)',
        ms: 'Katalog → + Tambah Item (butang kuning kanan atas)',
      },
      instructions: {
        en: [
          'Tap the yellow + Add Item button to choose what you are adding (Figure 02):',
          'Choose Service for timed appointments like haircuts, facials, spa treatments, or car detailing (you set duration in minutes).',
          'Choose Product for counter items like coffee, pastries, pomade, or retail goods (you can also turn on Stock Tracking so POS deducts inventory automatically).',
          'Choose Add-on / Extra for optional upgrades like extra espresso shot, oat milk, beard oil, or hot towel — or expand More booking types for overnight rooms & sports courts.',
        ],
        ms: [
          'Ketik butang kuning + Tambah Item untuk memilih jenis item yang ingin ditambah (Rajah 02):',
          'Pilih Servis untuk janji temu bermasa seperti gunting rambut, rawatan muka, spa, atau cuci kereta (anda tetapkan tempoh dalam minit).',
          'Pilih Produk untuk barangan kaunter seperti kopi, kek, pomade, atau produk runcit (anda juga boleh hidupkan Jejak Stok supaya POS menolak stok secara automatik).',
          'Pilih Tambahan / Ekstra untuk pilihan naik taraf seperti extra shot kopi, susu oat, minyak janggut, atau tuala panas — atau buka Jenis tempahan lain untuk bilik penginapan & gelanggang sukan.',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/catalogue-menu-and-stock/en/02_add_item_modal.png',
            ms: '/guides/catalogue-menu-and-stock/ms/02_add_item_modal.png',
          },
          figureNo: '02',
          caption: {
            en: 'Add to Catalogue picker: choose Service, Product, Add-on / Extra, or expand More booking types for rooms & sports courts.',
            ms: 'Pilihan Tambah ke Katalog: pilih Servis, Produk, Tambahan / Ekstra, atau buka Jenis tempahan lain untuk bilik & gelanggang.',
          },
          alt: {
            en: 'Risev Add to Catalogue type selector modal',
            ms: 'Modal pilihan jenis item Tambah ke Katalog Risev',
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
            { cells: ['Haircut, Massage, Car Wash', 'Service', 'Price (RM) + duration + assigned staff'] },
            { cells: ['Coffee, Food, Pomade, Retail', 'Product', 'Price (RM) + optional stock count'] },
            { cells: ['Oat Milk, Hair Wash, Topping', 'Add-on / Extra', 'Extra RM price linked to main items'] },
            { cells: ['Hotel Room / Futsal Court', 'More booking types', 'Nightly rate or hourly court units'] },
          ],
          ms: [
            { cells: ['Gunting, Urutan, Cuci Kereta', 'Servis', 'Harga (RM) + tempoh + staf bertugas'] },
            { cells: ['Kopi, Makanan, Pomade, Runcit', 'Produk', 'Harga (RM) + pilihan jejak stok'] },
            { cells: ['Susu Oat, Cuci Rambut, Topping', 'Tambahan / Ekstra', 'Harga tambahan RM dipaut pada item utama'] },
            { cells: ['Bilik Hotel / Gelanggang Futsal', 'Jenis tempahan lain', 'Kadar semalam atau unit gelanggang sejam'] },
          ],
        },
      },
    },
    {
      number: '03',
      title: {
        en: 'Upload Real Photos & Keep Your Menu Fresh',
        ms: 'Muat Naik Gambar Sebenar & Pastikan Menu Sentiasa Terkini',
      },
      duration: { en: '~1 min', ms: '~1 minit' },
      instructions: {
        en: [
          'Add real photos of your own drinks, haircuts, products, or rooms (you can upload multiple photos per item for a swipeable gallery on your booking page).',
          'Good real photos help cashiers spot items faster in Full POS and make customers much more confident when booking online.',
          'Whenever prices change, edit the item once in Catalogue — it updates across POS, Bookings, and your public menu immediately.',
        ],
        ms: [
          'Muat naik gambar sebenar minuman, hasil guntingan, produk, atau bilik anda sendiri (anda boleh muat naik beberapa keping gambar untuk galeri di halaman tempahan).',
          'Gambar sebenar membantu juruwang mencari item lebih pantas di Sistem POS dan meningkatkan keyakinan pelanggan semasa menempah secara online.',
          'Apabila harga berubah, kemas kini item sekali sahaja di Katalog — ia terus berubah di POS, Tempahan, dan menu awam anda serta-merta.',
        ],
      },
      callout: {
        kind: 'tip',
        title: { en: 'Do I have to add every single item before opening?', ms: 'Perlukah saya masukkan semua item sebelum mula guna Risev?' },
        body: {
          en: 'No! Start with your top 5–10 best-selling services or products (takes 3 minutes). For anything unlisted, cashiers can always type a custom RM amount right at checkout.',
          ms: 'Tidak perlu! Mulakan dengan 5–10 servis atau produk paling laris dahulu (ambil masa 3 minit sahaja). Untuk item lain yang belum disenaraikan, juruwang sentiasa boleh menaip jumlah RM tersuai di kaunter.',
        },
      },
    },
  ],
  checklistTitle: {
    en: 'Catalogue Quick Checklist',
    ms: 'Senarai Semak Pantas Katalog',
  },
  checklists: [
    {
      heading: { en: 'Menu Setup', ms: 'Tetapan Menu' },
      items: {
        en: [
          'Created 2–4 clean categories for your shop.',
          'Added your top 5–10 best-selling services or products with accurate RM prices.',
          'Added optional Add-ons (extras) if your shop offers upgrades.',
        ],
        ms: [
          'Sudah cipta 2–4 kategori yang kemas untuk kedai anda.',
          'Sudah masukkan 5–10 servis atau produk paling laris dengan harga RM tepat.',
          'Sudah tambah pilihan Tambahan (ekstra) jika kedai anda menawarkan naik taraf.',
        ],
      },
    },
    {
      heading: { en: 'Connected Everywhere', ms: 'Disambungkan ke Semua Skrin' },
      items: {
        en: [
          'Uploaded real photos for your main items.',
          'Linked your Free-Item loyalty reward to the matching item here.',
        ],
        ms: [
          'Sudah muat naik gambar sebenar bagi item utama anda.',
          'Sudah pautkan ganjaran Item Percuma kesetiaan kepada item sepadan di sini.',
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
        en: 'No — just tap the toggle switch next to the item to turn it off temporarily. Turn it back on tomorrow with 1 tap without re-typing anything.',
        ms: 'Tidak perlu — hanya ketik suis di sebelah item tersebut untuk menutupnya sementara. Hidupkan semula esok dengan 1 ketik tanpa perlu menaip semula.',
      },
    },
    {
      question: {
        en: 'Can I sell an unlisted item at the counter without adding it to Catalogue first?',
        ms: 'Bolehkah saya jual item yang tiada dalam Katalog di kaunter?',
      },
      answer: {
        en: 'Yes. In Full POS there is an "Add an unlisted item" RM box, and Quick Bill lets you key in any total amount directly.',
        ms: 'Boleh. Di Sistem POS terdapat ruangan "Tambah item tidak tersenarai", dan Bayaran Pantas membolehkan anda menaip sebarang jumlah bil secara terus.',
      },
    },
  ],
  glossary: [
    {
      term: { en: 'Service', ms: 'Servis' },
      definition: { en: 'Time-based work like haircuts, facials, or car washes', ms: 'Perkhidmatan bermasa seperti gunting rambut, rawatan muka, atau cuci kereta' },
    },
    {
      term: { en: 'Product', ms: 'Produk' },
      definition: { en: 'Physical items sold at the counter with optional stock tracking', ms: 'Barangan fizikal dijual di kaunter dengan pilihan jejak stok' },
    },
    {
      term: { en: 'Add-on / Extra', ms: 'Tambahan / Ekstra' },
      definition: { en: 'Optional paid upgrades attached to a main drink or service', ms: 'Pilihan naik taraf berbayar yang dipautkan pada minuman atau servis utama' },
    },
    {
      term: { en: 'Active Toggle', ms: 'Suis Aktif' },
      definition: { en: '1-tap switch to hide sold-out items without deleting them', ms: 'Suis 1-ketik untuk sembunyikan item habis stok tanpa memadamnya' },
    },
  ],
  pdfFileName: {
    en: 'Risev-Guide-03-Catalogue-Menu-Stock-EN.pdf',
    ms: 'Risev-Panduan-03-Katalog-Menu-Stok-BM.pdf',
  },
};
