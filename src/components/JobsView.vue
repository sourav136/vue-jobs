<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { getAllJobs } from '../api/jobs'

const props = defineProps({
  limit: {
    type: Number,
    default: null
  }
})

const jobs = ref([])
const loading = ref(true)
const error = ref(null)
const router = useRouter()

onMounted(async () => {
  try {
    jobs.value = await getAllJobs()
  } catch (err) {
    error.value = 'Failed to load jobs'
  } finally {
    loading.value = false
  }
})

const displayedJobs = computed(() => {
  return props.limit ? jobs.value.slice(0, props.limit) : jobs.value
})
</script>

<template>
  <section class="bg-green-50 px-4 py-10">
    <div class="container-xl lg:container m-auto">
      <h2 class="text-3xl font-bold text-green-500 mb-6 text-center">
        Browse Jobs
      </h2>

      <div v-if="loading" class="text-center text-gray-500 py-10">
        Loading jobs...
      </div>

      <div v-else-if="error" class="text-center text-red-500 py-10">
        {{ error }}
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div
          v-for="job in displayedJobs"
          :key="job._id"
          class="bg-white rounded-xl shadow-md relative"
        >
          <div class="p-4">
            <div class="mb-6">
              <div class="text-gray-600 my-2">{{ job.type }}</div>
              <h3 class="text-xl font-bold">{{ job.title }}</h3>
            </div>

            <div class="mb-5">
              {{ job.description.substring(0, 100) }}...
            </div>

            <h3 class="text-green-500 mb-2">{{ job.salary }} / Year</h3>

            <div class="border border-gray-100 mb-5"></div>

            <div class="flex flex-col lg:flex-row justify-between mb-4">
              <div class="text-orange-700 mb-3">
                <i class="fa-solid fa-location-dot text-lg"></i>
                {{ job.location }}
              </div>
              <button
                @click="router.push(`/jobs/${job._id}`)"
                class="h-[36px] bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-center text-sm"
              >
                Read More
              </button>
            </div>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>