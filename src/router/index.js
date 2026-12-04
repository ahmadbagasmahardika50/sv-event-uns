import { createRouter, createWebHistory } from 'vue-router'

// === Halaman User (Punyamu) ===
import Beranda1 from '../components/Beranda1.vue'
import Daftar from '../components/Daftar.vue'
import Masuk from '../components/Masuk.vue'
import Sandi from '../components/Sandi.vue'
import PengaturanAkun from '../components/PengaturanAkun.vue'
import DetailEvent from '../components/DetailEvent.vue'
import HalamanTiket from '../components/HalamanTiket.vue'
import LihatDetailTiket from '../components/LihatDetailTiket.vue'

// === Halaman Panitia, Superadmin & Error (Punya Bagas) ===
import DashboardPanitia from '../components/DashboardPanitia.vue'
import KelolaEvent from '../components/KelolaEvent.vue'
import KelolaAkunPanitia from '../components/KelolaAkunPanitia.vue'
import KelolaAkunUser from '../components/KelolaAkunUser.vue'
import Forbidden403 from '../components/Forbidden403.vue'
import NotFound404 from '../components/NotFound404.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    // Rute User
    { path: '/', name: 'beranda', component: Beranda1 },
    { path: '/masuk', name: 'masuk', component: Masuk, meta: { tanpaNavbar: true, tanpaFooter: true } },
    { path: '/daftar', name: 'daftar', component: Daftar, meta: { tanpaNavbar: true, tanpaFooter: true } },
    { path: '/sandi', name: 'sandi', component: Sandi, meta: { tanpaNavbar: true, tanpaFooter: true } },
    { path: '/pengaturanakun', name: 'pengaturanakun', component: PengaturanAkun, meta: { tanpaNavbar: true } },
    { path: '/detailevent/:id', name: 'detailevent', component: DetailEvent },
    { path: '/tiketsaya', name: 'tiketsaya', component: HalamanTiket },
    { path: '/detailtiket/:id', name: 'detailtiket', component: LihatDetailTiket },

    // Rute Panel Panitia & Superadmin
    { path: '/panitia', name: 'panitia', component: DashboardPanitia, meta: { tanpaNavbar: true, tanpaFooter: true } },
    { path: '/admin', name: 'admin-event', component: KelolaEvent, meta: { tanpaNavbar: true, tanpaFooter: true } },
    { path: '/admin/panitia', name: 'admin-panitia', component: KelolaAkunPanitia, meta: { tanpaNavbar: true, tanpaFooter: true } },
    { path: '/admin/user', name: 'admin-user', component: KelolaAkunUser, meta: { tanpaNavbar: true, tanpaFooter: true } },

    // Rute Halaman Status / Error
    { path: '/403', name: 'forbidden', component: Forbidden403, meta: { tanpaNavbar: true, tanpaFooter: true } },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFound404, meta: { tanpaNavbar: true, tanpaFooter: true } }
  ]
})

export default router