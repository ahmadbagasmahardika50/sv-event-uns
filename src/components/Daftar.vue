<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// akun baru yang pernah daftar di browser
const semuaPengguna = ref(JSON.parse(localStorage.getItem('daftarAkunSV') || '[]'))

// Penampung isi input
const namaLengkap = ref('')
const email = ref('')
const noHp = ref('')
const kataSandi = ref('')
const konfirmasiSandi = ref('')
const setuju = ref(false)
const pernahSubmit = ref(false)
const lihatSandi = ref(false)
const lihatKonfirmasi = ref(false)

// mengecek email 
const errorFormatEmail = computed(() => {
  const val = email.value.trim().toLowerCase()
  if (!val) return false
  return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)
})

// mengecek apakah email sudah terdaftar
const errorEmailTerdaftar = computed(() => {
  if (!email.value.trim()) return false
  return semuaPengguna.value.some(
    (item) => item.email.toLowerCase() === email.value.trim().toLowerCase()
  )
})

// mengecek kata sandi minimal 8 karakter
const errorPanjangSandi = computed(() => {
  if (!pernahSubmit.value && kataSandi.value.length === 0) return false
  return kataSandi.value.length < 8
})

// mengecek konfirmasi kata sandi tidak cocok
const errorKonfirmasiSandi = computed(() => {
  if (!pernahSubmit.value && konfirmasiSandi.value.length === 0) return false
  return konfirmasiSandi.value !== kataSandi.value
})

function buatAkun() {
  pernahSubmit.value = true

  // Hentikan pendaftaran kalau masih ada kolom kosong atau error
  if (
    !namaLengkap.value.trim() ||
    !email.value.trim() ||
    !noHp.value.trim() ||
    errorFormatEmail.value ||
    errorEmailTerdaftar.value ||
    errorPanjangSandi.value ||
    errorKonfirmasiSandi.value ||
    !setuju.value
  ) {
    return
  }

  const penggunaBaru = {
    id: semuaPengguna.value.length + 1,
    nama: namaLengkap.value.trim(),
    email: email.value.trim().toLowerCase(),
    noHp: noHp.value.trim(),
    kataSandi: kataSandi.value
  }

  // Masukkan ke state aktif & simpan ke localStorage
  semuaPengguna.value.push(penggunaBaru)
  localStorage.setItem('daftarAkunSV', JSON.stringify(semuaPengguna.value))

  // Pindah ke halaman Masuk sambil bawa sinyal toast sukses
  router.push({ path: '/masuk', query: { sukses: '1' } })
}
</script>

