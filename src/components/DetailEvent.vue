<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { daftarEvent } from '../data/event.js'
import ModalDaftarEvent from '../components/ModalDaftarEvent.vue'

const route = useRoute()
const router = useRouter()
const sesiDipilih = ref(null)
const modalLogin = ref(false)
const tutupInfo = ref(false)
const userAktif = JSON.parse(localStorage.getItem('userAktif') || 'null')
const daftarTiket = ref(JSON.parse(localStorage.getItem('daftarTiket') || '[]'))

const event = computed(() => {
  return daftarEvent.find((item) => item.id === Number(route.params.id))
})

const tampilPeringatan = computed(() => {
  const isUmum = userAktif?.kategori === 'Umum' || userAktif?.kategoriPeserta === 'Umum'
  const adaSesiMahasiswa = event.value?.sesi?.some((s) => s.jenis === 'Mahasiswa')
  return !tutupInfo.value && isUmum && adaSesiMahasiswa
})

function sisaKursi(sesi) {
  const terpakai = daftarTiket.value.filter(
    (t) => t.eventId === event.value.id && t.sesiId === sesi.id
  ).length
  return Math.max(0, sesi.kuotaTersisa - terpakai)
}

function pilihSesi(sesi) {
  const userAktif = JSON.parse(localStorage.getItem('userAktif') || 'null')
  if (!userAktif) {
    modalLogin.value = true
    return
  }
  sesiDipilih.value = sesi
}

function keHalamanMasuk() {
  modalLogin.value = false
  router.push('/masuk')
}

function simpanPendaftaran(tiketBaru) {
  daftarTiket.value.push(tiketBaru)
}
</script>

