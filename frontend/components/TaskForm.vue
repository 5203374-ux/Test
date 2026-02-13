<template>
  <form @submit.prevent="submitForm" class="form">
    <input v-model="form.title" placeholder="Title" required />
    <textarea v-model="form.description" placeholder="Description"></textarea>

    <select v-model="form.status">
      <option value="TODO">TODO</option>
      <option value="IN_PROGRESS">IN_PROGRESS</option>
      <option value="DONE">DONE</option>
    </select>

    <button type="submit">{{ isEdit ? "Update" : "Create" }}</button>
  </form>
</template>

<script setup>
import { reactive, watch } from "vue";

const props = defineProps({
  task: Object,
});

const emit = defineEmits(["submit"]);

const form = reactive({
  title: "",
  description: "",
  status: "TODO",
});

const isEdit = !!props.task;

// Watch for editing
watch(
  () => props.task,
  (newVal) => {
    if (newVal) {
      form.title = newVal.title;
      form.description = newVal.description;
      form.status = newVal.status;
    }
  },
  { immediate: true }
);

const submitForm = () => {
  if (form.title.length < 3) {
    alert("Title must be at least 3 characters");
    return;
  }
  emit("submit", { ...form });
};
</script>

<style scoped>
.form {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
</style>
