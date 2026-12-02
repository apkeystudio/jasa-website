
# MASTER SEO + AEO GOOGLE
## Standard Website Optimization Framework

Version: 1.0
Last Updated: 2026-12-02

---

# 1. OBJECTIVE

Dokumen ini menjadi standar optimasi setiap halaman website
agar memenuhi praktik SEO Google dan AEO (Answer Engine Optimization).

Target:
- Mempermudah Googlebot menemukan halaman.
- Memastikan halaman dapat di-crawl.
- Memastikan halaman memenuhi syarat indexing.
- Mengoptimalkan relevansi keyword.
- Meningkatkan kualitas konten.
- Mempermudah mesin pencari memahami informasi.
- Meningkatkan peluang konten dipahami sistem AI Search.

Catatan:
Tidak ada standar yang menjamin indexing instan atau ranking tertentu.

---

# 2. TECHNICAL SEO

## 2.1 HTTP Status

Standar:
- Halaman aktif: HTTP 200.
- Redirect permanen: 301 jika diperlukan.
- Halaman tidak ditemukan: 404 atau 410.
- Hindari redirect chain.
- Hindari soft 404.

## 2.2 HTTPS

Semua halaman wajib menggunakan HTTPS.

## 2.3 Robots Meta

Halaman yang ingin diindeks:

<meta name="robots" content="index, follow">

Pastikan tidak ada:
- noindex
- nofollow yang tidak disengaja
- X-Robots-Tag: noindex

## 2.4 Canonical URL

Setiap halaman memiliki canonical yang benar.

Contoh:

<link rel="canonical"
href="https://domainanda.com/artikel/">

## 2.5 Robots.txt

Contoh:

User-agent: *
Allow: /

Sitemap: https://domainanda.com/sitemap.xml

Sesuaikan aturan berdasarkan struktur website.

## 2.6 XML Sitemap

Sitemap wajib:
- Menggunakan URL canonical.
- Hanya memuat halaman yang layak diindeks.
- Menghindari URL redirect.
- Menghindari URL error.
- Memiliki lastmod yang akurat.
- Diperbarui ketika konten berubah.

---

# 3. ON-PAGE SEO

## 3.1 SEO Title

Standar:
- Unik pada setiap halaman.
- Menjelaskan topik utama.
- Keyword utama digunakan secara natural.
- Tidak melakukan keyword stuffing.
- Sesuai dengan isi halaman.

## 3.2 Meta Description

Standar:
- Unik.
- Informatif.
- Menggambarkan isi halaman.
- Menjelaskan manfaat bagi pengguna.
- Tidak berisi pengulangan keyword berlebihan.

## 3.3 Heading Structure

Struktur:

H1: Judul utama halaman

H2: Pembahasan utama

H3: Subpembahasan

H4: Detail tambahan jika diperlukan

Gunakan heading berdasarkan hierarki informasi,
bukan sekadar untuk memperbesar tulisan.

## 3.4 URL Structure

Contoh:

https://domainanda.com/jasa-pembuatan-website/

Standar:
- Singkat.
- Deskriptif.
- Menggunakan huruf kecil.
- Menggunakan tanda hubung.
- Menghindari parameter tidak diperlukan.

## 3.5 Image SEO

Setiap gambar:
- Menggunakan nama file deskriptif.
- Memiliki ALT yang relevan.
- Dikompresi.
- Menggunakan format modern jika sesuai.
- Memiliki dimensi yang sesuai.
- Menggunakan lazy loading untuk gambar yang tidak berada di area awal.

---

# 4. CONTENT SEO

Setiap halaman wajib memiliki:

1. Informasi yang bermanfaat.
2. Konten original.
3. Penjelasan yang jelas.
4. Struktur heading.
5. Informasi yang relevan dengan search intent.
6. Internal linking.
7. Referensi jika diperlukan.
8. Identitas penulis jika relevan.
9. Tidak melakukan keyword stuffing.
10. Tidak membuat konten hanya untuk memanipulasi ranking.

## Content Structure

