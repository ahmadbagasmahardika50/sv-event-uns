<script setup>
const emit = defineEmits(['logout']);
</script>

<template>
  <header class="navbar-admin bg-white border-bottom sticky-top">
    <div class="container-fluid px-4 py-2 d-flex justify-content-between align-items-center">
      <!-- Kiri: Logo & Nama Panel -->
      <div class="d-flex align-items-center gap-2">
        <img src="../assets/logoawal.png" alt="Logo SV Event" width="54" />
        <div class="ms-1">
          <h5 class="brand-title fw-bold mb-0 lh-1">SV Event Panel</h5>
          <p class="text-muted mb-0 small">Sekolah Vokasi UNS</p>
        </div>
      </div>

      <!-- Kanan: Info Akun Panitia & Logout -->
      <div class="d-flex align-items-center gap-3">
        <div class="d-flex align-items-center gap-2 text-end">
          <div class="avatar-badge d-flex align-items-center justify-content-center fw-bold text-white">
            TI
          </div>
          <div class="text-start d-none d-sm-block">
            <div class="small lh-sm text-dark">
              <span class="fw-bold">PANITIA</span>
              <span class="text-muted"> • D3 Teknik Informatika</span>
            </div>
            <div class="text-muted extra-small">Sekolah Vokasi UNS</div>
          </div>
        </div>

        <button
          type="button"
          class="btn btn-link text-secondary p-1 logout-btn"
          title="Keluar"
          @click="emit('logout')"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.brand-title {
  color: rgb(0, 0, 95);
  font-size: 1.1rem;
}

.avatar-badge {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background-color: rgb(0, 0, 95);
  font-size: 0.8rem;
  letter-spacing: 0.5px;
}

.extra-small {
  font-size: 0.75rem;
}

.logout-btn:hover {
  color: #dc2626 !important;
}
</style>