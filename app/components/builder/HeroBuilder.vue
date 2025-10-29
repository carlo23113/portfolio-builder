<template>
  <div class="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50 p-6 hover:shadow-xl transition-shadow duration-300">
    <div class="flex items-center gap-3 mb-6">
      <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg">
        <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <div>
        <h3 class="text-xl font-bold text-gray-900">Hero Section</h3>
        <p class="text-sm text-gray-500">Your main introduction</p>
      </div>
    </div>

    <div class="space-y-5">
      <div>
        <label class="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
        <input
          v-model="localHero.name"
          @input="updateData"
          type="text"
          class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
          placeholder="John Doe"
        />
      </div>

      <div>
        <label class="block text-sm font-semibold text-gray-700 mb-2">Professional Title</label>
        <input
          v-model="localHero.title"
          @input="updateData"
          type="text"
          class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
          placeholder="Full Stack Developer"
        />
      </div>

      <div>
        <label class="block text-sm font-semibold text-gray-700 mb-2">Tagline</label>
        <textarea
          v-model="localHero.subtitle"
          @input="updateData"
          class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 resize-none"
          rows="3"
          placeholder="Building amazing web experiences"
        />
      </div>

      <div>
        <label class="block text-sm font-semibold text-gray-700 mb-2">Profile Image URL</label>
        <input
          v-model="localHero.image"
          @input="updateData"
          type="text"
          class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
          placeholder="https://example.com/photo.jpg"
        />
        <p class="text-xs text-gray-500 mt-1">Optional: Add a profile picture</p>
      </div>

      <div class="border-t-2 border-gray-100 pt-5 mt-6">
        <h4 class="font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <svg class="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
          </svg>
          Call to Action Button
        </h4>

        <div class="space-y-4">
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Button Text</label>
            <input
              v-model="localHero.cta.text"
              @input="updateData"
              type="text"
              class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
              placeholder="View My Work"
            />
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Button Link</label>
            <input
              v-model="localHero.cta.link"
              @input="updateData"
              type="text"
              class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
              placeholder="#projects"
            />
            <p class="text-xs text-gray-500 mt-1">Use #section-id to scroll to a section</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { HeroSection } from '~/types/portfolio'

const { portfolio, updateHero } = usePortfolio()

const localHero = ref<HeroSection>({ ...portfolio.value.hero })

watch(() => portfolio.value.hero, (newHero) => {
  localHero.value = { ...newHero }
}, { deep: true })

const updateData = () => {
  updateHero(localHero.value)
}
</script>
