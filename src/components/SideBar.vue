<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import type { IconName } from './icons'
import { icons } from './icons'

type Item = { label: string; to: string; icon: IconName }

const upper: Item[] = [
  { label: 'All Files', to: '/all-files', icon: 'all' },
  { label: 'Recent', to: '/recent', icon: 'recent' },
  { label: 'Favorites', to: '/favorites', icon: 'favorites' },
  { label: 'Shared', to: '/shared', icon: 'shared' },
  { label: 'Tags', to: '/tags', icon: 'tags' },
]

const lower: Item[] = [
  { label: 'Settings', to: '/settings', icon: 'settings' },
  { label: 'Deleted Files', to: '/deleted-files', icon: 'deleted' },
]

const route = useRoute()
const isActive = (to: string) => computed(() => route.path === to)
</script>

<template>
  <aside class="sidebar">
    <div class="upper-sidebar">
      <RouterLink
        v-for="item in upper"
        :key="item.to"
        :to="item.to"
        class="nav-item"
        :class="{ active: isActive(item.to).value }"
      >
        <span class="icon" v-html="icons[item.icon]" aria-hidden="true" />
        <span>{{ item.label }}</span>
      </RouterLink>
    </div>

    <div class="lower-sidebar">
      <RouterLink
        v-for="item in lower"
        :key="item.to"
        :to="item.to"
        class="nav-item"
        :class="{ active: isActive(item.to).value }"
      >
        <span class="icon" v-html="icons[item.icon]" aria-hidden="true" />
        <span>{{ item.label }}</span>
      </RouterLink>

      <!-- Storage widget -->
      <div class="storage-box">
        <div class="storage-header">
          <span class="icon small" v-html="icons.storage" aria-hidden="true" />
          <span>Storage</span>
        </div>
        <div class="storage-bar">
          <div class="storage-used" style="width: 4.2%"></div>
        </div>
        <div class="storage-text">42 GB used from 256 GB</div>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.sidebar {
  position: absolute ;
  margin:80px 0 0 10px;
  height:650px;
  background: #ffffff;
  border-radius: 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 20px;
  box-sizing: border-box;
  z-index: 1000;
}

.upper-sidebar,
.lower-sidebar {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 10px;
  text-decoration: none;
  color: #374151;
  font-size: 16px;
  transition: all 0.2s ease;
}
.nav-item:hover { background: #f3f4f6; }
.nav-item.active {
  background: #eef2ff;
  color: #2a66ff;
  font-weight: 600;
}

.icon { width: 24px; height: 24px; display: inline-flex;}
.icon-item:hover {background-color: #f3f4f6; color:#2a66ff}
.icon.small { width: 20px; height: 20px; }
.icon-item .small:hover {background-color: #f3f4f6; color:#2a66ff}

.storage-box {
  border: 1px solid #9b9b9b;
  border-radius: 12px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 6px;
}
.storage-header {
  display: flex; align-items: center; gap: 8px; font-weight: 500; color: #374151;
}
.storage-bar {
  width: 100%; height: 6px; background: #ffffff; border-radius: 10px; overflow: hidden;
}
.storage-used { height: 100%; background: #4f46e5; border-radius: 10px; }
.storage-text { font-size: 14px; color: #6b7280; }

@media (max-width: 1024px) {
  .sidebar { width: 70px; padding: 8px; }
  .sidebar span:not(.icon) { display: none; }
  .icon, .icon.small { width: 24px; height: 24px; }
}
</style>
