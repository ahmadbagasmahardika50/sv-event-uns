<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue';
import FormBuatEvent from './FormBuatEvent.vue';

const isCreatingEvent = ref(false);
const searchQuery = ref('');
const activeTab = ref('semua'); // 'semua' | 'selesai'
const statusFilter = ref('');
const currentPage = ref(1);
const itemsPerPage = 5;

const selectedEvent = ref(null);
const deleteReason = ref('');
const reasonTouched = ref(false);

const events = ref([
  {
    id: 1,
    nama: 'Smart IT Festival ke-21',
    subLokasi: 'Sains Data & Rekayasa Perangkat Lunak',
    penyelenggara: 'HMP D3 TI UNS',
    penyelenggaraLengkap: 'HMP D3 Teknik Informatika SV UNS',
    tanggalMulai: '01 Mei 2026',
    tanggalSelesai: '28 Mei 2026',
    tanggalPelaksanaan: '19 September 2026',
    status: 'Dibuka',
    pendaftarAktif: 87
  },
  {
    id: 2,
    nama: 'Vocational Career Days 2026',
    subLokasi: 'Pusat Karir & Alumni Vokasi',
    penyelenggara: 'BEM SV UNS',
    penyelenggaraLengkap: 'BEM Sekolah Vokasi UNS',
    tanggalMulai: '10 Apr 2026',
    tanggalSelesai: '05 Mei 2026',
    tanggalPelaksanaan: '14 Mei 2026',
    status: 'Dibuka',
    pendaftarAktif: 142
  },
  {
    id: 3,
    nama: 'Workshop UI/UX Design Thinking',
    subLokasi: 'Laboratorium Multimedia SV',
    penyelenggara: 'HIMADEPSI',
    penyelenggaraLengkap: 'HIMADEPSI Sekolah Vokasi UNS',
    tanggalMulai: '20 Mei 2026',
    tanggalSelesai: '12 Jun 2026',
    tanggalPelaksanaan: '20 Juni 2026',
    status: 'Selesai',
    pendaftarAktif: 0
  },
  {
    id: 4,
    nama: 'Dies Natalis Vokasi UNS Ke-6',
    subLokasi: 'Gedung Ki Hadjar Dewantara SV',
    penyelenggara: 'Panitia Dies Natalis SV',
    penyelenggaraLengkap: 'Panitia Dies Natalis Sekolah Vokasi UNS',
    tanggalMulai: '01 Feb 2026',
    tanggalSelesai: '25 Feb 2026',
    tanggalPelaksanaan: '02 Maret 2026',
    status: 'Selesai',
    pendaftarAktif: 0
  },
  {
    id: 5,
    nama: 'Seminar Nasional Bisnis Digital & Fintech',
    subLokasi: 'Auditorium SV UNS',
    penyelenggara: 'HMP D3 Akuntansi',
    penyelenggaraLengkap: 'HMP D3 Akuntansi SV UNS',
    tanggalMulai: '05 Mei 2026',
    tanggalSelesai: '30 Mei 2026',
    tanggalPelaksanaan: '06 Juni 2026',
    status: 'Dibuka',
    pendaftarAktif: 64
  },
  { id: 6, nama: 'Pelatihan K3 Industri Manufaktur', subLokasi: 'Lab K3 SV UNS', penyelenggara: 'HMP D4 K3', penyelenggaraLengkap: 'HMP D4 K3 SV UNS', tanggalMulai: '03 Mei 2026', tanggalSelesai: '25 Mei 2026', tanggalPelaksanaan: '01 Juni 2026', status: 'Dibuka', pendaftarAktif: 45 },
  { id: 7, nama: 'Bootcamp Fullstack Web Laravel & Vue', subLokasi: 'Kampus Mesen UNS', penyelenggara: 'E-Mailkomp UNS', penyelenggaraLengkap: 'E-Mailkomp D3 Teknik Informatika UNS', tanggalMulai: '10 Mei 2026', tanggalSelesai: '29 Mei 2026', tanggalPelaksanaan: '05 Juni 2026', status: 'Dibuka', pendaftarAktif: 73 },
  { id: 8, nama: 'Expo Kewirausahaan Mahasiswa Vokasi', subLokasi: 'Halaman Gedung SV UNS', penyelenggara: 'KOPMA SV', penyelenggaraLengkap: 'Koperasi Mahasiswa SV UNS', tanggalMulai: '12 Mei 2026', tanggalSelesai: '02 Jun 2026', tanggalPelaksanaan: '10 Juni 2026', status: 'Dibuka', pendaftarAktif: 51 },
  { id: 9, nama: 'Lomba Poster & Motion Graphic Nasional', subLokasi: 'Studio DKV SV UNS', penyelenggara: 'HMP D3 DKV', penyelenggaraLengkap: 'HMP D3 DKV SV UNS', tanggalMulai: '15 Mei 2026', tanggalSelesai: '08 Jun 2026', tanggalPelaksanaan: '15 Juni 2026', status: 'Dibuka', pendaftarAktif: 39 },
  { id: 10, nama: 'Simposium Agribisnis Berkelanjutan', subLokasi: 'Aula Utama SV UNS', penyelenggara: 'HMP D3 Agribisnis', penyelenggaraLengkap: 'HMP D3 Agribisnis SV UNS', tanggalMulai: '18 Mei 2026', tanggalSelesai: '10 Jun 2026', tanggalPelaksanaan: '18 Juni 2026', status: 'Dibuka', pendaftarAktif: 28 },
  { id: 11, nama: 'Seminar Perpajakan Era Coretax', subLokasi: 'Auditorium SV UNS', penyelenggara: 'HMP D3 Perpajakan', penyelenggaraLengkap: 'HMP D3 Perpajakan SV UNS', tanggalMulai: '01 Mar 2026', tanggalSelesai: '20 Mar 2026', tanggalPelaksanaan: '25 Maret 2026', status: 'Selesai', pendaftarAktif: 0 },
  { id: 12, nama: 'Farmasi Herbal & Kosmetika Modern', subLokasi: 'Lab Farmasetika SV', penyelenggara: 'HMP D3 Farmasi', penyelenggaraLengkap: 'HMP D3 Farmasi SV UNS', tanggalMulai: '05 Mar 2026', tanggalSelesai: '22 Mar 2026', tanggalPelaksanaan: '28 Maret 2026', status: 'Selesai', pendaftarAktif: 0 },
  { id: 13, nama: 'Workshop Public Speaking & MC Formal', subLokasi: 'Ruang Sidang SV UNS', penyelenggara: 'HMP D3 Komunikasi', penyelenggaraLengkap: 'HMP D3 Komunikasi Terapan SV UNS', tanggalMulai: '10 Mar 2026', tanggalSelesai: '28 Mar 2026', tanggalPelaksanaan: '02 April 2026', status: 'Selesai', pendaftarAktif: 0 },
  { id: 14, nama: 'English Debate Championship Vokasi', subLokasi: 'Gedung Vokasi UNS', penyelenggara: 'HMP D3 Bahasa Inggris', penyelenggaraLengkap: 'HMP D3 Bahasa Inggris SV UNS', tanggalMulai: '12 Mar 2026', tanggalSelesai: '30 Mar 2026', tanggalPelaksanaan: '04 April 2026', status: 'Selesai', pendaftarAktif: 0 },
  { id: 15, nama: 'Kuliah Umum Infrastruktur Hijau', subLokasi: 'Lab Teknik Sipil SV', penyelenggara: 'HMP D3 Teknik Sipil', penyelenggaraLengkap: 'HMP D3 Teknik Sipil SV UNS', tanggalMulai: '15 Mar 2026', tanggalSelesai: '05 Apr 2026', tanggalPelaksanaan: '10 April 2026', status: 'Selesai', pendaftarAktif: 0 },
  { id: 16, nama: 'Kompetisi CAD & Manufaktur Presisi', subLokasi: 'Bengkel Mesin SV', penyelenggara: 'HMP D3 Teknik Mesin', penyelenggaraLengkap: 'HMP D3 Teknik Mesin SV UNS', tanggalMulai: '01 Apr 2026', tanggalSelesai: '20 Apr 2026', tanggalPelaksanaan: '25 April 2026', status: 'Ditutup', pendaftarAktif: 60 },
  { id: 17, nama: 'Pelatihan Pengolahan Limbah Kimia', subLokasi: 'Lab Teknik Kimia SV', penyelenggara: 'HMP D3 Teknik Kimia', penyelenggaraLengkap: 'HMP D3 Teknik Kimia SV UNS', tanggalMulai: '04 Apr 2026', tanggalSelesai: '22 Apr 2026', tanggalPelaksanaan: '27 April 2026', status: 'Ditutup', pendaftarAktif: 42 },
  { id: 18, nama: 'Seminar Demografi & Kependudukan Digital', subLokasi: 'Aula SV UNS', penyelenggara: 'HMP D4 Demografi', penyelenggaraLengkap: 'HMP D4 Demografi Pencatatan Sipil SV UNS', tanggalMulai: '06 Apr 2026', tanggalSelesai: '24 Apr 2026', tanggalPelaksanaan: '29 April 2026', status: 'Ditutup', pendaftarAktif: 55 },
  { id: 19, nama: 'Manajemen Risiko Bisnis UMKM', subLokasi: 'Ruang Seminar SV', penyelenggara: 'HMP D3 Manajemen Bisnis', penyelenggaraLengkap: 'HMP D3 Manajemen Bisnis SV UNS', tanggalMulai: '08 Apr 2026', tanggalSelesai: '26 Apr 2026', tanggalPelaksanaan: '30 April 2026', status: 'Ditutup', pendaftarAktif: 49 },
  { id: 20, nama: 'Bakti Sosial & Donor Darah Vokasi', subLokasi: 'Lobby Gedung SV UNS', penyelenggara: 'BEM SV UNS', penyelenggaraLengkap: 'BEM Sekolah Vokasi UNS', tanggalMulai: '10 Apr 2026', tanggalSelesai: '28 Apr 2026', tanggalPelaksanaan: '02 Mei 2026', status: 'Ditutup', pendaftarAktif: 110 },
  { id: 21, nama: 'Sertifikasi Kompetensi BNSP Junior Web', subLokasi: 'Lab Komputer Mesen', penyelenggara: 'LSP UNS', penyelenggaraLengkap: 'LSP Universitas Sebelas Maret', tanggalMulai: '01 Jun 2026', tanggalSelesai: '20 Jun 2026', tanggalPelaksanaan: '25 Juni 2026', status: 'Draft', pendaftarAktif: 0 },
  { id: 22, nama: 'Festival Seni & Musik Vokasi', subLokasi: 'Lapangan SV UNS', penyelenggara: 'UKM Seni SV', penyelenggaraLengkap: 'UKM Seni Sekolah Vokasi UNS', tanggalMulai: '05 Jun 2026', tanggalSelesai: '25 Jun 2026', tanggalPelaksanaan: '30 Juni 2026', status: 'Draft', pendaftarAktif: 0 },
  { id: 23, nama: 'Talkshow Persiapan Magang MBKM', subLokasi: 'Auditorium SV UNS', penyelenggara: 'CDC SV UNS', penyelenggaraLengkap: 'Career Development Center SV UNS', tanggalMulai: '10 Jun 2026', tanggalSelesai: '28 Jun 2026', tanggalPelaksanaan: '04 Juli 2026', status: 'Draft', pendaftarAktif: 0 },
  { id: 24, nama: 'Konferensi Nasional Riset Terapan Vokasi', subLokasi: 'Gedung Ki Hadjar Dewantara', penyelenggara: 'Senat SV UNS', penyelenggaraLengkap: 'Senat Mahasiswa Sekolah Vokasi UNS', tanggalMulai: '15 Jun 2026', tanggalSelesai: '05 Jul 2026', tanggalPelaksanaan: '12 Juli 2026', status: 'Draft', pendaftarAktif: 0 }
]);

