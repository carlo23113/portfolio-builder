<template>
  <div class="bg-white rounded-lg shadow-md p-6">
    <h3 class="text-xl font-bold mb-4 text-gray-800">About Section</h3>

    <div class="space-y-4">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Section Title</label>
        <input
          v-model="localAbout.title"
          @input="updateData"
          type="text"
          class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="About Me"
        />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Description</label>
        <textarea
          v-model="localAbout.description"
          @input="updateData"
          class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows="6"
          placeholder="Tell visitors about yourself, your experience, and what you do..."
        />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Image URL (optional)</label>
        <input
          v-model="localAbout.image"
          @input="updateData"
          type="text"
          class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="https://example.com/image.jpg"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { AboutSection } from '~/types/portfolio'

const { portfolio, updateAbout } = usePortfolio()

const localAbout = ref<AboutSection>({ ...portfolio.value.about })

watch(() => portfolio.value.about, (newAbout) => {
  localAbout.value = { ...newAbout }
}, { deep: true })

const updateData = () => {
  updateAbout(localAbout.value)
}
</script>
