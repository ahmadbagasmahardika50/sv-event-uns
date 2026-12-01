<script setup>
const emit = defineEmits(['back-home']);

const accessTips = [
  'Perlu mengelola event prodi? Masuk menggunakan akun Panitia resmi prodi Anda.',
  'Ingin mendaftar sebagai peserta? Buka katalog agenda publik SV Event.',
  'Mengalami kesalahan wewenang? Ajukan permohonan delegasi peran ke Admin Fakultas.'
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

    <!-- Konten Kartu Utama 403 -->
    <main class="container px-3 px-md-4 my-4">
      <div class="error-card bg-white rounded-4 p-4 p-md-5 mx-auto position-relative overflow-hidden">
        <!-- Watermark Perisai Latar Belakang Kanan -->
        <svg
          class="bg-watermark-403 d-none d-md-block"
          width="320"
          height="340"
          viewBox="0 0 240 260"
          fill="none"
        >
          <path
            d="M120 12L24 52V124C24 186 65 236 120 250C175 236 216 186 216 124V52L120 12Z"
            fill="#eef2f6"
          />
          <path d="M120 26V236" stroke="#ffffff" stroke-width="3" />
          <path d="M36 124H204" stroke="#ffffff" stroke-width="3" />
        </svg>

        <div class="row align-items-center g-4 g-lg-5 position-relative" style="z-index: 1;">
          <!-- Kolom Kiri: Kotak Ilustrasi Perisai & Gembok -->
          <div class="col-lg-5">
            <div class="illustration-panel rounded-4 p-4 d-flex flex-column align-items-center justify-content-between text-center">
              <div class="my-auto py-3">
                <svg width="220" height="200" viewBox="0 0 220 200" fill="none">
                  <!-- Bayangan Bawah -->
                  <ellipse cx="110" cy="176" rx="74" ry="14" fill="#dce6ff" />

                  <!-- Perisai Navy -->
                  <path
                    d="M110 24L52 50V102C52 140 77 166 110 176C143 166 168 140 168 102V50L110 24Z"
                    fill="#ffffff"
                    stroke="#051d5c"
                    stroke-width="4"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M84 68L110 86L136 68"
                    stroke="#dce6ff"
                    stroke-width="3"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />

                  <!-- Lingkaran Tanda Seru Merah di Kiri -->
                  <circle cx="38" cy="108" r="14" fill="#fee2e2" />
                  <text x="38" y="114" text-anchor="middle" fill="#dc2626" font-size="16" font-weight="800" font-family="sans-serif">!</text>

                  <!-- Lengkungan Gembok -->
                  <path
                    d="M93 96V82C93 72.6 100.6 65 110 65C119.4 65 127 72.6 127 82V96"
                    stroke="#051d5c"
                    stroke-width="5"
                    stroke-linecap="round"
                  />

                  <!-- Badan Gembok Oranye -->
                  <rect
                    x="81"
                    y="94"
                    width="58"
                    height="46"
                    rx="10"
                    fill="#ff9900"
                    stroke="#1e1b18"
                    stroke-width="2.5"
                  />
                  <circle cx="129" cy="103" r="3" fill="#dc2626" />
                  <circle cx="110" cy="113" r="4.5" fill="#1e1b18" />
                  <path d="M108 115L107 126H113L112 115H108Z" fill="#1e1b18" />
                </svg>
              </div>

              <div class="location-caption d-inline-flex align-items-center gap-2 mt-2">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#92400e" stroke-width="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <circle cx="12" cy="11" r="2" />
                </svg>
                <span>Zona Terbatas: Otoritas Panitia &amp; SuperAdmin SV</span>
              </div>
            </div>
          </div>

          <!-- Kolom Kanan: Detail Error 403 -->
          <div class="col-lg-7">
            <!-- Status Pill Merah -->
            <div class="mb-2">
              <span class="status-pill-403 d-inline-flex align-items-center gap-2 fw-semibold">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                <span>Status: Akses Ditolak &bull; ERR_FORBIDDEN_403</span>
              </span>
            </div>

            <!-- Angka Besar 403 Oranye Outline + Tag Access -->
            <div class="code-hero-wrapper position-relative d-inline-block mb-3">
              <div class="hero-number-403 lh-1">403</div>
              <span class="access-subpill text-uppercase fw-bold">
                Sekolah Vokasi UNS Digital Access
              </span>
            </div>

            <h1 class="error-heading fw-bold mb-2">
              Akses Ditolak! Area Khusus Terbatas
            </h1>

            <p class="error-desc text-muted mb-4">
              Halaman atau fungsi ini hanya dapat diakses oleh Panitia Penyelenggara atau SuperAdmin. Akun Anda saat ini terdaftar sebagai Pengguna Publik.
            </p>

            <!-- Kotak Informasi Hak Akses & Solusi -->
            <div class="access-info-box rounded-3 p-3 mb-4">
              <div class="d-flex align-items-center gap-2 fw-bold text-dark small mb-2">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#b45309" stroke-width="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <polyline points="9 12 11 14 15 10" />
                </svg>
                <span>Informasi Hak Akses &amp; Solusi:</span>
              </div>

              <ul class="list-unstyled mb-0 d-flex flex-column gap-2">
                <li
                  v-for="(tip, idx) in accessTips"
                  :key="idx"
                  class="d-flex align-items-start gap-2 access-tip-item"
                >
                  <span class="tip-arrow fw-bold flex-shrink-0">&rarr;</span>
                  <span>{{ tip }}</span>
                </li>
              </ul>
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

.bg-watermark-403 {
  position: absolute;
  top: -12px;
  right: 16px;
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

.status-pill-403 {
  background-color: #fee2e2;
  color: #b91c1c;
  font-size: 0.76rem;
  padding: 5px 14px;
  border-radius: 999px;
}

.hero-number-403 {
  font-size: clamp(4.2rem, 8vw, 5.8rem);
  font-weight: 900;
  color: #ff9900;
  -webkit-text-stroke: 2.5px #1e1b18;
  letter-spacing: -0.02em;
}

.access-subpill {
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

.access-info-box {
  background-color: #f4f6fb;
}

.access-tip-item {
  font-size: 0.81rem;
  color: #334155;
  line-height: 1.45;
}

.tip-arrow {
  color: #051d5c;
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