# H1: Judul Utama

## Direct Answer

Jawab pertanyaan utama pengguna secara langsung.

## H2: Pengertian Topik

Berikan definisi dan konteks.

## H2: Manfaat

Jelaskan manfaat utama.

## H2: Cara Kerja

Berikan penjelasan dan tahapan.

## H2: Informasi Pendukung

Tambahkan data, contoh, atau tabel.

## H2: FAQ

Jawab pertanyaan relevan.

## H2: Kesimpulan

Rangkum informasi utama.

## Author & References

Cantumkan identitas penulis dan sumber yang relevan.

---

# 5. AEO - ANSWER ENGINE OPTIMIZATION

Tujuan AEO adalah membuat informasi mudah dipahami
oleh mesin pencari dan sistem berbasis AI.

## 5.1 Direct Answer

Letakkan jawaban utama dekat awal pembahasan.

## 5.2 Question-Based Headings

Contoh:

- Apa itu SEO?
- Bagaimana cara kerja SEO?
- Apa manfaat SEO?
- Bagaimana cara meningkatkan indexing?
- Apa perbedaan SEO dan AEO?

## 5.3 Entity Optimization

Jelaskan entitas secara konsisten.

Contoh:
- Nama organisasi.
- Nama produk.
- Nama layanan.
- Nama merek.
- Nama penulis.
- Lokasi.
- Hubungan antarentitas.

## 5.4 Semantic Context

Gunakan istilah yang relevan dengan topik.

Hindari mengulang keyword utama secara berlebihan.

## 5.5 Verifiable Information

Informasi faktual harus:
- Akurat.
- Dapat diperiksa.
- Memiliki sumber jika diperlukan.
- Tidak mengandung klaim palsu.

## 5.6 Answer Formatting

Gunakan:
- Definisi singkat.
- Paragraf informatif.
- Daftar.
- Tabel.
- Langkah-langkah.
- FAQ yang relevan.

Tidak ada format jawaban yang menjamin kutipan AI.

---

# 6. STRUCTURED DATA

Gunakan JSON-LD sesuai jenis halaman.

Schema yang dapat dipertimbangkan:

- Organization
- WebSite
- WebPage
- Article
- BlogPosting
- BreadcrumbList
- Product
- Service
- LocalBusiness
- Person
- VideoObject

Aturan:
- Data harus sesuai dengan konten halaman.
- Jangan membuat informasi palsu.
- Jangan menggunakan schema yang tidak relevan.
- Validasi implementasi.
- Jangan menganggap schema menjamin rich results.

Dokumentasi:
https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data

---

# 7. INTERNAL LINKING

Standar:
- Gunakan anchor text deskriptif.
- Hubungkan halaman yang relevan.
- Hindari broken links.
- Pastikan halaman penting dapat ditemukan.
- Buat struktur kategori yang logis.
- Hindari orphan pages.

Contoh:

Artikel SEO
  |
  +-- Panduan Technical SEO
  |
  +-- Panduan On-Page SEO
  |
  +-- Panduan AEO
  |
  +-- Panduan Google Search Console

---

# 8. PERFORMANCE & MOBILE SEO

Optimalkan Core Web Vitals.

Target:
- LCP <= 2.5 detik.
- INP <= 200 ms.
- CLS <= 0.1.

Perhatikan:
- Responsive design.
- Ukuran gambar.
- Font loading.
- JavaScript.
- CSS.
- Server response.
- Caching.
- Render blocking resources.

Dokumentasi:
https://web.dev/articles/vitals

---

# 9. GOOGLE INDEXING WORKFLOW

Setiap halaman baru harus melalui proses berikut:

1. Publish halaman.
2. Pastikan HTTP 200.
3. Periksa robots.txt.
4. Periksa meta robots.
5. Periksa canonical.
6. Pastikan halaman dapat di-render.
7. Masukkan URL ke XML Sitemap.
8. Hubungkan melalui internal link.
9. Buka Google Search Console.
10. Jalankan URL Inspection.
11. Jalankan Test Live URL.
12. Request Indexing jika memenuhi syarat.
13. Pantau status indexing.

