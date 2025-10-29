<template>
  <div class="bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200/50">
    <!-- Browser Header -->
    <div class="bg-gradient-to-r from-slate-800 via-slate-900 to-slate-800 px-6 py-4">
      <div class="flex items-center justify-between flex-wrap gap-4">
        <!-- Browser Controls -->
        <div class="flex items-center gap-3">
          <div class="flex gap-2">
            <div class="w-3 h-3 rounded-full bg-red-500 shadow-lg shadow-red-500/50"></div>
            <div class="w-3 h-3 rounded-full bg-yellow-500 shadow-lg shadow-yellow-500/50"></div>
            <div class="w-3 h-3 rounded-full bg-green-500 shadow-lg shadow-green-500/50"></div>
          </div>
          <span class="text-gray-300 text-sm font-medium ml-2">Portfolio Preview</span>
          <div class="flex items-center gap-2 text-xs text-gray-400 ml-2">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            Live Preview
          </div>
        </div>

        <!-- Device Toggle -->
        <div class="flex bg-slate-700 rounded-lg p-1 shadow-inner">
          <button
            @click="device = 'mobile'"
            :class="[
              'px-3 py-1.5 rounded-md font-medium transition-all duration-200 text-xs flex items-center gap-1.5',
              device === 'mobile'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-gray-300 hover:text-white'
            ]"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
            Mobile
          </button>

          <button
            @click="device = 'tablet'"
            :class="[
              'px-3 py-1.5 rounded-md font-medium transition-all duration-200 text-xs flex items-center gap-1.5',
              device === 'tablet'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-gray-300 hover:text-white'
            ]"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
            Tablet
          </button>

          <button
            @click="device = 'desktop'"
            :class="[
              'px-3 py-1.5 rounded-md font-medium transition-all duration-200 text-xs flex items-center gap-1.5',
              device === 'desktop'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-gray-300 hover:text-white'
            ]"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Desktop
          </button>
        </div>
      </div>
    </div>

    <!-- Preview Container -->
    <div class="bg-gray-100 flex items-start justify-center p-8" :style="{ minHeight: maxHeight }">
      <div
        class="bg-white shadow-2xl transition-all duration-300 overflow-hidden"
        :class="{
          'rounded-3xl border-8 border-gray-900': device === 'mobile',
          'rounded-2xl border-4 border-gray-800': device === 'tablet',
          'rounded-lg': device === 'desktop'
        }"
        :style="deviceStyle"
      >
        <div class="overflow-y-auto" :style="{ maxHeight: scrollHeight }">
          <slot />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  maxHeight?: string
}>()

const device = ref<'mobile' | 'tablet' | 'desktop'>('desktop')

const deviceStyle = computed(() => {
  switch (device.value) {
    case 'mobile':
      return {
        width: '375px',
        maxWidth: '100%'
      }
    case 'tablet':
      return {
        width: '768px',
        maxWidth: '100%'
      }
    case 'desktop':
      return {
        width: '100%',
        maxWidth: '100%'
      }
  }
})

const scrollHeight = computed(() => {
  switch (device.value) {
    case 'mobile':
      return '667px'
    case 'tablet':
      return '1024px'
    case 'desktop':
      return '80vh'
  }
})
</script>
