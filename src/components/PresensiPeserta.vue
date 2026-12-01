<script setup>
import { ref, computed, watch } from 'vue';

const props = defineProps({
  eventTitle: {
    type: String,
    default: 'Smart IT Festival ke-21'
  }
});

const emit = defineEmits(['back']);

const searchQuery = ref('');
const selectedSesi = ref('');
const selectedProdi = ref('');
const selectedStatus = ref('');
const currentPage = ref(1);
const itemsPerPage = 6;

const pesertaList = ref([
  {
    id: 1,
    tiketId: '#23',
    nama: 'Budi Santoso',
    email: 'budi@gmail.com',
    nim: 'V3922018',
    prodi: 'D3 Teknik Informatika',
    tipeProdi: 'prodi',
    sesi: 'Sesi 1: Seminar AI',
    hadir: true,
    waktuHadir: '08:42'
  },
  {
    id: 2,
    tiketId: '#24',
    nama: 'Siti Rahmawati',
    email: 'sitirh@student.uns.ac.id',
    nim: 'V3422045',
    prodi: 'D4 STARTIKA',
    tipeProdi: 'prodi',
    sesi: 'Sesi 1: Seminar AI',
    hadir: false,
    waktuHadir: ''
  },
  {
    id: 3,
    tiketId: '#25',
    nama: 'Gilang Ramadhan',
    email: 'gilang.r@gmail.com',
    nim: '0812347874',
    prodi: 'Umum',
    tipeProdi: 'umum',
    sesi: 'Sesi 2: Workshop Cloud',
    hadir: true,
    waktuHadir: '08:35'
  },
  {
    id: 4,
    tiketId: '#21',
    nama: 'Arya Pratama',
    email: 'aryaprtm@student.uns.ac.id',
    nim: 'V3922004',
    prodi: 'D3 Teknik Informatika',
    tipeProdi: 'prodi',
    sesi: 'Sesi 1: Seminar AI',
    hadir: true,
    waktuHadir: '08:20'
  },
  {
    id: 5,
    tiketId: '#22',
    nama: 'Nabila Putri Wardhani',
    email: 'nabila@gmail.com',
    nim: 'V3822019',
    prodi: 'D3 Manajemen Bisnis',
    tipeProdi: 'prodi',
    sesi: 'Sesi 2: Workshop Cloud',
    hadir: false,
    waktuHadir: ''
  },
  {
    id: 6,
    tiketId: '#27',
    nama: 'Zahra Amelia',
    email: 'zahra@gmail.com',
    nim: 'V3422078',
    prodi: 'D4 STARTIKA',
    tipeProdi: 'prodi',
    sesi: 'Sesi 2: Workshop Cloud',
    hadir: false,
    waktuHadir: ''
  },
  {
    id: 7,
    tiketId: '#28',
    nama: 'Farel Putra Pratama',
    email: 'farel.pp@student.uns.ac.id',
    nim: 'V3425012',
    prodi: 'D3 Teknik Informatika',
    tipeProdi: 'prodi',
    sesi: 'Sesi 1: Seminar AI',
    hadir: true,
    waktuHadir: '08:15'
  },
  {
    id: 8,
    tiketId: '#29',
    nama: 'Dimas Ardianto',
    email: 'dimas.ard@student.uns.ac.id',
    nim: 'V3425019',
    prodi: 'D3 Teknik Informatika',
    tipeProdi: 'prodi',
    sesi: 'Sesi 2: Workshop Cloud',
    hadir: true,
    waktuHadir: '08:48'
  },
  {
    id: 9,
    tiketId: '#30',
    nama: 'Aulia Khairunnisa',
    email: 'aulia.k@gmail.com',
    nim: '085712349876',
    prodi: 'Umum',
    tipeProdi: 'umum',
    sesi: 'Sesi 1: Seminar AI',
    hadir: false,
    waktuHadir: ''
  },
  {
    id: 10,
    tiketId: '#31',
    nama: 'Haidar Rafi',
    email: 'haidar@student.uns.ac.id',
    nim: 'V3425027',
    prodi: 'D3 Teknik Informatika',
    tipeProdi: 'prodi',
    sesi: 'Sesi 1: Seminar AI',
    hadir: true,
    waktuHadir: '08:50'
  }
]);

// Menghitung hadir realtime dengan baseline sesuai tampilan Layar 4
const sesi1HadirCount = computed(() => {
  const delta = pesertaList.value.filter(
    (p) => p.sesi === 'Sesi 1: Seminar AI' && p.hadir
  ).length - 4;
  return Math.max(0, 38 + delta);
});

