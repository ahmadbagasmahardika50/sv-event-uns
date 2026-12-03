<script setup>
import { ref, computed } from 'vue'
import { dataPesertaPresensi } from '../data/dataAdmin.js'

defineProps({
  eventTitle: { type: String, default: 'Smart IT Festival ke-21' }
})

const emit = defineEmits(['back'])

const kataKunci = ref('')
const filterSesi = ref('')
const filterStatus = ref('')
const daftarPeserta = ref(dataPesertaPresensi.map((p) => ({ ...p })))

const pesertaTersaring = computed(() => {
  const key = kataKunci.value.trim().toLowerCase()
  return daftarPeserta.value.filter((p) => {
    const cocokKey =
      !key ||
      p.nama.toLowerCase().includes(key) ||
      p.nim.toLowerCase().includes(key) ||
      p.tiketId.toLowerCase().includes(key)
    const cocokSesi = !filterSesi.value || p.sesi === filterSesi.value
    const cocokStatus =
      !filterStatus.value ||
      (filterStatus.value === 'hadir' && p.hadir) ||
      (filterStatus.value === 'belum' && !p.hadir)
    return cocokKey && cocokSesi && cocokStatus
  })
})

const jumlahHadirSesi1 = computed(() =>
  daftarPeserta.value.filter((p) => p.sesi === 'Sesi 1: Seminar AI' && p.hadir).length
)

const jumlahHadirSesi2 = computed(() =>
  daftarPeserta.value.filter((p) => p.sesi === 'Sesi 2: Workshop Cloud' && p.hadir).length
)

function ubahKehadiran(peserta) {
  peserta.hadir = !peserta.hadir
  if (peserta.hadir) {
    const now = new Date()
    peserta.waktuHadir = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
  } else {
    peserta.waktuHadir = ''
  }
}
</script>

<template>
  <div class="bg-light py-4 flex-grow-1">
    <div class="container">
      <button type="button" @click="emit('back')" class="btn btn-light border btn-sm rounded-3 mb-3 fw-semibold">
        <i class="bi bi-arrow-left me-1"></i> Kembali ke Daftar Event
      </button>

      <!-- Header & Statistik Realtime -->
      <div class="row g-3 align-items-center justify-content-between mb-4">
        <div class="col-lg-7">
          <span class="badge bg-primary-subtle text-navy mb-2">CHECKLIST PRESENSI MANUAL</span>
          <h3 class="fw-bold text-navy mb-1">{{ eventTitle }}</h3>
          <p class="text-muted mb-0">Centang kehadiran peserta berdasarkan ID tiket dan identitas.</p>
        </div>

        <div class="col-lg-5">
          <div class="row g-2">
            <div class="col-6">
              <div class="bg-soft-blue p-3 rounded-3 text-end">
                <small class="fw-bold text-navy d-block">Sesi 1: Seminar AI</small>
                <span class="fs-5 fw-bold text-navy">{{ jumlahHadirSesi1 }}</span>
                <small class="text-muted"> Hadir</small>
              </div>
            </div>
            <div class="col-6">
              <div class="bg-soft-blue p-3 rounded-3 text-end">
                <small class="fw-bold text-navy d-block">Sesi 2: Workshop Cloud</small>
                <span class="fs-5 fw-bold text-navy">{{ jumlahHadirSesi2 }}</span>
                <small class="text-muted"> Hadir</small>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Filter Bar -->
      <div class="card border-0 shadow-sm rounded-4 p-3 mb-4">
        <div class="row g-2">
          <div class="col-md-6">
            <input v-model="kataKunci" type="search" class="form-control" placeholder="Cari nama, NIM, atau ID tiket (#23)..." />
          </div>
          <div class="col-md-3">
            <select v-model="filterSesi" class="form-select">
              <option value="">Semua Sesi</option>
              <option value="Sesi 1: Seminar AI">Sesi 1: Seminar AI</option>
              <option value="Sesi 2: Workshop Cloud">Sesi 2: Workshop Cloud</option>
            </select>
          </div>
          <div class="col-md-3">
            <select v-model="filterStatus" class="form-select">
              <option value="">Semua Status</option>
              <option value="hadir">Hadir</option>
              <option value="belum">Belum Hadir</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Tabel Presensi -->
      <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
        <div class="table-responsive">
          <table class="table align-middle mb-0">
            <thead class="table-light">
              <tr>
                <th class="text-center">Hadir</th>
                <th>ID Tiket</th>
                <th>Nama Peserta</th>
                <th>NIM / Identitas</th>
                <th>Prodi / Asal</th>
                <th>Sesi</th>
                <th>Status</th>
                <th>Waktu</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="p in pesertaTersaring" :key="p.id">
                <td class="text-center">
                  <input type="checkbox" class="form-check-input" :checked="p.hadir" @change="ubahKehadiran(p)" />
                </td>
                <td class="fw-bold">{{ p.tiketId }}</td>
                <td>
                  <div class="fw-bold">{{ p.nama }}</div>
                  <small class="text-muted">{{ p.email }}</small>
                </td>
                <td>{{ p.nim }}</td>
                <td>
                  <span class="badge rounded-pill" :class="p.tipe === 'umum' ? 'bg-warning-subtle text-dark' : 'bg-primary-subtle text-navy'">
                    {{ p.prodi }}
                  </span>
                </td>
                <td class="small">{{ p.sesi }}</td>
                <td>
                  <span class="badge rounded-pill" :class="p.hadir ? 'bg-success-subtle text-success' : 'bg-secondary-subtle text-secondary'">
                    {{ p.hadir ? 'Hadir' : 'Belum Hadir' }}
                  </span>
                </td>
                <td class="small fw-semibold">{{ p.waktuHadir ? p.waktuHadir + ' WIB' : '-' }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.text-navy { color: #00236F; }
.bg-soft-blue { background-color: #E5EEFF; }
</style>