const totalDibukaCount = computed(() =>
  events.value.filter((item) => item.status === 'Dibuka').length
);

const totalSelesaiCount = computed(() =>
  events.value.filter((item) => item.status === 'Selesai').length
);

const filteredEvents = computed(() => {
  const keyword = searchQuery.value.trim().toLowerCase();
  return events.value.filter((item) => {
    const matchTab =
      activeTab.value === 'semua' || item.status === 'Selesai';
    const matchStatus =
      !statusFilter.value || item.status === statusFilter.value;
    const matchSearch =
      !keyword ||
      item.nama.toLowerCase().includes(keyword) ||
      item.subLokasi.toLowerCase().includes(keyword) ||
      item.penyelenggara.toLowerCase().includes(keyword);

    return matchTab && matchStatus && matchSearch;
  });
});

watch([searchQuery, activeTab, statusFilter], () => {
  currentPage.value = 1;
});

const totalPages = computed(() =>
  Math.max(1, Math.ceil(filteredEvents.value.length / itemsPerPage))
);

const paginatedEvents = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage;
  return filteredEvents.value.slice(start, start + itemsPerPage);
});

const startIndex = computed(() => {
  if (filteredEvents.value.length === 0) return 0;
  return (currentPage.value - 1) * itemsPerPage + 1;
});

