<script setup>
import { ref, computed } from 'vue'
import { dataEventKampus } from '../data/dataAdmin.js'
import PresensiPeserta from './PresensiPeserta.vue'
import FormBuatEvent from './FormBuatEvent.vue'
import FormEditEvent from './FormEditEvent.vue'

const daftarEvent = ref([...dataEventKampus])
const tabAktif = ref('semua')
const eventPresensi = ref(null)
const eventEdit = ref(null)
const modeBuatEvent = ref(false)

// State Modal Hapus Permanen
const eventHapus = ref(null)
const setujuHapus = ref(false)

const eventTersaring = computed(() => {
  if (tabAktif.value === 'dibuka') return daftarEvent.value.filter((e) => e.status === 'Dibuka')
  if (tabAktif.value === 'ditutup') return daftarEvent.value.filter((e) => e.status === 'Ditutup')
  return daftarEvent.value
})

function hitungPersen(terisi, kapasitas) {
  return kapasitas ? Math.min(100, Math.round((terisi / kapasitas) * 100)) : 0
}

function bukaModalHapus(event) {
  eventHapus.value = event
  setujuHapus.value = false
}

function konfirmasiHapus() {
  if (!eventHapus.value || !setujuHapus.value) return
  daftarEvent.value = daftarEvent.value.filter((e) => e.id !== eventHapus.value.id)
  eventHapus.value = null
}

function tambahEventBaru(eventBaru) {
  daftarEvent.value.unshift(eventBaru)
  modeBuatEvent.value = false
}

function simpanEditEvent(eventUpdate) {
  const idx = daftarEvent.value.findIndex((e) => e.id === eventUpdate.id)
  if (idx !== -1) daftarEvent.value[idx] = eventUpdate
  eventEdit.value = null
}
</script>