const sesi2HadirCount = computed(() => {
  const delta = pesertaList.value.filter(
    (p) => p.sesi === 'Sesi 2: Workshop Cloud' && p.hadir
  ).length - 2;
  return Math.max(0, 18 + delta);
});

const prodiOptions = computed(() => {
  return [...new Set(pesertaList.value.map((p) => p.prodi))];
});

const filteredPeserta = computed(() => {
  const keyword = searchQuery.value.trim().toLowerCase();
  return pesertaList.value.filter((item) => {
    const matchSearch =
      !keyword ||
      item.nama.toLowerCase().includes(keyword) ||
      item.nim.toLowerCase().includes(keyword) ||
      item.email.toLowerCase().includes(keyword) ||
      item.tiketId.toLowerCase().includes(keyword);

    const matchSesi = !selectedSesi.value || item.sesi === selectedSesi.value;
    const matchProdi = !selectedProdi.value || item.prodi === selectedProdi.value;
    const matchStatus =
      !selectedStatus.value ||
      (selectedStatus.value === 'hadir' && item.hadir) ||
      (selectedStatus.value === 'belum' && !item.hadir);

    return matchSearch && matchSesi && matchProdi && matchStatus;
  });
});

watch([searchQuery, selectedSesi, selectedProdi, selectedStatus], () => {
  currentPage.value = 1;
});

const totalPages = computed(() =>
  Math.max(1, Math.ceil(filteredPeserta.value.length / itemsPerPage))
);

const paginatedPeserta = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage;
  return filteredPeserta.value.slice(start, start + itemsPerPage);
});

const startIndex = computed(() => {
  if (filteredPeserta.value.length === 0) return 0;
  return (currentPage.value - 1) * itemsPerPage + 1;
});

const endIndex = computed(() =>
  Math.min(currentPage.value * itemsPerPage, filteredPeserta.value.length)
);

const toggleHadir = (peserta) => {
  peserta.hadir = !peserta.hadir;
  if (peserta.hadir) {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    peserta.waktuHadir = `${hh}:${mm}`;
  } else {
    peserta.waktuHadir = '';
  }
};

const handlePrint = () => {
  window.print();
};
</script>

