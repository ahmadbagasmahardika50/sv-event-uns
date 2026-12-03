<script setup>
const emit = defineEmits(['logout'])
</script>

<template>
  <nav class="navbar bg-white border-bottom px-3 px-lg-4 py-3 sticky-top">
    <div class="container-fluid">
      <div class="d-flex align-items-center gap-2">
        <div class="logo-box d-flex align-items-center justify-content-center text-white fw-bold rounded-3">
          SV
        </div>
        <div>
          <div class="fw-bold text-navy lh-1">SV Event Panel</div>
          <small class="text-muted">Sekolah Vokasi UNS</small>
        </div>
      </div>

      <div class="d-flex align-items-center gap-3">
        <div class="text-end d-none d-sm-block">
          <div class="small fw-bold text-navy lh-1">PANITIA &bull; D3 Teknik Informatika</div>
          <small class="text-muted">Sekolah Vokasi UNS</small>
        </div>
        <button type="button" @click="emit('logout')" class="btn btn-outline-danger btn-sm rounded-3">
          <i class="bi bi-box-arrow-right"></i>
        </button>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.logo-box {
  width: 38px;
  height: 38px;
  background-color: #00236F;
}
.text-navy {
  color: #00236F;
}
</style>