<template>
  <section
    :style="sectionStyle"
    class="py-24 px-4 relative overflow-hidden"
  >
    <!-- Background decoration -->
    <div class="absolute top-1/4 -left-20 w-80 h-80 rounded-full opacity-10 blur-3xl pointer-events-none" :style="{ backgroundColor: theme.primaryColor }"></div>
    <div class="absolute bottom-1/4 -right-20 w-72 h-72 rounded-full opacity-10 blur-3xl pointer-events-none" :style="{ backgroundColor: theme.accentColor }"></div>

    <div class="container mx-auto max-w-6xl relative z-10">
      <div class="text-center mb-16 animate-slide-up">
        <div class="inline-block mb-4">
          <span class="px-4 py-2 rounded-full text-sm font-semibold" :style="badgeStyle">
            Expertise
          </span>
        </div>
        <h2
          class="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r"
          :style="{
            backgroundImage: `linear-gradient(to right, ${theme.primaryColor}, ${theme.accentColor})`
          }"
        >
          Skills & Technologies
        </h2>
        <p :class="theme.darkMode ? 'text-gray-400' : 'text-gray-600'" class="text-lg mt-4">
          Technologies I work with
        </p>
      </div>

      <div class="space-y-12">
        <div
          v-for="(category, categoryIndex) in categories"
          :key="category"
          class="animate-scale-in"
          :style="{ animationDelay: `${categoryIndex * 0.1}s` }"
        >
          <div class="flex items-center gap-3 mb-6">
            <div class="w-2 h-8 rounded-full" :style="{ backgroundColor: theme.primaryColor }"></div>
            <h3
              class="text-2xl md:text-3xl font-bold"
              :style="{ color: theme.secondaryColor }"
            >
              {{ category }}
            </h3>
          </div>

          <div class="grid md:grid-cols-2 gap-6">
            <div
              v-for="(skill, skillIndex) in getSkillsByCategory(category)"
              :key="skill.id"
              class="group p-6 rounded-xl transition-all duration-300 hover:shadow-lg hover:scale-105 animate-slide-in-left"
              :style="{
                ...cardStyle,
                animationDelay: `${(categoryIndex * 0.2) + (skillIndex * 0.05)}s`
              }"
            >
              <div class="flex justify-between items-center mb-3">
                <span
                  class="font-semibold text-lg"
                  :style="{ color: theme.darkMode ? '#e5e7eb' : '#374151' }"
                >
                  {{ skill.name }}
                </span>
                <span
                  class="text-sm font-bold px-3 py-1 rounded-full"
                  :style="percentageStyle"
                >
                  {{ skill.level }}%
                </span>
              </div>

              <div class="relative w-full h-3 rounded-full overflow-hidden"
                :style="{ backgroundColor: theme.darkMode ? '#1a1a1a' : '#e5e7eb' }">
                <!-- Animated progress bar -->
                <div
                  class="h-full rounded-full transition-all duration-1000 ease-out relative overflow-hidden"
                  :style="{
                    width: skill.level + '%',
                    background: `linear-gradient(to right, ${theme.primaryColor}, ${theme.accentColor})`
                  }"
                >
                  <!-- Shimmer effect -->
                  <div class="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
                </div>
              </div>

              <!-- Skill level indicator -->
              <div class="mt-3 flex items-center gap-1">
                <div
                  v-for="i in 5"
                  :key="i"
                  class="flex-1 h-1.5 rounded-full transition-all duration-300"
                  :style="{
                    backgroundColor: i <= Math.round(skill.level / 20)
                      ? theme.primaryColor
                      : theme.darkMode ? '#2a2a2a' : '#e5e7eb'
                  }"
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { Skill, ThemeConfig } from '~/types/portfolio'

const props = defineProps<{
  skills: Skill[]
  theme: ThemeConfig
}>()

const categories = computed(() => {
  return [...new Set(props.skills.map(s => s.category))]
})

const getSkillsByCategory = (category: string) => {
  return props.skills.filter(s => s.category === category)
}

const sectionStyle = computed(() => ({
  backgroundColor: props.theme.sectionBackgrounds?.skills || (props.theme.darkMode ? '#0f0f0f' : '#f9fafb'),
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

const percentageStyle = computed(() => ({
  backgroundColor: props.theme.primaryColor + '20',
  color: props.theme.primaryColor
}))
</script>
