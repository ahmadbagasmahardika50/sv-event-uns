<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import PresensiPeserta from './PresensiPeserta.vue';
import FormBuatEvent from './FormBuatEvent.vue';
import FormEditEvent from './FormEditEvent.vue';

const activeTab = ref('semua'); // 'semua' | 'dibuka' | 'ditutup'
const activePresensiEvent = ref(null);
const editingEvent = ref(null);
const isCreatingEvent = ref(false);

const selectedDeleteEvent = ref(null);
const confirmPermanentCheck = ref(false);

const panitiaEvents = ref([
  {
    id: 1,
    nama: 'Smart IT Festival ke-21',
    penyelenggara: 'Panitia D3 Teknik Informatika',
    penyelenggaraLengkap: 'Himpunan Mahasiswa D3 Teknik Informatika (HIMATIF)',
    deskripsi:
      'Pekan perayaan inovasi teknologi informasi ke-21 persembahan Sekolah Vokasi UNS. Menghadirkan keynote speaker industri global, showcase produk tugas akhir aplikatif, serta lokakarya implementasi komputasi awan native tingkat lanjut.',
    tanggal: '19 - 20 September 2026',
    lokasi: 'Balai Kota Surakarta',
    terisi: 42,
    kapasitas: 100,
    status: 'Dibuka',
    bannerBg: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 55%, #3b82f6 100%)',
    bannerTag: 'D3 Teknik Informatika • 25 - 29 OKTOBER 2026'
  },
  {
    id: 2,
    nama: 'Technopreneur Academy...',
    penyelenggara: 'Panitia D3 Teknik Informatika',
    penyelenggaraLengkap: 'Himpunan Mahasiswa D3 Teknik Informatika (HIMATIF)',
    deskripsi:
      'Program inkubasi dan akselerasi startup digital bagi mahasiswa Sekolah Vokasi UNS bersama praktisi industri dan investor.',
    tanggal: '09 Oktober 2026',
    lokasi: 'Aula Gedung C SV UNS',
    terisi: 85,
    kapasitas: 150,
    status: 'Dibuka',
    bannerBg: 'linear-gradient(135deg, #051d5c 0%, #1d4ed8 60%, #38bdf8 100%)',
    bannerTag: 'D3 Teknik Informatika • AI & EMERGING TECHNOLOGIES'
  },
  {
    id: 3,
    nama: 'Workshop UI/UX Desain...',
    penyelenggara: 'Panitia D3 Teknik Informatika',
    penyelenggaraLengkap: 'Himpunan Mahasiswa D3 Teknik Informatika (HIMATIF)',
    deskripsi:
      'Pelatihan intensif perancangan antarmuka modern dan riset pengalaman pengguna berbasis Figma.',
    tanggal: '04 Juni 2026',
    lokasi: 'Lab Komputer Terpadu SV',
    terisi: 50,
    kapasitas: 50,
    status: 'Ditutup',
    bannerBg: 'linear-gradient(135deg, #1e293b 0%, #334155 60%, #64748b 100%)',
    bannerTag: 'D3 Teknik Informatika • 09:00 - 17:00 WIB'
  }
]);

const totalSemua = computed(() => panitiaEvents.value.length);
const totalDibuka = computed(
  () => panitiaEvents.value.filter((item) => item.status === 'Dibuka').length
);
const totalDitutup = computed(
  () => panitiaEvents.value.filter((item) => item.status === 'Ditutup').length
);

const filteredEvents = computed(() => {
  if (activeTab.value === 'dibuka') {
    return panitiaEvents.value.filter((item) => item.status === 'Dibuka');
  }
  if (activeTab.value === 'ditutup') {
    return panitiaEvents.value.filter((item) => item.status === 'Ditutup');
  }
  return panitiaEvents.value;
});

const getPersen = (item) => {
  if (!item.kapasitas) return 0;
  return Math.min(100, Math.round((item.terisi / item.kapasitas) * 100));
};

// Modal Hapus Event Permanen
const openDeleteModal = (item) => {
  selectedDeleteEvent.value = item;
  confirmPermanentCheck.value = false;
};

const closeDeleteModal = () => {
  selectedDeleteEvent.value = null;
  confirmPermanentCheck.value = false;
};

const confirmDeleteEvent = () => {
  if (!selectedDeleteEvent.value || !confirmPermanentCheck.value) return;
  panitiaEvents.value = panitiaEvents.value.filter(
    (item) => item.id !== selectedDeleteEvent.value.id
  );
  closeDeleteModal();
};