<template>
    <div class="bg-awal py-5" v-if="event">
        <div class="container">
            <RouterLink to="/" class="btn-kembali rounded-3 border-0 d-flex align-items-center gap-2 text-decoration-none" type="button">
                <i class="bi bi-arrow-left fs-5 mb-0"></i>
                <span class="fw-semibold mb-1">Kembali ke Beranda</span>
            </RouterLink>
            <p class="small text-muted mb-3 mt-4">
                <span class="fw-semibold">Event > </span><span class="text-utama fw-semibold">{{ event.judul }}</span>
            </p>
            <div class="bg-card h-100 border-0 rounded-4 overflow-hidden">
                <div class="position-relative">
                    <img :src="event.gambar" :alt="event.judul" class="w-100" />
                    <div class="overlay-banner position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-end p-4 text-white">
                        <div class="d-flex flex-wrap align-items-center gap-2 mb-2">
                            <span class="badge rounded-pill bg-white text-utama px-3 py-2 fw-semibold d-inline-flex align-items-center gap-1">
                                <i class="bi bi-mortarboard-fill"></i>
                                <span>Mahasiswa</span>
                            </span>
                            <span class="badge rounded-pill badge-umum px-3 py-2 fw-semibold d-inline-flex align-items-center gap-1">
                                <i class="bi bi-globe"></i>
                                <span>Umum</span>
                            </span>
                            <span class="badge rounded-pill badge-aktif px-3 py-2 fw-semibold d-inline-flex align-items-center gap-2">
                                <span class="bi bi-record-fill text-success rounded-circle"></span>
                                <span>{{ event.status || 'Pendaftaran Dibuka' }}</span>
                            </span>
                        </div>
                        <h2 class="fw-bold mb-1">{{ event.judul }}</h2>
                        <div class="d-flex align-items-center gap-2 small text-white-50">
                            <i class="bi bi-building"></i>
                            <span>Diselenggarakan oleh {{ event.penyelenggara || event.prodi }}</span>
                        </div>
                    </div>
                </div>
                <div class="bg-strip rounded-4 p-3 mb-4">
                    <div class="row g-3">
                        <div class="col-md-6 col-lg-3">
                            <div class="bg-white rounded-3 p-3 h-100 d-flex align-items-center gap-3">
                                <div class="btn bg-card">
                                    <i class="bi bi-calendar text-utama"></i>
                                </div>
                                <div>
                                    <span class="small text-muted d-block">Periode Pendaftaran</span>
                                    <span class="fw-bold small">{{ event.periodeDaftar }}</span>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-6 col-lg-3">
                            <div class="bg-white rounded-3 p-3 h-100 d-flex align-items-center gap-3">
                                <div class="btn bg-card">
                                    <i class="bi bi-geo-alt text-utama"></i>
                                </div>
                                <div>
                                    <span class="small text-muted d-block">Lokasi Utama</span>
                                    <span class="fw-bold small">{{ event.lokasi }}</span>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-6 col-lg-3">
                            <div class="bg-white rounded-3 p-3 h-100 d-flex align-items-center gap-3">
                                <div class="btn bg-card">
                                    <i class="bi bi-patch-check text-utama"></i>
                                </div>
                                <div>
                                    <span class="small text-muted d-block">Manfaat Sertifikat</span>
                                    <span class="fw-bold small">{{ event.sertifikat }}</span>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-6 col-lg-3">
                            <div class="bg-white rounded-3 p-3 h-100 d-flex align-items-center gap-3">
                                <div class="btn bg-card">
                                    <i class="bi bi-people-fill text-utama"></i>
                                </div>
                                <div>
                                    <span class="small text-muted d-block">Target Partisipan</span>
                                    <span class="fw-bold small">{{ event.targetPartisipan }}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="row g-4">
                <div class="col-lg-8">
                    <div class="bg-white rounded-4 p-4 border my-5 shadow">
                        <div class="d-flex align-items-center gap-2">
                            <i class="bi bi-info-circle text-warning fs-5 mb-0"></i>
                            <h5 class="text-utama fw-bold mb-1">Tentang Acara</h5>
                        </div>
                        <p v-for="(paragraf, index) in event.deskripsi" :key="index" class="text-muted small my-2" v-html="paragraf"></p>
                    </div>
                    <div class="d-flex flex-wrap align-items-center justify-content-between gap-2">
                        <div>
                            <div class="d-flex align-items-center gap-2">
                                <i class="bi bi-ticket-perforated fs-3 text-warning lh-1"></i>
                                <h4 class="text-utama fw-bold mb-0 lh-1">Pilih Sesi Kegiatan</h4>
                            </div>
                            <span class="text-muted mb-0 mt-1">Pilih sesi yang sesuai dengan kualifikasi peserta Anda</span>
                        </div>
                        <div class="rounded-5 border-0 sesi-kegiatan py-1 px-3">
                            <span class="text-muted fw-semibold small">Total {{ event.sesi.length }} Sesi Terdatar</span>
                        </div>
                    </div>
                    <div v-for="sesi in event.sesi" :key="sesi.id" class="bg-white rounded-4 p-4 border my-4" :class="sesi.status === 'Pendaftaran Aktif' ? 'garis-aktif' : 'garis-nonaktif'">
                        <div class="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
                            <div class="flex-grow-1">
                                <div class="d-flex align-items-center gap-2 mb-2">
                                    <span class="badge rounded-5 px-3" :class="sesi.status === 'Pendaftaran Aktif' ? 'badge-aktif' : 'bg-secondary-subtle text-secondary'">{{ sesi.status }}</span>
                                    <span class="badge bg-card text-utama rounded-5 px-3">{{ sesi.jenis }}</span>
                                </div>
                                <h5 class="fw-bold">{{ sesi.nama }}</h5>
                                <div class="d-flex align-items-center gap-4">
                                    <div class="d-flex flex-wrap align-items-center gap-2 gap-sm-4 text-muted">
                                        <i class="bi bi-clock"></i>
                                        <span>{{ sesi.waktu }}</span>
                                    </div>
                                    <div class="d-flex flex-wrap align-items-center gap-2 text-muted">
                                        <i class="bi bi-building"></i>
                                        <span>{{ sesi.ruangan }}</span>
                                    </div>
                                </div>
                                <div v-if="sesi.status !== 'Kedaluwarsa'" class="panjang">
                                    <div class="d-flex align-items-center justify-content-between small py-2">
                                        <span class="text-muted mb-1">Ketersediaan Kursi</span>
                                        <span class="fw-bold mb-0" :class="sisaKursi(sesi) > 0 ? 'text-success' : 'text-danger'">{{ sisaKursi(sesi) }} dari {{ sesi.kuotaTotal }} tersisa</span>
                                    </div>
                                    <div class="progress rounded-pill">
                                        <div class="progress-bar rounded-pill" :class="sisaKursi(sesi) > 0 ? 'bg-success' : 'bg-secondary'" :style="{ width: ((sesi.kuotaTotal - sisaKursi(sesi)) / sesi.kuotaTotal * 100) + '%' }"></div>
                                    </div>  
                                </div>
                            </div>
                            <div class="text-md-end d-grid d-md-block mt-2 mt-md-0">
                                <span class="text-muted small fw-semibold d-block mb-2">{{ sesi.keteranganBiaya}}</span>
                                <button @click="pilihSesi(sesi)" type="button" class="btn fw-semibold px-4 py-2 my-2 rounded-3" :class="sesi.status === 'Pendaftaran Aktif' ? 'btn-warning warna-text' : 'btn-light text-muted'" :disabled="sesi.status !== 'Pendaftaran Aktif' || sisaKursi(sesi) === 0">
                                    <i v-if="sesi.status === 'Penuh' || sisaKursi(sesi) === 0" class="bi bi-lock me-1"></i>
                                    <i v-else-if="sesi.status !== 'Pendaftaran Aktif'" class="bi bi-slash-circle me-1"></i>
                                    <span class="fw-bold">{{ sesi.status === 'Pendaftaran Aktif' && sisaKursi(sesi) > 0 ? 'Daftar Sesi Ini' : (sesi.status === 'Penuh' || sisaKursi(sesi) === 0) ? 'Kuota Penuh' : 'Pendaftaran Ditutup' }}</span>
                                    <i v-if="sesi.status === 'Pendaftaran Aktif' && sisaKursi(sesi) > 0" class="bi bi-arrow-right ms-1"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-lg-4">
                    <div class="bg-white rounded-4 p-4 border mt-lg-5 shadow">
                        <div class="d-flex align-items-center gap-2">
                            <i class="bi bi-map fs-5 text-warning" mb-0></i>
                            <h5 class="text-utama fw-bold mb-1">Lokasi Penyelenggaraan</h5>
                        </div>
                        <p class="text-muted small my-2">{{ event.alamatLengkap }}</p>
                    </div>
                    <div class="bg-white rounded-4 p-4 border my-4 shadow">
                        <div class="d-flex align-items-center gap-2">
                            <i class="bi bi-question-circle fs-5 text-warning" mb-0></i>
                            <h5 class="text-utama fw-bold mb-1">Narahubung & Bantuan</h5>
                        </div>
                        <div class="d-flex align-items-center gap-2 mt-3">
                            <div class="bundar rounded-circle border-0 bg-card d-flex align-items-center justify-content-center">
                                <i class="bi bi-chat-left-text fs-5 text-utama"></i>
                            </div>
                            <div>
                                <span class="fw-semibold d-block">{{ event.narahubung.nama }}</span>
                                <span class="text-muted small">{{ event.narahubung.wa }} (WhatsApp)</span>
                            </div>
                        </div>
                        <div class="d-flex align-items-center gap-2 mt-3">
                            <div class="bundar rounded-circle border-0 bg-card d-flex align-items-center justify-content-center">
                                <i class="bi bi-envelope fs-5 text-utama"></i>
                            </div>
                            <div>
                                <span class="fw-semibold d-block">Email Panitia Pelaksana</span>
                                <span class="text-muted small">{{ event.narahubung.email }}</span>
                            </div>
                        </div>
                        <div class="rounded-4 border-0 bg-card d-flex align-items-center py-2 px-2 small text-muted my-3 fw-semibold">
                            {{ event.tataTertib }}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <ModalDaftarEvent :event="event" :sesi="sesiDipilih" @tutup="sesiDipilih = null" @konfirmasi="simpanPendaftaran" />
    <div v-if="modalLogin" class="modal d-block" tabindex="-1" style="background-color: rgba(15, 23, 42, 0.55);" @click.self="modalLogin = false" >
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content rounded-4 border-0 p-4 shadow-lg">
                <div class="d-flex justify-content-between align-items-start">
                    <div class="d-flex align-items-center gap-3">
                        <div class="ikon-gembok rounded-3 bg-card d-flex align-items-center justify-content-center flex-shrink-0">
                            <i class="bi bi-lock text-utama fs-5"></i>
                        </div>
                        <div class="lh-1">
                            <h5 class="fw-bold text-utama mb-1">Masuk untuk Mendaftar</h5>
                            <span class="small text-muted">SV Event Account Gateway</span>
                        </div>
                    </div>
                    <button type="button" class="btn-close shadow-none" @click="modalLogin = false"></button>
                </div>
                <p class="small text-secondary lh-base my-4">
                    Anda harus masuk terlebih dahulu menggunakan akun SV Event untuk memvalidasi kelayakan kategori pendaftaran dan penerbitan tiket kegiatan.
                </p>
                <button type="button" class="btn btn-utama text-white fw-semibold w-100 rounded-3 py-2" @click="keHalamanMasuk" >
                    Daftar / Masuk ke Akun
                </button>
                <button type="button" class="btn btn-link text-decoration-none text-muted small fw-semibold w-100 mt-2" @click="modalLogin = false">
                    Batal dan kembali ke halaman acara
                </button>
            </div>
        </div>
    </div>
