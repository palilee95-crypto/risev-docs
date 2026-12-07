import type { Playbook } from './types';

export const cogsProfitAndSalesReports: Playbook = {
  slug: 'cogs-profit-and-sales-reports',
  topic: 'counter-pos',
  edition: {
    en: 'Profit & Accounting',
    ms: 'Untung & Perakaunan',
  },
  kicker: {
    en: 'PROFIT & ACCOUNTING · COGS · STOCK VALUATION · SALES REPORT XLSX',
    ms: 'UNTUNG & PERAKAUNAN · COGS · NILAI STOK · LAPORAN JUALAN XLSX',
  },
  badge: {
    en: 'INCLUDED FREE ON ALL PLANS · OWNER-ONLY BY DEFAULT',
    ms: 'PERCUMA UNTUK SEMUA PELAN · KHAS PEMILIK SECARA LALAI',
  },
  title: {
    en: 'Set Up COGS, Track Gross Profit & Export Sales Report (.xlsx)',
    ms: 'Tetapkan COGS, Pantau Untung Kasar & Eksport Laporan Jualan (.xlsx)',
  },
  summary: {
    en: 'Stop guessing how much profit your shop really keeps. Enter optional Cost prices on your Catalogue items and options, see live Stock Value (at cost), track honest Gross Profit & Margin in Sales Reports, export a 2-column Executive Sales Report (.xlsx) for your accountant, and keep cost margins private from staff.',
    ms: 'Berhenti meneka berapa untung sebenar kedai anda. Masukkan Harga kos pilihan pada item dan pilihan Katalog, lihat Nilai Stok (mengikut kos) secara langsung, pantau Untung Kasar & Margin yang tepat dalam Laporan Jualan, eksport Laporan Jualan (.xlsx) 2-lajur untuk akauntan, serta simpan rahsia kos daripada staf.',
  },
  readTime: {
    en: '5 min read',
    ms: '5 minit bacaan',
  },
  icon: 'trending-up',
  keywords: [
    'cogs',
    'cost of goods sold',
    'cost price',
    'harga kos',
    'kos',
    'profit',
    'gross profit',
    'untung',
    'untung kasar',
    'margin',
    'gross margin',
    'margin kasar',
    'stock value',
    'nilai stok',
    'valuation',
    'inventory',
    'inventori',
    'sales report',
    'laporan jualan',
    'xlsx',
    'excel',
    'export',
    'eksport',
    'pusat eksport',
    'export hub',
    'accounting',
    'perakaunan',
    'staff permission',
    'kebenaran staf',
    'privacy',
    'privasi',
    'missing cost',
    'tiada kos',
    'option cost',
    'kos pilihan',
    'add-on cost',
    'addon cost',
    'extra cost',
    'kos tambahan',
    'hot iced',
  ],
  overview: [
    {
      stepNo: '01',
      label: { en: 'Set Item & Option Cost', ms: 'Tetapkan Kos Item & Pilihan' },
      detail: { en: 'Live profit & margin preview', ms: 'Pratonton untung & margin langsung' },
    },
    {
      stepNo: '02',
      label: { en: 'Check Stock Valuation', ms: 'Semak Nilai Stok' },
      detail: { en: 'Quantity × cost in Stocks', ms: 'Kuantiti × kos di skrin Stok' },
    },
    {
      stepNo: '03',
      label: { en: 'Read Profit & COGS', ms: 'Baca Untung & COGS' },
      detail: { en: 'Honest coverage & missing items', ms: 'Liputan jujur & item tiada kos' },
    },
    {
      stepNo: '04',
      label: { en: 'Export Sales Report', ms: 'Eksport Laporan Jualan' },
      detail: { en: '2-column Executive Excel (.xlsx)', ms: 'Excel Eksekutif 2-lajur (.xlsx)' },
    },
    {
      stepNo: '05',
      label: { en: 'Control Staff Privacy', ms: 'Kawal Privasi Staf' },
      detail: { en: 'Cost & profit hidden by default', ms: 'Kos & untung disorok secara lalai' },
    },
  ],
  steps: [
    {
      number: '01',
      title: {
        en: 'Add Cost Prices to Catalogue Items & Option Overrides',
        ms: 'Masukkan Harga Kos pada Item Katalog & Kos Pilihan',
      },
      duration: { en: '~2 min', ms: '~2 minit' },
      path: {
        en: 'Profile → POS Management → Catalogue → tap item (Edit Product / Service)',
        ms: 'Profil → Pengurusan POS → Katalog → ketik item (Sunting Produk / Servis)',
      },
      intro: {
        en: 'Cost price is completely optional and works for every item type — retail products (pomade, drinks, merchandise), services with consumables (shave towel, hair dye, wax), and paid add-ons. Every future POS sale freezes the item cost at checkout so changing supplier prices later never rewrites your past profit reports.',
        ms: 'Harga kos adalah pilihan sepenuhnya dan berfungsi untuk semua jenis item — produk runcit (pomade, minuman, barangan), servis dengan bahan guna habis (tuala cukur, pewarna rambut, lilin), dan tambahan berbayar. Setiap jualan POS seterusnya akan membekukan harga kos semasa bayaran supaya perubahan harga pembekal kelak tidak mengubah laporan untung terdahulu.',
      },
      instructions: {
        en: [
          'Open Profile → POS Management → Catalogue (or Sidebar → POS Management → Catalogue on desktop), then tap any item to open Edit Product / Edit Service.',
          'Under Selling price, fill in Cost price (RM) (Figure 01A). For example, Matte Clay Pomade sells at RM 45 with a RM 18 cost — Risev immediately shows the green live margin badge: Profit RM 27.00 · 60.0% margin.',
          'If an item has variants or sizes with different costs (such as Hot vs Ice vs Large Latte, or 100g Travel vs 250g Pro Tub), tap Options & Sizes (Figure 01B). For Required groups, enter Option cost (optional, overrides item cost) with the full cost of that variant. For Optional groups (like toppings or milk swaps), enter Extra cost (optional, added to item cost) and Risev adds it on top.',
          'To set costs on standalone Add-ons (such as Oat Milk, Extra Espresso Shot, or Beard Oil), switch to the Add-ons tab in Catalogue, tap the add-on, and fill in its Cost price (RM). Whenever a customer attaches that add-on at checkout, Risev automatically adds (add-on cost × quantity) to the line’s COGS.',
          'Tap Save Changes (or Save Product / Save Service when creating a new item). Repeat for your top-selling items and add-ons first — you can fill the rest anytime.',
        ],
        ms: [
          'Buka Profil → Pengurusan POS → Katalog (atau Menu Sisi → Pengurusan POS → Katalog di desktop), kemudian ketik mana-mana item untuk membuka Sunting Produk / Sunting Servis.',
          'Di bawah Harga jualan, isikan Harga kos (RM) (Rajah 01A). Contohnya, Matte Clay Pomade dijual pada RM 45 dengan kos RM 18 — Risev terus memaparkan lencana margin hijau secara langsung: Untung RM 27.00 · margin 60.0%.',
          'Jika item mempunyai varian atau saiz dengan kos berbeza (contohnya Latte Panas vs Ais vs Besar, atau 100g Travel vs 250g Pro Tub), ketik Pilihan & Saiz (Rajah 01B). Untuk kumpulan Wajib (Required), isi Kos pilihan (pilihan, ganti kos item) dengan kos penuh varian itu. Untuk kumpulan Pilihan (Optional), isi Kos tambahan (pilihan, ditambah pada kos item) dan Risev akan menambahkannya di atas kos asas.',
          'Untuk menetapkan kos bagi item Tambahan berasingan (seperti Susu Oat, Extra Shot, atau Minyak Janggut), tukar ke tab Tambahan dalam Katalog, ketik item tambahan tersebut, dan isi Harga kos (RM). Setiap kali pelanggan menambahnya semasa bayaran, Risev akan menambah (kos tambahan × kuantiti) secara automatik ke dalam COGS baris tersebut.',
          'Ketik Simpan Perubahan (atau Simpan Produk / Simpan Servis semasa mencipta item baharu). Ulangi untuk item dan tambahan paling laris terlebih dahulu — selebihnya boleh diisi bila-bila masa.',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/cogs-profit-and-sales-reports/en/01_catalogue_cost_price.png',
            ms: '/guides/cogs-profit-and-sales-reports/ms/01_catalogue_cost_price.png',
          },
          figureNo: '01A',
          caption: {
            en: 'Edit Product sheet: enter Selling price (RM 45) and Cost price (RM 18) to see the live Profit RM 27.00 · 60.0% margin badge instantly.',
            ms: 'Borang Sunting Produk: masukkan Harga jualan (RM 45) dan Harga kos (RM 18) untuk melihat lencana Untung RM 27.00 · margin 60.0% secara langsung.',
          },
          alt: {
            en: 'Risev Edit Product screen showing Selling price RM 45, Cost price RM 18, and green Profit RM 27.00 · 60.0% margin pill',
            ms: 'Skrin Sunting Produk Risev memaparkan Harga jualan RM 45, Harga kos RM 18, dan pil hijau Untung RM 27.00 · margin 60.0%',
          },
        },
        {
          src: {
            en: '/guides/cogs-profit-and-sales-reports/en/02_options_cost_override.png',
            ms: '/guides/cogs-profit-and-sales-reports/ms/02_options_cost_override.png',
          },
          figureNo: '01B',
          caption: {
            en: 'Options & Sizes: set Option cost (optional, overrides item cost) per variant when larger sizes or upgrades cost more.',
            ms: 'Pilihan & Saiz: tetapkan Kos pilihan (pilihan, ganti kos item) bagi setiap varian apabila saiz besar atau naik taraf mempunyai kos lebih tinggi.',
          },
          alt: {
            en: 'Risev Options & Sizes section showing Option cost override field set to RM 22.00 for a larger variant',
            ms: 'Bahagian Pilihan & Saiz Risev memaparkan ruangan Kos pilihan yang ditetapkan kepada RM 22.00 untuk varian lebih besar',
          },
        },
      ],
      table: {
        title: {
          en: 'How Item, Option & Add-on Costs Combine at Checkout',
          ms: 'Bagaimana Kos Item, Pilihan & Tambahan Digabungkan Semasa Bayaran',
        },
        subtitle: {
          en: 'Works identically for cafés, salons, barbershops, and retail shops.',
          ms: 'Berfungsi sama untuk kafe, salun, kedai gunting rambut dan kedai runcit.',
        },
        textColumns: true,
        headers: {
          en: ['Where You Set Cost', 'Rule Applied at Checkout', 'Example (Latte)'],
          ms: ['Tempat Tetapkan Kos', 'Peraturan Semasa Bayaran', 'Contoh (Latte)'],
        },
        rows: {
          en: [
            {
              cells: [
                'Required Option Group (Options & Sizes)',
                'Overrides base item cost — enter the full variant cost in Option cost (blank inherits base item cost).',
                'Hot RM 3.00 · Ice RM 3.50 · Large RM 4.50',
              ],
            },
            {
              cells: [
                'Optional Option Group (Options & Sizes)',
                'Adds on top of base/variant cost — enter the incremental cost in Extra cost.',
                'Syrup pump +RM 0.60',
              ],
            },
            {
              cells: [
                'Standalone Add-ons (Catalogue → Add-ons)',
                'Adds (add-on Cost price × parent item qty) automatically on top of the line’s COGS.',
                'Oat Milk +RM 1.50 (× 2 cups = +RM 3.00)',
              ],
            },
          ],
          ms: [
            {
              cells: [
                'Kumpulan Pilihan Wajib (Pilihan & Saiz)',
                'Menggantikan kos asas item — masukkan kos penuh varian dalam Kos pilihan (kosong ikut kos asas item).',
                'Panas RM 3.00 · Ais RM 3.50 · Besar RM 4.50',
              ],
            },
            {
              cells: [
                'Kumpulan Pilihan Tambahan / Optional',
                'Ditambah di atas kos asas/varian — masukkan kos tambahan dalam Kos tambahan.',
                'Sirap +RM 0.60',
              ],
            },
            {
              cells: [
                'Item Tambahan Berasingan (Katalog → Tambahan)',
                'Menambah (Harga kos tambahan × kuantiti item utama) secara automatik ke dalam COGS baris.',
                'Susu Oat +RM 1.50 (× 2 cawan = +RM 3.00)',
              ],
            },
          ],
        },
      },
      callout: {
        kind: 'tip',
        title: {
          en: 'What about pure services with zero material cost?',
          ms: 'Bagaimana pula dengan servis tanpa kos bahan?',
        },
        body: {
          en: 'If a service truly has zero product cost (for example a basic dry trim), enter 0 as its Cost price so Risev counts it as cost-covered with 100% gross margin. Leave Cost price blank only when you have not decided or entered the cost yet.',
          ms: 'Jika sesuatu servis sememangnya tiada kos bahan langsung (contohnya gunting kering asas), masukkan 0 sebagai Harga kos supaya Risev mengiranya sebagai diliputi kos dengan margin kasar 100%. Biarkan Harga kos kosong hanya jika anda belum memasukkan kosnya lagi.',
        },
      },
    },
    {
      number: '02',
      title: {
        en: 'See Your Live Stock Value (at Cost) in Manage Stock',
        ms: 'Lihat Nilai Stok (Mengikut Kos) Secara Langsung di Urus Stok',
      },
      duration: { en: '~30 sec', ms: '~30 saat' },
      path: {
        en: 'Profile → POS Management → Catalogue tab → Inventory',
        ms: 'Profil → Pengurusan POS → tab Katalog → Inventori',
      },
      instructions: {
        en: [
          'Open Profile → POS Management → Inventory (under the Catalogue tab) to open Manage Stock (Figure 02).',
          'For every tracked physical product that has a Cost price set, Risev calculates Stock Value = current stock quantity × Cost price (for example, 12 units of Matte Clay Pomade × RM 18.00 = RM 216.00).',
          'The green Value pill inside the top summary card totals your Stock Value (at cost) across all tracked items so you always know how much capital is sitting on your shelves, and each tracked product row shows its individual value next to its stock count. Staff without View Cost & Profit permission never see these values.',
        ],
        ms: [
          'Buka Profil → Pengurusan POS → Inventori (di bawah tab Katalog) untuk membuka Urus Stok (Rajah 02).',
          'Bagi setiap produk fizikal yang dipantau stok dan mempunyai Harga kos, Risev mengira Nilai Stok = baki stok semasa × Harga kos (contohnya, 12 unit Matte Clay Pomade × RM 18.00 = RM 216.00).',
          'Pil hijau Nilai di dalam kad ringkasan atas menjumlahkan Nilai Stok (mengikut kos) merangkumi semua item dipantau supaya anda sentiasa tahu berapa modal yang berada di rak, dan setiap baris produk dipantau memaparkan nilai masing-masing di sebelah baki stok. Staf tanpa kebenaran Lihat Kos & Untung tidak akan nampak nilai ini.',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/cogs-profit-and-sales-reports/en/03_stocks_valuation.png',
            ms: '/guides/cogs-profit-and-sales-reports/ms/03_stocks_valuation.png',
          },
          figureNo: '02',
          caption: {
            en: 'Manage Stock screen: live Value RM 216.00 pill inside the top summary card plus per-item stock value on each tracked product row.',
            ms: 'Skrin Urus Stok: pil langsung Nilai RM 216.00 di dalam kad ringkasan atas berserta nilai stok bagi setiap baris produk dipantau.',
          },
          alt: {
            en: 'Risev Manage Stock screen showing Value RM 216.00 pill in the summary card and Matte Clay Pomade with 12 in stock valued at RM 216.00',
            ms: 'Skrin Urus Stok Risev memaparkan pil Nilai RM 216.00 pada kad ringkasan dan Matte Clay Pomade dengan 12 ada stok bernilai RM 216.00',
          },
        },
      ],
    },
    {
      number: '03',
      title: {
        en: 'Track Honest Gross Profit, Margin & Missing Cost Items',
        ms: 'Pantau Untung Kasar, Margin & Item Tiada Kos Secara Jujur',
      },
      duration: { en: '~1 min', ms: '~1 minit' },
      path: {
        en: 'Customers → Reports → Sales → Profit & COGS',
        ms: 'Pelanggan → Laporan → Jualan → Untung & COGS',
      },
      intro: {
        en: 'Most POS apps silently treat items without a cost as RM 0 cost — artificially inflating your profit to 100%. Risev never lies about your margin: Gross Profit and Gross Margin are calculated strictly on Cost-Covered Net Sales, and uncosted items are flagged clearly.',
        ms: 'Kebanyakan aplikasi POS mengira item tanpa kos sebagai kos RM 0 secara senyap — menyebabkan angka untung melambung tidak tepat ke 100%. Risev tidak sesekali mengelirukan margin anda: Untung Kasar dan Margin Kasar dikira hanya pada Jualan Bersih Diliputi Kos, manakala item tanpa kos ditandakan dengan jelas.',
      },
      instructions: {
        en: [
          'Open Customers → Reports → Sales (choose any branch or date range at the top) and scroll to the Profit & COGS card (Figure 03).',
          'Read your three headline profit metrics side by side: Gross Profit, COGS, and Gross Margin % (calculated on ex-tax Net Sales after discounts, vouchers, and refunds).',
          'If any sold items in that period still do not have a Cost price, an amber coverage banner appears — for example, Based on 57% of net sales · 3 item(s) missing cost · View items.',
          'Tap View items to expand the Items sold without a cost price list ranked by revenue, then tap Set cost on any row to jump straight into its Catalogue editor.',
        ],
        ms: [
          'Buka Pelanggan → Laporan → Jualan (pilih mana-mana cawangan atau julat tarikh di atas) dan tatal ke kad Untung & COGS (Rajah 03).',
          'Semak tiga metrik untung utama anda sebelah-menyebelah: Untung Kasar, COGS, dan Margin Kasar % (dikira daripada Jualan Bersih tanpa cukai selepas diskaun, baucar, dan pulangan wang).',
          'Jika ada item terjual dalam tempoh tersebut yang belum mempunyai Harga kos, sepanduk liputan kuning akan muncul — contohnya, Berdasarkan 57% jualan bersih · 3 item tiada kos · Lihat item.',
          'Ketik Lihat item untuk memaparkan senarai Item dijual tanpa harga kos mengikut hasil jualan tertinggi, kemudian ketik Tetap kos pada mana-mana baris untuk terus ke borang Katalognya.',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/cogs-profit-and-sales-reports/en/04_profit_cogs_report.png',
            ms: '/guides/cogs-profit-and-sales-reports/ms/04_profit_cogs_report.png',
          },
          figureNo: '03',
          caption: {
            en: 'Sales Report → Profit & COGS: live Gross Profit (RM 551.70), COGS (RM 321.30), Gross Margin (63.2%), and one-tap View items banner for missing costs.',
            ms: 'Laporan Jualan → Untung & COGS: Untung Kasar (RM 551.70), COGS (RM 321.30), Margin Kasar (63.2%), serta sepanduk Lihat item 1-ketik bagi item tiada kos.',
          },
          alt: {
            en: 'Risev Sales Report showing Profit & COGS KPI tiles and amber coverage banner with View items button',
            ms: 'Laporan Jualan Risev memaparkan kad KPI Untung & COGS dan sepanduk liputan kuning bersama butang Lihat item',
          },
        },
      ],
    },
    {
      number: '04',
      title: {
        en: 'Export Your 2-Column Executive Sales Report (.xlsx)',
        ms: 'Eksport Laporan Jualan Eksekutif 2-Lajur (.xlsx)',
      },
      duration: { en: '~1 min', ms: '~1 minit' },
      path: {
        en: 'Customers → Export → Sales Report → pick date range → Download .xlsx',
        ms: 'Pelanggan → Eksport → Laporan Jualan → pilih julat tarikh → Muat turun .xlsx',
      },
      instructions: {
        en: [
          'From the Customers screen, tap Export in the top-right header to open Export Hub (Figure 04A). Select Sales Report, choose your date range (Today, Last 30 days, This month, Last month, or Pick month), and tap Download .xlsx.',
          'Open the downloaded workbook in Excel, Google Sheets, or Numbers. Sheet 1 (Summary, Figure 04B) opens as a clean 2-column Executive Dashboard showing 4 top KPI cards, a full Sales Waterfall (Gross Sales → Discounts & Vouchers → Refunds → Net Sales ex-Tax → Service Charge & SST → Net Collected), Profit & COGS with coverage %, Payment Methods, Customers, Top Items by Revenue & Profit, and Accounting Notes.',
          'Use the detail tabs at the bottom for bookkeeping and audits: Bills, Item detail (line-by-line unit cost, COGS, gross profit, and Frozen vs Estimated cost source), Items, Day summary, By sales person — plus Cash Shifts, Refunds, and Voids tabs whenever the period contains shifts, refunds, or voided bills.',
        ],
        ms: [
          'Dari skrin Pelanggan, ketik Eksport di bahagian atas kanan untuk membuka Pusat Eksport (Rajah 04A). Pilih Laporan Jualan, pilih julat tarikh (Hari ini, 30 hari lepas, Bulan ini, Bulan lepas, atau Pilih bulan), dan ketik Muat turun .xlsx.',
          'Buka fail buku kerja dalam Excel, Google Sheets, atau Numbers. Lembaran 1 (Summary, Rajah 04B) dipaparkan sebagai Papan Pemuka Eksekutif 2-lajur yang kemas dengan 4 kad KPI utama, carta aliran Jualan (Jualan Kasar → Diskaun & Baucar → Pulangan Wang → Jualan Bersih tanpa Cukai → Caj Servis & SST → Kutipan Bersih), Untung & COGS bersama % liputan, Kaedah Bayaran, Pelanggan, Item Terlaris mengikut Hasil & Untung, serta Nota Perakaunan.',
          'Gunakan tab terperinci di bahagian bawah untuk pembukuan dan audit: Bills, Item detail (kos seunit, COGS, untung kasar, dan sumber kos Frozen vs Estimated bagi setiap baris), Items, Day summary, By sales person — serta tab Cash Shifts, Refunds, dan Voids apabila tempoh tersebut mempunyai syif, pulangan wang, atau bil dibatalkan.',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/cogs-profit-and-sales-reports/en/05_export_hub_sales_xlsx.png',
            ms: '/guides/cogs-profit-and-sales-reports/ms/05_export_hub_sales_xlsx.png',
          },
          figureNo: '04A',
          caption: {
            en: 'Export Hub: select Sales Report, pick your period (Today, Last 30 days, This month, Last month, or Pick month), and tap Download .xlsx.',
            ms: 'Pusat Eksport: pilih Laporan Jualan, pilih tempoh (Hari ini, 30 hari lepas, Bulan ini, Bulan lepas, atau Pilih bulan), dan ketik Muat turun .xlsx.',
          },
          alt: {
            en: 'Risev Export Hub modal with Sales Report selected, date range presets, and yellow Download .xlsx button',
            ms: 'Modal Pusat Eksport Risev dengan Laporan Jualan dipilih, pilihan julat tarikh, dan butang kuning Muat turun .xlsx',
          },
        },
        {
          src: {
            en: '/guides/cogs-profit-and-sales-reports/en/05b_sales_report_xlsx_summary.jpg',
            ms: '/guides/cogs-profit-and-sales-reports/ms/05b_sales_report_xlsx_summary.jpg',
          },
          figureNo: '04B',
          wide: true,
          caption: {
            en: 'Real Sales Report (.xlsx) Summary sheet: 2-column Executive Dashboard with KPI tiles, Sales Waterfall, Profit & COGS, Payment Methods, Customers, and Top Items.',
            ms: 'Lembaran Summary sebenar Laporan Jualan (.xlsx): Papan Pemuka Eksekutif 2-lajur dengan kad KPI, Aliran Jualan, Untung & COGS, Kaedah Bayaran, Pelanggan, dan Item Terlaris.',
          },
          alt: {
            en: 'Real Risev Sales Report Excel Summary sheet showing Net Sales RM 3,051.50, 61 paid bills, Sales Waterfall, Payment Methods, Customers, Top Items by Revenue, and Profit & COGS section',
            ms: 'Lembaran Summary sebenar Laporan Jualan Excel Risev memaparkan Jualan Bersih RM 3,051.50, 61 bil dibayar, Aliran Jualan, Kaedah Bayaran, Pelanggan, Item Terlaris, dan bahagian Untung & COGS',
          },
        },
      ],
      table: {
        title: {
          en: 'Worked Example: How Profit & COGS Reconciles Once Item Costs Are Set',
          ms: 'Contoh Kiraan: Bagaimana Untung & COGS Dipadankan Selepas Harga Kos Diisi',
        },
        subtitle: {
          en: 'How Risev reconciles Net Sales, Cost-Covered Sales, COGS, and Gross Profit without distorting margins',
          ms: 'Bagaimana Risev memadankan Jualan Bersih, Jualan Diliputi Kos, COGS, dan Untung Kasar tanpa mengelirukan margin',
        },
        headers: {
          en: ['Metric', 'Formula / Basis', 'Amount (RM)', 'Share / Margin'],
          ms: ['Metrik', 'Formula / Asas', 'Jumlah (RM)', 'Bahagian / Margin'],
        },
        rows: {
          en: [
            { cells: ['Net Sales (ex-Tax & ex-SC)', '73 paid bills after discounts & refunds', '3,597.00', '100.0%'] },
            { cells: ['Cost-Covered Net Sales', 'Items with Cost price set (excludes 3 uncosted items)', '2,419.00', '67.3% covered'] },
            { cells: ['Uncosted Net Sales (Memo)', 'Quick Bills & items missing Cost price (kept separate)', '1,178.00', '32.7%'] },
            { cells: ['Less: Cost of Goods Sold (COGS)', 'Unit cost × qty across cost-covered lines', '893.90', '37.0% of covered'] },
            { cells: ['Gross Profit (Cost-Covered)', 'RM 2,419.00 − RM 893.90', '1,525.10', '63.0% margin'], boldRow: true, highlightLast: true },
          ],
          ms: [
            { cells: ['Jualan Bersih (tanpa Cukai & Caj Servis)', '73 bil dibayar selepas diskaun & pulangan', '3,597.00', '100.0%'] },
            { cells: ['Jualan Bersih Diliputi Kos', 'Item berharga kos (kecuali 3 item tanpa kos)', '2,419.00', '67.3% diliputi'] },
            { cells: ['Jualan Tanpa Kos (Memo)', 'Bil Pantas & item tiada Harga kos (diasingkan)', '1,178.00', '32.7%'] },
            { cells: ['Tolak: Kos Barangan Dijual (COGS)', 'Kos seunit × kuantiti bagi item diliputi kos', '893.90', '37.0% drp diliputi'] },
            { cells: ['Untung Kasar (Diliputi Kos)', 'RM 2,419.00 − RM 893.90', '1,525.10', 'margin 63.0%'], boldRow: true, highlightLast: true },
          ],
        },
      },
    },
    {
      number: '05',
      title: {
        en: 'Keep Cost & Profit Private From Staff (Owner-Only by Default)',
        ms: 'Simpan Rahsia Kos & Untung Daripada Staf (Khas Pemilik Secara Lalai)',
      },
      duration: { en: '~30 sec', ms: '~30 saat' },
      path: {
        en: 'Profile → Manage Staff → Access (Desktop: Sidebar → Staff → Permissions)',
        ms: 'Profil → Urus Staf → Akses (Desktop: Menu Sisi → Staf → Kebenaran)',
      },
      instructions: {
        en: [
          'By default, only the Store Owner can see Cost prices, Stock Value (at cost), Profit & COGS cards, and COGS columns in Excel exports — even staff who have permission to edit the Catalogue or view Sales Reports cannot see your supplier costs.',
          'To grant a trusted branch manager or accountant access, open Profile → Manage Staff → Access (on desktop: Sidebar → Staff → Permissions) and pick their staff account (Figure 05).',
          'Scroll to View Cost & Profit (COGS) and switch it ON only for the people you trust. Leaving it OFF enforces cost privacy on the server as well as in the app.',
        ],
        ms: [
          'Secara lalai, hanya Pemilik Kedai boleh melihat Harga kos, Nilai Stok (mengikut kos), kad Untung & COGS, dan lajur COGS dalam eksport Excel — walaupun staf yang dibenarkan menyunting Katalog atau melihat Laporan Jualan tetap tidak dapat melihat kos pembekal anda.',
          'Untuk memberi akses kepada pengurus cawangan atau akauntan yang dipercayai, buka Profil → Urus Staf → Akses (di desktop: Menu Sisi → Staf → Kebenaran) dan pilih akaun staf tersebut (Rajah 05).',
          'Tatal ke Lihat Kos & Untung (COGS) dan hidupkan hanya untuk individu yang anda percayai. Membiarkannya MATI menguatkuasakan privasi kos di peringkat pelayan dan juga di aplikasi.',
        ],
      },
      figures: [
        {
          src: {
            en: '/guides/cogs-profit-and-sales-reports/en/06_staff_cost_permission.png',
            ms: '/guides/cogs-profit-and-sales-reports/ms/06_staff_cost_permission.png',
          },
          figureNo: '05',
          caption: {
            en: 'Staff Permissions: View Cost & Profit (COGS) is OFF by default so cashiers and barbers never see your supplier costs or profit margins.',
            ms: 'Kebenaran Staf: Lihat Kos & Untung (COGS) dimatikan secara lalai supaya juruwang dan staf tidak pernah melihat kos pembekal atau margin untung anda.',
          },
          alt: {
            en: 'Risev Staff Permissions screen showing View Cost & Profit (COGS) toggle switched OFF by default',
            ms: 'Skrin Kebenaran Staf Risev memaparkan suis Lihat Kos & Untung (COGS) dimatikan secara lalai',
          },
        },
      ],
      callout: {
        kind: 'warning',
        title: {
          en: 'Protected at the server — not just hidden on screen',
          ms: 'Dilindungi di pelayan — bukan sekadar disorok di skrin',
        },
        body: {
          en: 'When View Cost & Profit (COGS) is OFF for a staff member, Risev strips cost fields before sending data to their device, blocks cost edits on the server, and generates a Sales-Only Excel workbook with zero COGS columns if they export a report.',
          ms: 'Apabila Lihat Kos & Untung (COGS) dimatikan untuk staf, Risev menapis keluar maklumat kos sebelum menghantar data ke peranti mereka, menyekat suntingan kos di pelayan, dan menjana fail Excel Jualan Sahaja tanpa sebarang lajur COGS jika mereka mengeksport laporan.',
        },
      },
    },
  ],
  checklistTitle: {
    en: 'COGS & Profit Setup Checklist',
    ms: 'Senarai Semak Tetapan COGS & Untung',
  },
  checklists: [
    {
      heading: { en: 'Catalogue & Inventory Costs', ms: 'Kos Katalog & Inventori' },
      items: {
        en: [
          'Entered Cost price (RM) on your top-selling products, services, and add-ons in Profile → POS Management → Catalogue.',
          'Set Option cost overrides inside Options & Sizes for any larger sizes or upgraded tiers with higher supplier costs.',
          'Checked Profile → POS Management → Inventory to verify your live Stock Value (at cost).',
        ],
        ms: [
          'Sudah masukkan Harga kos (RM) pada produk, servis, dan tambahan paling laris di Profil → Pengurusan POS → Katalog.',
          'Sudah tetapkan ganti Kos pilihan dalam Pilihan & Saiz bagi saiz lebih besar atau naik taraf yang mempunyai kos pembekal berbeza.',
          'Sudah semak Profil → Pengurusan POS → Inventori untuk mengesahkan Nilai Stok (mengikut kos) semasa.',
        ],
      },
    },
    {
      heading: { en: 'Reports, Exports & Privacy', ms: 'Laporan, Eksport & Privasi' },
      items: {
        en: [
          'Opened Customers → Reports → Sales and tapped View items on the Profit & COGS banner to close any missing costs.',
          'Downloaded your first Sales Report (.xlsx) via Customers → Export → Sales Report to verify your monthly waterfall & profit.',
          'Verified View Cost & Profit (COGS) is OFF for regular staff under Profile → Manage Staff → Access.',
        ],
        ms: [
          'Sudah buka Pelanggan → Laporan → Jualan dan ketik Lihat item pada sepanduk Untung & COGS untuk melengkapkan item tiada kos.',
          'Sudah muat turun Laporan Jualan (.xlsx) pertama melalui Pelanggan → Eksport → Laporan Jualan untuk semak aliran jualan & untung bulanan.',
          'Sudah pastikan Lihat Kos & Untung (COGS) dimatikan untuk staf biasa di bawah Profil → Urus Staf → Akses.',
        ],
      },
    },
  ],
  faqs: [
    {
      question: {
        en: 'Is COGS, Stock Valuation, and Sales Report (.xlsx) included on the Free plan or PRO only?',
        ms: 'Adakah COGS, Nilai Stok, dan Laporan Jualan (.xlsx) disertakan pada pelan Percuma atau PRO sahaja?',
      },
      answer: {
        en: 'Included on ALL plans (Free and Risev PRO). Risev never locks core business features behind PRO — Free merchants can enter costs on every item, view live Stock Value, track Profit & COGS, and export the full Sales Report (.xlsx) for their available analytics window.',
        ms: 'Disertakan pada SEMUA pelan (Percuma dan Risev PRO). Risev tidak pernah menyekat ciri teras perniagaan di sebalik PRO — peniaga Percuma boleh memasukkan kos pada setiap item, melihat Nilai Stok langsung, memantau Untung & COGS, dan mengeksport Laporan Jualan (.xlsx) penuh bagi tempoh analitik tersedia.',
      },
    },
    {
      question: {
        en: 'What happens to COGS when a customer redeems a Free-Item voucher (RM 0)?',
        ms: 'Apa berlaku kepada COGS apabila pelanggan menebus baucar Item Percuma (RM 0)?',
      },
      answer: {
        en: 'Risev still counts the real COGS of the item given away (for example RM 0 revenue − RM 18 cost = −RM 18 gross profit). Because you genuinely gave stock off your shelf, including the cost gives you the true profitability of your loyalty promotions.',
        ms: 'Risev tetap mengira COGS sebenar bagi item yang diberikan secara percuma (contohnya hasil RM 0 − kos RM 18 = untung kasar −RM 18). Kerana stok sebenar keluar daripada rak anda, pengiraan kos ini menunjukkan keuntungan sebenar promosi kesetiaan anda.',
      },
    },
    {
      question: {
        en: 'What is the difference between Frozen and Estimated cost in the Excel Item detail tab?',
        ms: 'Apakah perbezaan antara kos Frozen dan Estimated dalam tab Item detail Excel?',
      },
      answer: {
        en: 'Every new POS sale freezes the item cost at the exact moment of checkout (Frozen) — so if your supplier raises prices next month, last month’s profit stays accurate forever. Older sales recorded before you first set up Cost price automatically show as Estimated using your current Catalogue cost.',
        ms: 'Setiap jualan POS baharu membekukan kos item tepat pada masa bayaran (Frozen) — jadi jika pembekal menaikkan harga bulan depan, untung bulan lepas kekal tepat selama-lamanya. Jualan lama sebelum anda mula menetapkan Harga kos akan dipaparkan secara automatik sebagai Estimated menggunakan kos Katalog semasa anda.',
      },
    },
    {
      question: {
        en: 'How do Refunds and Voided bills affect my Sales Report and COGS?',
        ms: 'Bagaimana Pulangan Wang (Refund) dan bil dibatalkan (Void) mempengaruhi Laporan Jualan dan COGS?',
      },
      answer: {
        en: 'Voided bills are excluded from sales totals and listed separately on the Voids audit tab. Refunds reduce Net Sales (ex-Tax) and Net Collected on the Summary waterfall, reverse the refunded COGS proportionally, and are itemised on the Refunds tab.',
        ms: 'Bil yang dibatalkan (Void) dikecualikan daripada jumlah jualan dan disenaraikan berasingan pada tab audit Voids. Pulangan wang mengurangkan Jualan Bersih (tanpa Cukai) dan Kutipan Bersih dalam aliran Summary, melaraskan semula COGS secara berkadaran, dan diperincikan pada tab Refunds.',
      },
    },
    {
      question: {
        en: 'Why do Quick Bills appear under Uncosted Net Sales (Memo)?',
        ms: 'Mengapa Bil Pantas (Quick Bill) muncul di bawah Jualan Tanpa Kos (Memo)?',
      },
      answer: {
        en: 'Quick Bill records only a total RM amount without selecting specific Catalogue items, so Risev cannot know which item’s cost to deduct. Keeping Quick Bills in Uncosted Net Sales ensures your Gross Margin % stays accurate based on itemised Full POS sales.',
        ms: 'Bil Pantas hanya merekod jumlah RM keseluruhan tanpa memilih item Katalog tertentu, jadi Risev tidak dapat mengetahui kos item mana yang perlu ditolak. Mengasingkan Bil Pantas dalam Jualan Tanpa Kos memastikan peratusan Margin Kasar anda kekal tepat berdasarkan jualan POS Penuh beritem.',
      },
    },
    {
      question: {
        en: 'How do different costs work for Hot vs Iced drinks, sizes, and Add-ons?',
        ms: 'Bagaimana kos berbeza berfungsi untuk minuman Panas vs Ais, saiz, dan Tambahan (Add-ons)?',
      },
      answer: {
        en: 'Put Hot / Iced / Large inside a Required Options & Sizes group and enter each variant’s full cost under Option cost (optional, overrides item cost). Put extras like Oat Milk or Extra Shot either in an Optional group (Extra cost, added to item cost) or in Catalogue → Add-ons (Cost price). For example, if 2 × Iced Latte (RM 3.50 each) are ordered with Oat Milk add-on (RM 1.50 each), Risev freezes total COGS as (RM 3.50 + RM 1.50) × 2 = RM 10.00.',
        ms: 'Masukkan Panas / Ais / Besar dalam kumpulan Pilihan & Saiz yang Wajib (Required) dan isi kos penuh setiap varian di bawah Kos pilihan (pilihan, ganti kos item). Letakkan tambahan seperti Susu Oat atau Extra Shot sama ada dalam kumpulan Optional (Kos tambahan, ditambah pada kos item) atau di Katalog → Tambahan (Harga kos). Contohnya, jika 2 × Iced Latte (RM 3.50 setiap satu) dipesan bersama tambahan Susu Oat (RM 1.50 setiap satu), Risev akan membekukan jumlah COGS sebagai (RM 3.50 + RM 1.50) × 2 = RM 10.00.',
      },
    },
  ],
  glossary: [
    {
      term: { en: 'COGS (Cost of Goods Sold)', ms: 'COGS (Kos Barangan Dijual)' },
      definition: {
        en: 'The direct supplier or material cost of the products and services you sold in a period.',
        ms: 'Kos pembekal atau bahan langsung bagi produk dan servis yang anda jual dalam sesuatu tempoh.',
      },
    },
    {
      term: { en: 'Gross Profit & Gross Margin', ms: 'Untung Kasar & Margin Kasar' },
      definition: {
        en: 'Gross Profit = Cost-Covered Net Sales (ex-Tax) minus COGS. Gross Margin % = Gross Profit ÷ Cost-Covered Net Sales.',
        ms: 'Untung Kasar = Jualan Bersih Diliputi Kos (tanpa Cukai) tolak COGS. Margin Kasar % = Untung Kasar ÷ Jualan Bersih Diliputi Kos.',
      },
    },
    {
      term: { en: 'Cost-Covered Net Sales', ms: 'Jualan Bersih Diliputi Kos' },
      definition: {
        en: 'The portion of your ex-tax Net Sales coming from items that have a Cost price set — used as the honest denominator for Gross Margin %.',
        ms: 'Bahagian Jualan Bersih tanpa cukai daripada item yang mempunyai Harga kos — digunakan sebagai penyebut jujur untuk Margin Kasar %.',
      },
    },
    {
      term: { en: 'Stock Value (at cost)', ms: 'Nilai Stok (mengikut kos)' },
      definition: {
        en: 'Current tracked inventory quantity multiplied by each item’s Cost price, shown live in Manage POS → Inventory.',
        ms: 'Kuantiti inventori dipantau semasa didarabkan dengan Harga kos setiap item, dipaparkan secara langsung di Urus POS → Inventori.',
      },
    },
    {
      term: { en: 'Frozen vs Estimated Cost', ms: 'Kos Frozen vs Estimated' },
      definition: {
        en: 'Frozen costs are locked at checkout time and never change retroactively; Estimated costs fall back to your current Catalogue cost for older pre-COGS sales.',
        ms: 'Kos Frozen dikunci semasa bayaran dan tidak berubah secara retroaktif; kos Estimated merujuk kepada kos Katalog semasa bagi rekod jualan lama sebelum COGS ditetapkan.',
      },
    },
  ],
  pdfFileName: {
    en: 'Risev-COGS-Profit-Sales-Reports-EN.pdf',
    ms: 'Risev-COGS-Untung-Laporan-Jualan-BM.pdf',
  },
};
