<script setup>
import { ref, computed } from 'vue'
import { dataAkunPanitia } from '../data/dataAdmin.js'

const daftarPanitia = ref([...dataAkunPanitia])
const kataKunci = ref('')
const modalTambah = ref(false)

const namaBaru = ref('')
const emailBaru = ref('')
const prodiBaru = ref('D3 Teknik Informatika')

const panitiaTersaring = computed(() => {
  const key = kataKunci.value.trim().toLowerCase()
  return daftarPanitia.value.filter(
    (p) => !key || p.nama.toLowerCase().includes(key) || p.prodi.toLowerCase().includes(key)
  )
})

function simpanPanitia() {
  if (!namaBaru.value.trim() || !emailBaru.value.trim()) return
  daftarPanitia.value.push({
    id: Date.now(),
    nama: namaBaru.value.trim(),
    email: emailBaru.value.trim(),
    prodi: prodiBaru.value,
    status: 'Aktif'
  })
  namaBaru.value = ''
  emailBaru.value = ''
  modalTambah.value = false
}

function toggleStatus(panitia) {
  panitia.status = panitia.status === 'Aktif' ? 'Nonaktif' : 'Aktif'
}
</script>

<template>
  <div class="bg-light p-4 flex-grow-1">
    <div class="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
      <div>
        <h4 class="fw-bold text-navy mb-1">Kelola Akun Panitia Prodi</h4>
        <p class="text-muted small mb-0">Atur hak akses akun pengelola event tiap himpunan/prodi.</p>
      </div>
      <button type="button" @click="modalTambah = true" class="btn btn-navy text-white fw-semibold rounded-3">
        <i class="bi bi-person-plus me-1"></i> Tambah Akun Panitia
      </button>
    </div>

    <div class="card border-0 shadow-sm rounded-4 p-3 mb-4">
      <input v-model="kataKunci" type="search" class="form-control" placeholder="Cari nama panitia atau program studi..." />
    </div>

    <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
      <div class="table-responsive">
        <table class="table align-middle mb-0">
          <thead class="table-light">
            <tr>
              <th>Nama Akun</th>
              <th>Email</th>
              <th>Program Studi</th>
              <th>Status</th>
              <th class="text-end">Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="p in panitiaTersaring" :key="p.id">
              <td class="fw-bold">{{ p.nama }}</td>
              <td class="small text-muted">{{ p.email }}</td>
              <td>{{ p.prodi }}</td>
              <td>
                <span class="badge rounded-pill" :class="p.status === 'Aktif' ? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger'">
                  {{ p.status }}
                </span>
              </td>
              <td class="text-end">
                <button type="button" @click="toggleStatus(p)" class="btn btn-sm btn-outline-primary">
                  {{ p.status === 'Aktif' ? 'Nonaktifkan' : 'Aktifkan' }}
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal Tambah Panitia -->
    <div v-if="modalTambah" class="modal d-block" style="background: rgba(0, 0, 0, 0.5);">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content rounded-4 border-0 p-3">
          <div class="modal-header border-0">
            <h5 class="modal-title fw-bold text-navy">Tambah Akun Panitia Baru</h5>
            <button type="button" class="btn-close" @click="modalTambah = false"></button>
          </div>
          <form @submit.prevent="simpanPanitia">
            <div class="modal-body">
              <div class="mb-3">
                <label class="form-label fw-bold">Nama Organisasi / Panitia</label>
                <input v-model="namaBaru" type="text" class="form-control" required />
              </div>
              <div class="mb-3">
                <label class="form-label fw-bold">Email Resmi</label>
                <input v-model="emailBaru" type="email" class="form-control" required />
              </div>
              <div>
                <label class="form-label fw-bold">Program Studi</label>
                <select v-model="prodiBaru" class="form-select">
                  <option value="D3 Teknik Informatika">D3 Teknik Informatika</option>
                  <option value="D4 STARTIKA">D4 STARTIKA</option>
                  <option value="D3 Manajemen Bisnis">D3 Manajemen Bisnis</option>
                </select>
              </div>
            </div>
            <div class="modal-footer border-0">
              <button type="button" class="btn btn-light" @click="modalTambah = false">Batal</button>
              <button type="submit" class="btn btn-navy text-white fw-semibold">Simpan Akun</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.text-navy { color: #00236F; }
.btn-navy { background-color: #00236F; }
</style>