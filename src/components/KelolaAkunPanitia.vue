<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue';

const searchQuery = ref('');
const currentPage = ref(1);
const itemsPerPage = 5;

const showAddModal = ref(false);
const showPassword = ref(false);
const showConfirmPassword = ref(false);
const submitted = ref(false);

const newPanitia = ref({
  nama: '',
  email: '',
  password: '',
  confirmPassword: ''
});

const selectedPanitia = ref(null);

const panitiaList = ref([
  {
    id: 1,
    nama: 'Panitia D3 Teknik Informatika',
    email: 'panitia.ti@staff.uns.ac.id',
    eventDibuka: 2
  },
  {
    id: 2,
    nama: 'Panitia D4 Demografi Pencatatan Sipil',
    email: 'panitia.d4dps@gmail.com',
    eventDibuka: 0
  },
  {
    id: 3,
    nama: 'Panitia D3 Teknik Kimia',
    email: 'panitia.d4tk@gmail.com',
    eventDibuka: 1
  },
  {
    id: 4,
    nama: 'Panitia D3 Farmasi',
    email: 'panitia.d3f@gmail.com',
    eventDibuka: 0
  },
  {
    id: 5,
    nama: 'Panitia D3 Perpajakan',
    email: 'panitia.d3p@gmail.com',
    eventDibuka: 0
  },
  { id: 6, nama: 'Panitia D3 Akuntansi', email: 'panitia.d3akt@gmail.com', eventDibuka: 0 },
  { id: 7, nama: 'Panitia D3 Manajemen Bisnis', email: 'panitia.d3mb@gmail.com', eventDibuka: 0 },
  { id: 8, nama: 'Panitia D3 Komunikasi Terapan', email: 'panitia.d3kom@gmail.com', eventDibuka: 0 },
  { id: 9, nama: 'Panitia D3 Bahasa Inggris', email: 'panitia.d3bing@gmail.com', eventDibuka: 0 },
  { id: 10, nama: 'Panitia D3 Desain Komunikasi Visual', email: 'panitia.d3dkv@gmail.com', eventDibuka: 0 },
  { id: 11, nama: 'Panitia D3 Teknik Sipil', email: 'panitia.d3ts@gmail.com', eventDibuka: 0 },
  { id: 12, nama: 'Panitia D3 Teknik Mesin', email: 'panitia.d3tm@gmail.com', eventDibuka: 0 },
  { id: 13, nama: 'Panitia D3 Agribisnis', email: 'panitia.d3agr@gmail.com', eventDibuka: 0 },
  { id: 14, nama: 'Panitia D4 Keselamatan dan Kesehatan Kerja', email: 'panitia.d4k3@gmail.com', eventDibuka: 0 }
]);

const filteredPanitia = computed(() => {
  const keyword = searchQuery.value.trim().toLowerCase();
  if (!keyword) return panitiaList.value;
  return panitiaList.value.filter(
    (item) =>
      item.nama.toLowerCase().includes(keyword) ||
      item.email.toLowerCase().includes(keyword)
  );
});

watch(searchQuery, () => {
  currentPage.value = 1;
});

const totalPages = computed(() =>
  Math.max(1, Math.ceil(filteredPanitia.value.length / itemsPerPage))
);

const paginatedPanitia = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage;
  return filteredPanitia.value.slice(start, start + itemsPerPage);
});

const startIndex = computed(() => {
  if (filteredPanitia.value.length === 0) return 0;
  return (currentPage.value - 1) * itemsPerPage + 1;
});

const endIndex = computed(() =>
  Math.min(currentPage.value * itemsPerPage, filteredPanitia.value.length)
);

// Validasi Formulir Tambah Akun Panitia (Layar 7)
const formErrors = computed(() => {
  if (!submitted.value) {
    return { nama: '', email: '', password: '', confirmPassword: '' };
  }

  const errors = { nama: '', email: '', password: '', confirmPassword: '' };
  const namaTrim = newPanitia.value.nama.trim();
  const emailTrim = newPanitia.value.email.trim().toLowerCase();

  if (!namaTrim) {
    errors.nama = 'Nama akun panitia wajib diisi';
  }

  if (!emailTrim) {
    errors.email = 'Email wajib diisi';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrim)) {
    errors.email = 'Format email tidak valid';
  } else if (panitiaList.value.some((item) => item.email.toLowerCase() === emailTrim)) {
    errors.email = 'Email sudah terdaftar';
  }

  if (newPanitia.value.password.length < 8) {
    errors.password = 'Kata sandi minimal 8 karakter';
  }

  if (!newPanitia.value.confirmPassword || newPanitia.value.confirmPassword !== newPanitia.value.password) {
    errors.confirmPassword = 'Konfirmasi kata sandi tidak cocok';
  }

  return errors;
});