const handleNewEventPublished = (newEvent) => {
  panitiaEvents.value.unshift({
    id: newEvent.id,
    nama: newEvent.nama,
    penyelenggara: 'Panitia D3 Teknik Informatika',
    penyelenggaraLengkap: newEvent.penyelenggaraLengkap,
    tanggal: `${newEvent.tanggalMulai} - ${newEvent.tanggalSelesai}`,
    lokasi: newEvent.subLokasi,
    terisi: 0,
    kapasitas: newEvent.totalKuota || 100,
    status: 'Dibuka',
    bannerBg: 'linear-gradient(135deg, #051d5c 0%, #2563eb 100%)',
    bannerTag: 'D3 Teknik Informatika • EVENT BARU'
  });
  isCreatingEvent.value = false;
};

const handleEventEdited = (updatedEvent) => {
  const index = panitiaEvents.value.findIndex((e) => e.id === updatedEvent.id);
  if (index !== -1) {
    panitiaEvents.value[index] = updatedEvent;
  }
  editingEvent.value = null;
};

const handleKeydown = (e) => {
  if (e.key === 'Escape' && selectedDeleteEvent.value) {
    closeDeleteModal();
  }
};

onMounted(() => window.addEventListener('keydown', handleKeydown));
onUnmounted(() => window.removeEventListener('keydown', handleKeydown));
</script>

