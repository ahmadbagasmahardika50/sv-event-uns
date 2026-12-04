<script setup>
import { ref, computed } from 'vue'

const email = ref('')
const sandiBaru = ref('')
const konfirmasiSandi = ref('')
const pernahSubmit = ref(false)
const tampilModal = ref(false)
const lihatSandiBaru = ref(false)
const lihatKonfirmasi = ref(false)

const semuaPengguna = JSON.parse(localStorage.getItem('daftarAkunSV') || '[]')

// Cek email terdaftar atau nggak
const emailTerdaftar = computed(() => {
  const input = email.value.trim().toLowerCase()
  if (!input) return false
  return semuaPengguna.some((akun) => akun.email.toLowerCase() === input)
})
const errorEmailTidakCocok = computed(() => email.value.trim() !== '' && !emailTerdaftar.value)

// Cek kecocokan sandi (minimal 8 karakter & sama)
const sandiCocok = computed(() => sandiBaru.value.length >= 8 && konfirmasiSandi.value === sandiBaru.value)
const errorKonfirmasi = computed(() => (pernahSubmit.value || konfirmasiSandi.value.length > 0) && konfirmasiSandi.value !== sandiBaru.value)

function simpanSandiBaru() {
  pernahSubmit.value = true
  if (!emailTerdaftar.value || !sandiCocok.value) return

  const targetEmail = email.value.trim().toLowerCase()
  const dataLokal = JSON.parse(localStorage.getItem('daftarAkunSV') || '[]')
  const index = dataLokal.findIndex((akun) => akun.email.toLowerCase() === targetEmail)

  if (index !== -1) {
    dataLokal[index].kataSandi = sandiBaru.value
    localStorage.setItem('daftarAkunSV', JSON.stringify(dataLokal))
    tampilModal.value = true
  }
}
</script>

