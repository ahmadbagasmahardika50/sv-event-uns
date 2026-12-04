<script setup>
import { ref, computed } from 'vue'
import { daftarEvent } from '../data/event.js'
import { daftarProdi, daftarKategori } from '../data/prodi.js'

const kataKunci = ref('')
const prodiTerpilih = ref('')
const kategoriTerpilih = ref('')
const tanggalTerpilih = ref('')
const semuaEvent = ref(daftarEvent)
const fokusProdi = ref(false)
const fokusKategori = ref(false)
const daftarTiket = ref(JSON.parse(localStorage.getItem('daftarTiket') || '[]'))

// Menyaring event berdasarkan search bar + 3 filter sekaligus
const eventTersaring = computed(() => {
  const keyword = kataKunci.value.trim().toLowerCase()

  return semuaEvent.value.filter((event) => {
    // Bisa cari berdasarkan judul, nama prodi/ormawa, atau lokasi
    const cocokKeyword =
      keyword === '' ||
      event.judul.toLowerCase().includes(keyword) ||
      event.prodi.toLowerCase().includes(keyword) ||
      event.lokasi.toLowerCase().includes(keyword)

    const cocokProdi =
      prodiTerpilih.value === '' ||
      event.prodi.toLowerCase().includes(prodiTerpilih.value.toLowerCase())

    // Pakai .includes() karena event.kategori berbentuk array
    const cocokKategori =
      kategoriTerpilih.value === '' ||
      event.kategori.some((k) => k.toLowerCase().includes(kategoriTerpilih.value.toLowerCase()))

    const cocokTanggal =
      tanggalTerpilih.value === '' ||
      event.tanggal === tanggalTerpilih.value

    return cocokKeyword && cocokProdi && cocokKategori && cocokTanggal
  })
})

function jalankanPencarian() {
  const target = document.getElementById('daftar-agenda')
  if (target) {
    target.scrollIntoView({ behavior: 'smooth' })
  }
}

function resetFilter() {
  kataKunci.value = ''
  prodiTerpilih.value = ''
  kategoriTerpilih.value = ''
  tanggalTerpilih.value = ''
}

function warnaKuota(tersisa, total) {
  const persen = hitungPersenKuota(tersisa, total)
  if (persen >= 80) return 'bg-danger'   // Penuh (full merah)
  if (persen <= 40) return 'bg-success'   // Masih banyak (hijau)
  return 'bg-warning'                     // Mulai menipis (kuning)
}

const agendaMendatang = computed(() => {
  return eventTersaring.value.filter((item) => item.status === 'Dibuka')
})

const riwayatAgenda = computed(() => {
  return eventTersaring.value.filter((item) => item.status === 'Ditutup')
})

const listProdiTersaring = computed(() =>
  daftarProdi.filter((p) => p.toLowerCase().includes(prodiTerpilih.value.toLowerCase()))
)

const listKategoriTersaring = computed(() =>
  daftarKategori.filter((k) => k.toLowerCase().includes(kategoriTerpilih.value.toLowerCase()))
)

function hitungPersenKuota(tersisa, total) {
  if (total === 0) return 0
  return Math.round((tersisa / total) * 100)
}

function sisaKursiEvent(event) {
  const terpakai = daftarTiket.value.filter(
    (t) => t.eventId === event.id
  ).length
  return Math.max(0, event.kuotaTersisa - terpakai)
}
</script>

