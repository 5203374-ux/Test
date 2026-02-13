<template>
  <div class="pagination">
    <button
      v-for="p in pages"
      :key="p"
      @click="$emit('change', p)"
    >
      {{ p }}
    </button>
  </div>
</template>

<script setup>
defineProps({
  pages: Number,
});
</script>
