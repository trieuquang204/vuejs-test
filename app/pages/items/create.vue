<script setup>
const { $api } = useNuxtApp()

const model = ref({ name: '', description: '' })
const submitting = ref(false)

async function onSubmit(payload){
  try{
    submitting.value = true
    await $api.post('/api/items', payload)
    await navigateTo('/')
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div class="p-6 max-w-xl mx-auto">
    <ItemForm v-model="model" :submitting="submitting" title="Create Item" @submit="onSubmit" />
  </div>
</template> 