<template>
  <!-- Layar 4: Presensi Peserta -->
  <PresensiPeserta
    v-if="activePresensiEvent"
    :event-title="activePresensiEvent.nama"
    @back="activePresensiEvent = null"
  />

  <!-- Layar 3: Form Edit Event -->
  <FormEditEvent
    v-else-if="editingEvent"
    :event-data="editingEvent"
    @cancel="editingEvent = null"
    @save="handleEventEdited"
  />

  <!-- Layar 2: Form Buat Event Baru -->
  <FormBuatEvent
    v-else-if="isCreatingEvent"
    @cancel="isCreatingEvent = false"
    @publish="handleNewEventPublished"
  />

  <!-- Layar 1: Dashboard Panitia -->
  <section v-else class="panitia-wrapper py-4 px-3 px-lg-5 flex-grow-1">
    <div class="container-fluid px-0" style="max-width: 1180px;">
      <!-- Header Halaman -->
      <div class="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3 mb-4">
        <div>
          <h1 class="page-title fw-bold mb-1">Event Program Studi D3 Teknik Informatika</h1>
          <p class="text-muted mb-0 subtitle-text">
            Kelola daftar agenda yang dibuat oleh panitia program studi Anda.
          </p>
        </div>

        <button
          type="button"
          class="btn btn-create-panitia d-inline-flex align-items-center gap-2 px-4 py-2 fw-bold rounded-3 shadow-sm flex-shrink-0"
          @click="isCreatingEvent = true"
        >
          <span>+ Buat Event Baru</span>
        </button>
      </div>

      <!-- Filter Tabs -->
      <div class="d-flex flex-wrap align-items-center gap-2 mb-4">
        <button
          type="button"
          class="btn tab-pill px-3 py-2 fw-semibold"
          :class="{ active: activeTab === 'semua' }"
          @click="activeTab = 'semua'"
        >
          Semua Event ({{ totalSemua }})
        </button>
        <button
          type="button"
          class="btn tab-pill px-3 py-2 fw-semibold"
          :class="{ active: activeTab === 'dibuka' }"
          @click="activeTab = 'dibuka'"
        >
          Dibuka ({{ totalDibuka }})
        </button>
        <button
          type="button"
          class="btn tab-pill px-3 py-2 fw-semibold"
          :class="{ active: activeTab === 'ditutup' }"
          @click="activeTab = 'ditutup'"
        >
          Ditutup ({{ totalDitutup }})
        </button>
      </div>

      <!-- Grid Kartu Event -->
      <div class="row g-4">
        <div
          v-for="item in filteredEvents"
          :key="item.id"
          class="col-md-6 col-lg-4"
        >
          <div class="card event-card border shadow-sm rounded-4 overflow-hidden h-100 bg-white">
            <!-- Banner Poster -->
            <div
              class="event-banner p-3 d-flex flex-column justify-content-between text-white position-relative"
              :style="{ background: item.bannerBg }"
            >
              <div class="d-flex justify-content-end">
                <span
                  class="banner-status-badge fw-semibold"
                  :class="item.status === 'Dibuka' ? 'badge-open' : 'badge-closed'"
                >
                  <template v-if="item.status === 'Dibuka'">&bull; </template>{{ item.status }}
                </span>
              </div>

              <div>
                <div class="banner-caption text-uppercase fw-bold">
                  {{ item.bannerTag }}
                </div>
              </div>
            </div>

            <!-- Isi Kartu -->
            <div class="card-body p-4 d-flex flex-column justify-content-between">
              <div>
                <h2 class="card-event-title fw-bold mb-2">{{ item.nama }}</h2>

                <div class="d-flex align-items-center gap-2 text-muted small mb-1">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  <span>{{ item.tanggal }}</span>
                </div>

                <div class="d-flex align-items-center gap-2 text-muted small mb-4">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span>{{ item.lokasi }}</span>
                </div>

                <!-- Kapasitas Kursi -->
                <div class="mb-4">
                  <div class="d-flex justify-content-between align-items-center extra-small mb-1">
                    <span class="text-muted fw-medium">Kapasitas Kursi</span>
                    <span class="fw-bold text-dark">
                      {{ item.terisi }} / {{ item.kapasitas }} Peserta
                      <template v-if="item.terisi >= item.kapasitas">(Penuh)</template>
                      <template v-else>({{ getPersen(item) }}%)</template>
                    </span>
                  </div>
                  <div class="progress" style="height: 6px; background-color: #e2e8f0;">
                    <div
                      class="progress-bar"
                      :style="{
                        width: `${getPersen(item)}%`,
                        backgroundColor: item.terisi >= item.kapasitas ? '#64748b' : '#10b981'
                      }"
                    ></div>
                  </div>
                </div>
              </div>

              <!-- Bar Tombol Aksi -->
              <div
                class="d-flex align-items-center gap-2"
                :class="{ 'justify-content-end': item.status !== 'Dibuka' }"
              >
                <button
                  v-if="item.status === 'Dibuka'"
                  type="button"
                  class="btn btn-presensi flex-grow-1 py-2 fw-semibold d-inline-flex align-items-center justify-content-center gap-2 rounded-3"
                  @click="activePresensiEvent = item"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="8.5" cy="7" r="4" />
                    <polyline points="17 11 19 13 23 9" />
                  </svg>
                  <span>Buka Presensi</span>
                </button>

                <button
                  type="button"
                  class="btn btn-icon-neutral d-flex align-items-center justify-content-center"
                  title="Edit Event"
                  @click="editingEvent = item"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="3" />
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                  </svg>
                </button>

                <button
                  type="button"
                  class="btn btn-icon-danger d-flex align-items-center justify-content-center"
                  title="Hapus Event"
                  @click="openDeleteModal(item)"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="3 6 5 6 21 6" />
                    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                    <path d="M10 11v6" />
                    <path d="M14 11v6" />
                    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Layar 5: Modal Konfirmasi Hapus Event (Tindakan Permanen) -->
    <div
      v-if="selectedDeleteEvent"
      class="modal-backdrop-custom d-flex align-items-center justify-content-center p-3"
      @click.self="closeDeleteModal"
    >
      <div class="modal-card bg-white p-4 shadow-lg" role="dialog" aria-modal="true">
        <div class="d-flex justify-content-between align-items-start mb-3">
          <div class="danger-square-badge d-flex align-items-center justify-content-center">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
              <path d="M10 11v6" />
              <path d="M14 11v6" />
              <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
            </svg>
          </div>

          <button
            type="button"
            class="btn-close-custom border-0 bg-transparent p-1"
            aria-label="Tutup"
            @click="closeDeleteModal"
          >
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div class="d-flex flex-wrap align-items-center gap-2 mb-1">
          <h2 class="modal-heading fw-bold mb-0">Hapus Event?</h2>
          <span class="permanent-pill fw-bold">Tindakan Permanen</span>
        </div>

        <p class="text-muted small mb-3">
          Konfirmasi penghapusan data kegiatan dari sistem SV Event Sekolah Vokasi UNS.
        </p>

        <div class="summary-event-box rounded-3 p-3 mb-3">
          <div class="summary-eyebrow text-uppercase fw-bold mb-2">
            Ringkasan Event
          </div>
          <div class="d-flex justify-content-between align-items-center gap-2 mb-1">
            <span class="text-muted small">Nama Event:</span>
            <span class="fw-bold text-dark small text-end">{{ selectedDeleteEvent.nama }}</span>
          </div>
          <div class="d-flex justify-content-between align-items-center gap-2">
            <span class="text-muted small">Penyelenggara:</span>
            <span class="text-dark small text-end d-inline-flex align-items-center gap-1">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="rgb(0, 0, 95)" stroke-width="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              <span>{{ selectedDeleteEvent.penyelenggara }}</span>
            </span>
          </div>
        </div>

        <div class="permanent-warning-box rounded-3 p-3 mb-3">
          <div class="d-flex align-items-start gap-2">
            <svg
              class="warning-triangle-icon flex-shrink-0 mt-1"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2 1 21h22L12 2Zm1 15h-2v-2h2v2Zm0-4h-2v-4h2v4Z" />
            </svg>
            <div>
              <div class="warning-red-title fw-bold mb-1">
                Event yang sudah dihapus tidak bisa dikembalikan dari sini.
              </div>
              <p class="warning-red-desc mb-0">
                Seluruh berkas poster, konfigurasi kuota, tautan formulir, serta kode verifikasi presensi yang terhubung ke agenda ini akan dibersihkan secara permanen dari server prodi.
              </p>
            </div>
          </div>
        </div>

        <label class="d-flex align-items-start gap-2 mb-4 user-select-none" style="cursor: pointer;">
          <input
            v-model="confirmPermanentCheck"
            type="checkbox"
            class="form-check-input mt-1 flex-shrink-0"
          />
          <span class="small text-secondary">
            Saya memahami konsekuensi dan menyetujui penghapusan event ini.
          </span>
        </label>

        <div class="d-flex justify-content-end align-items-center gap-2">
          <button
            type="button"
            class="btn btn-cancel-neutral px-3 py-2 fw-semibold"
            @click="closeDeleteModal"
          >
            Batal
          </button>

          <button
            type="button"
            class="btn btn-confirm-delete d-inline-flex align-items-center gap-2 px-4 py-2 fw-semibold"
            :disabled="!confirmPermanentCheck"
            @click="confirmDeleteEvent"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
            </svg>
            <span>Ya, Hapus Event</span>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.panitia-wrapper {
  background-color: #f6f8fc;
}

