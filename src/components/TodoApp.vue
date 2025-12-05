<script setup>
import TodoInput from "./TodoInput.vue";
import TodoHeader from "./TodoHeader.vue";
import TodoList from "./TodoList.vue";
import ClearAll from "./ClearAll.vue";

import { computed,nextTick, onMounted, ref, watch } from "vue";

const todos = ref([]);
const todoFilter = ref("All");
const editingIndex = ref(null);
const editingText = ref("");
const isEditingMode = ref(false);


watch(todos, (newTodo) => {
  localStorage.setItem("todo", JSON.stringify(newTodo))
}, {deep: true})



function addItem(text) {
  todos.value.push({ id: Date.now(), item: text, done: false });

}

function deleteItem(item) {
  todos.value = todos.value.filter((todo) => todo.id !== item.id);
  isEditingMode.value = false;
}

function editItem(todo, i) {
  editingIndex.value = i;
  editingText.value = todo.item;
  isEditingMode.value = true;
}

function updateItem(txt) {
  todos.value[editingIndex.value].item = txt;
  editingIndex.value = null;
  editingText.value = "";
  isEditingMode.value = false;
}

function toggleCheckIcon(i) {
  todos.value[i].done = !todos.value[i].done;
}

function clearAll() {
  todos.value = [];
}

const filteredItems = computed(() => {
  if (todoFilter.value === "All") return todos.value;
  if (todoFilter.value === "Completed")
    return todos.value.filter((t) => t.done);
  if (todoFilter.value === "Pending") return todos.value.filter((t) => !t.done);
});

onMounted(() => {
  let stored = localStorage.getItem("todo")
  if(stored) {
    todos.value = JSON.parse(stored)
  }
})

</script>

<template>
  <div class="border mx-auto max-w-md p-4 rounded-md bg-gray-300">
    <TodoHeader v-model="todoFilter" />
    <TodoInput
      @addTodo="addItem"
      @updateTodo="updateItem"
      :editMode="isEditingMode"
      :editValue="editingText"
    />
    <TodoList
      v-for="(todo, index) in filteredItems"
      :key="todo.id"
      :todo-detail="todo"
      :idx="index"
      @delete="deleteItem"
      @edit="editItem"
      @toggleCheck="toggleCheckIcon"
      
    />
    <ClearAll v-if="todos.length" @clear-all="clearAll" />
  </div>
</template>
