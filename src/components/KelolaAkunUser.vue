<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';

const searchQuery = ref('');
const currentPage = ref(1);
const totalAkunTerdaftar = ref(240);
const selectedUser = ref(null);

const users = ref([
  {
    id: 1,
    nama: 'Arya Pratama',
    email: 'arya.pratama@student.uns.ac.id',
    tiketAktif: [
      { id: 101, namaEvent: 'Smart IT Festival ke-21' },
      { id: 102, namaEvent: 'Technopreneur Academy 2026' }
    ]
  },
  {
    id: 2,
    nama: 'Nabila Putri Azzahra',
    email: 'nabila.azzahra@gmail.com',
    tiketAktif: [
      { id: 103, namaEvent: 'Seminar Nasional Vokasi Digital' }
    ]
  },
  {
    id: 3,
    nama: 'Dimas Wahyu Ramadhan',
    email: 'dimas.wahyu88@gmail.com',
    tiketAktif: []
  },
  {
    id: 4,
    nama: 'Rian Ardiansyah',
    email: 'rian.ard@gmail.com',
    tiketAktif: [
      { id: 104, namaEvent: 'Workshop UI/UX Design SV UNS' },
      { id: 105, namaEvent: 'Smart IT Festival ke-21' }
    ]
  },
  {
    id: 5,
    nama: 'Sarah Melinda',
    email: 'sarah.melinda@gmail.com',
    tiketAktif: []
  },
  {
    id: 6,
    nama: 'Muhammad Fikri Haikal',
    email: 'fikri.haikal@gmail.com',
    tiketAktif: [
      { id: 106, namaEvent: 'Technopreneur Academy 2026' }
    ]
  },
  {
    id: 7,
    nama: 'Jessica Tanuwidjaja',
    email: 'jessica.tan@gmail.com',
    tiketAktif: []
  },
  {
    id: 8,
    nama: 'Aulia Rahma Putri',
    email: 'aulia.rahma@student.uns.ac.id',
    tiketAktif: [
      { id: 107, namaEvent: 'Sertifikasi Kompetensi Web Developer' }
    ]
  }
]);

const filteredUsers = computed(() => {
  const keyword = searchQuery.value.trim().toLowerCase();
  if (!keyword) return users.value;
  return users.value.filter(
    (user) =>
      user.nama.toLowerCase().includes(keyword) ||
      user.email.toLowerCase().includes(keyword)
  );
});

const getInitials = (nama) => {
  if (!nama) return 'US';
  const parts = nama.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
};

const openDeleteModal = (user) => {
  selectedUser.value = user;
};

const closeDeleteModal = () => {
  selectedUser.value = null;
};

const confirmDelete = () => {
  if (!selectedUser.value) return;
  users.value = users.value.filter((item) => item.id !== selectedUser.value.id);
  totalAkunTerdaftar.value = Math.max(0, totalAkunTerdaftar.value - 1);
  closeDeleteModal();
};

const handleKeydown = (e) => {
  if (e.key === 'Escape' && selectedUser.value) {
    closeDeleteModal();
  }
};

onMounted(() => window.addEventListener('keydown', handleKeydown));
onUnmounted(() => window.removeEventListener('keydown', handleKeydown));
</script>

