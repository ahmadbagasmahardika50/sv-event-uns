<script setup>
import { ref } from 'vue';
import NavbarAdmin from './components/NavbarAdmin.vue';
import SidebarAdmin from './components/SidebarAdmin.vue';
import DashboardPanitia from './components/DashboardPanitia.vue';
import KelolaEvent from './components/KelolaEvent.vue';
import KelolaAkunPanitia from './components/KelolaAkunPanitia.vue';
import KelolaAkunUser from './components/KelolaAkunUser.vue';
import NotFound404 from './components/NotFound404.vue';
import Forbidden403 from './components/Forbidden403.vue';

// Pilihan mode: 'panitia' | 'superadmin' | '404' | '403'
const activePage = ref('panitia');
const activeMenu = ref('event');

const handleLogout = () => {
  alert('Keluar dari SV Event Panel...');
};
</script>

<template>
  <!-- Halaman Error 404 & 403 -->
  <NotFound404
    v-if="activePage === '404'"
    @back-home="activePage = 'panitia'"
    @search-suggestion="activePage = 'panitia'"
  />

  <Forbidden403
    v-else-if="activePage === '403'"
    @back-home="activePage = 'panitia'"
  />

  <!-- Panel Panitia Prodi (Layar 4 Presensi & Layar 5 Hapus Event) -->
  <div v-else-if="activePage === 'panitia'" class="d-flex flex-column min-vh-100">
    <NavbarAdmin @logout="handleLogout" />
    <main class="d-flex flex-grow-1">
      <DashboardPanitia />
    </main>
  </div>

  <!-- Panel Superadmin (Layar 1 - 9) -->
  <div v-else class="d-flex flex-column min-vh-100">
    <NavbarAdmin @logout="handleLogout" />

    <div class="d-flex flex-column flex-lg-row flex-grow-1">
      <SidebarAdmin
        :active-menu="activeMenu"
        @select-menu="(menu) => (activeMenu = menu)"
      />

      <main class="d-flex flex-grow-1">
        <KelolaEvent v-if="activeMenu === 'event'" />
        <KelolaAkunPanitia v-else-if="activeMenu === 'panitia'" />
        <KelolaAkunUser v-else-if="activeMenu === 'user'" />
      </main>
    </div>
  </div>
</template>

<style>
body {
  margin: 0;
  background-color: #f6f8fc;
}
</style>