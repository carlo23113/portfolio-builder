<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
    <!-- Header -->
    <header class="bg-white/80 backdrop-blur-xl border-b border-gray-200/50 sticky top-0 z-50 shadow-sm">
      <div class="container mx-auto px-6 py-4">
        <div class="flex items-center justify-between flex-wrap gap-4">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
              <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1H5a1 1 0 01-1-1v-3zM14 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1h-4a1 1 0 01-1-1v-3z" />
              </svg>
            </div>
            <div>
              <h1 class="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">Portfolio Builder</h1>
              <p class="text-xs text-gray-500">Create stunning portfolios in minutes</p>
            </div>
          </div>

          <div class="flex gap-2 flex-wrap">
            <div class="flex bg-gray-100 rounded-xl p-1 shadow-inner">
              <button
                @click="showView = 'editor'"
                :class="[
                  'px-4 py-2 rounded-lg font-medium transition-all duration-200',
                  showView === 'editor'
                    ? 'bg-white text-blue-600 shadow-md'
                    : 'text-gray-600 hover:text-gray-900'
                ]"
              >
                <span class="flex items-center gap-2">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  Editor
                </span>
              </button>

              <button
                @click="showView = 'preview'"
                :class="[
                  'px-4 py-2 rounded-lg font-medium transition-all duration-200',
                  showView === 'preview'
                    ? 'bg-white text-blue-600 shadow-md'
                    : 'text-gray-600 hover:text-gray-900'
                ]"
              >
                <span class="flex items-center gap-2">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  Preview
                </span>
              </button>

              <button
                @click="showView = 'split'"
                :class="[
                  'px-4 py-2 rounded-lg font-medium transition-all duration-200',
                  showView === 'split'
                    ? 'bg-white text-blue-600 shadow-md'
                    : 'text-gray-600 hover:text-gray-900'
                ]"
              >
                <span class="flex items-center gap-2">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 4H5a2 2 0 00-2 2v14a2 2 0 002 2h4m0-18v18m0-18h6a2 2 0 012 2v14a2 2 0 01-2 2h-6" />
                  </svg>
                  Split
                </span>
              </button>
            </div>

            <div class="relative">
              <button
                @click="showExportMenu = !showExportMenu"
                class="px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl font-medium hover:shadow-lg hover:scale-105 transition-all duration-200 flex items-center gap-2"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Export
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <!-- Export Dropdown Menu -->
              <div
                v-if="showExportMenu"
                class="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden z-50"
              >
                <button
                  @click="exportData(); showExportMenu = false"
                  class="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors flex items-center gap-3"
                >
                  <svg class="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <div>
                    <div class="font-semibold text-gray-900">Export JSON</div>
                    <div class="text-xs text-gray-500">Portfolio data only</div>
                  </div>
                </button>
                <button
                  @click="exportHTML(); showExportMenu = false"
                  class="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors flex items-center gap-3 border-t border-gray-100"
                >
                  <svg class="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                  <div>
                    <div class="font-semibold text-gray-900">Export HTML</div>
                    <div class="text-xs text-gray-500">Complete website files</div>
                  </div>
                </button>
              </div>
            </div>

            <button
              @click="showImport = true"
              class="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-xl font-medium hover:shadow-lg hover:scale-105 transition-all duration-200 flex items-center gap-2"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
              </svg>
              Import
            </button>
          </div>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <div class="container mx-auto px-6 py-8">
      <div
        :class="[
          'grid gap-8',
          showView === 'split' ? 'lg:grid-cols-2' : 'grid-cols-1'
        ]"
      >
        <!-- Editor Panel -->
        <div
          v-show="showView === 'editor' || showView === 'split'"
          class="space-y-6"
        >
          <div class="bg-gradient-to-br from-white to-blue-50/30 rounded-2xl shadow-xl border border-blue-100/50 p-8 backdrop-blur-sm">
            <div class="flex items-center gap-3 mb-4">
              <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <h2 class="text-3xl font-bold bg-gradient-to-r from-gray-900 to-blue-600 bg-clip-text text-transparent">Build Your Portfolio</h2>
                <p class="text-gray-600 mt-1">
                  Customize each section and see live changes
                </p>
              </div>
            </div>
          </div>

          <BuilderHeroBuilder />
          <BuilderAboutBuilder />
          <BuilderProjectsBuilder />
          <BuilderSkillsBuilder />
          <BuilderContactBuilder />
          <BuilderThemeBuilder />
        </div>

        <!-- Preview Panel -->
        <div
          v-show="showView === 'preview' || showView === 'split'"
          :class="showView === 'split' ? 'lg:sticky lg:top-24 lg:h-[calc(100vh-7rem)] lg:overflow-y-auto' : ''"
        >
          <DevicePreview :max-height="showView === 'preview' ? '80vh' : 'none'">
            <PreviewHeroPreview :hero="portfolio.hero" :theme="portfolio.theme" />
            <PreviewAboutPreview :about="portfolio.about" :theme="portfolio.theme" />
            <PreviewProjectsPreview :projects="portfolio.projects" :theme="portfolio.theme" />
            <PreviewSkillsPreview :skills="portfolio.skills" :theme="portfolio.theme" />
            <PreviewContactPreview :contact="portfolio.contact" :theme="portfolio.theme" />
          </DevicePreview>
        </div>
      </div>
    </div>

    <!-- Import Modal -->
    <div
      v-if="showImport"
      class="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200"
      @click.self="showImport = false"
    >
      <div class="bg-white rounded-2xl p-8 max-w-2xl w-full shadow-2xl border border-gray-200 transform transition-all">
        <div class="flex items-center gap-3 mb-6">
          <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center shadow-lg">
            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
            </svg>
          </div>
          <div>
            <h3 class="text-2xl font-bold text-gray-900">Import Portfolio Data</h3>
            <p class="text-sm text-gray-500">Paste your exported JSON data below</p>
          </div>
        </div>
        <textarea
          v-model="importJson"
          class="w-full h-64 px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent font-mono text-sm transition-all resize-none"
          placeholder="Paste your portfolio JSON here..."
        />
        <div class="flex gap-3 mt-6">
          <button
            @click="importData"
            class="flex-1 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-xl font-medium hover:shadow-lg hover:scale-105 transition-all duration-200"
          >
            Import Data
          </button>
          <button
            @click="showImport = false"
            class="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-all duration-200"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { portfolio, exportPortfolio, importPortfolio } = usePortfolio()