const endIndex = computed(() =>
  Math.min(currentPage.value * itemsPerPage, filteredEvents.value.length)
);

const resetFilters = () => {
  searchQuery.value = '';
  activeTab.value = 'semua';
  statusFilter.value = '';
  currentPage.value = 1;
};

const handleEventPublished = (newEvent) => {
  events.value.unshift(newEvent);
  isCreatingEvent.value = false;
  currentPage.value = 1;
};

// Modal Hapus Event (Layar 3)
const openDeleteModal = (eventItem) => {
  selectedEvent.value = eventItem;
  deleteReason.value = '';
  reasonTouched.value = false;
};

const closeDeleteModal = () => {
  selectedEvent.value = null;
  deleteReason.value = '';
  reasonTouched.value = false;
};

const isReasonValid = computed(() => deleteReason.value.trim().length >= 10);

const confirmDeleteEvent = () => {
  reasonTouched.value = true;
  if (!selectedEvent.value || !isReasonValid.value) return;

  events.value = events.value.filter((item) => item.id !== selectedEvent.value.id);
  closeDeleteModal();
  if (currentPage.value > totalPages.value) {
    currentPage.value = totalPages.value;
  }
};

const getStatusBadgeClass = (status) => {
  if (status === 'Dibuka') return 'status-dibuka';
  if (status === 'Selesai') return 'status-selesai';
  if (status === 'Ditutup') return 'status-ditutup';
  return 'status-draft';
};