Google Search Console:
https://search.google.com/search-console/

Catatan:
Request Indexing bukan jaminan halaman akan diindeks.

Jangan menggunakan Google Indexing API untuk artikel biasa.
API tersebut memiliki cakupan penggunaan terbatas.

---

# 10. GOOGLE SEARCH CONSOLE MONITORING

Pantau:

- Page Indexing.
- Crawl Stats.
- Core Web Vitals.
- HTTPS.
- Manual Actions.
- Security Issues.
- Search Performance.

Periksa:
- Indexed pages.
- Crawled - currently not indexed.
- Discovered - currently not indexed.
- Duplicate without user-selected canonical.
- Alternate page with proper canonical.
- Blocked by robots.txt.

---

# 11. CONTENT AUTHORITY & E-E-A-T

Bangun kualitas dan kredibilitas melalui:

- Experience.
- Expertise.
- Authoritativeness.
- Trustworthiness.

Implementasi:
- Identitas penulis.
- Profil organisasi.
- Informasi kontak.
- Halaman About.
- Referensi yang kredibel.
- Pengalaman nyata.
- Informasi bisnis yang konsisten.
- Transparansi informasi.

E-E-A-T bukan skor ranking tunggal.

---

# 12. AI SEARCH ACCESSIBILITY

Pastikan konten utama:
- Dapat diakses tanpa hambatan teknis.
- Memiliki informasi yang jelas.
- Tidak hanya tersedia melalui interaksi JavaScript yang sulit dirender.
- Memiliki struktur semantik.
- Tidak memblokir crawler yang memang ingin diizinkan.

Periksa kebijakan crawler sesuai kebutuhan.

Tidak ada file khusus atau schema khusus yang menjamin
website akan dikutip oleh ChatGPT atau AI Search.

---

# 13. FINAL SEO + AEO CHECKLIST

## Technical SEO

- [ ] HTTP 200
- [ ] HTTPS aktif
- [ ] Robots.txt benar
- [ ] Tidak ada noindex yang tidak disengaja
- [ ] Canonical benar
- [ ] Sitemap valid
- [ ] Mobile responsive
- [ ] Tidak ada broken links

## On-Page SEO

- [ ] SEO title unik
- [ ] Meta description unik
- [ ] H1 tersedia
- [ ] H2/H3 terstruktur
- [ ] URL deskriptif
- [ ] Keyword natural
- [ ] Internal links tersedia
- [ ] Image ALT tersedia

## AEO

- [ ] Jawaban langsung
- [ ] Definisi jelas
- [ ] Heading berbasis pertanyaan
- [ ] Informasi faktual
- [ ] Entity jelas
- [ ] Konteks pembahasan lengkap
- [ ] Referensi tersedia jika diperlukan
- [ ] Konten mudah dipahami

## Structured Data

- [ ] Schema sesuai jenis halaman
- [ ] JSON-LD valid
- [ ] Informasi schema sesuai halaman
- [ ] Tidak ada markup palsu

## Indexing

- [ ] Sitemap disubmit
- [ ] URL Inspection dilakukan
- [ ] Live Test berhasil
- [ ] Request Indexing dilakukan jika diperlukan
- [ ] Status indexing dipantau

---

# 14. OFFICIAL GOOGLE REFERENCES

Google Search Essentials:
https://developers.google.com/search/docs/essentials

Google SEO Starter Guide:
https://developers.google.com/search/docs/fundamentals/seo-starter-guide

Google Crawling and Indexing:
https://developers.google.com/search/docs/fundamentals/get-started

Google Structured Data:
https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data

Google Search Console:
https://search.google.com/search-console/

Google AI Features Documentation:
https://developers.google.com/search/docs/fundamentals/ai-optimization-guide

Core Web Vitals:
https://web.dev/articles/vitals

---

# END OF DOCUMENT

MASTER SEO + AEO GOOGLE FRAMEWORK
