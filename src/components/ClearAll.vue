<script setup>
const emit = defineEmits(["clearAll"]);

function resetTodos() {
    emit("clearAll")
}
</script>


<template>
    <div>
        <button @click="resetTodos" class="bg-red-500 text-white py-1 px-3 mx-1 rounded-md cursor-pointer">Clear All</button>
    </div>
</template>