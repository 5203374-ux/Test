<template>
  <Navbar v-if="isLoggedIn" />
  <router-view />
</template>

<script setup>
import { computed } from "vue";
import Navbar from "./components/Navbar.vue";

const isLoggedIn = computed(() =>
  !!localStorage.getItem("token")
);
</script>

<style>
body {
  font-family: Arial, sans-serif;
  margin: 0;
  background: #f4f6f8;
}
</style>
