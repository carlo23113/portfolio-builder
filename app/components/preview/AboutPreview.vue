<template>
  <section
    :style="sectionStyle"
    class="py-24 px-4 relative overflow-hidden"
  >
    <!-- Background decoration -->
    <div class="absolute top-20 left-0 w-72 h-72 rounded-full opacity-10 blur-3xl pointer-events-none" :style="{ backgroundColor: theme.accentColor }"></div>
    <div class="absolute bottom-20 right-0 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none" :style="{ backgroundColor: theme.primaryColor }"></div>

    <div class="container mx-auto max-w-6xl relative z-10">
      <div class="text-center mb-16 animate-slide-up">
        <div class="inline-block mb-4">
          <span class="px-4 py-2 rounded-full text-sm font-semibold" :style="badgeStyle">
            About
          </span>
        </div>
        <h2
          class="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r"
          :style="{
            backgroundImage: `linear-gradient(to right, ${theme.primaryColor}, ${theme.accentColor})`
          }"
        >
          {{ about.title }}
        </h2>
      </div>

      <div class="grid md:grid-cols-2 gap-12 items-center">
        <div v-if="about.image" class="order-2 md:order-1 animate-slide-in-left">
          <div class="relative group">
            <div class="absolute -inset-2 rounded-2xl opacity-30 blur-xl transition-all duration-300 group-hover:opacity-50"
              :style="{ backgroundColor: theme.primaryColor }"></div>
            <img
              :src="about.image"
              :alt="about.title"
              class="relative w-full rounded-2xl shadow-2xl object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        </div>

        <div :class="{ 'md:col-span-2': !about.image, 'order-1 md:order-2': about.image }" class="animate-slide-in-right">
          <div class="space-y-6">
            <p
              class="text-lg md:text-xl leading-relaxed whitespace-pre-wrap"
              :style="{ color: theme.darkMode ? '#d1d5db' : '#4b5563' }"
            >
              {{ about.description }}
            </p>

            <!-- Stats/Highlights -->
            <div class="grid grid-cols-2 md:grid-cols-3 gap-6 pt-8">
              <div class="text-center p-6 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg"
                :style="cardStyle">
                <div class="text-3xl md:text-4xl font-bold mb-2" :style="{ color: theme.primaryColor }">5+</div>
                <div class="text-sm" :class="theme.darkMode ? 'text-gray-400' : 'text-gray-600'">Years Experience</div>
              </div>
              <div class="text-center p-6 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg"
                :style="cardStyle">
                <div class="text-3xl md:text-4xl font-bold mb-2" :style="{ color: theme.primaryColor }">50+</div>
                <div class="text-sm" :class="theme.darkMode ? 'text-gray-400' : 'text-gray-600'">Projects Done</div>
              </div>
              <div class="text-center p-6 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg"
                :style="cardStyle">
                <div class="text-3xl md:text-4xl font-bold mb-2" :style="{ color: theme.primaryColor }">100%</div>
                <div class="text-sm" :class="theme.darkMode ? 'text-gray-400' : 'text-gray-600'">Client Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { AboutSection, ThemeConfig } from '~/types/portfolio'

const props = defineProps<{
  about: AboutSection
  theme: ThemeConfig
}>()

const sectionStyle = computed(() => ({
  backgroundColor: props.theme.sectionBackgrounds?.about || (props.theme.darkMode ? '#0f0f0f' : '#f9fafb'),
  fontFamily: props.theme.fontFamily
}))

const badgeStyle = computed(() => ({
  backgroundColor: props.theme.primaryColor + '20',
  color: props.theme.primaryColor
}))

const cardStyle = computed(() => ({
  backgroundColor: props.theme.darkMode ? '#1a1a1a' : '#ffffff',
  border: `1px solid ${props.theme.darkMode ? '#2a2a2a' : '#e5e7eb'}`
}))
</script>