<template>
    <div class="bg-light py-5">
        <div v-if="tampilModal" class="modal show d-block modal-blur" tabindex="-1">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content border-0 rounded-4 shadow p-4 p-md-5">
                    <div class="d-flex flex-column align-items-center text-center">
                        <div class="ikon-sukses d-flex align-items-center justify-content-center rounded-circle mb-4">
                            <i class="bi bi-check-lg fs-2"></i>
                        </div>
                        <button class="btn-minimal w-70 d-flex align-items-center rounded-3 gap-3 py-2 px-3 border-0" type="button">
                            <div class="d-flex align-items-center justify-content-center gap-2">
                                <i class="bi bi-record-fill text-success fs-7"></i>
                                <span class="fw-bold small text-success">KEAMANAN DIPERBARUI</span>
                            </div>
                        </button>
                        <h3 class="fw-semibold mt-3">Kata Sandi Berhasil Diperbarui!</h3>
                        <span class="text-muted">Kata sandi akun SV Event Anda telah berhasil diatur ulang. Silakan masuk kembali menggunakan kata sandi baru Anda.</span>
                        <RouterLink to="/masuk" type="submit" class="btn btn-primary d-flex align-items-center justify-content-center gap-2 my-3 w-100 rounded-3">
                            <i class="bi bi-box-arrow-in-right fs-5"></i>
                            <span class="fw-bold">Kembali ke Halaman Login</span>
                        </RouterLink>
                    </div>
                </div>
            </div>
        </div>
        <div class="container">
            <div class="row g-0 rounded-4 overflow-hidden shadow-sm">
                <div class="col-lg-5 text-white p-4 p-lg-5">
                    <div class="d-flex align-items-center gap-3">
                        <button type="button" class="btn btn-light btn-lg fw-bold">SV</button>
                        <div class="">
                            <h5 class="fw-bold mb-0 lh-1 text-white">SV Event</h5>
                            <span class="small text-white-50 lh-1 mt-1">SEKOLAH VOKASI UNS</span>
                        </div>
                    </div>
                    <button type="button" class="btn btn-badge my-3">
                        <p class="mb-0 fw-semibold text-white-50">Portal Autentifikasi Terpadu</p>
                    </button>
                    <img src="../assets/fotologin.jpg" alt="Logo" class="img-fluid w-100 rounded-4" />
                    <h2 class="fw-bold text-white my-4">Satu Akun untuk Semua Agenda Sekolah Vokasi UNS</h2>
                    <div class="d-flex align-items-start gap-3">
                        <div class="d-flex">
                            <i class="bi bi-person-vcard text-warning fs-5"></i>
                        </div>
                        <div>
                            <h5 class="fw-semibold">E-Pass Instan</h5>
                            <p class="text-white-50">Tiket otomatis tercatat pada profil aktif dan siap diunduh sekali sentuh.</p>
                        </div>
                    </div>
                    <div class="d-flex align-items-start gap-3 mb-4">
                        <div class="d-flex">
                            <i class="bi bi-person-fill-check text-warning fs-5"></i>
                        </div>
                        <div>
                            <h5 class="fw-semibold">E-Pass Instan</h5>
                            <p class="text-white-50">Konfirmasi kehadiran real-time langsung ke meja operator seminar.</p>
                        </div>
                    </div>
                    <div class="d-flex justify-content-between align-items-center">
                        <div class="d-flex align-items-center gap-2 small">
                            <i class="bi bi-c-circle text-white-50 fs-5"></i>
                            <p class="mb-0">2026 SV UNS</p>
                        </div>
                        <div class="d-flex align-items-center gap-2 small">
                            <i class="bi bi-record-fill text-success fs-7"></i>
                            <p class="fw-semibold mb-0">Server Kampus Siap</p>
                        </div>
                    </div>
                </div>
                <div class="col-lg-7 bg-white p-4 p-lg-5 d-flex align-items-center justify-content-center">
                    <div class="luar w-100">
                        <RouterLink to="/masuk" type="button" class="btn btn-link fw-semibold text-decoration-none d-inline-flex align-items-center gap-1 p-0">
                            <i class="bi bi-arrow-left d-flex lh-1 posisi-panah"></i>
                            <span>Kembali ke Halaman Login</span>
                        </RouterLink>
                        <h2 class="fw-bold mt-4">Atur Ulang Kata Sandi</h2>
                        <p>Masukkan alamat email terdaftar serta kombinasi kata sandi baru Anda</p>
                        <form @submit.prevent="simpanSandiBaru" novalidate>
                            <div class="py-3">
                                <label for="exampleFormControlInput1" class="form-label fw-bold">Alamat Email</label>
                                <input type="email" v-model="email" :class="{ 'is-invalid': errorEmailTidakCocok }" class="form-control" id="exampleFormControlInput1" placeholder="name@example.com">
                                <small v-if="errorEmailTidakCocok" class="text-danger d-block mt-1">
                                    <i class="bi bi-exclamation-circle me-1">Email tidak cocok dengan akun terdaftar.</i>
                                </small>
                            </div>
                            <div class="mb-3">
                                <label for="exampleFormControlInput1" class="form-label fw-bold">Kata Sandi Baru</label>
                                <div class="input-group">
                                    <input :type="lihatSandiBaru ? 'text' : 'password'" v-model="sandiBaru" class="form-control border-end-0" id="sandiBaruInput" placeholder="Masukkan kata sandi baru">
                                    <button type="button" @click="lihatSandiBaru = !lihatSandiBaru" class="btn btn-mata">
                                        <i :class="lihatSandiBaru ? 'bi bi-eye-slash' : 'bi bi-eye'"></i>
                                    </button>
                                </div>
                            </div>
                            <div class="mb-3">
                                <label for="exampleFormControlInput1" class="form-label fw-bold">Konfirmasi Kata Sandi Baru</label>
                                <div class="input-group">
                                    <input :type="lihatKonfirmasi ? 'text' : 'password'" v-model="konfirmasiSandi" :class="{ 'is-valid': sandiCocok, 'is-invalid': errorKonfirmasi }" class="form-control border-end-0" id="exampleFormControlInput1" placeholder="Konfirmasi kata sandi baru">
                                    <button type="button" @click="lihatKonfirmasi = !lihatKonfirmasi" class="btn btn-mata">
                                        <i :class="lihatKonfirmasi ? 'bi bi-eye-slash' : 'bi bi-eye'"></i>
                                    </button>
                                </div>
                                <small v-if="sandiCocok" class="text-success fw-semibold d-block mt-1">
                                    <i class="bi bi-check2 me-1"></i>Kombinasi kata sandi cocok.
                                </small>
                                <small v-else-if="errorKonfirmasi" class="text-danger d-block mt-1">
                                    <i class="bi bi-exclamation-circle me-1"></i>Konfirmasi kata sandi tidak cocok.
                                </small>
                            </div>
                            <button type="button" class="btn-minimal w-100 d-flex align-items-center rounded-2 gap-3 py-2 px-3 border-0">
                                <i class="bi bi-info-circle fs-5 text-primary"></i>
                                <span class="text-muted">Minimal 8 karakter</span>
                            </button>
                            <button type="submit" class="btn btn-primary w-100 d-flex align-items-center justify-content-center gap-2 my-4">
                                <i class="bi bi-shield-check fs-5"></i>
                                <span class="fw-semibold">Simpan Kata Sandi Baru</span>
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
    .col-lg-5 {
        background: 
        radial-gradient(circle at 90% 15%, rgba(254, 166, 25, 0.24) 0%, rgba(254, 166, 25, 0) 48%),
        linear-gradient(#133478 100%);;
    }
    .btn-light {
        background-color: white;
    }
    .btn-badge {
        background-color: #122c6c !important;
        border-radius: 25px;
    }
    .posisi-panah {
        transform: translateY(1px);
    }
    .btn-link {
        color: #1E3A8A;
    }
    .luar {
        max-width: 450px;
    }
    .btn-minimal {
        background-color: #EFF4FF;
    }
    .ikon-sukses {
        width: 74px;
        height: 74px;
        background-color: #EFF4FF;
        color: #009966;
    }
    .modal-blur {
        background-color: rgba(15, 23, 42, 0.45); 
        backdrop-filter: blur(5px);           
        -webkit-backdrop-filter: blur(5px);    
    }
    .btn-mata {
        border: 1px solid #dee2e6;
        border-left: 0;
        background-color: #ffffff;
        color: #6c757d;
    }
</style>