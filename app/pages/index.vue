<script setup>
import debounce from 'lodash.debounce'

const { $api } = useNuxtApp()

const q = ref('')
const page = ref(1)
const pageSize = 10

const items = ref([])
const total = ref(0)

async function fetchData() {
    const { data } = await $api.get('/api/items', { params: { q: q.value, page: page.value, pageSize } })
    items.value = data.data
    total.value = data.total
}

const debouncedFetch = debounce(() => {
    page.value = 1
    fetchData()
}, 700)

watch(q, () => {
    debouncedFetch()
})

watch(page, () => fetchData())

onMounted(() => {
    fetchData()
})

async function createItem(){
    const name = window.prompt('Name?')
    if (!name) return
    const description = window.prompt('Description?') || ''
    await $api.post('/api/items', { name, description })
    fetchData()
}

async function editItem(row){
    const name = window.prompt('New name?', row.name)
    if (!name) return
    const description = window.prompt('New description?', row.description) || ''
    await $api.put(`/api/items/${row.id}`, { name, description })
    fetchData()
}

async function deleteItem(row){
    if (!confirm('Delete this item?')) return
    await $api.delete(`/api/items/${row.id}`)
    fetchData()
}
</script>

<template>
    <div class="p-6 max-w-4xl mx-auto">
        <div class="flex items-center gap-3">
            <input v-model="q" type="text" placeholder="Search..." class="h-11 w-full rounded-lg border border-gray-300 px-4" />
            <NuxtLink to="/items/create" class="px-3 py-2 rounded bg-indigo-600 text-white">Add</NuxtLink>
        </div>

        <DataTable :items="items" :total="total" :page="page" :page-size="pageSize" @update:page="val => page = val" @edit="(row) => navigateTo(`/items/${row.id}/edit`)" @delete="deleteItem" />
    </div>
</template> 