<template>
  <section class="presensi-wrapper py-4 px-3 px-lg-5 flex-grow-1">
    <div class="container-fluid px-0" style="max-width: 1180px;">
      <!-- Breadcrumb -->
      <nav aria-label="breadcrumb" class="mb-3">
        <span class="small text-muted">
          Dashboard &rsaquo; <span class="text-dark fw-semibold">Presensi</span>
        </span>
      </nav>

      <!-- Header 2 Kolom -->
      <div class="row g-4 align-items-start justify-content-between mb-4">
        <!-- Kiri: Judul & Info Event -->
        <div class="col-lg-7">
          <button
            type="button"
            class="btn btn-back-pill d-inline-flex align-items-center gap-2 px-3 py-1 mb-3 fw-semibold"
            @click="emit('back')"
          >
            <span>&larr; Kembali ke Daftar Event</span>
          </button>

          <div class="d-flex flex-wrap align-items-center gap-2 mb-2">
            <span class="badge-checklist text-uppercase fw-bold">
              Checklist Presensi Manual
            </span>
            <span class="text-muted extra-small">Metode Pencatatan Meja Urut</span>
          </div>

          <h1 class="event-heading fw-bold mb-2">{{ eventTitle }}</h1>
          <p class="text-muted subtitle-text mb-0">
            Pusat pencatatan kehadiran fisik peserta berbasis nomor urut tiket dan identitas mahasiswa/umum.
          </p>
        </div>

        <!-- Kanan: Statistik Sesi & Tombol Cetak -->
        <div class="col-lg-4 col-xl-3">
          <div class="d-flex flex-column gap-2">
            <!-- Sesi 1 -->
            <div class="session-stat-card rounded-3 p-3 text-end">
              <div class="session-stat-title fw-bold">
                SESI 1 : <span class="fw-semibold">Seminar AI</span>
              </div>
              <div class="session-stat-sub">Tingkat Kehadiran Realtime</div>
              <div class="session-stat-count mt-1">
                <span class="fw-bold count-big">{{ sesi1HadirCount }}</span>
                <span class="count-total"> / 100 Peserta</span>
              </div>
            </div>

            <!-- Sesi 2 -->
            <div class="session-stat-card rounded-3 p-3 text-end">
              <div class="session-stat-title fw-bold">
                SESI 2 : <span class="fw-semibold">Workshop Cloud</span>
              </div>
              <div class="session-stat-sub">Tingkat Kehadiran Realtime</div>
              <div class="session-stat-count mt-1">
                <span class="fw-bold count-big">{{ sesi2HadirCount }}</span>
                <span class="count-total"> / 100 Peserta</span>
              </div>
            </div>

            <!-- Tombol Cetak -->
            <button
              type="button"
              class="btn btn-print-navy w-100 py-2 px-3 d-inline-flex align-items-center justify-content-center gap-2 fw-semibold rounded-3 mt-1"
              @click="handlePrint"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="6 9 6 2 18 2 18 9" />
                <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                <rect x="6" y="14" width="12" height="8" />
              </svg>
              <span>Cetak Lembar Presensi</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Bar Pencarian & Filter -->
      <div class="card border shadow-sm rounded-4 p-3 mb-4 bg-white">
        <div class="row g-2 align-items-center">
          <div class="col-lg-5">
            <div class="search-box d-flex align-items-center px-3 py-2 rounded-3">
              <svg
                class="text-muted me-2 flex-shrink-0"
                width="16"
                height="16"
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
                placeholder="Cari nama, NIM, email, atau ID tiket (misal #23)..."
              />
            </div>
          </div>

          <div class="col-md-4 col-lg-3">
            <select v-model="selectedSesi" class="form-select filter-select small">
              <option value="">Semua Sesi Kegiatan</option>
              <option value="Sesi 1: Seminar AI">Sesi 1: Seminar AI</option>
              <option value="Sesi 2: Workshop Cloud">Sesi 2: Workshop Cloud</option>
            </select>
          </div>

          <div class="col-md-4 col-lg-2">
            <select v-model="selectedProdi" class="form-select filter-select small">
              <option value="">Semua Prodi / Asal</option>
              <option v-for="prodi in prodiOptions" :key="prodi" :value="prodi">
                {{ prodi }}
              </option>
            </select>
          </div>

          <div class="col-md-4 col-lg-2">
            <select v-model="selectedStatus" class="form-select filter-select small">
              <option value="">Status: Semua</option>
              <option value="hadir">Hadir</option>
              <option value="belum">Belum Hadir</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Tabel Daftar Presensi -->
      <div class="card border shadow-sm rounded-4 overflow-hidden bg-white">
        <div class="table-responsive">
          <table class="table align-middle mb-0">
            <thead>
              <tr class="table-header-row">
                <th class="ps-4 py-3 text-center text-uppercase" style="width: 76px;">Hadir</th>
                <th class="py-3 text-uppercase" style="width: 95px;">ID Tiket</th>
                <th class="py-3 text-uppercase">Nama Peserta</th>
                <th class="py-3 text-uppercase">NIM / Identitas</th>
                <th class="py-3 text-uppercase">Program Studi / Asal</th>
                <th class="py-3 text-uppercase">Sesi Terdaftar</th>
                <th class="py-3 text-uppercase text-center">Status</th>
                <th class="pe-4 py-3 text-uppercase text-center">Waktu Hadir</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="item in paginatedPeserta"
                :key="item.id"
                class="peserta-row"
                :class="{ 'row-checked': item.hadir }"
              >
                <!-- Checkbox Hadir -->
                <td class="ps-4 py-3 text-center">
                  <button
                    type="button"
                    class="check-box-btn d-inline-flex align-items-center justify-content-center"
                    :class="{ checked: item.hadir }"
                    :aria-label="`Tandai kehadiran ${item.nama}`"
                    @click="toggleHadir(item)"
                  >
                    <svg
                      v-if="item.hadir"
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#ffffff"
                      stroke-width="3"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </button>
                </td>

                <!-- ID Tiket -->
                <td class="py-3">
                  <span class="fw-bold text-dark small">{{ item.tiketId }}</span>
                </td>

                <!-- Nama & Email -->
                <td class="py-3">
                  <div class="fw-bold text-dark participant-name">{{ item.nama }}</div>
                  <div class="text-muted participant-email">{{ item.email }}</div>
                </td>

                <!-- NIM / Identitas -->
                <td class="py-3">
                  <span class="text-secondary small fw-medium">{{ item.nim }}</span>
                </td>

                <!-- Program Studi / Asal -->
                <td class="py-3">
                  <span
                    class="prodi-pill"
                    :class="item.tipeProdi === 'umum' ? 'prodi-umum' : 'prodi-campus'"
                  >
                    {{ item.prodi }}
                  </span>
                </td>

                <!-- Sesi Terdaftar -->
                <td class="py-3">
                  <span class="text-dark small fw-medium">{{ item.sesi }}</span>
                </td>

                <!-- Status -->
                <td class="py-3 text-center">
                  <span
                    class="status-badge"
                    :class="item.hadir ? 'status-hadir' : 'status-belum'"
                  >
                    {{ item.hadir ? 'Hadir' : 'Belum Hadir' }}
                  </span>
                </td>

                <!-- Waktu Hadir -->
                <td class="pe-4 py-3 text-center">
                  <template v-if="item.hadir && item.waktuHadir">
                    <div class="fw-bold text-dark small lh-1">{{ item.waktuHadir }}</div>
                    <div class="text-muted extra-small mt-1">WIB</div>
                  </template>
                  <span v-else class="text-muted">-</span>
                </td>
              </tr>

              <tr v-if="paginatedPeserta.length === 0">
                <td colspan="8" class="text-center py-5 text-muted small">
                  Tidak ada data peserta yang cocok dengan filter pencarian.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Footer Tabel & Pagination -->
        <div class="card-footer bg-white border-top px-4 py-3 d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
          <div class="text-muted small">
            Menampilkan
            <span class="fw-bold text-dark">{{ startIndex }}–{{ endIndex }}</span>
            dari
            <span class="fw-bold text-dark">{{ filteredPeserta.length }}</span>
            peserta (Halaman {{ currentPage }} dari {{ totalPages }})
          </div>

          <nav aria-label="Navigasi halaman presensi">
            <ul class="pagination pagination-sm align-items-center mb-0 gap-1">
              <li class="page-item" :class="{ disabled: currentPage === 1 }">
                <button
                  type="button"
                  class="page-link border-0 bg-transparent text-muted"
                  @click="currentPage > 1 && currentPage--"
                >
                  &larr; Sebelumnya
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
                  Selanjutnya &rarr;
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.presensi-wrapper {
  background-color: #f6f8fc;
}

