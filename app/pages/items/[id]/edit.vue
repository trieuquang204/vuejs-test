<script setup>
const route = useRoute()
const { $api } = useNuxtApp()

const id = computed(() => Number(route.params.id))
const model = ref({ name: '', description: '' })
const submitting = ref(false)
const loading = ref(true)

onMounted(async () => {
  const { data } = await $api.get(`/api/items/${id.value}`)
  model.value = { name: data.name, description: data.description }
  loading.value = false
})

async function onSubmit(payload){
  try{
    submitting.value = true
    await $api.put(`/api/items/${id.value}`, payload)
    await navigateTo('/')
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div class="p-6 max-w-xl mx-auto">
    <div v-if="loading">Loading...</div>
    <ItemForm v-else v-model="model" :submitting="submitting" title="Edit Item" @submit="onSubmit" />
  </div>
</template> 