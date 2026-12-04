<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'
import NavbarAdmin from './components/NavbarAdmin.vue'
import SidebarAdmin from './components/SidebarAdmin.vue'

const route = useRoute()
const router = useRouter()

const isAdmin = computed(() => route.path.startsWith('/admin'))
const isPanitia = computed(() => route.path.startsWith('/panitia'))

const activeMenu = computed(() => {
  if (route.path === '/admin/panitia') return 'panitia'
  if (route.path === '/admin/user') return 'user'
  return 'event'
})

function pindahMenuAdmin(menu) {
  if (menu === 'panitia') router.push('/admin/panitia')
  else if (menu === 'user') router.push('/admin/user')
  else router.push('/admin')
}

function toggleRole() {
  router.push(isAdmin.value ? '/panitia' : '/admin')
}

function handleLogout() {
  router.push('/masuk')
}
</script>

<template>
  <!-- Layout Panel Panitia (Punya Bagas) -->
  <div v-if="isPanitia" class="d-flex flex-column min-vh-100">
    <NavbarAdmin role="panitia" @switch-role="toggleRole" @logout="handleLogout" />
    <main class="d-flex flex-grow-1">
      <RouterView />
    </main>
  </div>

  <!-- Layout Panel Superadmin (Punya Bagas) -->
  <div v-else-if="isAdmin" class="d-flex flex-column min-vh-100">
    <NavbarAdmin role="superadmin" @switch-role="toggleRole" @logout="handleLogout" />
    <div class="d-flex flex-column flex-lg-row flex-grow-1">
      <SidebarAdmin :active-menu="activeMenu" @select-menu="pindahMenuAdmin" />
      <main class="d-flex flex-grow-1">
        <RouterView />
      </main>
    </div>
  </div>

  <!-- Layout Halaman User / Publik (Sesuai App.vue punyamu) -->
  <div v-else class="d-flex flex-column min-vh-100">
    <Navbar v-if="!route.meta.tanpaNavbar" />

    <main class="flex-grow-1">
      <RouterView
        @back-home="router.push('/')"
        @search-suggestion="router.push('/')"
      />
    </main>

    <Footer v-if="!route.meta.tanpaFooter" />
  </div>
</template>