<template>
  <PresensiPeserta v-if="eventPresensi" :event-title="eventPresensi.nama" @back="eventPresensi = null" />
  <FormEditEvent v-else-if="eventEdit" :event-data="eventEdit" @cancel="eventEdit = null" @save="simpanEditEvent" />
  <FormBuatEvent v-else-if="modeBuatEvent" @cancel="modeBuatEvent = false" @publish="tambahEventBaru" />

  <div v-else class="bg-light py-4 flex-grow-1">
    <div class="container">
      <!-- Header -->
      <div class="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <h3 class="fw-bold text-navy mb-1">Event Program Studi D3 Teknik Informatika</h3>
          <p class="text-muted mb-0">Kelola daftar agenda yang dibuat oleh panitia program studi Anda.</p>
        </div>
        <button type="button" @click="modeBuatEvent = true" class="btn btn-amber fw-bold px-4 py-2 rounded-3">
          <i class="bi bi-plus-circle me-1"></i> Buat Event Baru
        </button>
      </div>

      <!-- Filter Tab -->
      <div class="d-flex gap-2 mb-4">
        <button type="button" @click="tabAktif = 'semua'" class="btn btn-sm rounded-3 fw-semibold" :class="tabAktif === 'semua' ? 'btn-navy text-white' : 'btn-white border'">
          Semua Event ({{ daftarEvent.length }})
        </button>
        <button type="button" @click="tabAktif = 'dibuka'" class="btn btn-sm rounded-3 fw-semibold" :class="tabAktif === 'dibuka' ? 'btn-navy text-white' : 'btn-white border'">
          Dibuka ({{ daftarEvent.filter((e) => e.status === 'Dibuka').length }})
        </button>
        <button type="button" @click="tabAktif = 'ditutup'" class="btn btn-sm rounded-3 fw-semibold" :class="tabAktif === 'ditutup' ? 'btn-navy text-white' : 'btn-white border'">
          Ditutup ({{ daftarEvent.filter((e) => e.status === 'Ditutup').length }})
        </button>
      </div>

      <!-- Grid Kartu Event -->
      <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        <div v-for="item in eventTersaring" :key="item.id" class="col">
          <div class="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">
            <div
              class="banner-box p-3 text-white d-flex flex-column justify-content-between"
              :style="item.gambar ? {
                backgroundImage: `linear-gradient(to top, rgba(4, 26, 77, 0.92) 10%, rgba(4, 26, 77, 0.25) 100%), url(${item.gambar})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              } : {}"
            >
              <div class="text-end">
                <span class="badge rounded-pill" :class="item.status === 'Dibuka' ? 'bg-success' : 'bg-secondary'">
                  {{ item.status }}
                </span>
              </div>
              <small class="fw-bold">{{ item.prodi }}</small>
            </div>

            <div class="card-body p-4 d-flex flex-column justify-content-between">
              <div>
                <h5 class="fw-bold text-navy mb-2">{{ item.nama }}</h5>
                <p class="small text-muted mb-1"><i class="bi bi-calendar me-2 text-navy"></i>{{ item.tanggal }}</p>
                <p class="small text-muted mb-3"><i class="bi bi-geo-alt me-2 text-warning"></i>{{ item.lokasi }}</p>

                <div class="bg-soft-blue p-2 rounded-3 mb-3">
                  <div class="d-flex justify-content-between small mb-1">
                    <span class="text-muted">Kapasitas Kursi</span>
                    <span class="fw-bold text-navy">{{ item.terisi }} / {{ item.kapasitas }} ({{ hitungPersen(item.terisi, item.kapasitas) }}%)</span>
                  </div>
                  <div class="progress" style="height: 8px;">
                    <div class="progress-bar bg-success" :style="{ width: hitungPersen(item.terisi, item.kapasitas) + '%' }"></div>
                  </div>
                </div>
              </div>

              <div class="d-flex gap-2" :class="{ 'justify-content-end': item.status !== 'Dibuka' }">
                <button v-if="item.status === 'Dibuka'" type="button" @click="eventPresensi = item" class="btn btn-navy text-white flex-grow-1 fw-semibold rounded-3">
                  <i class="bi bi-person-check me-1"></i> Buka Presensi
                </button>
                <button type="button" @click="eventEdit = item" class="btn btn-light border rounded-3" title="Edit Event">
                  <i class="bi bi-gear"></i>
                </button>
                <button type="button" @click="bukaModalHapus(item)" class="btn btn-outline-danger rounded-3" title="Hapus Event">
                  <i class="bi bi-trash"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Hapus Permanen -->
    <div v-if="eventHapus" class="modal d-block" style="background: rgba(0, 0, 0, 0.5);">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content rounded-4 border-0 p-3">
          <div class="modal-header border-0">
            <h5 class="modal-title fw-bold text-danger">
              <i class="bi bi-exclamation-triangle-fill me-2"></i>Hapus Event Permanen?
            </h5>
            <button type="button" class="btn-close" @click="eventHapus = null"></button>
          </div>
          <div class="modal-body">
            <div class="bg-light p-3 rounded-3 mb-3 small">
              <div><strong>Nama Event:</strong> {{ eventHapus.nama }}</div>
              <div><strong>Penyelenggara:</strong> {{ eventHapus.penyelenggara }}</div>
            </div>
            <div class="alert alert-danger small">
              Event yang sudah dihapus tidak dapat dikembalikan beserta seluruh data tiket dan presensinya.
            </div>
            <div class="form-check">
              <input id="cekHapus" v-model="setujuHapus" type="checkbox" class="form-check-input" />
              <label for="cekHapus" class="form-check-label small">Saya memahami dan menyetujui penghapusan event ini.</label>
            </div>
          </div>
          <div class="modal-footer border-0">
            <button type="button" class="btn btn-light" @click="eventHapus = null">Batal</button>
            <button type="button" class="btn btn-danger fw-semibold" :disabled="!setujuHapus" @click="konfirmasiHapus">
              Ya, Hapus Event
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.text-navy { color: #00236F; }
.btn-navy { background-color: #00236F; }
.btn-amber { background-color: rgb(254, 166, 25); color: rgb(88, 60, 16); }
.bg-soft-blue { background-color: #E5EEFF; }
.banner-box {
  height: 140px;
  background: linear-gradient(120deg, #041a4d 0%, #1746a2 100%);
}
</style>