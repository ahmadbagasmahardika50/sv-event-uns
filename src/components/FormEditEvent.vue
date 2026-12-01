<script setup>
import { ref, computed } from 'vue';

const props = defineProps({
  eventData: {
    type: Object,
    required: true
  }
});

const emit = defineEmits(['cancel', 'save']);

const namaEvent = ref(props.eventData.nama || 'Smart IT Festival ke-21');
const penyelenggara = ref(
  props.eventData.penyelenggaraLengkap ||
    'Himpunan Mahasiswa D3 Teknik Informatika (HIMATIF)'
);
const deskripsi = ref(
  props.eventData.deskripsi ||
    'Pekan perayaan inovasi teknologi informasi ke-21 persembahan Sekolah Vokasi UNS. Menghadirkan keynote speaker industri global, showcase produk tugas akhir aplikatif, serta lokakarya implementasi komputasi awan native tingkat lanjut.'
);
const lokasi = ref(props.eventData.lokasi || 'Balai Kota Surakarta (Pendapi Gede)');
const statusEvent = ref(props.eventData.status || 'Dibuka');

const posterName = ref('');
const posterPreview = ref('');

const tanggalBuka = ref(props.eventData.tanggalBukaIso || '2026-05-15');
const waktuBuka = ref(props.eventData.waktuBuka || '08:00');
const tanggalTutup = ref(props.eventData.tanggalTutupIso || '2026-05-20');
const waktuTutup = ref(props.eventData.waktuTutup || '23:59');

const sesiList = ref(
  props.eventData.sesiList
    ? props.eventData.sesiList.map((s) => ({ ...s }))
    : [
        {
          id: 1,
          judulSesi: 'Sesi Pagi Utama',
          badgeText: 'Terkonfirmasi',
          badgeType: 'success',
          namaKegiatan: 'Seminar Nasional AI & Karir',
          mulai: '08:30',
          selesai: '12:00',
          kuota: 100
        },
        {
          id: 2,
          judulSesi: 'Sesi Siang Spesialisasi',
          badgeText: 'Laboratorium Terbatas',
          badgeType: 'warning',
          namaKegiatan: 'Workshop Hands-on Cloud Native',
          mulai: '13:00',
          selesai: '16:30',
          kuota: 50
        }
      ]
);

const submitted = ref(false);

const totalKapasitas = computed(() => {
  return sesiList.value.reduce((total, sesi) => {
    const val = Number(sesi.kuota);
    return total + (val > 0 ? val : 0);
  }, 0);
});

const dateRangeError = computed(() => {
  if (!tanggalBuka.value || !tanggalTutup.value) return '';
  const start = new Date(`${tanggalBuka.value}T${waktuBuka.value || '00:00'}`);
  const end = new Date(`${tanggalTutup.value}T${waktuTutup.value || '23:59'}`);
  if (end <= start) {
    return 'Tanggal & waktu tutup harus setelah tanggal buka';
  }
  return '';
});

const hasValidationErrors = computed(() => {
  if (
    !namaEvent.value.trim() ||
    !penyelenggara.value.trim() ||
    !deskripsi.value.trim() ||
    !lokasi.value.trim()
  ) {
    return true;
  }
  if (!tanggalBuka.value || !tanggalTutup.value || dateRangeError.value) {
    return true;
  }
  return sesiList.value.some(
    (s) => !s.namaKegiatan.trim() || Number(s.kuota) <= 0
  );
});

const handleFileUpload = (event) => {
  const file = event.target.files?.[0];
  if (!file) return;
  posterName.value = file.name;
  posterPreview.value = URL.createObjectURL(file);
};

const tambahSesi = () => {
  const nomor = sesiList.value.length + 1;
  sesiList.value.push({
    id: Date.now(),
    judulSesi: nomor === 2 ? 'Sesi Siang Spesialisasi' : `Sesi Tambahan #${nomor}`,
    badgeText: nomor === 2 ? 'Laboratorium Terbatas' : 'Sesi Terjadwal',
    badgeType: 'warning',
    namaKegiatan: '',
    mulai: '13:00',
    selesai: '16:30',
    kuota: 50
  });
};

