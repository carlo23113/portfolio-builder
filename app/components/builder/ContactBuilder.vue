<template>
  <div class="bg-white rounded-lg shadow-md p-6">
    <h3 class="text-xl font-bold mb-4 text-gray-800">Contact Section</h3>

    <div class="space-y-4">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Section Title</label>
        <input
          v-model="localContact.title"
          @input="updateData"
          type="text"
          class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Get In Touch"
        />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
        <input
          v-model="localContact.email"
          @input="updateData"
          type="email"
          class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="hello@example.com"
        />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Phone (optional)</label>
        <input
          v-model="localContact.phone"
          @input="updateData"
          type="tel"
          class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="+1 234 567 8900"
        />
      </div>

      <div class="border-t pt-4">
        <h4 class="font-medium text-gray-700 mb-3">Social Links</h4>

        <div class="space-y-3">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">GitHub</label>
            <input
              v-model="localContact.social.github"
              @input="updateData"
              type="text"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="https://github.com/username"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">LinkedIn</label>
            <input
              v-model="localContact.social.linkedin"
              @input="updateData"
              type="text"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="https://linkedin.com/in/username"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Twitter</label>
            <input
              v-model="localContact.social.twitter"
              @input="updateData"
              type="text"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="https://twitter.com/username"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Website</label>
            <input
              v-model="localContact.social.website"
              @input="updateData"
              type="text"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="https://yourwebsite.com"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ContactSection } from '~/types/portfolio'

const { portfolio, updateContact } = usePortfolio()

const localContact = ref<ContactSection>({ ...portfolio.value.contact })

watch(() => portfolio.value.contact, (newContact) => {
  localContact.value = { ...newContact }
}, { deep: true })

const updateData = () => {
  updateContact(localContact.value)
}
</script>
