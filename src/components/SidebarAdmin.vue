<script setup>
defineProps({
  activeMenu: {
    type: String,
    default: 'user'
  }
});

const emit = defineEmits(['select-menu']);

const menus = [
  { id: 'event', label: 'Kelola Event' },
  { id: 'panitia', label: 'Kelola Akun Panitia' },
  { id: 'user', label: 'Kelola Akun User' }
];
</script>

<template>
  <aside class="sidebar-admin border-end">
    <div class="p-4">
      <p class="sidebar-heading text-uppercase fw-bold mb-3">
        Panel Superadmin
      </p>
      <ul class="nav flex-column gap-1">
        <li v-for="menu in menus" :key="menu.id" class="nav-item">
          <button
            type="button"
            class="nav-link w-100 text-start px-3 py-2 border-0"
            :class="{ active: activeMenu === menu.id }"
            @click="emit('select-menu', menu.id)"
          >
            {{ menu.label }}
          </button>
        </li>
      </ul>
    </div>
  </aside>
</template>

<style scoped>
.sidebar-admin {
  width: 240px;
  min-width: 240px;
  background-color: #f4f6fa;
}

.sidebar-heading {
  font-size: 0.72rem;
  letter-spacing: 0.06em;
  color: #64748b;
}

.nav-link {
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 500;
  color: #64748b;
  background-color: transparent;
  transition: all 0.2s ease;
}

.nav-link:hover {
  background-color: #e5eeff;
  color: rgb(0, 0, 95);
}

.nav-link.active {
  background-color: #e5eeff;
  color: rgb(0, 0, 95);
  font-weight: 700;
}

@media (max-width: 991.98px) {
  .sidebar-admin {
    width: 100%;
    min-width: 100%;
    border-end: none !important;
    border-bottom: 1px solid #dee2e6;
  }
}
</style>