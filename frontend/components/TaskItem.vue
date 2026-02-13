<template>
  <div class="card">
    <h3>{{ task.title }}</h3>
    <p>{{ task.description }}</p>
    <span>{{ task.status }}</span>

    <div class="actions">
      <button @click="$emit('edit', task)">Edit</button>
      <button @click="$emit('delete', task._id)">Delete</button>
    </div>
  </div>
</template>

<script setup>
defineProps({ task: Object });
</script>

<style scoped>
.card {
  background: white;
  padding: 1rem;
  margin-bottom: 10px;
  border-radius: 8px;
}
.actions {
  display: flex;
  gap: 10px;
}
</style>
