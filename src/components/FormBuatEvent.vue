<script setup>
import { ref, computed } from 'vue'

const emit = defineEmits(['cancel', 'publish'])

const namaEvent = ref('')
const prodi = ref('D3 Teknik Informatika')
const penyelenggara = ref('Himpunan Mahasiswa D3 Teknik Informatika (HIMATIF)')
const deskripsi = ref('')
const lokasi = ref('')
const tanggalTampil = ref('')
const pernahSubmit = ref(false)

const daftarSesi = ref([
  { id: 1, namaKegiatan: 'Sesi Utama Seminar', mulai: '08:30', selesai: '12:00', kuota: 100 }
])

const totalKuota = computed(() =>
  daftarSesi.value.reduce((total, s) => total + (Number(s.kuota) || 0), 0)
)

function tambahSesi() {
  daftarSesi.value.push({
    id: Date.now(),
    namaKegiatan: '',
    mulai: '13:00',
    selesai: '16:00',
    kuota: 50
  })
}

function hapusSesi(id) {
  if (daftarSesi.value.length > 1) {
    daftarSesi.value = daftarSesi.value.filter((s) => s.id !== id)
  }
}

function terbitkanEvent() {
  pernahSubmit.value = true
  if (!namaEvent.value.trim() || !lokasi.value.trim() || !tanggalTampil.value.trim()) return

  emit('publish', {
    id: Date.now(),
    nama: namaEvent.value.trim(),
    prodi: prodi.value,
    penyelenggara: 'Panitia ' + prodi.value,
    penyelenggaraLengkap: penyelenggara.value.trim(),
    deskripsi: deskripsi.value.trim(),
    tanggal: tanggalTampil.value.trim(),
    lokasi: lokasi.value.trim(),
    terisi: 0,
    kapasitas: totalKuota.value || 100,
    status: 'Dibuka',
    sesiList: daftarSesi.value
  })
}
</script>

<template>
  <div class="bg-light py-4 flex-grow-1">
    <div class="container" style="max-width: 960px;">
      <button type="button" @click="emit('cancel')" class="btn btn-link text-decoration-none fw-bold p-0 mb-3 text-navy">
        <i class="bi bi-arrow-left me-1"></i> Kembali ke Daftar Event
      </button>

      <h3 class="fw-bold text-navy mb-3">Rancang &amp; Terbitkan Event Baru</h3>

      <form @submit.prevent="terbitkanEvent" novalidate>
        <div class="card border-0 shadow-sm rounded-4 p-4 mb-4">
          <h5 class="fw-bold text-navy border-bottom pb-3 mb-3">1. Informasi Utama Event</h5>

          <div class="row g-3">
            <div class="col-md-8">
              <label class="form-label fw-bold">Nama Event *</label>
              <input v-model="namaEvent" type="text" class="form-control" placeholder="Contoh: Smart IT Festival ke-21" :class="{ 'is-invalid': pernahSubmit && !namaEvent.trim() }" />
            </div>
            <div class="col-md-4">
              <label class="form-label fw-bold">Program Studi</label>
              <select v-model="prodi" class="form-select">
                <option value="D3 Teknik Informatika">D3 Teknik Informatika</option>
                <option value="D4 STARTIKA">D4 STARTIKA</option>
                <option value="D3 Manajemen Bisnis">D3 Manajemen Bisnis</option>
              </select>
            </div>
            <div class="col-12">
              <label class="form-label fw-bold">Ormawa / Himpunan Penyelenggara</label>
              <input v-model="penyelenggara" type="text" class="form-control" />
            </div>
            <div class="col-12">
              <label class="form-label fw-bold">Deskripsi Event</label>
              <textarea v-model="deskripsi" rows="3" class="form-control" placeholder="Jelaskan gambaran singkat kegiatan..."></textarea>
            </div>
            <div class="col-md-6">
              <label class="form-label fw-bold">Lokasi Pelaksanaan *</label>
              <input v-model="lokasi" type="text" class="form-control" placeholder="Contoh: Aula Gedung C SV UNS" :class="{ 'is-invalid': pernahSubmit && !lokasi.trim() }" />
            </div>
            <div class="col-md-6">
              <label class="form-label fw-bold">Tanggal Pelaksanaan *</label>
              <input v-model="tanggalTampil" type="text" class="form-control" placeholder="Contoh: 20 Oktober 2026" :class="{ 'is-invalid': pernahSubmit && !tanggalTampil.trim() }" />
            </div>
          </div>
        </div>

        <div class="card border-0 shadow-sm rounded-4 p-4 mb-4">
          <div class="d-flex justify-content-between align-items-center border-bottom pb-3 mb-3">
            <h5 class="fw-bold text-navy mb-0">2. Pengaturan Sesi Kegiatan</h5>
            <span class="badge rounded-pill bg-primary-subtle text-navy">Total: {{ totalKuota }} Kursi</span>
          </div>

          <div v-for="(sesi, index) in daftarSesi" :key="sesi.id" class="bg-light p-3 rounded-3 border mb-3">
            <div class="d-flex justify-content-between mb-2">
              <strong class="small text-navy">Sesi #{{ index + 1 }}</strong>
              <button v-if="daftarSesi.length > 1" type="button" @click="hapusSesi(sesi.id)" class="btn btn-sm btn-outline-danger">
                <i class="bi bi-trash"></i>
              </button>
            </div>
            <div class="row g-2">
              <div class="col-md-5">
                <input v-model="sesi.namaKegiatan" type="text" class="form-control form-control-sm" placeholder="Nama Sesi" />
              </div>
              <div class="col-6 col-md-2">
                <input v-model="sesi.mulai" type="time" class="form-control form-control-sm" />
              </div>
              <div class="col-6 col-md-2">
                <input v-model="sesi.selesai" type="time" class="form-control form-control-sm" />
              </div>
              <div class="col-md-3">
                <input v-model.number="sesi.kuota" type="number" min="1" class="form-control form-control-sm" placeholder="Kuota" />
              </div>
            </div>
          </div>

          <button type="button" @click="tambahSesi" class="btn btn-navy text-white w-100 fw-semibold">
            <i class="bi bi-plus-circle me-1"></i> Tambah Sesi Kegiatan
          </button>
        </div>

        <div class="d-flex justify-content-between bg-white p-3 rounded-4 shadow-sm">
          <button type="button" @click="emit('cancel')" class="btn btn-light fw-semibold">Batal</button>
          <button type="submit" class="btn btn-amber fw-bold px-4">Publikasikan Event</button>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
.text-navy { color: #00236F; }
.btn-navy { background-color: #00236F; }
.btn-amber { background-color: rgb(254, 166, 25); color: rgb(88, 60, 16); }
</style>