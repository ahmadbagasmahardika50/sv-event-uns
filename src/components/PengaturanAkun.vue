<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// State Profil
const namaLengkap = ref('')
const noTelepon = ref('')
const email = ref('')
const pesanError = ref('')
const notifSukses = ref(false)

// State Kata Sandi
const sandiLama = ref('')
const sandiBaru = ref('')
const konfirmasiSandi = ref('')
const lihatLama = ref(false)
const lihatBaru = ref(false)
const lihatKonfirmasi = ref(false)
const notifSandiSukses = ref(false)
const errorSandi = ref('')

// Helper biar nggak nulis ulang logika simpan ke localStorage
function updateUserStorage(dataBaru) {
  const userAktif = { ...JSON.parse(localStorage.getItem('userAktif') || '{}'), ...dataBaru }
  localStorage.setItem('userAktif', JSON.stringify(userAktif))

  const daftarAkun = JSON.parse(localStorage.getItem('daftarAkunSV') || '[]')
  const index = daftarAkun.findIndex((akun) => akun.email === userAktif.email)
  if (index !== -1) {
    daftarAkun[index] = { ...daftarAkun[index], ...dataBaru }
    localStorage.setItem('daftarAkunSV', JSON.stringify(daftarAkun))
  }
}

function muatDataProfil() {
  const data = localStorage.getItem('userAktif')
  if (!data) return router.push('/masuk')

  const user = JSON.parse(data)
  namaLengkap.value = user.namaLengkap || user.nama || ''
  noTelepon.value = user.noTelepon || user.telepon || user.noHp || ''
  email.value = user.email || ''
  pesanError.value = ''
}

function simpanProfil() {
  if (!namaLengkap.value.trim() || !noTelepon.value.trim()) {
    pesanError.value = 'Nama lengkap dan nomor telepon tidak boleh kosong.'
    return
  }

  pesanError.value = ''
  updateUserStorage({
    namaLengkap: namaLengkap.value.trim(),
    nama: namaLengkap.value.trim(),
    noTelepon: noTelepon.value.trim()
  })

  notifSukses.value = true
  setTimeout(() => (notifSukses.value = false), 3000)
}

function infoLupaSandi() {
  const user = JSON.parse(localStorage.getItem('userAktif') || '{}')
  alert(`Kata sandi akunmu saat ini: ${user.kataSandi || user.password || '(belum diatur)'}`)
}

function perbaruiSandi() {
  errorSandi.value = ''
  const user = JSON.parse(localStorage.getItem('userAktif') || '{}')
  const sandiTersimpan = user.kataSandi || user.password

  if (!sandiLama.value || !sandiBaru.value || !konfirmasiSandi.value) {
    errorSandi.value = 'Semua kolom kata sandi wajib diisi.'
    return
  }
  if (sandiLama.value !== sandiTersimpan) {
    errorSandi.value = 'Kata sandi lama tidak sesuai.'
    return
  }
  if (sandiBaru.value.length < 8) {
    errorSandi.value = 'Kata sandi baru minimal harus 8 karakter.'
    return
  }
  if (sandiBaru.value !== konfirmasiSandi.value) {
    errorSandi.value = 'Konfirmasi kata sandi baru belum cocok.'
    return
  }

  updateUserStorage({
    kataSandi: sandiBaru.value,
    password: sandiBaru.value
  })

  sandiLama.value = ''
  sandiBaru.value = ''
  konfirmasiSandi.value = ''
  notifSandiSukses.value = true
  setTimeout(() => (notifSandiSukses.value = false), 3000)
}

onMounted(muatDataProfil)
</script>

