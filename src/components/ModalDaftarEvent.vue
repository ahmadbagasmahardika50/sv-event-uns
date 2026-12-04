<script setup>
import { ref, computed, watch } from 'vue'
import { daftarProdi } from '../data/prodi.js'
import { useRouter } from 'vue-router'

// 1. Menerima data event & sesi yang dikirim dari DetailEvent.vue
const props = defineProps({
  event: Object,
  sesi: Object
})

// 2. Sinyal laporan balik ke DetailEvent.vue
const emit = defineEmits(['tutup', 'konfirmasi'])

// State untuk tab & input form
const kategoriAktif = ref('Umum')
const namaLengkap = ref('')
const noWa = ref('')
const email = ref('')
const prodiTerpilih = ref('') 
const fokusProdi = ref(false)
const nim = ref('')
const router = useRouter()
const tiketBerhasil = ref(null)

const listProdiTersaring = computed(() => {
  // menampilkan semua prodi
  if (!prodiTerpilih.value) {
    return daftarProdi
  }

  return daftarProdi.filter((item) =>
    item.toLowerCase().includes(prodiTerpilih.value.toLowerCase())
  )
})

// Otomatis jalan setiap kali modal dibuka (props.sesi terisi)
watch(() => props.sesi, (sesiBaru) => {
  if (sesiBaru && props.event) {
    tiketBerhasil.value = null
    // Kalau event cuma khusus Mahasiswa (tidak ada 'Umum'), otomatis buka tab Mahasiswa
    if (props.event.kategori && !props.event.kategori.includes('Umum')) {
      kategoriAktif.value = 'Mahasiswa'
    } else {
      kategoriAktif.value = 'Umum'
    }

    // Isi otomatis data dari akun yang sedang login (kalau ada)
    const dataUser = localStorage.getItem('userAktif')
    if (dataUser) {
      const user = JSON.parse(dataUser)
      namaLengkap.value = user.namaLengkap || user.nama || ''
      email.value = user.email || ''
      noWa.value = user.noHp || ''
      prodiTerpilih.value = user.prodi || ''
      nim.value = user.nim || ''
    }
  }
},{ immediate: true })

// Dikirim ke DetailEvent.vue saat tombol "Daftar Sekarang" ditekan
function kirimPendaftaran() {
  const listTiket = JSON.parse(localStorage.getItem('daftarTiket') || '[]')

  // Cek biar 1 akun nggak daftar 2x di event yang sama
  const sudahDaftar = listTiket.some(
    (t) => t.eventId === props.event.id && t.namaLengkap === namaLengkap.value
  )
  if (sudahDaftar) return alert('Akun ini sudah terdaftar pada event tersebut!')

  const tiketBaru = {
    idTiket: `#${String(listTiket.length + 1).padStart(2, '0')}`,
    eventId: props.event.id,
    sesiId: props.sesi.id,
    namaSesi: props.sesi.nama,
    waktuSesi: props.sesi.waktu,
    tanggalDaftar: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }),
    kategoriPeserta: kategoriAktif.value,
    namaLengkap: namaLengkap.value,
    noWa: kategoriAktif.value === 'Umum' ? noWa.value : '-',
    email: kategoriAktif.value === 'Mahasiswa' ? email.value : '-',
    prodi: kategoriAktif.value === 'Mahasiswa' ? prodiTerpilih.value : '-',
    nim: kategoriAktif.value === 'Mahasiswa' ? nim.value : '-'
  }

  listTiket.push(tiketBaru)
  localStorage.setItem('daftarTiket', JSON.stringify(listTiket))

  tiketBerhasil.value = tiketBaru
  emit('konfirmasi', tiketBaru)
}

function HalamanTiket() {
  emit('tutup')
  router.push('/tiketsaya') 
}
</script>

