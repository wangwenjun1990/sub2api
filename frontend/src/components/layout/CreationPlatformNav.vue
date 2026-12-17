<template>
  <div
    v-if="CREATION_PLATFORM_URL && (authStore.isAdmin || !appStore.backendModeEnabled)"
    class="sidebar-section"
  >
    <div
      class="sidebar-section-title flex min-h-5 items-center overflow-hidden whitespace-nowrap"
      :aria-hidden="appStore.sidebarCollapsed ? 'true' : 'false'"
    >
      <span
        v-if="!appStore.sidebarCollapsed"
        class="truncate"
      >{{ t('nav.creationSection') }}</span>
      <span v-else class="h-px w-full bg-gray-200 dark:bg-gray-700" />
    </div>
    <a
      :href="CREATION_PLATFORM_URL"
      target="_blank"
      rel="noopener noreferrer"
      class="sidebar-link mb-1"
      :class="{ '!gap-0 !px-3.5': appStore.sidebarCollapsed }"
      :title="appStore.sidebarCollapsed ? t('nav.creationPlatform') : undefined"
      @click="appStore.setMobileOpen(false)"
    >
      <Icon name="play" class="h-5 w-5 flex-shrink-0" />
      <span
        class="flex min-w-0 flex-1 items-center justify-between gap-2 overflow-hidden whitespace-nowrap transition-all duration-200"
        :class="appStore.sidebarCollapsed ? 'pointer-events-none max-w-0 opacity-0' : 'max-w-48 opacity-100'"
        :aria-hidden="appStore.sidebarCollapsed ? 'true' : 'false'"
      >
        <span class="min-w-0 truncate">{{ t('nav.creationPlatform') }}</span>
        <Icon name="externalLink" size="sm" class="flex-shrink-0 opacity-50" />
      </span>
    </a>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import Icon from '@/components/icons/Icon.vue'
import { CREATION_PLATFORM_URL } from '@/constants/creationPlatform'
import { useAppStore, useAuthStore } from '@/stores'

const { t } = useI18n()
const appStore = useAppStore()
const authStore = useAuthStore()
</script>
