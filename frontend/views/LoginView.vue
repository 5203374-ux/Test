<template>
  <div class="container">
    <h2>Login</h2>
    <form @submit.prevent="handleLogin">
      <input v-model="email" placeholder="Email" required />
      <input v-model="password" type="password" placeholder="Password" required />
      <button>Login</button>
    </form>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { login } from "../services/auth.service";
import { useRouter } from "vue-router";

const email = ref("");
const password = ref("");
const router = useRouter();

const handleLogin = async () => {
  try {
    const res = await login({ email: email.value, password: password.value });
    localStorage.setItem("token", res.data.token);
    router.push("/tasks");
  } catch (err) {
    alert("Login failed");
  }
};
</script>
