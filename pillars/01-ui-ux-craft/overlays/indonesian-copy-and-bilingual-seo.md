# Overlay: Indonesian Copywriting, Bilingual SEO & Demo UX

Surface-specific deltas from `indonesian-web-copywriting` and `bilingual-seo-and-web-growth`. Static copy checker: `../../../_tools/check-indonesian-copy.mjs`.

## 1. Indonesian Register Matrix & Pronouns

Hold one register tier per surface; shift one tier up toward formal clarity on high-stakes flows (payment failure, OTP, KYC, auth, legal consent).

| Tier | Register | Use For |
|---|---|---|
| 1 | Resmi / Baku | Corporate, enterprise, banking, legal, security, privacy |
| 2 | Semi-Formal Ramah (default) | B2B SaaS, agencies, fintech, ERP portals |
| 3 | Kasual Profesional | Retail, F&B, consumer apps, community stores |
| 4 | Gaul | Social media, promos, Gen-Z campaigns only |

- Never mix `Anda` and `kamu` on the same page. Always capitalize `Anda` (EYD V). Cap to once per 2-3 sentences; drop obvious possessives (`profil`, not `profil Anda`).
- `Kami` (exclusive: brand acting alone) for promises, support, delivery. `Kita` (inclusive) only when the reader genuinely participates.
- WhatsApp greeting: `Bapak/Ibu [Nama]` (cold B2B) / `Kak [Nama]` (consumer, retail, F&B, agency). Pre-fill `wa.me` links; offer `Tanya via WhatsApp`, `WhatsApp Sales`, `Konsultasi Gratis`.

## 2. Loanwords, Anti-Calque Bans & Microcopy

**Keep in English (friction if translated):** `software`, `database`, `dashboard`, `real-time`, `workflow`, `approval`, `invoice`, `cloud`, `omnichannel`, `human error`, `QRIS`, `OTP`, `CSV`, `API`, `POS`, `ERP`, `CRM`, `SSO`, `PDF`.
**Localize to plain Indonesian:** `hak akses`, `pembukuan`, `laporan keuangan`, `tutup buku`, `stok`, `gudang`, `pengadaan`, `pembelian`, `pendampingan implementasi`.

**Banned stiff calques (avoid -> use):**
- `perangkat/peranti lunak` -> `software`/`aplikasi`
- `basis/pangkalan data` -> `database`
- `dasbor` -> `dashboard` (B2B) / `beranda`/`ringkasan` (consumer)
- `pratinjau` -> `lihat`/`cek`/`tampilan`/`preview`
- `kueri` -> `pencarian`/`kata kunci`/`tanya AI`
- `galat` -> real cause + fix; `perutean` -> `routing`; `peladen` -> `server`; `tembolok` -> `cache`
- `dwibahasa` -> `dua bahasa`/`bilingual`; `berbantuan AI` -> `berbasis AI`/`dibantu AI`
- `lugas` -> `jelas`/`simpel`; `menginisialisasi` -> `memulai`/`menyiapkan`
- `segarkan` -> `muat ulang`/`refresh`; `sunting` -> `ubah`/`edit`; `menyerahkan` -> `kirim`/`simpan`
- `muat naik`/`muat turun` (Malaysian) -> `unggah`/`unduh` or `upload`/`download`

**Banned English structural calques ("bahasa bule"):** dummy `sebuah`, non-physical `di mana`, `yang mana`, `oleh karena itu`/`dengan demikian` (use `sehingga`/`jadi`/period), `memungkinkan Anda untuk`, dummy `ini adalah`/`itu adalah`, `memberdayakan` (use `membantu`), `mulus` for "seamless", `membawa ... ke tingkat berikutnya`, `melakukan [pe-an]` chains (`melakukan pengecekan` -> `cek`).

**Banned tone/scale bugs:** Jaksel fillers (`literally`, `which is`, `basically`, `actually`, `prefer`, `make sure`, `honestly`, `kinda`), `!` on CTAs, bare `Tidak ada data`/`Invalid`/`Mohon tunggu`, *surat dinas* openers (`Bersama ini kami sampaikan...`).