const { downloadAsZip } = useExportHTML()

const showView = ref<'editor' | 'preview' | 'split'>('split')
const showImport = ref(false)
const showExportMenu = ref(false)
const importJson = ref('')

const exportData = () => {
  const data = exportPortfolio()
  const blob = new Blob([data], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'portfolio-data.json'
  a.click()
  URL.revokeObjectURL(url)
}

const exportHTML = async () => {
  const success = await downloadAsZip(portfolio.value)
  if (success) {
    alert('Portfolio files downloaded successfully!\n\nYou now have:\n\n1. portfolio.html - Single file with embedded CSS/JS (easiest to share)\n2. index.html + styles.css + script.js - Separate files (for hosting)\n\nOpen portfolio.html in a browser to view your portfolio immediately!')
  } else {
    alert('Failed to export portfolio. Please try again.')
  }
}

const importData = () => {
  importPortfolio(importJson.value)
  showImport.value = false
  importJson.value = ''
}

// Close export menu when clicking outside
onMounted(() => {
  if (process.client) {
    document.addEventListener('click', (e) => {
      const target = e.target as HTMLElement
      if (!target.closest('.relative')) {
        showExportMenu.value = false
      }
    })
  }
})

useHead({
  link: [
    {
      rel: 'stylesheet',
      href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Roboto:wght@300;400;500;700;900&family=Open+Sans:wght@300;400;600;700;800&family=Poppins:wght@300;400;500;600;700;800;900&family=Montserrat:wght@300;400;500;600;700;800;900&family=Playfair+Display:wght@400;500;600;700;800;900&display=swap'
    }
  ]
})
</script>
