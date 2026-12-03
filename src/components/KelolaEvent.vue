<script setup>
import { ref, computed } from 'vue'
import { dataEventKampus } from '../data/dataAdmin.js'
import FormBuatEvent from './FormBuatEvent.vue'

const daftarEvent = ref([...dataEventKampus])
const kataKunci = ref('')
const filterStatus = ref('')
const modeBuat = ref(false)

const eventTersaring = computed(() => {
  const key = kataKunci.value.trim().toLowerCase()
  return daftarEvent.value.filter((e) => {
    const cocokKey = !key || e.nama.toLowerCase().includes(key) || e.prodi.toLowerCase().includes(key)
    const cocokStatus = !filterStatus.value || e.status === filterStatus.value
    return cocokKey && cocokStatus
  })
})

function hapusEvent(id) {
  if (confirm('Hapus event ini dari katalog kampus?')) {
    daftarEvent.value = daftarEvent.value.filter((e) => e.id !== id)
  }
}

function tambahEvent(eventBaru) {
  daftarEvent.value.unshift(eventBaru)
  modeBuat.value = false
}
</script>

<template>
  <FormBuatEvent v-if="modeBuat" @cancel="modeBuat = false" @publish="tambahEvent" />

  <div v-else class="bg-light p-4 flex-grow-1">
    <div class="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
      <div>
        <h4 class="fw-bold text-navy mb-1">Kelola Event Kampus</h4>
        <p class="text-muted small mb-0">Daftar seluruh agenda dari semua program studi Sekolah Vokasi UNS.</p>
      </div>
      <button type="button" @click="modeBuat = true" class="btn btn-amber fw-bold rounded-3">
        <i class="bi bi-plus-circle me-1"></i> Buat Event Baru
      </button>
    </div>

    <div class="card border-0 shadow-sm rounded-4 p-3 mb-4">
      <div class="row g-2">
        <div class="col-md-8">
          <input v-model="kataKunci" type="search" class="form-control" placeholder="Cari nama event atau program studi..." />
        </div>
        <div class="col-md-4">
          <select v-model="filterStatus" class="form-select">
            <option value="">Semua Status</option>
            <option value="Dibuka">Dibuka</option>
            <option value="Ditutup">Ditutup</option>
          </select>
        </div>
      </div>
    </div>

    <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
      <div class="table-responsive">
        <table class="table align-middle mb-0">
          <thead class="table-light">
            <tr>
              <th>Nama Event</th>
              <th>Program Studi</th>
              <th>Tanggal</th>
              <th>Kuota</th>
              <th>Status</th>
              <th class="text-end">Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="e in eventTersaring" :key="e.id">
              <td class="fw-bold text-navy">{{ e.nama }}</td>
              <td>{{ e.prodi }}</td>
              <td class="small">{{ e.tanggal }}</td>
              <td class="small fw-semibold">{{ e.terisi }} / {{ e.kapasitas }}</td>
              <td>
                <span class="badge rounded-pill" :class="e.status === 'Dibuka' ? 'bg-success-subtle text-success' : 'bg-secondary-subtle text-secondary'">
                  {{ e.status }}
                </span>
              </td>
              <td class="text-end">
                <button type="button" @click="hapusEvent(e.id)" class="btn btn-sm btn-outline-danger">
                  <i class="bi bi-trash"></i>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<style scoped>
.text-navy { color: #00236F; }
.btn-amber { background-color: rgb(254, 166, 25); color: rgb(88, 60, 16); }
</style>