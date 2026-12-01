<script setup>
const emit = defineEmits(['back-home', 'search-suggestion']);

const suggestions = [
  'Seminar & Lokakarya Vokasi',
  'Agenda Festival & Dies Natalis',
  'Rekrutmen Ormawa SV'
];
</script>

<template>
  <div class="error-page-wrapper d-flex flex-column justify-content-between min-vh-100">
    <!-- Header Kiri Atas -->
    <header class="container-fluid px-4 px-lg-5 pt-4">
      <a
        href="#"
        class="d-inline-flex align-items-center gap-3 text-decoration-none"
        @click.prevent="emit('back-home')"
      >
        <div class="brand-logo-box d-flex align-items-center justify-content-center flex-shrink-0">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
            <path d="M6 12v5c3 3 9 3 12 0v-5" />
          </svg>
        </div>
        <div>
          <div class="d-flex align-items-center gap-2">
            <span class="brand-name fw-bold">SV Event</span>
            <span class="brand-uns-pill fw-bold">UNS</span>
          </div>
          <div class="brand-subtitle">Sekolah Vokasi Universitas Sebelas Maret</div>
        </div>
      </a>
    </header>

    <!-- Konten Kartu Utama 404 -->
    <main class="container px-3 px-md-4 my-4">
      <div class="error-card bg-white rounded-4 p-4 p-md-5 mx-auto position-relative overflow-hidden">
        <!-- Watermark Geometris Latar Belakang Kanan -->
        <svg
          class="bg-watermark-404 d-none d-md-block"
          width="320"
          height="320"
          viewBox="0 0 320 320"
          fill="none"
        >
          <circle cx="190" cy="130" r="145" stroke="#eef2f7" stroke-width="2" stroke-dasharray="6 6" />
          <line x1="45" y1="130" x2="335" y2="130" stroke="#eef2f7" stroke-width="2" />
          <line x1="190" y1="-15" x2="190" y2="275" stroke="#eef2f7" stroke-width="2" />
          <polygon points="190,10 95,215 285,215" stroke="#eef2f7" stroke-width="2" fill="none" />
        </svg>

        <div class="row align-items-center g-4 g-lg-5 position-relative" style="z-index: 1;">
          <!-- Kolom Kiri: Kotak Ilustrasi -->
          <div class="col-lg-5">
            <div class="illustration-panel rounded-4 p-4 d-flex flex-column align-items-center justify-content-between text-center">
              <div class="my-auto py-3">
                <svg width="220" height="190" viewBox="0 0 220 190" fill="none">
                  <!-- Bidang Peta Isometrik -->
                  <polygon points="110,18 190,62 110,106 30,62" fill="#dce6ff" />
                  <polygon points="30,62 110,106 110,115 30,71" fill="#c7d6fc" />
                  <polygon points="190,62 110,106 110,115 190,71" fill="#b8caf9" />
                  <line x1="70" y1="40" x2="150" y2="84" stroke="#93aef7" stroke-width="1.5" stroke-dasharray="4 4" />
                  <line x1="150" y1="40" x2="70" y2="84" stroke="#93aef7" stroke-width="1.5" stroke-dasharray="4 4" />

                  <!-- Bubble Tanda Tanya Oranye -->
                  <rect x="148" y="26" width="34" height="26" rx="6" fill="#fea619" />
                  <polygon points="160,52 168,52 164,59" fill="#fea619" />
                  <text x="165" y="44" text-anchor="middle" fill="#051d5c" font-size="15" font-weight="800" font-family="sans-serif">?</text>

                  <!-- Kartu Agenda & Kaca Pembesar -->
                  <rect x="52" y="88" width="116" height="76" rx="10" fill="#ffffff" stroke="#051d5c" stroke-width="2.5" />
                  <path d="M52 104 H92 L100 112 H120 L128 104 H168" stroke="#051d5c" stroke-width="2" fill="none" />
                  <circle cx="110" cy="128" r="22" fill="#eef4ff" stroke="#051d5c" stroke-width="2.5" />
                  <circle cx="110" cy="128" r="6" fill="#93aef7" stroke="#051d5c" stroke-width="1.5" />
                  <line x1="110" y1="120" x2="110" y2="136" stroke="#051d5c" stroke-width="1.5" />
                  <line x1="102" y1="128" x2="118" y2="128" stroke="#051d5c" stroke-width="1.5" />
                  <line x1="126" y1="144" x2="142" y2="160" stroke="#051d5c" stroke-width="3" stroke-linecap="round" />
                </svg>
              </div>

              <div class="location-caption d-inline-flex align-items-center gap-2 mt-2">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <line x1="2" y1="2" x2="22" y2="22" />
                </svg>
                <span>Zona Lokasi: Wilayah Kampus SV UNS Tidak Terpetakan</span>
              </div>
            </div>
          </div>

          <!-- Kolom Kanan: Detail Error 404 -->
          <div class="col-lg-7">
            <!-- Status Pill & Kode Error -->
            <div class="d-flex flex-wrap align-items-center gap-2 mb-2">
              <span class="status-pill-404 d-inline-flex align-items-center gap-2 fw-semibold">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                  <circle cx="11" cy="11" r="7" />
                  <line x1="20" y1="20" x2="16.2" y2="16.2" />
                </svg>
                <span>Status: Halaman Kosong</span>
              </span>
              <span class="err-code-mono">ERR_PAGE_NOT_FOUND</span>
            </div>

            <!-- Angka Besar 404 + Tag Sistem -->
            <div class="code-hero-wrapper position-relative d-inline-block mb-3">
              <div class="hero-number-404 fw-black lh-1">404</div>
              <span class="system-subpill text-uppercase fw-bold">
                Sekolah Vokasi UNS Digital System
              </span>
            </div>

            <h1 class="error-heading fw-bold mb-2">
              Waduh! Halaman Tidak Ditemukan
            </h1>

            <p class="error-desc text-muted mb-4">
              Tautan agenda yang Anda tuju mungkin sudah kedaluwarsa, event kemahasiswaan telah dihapus oleh panitia, atau alamat URL yang Anda masukkan salah ketik.
            </p>

            <!-- Kotak Saran Penelusuran Cepat -->
            <div class="suggestion-box rounded-3 p-3 mb-4">
              <div class="d-flex align-items-center gap-2 fw-bold text-dark small mb-2">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#b45309" stroke-width="2">
                  <path d="M9 18h6" />
                  <path d="M10 22h4" />
                  <path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z" />
                </svg>
                <span>Saran Penelusuran Cepat:</span>
              </div>

              <div class="d-flex flex-wrap gap-2">
                <button
                  v-for="item in suggestions"
                  :key="item"
                  type="button"
                  class="btn suggestion-chip rounded-pill px-3 py-1"
                  @click="emit('search-suggestion', item)"
                >
                  &bull; {{ item }}
                </button>
              </div>
            </div>

            <!-- Tombol Kembali -->
            <button
              type="button"
              class="btn btn-home-navy d-inline-flex align-items-center gap-2 px-4 py-2 fw-semibold rounded-3"
              @click="emit('back-home')"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
              <span>Kembali ke Beranda Event</span>
            </button>
          </div>
        </div>
      </div>
    </main>

    <!-- Footer -->
    <footer class="container-fluid px-4 px-lg-5 py-4">
      <div class="d-flex flex-column flex-md-row justify-content-between align-items-center gap-2 footer-text">
        <div class="d-flex align-items-center gap-2 text-muted">
          <span class="footer-dot"></span>
          <span>&copy; 2026 Sekolah Vokasi Universitas Sebelas Maret (UNS). Surakarta.</span>
        </div>

        <div class="d-flex align-items-center gap-3 fw-semibold">
          <a href="#" class="footer-link text-decoration-none" @click.prevent>Kebijakan Privasi</a>
          <span class="text-muted">&bull;</span>
          <a href="#" class="footer-link text-decoration-none" @click.prevent>Pusat Bantuan</a>
          <span class="text-muted">&bull;</span>
          <a href="#" class="footer-link text-decoration-none" @click.prevent>Portal UNS</a>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.error-page-wrapper {
  background-color: #f6f8fc;
}