const hasFormErrors = computed(() => {
  return Object.values(formErrors.value).some((msg) => msg !== '');
});

const openAddModal = () => {
  newPanitia.value = {
    nama: '',
    email: '',
    password: '',
    confirmPassword: ''
  };
  submitted.value = false;
  showPassword.value = false;
  showConfirmPassword.value = false;
  showAddModal.value = true;
};

const closeAddModal = () => {
  showAddModal.value = false;
  submitted.value = false;
};

const handleAddPanitia = () => {
  submitted.value = true;
  if (hasFormErrors.value) return;

  panitiaList.value.unshift({
    id: Date.now(),
    nama: newPanitia.value.nama.trim(),
    email: newPanitia.value.email.trim(),
    eventDibuka: 0
  });

  closeAddModal();
  currentPage.value = 1;
};

const canDeleteSelected = computed(() => {
  return selectedPanitia.value && selectedPanitia.value.eventDibuka === 0;
});

const closeDeleteModal = () => {
  selectedPanitia.value = null;
};

const confirmDeletePanitia = () => {
  if (!canDeleteSelected.value) return;
  panitiaList.value = panitiaList.value.filter(
    (item) => item.id !== selectedPanitia.value.id
  );
  closeDeleteModal();
  if (currentPage.value > totalPages.value) {
    currentPage.value = totalPages.value;
  }
};

const handleKeydown = (e) => {
  if (e.key === 'Escape') {
    if (selectedPanitia.value) closeDeleteModal();
    if (showAddModal.value) closeAddModal();
  }
};

onMounted(() => window.addEventListener('keydown', handleKeydown));
onUnmounted(() => window.removeEventListener('keydown', handleKeydown));
</script>