</template>

<style scoped>
.bg-awal {
    background-color: #F8F9FF;
}
.btn-kembali {
    color: #00236F;
    width: 200px;
    height: 30px;
}
.text-utama {
    color: #00236F !important;
}
.bg-card,
.btn-card:hover,
.btn-card:focus,
.btn-card:active {
    background-color: #EFF4FF !important;
}
.bundar {
    width: 50px;
    height: 50px;
}
.sesi-kegiatan {
    background-color: #E5EEFF;
}
.garis-aktif {
    border-left: 5px solid #FEA619 !important;
}
.garis-nonaktif {
    border-left: 5px solid #CBD5E1 !important;
}
.badge-aktif {
    background-color: #6FFBBE;
    color: #064E3B;
}
.panjang {
    max-width: 340px;
}
.progress {
    height: 6px;
}
.warna-text,
.warna-text:hover,
.warna-text:focus,
.warna-text:active {
    color: #684000;
}
.ikon-gembok {
    width: 44px;
    height: 44px;
}
.btn-utama,
.btn-utama:hover,
.btn-utama:focus,
.btn-utama:active {
    background-color: #00236F;
}
.overlay-banner {
    background: linear-gradient(
        to top,
        rgba(0, 24, 75, 0.92) 0%,
        rgba(0, 24, 75, 0.5) 55%,
        rgba(0, 24, 75, 0.05) 100%
    );
}
.badge-umum {
    background-color: #FFDDB8;
    color: #653E00;
}
</style>