<template>
    <div class="bg-light min-vh-100">
        <div class="container py-4">
            <RouterLink to="/" class="btn btn-balek d-inline-flex align-items-center gap-2 rounded-3">
                <i class="bi bi-arrow-left fs-5 mb-0"></i>
                <span class="fw-semibold mb-1">Kembali ke Beranda</span>
            </RouterLink>
            <h2 class="fw-bold mt-3 mb-0">Pengaturan Akun Saya</h2>
            <span>kelola informasi profil publik dan serta otentikasi kata sandi akun anda.</span>
            <div class="container bg-white my-4 py-2 px-4 rounded-4">
                <div class="d-flex align-items-center gap-3 py-4">
                    <button class="btn btn-balek rounded-4">
                        <i class="bi bi-person flex-shrink-0"></i>
                    </button>
                    <div>
                        <h5 class="fw-bold mb-0">Informasi Profil & Username</h5>
                        <span class="small text-muted">Perbarui identitas publik dan akun anda</span>
                    </div>
                </div>
                <div v-if="notifSukses" class="alert alert-success py-2 small rounded-3">
                    Perubahan profil berhasil disimpan!
                </div>
                <div v-if="pesanError" class="alert alert-danger py-2 small rounded-3">
                    {{ pesanError }}
                </div>
                <div class="mb-3">
                    <label for="inputNama" class="form-label fw-bold">Nama Lengkap</label>
                    <div class="input-group">
                        <input v-model="namaLengkap" type="text" class="form-control border-end-0" id="inputnama" placeholder="Nama Lengkap">
                        <span class="input-group-text bg-white border-start-0 text-muted">
                            <i class="bi bi-person-vcard"></i>
                        </span>
                    </div>
                </div>
                <div class="mb-3">
                    <label for="inputTelepon" class="form-label fw-bold">No Telepon</label>
                    <div class="input-group">
                        <input v-model="noTelepon" type="tel" class="form-control border-end-0" id="inputTelepon" placeholder="08xxxxxxxxxx">
                        <span class="input-group-text bg-white border-start-0 text-muted">
                            <i class="bi bi-phone"></i> 
                        </span>
                    </div>
                </div>
                <div class="mb-3">
                    <label for="inputEmail" class="form-label fw-bold">Alamat Email</label>
                    <div class="input-group">
                        <input v-model="email" type="email" class="form-control input-terkunci border-end-0 text-muted" id="inputEmail" disabled>
                        <span class="input-group-text input-terkunci border-start-0 text-muted">
                            <i class="bi bi-lock"></i>
                        </span>
                    </div>
                </div>
                <div class="d-flex flex-column-reverse flex-sm-row align-items-stretch align-items-center justify-content-end py-3 gap-2">
                    <button @click="muatDataProfil" class="btn btn-balek py-2 rounded-3" type="submit">
                        <span class="fw-semibold">Batal</span>
                    </button>
                    <button @click="simpanProfil" class="btn btn-simpan d-flex align-items-center gap-2 rounded-3" type="submit">
                        <i class="bi bi-floppy"></i>
                        <span class="fw-semibold">Simpan Perubahan Profil</span>
                    </button>
                </div>
            </div>
            <div class="container bg-white my-2 py-2 px-4 rounded-4">
                <div class="d-flex align-items-center gap-3 py-4">
                    <button class="btn-perbarui rounded-4 border-0 flex-shrink-0">
                        <i class="bi bi-lock-fill"></i>
                    </button>
                    <div>
                        <h5 class="fw-bold mb-0">Keamanan Akun</h5>
                        <span class="small text-muted">Ubah kata sandi</span>
                    </div>
                </div>
                <div v-if="notifSandiSukses" class="alert alert-success py-2 small rounded-3">
                    Kata sandi berhasil diperbarui!
                </div>
                <div v-if="errorSandi" class="alert alert-danger py-2 small rounded-3">
                    {{ errorSandi }}
                </div>
                <div class="mb-3">
                    <div class="d-flex align-items-center justify-content-between">
                        <label for="inputSandilama" class="form-label fw-bold">Kata Sandi Lama</label>
                        <span class="lupa fw-semibold mb-1">Lupa sandi?</span>
                    </div>
                    <div class="input-group">
                        <input v-model="sandiLama" :type="lihatLama ? 'text' : 'password'" class="form-control border-end-0" id="inputSandiLama" placeholder="Kata Sandi Lama">
                        <button class="input-group-text bg-white border-start-0 text-muted" type="button" @click="lihatLama = !lihatLama">
                            <i :class="lihatLama ? 'bi bi-eye-slash' : 'bi bi-eye'"></i>
                        </button>
                    </div>
                </div>
                <div class="mb-3">
                    <label for="inputSandiBaru" class="form-label fw-bold">Kata Sandi Baru</label>
                    <div class="input-group">
                        <input v-model="sandiBaru" :type="lihatBaru ? 'text' : 'password'" class="form-control border-end-0" id="inputSandiBaru" placeholder="Kata Sandi Baru">
                        <button class="input-group-text bg-white border-start-0 text muted" type="button" @click="lihatBaru = !lihatBaru">
                            <i :class="lihatBaru ? 'bi bi-eye-slash' : 'bi bi-eye'"></i>
                        </button>
                    </div>
                </div>
                <div class="mb-3">
                    <label for="inputKonfirmasiSandi" class="form-label fw-bold">Konfirmasi Kata Sandi Baru</label>
                    <div class="input-group">
                        <input v-model="konfirmasiSandi" :type="lihatKonfirmasi ? 'text' : 'password'" class="form-control border-end-0" id="inputKonfirmasiSandi" placeholder="Konfirmasi Kata Sandi Baru">
                        <button class="input-group-text bg-white border-start-0 text-muted" type="button" @click="lihatKonfirmasi = !lihatKonfirmasi">
                            <i :class="lihatKonfirmasi ? 'bi bi-eye-slash' : 'bi bi-eye'"></i>
                        </button>
                    </div>
                </div>
                <button type="button" class="btn-minimal d-flex align-items-center rounded-2 gap-3 py-2 px-3 border-0">
                    <i class="bi bi-info-circle fs-5 text-primary"></i>
                    <span class="text-muted">Minimal 8 karakter</span>
                </button>
                <button @click="perbaruiSandi" class="btn btn-kunci my-4 d-flex align-items-center justify-content-center w-100 rounded-3 gap-2" type="button">
                    <i class="bi bi-key-fill fs-5"></i> 
                    <span class="fw-bold mb-1">Perbarui Kata Sandi</span>
                </button>
            </div>
            <RouterLink to="/" class="btn btn-balek d-flex align-items-center justify-content-center gap-2 rounded-3 w-100 my-4">
                <i class="bi bi-arrow-left fs-5 mb-0"></i>
                <span class="fw-semibold mb-1">Kembali ke Beranda</span>
            </RouterLink>
        </div>
    </div>
</template>

<style scoped>
.btn-balek,
.btn-balek:hover,
.btn-balek:focus,
.btn-balek:active {
    background-color: #E5EEFF !important;
    color: #00236F !important;
    border-color: #E5EEFF !important;
} 
h2, .lupa {
    color: #00236F;
}
.btn-simpan,
.btn-simpan:hover,
.btn-simpan:focus,
.btn-simpan:active {
    background-color: #00236F !important;
    color: white !important;
    border-color: #00236F !important;
}
.btn-perbarui {
    background-color: #FFDDB8;
    width: 40px;
    height: 35px;
}
.bi-lock-fill {
    color: #855300;
}
.btn-kunci,
.btn-kunci:hover,
.btn-kunci:focus,
.btn-kunci:active {
    background-color: #FEA619 !important;
    color: #684000 !important;
    border-color: #FEA619 !important;
}
.input-terkunci {
    background-color: #F1F5F9 !important;
    cursor: not-allowed;
}
</style>