<template>
    <div class="bg-light py-5">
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
                <div class="col-lg-7 bg-white p-4 p-lg-5">
                    <h2 class="fw-bold">Registrasi Akun</h2>
                    <p class="lh-1">Lengkapi identitas untuk reservasi tiket kegiatan SV.</p>
                    <form @submit.prevent="buatAkun" novalidate>
                        <div class="mb-3">
                            <label for="exampleFormControlInput1" class="form-label fw-bold">Nama Lengkap</label>
                            <input type="text" v-model="namaLengkap" class="form-control" id="exampleFormControlInput1" placeholder="Nama Lengkap">
                        </div>
                        <div class="d-flex flex-column flex-md-row gap-md-4">
                            <div class="mb-3 w-100">
                                <label for="exampleFormControlInput1" class="form-label fw-bold">Email</label>
                                <input type="email" v-model="email" :class="{'is-invalid': errorFormatEmail || errorEmailTerdaftar}" class="form-control" id="exampleFormControlInput1" placeholder="name@example.com">
                                <small v-if="errorFormatEmail" class="text-danger d-block mt-1">
                                    <i class="bi bi-exclamation-circle me-1">Email tidak valid</i>
                                </small>
                                <small v-else-if="errorEmailTerdaftar" class="text-danger d-block mt-1">
                                    <i class="bi bi-exclamation-circle me-1">Email sudah terdaftar</i>
                                </small>
                                <small v-else-if="pernahSubmit && !email.trim()" class="text-danger d-block mt-1">
                                    <i class="bi bi-exclamation-circle me-1">Email wajib diisi</i>
                                </small>
                            </div>
                            <div class="mb-3 w-100">
                                <label for="exampleFormControlInput1" class="form-label fw-bold">Nomor WhatsApp / Hp</label>
                                <input type="tel" v-model="noHp" class="form-control" id="exampleFormControlInput1" placeholder="08xxxxxxxxxx">
                            </div>
                        </div>
                        <div class="mb-3">
                            <label for="exampleFormControlInput1" class="form-label fw-bold">Kata Sandi</label>
                            <div class="input-group">
                                <input :type="lihatSandi ? 'text' : 'password'" class="form-control border-end-0" v-model="kataSandi" :class="{'is-invalid': errorPanjangSandi}" id="exampleFormControlInput1" placeholder="Masukkan Kata Sandi">
                                <button type="button" @click="lihatSandi = !lihatSandi" class="input-group-text bg-white border-start-0 text-muted" :class="{'border-danger' : errorPanjangSandi}">
                                    <i :class="lihatSandi ? 'bi bi-eye-slash' : 'bi bi-eye'"></i>
                                </button>
                            </div>    
                            <small v-if="errorPanjangSandi" class="text-danger">
                                <i class="bi bi-exclamation-circle">Kata sandi minimal 8 karakter</i>
                            </small>
                        </div>
                        <div class="mb-3">
                            <label for="exampleFormControlInput1" class="form-label fw-bold">Konfirmasi Kata Sandi</label>
                            <div class="input-group">
                                <input :type="lihatKonfirmasi ? 'text' : 'password'" class="form-control border-end-0" v-model="konfirmasiSandi" :class="{'is-invalid': errorKonfirmasiSandi}" id="exampleFormControlInput1" placeholder="Ulangi Kata Sandi">
                                <button type="button" @click="lihatKonfirmasi = !lihatKonfirmasi" class="input-group-text bg-white border-start-0 text-muted" :class="{'border-danger' : errorKonfirmasiSandi}">
                                    <i :class="lihatKonfirmasi ? 'bi bi-eye-slash' : 'bi bi-eye'"></i>
                                </button>
                            </div>
                            <small v-if="errorKonfirmasiSandi" class="text-danger">
                                <i class="bi bi-exclamation-circle">Konfirmasi kata sandi tidak cocok</i>
                            </small>
                        </div>
                        <div class="btn-daftar p-3 rounded-3">
                            <div class="form-check text-start mb-0">
                                <input class="form-check-input" v-model="setuju" type="checkbox" value="" id="flexCheckDefault">
                                <label class="form-check-label" for="flexCheckDefault">
                                    Saya menyetujui <b class="bold">Ketentuan Layanan</b> serta bersedia menerima pengingat jadwal kegiatan akademik dan seminar SV UNS.
                                </label>
                            </div>
                        </div>
                        <small v-if="pernahSubmit && !setuju" class="text-danger d-block mt-1">
                            <i class="bi bi-exclamation-circle me-1"></i>Centang persetujuan terlebih dahulu
                        </small>
                        <button class="btn btn-submit my-4 w-100 d-flex justify-content-center align-items-center gap-2" type="submit">
                            <i class="bi bi-person-check fs-5"></i>
                            <span class="text fw-bold">Buat Akun Sekarang</span>
                        </button>
                    </form>
                    <div class="d-flex align-items-center justify-content-center flex-wrap">
                        <p class="mb-0">Sudah punya akun?</p>
                        <RouterLink to="/masuk" type="button" class="btn btn-link fw-bold">Masuk di sini</RouterLink>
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
    .btn-daftar {
        background-color: #EFF4FF;
    }
    .bold, .btn-link {
        color: #00236F;
    }
    .btn-link:hover,
    .btn-link:focus,
    .btn-link:active {
        color: #00236F !important;
    }
    .btn.btn-submit {
        background-color: rgb(254, 166, 25) !important;
        border-radius: 10px;
    }
    span.text,i.bi-person-check {
        color: rgb(88, 60, 16) !important;
    }
</style>