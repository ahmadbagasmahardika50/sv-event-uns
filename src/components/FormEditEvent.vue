<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  eventData: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['cancel', 'save'])

// State form (diisi otomatis dari event yang dipilih)
const namaEvent = ref(props.eventData.nama || '')
const penyelenggara = ref(props.eventData.penyelenggaraLengkap || 'HIMATIF SV UNS')
const deskripsi = ref(props.eventData.deskripsi || '')
const lokasi = ref(props.eventData.lokasi || '')
const statusEvent = ref(props.eventData.status || 'Dibuka')
const tanggalBuka = ref(props.eventData.tanggalBukaIso || '2026-05-15')
const tanggalTutup = ref(props.eventData.tanggalTutupIso || '2026-05-20')
const pernahSubmit = ref(false)

const daftarSesi = ref(
  props.eventData.sesiList
    ? props.eventData.sesiList.map((s) => ({ ...s }))
    : [
        { id: 1, namaKegiatan: 'Seminar Nasional AI', mulai: '08:30', selesai: '12:00', kuota: 100 },
        { id: 2, namaKegiatan: 'Workshop Cloud Native', mulai: '13:00', selesai: '16:30', kuota: 50 }
      ]
)

// Menghitung total kuota otomatis dari semua sesi
const totalKapasitas = computed(() => {
  return daftarSesi.value.reduce((total, sesi) => total + (Number(sesi.kuota) || 0), 0)
})

// Validasi sederhana tanggal & kuota
const errorTanggal = computed(() => {
  if (!tanggalBuka.value || !tanggalTutup.value) return false
  return tanggalTutup.value < tanggalBuka.value
})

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
    daftarSesi.value = daftarSesi.value.filter((item) => item.id !== id)
  }
}

function simpanPerubahan() {
  pernahSubmit.value = true

  const adaSesiKosong = daftarSesi.value.some(
    (s) => !s.namaKegiatan.trim() || Number(s.kuota) <= 0
  )

  if (!namaEvent.value.trim() || !lokasi.value.trim() || errorTanggal.value || adaSesiKosong) {
    return
  }

  emit('save', {
    ...props.eventData,
    nama: namaEvent.value.trim(),
    penyelenggaraLengkap: penyelenggara.value.trim(),
    deskripsi: deskripsi.value.trim(),
    lokasi: lokasi.value.trim(),
    status: statusEvent.value,
    kapasitas: totalKapasitas.value,
    sesiList: daftarSesi.value
  })
}
</script>