.btn-back-pill {
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  font-size: 0.8rem;
  color: #334155;
}

.btn-back-pill:hover {
  background-color: #f1f5f9;
  color: rgb(0, 0, 95);
}

.badge-checklist {
  background-color: #e0e7ff;
  color: rgb(0, 0, 95);
  font-size: 0.68rem;
  letter-spacing: 0.05em;
  padding: 4px 10px;
  border-radius: 6px;
}

.extra-small {
  font-size: 0.74rem;
}

.event-heading {
  font-size: 1.9rem;
  color: #0f172a;
}

.subtitle-text {
  max-width: 520px;
  font-size: 0.9rem;
  line-height: 1.5;
}

.session-stat-card {
  background-color: #e6ecf8;
  border: 1px solid #d7e1f4;
}

.session-stat-title {
  font-size: 0.86rem;
  color: rgb(0, 0, 95);
}

.session-stat-sub {
  font-size: 0.72rem;
  color: #64748b;
}

.count-big {
  font-size: 1.25rem;
  color: rgb(0, 0, 95);
}

.count-total {
  font-size: 0.84rem;
  color: #64748b;
  font-weight: 500;
}

.btn-print-navy {
  background-color: rgb(0, 0, 95);
  color: #ffffff;
  border: none;
  font-size: 0.84rem;
}

.btn-print-navy:hover {
  background-color: #000046;
  color: #ffffff;
}

.search-box {
  background-color: #f8fafc;
  border: 1px solid #e2e8f0;
}

.search-box:focus-within {
  border-color: rgb(0, 0, 95);
  background-color: #ffffff;
}

.filter-select {
  border-radius: 10px;
  border: 1px solid #e2e8f0;
  color: #334155;
  padding-top: 8px;
  padding-bottom: 8px;
}

.table-header-row th {
  background-color: #f8fafc;
  color: #64748b;
  font-size: 0.69rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  border-bottom: 1px solid #e2e8f0;
}

.peserta-row td {
  border-bottom: 1px solid #f1f5f9;
}

.peserta-row.row-checked {
  background-color: #fafcff;
}

.check-box-btn {
  width: 20px;
  height: 20px;
  border-radius: 5px;
  border: 1.5px solid #cbd5e1;
  background-color: #ffffff;
  padding: 0;
  transition: all 0.15s ease;
}

.check-box-btn.checked {
  background-color: rgb(0, 0, 95);
  border-color: rgb(0, 0, 95);
}

.participant-name {
  font-size: 0.9rem;
}

.participant-email {
  font-size: 0.76rem;
}

.prodi-pill {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 0.74rem;
  font-weight: 600;
}

.prodi-campus {
  background-color: #e0e7ff;
  color: rgb(0, 0, 95);
}

.prodi-umum {
  background-color: #ffedd5;
  color: #9a3412;
}

.status-badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 0.74rem;
  font-weight: 600;
}

.status-hadir {
  background-color: #dcfce7;
  color: #15803d;
}

.status-belum {
  background-color: #e2e8f0;
  color: #475569;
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
</style>