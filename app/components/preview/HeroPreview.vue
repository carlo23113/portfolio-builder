<template>
  <section
    :style="sectionStyle"
    class="min-h-screen flex items-center justify-center px-4 py-20 relative overflow-hidden"
  >
    <!-- Enhanced decorative background elements -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div class="absolute -top-40 -right-40 w-96 h-96 rounded-full opacity-20 blur-3xl animate-pulse" :style="{ backgroundColor: theme.primaryColor, animationDuration: '4s' }"></div>
      <div class="absolute -bottom-40 -left-40 w-96 h-96 rounded-full opacity-20 blur-3xl animate-pulse" :style="{ backgroundColor: theme.accentColor, animationDuration: '6s' }"></div>
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-5 blur-3xl" :style="{ backgroundColor: theme.primaryColor }"></div>
    </div>

    <!-- Animated particles -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div v-for="i in 20" :key="i"
        class="absolute w-1 h-1 rounded-full opacity-30 animate-float"
        :style="{
          backgroundColor: theme.primaryColor,
          left: Math.random() * 100 + '%',
          top: Math.random() * 100 + '%',
          animationDelay: Math.random() * 5 + 's',
          animationDuration: (10 + Math.random() * 10) + 's'
        }"
      ></div>
    </div>

    <div class="container mx-auto max-w-6xl relative z-10">
      <div class="grid md:grid-cols-2 gap-12 items-center">
        <div class="space-y-8 text-center md:text-left">
          <div class="space-y-6">
            <div class="animate-slide-up">
              <div class="inline-block mb-4">
                <span class="px-4 py-2 rounded-full text-sm font-semibold" :style="badgeStyle">
                  👋 Welcome
                </span>
              </div>
              <h1 class="text-5xl md:text-7xl font-bold leading-tight tracking-tight bg-clip-text text-transparent bg-gradient-to-r"
                :style="{
                  backgroundImage: `linear-gradient(to right, ${theme.secondaryColor}, ${theme.primaryColor})`
                }">
                {{ hero.name }}
              </h1>
            </div>
            <h2 class="text-3xl md:text-5xl font-semibold animate-slide-up"
              :style="{ color: theme.primaryColor, animationDelay: '0.1s' }">
              {{ hero.title }}
            </h2>
            <p class="text-xl md:text-2xl leading-relaxed animate-slide-up"
              :class="theme.darkMode ? 'text-gray-300' : 'text-gray-600'"
              :style="{ animationDelay: '0.2s' }">
              {{ hero.subtitle }}
            </p>
          </div>
          <div class="pt-4 animate-slide-up" :style="{ animationDelay: '0.3s' }">
            <a
              :href="hero.cta.link"
              :style="ctaStyle"
              class="group inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-white shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-1 relative overflow-hidden"
            >
              <span class="relative z-10">{{ hero.cta.text }}</span>
              <svg class="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
              <span class="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></span>
            </a>
          </div>
          <!-- Social Quick Links -->
          <div class="flex gap-4 justify-center md:justify-start animate-slide-up" :style="{ animationDelay: '0.4s' }">
            <a href="#" class="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:-translate-y-1"
              :style="socialIconStyle">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
            <a href="#" class="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:-translate-y-1"
              :style="socialIconStyle">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
          </div>
        </div>

        <div class="flex justify-center animate-slide-up" :style="{ animationDelay: '0.2s' }">
          <div v-if="hero.image" class="relative group">
            <!-- Enhanced decorative elements -->
            <div class="absolute -inset-4 rounded-full opacity-30 blur-2xl transition-all duration-500 group-hover:opacity-50 group-hover:scale-110 animate-pulse"
              :style="{ backgroundColor: theme.primaryColor, animationDuration: '3s' }"></div>
            <div class="absolute -inset-8 rounded-full opacity-20 blur-3xl"
              :style="{ backgroundColor: theme.accentColor }"></div>

            <!-- Rotating border -->
            <div class="absolute -inset-1 rounded-full bg-gradient-to-r opacity-75 blur-sm animate-spin-slow"
              :style="{
                backgroundImage: `linear-gradient(to right, ${theme.primaryColor}, ${theme.accentColor}, ${theme.primaryColor})`
              }"></div>

            <img
              :src="hero.image"
              :alt="hero.name"
              class="relative w-64 h-64 md:w-96 md:h-96 rounded-full object-cover shadow-2xl ring-4 ring-white ring-opacity-50 transition-all duration-500 group-hover:scale-105"
            />
          </div>
          <div v-else class="relative group">
            <!-- Decorative rings for placeholder -->
            <div class="absolute -inset-4 rounded-full opacity-20 blur-2xl transition-all duration-500 group-hover:scale-110"
              :style="{ backgroundColor: theme.primaryColor }"></div>

            <div class="relative w-64 h-64 md:w-96 md:h-96 rounded-full flex items-center justify-center ring-4 ring-opacity-20 transition-all duration-500 group-hover:scale-105"
              :class="theme.darkMode ? 'ring-gray-700' : 'ring-gray-300'"
              :style="{
                backgroundColor: theme.darkMode ? '#2a2a2a' : '#f3f4f6'
              }">
              <div class="text-center">
                <svg class="w-20 h-20 mx-auto mb-3 opacity-40 transition-all duration-300 group-hover:opacity-60"
                  :class="theme.darkMode ? 'text-gray-600' : 'text-gray-300'"
                  fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span :class="theme.darkMode ? 'text-gray-500' : 'text-gray-400'" class="text-sm">Add profile image</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Scroll indicator -->
      <div class="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg class="w-6 h-6 opacity-50" :style="{ color: theme.primaryColor }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { HeroSection, ThemeConfig } from '~/types/portfolio'

const props = defineProps<{
  hero: HeroSection
  theme: ThemeConfig
}>()

const sectionStyle = computed(() => ({
  backgroundColor: props.theme.sectionBackgrounds?.hero || (props.theme.darkMode ? '#1a1a1a' : '#ffffff'),
  fontFamily: props.theme.fontFamily
}))

const ctaStyle = computed(() => ({
  backgroundColor: props.theme.primaryColor
}))

const badgeStyle = computed(() => ({
  backgroundColor: props.theme.primaryColor + '20',
  color: props.theme.primaryColor
}))

const socialIconStyle = computed(() => ({
  backgroundColor: props.theme.darkMode ? '#2a2a2a' : '#f3f4f6',
  color: props.theme.primaryColor
}))
</script>
