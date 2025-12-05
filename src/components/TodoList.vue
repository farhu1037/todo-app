<script setup>
import { ref } from "vue";

//todo object
defineProps({
  todoDetail: Object,
  idx: Number,
  editMode: Boolean,
});

//event emitters
const customEvents = defineEmits(["delete", "edit", "toggleCheck"]);

//delete todo using emits
function deleteTodo(todo) {
  customEvents("delete", todo);
}

//edit todo using emits
function editTodo(todo, i) {
  customEvents("edit", todo, i);
}

function ToggleCheck(i) {
  customEvents("toggleCheck", i);
}
</script>

<template>
  <div>
    <div
      class="border p-2 px-3 my-4 bg-white rounded-md text-gray-600 flex items-center justify-between"
    >
      <div class="flex items-center gap-x-1.5">
        <div>
          <font-awesome-icon
            class="cursor-pointer"
            :icon="['far', 'circle-check']"
            @click="ToggleCheck(idx)"
            v-if="todoDetail.done"
          ></font-awesome-icon>
          <font-awesome-icon
            class="cursor-pointer"
            :icon="['far', 'circle']"
            @click="ToggleCheck(idx)"
            v-else
          ></font-awesome-icon>
        </div>
        <p>{{ todoDetail.item }}</p>
      </div>
      <div>
        <button
          class="bg-red-500 text-white py-1 px-3 mx-1 rounded-md cursor-pointer"
          @click="deleteTodo(todoDetail)"
        >
          Delete
        </button>
        <button
          class="bg-orange-500 text-white py-1 px-3 rounded-md cursor-pointer"
          :disabled="editMode"
          @click="editTodo(todoDetail, idx)"
        >
          Edit
        </button>
      </div>
    </div>
  </div>
</template>