<template>
  <section class="content-wrapper p-4 p-lg-5 flex-grow-1">
    <div class="container-fluid px-0" style="max-width: 1120px;">
      <!-- Breadcrumb & Header Halaman -->
      <nav aria-label="breadcrumb" class="mb-1">
        <span class="breadcrumb-label text-uppercase fw-bold">
          SUPERADMIN SV &rsaquo; KELOLA AKUN USER
        </span>
      </nav>

      <h1 class="page-title fw-bold mb-2">Kelola Akun User</h1>
      <p class="text-muted mb-4 subtitle-text">
        Daftar akun peserta mahasiswa UNS dan umum yang terdaftar di portal SV Event.
      </p>

      <!-- Card Utama -->
      <div class="card border shadow-sm rounded-3 overflow-hidden">
        <!-- Input Pencarian -->
        <div class="p-3 p-md-4 bg-white">
          <div class="search-box d-flex align-items-center px-3 py-2 rounded-2">
            <svg
              class="text-muted me-2 flex-shrink-0"
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              v-model="searchQuery"
              type="text"
              class="form-control border-0 bg-transparent shadow-none p-0 small"
              placeholder="Cari nama, atau email peserta..."
            />
          </div>
        </div>

        <!-- Tabel Akun User -->
        <div class="table-responsive">
          <table class="table align-middle mb-0">
            <thead>
              <tr class="table-header-row">
                <th class="ps-4 py-3 text-uppercase">Nama Lengkap &amp; Email</th>
                <th class="pe-4 py-3 text-uppercase text-end">Aksi</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="user in filteredUsers" :key="user.id" class="user-row">
                <td class="ps-4 py-3">
                  <div class="fw-semibold text-dark user-name">{{ user.nama }}</div>
                  <div class="text-muted user-email">{{ user.email }}</div>
                </td>
                <td class="pe-4 py-3 text-end">
                  <button
                    type="button"
                    class="btn btn-link text-decoration-none delete-btn d-inline-flex align-items-center gap-1 p-1"
                    @click="openDeleteModal(user)"
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                      <path d="M10 11v6" />
                      <path d="M14 11v6" />
                      <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                    </svg>
                    <span>Hapus</span>
                  </button>
                </td>
              </tr>

              <tr v-if="filteredUsers.length === 0">
                <td colspan="2" class="text-center py-5 text-muted small">
                  Tidak ada peserta yang cocok dengan pencarian "{{ searchQuery }}".
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Footer Tabel & Pagination -->
        <div class="card-footer bg-white border-top px-4 py-3 d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
          <div class="text-muted small">
            Menampilkan
            <span class="fw-bold text-dark">1–{{ filteredUsers.length }}</span>
            dari
            <span class="fw-bold text-dark">{{ totalAkunTerdaftar }}</span>
            akun user terdaftar
          </div>

          <nav aria-label="Navigasi halaman">
            <ul class="pagination pagination-sm align-items-center mb-0 gap-1">
              <li class="page-item" :class="{ disabled: currentPage === 1 }">
                <button
                  type="button"
                  class="page-link border-0 bg-transparent text-muted"
                  @click="currentPage > 1 && currentPage--"
                >
                  &lsaquo; Sebelumnya
                </button>
              </li>

              <li class="page-item">
                <button
                  type="button"
                  class="page-link rounded-2 border-0 page-num"
                  :class="{ active: currentPage === 1 }"
                  @click="currentPage = 1"
                >
                  1
                </button>
              </li>

              <li class="page-item">
                <button
                  type="button"
                  class="page-link rounded-2 border-0 page-num"
                  :class="{ active: currentPage === 2 }"
                  @click="currentPage = 2"
                >
                  2
                </button>
              </li>

              <li class="page-item">
                <button
                  type="button"
                  class="page-link rounded-2 border-0 page-num"
                  :class="{ active: currentPage === 3 }"
                  @click="currentPage = 3"
                >
                  3
                </button>
              </li>

              <li class="page-item disabled">
                <span class="page-link border-0 bg-transparent text-muted">...</span>
              </li>

              <li class="page-item">
                <button
                  type="button"
                  class="page-link rounded-2 border-0 page-num"
                  :class="{ active: currentPage === 30 }"
                  @click="currentPage = 30"
                >
                  30
                </button>
              </li>

              <li class="page-item">
                <button
                  type="button"
                  class="page-link border-0 bg-transparent text-dark fw-medium"
                  @click="currentPage < 30 && currentPage++"
                >
                  Selanjutnya &rsaquo;
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </div>

    <!-- Modal Konfirmasi Hapus Akun User (Layar 9) -->
    <div
      v-if="selectedUser"
      class="modal-backdrop-custom d-flex align-items-center justify-content-center p-3"
      @click.self="closeDeleteModal"
    >
      <div class="modal-card bg-white p-4 shadow-lg" role="dialog" aria-modal="true">
        <!-- Header Modal -->
        <div class="d-flex align-items-start justify-content-between mb-3">
          <div class="d-flex align-items-center gap-3">
            <div class="danger-icon-box d-flex align-items-center justify-content-center flex-shrink-0">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                <path d="M10 11v6" />
                <path d="M14 11v6" />
                <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
              </svg>
            </div>
            <div>
              <div class="modal-eyebrow text-uppercase fw-bold">
                Konfirmasi Penghapusan
              </div>
              <h2 class="modal-heading fw-bold mb-0">Hapus Akun User?</h2>
            </div>
          </div>

          <button
            type="button"
            class="btn-close-custom border-0 bg-transparent p-1"
            aria-label="Tutup"
            @click="closeDeleteModal"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <!-- Info Akun Terpilih -->
        <div class="selected-user-box d-flex align-items-center gap-3 mb-3">
          <div class="user-initials-avatar d-flex align-items-center justify-content-center fw-bold text-white flex-shrink-0">
            {{ getInitials(selectedUser.nama) }}
          </div>
          <div class="overflow-hidden">
            <div class="fw-bold text-dark text-truncate" style="font-size: 0.95rem;">
              {{ selectedUser.nama }}
            </div>
            <div class="text-muted text-truncate" style="font-size: 0.82rem;">
              {{ selectedUser.email }}
            </div>
          </div>
        </div>

        <!-- Kotak Peringatan Dampak Penghapusan -->
        <div class="info-alert-box d-flex align-items-start gap-2 mb-4">
          <svg
            class="info-alert-icon flex-shrink-0 mt-1"
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="16" x2="12" y2="12" />
            <line x1="12" y1="8" x2="12.01" y2="8" />
          </svg>
          <p class="mb-0 info-alert-text">
            Akun tidak bisa login lagi.
            <template v-if="selectedUser.tiketAktif.length > 0">
              {{ selectedUser.tiketAktif.length }} tiket aktif yang belum dimulai akan
              dibatalkan dan kuotanya dikembalikan.
            </template>
            <template v-else>
              Peserta ini tidak memiliki tiket aktif yang belum dimulai.
            </template>
            Riwayat tiket tetap tersimpan.
          </p>
        </div>

        <!-- Daftar Tiket Aktif Terdampak -->
        <div class="mb-4">
          <div class="d-flex justify-content-between align-items-center mb-2">
            <span class="affected-label text-uppercase fw-bold">
              Tiket Aktif Terdampak ({{ selectedUser.tiketAktif.length }} Tiket)
            </span>
            <span
              v-if="selectedUser.tiketAktif.length > 0"
              class="auto-cancel-label fw-semibold"
            >
              Otomatis Dibatalkan
            </span>
          </div>

          <div v-if="selectedUser.tiketAktif.length > 0" class="d-flex flex-column gap-2">
            <div
              v-for="tiket in selectedUser.tiketAktif"
              :key="tiket.id"
              class="ticket-item-card d-flex align-items-center gap-3"
            >
              <div class="ticket-icon-badge d-flex align-items-center justify-content-center flex-shrink-0">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v2Zm9-1h2v2h-2V8Zm0 3h2v2h-2v-2Zm0 3h2v2h-2v-2Z" />
                </svg>
              </div>
              <span class="fw-semibold text-dark" style="font-size: 0.86rem;">
                {{ tiket.namaEvent }}
              </span>
            </div>
          </div>

          <div v-else class="ticket-empty-box text-muted small text-center py-3 rounded-3">
            Tidak ada tiket aktif yang terdampak.
          </div>
        </div>

        <!-- Tombol Aksi Modal -->
        <div class="d-flex justify-content-end align-items-center gap-2 pt-2">
          <button
            type="button"
            class="btn btn-cancel px-4 py-2 fw-medium"
            @click="closeDeleteModal"
          >
            Batal
          </button>
          <button
            type="button"
            class="btn btn-confirm-delete d-inline-flex align-items-center gap-2 px-4 py-2 fw-semibold"
            @click="confirmDelete"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
              <path d="M10 11v6" />
              <path d="M14 11v6" />
              <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
            </svg>
            <span>Ya, Hapus Akun</span>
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
  max-width: 480px;
  font-size: 0.92rem;
  line-height: 1.5;
}