const handleKeydown = (e) => {
  if (e.key === 'Escape' && selectedEvent.value) {
    closeDeleteModal();
  }
};

onMounted(() => window.addEventListener('keydown', handleKeydown));
onUnmounted(() => window.removeEventListener('keydown', handleKeydown));
</script>

<template>
  <!-- Layar 2: Form Buat Event -->
  <FormBuatEvent
    v-if="isCreatingEvent"
    @cancel="isCreatingEvent = false"
    @publish="handleEventPublished"
  />

  <!-- Layar 1: Daftar Kelola Event Kampus -->
  <section v-else class="content-wrapper p-4 p-lg-5 flex-grow-1">
    <div class="container-fluid px-0" style="max-width: 1120px;">
      <!-- Header Halaman & Tombol Buat Event -->
      <div class="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3 mb-4">
        <div>
          <nav aria-label="breadcrumb" class="mb-1">
            <span class="breadcrumb-label text-uppercase fw-bold">
              SUPERADMIN SV &rsaquo; KELOLA EVENT
            </span>
          </nav>

          <h1 class="page-title fw-bold mb-2">Kelola Event Kampus</h1>
          <p class="text-muted mb-0 subtitle-text">
            Manajemen status publikasi, kuota pendaftaran, dan data sesi event Sekolah Vokasi UNS.
          </p>
        </div>

        <button
          type="button"
          class="btn btn-create-event d-inline-flex align-items-center gap-2 px-3 py-2 fw-semibold flex-shrink-0"
          @click="isCreatingEvent = true"
        >
          <span>&oplus; Buat Event Baru</span>
        </button>
      </div>

      <!-- Kartu Statistik Pendaftaran Dibuka -->
      <div class="card border shadow-sm rounded-4 p-3 px-4 mb-4 bg-white">
        <div class="d-flex align-items-center gap-3">
          <div class="stat-play-badge d-flex align-items-center justify-content-center flex-shrink-0">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="8 5 19 12 8 19 8 5" />
            </svg>
          </div>
          <div>
            <div class="stat-label text-uppercase fw-bold">Pendaftaran Dibuka</div>
            <div class="stat-number fw-bold lh-1 mt-1">{{ totalDibukaCount }}</div>
          </div>
        </div>
      </div>

      <!-- Card Tabel Utama -->
      <div class="card border shadow-sm rounded-4 overflow-hidden bg-white">
        <!-- Pencarian & Filter -->
        <div class="p-3 p-md-4 bg-white">
          <div class="search-box d-flex align-items-center px-3 py-2 rounded-3 mb-3">
            <svg
              class="text-muted me-2 flex-shrink-0"
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              v-model="searchQuery"
              type="text"
              class="form-control border-0 bg-transparent shadow-none p-0 small"
              placeholder="Cari nama event, kata kunci, atau himpunan penyelenggara..."
            />
          </div>

          <div class="row g-2 align-items-center">
            <!-- Tabs Semua / Selesai -->
            <div class="col-lg-9">
              <div class="tab-group-box d-flex p-1 rounded-3">
                <button
                  type="button"
                  class="btn tab-btn flex-fill py-2 fw-semibold"
                  :class="{ active: activeTab === 'semua' }"
                  @click="activeTab = 'semua'"
                >
                  Semua ({{ events.length }})
                </button>
                <button
                  type="button"
                  class="btn tab-btn flex-fill py-2 fw-semibold"
                  :class="{ active: activeTab === 'selesai' }"
                  @click="activeTab = 'selesai'"
                >
                  Selesai ({{ totalSelesaiCount }})
                </button>
              </div>
            </div>

            <!-- Dropdown Filter & Reset -->
            <div class="col-lg-3 d-flex align-items-center gap-2">
              <select
                v-model="statusFilter"
                class="form-select filter-select py-2 small"
                aria-label="Filter status event"
              >
                <option value="">Filter</option>
                <option value="Dibuka">Dibuka</option>
                <option value="Ditutup">Ditutup</option>
                <option value="Draft">Draft</option>
                <option value="Selesai">Selesai</option>
              </select>

              <button
                type="button"
                class="btn btn-reset-filter d-flex align-items-center justify-content-center flex-shrink-0"
                title="Reset Filter"
                @click="resetFilters"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
                  <line x1="4" y1="20" x2="20" y2="4" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <!-- Tabel Event -->
        <div class="table-responsive">
          <table class="table align-middle mb-0">
            <thead>
              <tr class="table-header-row">
                <th class="ps-4 py-3 text-uppercase">Nama Event</th>
                <th class="py-3 text-uppercase text-center">Penyelenggara</th>
                <th class="py-3 text-uppercase">Jadwal Pendaftaran</th>
                <th class="py-3 text-uppercase">Status</th>
                <th class="pe-4 py-3 text-uppercase text-end">Aksi</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="item in paginatedEvents" :key="item.id" class="event-row">
                <td class="ps-4 py-3">
                  <div class="d-flex align-items-center gap-3">
                    <div class="event-thumb d-flex align-items-center justify-content-center flex-shrink-0 fw-bold text-white">
                      SV
                    </div>
                    <div>
                      <div class="fw-bold text-dark event-title">{{ item.nama }}</div>
                      <div class="text-muted event-sub">{{ item.subLokasi }}</div>
                    </div>
                  </div>
                </td>

                <td class="py-3 text-center">
                  <span class="fw-semibold text-dark small">{{ item.penyelenggara }}</span>
                </td>

                <td class="py-3">
                  <div class="fw-semibold text-dark small">{{ item.tanggalMulai }}</div>
                  <div class="text-muted extra-small">s/d {{ item.tanggalSelesai }}</div>
                </td>

                <td class="py-3">
                  <span class="status-pill" :class="getStatusBadgeClass(item.status)">
                    &bull; {{ item.status }}
                  </span>
                </td>

                <td class="pe-4 py-3 text-end">
                  <button
                    type="button"
                    class="btn btn-link text-decoration-none delete-icon-btn d-inline-flex align-items-center justify-content-center p-2"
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
                </td>
              </tr>

              <tr v-if="paginatedEvents.length === 0">
                <td colspan="5" class="text-center py-5 text-muted small">
                  Tidak ada event kampus yang sesuai dengan filter atau pencarian.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Footer & Pagination -->
        <div class="card-footer bg-white border-top px-4 py-3 d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
          <div class="text-muted small">
            Menampilkan
            <span class="fw-bold text-dark">{{ startIndex }} sampai {{ endIndex }}</span>
            dari
            <span class="fw-bold text-dark">{{ filteredEvents.length }}</span>
            total event kampus
          </div>

          <nav aria-label="Navigasi halaman event">
            <ul class="pagination pagination-sm align-items-center mb-0 gap-1">
              <li class="page-item" :class="{ disabled: currentPage === 1 }">
                <button
                  type="button"
                  class="page-link border-0 bg-transparent text-muted"
                  @click="currentPage > 1 && currentPage--"
                >
                  &lsaquo;
                </button>
              </li>

              <li v-for="page in totalPages" :key="page" class="page-item">
                <button
                  type="button"
                  class="page-link rounded-2 border-0 page-num"
                  :class="{ active: currentPage === page }"
                  @click="currentPage = page"
                >
                  {{ page }}
                </button>
              </li>

              <li class="page-item" :class="{ disabled: currentPage === totalPages }">
                <button
                  type="button"
                  class="page-link border-0 bg-transparent text-dark fw-medium"
                  @click="currentPage < totalPages && currentPage++"
                >
                  &rsaquo;
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </div>

    <!-- Layar 3: Modal Konfirmasi Hapus Event -->
    <div
      v-if="selectedEvent"
      class="modal-backdrop-custom d-flex align-items-center justify-content-center p-3"
      @click.self="closeDeleteModal"
    >
      <div class="modal-card bg-white p-4 shadow-lg" role="dialog" aria-modal="true">
        <!-- Header Modal -->
        <div class="d-flex justify-content-between align-items-center mb-3">
          <div class="d-flex align-items-center gap-3">
            <div class="danger-square-badge d-flex align-items-center justify-content-center flex-shrink-0">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                <path d="M10 11v6" />
                <path d="M14 11v6" />
                <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
              </svg>
            </div>
            <h2 class="modal-heading fw-bold mb-0">Hapus Event?</h2>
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

        <!-- Entitas Terpilih -->
        <div class="selected-entity-box p-3 rounded-3 mb-3">
          <div class="d-flex justify-content-between align-items-center gap-2 mb-1">
            <span class="entity-label text-uppercase fw-bold">Entitas Terpilih</span>
            <span class="entity-org fw-bold text-end">{{ selectedEvent.penyelenggaraLengkap }}</span>
          </div>
          <div class="fw-bold text-dark mb-1" style="font-size: 1rem;">
            {{ selectedEvent.nama }}
          </div>
          <div class="d-flex align-items-center gap-2 text-muted small">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            <span>{{ selectedEvent.tanggalPelaksanaan }}</span>
          </div>
        </div>

        <!-- Peringatan Dampak Penghapusan -->
        <div class="impact-warning-box d-flex align-items-start gap-2 p-3 rounded-3 mb-3">
          <svg class="impact-icon flex-shrink-0 mt-1" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
            <line x1="12" y1="9" x2="12" y2="13" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
          <div>
            <div class="impact-title fw-bold mb-1">Perhatian Dampak Penghapusan</div>
            <p class="impact-desc mb-0">
              Event ini punya {{ selectedEvent.pendaftarAktif }} pendaftar aktif. Event akan hilang dari katalog dan semua daftar.
            </p>
          </div>
        </div>

        <!-- Alasan Penghapusan -->
        <div class="mb-4">
          <div class="d-flex justify-content-between align-items-center mb-1">
            <label class="form-label field-label fw-semibold mb-0">
              Alasan Penghapusan <span class="text-danger">*</span>
            </label>
            <span class="text-muted extra-small">Min. 10 karakter</span>
          </div>

          <textarea
            v-model="deleteReason"
            rows="3"
            class="form-control reason-textarea"
            :class="{ 'is-invalid-reason': reasonTouched && !isReasonValid }"
            placeholder="Contoh: Event dibatalkan oleh penyelenggara"
            @input="reasonTouched = true"
          ></textarea>

          <div class="d-flex justify-content-between align-items-center mt-1">
            <div class="text-muted extra-small d-flex align-items-center gap-1">
              <span>&odot; Alasan wajib diisi untuk rekam audit pembatalan kegiatan.</span>
            </div>
            <span
              class="extra-small fw-medium"
              :class="isReasonValid ? 'text-success' : 'text-muted'"
            >
              {{ deleteReason.trim().length }}/10
            </span>
          </div>
        </div>

        <!-- Tombol Aksi Modal -->
        <div class="d-flex justify-content-end align-items-center gap-2">
          <button
            type="button"
            class="btn btn-cancel-clean px-3 py-2 fw-medium"
            @click="closeDeleteModal"
          >
            Batal
          </button>

          <button
            type="button"
            class="btn btn-confirm-delete d-inline-flex align-items-center gap-2 px-4 py-2 fw-semibold"
            :disabled="!isReasonValid"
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
.content-wrapper {
  background-color: #f8fafc;
}