<template>
    <div class="hero-banner py-5">
        <div class="container">
            <button type="button" class="btn btn-badge">
                <div class="text-white small d-flex align-items-center gap-2">
                    <i class="bi bi-patch-check fs-5"></i>
                    <p class="mb-0"> PUSAT AGENDA RESMI SEKOLAH VOKASI UNS</p>
                </div>
            </button>
            <div class="text-white my-3">
                <h1 class="fw-bold">Temukan dan daftar event Sekolah Vokasi <br/>
                UNS</h1>
                <p>Wadah eksplorasi kegiatan akademik, kompetisi, dan seminar himpunan mahasiswa SV
                <br/>UNS untuk mengasah kompetensi vokasional terunggul.</p>
            </div>
            <form @submit.prevent="jalankanPencarian" class="d-flex bg-white p-2">
                <input v-model="kataKunci" class="form-control me-2" type="search" placeholder="🔍 Cari agenda seminar, workshop teknologi, atau kompetisi kemahasiswaan..." aria-label="Search">
                <button class="btn btn-warning d-flex align-items-center gap-2 text-nowrap" type="submit">
                    <i class="bi bi-search"></i>
                    <span class="cari fw-bold">Cari Event</span>
                </button>
            </form>
        </div>
    </div>
    <div class="bg-inti py-5">
        <div class="container bg-white p-4">
            <div class="d-flex justify-content-between align-items-center">
                <div class="d-flex align-items-center gap-2">
                    <i class="bi bi-sliders2 fs-5 icon mb-0"></i>
                    <p class="fw-bold mb-0">Filter Agenda Terfokus</p>
                </div>
                <button 
                type="button" 
                @click="resetFilter"
                class="btn btn-light d-flex align-items-center gap-2 rounded-4"
                >   
                    <i class="bi bi-arrow-counterclockwise fs-5 mb-0"></i>
                    <span class="mb-1">Reset Filter</span>
                </button>
            </div>
            <div class="row g-3 my-3">
                <!-- Kolom 1 -->
                <div class="col-lg-4">
                    <p class="mb-2">Program Studi Penyelenggara</p>
                    <div class="position-relative">
                        <input v-model="prodiTerpilih" @focus="fokusProdi = true" @blur="fokusProdi = false" class="form-control kotak-select border-0" placeholder="Semua Program Studi" />
                        <ul v-if="fokusProdi" @mousedown.prevent class="list-group daftar-pilihan shadow-sm mt-1">
                            <li v-for="prodi in listProdiTersaring" :key="prodi" @click="prodiTerpilih = prodi; fokusProdi = false" class="list-group-item list-group-item-action small">
                                {{ prodi }}
                            </li>
                        </ul>
                    </div>
                </div>
                <!-- Kolom 2 -->
                <div class="col-lg-4">
                    <p class="mb-2">Kategori Peserta</p>
                    <div class="position-relative">
                        <input v-model="kategoriTerpilih" @focus="fokusKategori = true" @blur="fokusKategori = false" class="form-control kotak-select border-0" placeholder="Semua Kategori" />
                        <ul v-if="fokusKategori" @mousedown.prevent class="list-group daftar-pilihan shadow-sm mt-1">
                            <li v-for="kat in listKategoriTersaring" :key="kat" @click="kategoriTerpilih = kat; fokusKategori = false" class="list-group-item list-group-item-action small">
                                {{ kat }}
                            </li>
                        </ul>
                    </div>
                </div>
                <!-- Kolom 3 -->
                <div class="col-lg-4">
                    <p class="mb-2">Tanggal Pelaksanaan</p>
                    <input v-model="tanggalTerpilih" type="date" class="form-control kotak-select border-0" />
                </div>
            </div>
        </div>
    </div>
    <div class="bg-light py-5" id="daftar-agenda">
        <div class="container mb-4">
            <div class="d-flex  flex-wrap justify-content-between align-items-center gap-2 mb-4">
                <div>
                    <h4 class="fw-bold">Daftar Agenda Mendatang</h4>
                    <p>Menampilkan kegiatan aktif di lingkungan Sekolah Vokasi UNS</p>
                </div>
                <button class="btn-tersedia border-0 rounded-4 d-flex align-items-center justify-content-center gap-1">
                    <i class="bi bi-record-fill text-warning"></i>
                    <span class="text fw-bold">{{ agendaMendatang.length }} Event Tersedia</span>
                </button>
            </div>
            <div v-if="agendaMendatang.length === 0" class="text-center bg-white rounded-4 p-5 border">
                <p class="fw-bold mb-1">Agenda tidak ditemukan</p>
                <p class="text-muted small mb-3">Coba ganti kata kunci pencarian atau atur ulang filter di atas.</p>
                <button type="button" @click="resetFilter" class="btn btn-outline-primary btn-sm rounded-3">
                    Reset Pencarian
                </button>
            </div>
            <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4 mb-5">
                <div class="col" v-for="event in agendaMendatang" :key="event.id">
                    <div class="card h-100 border rounded-4 shadow-sm overflow-hidden">
                        <div class="position-relative">
                            <img :src="event.gambar" :alt="event.judul" class="w-100 foto-event" />
                            <button class="bg-buka rounded-5 border-0 position-absolute top-0 end-0 m-3 px-3 py-2 d-inline-flex align-items-center gap-1">
                                <i class="bi bi-record-fill text-success"></i>
                                <span class="fw-semibold">{{ event.status }}</span>
                            </button>
                            <div class="position-absolute bottom-0 start-0 m-3 d-flex flex-wrap gap-2">
                                <span
                                v-for="(kat, index) in event.kategori"
                                :key="index"
                                class="badge rounded-pill px-2 py-1 fw-semibold d-inline-flex align-items-center justify-content-center"
                                :class="kat === 'Mahasiswa' ? 'badge-mhs' : 'badge-umum'"
                                >
                                {{ kat }}
                                </span>
                            </div>
                        </div>
                        <div class="container py-3 px-3">
                            <div class="d-flex align-items-center gap-2">
                                <i class="bi bi-buildings icon"></i>
                                <span class="small fw-semibold text-muted">{{ event.prodi }}</span>
                            </div>
                            <h5 class="fw-bold py-2">{{event.judul}}</h5>
                            <div class="d-flex align-items-center gap-2">
                                <i class="bi bi-calendar icon"></i>
                                <span class="text-muted fw-semibold">{{ event.tanggalTampil }}</span>
                            </div>
                            <div class="d-flex align-items-center gap-2 py-2">
                                <i class="bi bi-geo-alt text-warning"></i>
                                <span class="text-muted fw-semibold">{{ event.lokasi }}</span>
                            </div>
                            <div class="btn-tersedia border-0 rounded-4 my-3">
                                <div class="d-flex align-items-center justify-content-between">
                                    <span class="fw-semibold text-muted">Kapasitas Kursi</span>
                                    <span class="fw-bold icon">{{ sisaKursiEvent(event) }} dari {{ event.kuotaTotal }} tersisa</span>
                                </div>
                                <div class="progress my-2">
                                    <div
                                        class="progress-bar rounded-pill"
                                        :class="warnaKuota(sisaKursiEvent(event), event.kuotaTotal)"
                                        :style="{ width: hitungPersenKuota(sisaKursiEvent(event), event.kuotaTotal) + '%' }"
                                    ></div>
                                </div>
                            </div>
                            <RouterLink :to="'/detailevent/' + event.id" class="btn-detail border-0 rounded-3 text-white d-flex align-items-center justify-content-center gap-2 text-decoration-none">
                                <span class="fw-semibold">Lihat Detail</span>
                                <i class="bi bi-arrow-right"></i>
                            </RouterLink>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <div class="bg-blur py-5">
        <div class="container mb-4 disabled">
            <div class="d-flex  flex-wrap justify-content-between align-items-center gap-2 mb-4">
                <div>
                    <h4 class="fw-bold">Daftar Riwayat Agenda</h4>
                    <p>Menampilkan kegiatan yang sudah lewat di lingkungan Sekolah Vokasi UNS</p>
                </div>
                <div class="btn-tersedia border-0 rounded-4 text-muted d-flex align-items-center justify-content-center gap-1">
                    <i class="bi bi-record-fill"></i>
                    <span class="fw-bold">{{riwayatAgenda.length}} Event Selesai</span>
                </div>
            </div>
            <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4 mb-5">
                <div class="col" v-for="event in riwayatAgenda" :key="event.id">
                    <div class="card kartu-riwayat h-100 border rounded-4 shadow-sm overflow-hidden">
                        <div class="position-relative">
                            <img :src="event.gambar" :alt="event.judul" class="w-100 foto-event" />
                            <div class="bg-light rounded-5 border-0 position-absolute top-0 end-0 m-3 px-3 py-2 d-inline-flex align-items-center gap-1">
                                <i class="bi bi-record-fill text-secondary"></i>
                                <span class="fw-semibold">{{ event.status }}</span>
                            </div>
                            <div class="position-absolute bottom-0 start-0 m-3 d-flex flex-wrap gap-2">
                                <span
                                v-for="(kat, index) in event.kategori"
                                :key="index"
                                class="badge rounded-pill px-2 py-1 fw-semibold d-inline-flex align-items-center justify-content-center"
                                :class="kat === 'Mahasiswa' ? 'badge-mhs' : 'badge-umum'"
                                >
                                {{ kat }}
                                </span>
                            </div>
                        </div>
                        <div class="container py-3 px-3">
                            <div class="d-flex align-items-center gap-2">
                                <i class="bi bi-buildings icon"></i>
                                <span class="small fw-semibold text-muted">{{ event.prodi }}</span>
                            </div>
                            <h5 class="fw-bold py-2">{{event.judul}}</h5>
                            <div class="d-flex align-items-center gap-2">
                                <i class="bi bi-calendar icon"></i>
                                <span class="text-muted fw-semibold">{{ event.tanggalTampil }}</span>
                            </div>
                            <div class="d-flex align-items-center gap-2 py-2">
                                <i class="bi bi-geo-alt text-warning"></i>
                                <span class="text-muted fw-semibold">{{ event.lokasi }}</span>
                            </div>
                            <div class="btn-tersedia border-0 rounded-4 my-3">
                                <div class="d-flex align-items-center justify-content-between">
                                    <span class="fw-semibold text-muted">Kapasitas Kursi</span>
                                    <span class="fw-bold icon">{{ sisaKursiEvent(event) }} dari {{ event.kuotaTotal }} tersisa (Penuh)</span>
                                </div>
                                <div class="progress my-2">
                                    <div class="progress-bar bg-secondary w-100"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
    .hero-banner {
        background: 
        radial-gradient(circle at 90% 15%, rgba(254, 166, 25, 0.24) 0%, rgba(254, 166, 25, 0) 48%),
        linear-gradient(120deg, #041a4d 0%, #0b2f7d 55%, #1746a2 100%);
    }
    .btn-badge {
        background-color: #394d77 !important;
        border-radius: 25px;
    }
    .btn.btn-warning {
        background-color: rgb(254, 166, 25) !important;
        border-radius: 10px;
    }
    .cari {
        color: rgb(88, 60, 16) !important;
    }
    form.d-flex, .form-control {
        border-radius: 15px;
    }
    .bg-inti {
        background-color: #F8F9FF;
    }
    div.container {
        border-radius: 10px;
    }
    h5 {
    color: rgb(0, 0, 95);
    }
    .btn-tersedia {
        background-color: #E5EEFF;
        padding: 6px 14px;
        color: #444651;
    }
    .foto-event {
        height: 250px;
        object-fit: cover;
        object-position: center;
    }
    .bg-buka {
        background-color: #6FFBBE;
    }
    .badge-mhs {
        background-color: #E5EEFF;
        color: #00236F;
        height: 30px;
    }
    .badge-umum {
        background-color: #FDE68A;
        color: #78350F;
    }
    .icon {
        color: #00236F;
    }
    .progress {
        height: 10px;
    }
    .btn-detail,
    .btn-detail:hover,
    .btn-detail:focus,
    .btn-detail:active {
        background-color: #00236F;
        height: 40px;
    }
    .bg-blur {
        background-color: #EFF4FF;
    }
    .kartu-riwayat {
        opacity: 0.72;
        filter: grayscale(40%);
    }
    .kotak-select {
        background-color: #EEF3FC;
        min-height: 42px;
    }
    .daftar-pilihan {
        position: absolute;
        width: 100%;
        max-height: 200px;
        overflow-y: auto;
    }
</style>