<template>
  <section class="content-wrapper p-4 p-lg-5 flex-grow-1">
    <div class="container-fluid px-0" style="max-width: 1120px;">
      <!-- Header Halaman & Tombol Tambah -->
      <div class="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3 mb-4">
        <div>
          <nav aria-label="breadcrumb" class="mb-1">
            <span class="breadcrumb-label text-uppercase fw-bold">
              SUPERADMIN SV &rsaquo; KELOLA AKUN PANITIA
            </span>
          </nav>

          <h1 class="page-title fw-bold mb-2">Kelola Akun Panitia</h1>
          <p class="text-muted mb-0 subtitle-text">
            Daftar akun pengelola event berdasarkan program studi di Sekolah Vokasi UNS
          </p>
        </div>

        <button
          type="button"
          class="btn btn-add-panitia d-inline-flex align-items-center gap-2 px-3 py-2 fw-semibold flex-shrink-0"
          @click="openAddModal"
        >
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="8.5" cy="7" r="4" />
            <line x1="20" y1="8" x2="20" y2="14" />
            <line x1="23" y1="11" x2="17" y2="11" />
          </svg>
          <span>+ Tambah Akun Panitia</span>
        </button>
      </div>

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
              placeholder="Cari nama panitia atau email..."
            />
          </div>
        </div>

        <!-- Tabel Akun Panitia -->
        <div class="table-responsive">
          <table class="table align-middle mb-0">
            <thead>
              <tr class="table-header-row">
                <th class="ps-4 py-3 text-uppercase">Nama &amp; Email Panitia</th>
                <th class="pe-4 py-3 text-uppercase text-end">Aksi</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="item in paginatedPanitia" :key="item.id" class="panitia-row">
                <td class="ps-4 py-3">
                  <div class="fw-semibold text-dark panitia-name">{{ item.nama }}</div>
                  <div class="text-muted panitia-email">{{ item.email }}</div>
                </td>
                <td class="pe-4 py-3 text-end">
                  <button
                    type="button"
                    class="btn btn-link text-decoration-none delete-icon-btn d-inline-flex align-items-center justify-content-center p-2"
                    title="Hapus Akun Panitia"
                    @click="selectedPanitia = item"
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
                  </button>
                </td>
              </tr>

              <tr v-if="paginatedPanitia.length === 0">
                <td colspan="2" class="text-center py-5 text-muted small">
                  Tidak ada akun panitia yang cocok dengan pencarian "{{ searchQuery }}".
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
            <span class="fw-bold text-dark">{{ filteredPanitia.length }}</span>
            akun panitia
          </div>

          <nav aria-label="Navigasi halaman panitia">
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
                  Selanjutnya &rsaquo;
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </div>

    <!-- Modal Tambah Akun Panitia (Layar 7) -->
    <div
      v-if="showAddModal"
      class="modal-backdrop-custom d-flex align-items-center justify-content-center p-3"
      @click.self="closeAddModal"
    >
      <div class="modal-card add-modal-card bg-white p-4 shadow-lg" role="dialog" aria-modal="true">
        <!-- Header Modal -->
        <div class="d-flex align-items-start justify-content-between mb-3">
          <div class="d-flex align-items-start gap-3">
            <div class="user-plus-badge d-flex align-items-center justify-content-center flex-shrink-0">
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
                <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="8.5" cy="7" r="4" />
                <line x1="20" y1="8" x2="20" y2="14" />
                <line x1="23" y1="11" x2="17" y2="11" />
              </svg>
            </div>
            <div>
              <h2 class="modal-heading fw-bold mb-1">Tambah Akun Panitia</h2>
              <p class="text-muted mb-0 modal-subtext">
                Akun ini dipakai penyelenggara untuk membuat dan mengelola event miliknya
              </p>
            </div>
          </div>

          <button
            type="button"
            class="btn-close-custom border-0 bg-transparent p-1 ms-2"
            aria-label="Tutup"
            @click="closeAddModal"
          >
            <svg
              width="19"
              height="19"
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

        <!-- Banner Peringatan Global Validasi -->
        <div
          v-if="hasFormErrors"
          class="form-error-banner d-flex align-items-center gap-2 mb-3"
        >
          <svg
            class="flex-shrink-0"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="#dc2626"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" stroke="#ffffff" stroke-width="2" stroke-linecap="round" />
            <circle cx="12" cy="16" r="1.2" fill="#ffffff" />
          </svg>
          <span class="form-error-banner-text">
            Periksa kembali formulir pendaftaran. Terdapat beberapa kolom yang belum valid.
          </span>
        </div>

        <!-- Form Input -->
        <form novalidate @submit.prevent="handleAddPanitia">
          <!-- Nama Akun Panitia / Penyelenggara -->
          <div class="mb-3">
            <label class="form-label field-label fw-semibold mb-1">
              Nama Akun Panitia / Penyelenggara <span class="text-danger">*</span>
            </label>
            <input
              v-model="newPanitia.nama"
              type="text"
              class="form-control custom-input"
              :class="{ 'is-invalid-custom': formErrors.nama }"
              placeholder="Contoh: Panitia D3 Teknik Informatika"
            />
            <div v-if="formErrors.nama" class="field-error-msg d-flex align-items-center gap-1 mt-1">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <span>{{ formErrors.nama }}</span>
            </div>
          </div>

          <!-- Email -->
          <div class="mb-3">
            <label class="form-label field-label fw-semibold mb-1">
              Email <span class="text-danger">*</span>
            </label>
            <div class="position-relative">
              <input
                v-model="newPanitia.email"
                type="email"
                class="form-control custom-input pe-5"
                :class="{ 'is-invalid-custom': formErrors.email }"
                placeholder="Contoh: panitia.ti@staff.uns.ac.id"
              />
              <span
                v-if="formErrors.email"
                class="input-right-icon text-danger"
                aria-hidden="true"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2 1 21h22L12 2Zm1 15h-2v-2h2v2Zm0-4h-2v-4h2v4Z" />
                </svg>
              </span>
            </div>
            <div v-if="formErrors.email" class="field-error-msg d-flex align-items-center gap-1 mt-1">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <span>{{ formErrors.email }}</span>
            </div>
          </div>

          <!-- Kata Sandi -->
          <div class="mb-3">
            <label class="form-label field-label fw-semibold mb-1">
              Kata Sandi <span class="text-danger">*</span>
            </label>
            <div class="position-relative">
              <input
                v-model="newPanitia.password"
                :type="showPassword ? 'text' : 'password'"
                class="form-control custom-input pe-5"
                :class="{ 'is-invalid-custom': formErrors.password }"
                placeholder="Minimal 8 karakter"
              />
              <button
                type="button"
                class="btn btn-link input-right-btn p-0 text-muted"
                :aria-label="showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'"
                @click="showPassword = !showPassword"
              >
                <svg
                  v-if="!showPassword"
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
                <svg
                  v-else
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                  <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                  <line x1="1" y1="1" x2="23" y2="23" />
                </svg>
              </button>
            </div>
            <div v-if="formErrors.password" class="field-error-msg d-flex align-items-center gap-1 mt-1">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <span>{{ formErrors.password }}</span>
            </div>
          </div>

          <!-- Konfirmasi Kata Sandi -->
          <div class="mb-4">
            <label class="form-label field-label fw-semibold mb-1">
              Konfirmasi Kata Sandi <span class="text-danger">*</span>
            </label>
            <div class="position-relative">
              <input
                v-model="newPanitia.confirmPassword"
                :type="showConfirmPassword ? 'text' : 'password'"
                class="form-control custom-input pe-5"
                :class="{ 'is-invalid-custom': formErrors.confirmPassword }"
                placeholder="Ulangi kata sandi"
              />
              <button
                type="button"
                class="btn btn-link input-right-btn p-0 text-muted"
                :aria-label="showConfirmPassword ? 'Sembunyikan konfirmasi kata sandi' : 'Lihat konfirmasi kata sandi'"
                @click="showConfirmPassword = !showConfirmPassword"
              >
                <svg
                  v-if="!showConfirmPassword"
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
                <svg
                  v-else
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                  <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                  <line x1="1" y1="1" x2="23" y2="23" />
                </svg>
              </button>
            </div>
            <div v-if="formErrors.confirmPassword" class="field-error-msg d-flex align-items-center gap-1 mt-1">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <span>{{ formErrors.confirmPassword }}</span>
            </div>
          </div>

          <!-- Tombol Aksi Modal -->
          <div class="d-flex justify-content-end align-items-center gap-2 pt-1">
            <button
              type="button"
              class="btn btn-cancel-clean px-3 py-2 fw-medium"
              @click="closeAddModal"
            >
              Batal
            </button>
            <button
              type="submit"
              class="btn btn-add-panitia d-inline-flex align-items-center gap-2 px-4 py-2 fw-semibold"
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
                <circle cx="12" cy="12" r="9" />
              </svg>
              <span>Simpan Akun</span>
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Modal Hapus Akun Panitia (Layar 5 & Layar 6) -->
    <div
      v-if="selectedPanitia"
      class="modal-backdrop-custom d-flex align-items-center justify-content-center p-3"
      @click.self="closeDeleteModal"
    >
      <div class="modal-card delete-modal-card bg-white p-4 shadow-lg position-relative" role="dialog" aria-modal="true">
        <button
          type="button"
          class="btn-close-custom border-0 bg-transparent p-1 position-absolute top-0 end-0 mt-3 me-3"
          aria-label="Tutup"
          @click="closeDeleteModal"
        >
          <svg
            width="18"
            height="18"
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

        <div class="d-flex justify-content-center mt-1 mb-3">
          <div class="trash-circle-badge d-flex align-items-center justify-content-center">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
              <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
              <line x1="10" y1="11" x2="14" y2="15" />
              <line x1="14" y1="11" x2="10" y2="15" />
            </svg>
          </div>
        </div>

        <h2 class="modal-title-centered text-center fw-bold mb-3">
          Hapus Akun Panitia?
        </h2>

        <div class="account-detail-box mb-3">
          <div class="d-flex justify-content-between align-items-center py-2 border-bottom detail-divider">
            <span class="text-muted small">Nama Akun</span>
            <span class="fw-semibold text-dark small text-end ms-3">{{ selectedPanitia.nama }}</span>
          </div>
          <div class="d-flex justify-content-between align-items-center py-2">
            <span class="text-muted small">Email</span>
            <span class="fw-medium text-dark small text-end ms-3">{{ selectedPanitia.email }}</span>
          </div>
        </div>

        <div
          v-if="selectedPanitia.eventDibuka > 0"
          class="warning-blocked-box d-flex align-items-start gap-2 mb-3"
        >
          <svg
            class="warning-lock-icon flex-shrink-0 mt-1"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M17 9h-1V7a4 4 0 0 0-8 0v2H7a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2Zm-7-2a2 2 0 1 1 4 0v2h-4V7Z" />
          </svg>
          <div>
            <div class="warning-title fw-bold mb-1">Aksi Tidak Dapat Dilakukan</div>
            <p class="warning-desc mb-0">
              Akun ini masih punya {{ selectedPanitia.eventDibuka }} event berstatus Dibuka. Tutup atau selesaikan event tersebut terlebih dahulu.
            </p>
          </div>
        </div>

        <div class="d-flex align-items-start gap-2 mb-4 px-1">
          <svg
            class="text-muted flex-shrink-0 mt-1"
            width="15"
            height="15"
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
          <p class="info-note-text text-muted mb-0">
            Akun tidak bisa login lagi. Event yang sudah dibuat tetap tersimpan.
          </p>
        </div>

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
            class="btn d-inline-flex align-items-center gap-2 px-3 py-2 fw-semibold"
            :class="canDeleteSelected ? 'btn-delete-active' : 'btn-delete-disabled'"
            :disabled="!canDeleteSelected"
            @click="confirmDeletePanitia"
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
              <circle cx="12" cy="12" r="10" />
              <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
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
  font-size: 0.92rem;
  line-height: 1.5;
}