.breadcrumb-label {
  font-size: 0.72rem;
  letter-spacing: 0.05em;
  color: rgb(0, 0, 95);
}

.page-title {
  font-size: 1.85rem;
  color: #0f172a;
}

.subtitle-text {
  max-width: 560px;
  font-size: 0.9rem;
  line-height: 1.5;
}

.btn-create-event {
  background-color: rgb(254, 166, 25);
  color: #0f172a;
  border: none;
  border-radius: 10px;
  font-size: 0.88rem;
}

.btn-create-event:hover {
  background-color: #e59412;
  color: #0f172a;
}

.stat-play-badge {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: #dcfce7;
  color: #15803d;
}

.stat-label {
  font-size: 0.7rem;
  letter-spacing: 0.05em;
  color: #64748b;
}

.stat-number {
  font-size: 1.6rem;
  color: #15803d;
}

.search-box {
  background-color: #f8fafc;
  border: 1px solid #e2e8f0;
}

.search-box:focus-within {
  border-color: rgb(0, 0, 95);
  background-color: #ffffff;
}

.tab-group-box {
  background-color: #f1f5f9;
}

.tab-btn {
  border-radius: 8px;
  font-size: 0.84rem;
  color: #475569;
  border: none;
}

.tab-btn.active {
  background-color: rgb(0, 0, 95) !important;
  color: #ffffff !important;
}