<template>
  <div class="bg-light py-4 flex-grow-1">
    <div class="container" style="max-width: 960px;">
      <!-- Tombol Kembali -->
      <button type="button" @click="emit('cancel')" class="btn btn-link text-decoration-none fw-bold p-0 mb-3 text-navy">
        <i class="bi bi-arrow-left me-1"></i> Kembali ke Daftar Event
      </button>

      <form @submit.prevent="simpanPerubahan" novalidate>
        <!-- Bagian 1: Informasi Utama -->
        <div class="card border-0 shadow-sm rounded-4 p-4 mb-4">
          <div class="d-flex justify-content-between align-items-center border-bottom pb-3 mb-3">
            <h5 class="fw-bold text-navy mb-0">1. Informasi Utama Event</h5>
            <span class="badge rounded-pill bg-primary-subtle text-navy">Wajib Diisi</span>
          </div>

          <div class="mb-3">
            <label class="form-label fw-bold">Nama Event *</label>
            <input v-model="namaEvent" type="text" class="form-control" :class="{ 'is-invalid': pernahSubmit && !namaEvent.trim() }" />
            <small v-if="pernahSubmit && !namaEvent.trim()" class="text-danger">Nama event wajib diisi</small>
          </div>

          <div class="mb-3">
            <label class="form-label fw-bold">Ormawa / Himpunan Penyelenggara *</label>
            <input v-model="penyelenggara" type="text" class="form-control" />
          </div>

          <div class="mb-3">
            <label class="form-label fw-bold">Deskripsi Event</label>
            <textarea v-model="deskripsi" rows="3" class="form-control"></textarea>
          </div>

          <div class="row g-3">
            <div class="col-md-6">
              <label class="form-label fw-bold">Lokasi Pelaksanaan *</label>
              <input v-model="lokasi" type="text" class="form-control" :class="{ 'is-invalid': pernahSubmit && !lokasi.trim() }" />
            </div>
            <div class="col-md-3">
              <label class="form-label fw-bold">Tanggal Buka</label>
              <input v-model="tanggalBuka" type="date" class="form-control" />
            </div>
            <div class="col-md-3">
              <label class="form-label fw-bold">Tanggal Tutup</label>
              <input v-model="tanggalTutup" type="date" class="form-control" :class="{ 'is-invalid': errorTanggal }" />
              <small v-if="errorTanggal" class="text-danger">Harus setelah tanggal buka</small>
            </div>
          </div>
        </div>

        <!-- Bagian 2: Pengaturan Sesi -->
        <div class="card border-0 shadow-sm rounded-4 p-4 mb-4">
          <div class="d-flex justify-content-between align-items-center border-bottom pb-3 mb-3">
            <h5 class="fw-bold text-navy mb-0">2. Pengaturan Sesi Kegiatan</h5>
            <span class="badge rounded-pill bg-primary-subtle text-navy">Total: {{ totalKapasitas }} Kursi</span>
          </div>

          <div v-for="(sesi, index) in daftarSesi" :key="sesi.id" class="bg-light rounded-3 p-3 mb-3 border">
            <div class="d-flex justify-content-between align-items-center mb-2">
              <span class="fw-bold small text-navy">Sesi #{{ index + 1 }}</span>
              <button v-if="daftarSesi.length > 1" type="button" @click="hapusSesi(sesi.id)" class="btn btn-sm btn-outline-danger">
                <i class="bi bi-trash"></i> Hapus
              </button>
            </div>

            <div class="row g-2">
              <div class="col-md-5">
                <label class="small fw-semibold">Nama Sesi *</label>
                <input v-model="sesi.namaKegiatan" type="text" class="form-control form-control-sm" />
              </div>
              <div class="col-6 col-md-2">
                <label class="small fw-semibold">Mulai</label>
                <input v-model="sesi.mulai" type="time" class="form-control form-control-sm" />
              </div>
              <div class="col-6 col-md-2">
                <label class="small fw-semibold">Selesai</label>
                <input v-model="sesi.selesai" type="time" class="form-control form-control-sm" />
              </div>
              <div class="col-md-3">
                <label class="small fw-semibold">Kuota Kursi *</label>
                <input v-model.number="sesi.kuota" type="number" min="1" class="form-control form-control-sm" />
              </div>
            </div>
          </div>

          <button type="button" @click="tambahSesi" class="btn btn-navy w-100 fw-semibold">
            <i class="bi bi-plus-circle me-1"></i> Tambah Sesi Kegiatan Baru
          </button>
        </div>

        <!-- Bagian 3: Status Event -->
        <div class="card border-0 shadow-sm rounded-4 p-4 mb-4">
          <h5 class="fw-bold text-navy border-bottom pb-3 mb-3">3. Ubah Status Event</h5>

          <div class="form-check mb-2">
            <input id="statusBuka" v-model="statusEvent" class="form-check-input" type="radio" value="Dibuka" />
            <label class="form-check-label fw-semibold" for="statusBuka">
              Dibuka (Menerima Peserta) <span class="badge bg-success-subtle text-success ms-1">Aktif</span>
            </label>
          </div>

          <div class="form-check">
            <input id="statusTutup" v-model="statusEvent" class="form-check-input" type="radio" value="Ditutup" />
            <label class="form-check-label fw-semibold" for="statusTutup">
              Ditutup (Pendaftaran Dikunci) <span class="badge bg-warning-subtle text-warning ms-1">Kunci</span>
            </label>
          </div>
        </div>

        <!-- Tombol Simpan -->
        <div class="d-flex justify-content-between align-items-center bg-white p-3 rounded-4 shadow-sm">
          <button type="button" @click="emit('cancel')" class="btn btn-light fw-semibold">Batal</button>
          <button type="submit" class="btn btn-warning fw-bold px-4">Konfirmasi Perubahan</button>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
.text-navy {
  color: #00236F;
}
.btn-navy {
  background-color: #00236F;
  color: #ffffff;
}
.btn-warning {
  background-color: rgb(254, 166, 25);
  color: rgb(88, 60, 16);
}
</style>