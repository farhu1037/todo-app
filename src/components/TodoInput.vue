<script setup>
import { ref,watch } from 'vue'

//binding input with state
const newItem = ref('');

//adding functionality using emits
const emit = defineEmits(["addTodo", "updateTodo"])

const props = defineProps({
    editMode: Boolean,
    editValue: String
})

watch(() => props.editValue, (val) => {
    newItem.value = val
})


function submit() {
    if(!newItem.value.trim()) return;
    if(props.editMode) {
        emit("updateTodo", newItem.value)
    }else {
        emit("addTodo", newItem.value)
    }
    newItem.value = ''
}





</script>

<template>
    <div>
        <div class="flex items-center justify-between gap-x-2">
        <div class="bg-white flex-1 rounded-md shadow-lg text-gray-600"><input type="text" placeholder="Enter task..." v-model="newItem" class="bg-transparent border-none outline-none w-full px-4 py-2 rounded-md"></div>
        <div><button class="bg-gray-300 shadow-xl px-3 py-1 rounded-md text-red-600 cursor-pointer font-inter" @click="submit">{{ editMode ? 'Update Todo' : 'Add Todo' }}</button></div>
            </div>
        </div>
</template>