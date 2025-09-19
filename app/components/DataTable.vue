<script setup>
const props = defineProps({
    items: { type: Array, default: () => [] },
    total: { type: Number, default: 0 },
    page: { type: Number, default: 1 },
    pageSize: { type: Number, default: 10 }
})
const emit = defineEmits(['update:page','edit','delete'])

function go(p){
    if (p < 1) return
    const max = Math.max(1, Math.ceil(props.total / props.pageSize))
    if (p > max) return
    emit('update:page', p)
}
</script>

<template>
    <div class="mt-4 border rounded-md">
        <table class="w-full text-sm">
            <thead>
                <tr class="bg-gray-100 text-left">
                    <th class="p-2 w-16">ID</th>
                    <th class="p-2">Name</th>
                    <th class="p-2">Description</th>
                    <th class="p-2 w-40">Actions</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="row in items" :key="row.id" class="border-t">
                    <td class="p-2">{{ row.id }}</td>
                    <td class="p-2">{{ row.name }}</td>
                    <td class="p-2">{{ row.description }}</td>
                    <td class="p-2 flex gap-2">
                        <button class="px-2 py-1 text-xs rounded bg-indigo-500 text-white" @click="emit('edit', row)">Edit</button>
                        <button class="px-2 py-1 text-xs rounded bg-red-500 text-white" @click="emit('delete', row)">Delete</button>
                    </td>
                </tr>
                <tr v-if="!items?.length">
                    <td colspan="4" class="p-3 text-center text-gray-500">No data</td>
                </tr>
            </tbody>
        </table>
        <div class="flex items-center justify-between p-2 border-t">
            <div class="text-xs text-gray-600">Total: {{ total }}</div>
            <div class="flex gap-2">
                <button class="px-2 py-1 border rounded" @click="go(page-1)">Prev</button>
                <span class="text-sm">Page {{ page }}</span>
                <button class="px-2 py-1 border rounded" @click="go(page+1)">Next</button>
            </div>
        </div>
    </div>
</template> 