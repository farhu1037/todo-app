<script setup>
const selectedFilter = defineModel({default: "All"})
</script>

<template>
    <div class="flex items-center justify-between mb-4">
            <h3 class="font-bold text-2xl text-black font-inter">Todos</h3>
            <div class="text-black">
                <select class="px-2 py-1 rounded-md w-32 outline-none" v-model="selectedFilter">
                    <option value="" disabled>Choose an option</option>
                    <option value="All">All</option>
                    <option value="Completed">Completed</option>
                    <option value="Pending">Pending</option>
                </select>
            </div>
        </div>
</template>