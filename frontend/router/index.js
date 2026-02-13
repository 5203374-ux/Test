import { createRouter, createWebHistory } from "vue-router";
import LoginView from "../views/LoginView.vue";
import RegisterView from "../views/RegisterView.vue";
import TaskListView from "../views/TaskListView.vue";

const routes = [
  { path: "/", redirect: "/tasks" },
  { path: "/login", component: LoginView },
  { path: "/register", component: RegisterView },
  { path: "/tasks", component: TaskListView, meta: { requiresAuth: true } },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// Route guard
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem("token");

  if (to.meta.requiresAuth && !token) {
    next("/login");
  } else {
    next();
  }
});

export default router;
