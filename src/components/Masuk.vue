<script setup>
import { ref,onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

const email = ref('')
const kataSandi = ref('')
const ingatSesi = ref(false)
const lihatSandi = ref(false)
const loginGagal = ref(false)
const notifRegistrasi = ref(false)

onMounted(() => {
  if (route.query.sukses === '1') {
    notifRegistrasi.value = true
    router.replace({ query: {} })

    setTimeout(() => {
      notifRegistrasi.value = false
    }, 5000)
  }
})

function masukAkun() {
  const inputEmail = email.value.trim().toLowerCase()
  const akunLokal = JSON.parse(localStorage.getItem('daftarAkunSV') || '[]')

  const akunCocok = akunLokal.find(
    (akun) => akun.email.toLowerCase() === inputEmail && akun.kataSandi === kataSandi.value
  )

  if (!akunCocok) {
    loginGagal.value = true
    return
  }

  loginGagal.value = false
  localStorage.setItem('userAktif', JSON.stringify(akunCocok))
  router.push('/')
}
</script>

<template>
    <div class="bg-light py-5">
        <div class="toast show position-fixed top-0 end-0 m-5 border-0 shadow rounded-4 bg-white p-4" v-if="notifRegistrasi" role="alert" aria-live="assertive" aria-atomic="true">
            <div class="d-flex align-items-stretch gap-2">
                <div class="bg-warning rounded-pill flex-shrink-0" style="width: 4px;"></div>
                <i class=" bi bi-check-circle-fill text-warning fs-5"></i>
                <div class="flex-grow-1">
                    <div class="d-flex justify-content-between align-items-start gap-2">
                        <span class="awal fw-bold">Registrasi Berhasil!</span>
                        <button type="button" class="btn-close ms-auto" @click="notifRegistrasi = false" aria-label="Close"></button>
                    </div>
                    <p class="text-muted mb-0 mt-1">
                        Akun berhasil dibuat! Silahkan masuk untuk melanjutkan
                    </p>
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
                    <div class="w-100">
                        <h2 class="fw-bold">Selamat Datang Kembali</h2>
                        <p class="text-muted mb-4">Silahkan masuk menggunakan email dan kata sandi Anda.</p>
                        <div v-if="loginGagal" class="bg-danger-subtle rounded-3 my-3 p-3 d-flex justify-content-between align-items-start gap-2">
                            <div class="d-flex align-items-start gap-2">
                                <i class="bi bi-exclamation-circle fs-5 lh-1 text-danger"></i>
                                <div>
                                    <p class="fw-bold mb-1 small text-danger">Autentikasi Belum Berhasil</p>
                                    <p class="mb-0 small text-danger">Email atau kata sandi salah. Silakan periksa kembali akun Anda.</p>
                                </div>
                            </div>
                            <button type="button" @click="loginGagal = false" class="btn border-0 text-danger p-0 lh-1">
                                <i class="bi bi-x-lg"></i>
                            </button>
                        </div>
                        <form @submit.prevent="masukAkun" novalidate>
                            <div class="mb-3">
                                <label for="exampleInputEmail1" class="form-label">Alamat Email</label>
                                <input type="email" v-model="email" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" placeholder="name@example.com">
                            </div>
                            <div class="mb-3">
                                <label for="exampleInputPassword1" class="form-label">Kata Sandi</label>
                                <div class="input-group">
                                    <input :type="lihatSandi ? 'text' : 'password'" v-model="kataSandi" class="form-control border-end-0" id="exampleInputPassword1" placeholder="Masukkan Kata Sandi">
                                    <button type="button" @click="lihatSandi = !lihatSandi" class="input-group-text bg-white border-start-0 text-muted">
                                        <i :class="lihatSandi ? 'bi bi-eye-slash' : 'bi bi-eye'"></i>
                                    </button>
                                </div>  
                            </div>
                            <div class="d-flex align-items-center justify-content-between mb-3">
                                <div class="mb-0 form-check">
                                    <input type="checkbox" v-model="ingatSesi" class="form-check-input" id="exampleCheck1">
                                    <label class="form-check-label" for="exampleCheck1">Ingat sesi saya</label>
                                </div>
                                <RouterLink to="/sandi" type="button" class="btn btn-link fw-semibold text-decoration-none d-inline-flex align-items-center gap-1 p-0">
                                    <span class="lupa">Lupa kata sandi?</span>
                                </RouterLink>
                            </div>
                            <button type="submit" class="btn btn-submit my-4 w-100 d-flex justify-content-center align-items-center gap-2">
                                <i class="bi bi-box-arrow-in-right text-white fs-5"></i>
                                <span class="text-white fw-bold">Masuk Sekarang</span>
                            </button>
                            <div class="d-flex align-items-center justify-content-center flex-wrap gap-2 my-3 fw-semibold">
                                <span>Belum punya akun SV Event?</span>
                                <RouterLink to="/daftar" type="button" class="btn btn-link fw-semibold text-decoration-none d-inline-flex align-items-center gap-1 p-0">
                                    <span>Daftar Sekarang</span>
                                    <i class="bi bi-arrow-right d-flex lh-1 posisi-panah    "></i>
                                </RouterLink>
                            </div>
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
    .btn-submit {
        background-color: #1E3A8A !important;
        border-radius: 10px ;
    }
    .posisi-panah {
        transform: translateY(1px);
    }
    .btn-link {
        color: #855300;
    }
    .btn-link:hover,
    .btn-link:focus,
    .btn-link:active {
        color: #5c3900 !important;
    }
    .toast {
        width: 280px;
        z-index: 1055;
    }
    .awal {
        color: #00236F;
    }
    .lupa {
        color: #00236F;
    }
</style>