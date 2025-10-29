<template>
  <div class="bg-white rounded-lg shadow-md p-6">
    <h3 class="text-xl font-bold mb-4 text-gray-800">Theme Customization</h3>

    <div class="space-y-4">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Primary Color</label>
        <div class="flex gap-2">
          <input
            v-model="localTheme.primaryColor"
            @input="updateData"
            type="color"
            class="w-16 h-10 border border-gray-300 rounded cursor-pointer"
          />
          <input
            v-model="localTheme.primaryColor"
            @input="updateData"
            type="text"
            class="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="#3B82F6"
          />
        </div>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Secondary Color</label>
        <div class="flex gap-2">
          <input
            v-model="localTheme.secondaryColor"
            @input="updateData"
            type="color"
            class="w-16 h-10 border border-gray-300 rounded cursor-pointer"
          />
          <input
            v-model="localTheme.secondaryColor"
            @input="updateData"
            type="text"
            class="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="#1E293B"
          />
        </div>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Accent Color</label>
        <div class="flex gap-2">
          <input
            v-model="localTheme.accentColor"
            @input="updateData"
            type="color"
            class="w-16 h-10 border border-gray-300 rounded cursor-pointer"
          />
          <input
            v-model="localTheme.accentColor"
            @input="updateData"
            type="text"
            class="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="#F59E0B"
          />
        </div>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Font Family</label>
        <select
          v-model="localTheme.fontFamily"
          @change="updateData"
          class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="Inter">Inter</option>
          <option value="Roboto">Roboto</option>
          <option value="Open Sans">Open Sans</option>
          <option value="Poppins">Poppins</option>
          <option value="Montserrat">Montserrat</option>
          <option value="Playfair Display">Playfair Display</option>
        </select>
      </div>

      <div class="flex items-center">
        <input
          v-model="localTheme.darkMode"
          @change="updateData"
          type="checkbox"
          id="darkMode"
          class="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
        />
        <label for="darkMode" class="ml-2 text-sm font-medium text-gray-700">
          Enable Dark Mode
        </label>
      </div>

      <!-- Section Backgrounds -->
      <div class="pt-4 mt-4 border-t border-gray-200">
        <h4 class="text-lg font-semibold text-gray-800 mb-4">Section Backgrounds</h4>

        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Hero Section</label>
            <div class="flex gap-2">
              <input
                v-model="localTheme.sectionBackgrounds.hero"
                @input="updateData"
                type="color"
                class="w-16 h-10 border border-gray-300 rounded cursor-pointer"
              />
              <input
                v-model="localTheme.sectionBackgrounds.hero"
                @input="updateData"
                type="text"
                class="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="#ffffff"
              />
            </div>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">About Section</label>
            <div class="flex gap-2">
              <input
                v-model="localTheme.sectionBackgrounds.about"
                @input="updateData"
                type="color"
                class="w-16 h-10 border border-gray-300 rounded cursor-pointer"
              />
              <input
                v-model="localTheme.sectionBackgrounds.about"
                @input="updateData"
                type="text"
                class="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="#f9fafb"
              />
            </div>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Projects Section</label>
            <div class="flex gap-2">
              <input
                v-model="localTheme.sectionBackgrounds.projects"
                @input="updateData"
                type="color"
                class="w-16 h-10 border border-gray-300 rounded cursor-pointer"
              />
              <input
                v-model="localTheme.sectionBackgrounds.projects"
                @input="updateData"
                type="text"
                class="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="#ffffff"
              />
            </div>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Skills Section</label>
            <div class="flex gap-2">
              <input
                v-model="localTheme.sectionBackgrounds.skills"
                @input="updateData"
                type="color"
                class="w-16 h-10 border border-gray-300 rounded cursor-pointer"
              />
              <input
                v-model="localTheme.sectionBackgrounds.skills"
                @input="updateData"
                type="text"
                class="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="#f9fafb"
              />
            </div>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Contact Section</label>
            <div class="flex gap-2">
              <input
                v-model="localTheme.sectionBackgrounds.contact"
                @input="updateData"
                type="color"
                class="w-16 h-10 border border-gray-300 rounded cursor-pointer"
              />
              <input
                v-model="localTheme.sectionBackgrounds.contact"
                @input="updateData"
                type="text"
                class="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="#ffffff"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ThemeConfig } from '~/types/portfolio'

const { portfolio, updateTheme } = usePortfolio()

const localTheme = ref<ThemeConfig>({
  ...portfolio.value.theme,
  sectionBackgrounds: {
    hero: '#ffffff',
    about: '#f9fafb',
    projects: '#ffffff',
    skills: '#f9fafb',
    contact: '#ffffff',
    ...portfolio.value.theme.sectionBackgrounds
  }
})

watch(() => portfolio.value.theme, (newTheme) => {
  localTheme.value = {
    ...newTheme,
    sectionBackgrounds: {
      hero: '#ffffff',
      about: '#f9fafb',
      projects: '#ffffff',
      skills: '#f9fafb',
      contact: '#ffffff',
      ...newTheme.sectionBackgrounds
    }
  }
}, { deep: true })

const updateData = () => {
  updateTheme(localTheme.value)
}
</script>
