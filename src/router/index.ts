import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'


const AllFilesView = () => import('../views/AllFilesView.vue')
const RecentView = () => import('../views/RecentView.vue')
const FavoritesView = () => import('../views/FavoritesView.vue')
const SharedView = () => import('../views/SharedView.vue')
const TagsView = () => import('../views/TagsView.vue')
const SettingsView = () => import('../views/SettingsView.vue')
const DeletedFilesView = () => import('../views/DeletedFilesView.vue')

const routes: RouteRecordRaw[] = [
  { path: '/', redirect: '/all-files' },
  { path: '/all-files', name: 'AllFiles', component: AllFilesView },
  { path: '/recent', name: 'Recent', component: RecentView },
  { path: '/favorites', name: 'Favorites', component: FavoritesView },
  { path: '/shared', name: 'Shared', component: SharedView },
  { path: '/tags', name: 'Tags', component: TagsView },
  { path: '/settings', name: 'Settings', component: SettingsView },
  { path: '/deleted-files', name: 'DeletedFiles', component: DeletedFilesView },
]

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})
