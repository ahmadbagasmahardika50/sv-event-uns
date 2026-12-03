<script setup>
import { ref, computed } from 'vue'
import { dataAkunUser } from '../data/dataAdmin.js'

const daftarUser = ref([...dataAkunUser])
const kataKunci = ref('')
const filterKategori = ref('')

const userTersaring = computed(() => {
  const key = kataKunci.value.trim().toLowerCase()
  return daftarUser.value.filter((u) => {
    const cocokKey = !key || u.nama.toLowerCase().includes(key) || u.email.toLowerCase().includes(key)
    const cocokKat = !filterKategori.value || u.kategori === filterKategori.value
    return cocokKey && cocokKat
  })
})

function hapusUser(id) {
  if (confirm('Hapus akun peserta ini?')) {
    daftarUser.value = daftarUser.value.filter((u) => u.id !== id)
  }
}
</script>

<template>
  <div class="bg-light p-4 flex-grow-1">
    <div class="mb-4">
      <h4 class="fw-bold text-navy mb-1">Kelola Akun User Publik</h4>
      <p class="text-muted small mb-0">Daftar akun mahasiswa UNS dan peserta umum yang terdaftar.</p>
    </div>

    <div class="card border-0 shadow-sm rounded-4 p-3 mb-4">
      <div class="row g-2">
        <div class="col-md-8">
          <input v-model="kataKunci" type="search" class="form-control" placeholder="Cari nama atau email peserta..." />
        </div>
        <div class="col-md-4">
          <select v-model="filterKategori" class="form-select">
            <option value="">Semua Kategori</option>
            <option value="Mahasiswa UNS">Mahasiswa UNS</option>
            <option value="Umum">Umum</option>
          </select>
        </div>
      </div>
    </div>

    <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
      <div class="table-responsive">
        <table class="table align-middle mb-0">
          <thead class="table-light">
            <tr>
              <th>Nama Peserta</th>
              <th>Email</th>
              <th>Kategori</th>
              <th>NIM / No. HP</th>
              <th>Tiket</th>
              <th class="text-end">Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="u in userTersaring" :key="u.id">
              <td class="fw-bold">{{ u.nama }}</td>
              <td class="small text-muted">{{ u.email }}</td>
              <td>
                <span class="badge rounded-pill" :class="u.kategori === 'Mahasiswa UNS' ? 'bg-primary-subtle text-navy' : 'bg-warning-subtle text-dark'">
                  {{ u.kategori }}
                </span>
              </td>
              <td class="small">{{ u.identitas }}</td>
              <td class="fw-bold">{{ u.totalTiket }}</td>
              <td class="text-end">
                <button type="button" @click="hapusUser(u.id)" class="btn btn-sm btn-outline-danger">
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
</style>