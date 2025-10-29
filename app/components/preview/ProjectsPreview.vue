<template>
  <section
    :style="sectionStyle"
    class="py-24 px-4 relative overflow-hidden"
    id="projects"
  >
    <!-- Enhanced background decoration -->
    <div class="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none animate-pulse" :style="{ backgroundColor: theme.primaryColor, animationDuration: '5s' }"></div>
    <div class="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-10 blur-3xl pointer-events-none" :style="{ backgroundColor: theme.accentColor }"></div>

    <div class="container mx-auto max-w-7xl relative z-10">
      <div class="text-center mb-16 animate-slide-up">
        <div class="inline-block mb-4">
          <span class="px-4 py-2 rounded-full text-sm font-semibold" :style="badgeStyle">
            Portfolio
          </span>
        </div>
        <h2
          class="text-5xl md:text-6xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r"
          :style="{
            backgroundImage: `linear-gradient(to right, ${theme.primaryColor}, ${theme.accentColor})`
          }"
        >
          Projects
        </h2>
        <p :class="theme.darkMode ? 'text-gray-400' : 'text-gray-600'" class="text-lg">
          Check out some of my recent work
        </p>
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div
          v-for="(project, index) in projects"
          :key="project.id"
          class="group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 animate-scale-in"
          :style="{ ...cardStyle, animationDelay: `${index * 0.1}s` }"
        >
          <div class="relative overflow-hidden">
            <div v-if="project.image" class="h-48 overflow-hidden relative">
              <!-- Gradient overlay -->
              <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>

              <img
                :src="project.image"
                :alt="project.title"
                class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              <!-- Floating action buttons -->
              <div class="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 z-20 translate-y-2 group-hover:translate-y-0">
                <a
                  v-if="project.liveUrl"
                  :href="project.liveUrl"
                  target="_blank"
                  class="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                  :style="{ color: theme.primaryColor }"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
                <a
                  v-if="project.githubUrl"
                  :href="project.githubUrl"
                  target="_blank"
                  class="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                  :style="{ color: theme.primaryColor }"
                >
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                </a>
              </div>
            </div>
            <div v-else class="h-48 flex items-center justify-center relative"
              :style="{ backgroundColor: theme.darkMode ? '#1a1a1a' : '#f3f4f6' }">
              <div class="text-center">
                <svg class="w-16 h-16 mx-auto mb-2 opacity-20" :class="theme.darkMode ? 'text-gray-600' : 'text-gray-400'" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span :class="theme.darkMode ? 'text-gray-500' : 'text-gray-400'" class="text-sm">No image</span>
              </div>
            </div>
          </div>

          <div class="p-6">
            <h3
              class="text-2xl font-bold mb-3 group-hover:text-opacity-90 transition-all"
              :style="{ color: theme.secondaryColor }"
            >
              {{ project.title }}
            </h3>

            <p
              class="mb-4 text-sm leading-relaxed"
              :style="{ color: theme.darkMode ? '#d1d5db' : '#6b7280' }"
            >
              {{ project.description }}
            </p>

            <div class="flex flex-wrap gap-2 mb-6">
              <span
                v-for="tech in project.technologies"
                :key="tech"
                class="px-3 py-1.5 text-xs font-medium rounded-full transition-all duration-300 hover:scale-105"
                :style="techStyle"
              >
                {{ tech }}
              </span>
            </div>

            <div class="flex gap-4 pt-4 border-t" :style="{ borderColor: theme.darkMode ? '#2a2a2a' : '#e5e7eb' }">
              <a
                v-if="project.liveUrl"
                :href="project.liveUrl"
                target="_blank"
                class="flex items-center gap-2 text-sm font-semibold transition-all duration-300 hover:gap-3"
                :style="{ color: theme.primaryColor }"
              >
                <span>Live Demo</span>
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
              <a
                v-if="project.githubUrl"
                :href="project.githubUrl"
                target="_blank"
                class="flex items-center gap-2 text-sm font-semibold transition-all duration-300 hover:gap-3"
                :style="{ color: theme.primaryColor }"
              >
                <span>Source</span>
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { Project, ThemeConfig } from '~/types/portfolio'

const props = defineProps<{
  projects: Project[]
  theme: ThemeConfig
}>()

const sectionStyle = computed(() => ({
  backgroundColor: props.theme.sectionBackgrounds?.projects || (props.theme.darkMode ? '#1a1a1a' : '#ffffff'),
  fontFamily: props.theme.fontFamily
}))

const cardStyle = computed(() => ({
  backgroundColor: props.theme.darkMode ? '#262626' : '#ffffff',
}))

const techStyle = computed(() => ({
  backgroundColor: props.theme.primaryColor + '20',
  color: props.theme.primaryColor
}))

const badgeStyle = computed(() => ({
  backgroundColor: props.theme.primaryColor + '20',
  color: props.theme.primaryColor
}))
</script>
