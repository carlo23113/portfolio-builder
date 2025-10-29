<template>
  <section
    :style="sectionStyle"
    class="py-24 px-4 relative overflow-hidden"
  >
    <!-- Background decoration -->
    <div class="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none animate-pulse"
      :style="{ backgroundColor: theme.primaryColor, animationDuration: '4s' }"></div>

    <div class="container mx-auto max-w-5xl relative z-10">
      <div class="text-center mb-16 animate-slide-up">
        <div class="inline-block mb-4">
          <span class="px-4 py-2 rounded-full text-sm font-semibold" :style="badgeStyle">
            Get In Touch
          </span>
        </div>
        <h2
          class="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r"
          :style="{
            backgroundImage: `linear-gradient(to right, ${theme.primaryColor}, ${theme.accentColor})`
          }"
        >
          {{ contact.title }}
        </h2>
        <p :class="theme.darkMode ? 'text-gray-400' : 'text-gray-600'" class="text-lg">
          Let's work together on your next project
        </p>
      </div>

      <div class="space-y-12">
        <!-- Contact Info Cards -->
        <div class="grid md:grid-cols-2 gap-6 animate-scale-in" style="animation-delay: 0.1s">
          <!-- Email Card -->
          <a
            :href="'mailto:' + contact.email"
            class="group p-8 rounded-2xl transition-all duration-300 hover:shadow-2xl hover:scale-105"
            :style="cardStyle"
          >
            <div class="flex items-start gap-4">
              <div class="w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                :style="iconBgStyle">
                <svg class="w-7 h-7" :style="{ color: theme.primaryColor }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div class="flex-1">
                <div class="text-sm font-semibold mb-1" :class="theme.darkMode ? 'text-gray-400' : 'text-gray-600'">Email</div>
                <div class="text-xl font-bold break-all" :style="{ color: theme.primaryColor }">
                  {{ contact.email }}
                </div>
              </div>
            </div>
          </a>

          <!-- Phone Card -->
          <a
            v-if="contact.phone"
            :href="'tel:' + contact.phone"
            class="group p-8 rounded-2xl transition-all duration-300 hover:shadow-2xl hover:scale-105"
            :style="cardStyle"
          >
            <div class="flex items-start gap-4">
              <div class="w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                :style="iconBgStyle">
                <svg class="w-7 h-7" :style="{ color: theme.primaryColor }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div class="flex-1">
                <div class="text-sm font-semibold mb-1" :class="theme.darkMode ? 'text-gray-400' : 'text-gray-600'">Phone</div>
                <div class="text-xl font-bold" :style="{ color: theme.primaryColor }">
                  {{ contact.phone }}
                </div>
              </div>
            </div>
          </a>
        </div>

        <!-- Social Links -->
        <div class="animate-scale-in" style="animation-delay: 0.2s">
          <h3 class="text-center text-lg font-semibold mb-6" :class="theme.darkMode ? 'text-gray-300' : 'text-gray-700'">
            Connect with me
          </h3>
          <div class="flex justify-center gap-4 flex-wrap">
            <a
              v-if="contact.social.github"
              :href="contact.social.github"
              target="_blank"
              class="group relative overflow-hidden p-6 rounded-2xl transition-all duration-300 hover:shadow-xl hover:scale-110"
              :style="socialCardStyle"
            >
              <div class="relative z-10 flex flex-col items-center gap-2">
                <svg class="w-8 h-8" :style="{ color: theme.primaryColor }" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
                <span class="text-sm font-semibold" :class="theme.darkMode ? 'text-gray-300' : 'text-gray-700'">GitHub</span>
              </div>
              <div class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                :style="{ background: `linear-gradient(135deg, ${theme.primaryColor}15, ${theme.accentColor}15)` }"></div>
            </a>

            <a
              v-if="contact.social.linkedin"
              :href="contact.social.linkedin"
              target="_blank"
              class="group relative overflow-hidden p-6 rounded-2xl transition-all duration-300 hover:shadow-xl hover:scale-110"
              :style="socialCardStyle"
            >
              <div class="relative z-10 flex flex-col items-center gap-2">
                <svg class="w-8 h-8" :style="{ color: theme.primaryColor }" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
                <span class="text-sm font-semibold" :class="theme.darkMode ? 'text-gray-300' : 'text-gray-700'">LinkedIn</span>
              </div>
              <div class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                :style="{ background: `linear-gradient(135deg, ${theme.primaryColor}15, ${theme.accentColor}15)` }"></div>
            </a>

            <a
              v-if="contact.social.twitter"
              :href="contact.social.twitter"
              target="_blank"
              class="group relative overflow-hidden p-6 rounded-2xl transition-all duration-300 hover:shadow-xl hover:scale-110"
              :style="socialCardStyle"
            >
              <div class="relative z-10 flex flex-col items-center gap-2">
                <svg class="w-8 h-8" :style="{ color: theme.primaryColor }" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>
                </svg>
                <span class="text-sm font-semibold" :class="theme.darkMode ? 'text-gray-300' : 'text-gray-700'">Twitter</span>
              </div>
              <div class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                :style="{ background: `linear-gradient(135deg, ${theme.primaryColor}15, ${theme.accentColor}15)` }"></div>
            </a>

            <a
              v-if="contact.social.website"
              :href="contact.social.website"
              target="_blank"
              class="group relative overflow-hidden p-6 rounded-2xl transition-all duration-300 hover:shadow-xl hover:scale-110"
              :style="socialCardStyle"
            >
              <div class="relative z-10 flex flex-col items-center gap-2">
                <svg class="w-8 h-8" :style="{ color: theme.primaryColor }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
                <span class="text-sm font-semibold" :class="theme.darkMode ? 'text-gray-300' : 'text-gray-700'">Website</span>
              </div>
              <div class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                :style="{ background: `linear-gradient(135deg, ${theme.primaryColor}15, ${theme.accentColor}15)` }"></div>
            </a>
          </div>
        </div>

        <!-- CTA -->
        <div class="text-center pt-8 animate-slide-up" style="animation-delay: 0.3s">
          <a
            :href="'mailto:' + contact.email"
            class="inline-flex items-center gap-3 px-8 py-4 rounded-xl font-semibold text-white shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-1"
            :style="{ background: `linear-gradient(to right, ${theme.primaryColor}, ${theme.accentColor})` }"
          >
            <span>Send me a message</span>
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { ContactSection, ThemeConfig } from '~/types/portfolio'

const props = defineProps<{
  contact: ContactSection
  theme: ThemeConfig
}>()

const sectionStyle = computed(() => ({
  backgroundColor: props.theme.sectionBackgrounds?.contact || (props.theme.darkMode ? '#1a1a1a' : '#ffffff'),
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

const iconBgStyle = computed(() => ({
  backgroundColor: props.theme.primaryColor + '15'
}))

const socialCardStyle = computed(() => ({
  backgroundColor: props.theme.darkMode ? '#1a1a1a' : '#ffffff',
  border: `1px solid ${props.theme.darkMode ? '#2a2a2a' : '#e5e7eb'}`
}))
</script>