.btn-add-panitia {
  background-color: rgb(254, 166, 25);
  color: #0f172a;
  border: none;
  border-radius: 10px;
  font-size: 0.88rem;
  transition: background-color 0.2s ease;
}

.btn-add-panitia:hover {
  background-color: #e59412;
  color: #0f172a;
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

.panitia-row td {
  border-bottom: 1px solid #f1f5f9;
}

.panitia-row:hover {
  background-color: #fafcff;
}

.panitia-name {
  font-size: 0.95rem;
}

.panitia-email {
  font-size: 0.8rem;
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

/* Modal Umum */
.modal-backdrop-custom {
  position: fixed;
  inset: 0;
  background-color: rgba(15, 23, 42, 0.55);
  z-index: 1050;
}

.modal-card {
  width: 100%;
  max-width: 460px;
  border-radius: 16px;
  animation: modalFadeIn 0.16s ease-out;
}

.add-modal-card {
  max-width: 500px;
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

.btn-close-custom {
  color: #64748b;
  border-radius: 8px;
}

.btn-close-custom:hover {
  background-color: #f1f5f9 !important;
  color: #0f172a;
}

/* Modal Tambah Akun Panitia (Layar 7) */
.user-plus-badge {
  width: 42px;
  height: 42px;
  border-radius: 10px;
  background-color: #eef2ff;
  color: rgb(0, 0, 95);
}

.modal-heading {
  font-size: 1.15rem;
  color: #0f172a;
}

.modal-subtext {
  font-size: 0.8rem;
  line-height: 1.4;
}

.form-error-banner {
  background-color: #fef2f2;
  border: 1px solid #fecaca;
  border-radius: 10px;
  padding: 10px 14px;
}

.form-error-banner-text {
  font-size: 0.8rem;
  font-weight: 500;
  color: #b91c1c;
  line-height: 1.4;
}

.field-label {
  font-size: 0.82rem;
  color: #1e293b;
}

.custom-input {
  border-radius: 10px;
  border: 1px solid #cbd5e1;
  padding: 9px 14px;
  font-size: 0.88rem;
  color: #0f172a;
}

.custom-input:focus {
  border-color: rgb(0, 0, 95);
  box-shadow: 0 0 0 3px rgba(0, 0, 95, 0.08);
}

.custom-input.is-invalid-custom {
  border-color: #dc2626 !important;
  background-color: #fffafa;
}

.custom-input.is-invalid-custom:focus {
  box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.1);
}

.input-right-icon {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
  display: flex;
  align-items: center;
}

.input-right-btn {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
}

.input-right-btn:hover {
  color: #0f172a !important;
}

.field-error-msg {
  font-size: 0.76rem;
  color: #dc2626;
  font-weight: 500;
}

/* Modal Hapus Akun Panitia (Layar 5 & 6) */
.trash-circle-badge {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background-color: #fee2e2;
  color: #dc2626;
}

.modal-title-centered {
  font-size: 1.2rem;
  color: #0f172a;
}

.account-detail-box {
  background-color: #f4f6fa;
  border-radius: 12px;
  padding: 6px 16px;
}

.detail-divider {
  border-color: #e2e8f0 !important;
}

.warning-blocked-box {
  background-color: #fefce8;
  border: 1px solid #fde047;
  border-radius: 12px;
  padding: 12px 14px;
}

.warning-lock-icon {
  color: #a16207;
}

.warning-title {
  font-size: 0.82rem;
  color: #854d0e;
}

.warning-desc {
  font-size: 0.8rem;
  line-height: 1.45;
  color: #92400e;
}

.info-note-text {
  font-size: 0.8rem;
  line-height: 1.45;
}

.btn-cancel-clean {
  color: #334155;
  background-color: transparent;
  border: none;
  border-radius: 8px;
  font-size: 0.88rem;
}

.btn-cancel-clean:hover {
  background-color: #f1f5f9;
  color: #0f172a;
}

.btn-delete-active {
  background-color: #dc2626;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  font-size: 0.88rem;
}

.btn-delete-active:hover {
  background-color: #b91c1c;
  color: #ffffff;
}

.btn-delete-disabled {
  background-color: #e2e8f0 !important;
  color: #94a3b8 !important;
  border: none;
  border-radius: 8px;
  font-size: 0.88rem;
  cursor: not-allowed;
}
</style>