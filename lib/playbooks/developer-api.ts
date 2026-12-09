import type { Playbook } from './types';

export const developerApi: Playbook = {
  slug: 'developer-api',
  topic: 'growth',
  edition: { en: 'Developer Edition', ms: 'Edisi Pembangun' },
  kicker: { en: 'REST API & WEBHOOKS (V1)', ms: 'REST API & WEBHOOK (V1)' },
  badge: { en: 'DEVELOPER API V1', ms: 'API PEMBANGUN V1' },
  title: {
    en: 'Public Developer API & Webhooks',
    ms: 'API Pembangun & Webhook Risev',
  },
  summary: {
    en: 'Connect Risev loyalty stamps, vouchers, sales, bookings, and catalogue with AutoCount/external POS bridges, WooCommerce/Shopify stores, accounting dashboards, and n8n/Make/Zapier automations. Download the OpenAPI 3.1 spec at /openapi-v1.json.',
    ms: 'Sambungkan setem kesetiaan, baucar, jualan, tempahan dan katalog Risev dengan POS luar (seperti AutoCount), kedai e-dagang (WooCommerce/Shopify), papan pemuka perakaunan, serta automasi n8n/Make/Zapier. Muat turun spesifikasi OpenAPI 3.1 di /openapi-v1.json.',
  },
  readTime: { en: '10 min read', ms: '10 min bacaan' },
  icon: 'code',
  keywords: [
    'api',
    'rest',
    'webhook',
    'webhooks',
    'openapi',
    'bearer',
    'rsv_live',
    'hmac',
    'sha256',
    'idempotency',
    'autocount',
    'storehub',
    'woocommerce',
    'shopify',
    'n8n',
    'make',
    'zapier',
    'integration',
    'integrasi',
    'pembangun',
    'kunci api',
  ],
  overview: [
    {
      stepNo: '01',
      label: { en: 'Create an API key', ms: 'Cipta kunci API' },
      detail: {
        en: 'Owner-only keys with scoped permissions and SHA-256 storage.',
        ms: 'Kunci khas pemilik dengan skop kebenaran dan storan SHA-256.',
      },
    },
    {
      stepNo: '02',
      label: { en: 'Call /api/v1 endpoints', ms: 'Panggil titik akhir /api/v1' },
      detail: {
        en: '10 REST routes for customers, stamps, vouchers, sales, bookings & catalogue.',
        ms: '10 laluan REST untuk pelanggan, setem, baucar, jualan, tempahan & katalog.',
      },
    },
    {
      stepNo: '03',
      label: { en: 'Verify webhooks (HMAC)', ms: 'Sahkan webhook (HMAC)' },
      detail: {
        en: 'Real-time signed HTTPS callbacks with automatic retries and delivery logs.',
        ms: 'Panggilan balik HTTPS bertandatangan masa nyata dengan cubaan semula automatik.',
      },
    },
    {
      stepNo: '04',
      label: { en: 'Connect POS & n8n', ms: 'Sambung POS & n8n' },
      detail: {
        en: 'Idempotent patterns for AutoCount Desktop, WooCommerce, and n8n/Make.',
        ms: 'Corak idempoten untuk AutoCount Desktop, WooCommerce dan n8n/Make.',
      },
    },
  ],
  steps: [
    {
      number: '01',
      title: { en: 'Authentication, Scopes & Rate Limits', ms: 'Pengesahan, Skop & Had Kadar' },
      duration: { en: '2 min', ms: '2 min' },
      path: {
        en: 'Settings → Account & Security → Developer API & Webhooks (Owner only)',
        ms: 'Tetapan → Akaun & Keselamatan → API Pembangun & Webhook (Pemilik sahaja)',
      },
      intro: {
        en: 'Every Risev merchant starts with Starter API access included, and PRO unlocks higher quotas for multi-system production integrations. Staff accounts can never view, create, or revoke keys.',
        ms: 'Setiap peniaga Risev mendapat akses API Permulaan secara percuma, manakala pelan PRO membuka kuota tinggi untuk integrasi produksi. Akaun staf tidak boleh melihat, mencipta atau membatalkan kunci API.',
      },
      instructions: {
        en: [
          'Open Settings → Developer API & Webhooks as the store owner and click "New API Key".',
          'Pick only the scopes your integration needs (for example, `stamps:write` and `customers:read` for an external POS bridge).',
          'Copy the generated secret (`rsv_live_...`) immediately — for security it is hashed with SHA-256 and shown only once.',
          'Send the key in the `Authorization: Bearer rsv_live_...` header against Base URL `https://api.risev.app/api/v1` (OpenAPI 3.1 spec: `https://docs.risev.app/openapi-v1.json`).',
        ],
        ms: [
          'Buka Tetapan → API Pembangun & Webhook sebagai pemilik kedai dan tekan "Kunci API Baharu".',
          'Pilih hanya skop yang diperlukan integrasi anda (contohnya `stamps:write` dan `customers:read` untuk jambatan POS luar).',
          'Salin kunci rahsia (`rsv_live_...`) serta-merta — atas faktor keselamatan ia dicincang dengan SHA-256 dan dipaparkan sekali sahaja.',
          'Hantar kunci melalui pengepala `Authorization: Bearer rsv_live_...` ke URL Asas `https://api.risev.app/api/v1` (spesifikasi OpenAPI 3.1: `https://docs.risev.app/openapi-v1.json`).',
        ],
      },
      table: {
        title: { en: 'Plan Quotas & Rate Limits', ms: 'Kuota Pelan & Had Kadar' },
        subtitle: {
          en: 'All responses include X-RateLimit-Limit, X-RateLimit-Remaining, and X-RateLimit-Reset headers.',
          ms: 'Semua respons menyertakan pengepala X-RateLimit-Limit, X-RateLimit-Remaining dan X-RateLimit-Reset.',
        },
        textColumns: true,
        headers: {
          en: ['Limit', 'Starter (Free)', 'PRO Plan'],
          ms: ['Had', 'Permulaan (Percuma)', 'Pelan PRO'],
        },
        rows: {
          en: [
            { cells: ['Active API keys', '1 key', 'Up to 10 keys'] },
            { cells: ['Webhook endpoints', '1 endpoint', 'Up to 10 endpoints'] },
            { cells: ['Daily request quota (UTC)', '500 requests / day', '50,000 requests / day'], boldRow: true },
            { cells: ['Burst rate limit', '60 req / min', '60 req / min per key (180 / min store)'] },
            { cells: ['Pagination cap', 'Max 100 items / page', 'Max 100 items / page'] },
          ],
          ms: [
            { cells: ['Kunci API aktif', '1 kunci', 'Sehingga 10 kunci'] },
            { cells: ['Titik akhir webhook', '1 titik akhir', 'Sehingga 10 titik akhir'] },
            { cells: ['Kuota permintaan harian (UTC)', '500 permintaan / hari', '50,000 permintaan / hari'], boldRow: true },
            { cells: ['Had kadar puncak', '60 perm. / min', '60 perm. / min setiap kunci (180 / min kedai)'] },
            { cells: ['Had halaman senarai', 'Maks 100 item / halaman', 'Maks 100 item / halaman'] },
          ],
        },
      },
      callout: {
        kind: 'warning',
        title: { en: 'Strict COGS & Payroll Privacy', ms: 'Privasi Kos & Gaji Ketat' },
        body: {
          en: 'Risev NEVER exposes supplier cost (`cost_price`, `unit_cost`, `cogs_total`, `option.cost`) or staff payroll/payslips through any `/api/v1/` endpoint — even if an API key has all scopes enabled.',
          ms: 'Risev TIDAK PERNAH mendedahkan kos pembekal (`cost_price`, `unit_cost`, `cogs_total`, `option.cost`) atau slip gaji staf melalui mana-mana laluan `/api/v1/` — walaupun kunci API mempunyai semua skop.',
        },
      },
    },
    {
      number: '02',
      title: { en: 'Core REST Endpoints Reference (V1)', ms: 'Rujukan Titik Akhir REST Teras (V1)' },
      duration: { en: '3 min', ms: '3 min' },
      intro: {
        en: 'Every endpoint derives `merchant_id` strictly from your Bearer API key and returns uniform `{ "data": ..., "meta": ... }` or `{ "error": { "code", "message" } }` JSON envelopes.',
        ms: 'Setiap titik akhir mengambil `merchant_id` terus daripada kunci API Bearer anda dan memulangkan format JSON seragam `{ "data": ..., "meta": ... }` atau `{ "error": { "code", "message" } }`.',
      },
      instructions: {
        en: [
          'Quick connectivity check (curl): `curl -H "Authorization: Bearer rsv_live_YOUR_KEY" https://api.risev.app/api/v1/store`',
          'Award 1 stamp per external receipt safely: `curl -X POST https://api.risev.app/api/v1/stamps/award -H "Authorization: Bearer rsv_live_YOUR_KEY" -H "Content-Type: application/json" -H "Idempotency-Key: autocount-CS-00123" -d \'{"phone":"+60123456789","customer_name":"Aina","stamps":1,"bill_amount":28.50,"external_ref":"CS-00123"}\'`',
          'Verify & redeem a customer voucher at your website/POS checkout: call `GET /vouchers/verify?code=WV-XXXX-XXXX&bill_amount=45` first, then `POST /vouchers/redeem` with an `Idempotency-Key`.',
        ],
        ms: [
          'Ujian sambungan pantas (curl): `curl -H "Authorization: Bearer rsv_live_KUNCI_ANDA" https://api.risev.app/api/v1/store`',
          'Beri 1 setem bagi setiap resit POS luar dengan selamat: `curl -X POST https://api.risev.app/api/v1/stamps/award -H "Authorization: Bearer rsv_live_KUNCI_ANDA" -H "Content-Type: application/json" -H "Idempotency-Key: autocount-CS-00123" -d \'{"phone":"+60123456789","customer_name":"Aina","stamps":1,"bill_amount":28.50,"external_ref":"CS-00123"}\'`',
          'Sahkan & tebus baucar pelanggan di laman web/POS anda: panggil `GET /vouchers/verify?code=WV-XXXX-XXXX&bill_amount=45` dahulu, kemudian `POST /vouchers/redeem` bersama `Idempotency-Key`.',
        ],
      },
      table: {
        title: { en: 'All 10 V1 Endpoints & Required Scopes', ms: 'Kesemua 10 Titik Akhir V1 & Skop Diperlukan' },
        textColumns: true,
        headers: {
          en: ['Method & Path', 'Required Scope', 'Purpose'],
          ms: ['Kaedah & Laluan', 'Skop Diperlukan', 'Tujuan'],
        },
        rows: {
          en: [
            { cells: ['GET /api/v1/store', 'store:read', 'Store profile, currency, timezone, branches & loyalty programs'] },
            { cells: ['GET /api/v1/customers', 'customers:read', 'Paginated store customers, ?search=, or ?phone= lookup'] },
            { cells: ['POST /api/v1/customers', 'customers:write', 'Idempotent customer upsert & loyalty card enrollment'] },
            { cells: ['POST /api/v1/stamps/award', 'stamps:write', 'Idempotent stamp/points award + external sale & auto-vouchers'] },
            { cells: ['GET /api/v1/vouchers/verify', 'vouchers:read', 'Validate WV-... voucher code, discount & eligible items'] },
            { cells: ['POST /api/v1/vouchers/redeem', 'vouchers:redeem', 'Atomically redeem a voucher code with Idempotency-Key'] },
            { cells: ['GET /api/v1/sales', 'sales:read', 'Paginated sales & receipt line items (?from, ?to, ?branch_id)'] },
            { cells: ['GET /api/v1/bookings', 'bookings:read', 'Paginated bookings (?from, ?to, ?status, ?branch_id)'] },
            { cells: ['GET /api/v1/bookings/{id}', 'bookings:read', 'Fetch a single booking scoped to your store'] },
            { cells: ['GET /api/v1/catalogue', 'catalogue:read', 'Active items, option groups & stock levels (COGS-free)'] },
          ],
          ms: [
            { cells: ['GET /api/v1/store', 'store:read', 'Profil kedai, mata wang, zon masa, cawangan & program kesetiaan'] },
            { cells: ['GET /api/v1/customers', 'customers:read', 'Senarai pelanggan kedai berhalaman, ?search= atau carian ?phone='] },
            { cells: ['POST /api/v1/customers', 'customers:write', 'Daftar atau kemas kini pelanggan & kad kesetiaan secara idempoten'] },
            { cells: ['POST /api/v1/stamps/award', 'stamps:write', 'Beri setem/mata + rekod jualan luar & baucar ganjaran automatik'] },
            { cells: ['GET /api/v1/vouchers/verify', 'vouchers:read', 'Sahkan kod baucar WV-..., diskaun & item layak'] },
            { cells: ['POST /api/v1/vouchers/redeem', 'vouchers:redeem', 'Tebus kod baucar secara atomik dengan Idempotency-Key'] },
            { cells: ['GET /api/v1/sales', 'sales:read', 'Rekod jualan & item resit berhalaman (?from, ?to, ?branch_id)'] },
            { cells: ['GET /api/v1/bookings', 'bookings:read', 'Senarai tempahan berhalaman (?from, ?to, ?status, ?branch_id)'] },
            { cells: ['GET /api/v1/bookings/{id}', 'bookings:read', 'Ambil butiran satu tempahan milik kedai anda'] },
            { cells: ['GET /api/v1/catalogue', 'catalogue:read', 'Item aktif, kumpulan pilihan & baki stok (tanpa kos COGS)'] },
          ],
        },
      },
    },
    {
      number: '03',
      title: { en: 'Outgoing Webhooks & HMAC Signature Verification', ms: 'Webhook Keluar & Pengesahan Tandatangan HMAC' },
      duration: { en: '3 min', ms: '3 min' },
      path: {
        en: 'Settings → Developer API & Webhooks → Webhooks tab',
        ms: 'Tetapan → API Pembangun & Webhook → Tab Webhook',
      },
      intro: {
        en: 'Subscribe any public HTTPS endpoint (port 443) to receive real-time events. Risev signs every request with HMAC-SHA256 using your endpoint’s `whsec_...` secret and retries failed deliveries at 1 min, 5 min, and 15 min.',
        ms: 'Langgan mana-mana titik akhir HTTPS awam (port 443) untuk menerima acara masa nyata. Risev menandatangani setiap permintaan dengan HMAC-SHA256 menggunakan rahsia `whsec_...` anda dan mencuba semula secara automatik pada 1 min, 5 min dan 15 min.',
      },
      instructions: {
        en: [
          'Every webhook POST includes headers: `X-Risev-Event`, `X-Risev-Delivery-Id`, `X-Risev-Timestamp` (Unix seconds), and `X-Risev-Signature` (`t=<timestamp>,v1=<hex_hmac>`).',
          'Verify the signature before trusting the payload: compute `HMAC_SHA256(secret, timestamp + "." + rawRequestBody)` and compare with `v1` using constant-time comparison (`crypto.timingSafeEqual` in Node.js or `hash_equals` in PHP).',
          'Reject timestamps older than 5 minutes to protect against replay attacks, and return any HTTP `2xx` within 5 seconds.',
          'Use the built-in "Send Test" button in the Webhooks tab and inspect payload/response excerpts under the Logs tab.',
        ],
        ms: [
          'Setiap POST webhook menyertakan pengepala: `X-Risev-Event`, `X-Risev-Delivery-Id`, `X-Risev-Timestamp` (saat Unix) dan `X-Risev-Signature` (`t=<timestamp>,v1=<hex_hmac>`).',
          'Sahkan tandatangan sebelum memproses data: kira `HMAC_SHA256(secret, timestamp + "." + rawRequestBody)` dan bandingkan dengan `v1` menggunakan perbandingan masa tetap (`crypto.timingSafeEqual` di Node.js atau `hash_equals` di PHP).',
          'Tolak cap masa yang melebihi 5 minit untuk mengelak serangan ulangan, dan balas kod HTTP `2xx` dalam masa 5 saat.',
          'Gunakan butang "Hantar Ujian" di tab Webhook dan semak rekod hantaran serta muatan di tab Rekod Log.',
        ],
      },
      table: {
        title: { en: 'Supported Webhook Events (V1)', ms: 'Acara Webhook Disokong (V1)' },
        textColumns: true,
        headers: {
          en: ['Event Name', 'Triggered When'],
          ms: ['Nama Acara', 'Dicetuskan Apabila'],
        },
        rows: {
          en: [
            { cells: ['customer.created', 'A new customer enrolls in your store loyalty card'] },
            { cells: ['stamp.awarded', 'A customer earns 1 or more stamps (POS, booking, or API)'] },
            { cells: ['voucher.issued', 'A milestone, completion, birthday, or campaign voucher is issued'] },
            { cells: ['voucher.redeemed', 'A customer voucher is redeemed at POS or via API'] },
            { cells: ['transaction.completed', 'An earn sale transaction is recorded in your ledger'] },
            { cells: ['booking.created', 'A new customer booking is created'] },
            { cells: ['booking.updated', 'A booking status, date, time, or assigned staff changes'] },
          ],
          ms: [
            { cells: ['customer.created', 'Pelanggan baharu mendaftar kad kesetiaan kedai anda'] },
            { cells: ['stamp.awarded', 'Pelanggan menerima 1 atau lebih setem (POS, tempahan atau API)'] },
            { cells: ['voucher.issued', 'Baucar pencapaian, lengkap setem, hari jadi atau kempen dikeluarkan'] },
            { cells: ['voucher.redeemed', 'Baucar pelanggan ditebus di POS atau melalui API'] },
            { cells: ['transaction.completed', 'Transaksi jualan direkodkan dalam lejar kedai anda'] },
            { cells: ['booking.created', 'Tempahan pelanggan baharu dicipta'] },
            { cells: ['booking.updated', 'Status, tarikh, masa atau staf tempahan dikemas kini'] },
          ],
        },
      },
    },
    {
      number: '04',
      title: { en: 'Integration Recipes (n8n, WooCommerce & AutoCount POS)', ms: 'Resipi Integrasi (n8n, WooCommerce & AutoCount POS)' },
      duration: { en: '2 min', ms: '2 min' },
      intro: {
        en: 'Use these proven patterns to go live in under 15 minutes without duplicate stamps or missed orders.',
        ms: 'Gunakan corak terbukti ini untuk mula berintegrasi dalam masa bawah 15 minit tanpa setem berganda atau pesanan tercicir.',
      },
      instructions: {
        en: [
          'n8n / Make / Zapier: Add a Webhook Trigger node, copy its HTTPS URL into Risev Settings → Developer API → Webhooks, and subscribe to `customer.created` or `stamp.awarded` to sync directly to Google Sheets, CRM, or WhatsApp automations.',
          'WooCommerce / Shopify: On order paid webhook, call `POST /api/v1/stamps/award` with `Idempotency-Key: shopify-order-{{order_id}}`, customer phone, and `bill_amount`. If the webhook fires twice, Risev replays the original response (`X-Idempotent-Replayed: true`) and never double-stamps.',
          'AutoCount Windows Desktop POS Bridge: Because AutoCount Desktop runs locally on Windows SQL Server, run a lightweight local sync script every 1–2 minutes that reads new completed receipts with a customer phone number and posts `POST /api/v1/stamps/award` using `Idempotency-Key: autocount-{{DocNo}}` and `external_ref: "{{DocNo}}"`.',
        ],
        ms: [
          'n8n / Make / Zapier: Tambah nod Webhook Trigger, salin URL HTTPS ke Tetapan Risev → API Pembangun → Webhook, dan langgan `customer.created` atau `stamp.awarded` untuk sinkronisasi terus ke Google Sheets, CRM atau automasi WhatsApp.',
          'WooCommerce / Shopify: Pada webhook pesanan dibayar, panggil `POST /api/v1/stamps/award` dengan `Idempotency-Key: order-{{order_id}}`, nombor telefon pelanggan dan `bill_amount`. Jika webhook dihantar dua kali, Risev memulangkan respons asal (`X-Idempotent-Replayed: true`) tanpa memberi setem berganda.',
          'Jambatan AutoCount POS Desktop (Windows): Memandangkan AutoCount Desktop berjalan secara lokal pada Windows SQL Server, jalankan skrip sinkronisasi ringan setiap 1–2 minit untuk membaca resit baharu yang mempunyai nombor telefon pelanggan dan hantar ke `POST /api/v1/stamps/award` menggunakan `Idempotency-Key: autocount-{{DocNo}}` serta `external_ref: "{{DocNo}}"`.',
        ],
      },
      callout: {
        kind: 'tip',
        title: { en: 'Always pass Idempotency-Key on retries', ms: 'Sentiasa sertakan Idempotency-Key untuk cubaan semula' },
        body: {
          en: 'Reusing the same `Idempotency-Key` with the exact same JSON body returns the saved response for 24 hours. Reusing the same key with a different payload returns `409 IDEMPOTENCY_CONFLICT` to protect against accidental double-writes.',
          ms: 'Menggunakan semula `Idempotency-Key` yang sama dengan badan JSON yang sama akan memulangkan respons tersimpan selama 24 jam. Menggunakan kunci sama dengan muatan berbeza akan memulangkan `409 IDEMPOTENCY_CONFLICT` bagi mengelak rekod berganda.',
        },
      },
    },
  ],
  checklistTitle: { en: 'Go-Live Integration Checklist', ms: 'Senarai Semak Sebelum Lancar Integrasi' },
  checklists: [
    {
      heading: { en: 'Before Production Launch', ms: 'Sebelum Pelancaran Produksi' },
      items: {
        en: [
          'Store your `rsv_live_...` API key in server environment variables (never inside frontend browser JS or mobile apps).',
          'Pass a deterministic `Idempotency-Key` on every `POST /stamps/award`, `POST /vouchers/redeem`, and `POST /customers` call.',
          'Verify `X-Risev-Signature` (HMAC-SHA256) on your webhook receiver before processing events.',
          'Return HTTP 200 quickly (under 5 seconds) from your webhook handler and process slow jobs asynchronously.',
        ],
        ms: [
          'Simpan kunci API `rsv_live_...` dalam pemboleh ubah persekitaran pelayan (jangan sekali-kali letak dalam kod pelayar atau aplikasi mudah alih).',
          'Sertakan `Idempotency-Key` yang konsisten pada setiap panggilan `POST /stamps/award`, `POST /vouchers/redeem` dan `POST /customers`.',
          'Sahkan pengepala `X-Risev-Signature` (HMAC-SHA256) pada penerima webhook sebelum memproses acara.',
          'Balas HTTP 200 dengan pantas (bawah 5 saat) dari pengendali webhook anda dan jalankan tugasan berat secara tidak segerak.',
        ],
      },
    },
  ],
  faqs: [
    {
      question: {
        en: 'Can my staff create or view API keys?',
        ms: 'Bolehkah staf saya mencipta atau melihat kunci API?',
      },
      answer: {
        en: 'No. Developer API & Webhooks is strictly owner-only — both in the app UI and on the server. Staff accounts cannot view keys, secrets, or webhook endpoints.',
        ms: 'Tidak. API Pembangun & Webhook hanya untuk pemilik kedai sahaja — di antaramuka aplikasi dan juga disahkan di pelayan. Akaun staf tidak boleh melihat kunci, rahsia atau titik akhir webhook.',
      },
    },
    {
      question: {
        en: 'What happens if my webhook server goes down temporarily?',
        ms: 'Apa berlaku jika pelayan webhook saya tergendala buat sementara waktu?',
      },
      answer: {
        en: 'Risev queues all webhook deliveries asynchronously and automatically retries after 1 minute, 5 minutes, and 15 minutes. You can also click "Redeliver" on any failed delivery in Settings → Developer API → Logs.',
        ms: 'Risev membariskan semua hantaran webhook secara tidak segerak dan mencuba semula secara automatik selepas 1 minit, 5 minit dan 15 minit. Anda juga boleh tekan "Hantar Semula" bagi mana-mana rekod gagal di Tetapan → API Pembangun → Rekod Log.',
      },
    },
    {
      question: {
        en: 'Does the API expose my product supplier costs or staff payroll?',
        ms: 'Adakah API mendedahkan kos pembekal produk atau gaji staf saya?',
      },
      answer: {
        en: 'Never. All `/api/v1/` responses use strict public-safe allowlists that exclude `cost_price`, `unit_cost`, `cogs_total`, option costs, and staff payroll records.',
        ms: 'Tidak sekali-kali. Semua respons `/api/v1/` menggunakan senarai putih ketat yang mengecualikan `cost_price`, `unit_cost`, `cogs_total`, kos pilihan dan rekod gaji staf.',
      },
    },
  ],
  glossary: [
    {
      term: { en: 'Idempotency-Key', ms: 'Idempotency-Key' },
      definition: {
        en: 'A unique client-generated header (such as your POS receipt number) that guarantees retried write requests execute only once within 24 hours.',
        ms: 'Pengepala unik janaan pelanggan (seperti nombor resit POS anda) yang menjamin permintaan tulis yang diulang hanya dilaksanakan sekali dalam tempoh 24 jam.',
      },
    },
    {
      term: { en: 'HMAC-SHA256 Signature', ms: 'Tandatangan HMAC-SHA256' },
      definition: {
        en: 'Cryptographic hash sent in `X-Risev-Signature` proving a webhook payload came from Risev and was not tampered with.',
        ms: 'Cincangan kriptografi dalam `X-Risev-Signature` yang membuktikan muatan webhook benar-benar datang daripada Risev dan tidak diubah.',
      },
    },
    {
      term: { en: 'Scope', ms: 'Skop' },
      definition: {
        en: 'A granular permission granted to an API key (e.g. `stamps:write`, `sales:read`) following least-privilege security.',
        ms: 'Kebenaran khusus yang diberikan kepada kunci API (cth. `stamps:write`, `sales:read`) mengikut prinsip keselamatan akses minimum.',
      },
    },
  ],
  pdfFileName: {
    en: 'Risev-Developer-API-and-Webhooks-V1-EN.pdf',
    ms: 'Risev-API-Pembangun-dan-Webhook-V1-BM.pdf',
  },
};