<template>
    <div v-if="sesi && event" class="modal d-block modal-blur" tabindex="-1">
        <div class="modal-dialog modal-dialog-centered modal-lg">
            <div class="modal-content border-0 rounded-4 shadow p-2">
                <template v-if="!tiketBerhasil">
                    <div class="modal-header bg-light border-0">
                        <div class="d-flex align-items-center gap-3">
                            <div class="warna-bg-icon rounded-4 border-0 d-flex align-items-center justify-content-center flex-shrink-0">
                                <i class="bi bi-bag-check text-white fs-5"></i>
                            </div>
                            <div class="">
                                <h5 class="fw-bold lh-1 mb-0 text-biru">Konfirmasi Pendaftaran Event</h5>
                                <span class="text-muted small lh-1">Pastikan rincian datta Anda sudah sesuai sebelum melanjutkan pendaftaran</span>
                            </div>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" @click="emit('tutup')"></button>
                    </div>
                    <form @submit.prevent="kirimPendaftaran">
                        <div class="container py-3">
                            <div class="bg-light rounded-3 d-flex align-items-center gap-1 p-1 mb-3">
                                <button v-if="event.kategori?.includes('Umum')" type="button" class="btn flex-fill fw-semibold rounded-3 border-0 py-2" :class="kategoriAktif === 'Umum' ? 'bg-utama text-white' : 'text-utama'" @click="kategoriAktif = 'Umum'">
                                    Umum
                                </button>
                                <button v-if="event.kategori?.includes('Mahasiswa')" type="button" class="btn flex-fill fw-semibold rounded-3 border-0 py-2" :class="kategoriAktif === 'Mahasiswa' ? 'bg-utama text-white' : 'text-utama'" @click="kategoriAktif = 'Mahasiswa'">
                                    <div class="d-flex align-items-center justify-content-center gap-2">
                                        <i class="bi bi-mortarboard-fill text-warning"></i>
                                        <span>Mahasiswa</span>
                                    </div>
                                </button>
                            </div>
                            <div class="rounded-4 border-0 bg-light py-3 px-3">
                                <div class="d-flex align-items-center justify-content-between">
                                    <div class="d-flex align-items-center gap-2">
                                        <i class="bi bi-record-fill text-warning"></i>
                                        <span class="fw-bold text-biru">RINCIAN AGENDA TERPILIH</span>
                                    </div>
                                    <span class="small text-muted">SV-EVT-{{ event.id }}0{{ sesi.id }}</span>
                                </div>
                                <h5 class="fw-bold py-2">{{ event.judul }}</h5>
                                <div class="d-flex align-items-center gap-2">
                                    <i class="bi bi-view-stacked text-warning"></i>
                                    <span class="fw-semibold text-biru">{{ sesi.nama }} ({{ sesi.waktu }})</span>
                                </div>
                                <div class="row row g-2 mt-1">
                                    <div class="col-lg-6">
                                        <div class="warna-card border-0 rounded-3 gap-2 d-flex align-items-center py-2 px-3">
                                            <i class="bi bi-calendar fw-5 text-biru"></i>
                                            <span class="fw-semibold">{{ event.tanggalTampil }}</span>
                                        </div>
                                    </div>
                                    <div class="col-lg-6">
                                        <div class="warna-card border-0 rounded-3 gap-2 d-flex align-items-center py-2 px-3">
                                            <i class="bi bi-geo-alt-fill fw-5 text-biru"></i>
                                            <span class="fw-semibold">{{ event.lokasi }}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="d-flex align-items-center gap-2 py-3    ">
                                <i class="bi bi-person-vcard-fill fs-5 text-biru"></i>
                                <span class="fw-bold mb-1">Data Peserta</span>
                            </div>
                            <div class="row g-3 mb-4">
                                <div class="col-md-6">
                                    <label class="form-label small text-muted mb-1">Nama Lengkap</label>
                                    <input v-model="namaLengkap" type="text" class="form-control bg-card border-0 py-2" disabled />
                                </div>
                                <div v-if="kategoriAktif === 'Umum'" class="col-md-6">
                                    <label class="form-label small text-muted mb-1">Nomor WhatsApp / HP</label>
                                    <input v-model="noWa" type="tel" class="form-control bg-card border-0 py-2" disabled />
                                </div>
                                <template v-else>
                                    <div class="col-md-6">
                                        <label class="form-label small text-muted mb-1">Email</label>
                                        <input v-model="email" type="email" class="form-control bg-card border-0 py-2" disabled />
                                    </div>
                                    <div class="col-md-6">
                                        <label class="form-label small text-muted mb-1">Program Studi</label>
                                        <div class="position-relative">
                                            <input v-model="prodiTerpilih" @focus="fokusProdi = true" @blur="fokusProdi = false" class="form-control kotak-select bg-card border-0 py-2" placeholder="Semua Program Studi" required />
                                            <ul v-if="fokusProdi" @mousedown.prevent class="list-group daftar-pilihan shadow-sm mt-1">
                                                <li v-for="prodi in listProdiTersaring" :key="prodi" @click="prodiTerpilih = prodi; fokusProdi = false" class="list-group-item list-group-item-action small">
                                                    {{ prodi }}
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                    <div class="col-md-6">
                                        <label class="form-label small text-muted mb-1">Nomor Induk Mahasiswa (NIM)</label>
                                        <input v-model="nim" type="text" class="form-control bg-card border-0 py-2" placeholder="Contoh: V3425046" required />
                                    </div>
                                </template>
                            </div>
                            <div class="border-0 rounded-3 bg-light py-2 px-4">
                                <div class="d-flex align-items-center gap-2">
                                    <i class="bi bi-info-circle fs-5 text-biru"></i>
                                    <span class="fw-bold text-biru">Catatan Ketentuan Tiket</span>
                                </div>
                                <p class="text-muted">Satu akun hanya bisa memiliki maksimal satu tiket aktif per event. ID tiket nomor urut
                                    akan diterbitkan otomatis setelah konfirmasi.
                                </p>
                            </div>
                        </div>
                        <div class="modal-footer bg-light border-0 mt-3">
                            <button type="button" class="rounded-3 border-0 bg-card py-2 px-3 fw-bold flex-fill flex-sm-grow-0" data-bs-dismiss="modal" @click="emit('tutup')">Batal</button>
                            <button type="submit" class="rounded-3 border-0 bg-daftar py-2 px-3 fw-bold flex-fill flex-sm-grow-0">Daftar Sekarang</button>
                        </div>
                    </form>
                </template>
                <div v-else class="p-4">
                    <div class="d-flex align-items-center justify-content-between">
                        <span class="small fw-bold">VARIASI 2: STATUS BERHASIL</span>
                        <div class="bg-terbit rounded-5 border-0 py-1 px-2">
                            <span class="fw-bold">Tiket Diterbitkan</span>
                        </div>
                    </div>
                    <div class="d-flex align-items-center justify-content-center mt-5 mb-3">
                        <div class="rounded-circle d-inline-flex align-items-center justify-content-center ceck">
                            <i class="bi bi-check-circle-fill fs-2"></i>
                        </div>
                    </div>
                    <div class="d-flex align-items-center justify-content-center">
                        <h3 class="fw-bold text-biru">Pendaftaran Berhasil!</h3>
                    </div>
                    <p class="text-muted text-center mx-auto mb-4 text-tengah">
                        Selamat! ID tiketmu <span class="fw-bold text-biru">{{ tiketBerhasil.idTiket }}</span> telah aktif. 
                        Silakan simpan E-Pass kamu untuk akses barcode presensi di {{ event.lokasi }}.
                    </p>
                    <div class="rounded-4 border-0 warna-card py-2 px-4 text-biru">
                        <h5 class="fw-bold mb-0 lh-1">{{ event.judul }}</h5>
                        <span class="text-muted fw-semibold lh-1">{{ tiketBerhasil.namaLengkap }}</span>
                    </div>
                    <div class="d-flex align-items-center justify-content-center gap-3 my-3">
                        <div class="btn bg-utama d-flex align-items-center gap-2" @click="HalamanTiket">
                            <i class="bi bi-ticket-perforated text-white fs-5 mb-0"></i>
                            <span class="fw-bold text-white mb-1">Lihat E-Pass</span>
                        </div>
                        <div class="btn btn-tutup d-flex align-items-center justify-content-center" @click="emit('tutup')">
                            <span class="fw-bold">Tutup</span>
                        </div>
                    </div>
                </div>
            </div>  
        </div>
    </div>
