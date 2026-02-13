<template>
  <div class="container">
    <h2>Tasks</h2>

    <!-- Filters -->
    <div class="filters">
      <select v-model="statusFilter">
        <option value="">All</option>
        <option value="TODO">TODO</option>
        <option value="IN_PROGRESS">IN_PROGRESS</option>
        <option value="DONE">DONE</option>
      </select>

      <input v-model="search" placeholder="Search..." />
      <button @click="toggleSort">Sort Latest</button>
    </div>

    <TaskForm @submit="handleSubmit" :task="editingTask" />

    <div v-if="loading">Loading...</div>

    <TaskItem
      v-for="task in tasks"
      :key="task._id"
      :task="task"
      @edit="setEdit"
      @delete="removeTask"
    />

    <Pagination :pages="pages" @change="changePage" />
  </div>
</template>

<script setup>
import { ref, watch } from "vue";
import { getTasks, createTask, updateTask, deleteTask } from "../services/task.service";
import TaskForm from "../components/TaskForm.vue";
import TaskItem from "../components/TaskItem.vue";
import Pagination from "../components/Pagination.vue";

const tasks = ref([]);
const loading = ref(false);
const page = ref(1);
const pages = ref(1);
const statusFilter = ref("");
const search = ref("");
const sort = ref("desc");
const editingTask = ref(null);

const fetchTasks = async () => {
  loading.value = true;
  const res = await getTasks({
    page: page.value,
    status: statusFilter.value,
    search: search.value,
    sort: sort.value,
  });
  tasks.value = res.data.data.tasks;
  pages.value = res.data.data.pages;
  loading.value = false;
};

watch([page, statusFilter, search, sort], fetchTasks, {
  immediate: true,
});

const handleSubmit = async (form) => {
  if (editingTask.value) {
    await updateTask(editingTask.value._id, form);
    editingTask.value = null;
  } else {
    await createTask(form);
  }
  fetchTasks();
};

const setEdit = (task) => {
  editingTask.value = task;
};

const removeTask = async (id) => {
  await deleteTask(id);
  fetchTasks();
};

const changePage = (p) => {
  page.value = p;
};

const toggleSort = () => {
  sort.value = sort.value === "desc" ? "asc" : "desc";
};
</script>
