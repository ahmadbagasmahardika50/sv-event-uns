<script setup>
import { ref } from 'vue'
import NavbarAdmin from './components/NavbarAdmin.vue'
import SidebarAdmin from './components/SidebarAdmin.vue'
import DashboardPanitia from './components/DashboardPanitia.vue'
import KelolaEvent from './components/KelolaEvent.vue'
import KelolaAkunPanitia from './components/KelolaAkunPanitia.vue'
import KelolaAkunUser from './components/KelolaAkunUser.vue'
import NotFound404 from './components/NotFound404.vue'
import Forbidden403 from './components/Forbidden403.vue'

// Pilihan mode: 'superadmin' | 'panitia' | '404' | '403'
const activePage = ref('superadmin')
const activeMenu = ref('event')

function handleLogout() {
  // Nanti saat digabung ke Vue Router temanmu, ganti baris ini menjadi:
  // router.push('/masuk')
  activePage.value = '403'
}
</script>

<template>
  <NotFound404
    v-if="activePage === '404'"
    @back-home="activePage = 'superadmin'"
    @search-suggestion="activePage = 'superadmin'"
  />

  <Forbidden403
    v-else-if="activePage === '403'"
    @back-home="activePage = 'superadmin'"
  />

  <!-- Panel Panitia Prodi -->
  <div v-else-if="activePage === 'panitia'" class="d-flex flex-column min-vh-100">
    <NavbarAdmin role="panitia" @logout="handleLogout" />
    <main class="d-flex flex-grow-1">
      <DashboardPanitia />
    </main>
  </div>

  <!-- Panel Superadmin -->
  <div v-else class="d-flex flex-column min-vh-100">
    <NavbarAdmin role="superadmin" @logout="handleLogout" />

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