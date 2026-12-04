<script setup>
import { ref, computed } from 'vue'
import { daftarEvent } from '../data/event.js'

const tabAktif = ref('Aktif')
const daftarTiket = ref(JSON.parse(localStorage.getItem('daftarTiket') || '[]'))

// Gabungkan data tiket dari localStorage dengan detail event dari event.js
const tiketLengkap = computed(() => {
  return daftarTiket.value
    .map((tiket) => {
      const infoEvent = daftarEvent.find((e) => e.id === tiket.eventId)
      return {
        ...tiket,
        event: infoEvent || null
      }
    })
    .filter((item) => item.event !== null)
})

// Pisahkan tiket ke tab Aktif (event Dibuka) & Selesai (event Ditutup)
const tiketTersaring = computed(() => {
  if (tabAktif.value === 'Aktif') {
    return tiketLengkap.value.filter((item) => item.event.status === 'Dibuka')
  }
  return tiketLengkap.value.filter((item) => item.event.status === 'Ditutup')
})
</script>

<template>
  <div class="bg-light py-4">
        <div class="container">
            <div class="bg-tab rounded-4 p-1 d-flex align-items-center gap-1 my-2">
                <button type="button" class="btn flex-fill rounded-3 border-0 py-2 fw-semibold d-flex align-items-center justify-content-center gap-2" :class="tabAktif === 'Aktif' ? 'bg-white text-biru shadow-sm' : 'text-muted'" @click="tabAktif = 'Aktif'">
                    <span class="bi bi-record-fill" :class="tabAktif === 'Aktif' ? 'text-success' : 'text-secondary'"></span>
                    <span>Aktif</span>
                </button>
                <button type="button" class="btn flex-fill rounded-3 border-0 py-2 fw-semibold d-flex align-items-center justify-content-center gap-2" :class="tabAktif === 'Selesai' ? 'bg-white text-biru shadow-sm' : 'text-muted'" @click="tabAktif = 'Selesai'">
                    <span class="bi bi-record-fill" :class="tabAktif === 'Selesai' ? 'text-success' : 'text-secondary'"></span>
                    <span>Selesai</span>
                </button>
            </div>  
            <div v-if="tiketTersaring.length === 0" class="bg-white rounded-4 p-5 text-center border shadow-sm">
                <div class="ikon-kosong rounded-circle bg-light d-inline-flex align-items-center justify-content-center mb-3">
                    <i class="bi bi-ticket-perforated fs-3 text-biru"></i>
                </div>
                <h5 class="fw-bold text-biru mb-1">Belum Ada Tiket {{ tabAktif }}</h5>
                <p class="text-muted small mb-3">
                    {{ tabAktif === 'Aktif' ? 'Kamu belum mendaftar ke agenda kegiatan yang sedang aktif.' : 'Belum ada riwayat event yang telah selesai kamu ikuti.' }}
                </p>
                <RouterLink v-if="tabAktif === 'Aktif'" to="/" class="btn bg-utama text-white fw-semibold rounded-3 px-4 py-2 text-decoration-none">
                    Jelajahi Event
                </RouterLink>
            </div>
            <div v-else class="row row-cols-1 row-cols-lg-2 g-4">
                <div class="col" v-for="item in tiketTersaring" :key="item.idTiket">
                    <div class="bg-white rounded-4 shadow border-0 overflow-hidden d-flex flex-column">
                        <div class="header-tiket px-4 py-3 d-flex align-items-center justify-content-between text-white position-relative">
                            <div class="d-flex align-items-center gap-3 position-relative">
                                <div class="kotak-ikon bg-white rounded-3 d-flex align-items-center justify-content-center flex-shrink-0">
                                    <i class="bi bi-ticket-perforated-fill text-biru fs-5"></i>
                                </div>
                                <div class="lh-1">
                                    <h5 class="fw-bold mb-0 lh-1">SV EVENT</h5>
                                    <span class="small lh-1">SEKOLAH VOKASI UNS</span>
                                </div>
                            </div>
                            <div class="badge-resmi rounded-5 px-3 py-1 fw-semibold d-inline-flex align-items-center gap-1">
                                <i class="bi bi-patch-check text-warning"></i>
                                <span>RESMI</span>
                            </div>
                        </div>
                        <div class="garis-titik position-relative"></div>
                        <div class="p-4 pt-3 flex-grow-1 d-flex flex-column">
                            <div class="d-flex align-items-center justify-content-between text-muted small mb-3">
                                <div class="d-flex align-items-center gap-2">
                                    <i class="bi bi-calendar4"></i>
                                    <span>Terdaftar {{ item.tanggalDaftar || item.event.periodeDaftar }}</span>
                                </div>
                            </div>
                            <div class="container bg-white px-3">
                                <span class="small text-muted fw-semibold">NAMA KEGIATAN</span>
                                <h3 class="fw-bold text-biru mb-2">{{ item.event.judul }}</h3>
                                <div class="d-flex align-items-center gap-2 text-muted small mb-3">
                                    <i class="bi bi-people-fill text-warning"></i>
                                    <span>{{ item.event.prodi }}</span>
                                </div>
                                <div class="d-flex align-items-start gap-2 mb-4">
                                    <i class="bi bi-megaphone-fill text-biru"></i>
                                    <div class="">
                                        <p class="small text-muted mb-0">Sesi Agenda</p>
                                        <p class="fw-bold small text-dark">{{ item.namaSesi }}</p>
                                    </div>
                                </div>
                            </div>
                            <div class="bg-tab rounded-4 p-3 d-flex align-items-start gap-3 mb-4">
                                <i class="bi bi-clock text-biru fs-5"></i>
                                <div class="small">
                                    <span class="text-muted d-block">Hari, Tanggal & Waktu</span>
                                    <span class="fw-bold text-dark d-block">{{ item.event.tanggalTampil }}</span>
                                    <span class="fw-bold text-biru">{{ item.waktuSesi }}</span>
                                </div>
                            </div>
                            <RouterLink :to="{ name: 'detailtiket', params: { id: item.idTiket.replace('#', '') } }" type="button" class="btn bg-utama text-white w-100 rounded-3 py-2 fw-semibold d-flex align-items-center justify-content-center gap-2">
                                <i class="bi bi-ticket-perforated"></i>
                                <span>Lihat Detail</span>
                            </RouterLink>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.bg-tab {
    background-color: #EEF3FC;
}
.text-biru {
    color: #00236F !important;
}
.bg-utama,
.bg-utama:hover,
.bg-utama:active,
.bg-utama:focus {
    background-color: #00236F;
}
.ikon-kosong {
    width: 64px;
    height: 64px;
}
.header-tiket {
    background-color: #00236F;
}
.kotak-ikon {
    width: 38px;
    height: 38px;
}
.badge-resmi {
    background-color: rgba(255, 255, 255, 0.14);
}
.garis-titik {
    height: 22px;
    display: flex;
    align-items: center;
}
.garis-titik::after {
    content: '';
    width: 100%;
    border-bottom: 2px dashed #E2E8F0;
    margin: 0 18px;
}
.garis-titik::before {
    content: '';
    position: absolute;
    left: -11px;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background-color: #F8F9FF;
    border-right: 1px solid #E2E8F0;
}
.garis-titik {
    background-image: radial-gradient(circle at 100% 50%, #F8F9FF 11px, transparent 12px);
}
</style>