</template>

<style scoped>
    .warna-bg-icon {
        background-color: #00236F;
        width: 44px;
        height: 44px;
    }
    .text-biru {
        color: #00236F;
    }
    .bg-utama,
    .bg-utama:hover,
    .bg-utama:active,
    .bg-utama:focus {
        background-color: #00236F;
    }
    .warna-card {
        background-color: #EFF4FF;
    }
    .daftar-pilihan {
        position: absolute;
        left: 0;
        width: 100%;
        max-height: 180px;
        overflow-y: auto;
        z-index: 1050;
    }
    .bg-card {
        background-color: #e1e8f8;
    }
    .bg-daftar {
        background-color: #FEA619;
        color: #684000;
    }
    .modal-blur {
        background-color: rgba(15, 23, 42, 0.45); 
        backdrop-filter: blur(5px);           
        -webkit-backdrop-filter: blur(5px);
    }
    .bg-terbit {
        background-color: #6FFBBE;
        color: #002113;
    }
    .ceck {
        background-color: #6FFBBE;
        color: #004A31;
        width: 60px;
        height: 60px;
    }
    .text-tengah {
        max-width: 420px;
    }
    .btn-tutup,
    .btn-tutup:hover,
    .btn-tutup:focus,
    .btn-tutup:active {
        width: 100px;
        height: 45px;
        background-color: #EFF4FF;
    }
</style>