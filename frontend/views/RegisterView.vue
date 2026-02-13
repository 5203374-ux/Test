<template>
  <div class="container">
    <h2>Register</h2>
    <form @submit.prevent="handleRegister">
      <input v-model="name" placeholder="Name" required />
      <input v-model="email" placeholder="Email" required />
      <input v-model="password" type="password" required />
      <button>Register</button>
    </form>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { register } from "../services/auth.service";
import { useRouter } from "vue-router";

const name = ref("");
const email = ref("");
const password = ref("");
const router = useRouter();

const handleRegister = async () => {
  const res = await register({
    name: name.value,
    email: email.value,
    password: password.value,
  });
  localStorage.setItem("token", res.data.token);
  router.push("/tasks");
};
</script>
