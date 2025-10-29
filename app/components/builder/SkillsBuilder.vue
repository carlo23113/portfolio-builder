<template>
  <div class="bg-white rounded-lg shadow-md p-6">
    <div class="flex items-center justify-between mb-4">
      <h3 class="text-xl font-bold text-gray-800">Skills</h3>
      <button
        @click="addNewSkill"
        class="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition"
      >
        + Add Skill
      </button>
    </div>

    <div class="space-y-4">
      <div
        v-for="skill in portfolio.skills"
        :key="skill.id"
        class="border border-gray-200 rounded-lg p-4 relative"
      >
        <button
          @click="deleteSkill(skill.id)"
          class="absolute top-2 right-2 text-red-500 hover:text-red-700"
          title="Delete skill"
        >
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
          </svg>
        </button>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-3 pr-8">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Skill Name</label>
            <input
              v-model="skill.name"
              @input="updateSkill(skill.id, { name: skill.name })"
              type="text"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="JavaScript"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <input
              v-model="skill.category"
              @input="updateSkill(skill.id, { category: skill.category })"
              type="text"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Frontend"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Level ({{ skill.level }}%)</label>
            <input
              v-model.number="skill.level"
              @input="updateSkill(skill.id, { level: skill.level })"
              type="range"
              min="0"
              max="100"
              class="w-full"
            />
          </div>
        </div>
      </div>

      <div v-if="portfolio.skills.length === 0" class="text-center py-8 text-gray-500">
        No skills yet. Click "Add Skill" to get started!
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { portfolio, addSkill, updateSkill, deleteSkill } = usePortfolio()

const addNewSkill = () => {
  addSkill({
    name: 'New Skill',
    level: 50,
    category: 'General'
  })
}
</script>