const hapusSesi = (id) => {
  if (sesiList.value.length <= 1) return;
  sesiList.value = sesiList.value.filter((item) => item.id !== id);
};

const handleSaveChanges = () => {
  submitted.value = true;
  if (hasValidationErrors.value) return;

  emit('save', {
    ...props.eventData,
    nama: namaEvent.value.trim(),
    penyelenggaraLengkap: penyelenggara.value.trim(),
    deskripsi: deskripsi.value.trim(),
    lokasi: lokasi.value.trim(),
    status: statusEvent.value,
    tanggalBukaIso: tanggalBuka.value,
    waktuBuka: waktuBuka.value,
    tanggalTutupIso: tanggalTutup.value,
    waktuTutup: waktuTutup.value,
    kapasitas: totalKapasitas.value || props.eventData.kapasitas,
    sesiList: sesiList.value.map((s) => ({ ...s }))
  });
};
</script>

<template>
  <section class="content-wrapper p-4 p-lg-5 flex-grow-1">
    <div class="container-fluid px-0" style="max-width: 1080px;">
      <!-- Tombol Kembali -->
      <button
        type="button"
        class="btn btn-link text-decoration-none back-link p-0 mb-2 d-inline-flex align-items-center gap-2 fw-semibold"
        @click="emit('cancel')"
      >
        <span>&larr; Kembali ke Daftar Event</span>
      </button>

      <!-- Breadcrumb -->
      <div class="small text-muted mb-4">
        Dashboard &rsaquo; <span class="text-dark fw-semibold">Edit Event</span>
      </div>

      <!-- BAGIAN 1: Informasi Utama Event -->
      <div class="card border shadow-sm rounded-4 p-4 mb-4 bg-white">
        <div class="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-2 pb-3 mb-4 border-bottom">
          <div class="d-flex align-items-center gap-3">
            <div class="step-badge d-flex align-items-center justify-content-center fw-bold text-white flex-shrink-0">
              1
            </div>
            <div>
              <h2 class="section-heading fw-bold mb-0">Informasi Utama Event</h2>
              <p class="text-muted small mb-0">
                Data umum yang akan ditampilkan pada etalase portal publik Sekolah Vokasi UNS.
              </p>
            </div>
          </div>
          <span class="pill-required fw-semibold">Wajib Diisi</span>
        </div>

        <div class="row g-4 mb-4">
          <!-- Kolom Kiri -->
          <div class="col-lg-7">
            <!-- Nama Event -->
            <div class="mb-3">
              <div class="d-flex justify-content-between align-items-center mb-1">
                <label class="form-label field-label fw-semibold mb-0">
                  Nama Event <span class="text-danger">*</span>
                </label>
                <span class="text-muted extra-small">Maksimal 120 karakter</span>
              </div>
              <input
                v-model="namaEvent"
                type="text"
                maxlength="120"
                class="form-control custom-input"
                :class="{ 'is-invalid-custom': submitted && !namaEvent.trim() }"
              />
              <div class="text-muted extra-small mt-1">
                Gunakan judul yang ringkas, representatif, dan mudah ditemukan calon peserta
              </div>
            </div>

            <!-- Ormawa / Himpunan Penyelenggara -->
            <div class="mb-3">
              <label class="form-label field-label fw-semibold mb-1">
                Ormawa / Himpunan Penyelenggara <span class="text-danger">*</span>
              </label>
              <input
                v-model="penyelenggara"
                type="text"
                class="form-control custom-input"
                :class="{ 'is-invalid-custom': submitted && !penyelenggara.trim() }"
              />
            </div>

            <!-- Deskripsi Event -->
            <div class="mb-3">
              <div class="d-flex justify-content-between align-items-center mb-1">
                <label class="form-label field-label fw-semibold mb-0">
                  Deskripsi Event <span class="text-danger">*</span>
                </label>
                <div class="d-flex align-items-center gap-2 text-muted small">
                  <span class="fw-bold">B</span>
                  <span class="fst-italic">I</span>
                  <span>&bull;&equiv;</span>
                  <span>1.&equiv;</span>
                </div>
              </div>
              <textarea
                v-model="deskripsi"
                rows="4"
                class="form-control custom-input"
                :class="{ 'is-invalid-custom': submitted && !deskripsi.trim() }"
              ></textarea>
            </div>

            <!-- Lokasi Pelaksanaan -->
            <div>
              <label class="form-label field-label fw-semibold mb-1">
                Lokasi Pelaksanaan <span class="text-danger">*</span>
              </label>
              <div class="position-relative">
                <span class="input-left-icon text-muted">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <input
                  v-model="lokasi"
                  type="text"
                  class="form-control custom-input ps-5"
                  :class="{ 'is-invalid-custom': submitted && !lokasi.trim() }"
                />
              </div>
            </div>
          </div>

          <!-- Kolom Kanan: Poster Banner Utama -->
          <div class="col-lg-5">
            <div class="d-flex justify-content-between align-items-center mb-1">
              <label class="form-label field-label fw-semibold mb-0">
                Poster Banner Utama <span class="text-danger">*</span>
              </label>
              <span class="text-muted extra-small">Rasio 16:9 &bull; Maks. 5MB</span>
            </div>

            <label class="upload-dropzone d-flex flex-column align-items-center justify-content-center text-center p-4 rounded-3 w-100">
              <input
                type="file"
                class="d-none"
                accept="image/png,image/jpeg,image/webp"
                @change="handleFileUpload"
              />

              <template v-if="posterPreview">
                <img
                  :src="posterPreview"
                  alt="Preview Poster"
                  class="img-fluid rounded-2 mb-2"
                  style="max-height: 120px; object-fit: cover;"
                />
                <span class="small fw-semibold text-dark text-truncate" style="max-width: 100%;">
                  {{ posterName }}
                </span>
                <span class="extra-small text-primary mt-1">Klik untuk mengganti poster</span>
              </template>

              <template v-else>
                <div class="upload-icon-circle d-flex align-items-center justify-content-center mb-2">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" y1="3" x2="12" y2="15" />
                  </svg>
                </div>
                <div class="small fw-semibold text-dark mb-1">
                  Tarik &amp; lepas file poster di sini atau
                  <span class="text-primary text-decoration-underline">Telusuri File</span>
                </div>
                <div class="text-muted extra-small">
                  Mendukung format PNG, JPG, atau WEBP (Rasio 16:9 disarankan, Maks. 5 MB)
                </div>
              </template>
            </label>
          </div>
        </div>

        <!-- Periode Akses Registrasi Peserta -->
        <div class="periode-box p-3 p-md-4 rounded-3">
          <div class="d-flex align-items-center gap-2 mb-3 fw-bold small text-dark">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            <span>Periode Akses Registrasi Peserta</span>
          </div>

          <div class="row g-3">
            <!-- Mulai Dibuka -->
            <div class="col-md-6">
              <div class="periode-group-label text-uppercase fw-bold mb-2">Mulai Dibuka</div>
              <div class="row g-2">
                <div class="col-7">
                  <label class="extra-small text-muted mb-1">Tanggal Buka</label>
                  <input
                    v-model="tanggalBuka"
                    type="date"
                    class="form-control custom-input"
                    :class="{ 'is-invalid-custom': submitted && !tanggalBuka }"
                  />
                </div>
                <div class="col-5">
                  <label class="extra-small text-muted mb-1">Pukul (WIB)</label>
                  <input v-model="waktuBuka" type="time" class="form-control custom-input" />
                </div>
              </div>
            </div>

            <!-- Batas Penutupan -->
            <div class="col-md-6">
              <div class="periode-group-label-danger text-uppercase fw-bold mb-2">Batas Penutupan</div>
              <div class="row g-2">
                <div class="col-7">
                  <label class="extra-small text-muted mb-1">Tanggal Tutup</label>
                  <input
                    v-model="tanggalTutup"
                    type="date"
                    class="form-control custom-input"
                    :class="{ 'is-invalid-custom': (submitted && !tanggalTutup) || dateRangeError }"
                  />
                </div>
                <div class="col-5">
                  <label class="extra-small text-muted mb-1">Pukul (WIB)</label>
                  <input
                    v-model="waktuTutup"
                    type="time"
                    class="form-control custom-input"
                    :class="{ 'is-invalid-custom': dateRangeError }"
                  />
                </div>
              </div>
              <div v-if="dateRangeError" class="field-error-msg d-flex align-items-center gap-1 mt-1">
                <span>&bull; {{ dateRangeError }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- BAGIAN 2: Pengaturan Sesi Kegiatan -->
      <div class="card border shadow-sm rounded-4 p-4 mb-4 bg-white">
        <div class="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-2 pb-3 mb-4 border-bottom">
          <div class="d-flex align-items-center gap-3">
            <div class="step-badge d-flex align-items-center justify-content-center fw-bold text-white flex-shrink-0">
              2
            </div>
            <div>
              <h2 class="section-heading fw-bold mb-0">Pengaturan Sesi Kegiatan</h2>
              <p class="text-muted small mb-0">
                Bagi agenda utama ke dalam beberapa sesi mandiri dengan kapasitas kuota terpisah.
              </p>
            </div>
          </div>
          <span class="pill-capacity fw-semibold">
            Total Kapasitas Terdata: {{ totalKapasitas }} Kursi
          </span>
        </div>

        <div class="d-flex flex-column gap-3 mb-3">
          <div
            v-for="(sesi, index) in sesiList"
            :key="sesi.id"
            class="session-card p-3 p-md-4 rounded-3"
          >
            <div class="d-flex justify-content-between align-items-center mb-3">
              <div class="d-flex align-items-center gap-2">
                <span class="session-num-circle d-inline-flex align-items-center justify-content-center fw-bold text-white">
                  {{ index + 1 }}
                </span>
                <span class="fw-bold small text-dark">{{ sesi.judulSesi }}</span>
                <span
                  class="session-status-pill"
                  :class="sesi.badgeType === 'success' ? 'pill-green' : 'pill-amber'"
                >
                  {{ sesi.badgeText }}
                </span>
              </div>

              <button
                v-if="sesiList.length > 1"
                type="button"
                class="btn btn-link text-decoration-none text-muted extra-small p-0 d-inline-flex align-items-center gap-1"
                @click="hapusSesi(sesi.id)"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                </svg>
                <span>Hapus Sesi</span>
              </button>
            </div>

            <div class="row g-3 align-items-start">
              <div class="col-md-5">
                <label class="extra-small fw-semibold text-dark mb-1">
                  Nama Sesi Kegiatan <span class="text-danger">*</span>
                </label>
                <input
                  v-model="sesi.namaKegiatan"
                  type="text"
                  class="form-control custom-input"
                  :class="{ 'is-invalid-custom': submitted && !sesi.namaKegiatan.trim() }"
                />
              </div>

              <div class="col-6 col-md-2">
                <label class="extra-small fw-semibold text-dark mb-1">Mulai</label>
                <input v-model="sesi.mulai" type="time" class="form-control custom-input" />
              </div>

              <div class="col-6 col-md-2">
                <label class="extra-small fw-semibold text-dark mb-1">Selesai</label>
                <input v-model="sesi.selesai" type="time" class="form-control custom-input" />
              </div>

              <div class="col-md-3">
                <label class="extra-small fw-semibold text-dark mb-1">
                  Kuota Peserta <span class="text-danger">*</span>
                </label>
                <div class="input-group">
                  <input
                    v-model.number="sesi.kuota"
                    type="number"
                    min="0"
                    class="form-control custom-input"
                    :class="{ 'is-invalid-custom': Number(sesi.kuota) <= 0 }"
                  />
                  <span class="input-group-text bg-white text-muted extra-small">Kursi</span>
                </div>
                <div v-if="Number(sesi.kuota) <= 0" class="field-error-msg mt-1">
                  &bull; Kuota harus lebih besar dari 0
                </div>
              </div>
            </div>
          </div>
        </div>

        <button
          type="button"
          class="btn btn-navy-full w-100 py-3 fw-semibold rounded-3 d-inline-flex align-items-center justify-content-center gap-2"
          @click="tambahSesi"
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="16" />
            <line x1="8" y1="12" x2="16" y2="12" />
          </svg>
          <span>Tambah Sesi Kegiatan Baru</span>
        </button>
      </div>

      <!-- BAGIAN 3: Ubah Status Event -->
      <div class="card border shadow-sm rounded-4 p-4 mb-4 bg-white">
        <div class="d-flex align-items-center gap-3 pb-3 mb-4 border-bottom">
          <div class="step-badge d-flex align-items-center justify-content-center fw-bold text-white flex-shrink-0">
            3
          </div>
          <div>
            <h2 class="section-heading fw-bold mb-0">Ubah Status Event</h2>
            <p class="text-muted small mb-0">
              Atur visibilitas publikasi dan akses pendaftaran peserta untuk agenda ini.
            </p>
          </div>
        </div>

        <div class="d-flex flex-column gap-3">
          <!-- Opsi Dibuka -->
          <div
            class="status-radio-card p-3 p-md-4 rounded-3"
            :class="{ active: statusEvent === 'Dibuka' }"
            @click="statusEvent = 'Dibuka'"
          >
            <div class="d-flex align-items-start gap-3">
              <input
                v-model="statusEvent"
                type="radio"
                value="Dibuka"
                class="form-check-input mt-1"
              />
              <div>
                <div class="d-flex align-items-center gap-2 mb-1">
                  <span class="fw-bold small text-dark">Dibuka (Menerima Peserta)</span>
                  <span class="status-tag-aktif fw-bold">Aktif</span>
                </div>
                <p class="text-muted extra-small mb-0">
                  Event tayang di portal utama. Mahasiswa dan publik dapat mendaftar tiket hingga kuota terpenuhi.
                </p>
              </div>
            </div>
          </div>

          <!-- Opsi Ditutup -->
          <div
            class="status-radio-card p-3 p-md-4 rounded-3"
            :class="{ active: statusEvent === 'Ditutup' }"
            @click="statusEvent = 'Ditutup'"
          >
            <div class="d-flex align-items-start gap-3">
              <input
                v-model="statusEvent"
                type="radio"
                value="Ditutup"
                class="form-check-input mt-1"
              />
              <div>
                <div class="d-flex align-items-center gap-2 mb-1">
                  <span class="fw-bold small text-dark">Ditutup (Pendaftaran Dikunci)</span>
                  <span class="status-tag-kunci fw-bold">Kunci</span>
                </div>
                <p class="text-muted extra-small mb-0">
                  Form pendaftaran nonaktif. Peserta terdaftar tetap memiliki akses ke e-tiket.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Bar Aksi Bawah -->
      <div class="card border shadow-sm rounded-4 p-3 px-4 mb-3 bg-white d-flex flex-row justify-content-between align-items-center">
        <button
          type="button"
          class="btn btn-light px-3 py-2 fw-medium text-dark"
          @click="emit('cancel')"
        >
          &larr; Batal
        </button>

        <button
          type="button"
          class="btn btn-confirm-changes px-4 py-2 fw-semibold"
          @click="handleSaveChanges"
        >
          Konfirmasi Perubahan
        </button>
      </div>

      <!-- Info Validasi Sistem -->
      <div class="system-info-box p-3 px-4 rounded-4 d-flex align-items-center gap-3">
        <div class="shield-badge d-flex align-items-center justify-content-center flex-shrink-0">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
        </div>
        <div>
          <div class="fw-bold small text-dark">Validasi Integritas Data Sistem</div>
          <div class="text-muted extra-small">
            Pastikan semua kolom tanpa tanda seru merah sebelum publikasi massal.
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.content-wrapper {
  background-color: #f8fafc;
}

.back-link {
  color: rgb(0, 0, 95);
  font-size: 0.88rem;
}

.step-badge {
  width: 34px;
  height: 34px;
  border-radius: 8px;
  background-color: rgb(0, 0, 95);
  font-size: 0.9rem;
}

.section-heading {
  font-size: 1.05rem;
  color: #0f172a;
}

.pill-required,
.pill-capacity {
  background-color: #eef2ff;
  color: rgb(0, 0, 95);
  font-size: 0.76rem;
  padding: 5px 13px;
  border-radius: 20px;
}

.field-label {
  font-size: 0.82rem;
  color: #1e293b;
}

.extra-small {
  font-size: 0.75rem;
}

.custom-input {
  border-radius: 10px;
  border: 1px solid #cbd5e1;
  padding: 9px 12px;
  font-size: 0.86rem;
}

.custom-input:focus {
  border-color: rgb(0, 0, 95);
  box-shadow: 0 0 0 3px rgba(0, 0, 95, 0.08);
}

.custom-input.is-invalid-custom {
  border-color: #dc2626 !important;
  background-color: #fffafa;
}

.input-left-icon {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
}

.upload-dropzone {
  border: 1.5px dashed #cbd5e1;
  background-color: #f8fafc;
  cursor: pointer;
  min-height: 170px;
  transition: all 0.2s ease;
}

.upload-dropzone:hover {
  border-color: rgb(0, 0, 95);
  background-color: #f1f5ff;
}

.upload-icon-circle {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: #e0e7ff;
  color: rgb(0, 0, 95);
}

.periode-box {
  background-color: #f8fafc;
  border: 1px solid #e2e8f0;
}

.periode-group-label {
  font-size: 0.7rem;
  letter-spacing: 0.04em;
  color: rgb(0, 0, 95);
}

.periode-group-label-danger {
  font-size: 0.7rem;
  letter-spacing: 0.04em;
  color: #dc2626;
}

.field-error-msg {
  font-size: 0.75rem;
  color: #dc2626;
  font-weight: 500;
}

.session-card {
  background-color: #f8fafc;
  border: 1px solid #e2e8f0;
}

.session-num-circle {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background-color: rgb(0, 0, 95);
  font-size: 0.75rem;
}

.session-status-pill {
  font-size: 0.7rem;
  font-weight: 600;
  padding: 2px 10px;
  border-radius: 12px;
}

.pill-green {
  background-color: #dcfce7;
  color: #15803d;
}

.pill-amber {
  background-color: #fef3c7;
  color: #b45309;
}

.btn-navy-full {
  background-color: rgb(0, 0, 95);
  color: #ffffff;
  border: none;
  font-size: 0.9rem;
}

.btn-navy-full:hover {
  background-color: #000046;
  color: #ffffff;
}

/* Bagian 3: Ubah Status Event */
.status-radio-card {
  border: 1px solid #e2e8f0;
  background-color: #f8fafc;
  cursor: pointer;
  transition: all 0.15s ease;
}

.status-radio-card.active {
  border-color: #cbd5e1;
  background-color: #eef2f8;
}

.status-tag-aktif {
  background-color: #dcfce7;
  color: #15803d;
  font-size: 0.68rem;
  padding: 2px 8px;
  border-radius: 6px;
}

.status-tag-kunci {
  background-color: #fef3c7;
  color: #b45309;
  font-size: 0.68rem;
  padding: 2px 8px;
  border-radius: 6px;
}

.btn-confirm-changes {
  background-color: rgb(254, 166, 25);
  color: #0f172a;
  border: none;
  border-radius: 10px;
  font-size: 0.88rem;
}

.btn-confirm-changes:hover {
  background-color: #e59412;
  color: #0f172a;
}

.system-info-box {
  background-color: #eef4ff;
  border: 1px solid #dbeafe;
}

.shield-badge {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background-color: #ffffff;
  color: rgb(0, 0, 95);
}
</style>