**Syntax & UX microcopy:**
- Bare imperative verbs on CTAs (`Simpan`, `Kirim`, `Hapus`, `Ubah`, `Buat`, `Salin`, `Jadwalkan Demo`). Sentence case chrome.
- `10-18` words/sentence, max `1` `yang` per sentence.
- Active `me-` loading verbs (`Menyimpan perubahan...`). One-line toasts `< 60` chars (`Perubahan tersimpan.`).
- Errors state cause + fix (`Format email belum sesuai. Contoh: nama@domain.com`).
- Empty states state gap + CTA (`Belum ada proyek. Buat proyek pertama Anda.`).
- Localize `aria-label`, `alt`, `title`, `placeholder`, and `<html lang="id">`. Budget `+20-50%` width on buttons/tabs/pills.

## 3. Indonesian Formatting Table

| Type | Avoid | Use |
|---|---|---|
| Currency | `Rp. 1,500,000` | `Rp1.500.000` (omit `,00` on cards/dashboards) |
| Negative | `Rp-50.000` | `-Rp50.000` |
| Million / Billion / Thousand | `Rp5 M` (reads as 5B!), `Rp1.2 B`, `12K` | `Rp5 jt`, `Rp1,2 M`, `12 rb` (`T` = $10^{12}$) |
| Decimal / % | `12.5%` | `12,5%` |
| Date / Time | `08/17/2026`, `2:30 PM WIB` | `17 Agu 2026` (`Mei`, `Agu`, `Okt`, `Des`), `14.30 WIB` or `14:30 WIB` (one app-wide) |
| Relative time | `5 menit yang lalu` | `Baru saja`, `5 menit lalu`, `3 jam lalu` |

## 4. Reciprocal `hreflang` & Cloudflare Edge Caching

- Every localized URL pair must emit self-referential AND bidirectional `hreflang` return tags, plus `hreflang="x-default"` pointing to default landing/selector URL.
- Serve separate crawlable locale URLs (and separate URLs per currency on multi-currency storefronts). Never rewrite/redirect one URL by `CF-IPCountry` or `Accept-Language`, and never cloak Googlebot (US IP). Keep `robots.txt` and robots `meta` identical across locales.
- On Cloudflare Workers, personalize geo-suggested EN/ID banners **post-cache**. Avoid custom Worker cache keys that break single-URL purges (use Cache Rules or `Cache-Tag`). Note: `caches.default`/`caches.open` are PoP-local only and incompatible with Tiered Cache.

## 5. JSON-LD Structured Data & Core Web Vitals

Emit `<script type="application/ld+json">` matching visible copy exactly:
- **`Product` (merchant listing):** Server-render in initial HTML with `name`, `image`, and `offers` (`Offer`, not `AggregateOffer`), `price > 0`, ISO 4217 `priceCurrency`.
- **`LocalBusiness`:** Require `name` and `address` (`PostalAddress`). Combine subtypes via `@type` array (never `additionalType`), keep `priceRange < 100` chars, **omit** self-serving `review`/`aggregateRating` on own page.
- **`Event`:** One object per dedicated leaf URL (never on multi-event calendar index pages). Require `name`, `startDate` with ISO 8601 offset (`+07:00` WIB), `location.address`. *(Note: Indonesia is not currently in Google's Event rich-result region table.)*
- **`Organization` / `OnlineStore`:** Home/about page only, crawlable logo `>= 112x112px` legible on white.
- **Core Web Vitals (p75 field):** `LCP <= 2.5s`, `INP <= 200ms`, `CLS <= 0.1`. Pair lab `TBT` proxy with production `web-vitals` RUM.

## 6. Interactive Demo Onboarding

- Drop prospects straight into working interactive demos (`/demo`, `/demo/erp`, `/demo/ocr`, `/demo/omnichannel`) with optional on-demand contextual help and consultation CTAs. Never gate `/demo` behind forced upfront tutorial carousels (NN/G `n=70`: `SEQ 4.92` vs `5.49`, `p=0.047`).
