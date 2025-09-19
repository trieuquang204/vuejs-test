<script setup>
import { useVuelidate } from '@vuelidate/core'
import { required, minLength } from '@vuelidate/validators'

const props = defineProps({
  modelValue: { type: Object, default: () => ({ name: '', description: '' }) },
  submitting: { type: Boolean, default: false },
  title: { type: String, default: 'Item Form' }
})
const emit = defineEmits(['update:modelValue','submit'])

const form = ref({ ...props.modelValue })
watch(() => props.modelValue, (val) => { form.value = { ...val } }, { deep: true })
watch(form, (val) => emit('update:modelValue', val), { deep: true })

const rules = {
  name: { required, minLength: minLength(3) },
  description: {}
}
const v$ = useVuelidate(rules, form)

async function onSubmit(e){
  e.preventDefault()
  const ok = await v$.value.$validate()
  if (!ok) return
  emit('submit', { ...form.value })
}
</script>

<template>
  <div>
    <h1 class="text-2xl font-semibold mb-4">{{ title }}</h1>
    <form @submit="onSubmit" class="space-y-4">
      <div>
        <label class="block text-sm mb-1">Name</label>
        <input v-model="form.name" type="text" class="h-11 w-full rounded-lg border border-gray-300 px-4" placeholder="Item name"/>
        <div v-if="v$.name.$error" class="text-red-600 text-sm mt-1">
          <div v-for="e in v$.name.$errors" :key="e.$uid">
            <span v-if="e.$validator==='required'">Name is required</span>
            <span v-else-if="e.$validator==='minLength'">Name must be at least 3 characters</span>
          </div>
        </div>
      </div>
      <div>
        <label class="block text-sm mb-1">Description</label>
        <textarea v-model="form.description" rows="4" class="w-full rounded-lg border border-gray-300 px-4 py-2" placeholder="Optional"></textarea>
      </div>
      <div class="flex gap-3">
        <button type="submit" :disabled="submitting" class="px-4 py-2 rounded bg-indigo-600 text-white disabled:opacity-50">Save</button>
        <NuxtLink to="/" class="px-4 py-2 rounded border">Cancel</NuxtLink>
      </div>
    </form>
  </div>
</template> 