.brand-logo-box {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background-color: #051d5c;
}

.brand-name {
  font-size: 1.05rem;
  color: #051d5c;
  line-height: 1.1;
}

.brand-uns-pill {
  background-color: #e0e8ff;
  color: #051d5c;
  font-size: 0.65rem;
  padding: 2px 8px;
  border-radius: 999px;
  letter-spacing: 0.04em;
}

.brand-subtitle {
  font-size: 0.74rem;
  color: #64748b;
}

.error-card {
  max-width: 1040px;
  border: 1px solid #e8eef7;
  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.04);
}

.bg-watermark-404 {
  position: absolute;
  top: -10px;
  right: -10px;
  pointer-events: none;
}

.illustration-panel {
  background-color: #edf2fd;
  min-height: 340px;
}

.location-caption {
  font-size: 0.74rem;
  color: #64748b;
  font-weight: 500;
}

.status-pill-404 {
  background-color: #e8efff;
  color: #051d5c;
  font-size: 0.78rem;
  padding: 5px 14px;
  border-radius: 999px;
}

.err-code-mono {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.72rem;
  color: #64748b;
  letter-spacing: 0.03em;
}

.hero-number-404 {
  font-size: clamp(4.2rem, 8vw, 5.8rem);
  font-weight: 900;
  color: #051d5c;
  letter-spacing: -0.03em;
}

.system-subpill {
  display: inline-block;
  background-color: #dce6ff;
  color: #051d5c;
  font-size: 0.66rem;
  letter-spacing: 0.06em;
  padding: 3px 10px;
  border-radius: 6px;
  margin-top: -12px;
  position: relative;
}

.error-heading {
  font-size: 1.7rem;
  color: #0f172a;
}

.error-desc {
  font-size: 0.92rem;
  line-height: 1.6;
  max-width: 500px;
}

.suggestion-box {
  background-color: #f4f6fb;
}

.suggestion-chip {
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  color: #334155;
  font-size: 0.76rem;
  font-weight: 500;
  transition: all 0.15s ease;
}

.suggestion-chip:hover {
  border-color: #051d5c;
  color: #051d5c;
  background-color: #eef4ff;
}

.btn-home-navy {
  background-color: #051d5c;
  color: #ffffff;
  border: none;
  font-size: 0.88rem;
  padding-top: 11px !important;
  padding-bottom: 11px !important;
}

.btn-home-navy:hover {
  background-color: #03133d;
  color: #ffffff;
}

.footer-text {
  font-size: 0.78rem;
}

.footer-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background-color: #051d5c;
  display: inline-block;
}

.footer-link {
  color: #334155;
}

.footer-link:hover {
  color: #051d5c;
}
</style>