.page-title {
  font-size: 1.75rem;
  color: rgb(0, 0, 95);
}

.subtitle-text {
  font-size: 0.9rem;
}

.btn-create-panitia {
  background-color: rgb(254, 166, 25);
  color: #0f172a;
  border: none;
  font-size: 0.88rem;
}

.btn-create-panitia:hover {
  background-color: #e59412;
  color: #0f172a;
}

.tab-pill {
  background-color: #e2e8f0;
  color: #475569;
  border: none;
  border-radius: 10px;
  font-size: 0.82rem;
}

.tab-pill.active {
  background-color: rgb(0, 0, 95) !important;
  color: #ffffff !important;
}

.event-banner {
  height: 155px;
}

.banner-status-badge {
  font-size: 0.72rem;
  padding: 4px 12px;
  border-radius: 999px;
}

.badge-open {
  background-color: rgba(220, 252, 231, 0.95);
  color: #15803d;
}

.badge-closed {
  background-color: rgba(241, 245, 249, 0.92);
  color: #334155;
}

.banner-caption {
  font-size: 0.68rem;
  letter-spacing: 0.04em;
  opacity: 0.9;
}

.card-event-title {
  font-size: 1.05rem;
  color: #0f172a;
}

.extra-small {
  font-size: 0.75rem;
}

.btn-presensi {
  background-color: rgb(0, 0, 95);
  color: #ffffff;
  border: none;
  font-size: 0.84rem;
}

.btn-presensi:hover {
  background-color: #000046;
  color: #ffffff;
}

.btn-icon-neutral {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background-color: #f1f5f9;
  color: #475569;
  border: none;
}

.btn-icon-neutral:hover {
  background-color: #e2e8f0;
  color: rgb(0, 0, 95);
}

.btn-icon-danger {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background-color: #fef2f2;
  color: #dc2626;
  border: none;
}

/* Modal Layar 5 */
.modal-backdrop-custom {
  position: fixed;
  inset: 0;
  background-color: rgba(15, 23, 42, 0.55);
  z-index: 1050;
}

.modal-card {
  width: 100%;
  max-width: 490px;
  border-radius: 16px;
}

.danger-square-badge {
  width: 42px;
  height: 42px;
  border-radius: 10px;
  background-color: #fee2e2;
  color: #dc2626;
}

.btn-close-custom {
  color: #64748b;
  border-radius: 8px;
}

.modal-heading {
  font-size: 1.2rem;
  color: #0f172a;
}

.permanent-pill {
  background-color: #fee2e2;
  color: #dc2626;
  font-size: 0.7rem;
  padding: 3px 10px;
  border-radius: 999px;
}

.summary-event-box {
  background-color: #f4f6fa;
}

.summary-eyebrow {
  font-size: 0.68rem;
  letter-spacing: 0.05em;
  color: #64748b;
}

.permanent-warning-box {
  background-color: #fef2f2;
  border: 1px solid #fecaca;
}

.warning-triangle-icon {
  color: #dc2626;
}

.warning-red-title {
  font-size: 0.82rem;
  color: #b91c1c;
}

.warning-red-desc {
  font-size: 0.79rem;
  line-height: 1.5;
  color: #991b1b;
}

.btn-cancel-neutral {
  background-color: #f1f5f9;
  color: #334155;
  border: none;
  border-radius: 8px;
  font-size: 0.86rem;
}

.btn-cancel-neutral:hover {
  background-color: #e2e8f0;
}

.btn-confirm-delete {
  background-color: #dc2626;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  font-size: 0.86rem;
}

.btn-confirm-delete:hover:not(:disabled) {
  background-color: #b91c1c;
  color: #ffffff;
}

.btn-confirm-delete:disabled {
  background-color: #fca5a5;
  cursor: not-allowed;
}
</style>