.search-box {
  background-color: #f8fafc;
  border: 1px solid #e2e8f0;
}

.search-box:focus-within {
  border-color: rgb(0, 0, 95);
  background-color: #ffffff;
}

.table-header-row th {
  background-color: #f8fafc;
  color: #64748b;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  border-top: 1px solid #e2e8f0;
  border-bottom: 1px solid #e2e8f0;
}

.user-row td {
  border-bottom: 1px solid #f1f5f9;
}

.user-row:hover {
  background-color: #fafcff;
}

.user-name {
  font-size: 0.95rem;
}

.user-email {
  font-size: 0.8rem;
}

.delete-btn {
  color: #dc2626;
  font-size: 0.85rem;
  font-weight: 500;
}

.delete-btn:hover {
  color: #991b1b;
  background-color: #fef2f2;
  border-radius: 6px;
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

/* Styling Modal Layar 9 */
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
  animation: modalFadeIn 0.16s ease-out;
}

@keyframes modalFadeIn {
  from {
    opacity: 0;
    transform: scale(0.96);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.danger-icon-box {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  background-color: #fee2e2;
  color: #dc2626;
}

.modal-eyebrow {
  font-size: 0.68rem;
  letter-spacing: 0.05em;
  color: #dc2626;
}

.modal-heading {
  font-size: 1.25rem;
  color: #0f172a;
}

.btn-close-custom {
  color: #64748b;
  border-radius: 8px;
  transition: all 0.15s ease;
}

.btn-close-custom:hover {
  background-color: #f1f5f9 !important;
  color: #0f172a;
}

.selected-user-box {
  background-color: #f1f5f9;
  border-radius: 12px;
  padding: 14px 16px;
}

.user-initials-avatar {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background-color: rgb(0, 0, 95);
  font-size: 0.85rem;
  letter-spacing: 0.5px;
}

.info-alert-box {
  background-color: #eef4ff;
  border-radius: 12px;
  padding: 14px 16px;
}

.info-alert-icon {
  color: rgb(0, 0, 95);
}

.info-alert-text {
  font-size: 0.82rem;
  line-height: 1.5;
  color: #1e3a8a;
}

.affected-label {
  font-size: 0.7rem;
  letter-spacing: 0.04em;
  color: #64748b;
}

.auto-cancel-label {
  font-size: 0.75rem;
  color: #dc2626;
}

.ticket-item-card {
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 10px 14px;
  background-color: #ffffff;
}

.ticket-icon-badge {
  width: 28px;
  height: 28px;
  border-radius: 6px;
  background-color: #e0e7ff;
  color: rgb(0, 0, 95);
}

.ticket-empty-box {
  border: 1px dashed #cbd5e1;
  background-color: #f8fafc;
}

.btn-cancel {
  color: #334155;
  background-color: transparent;
  border: none;
  border-radius: 8px;
  font-size: 0.9rem;
}

.btn-cancel:hover {
  background-color: #f1f5f9;
  color: #0f172a;
}

.btn-confirm-delete {
  background-color: #dc2626;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  font-size: 0.9rem;
}

.btn-confirm-delete:hover {
  background-color: #b91c1c;
  color: #ffffff;
}
</style>