.filter-select {
  border-radius: 10px;
  border: 1px solid #e2e8f0;
  color: #334155;
}

.btn-reset-filter {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background-color: #eef2ff;
  color: rgb(0, 0, 95);
  border: none;
}

.btn-reset-filter:hover {
  background-color: #e0e7ff;
}

.table-header-row th {
  background-color: #f8fafc;
  color: #64748b;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  border-top: 1px solid #e2e8f0;
  border-bottom: 1px solid #e2e8f0;
}

.event-row td {
  border-bottom: 1px solid #f1f5f9;
}

.event-row:hover {
  background-color: #fafcff;
}

.event-thumb {
  width: 48px;
  height: 44px;
  border-radius: 8px;
  background: linear-gradient(135deg, rgb(0, 0, 95), #2563eb);
  font-size: 0.8rem;
  letter-spacing: 0.5px;
}

.event-title {
  font-size: 0.94rem;
}

.event-sub {
  font-size: 0.78rem;
}

.extra-small {
  font-size: 0.75rem;
}

.status-pill {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.76rem;
  font-weight: 600;
}

.status-dibuka {
  background-color: #dcfce7;
  color: #15803d;
}

.status-selesai {
  background-color: #dbeafe;
  color: #1d4ed8;
}

.status-ditutup {
  background-color: #fef3c7;
  color: #b45309;
}

.status-draft {
  background-color: #f1f5f9;
  color: #475569;
}

.delete-icon-btn {
  color: #dc2626;
  border-radius: 8px;
}

.delete-icon-btn:hover {
  color: #991b1b;
  background-color: #fef2f2;
}

.page-num {
  min-width: 32px;
  height: 32px;
  color: #334155;
  font-weight: 500;
}

.page-num.active {
  background-color: rgb(0, 0, 95) !important;
  color: #ffffff !important;
  font-weight: 600;
}

/* Modal Layar 3 */
.modal-backdrop-custom {
  position: fixed;
  inset: 0;
  background-color: rgba(15, 23, 42, 0.55);
  z-index: 1050;
}

.modal-card {
  width: 100%;
  max-width: 500px;
  border-radius: 16px;
}

.danger-square-badge {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background-color: #fee2e2;
  color: #dc2626;
}

.modal-heading {
  font-size: 1.2rem;
  color: #0f172a;
}

.btn-close-custom {
  color: #64748b;
  border-radius: 8px;
}

.selected-entity-box {
  background-color: #f4f6fa;
}

.entity-label {
  font-size: 0.68rem;
  letter-spacing: 0.04em;
  color: #64748b;
}

.entity-org {
  font-size: 0.72rem;
  color: rgb(0, 0, 95);
}

.impact-warning-box {
  background-color: #fffbeb;
  border: 1px solid #fde68a;
}

.impact-icon {
  color: #b45309;
}

.impact-title {
  font-size: 0.82rem;
  color: #92400e;
}

.impact-desc {
  font-size: 0.8rem;
  line-height: 1.45;
  color: #92400e;
}

.field-label {
  font-size: 0.82rem;
  color: #1e293b;
}

.reason-textarea {
  border-radius: 10px;
  border: 1px solid #cbd5e1;
  font-size: 0.86rem;
}

.reason-textarea:focus {
  border-color: rgb(0, 0, 95);
  box-shadow: 0 0 0 3px rgba(0, 0, 95, 0.08);
}

.reason-textarea.is-invalid-reason {
  border-color: #dc2626;
}

.btn-cancel-clean {
  color: #334155;
  background-color: transparent;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 0.88rem;
}

.btn-cancel-clean:hover {
  background-color: #f1f5f9;
}

.btn-confirm-delete {
  background-color: #dc2626;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  font-size: 0.88rem;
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