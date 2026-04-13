import { createRouter, createWebHistory } from "vue-router";
import AuthorList from "../components/AuthorList.vue";
import AuthorAdd from "../components/AuthorAdd.vue";
import AuthorEdit from "../components/AuthorEdit.vue";
import AuthorForm from "../components/AuthorForm.vue";
import Login from "../components/Login.vue";

const routes = [
  { path: "/login", component: Login },
  {
    path: "/auteurs",
    component: AuthorList,
    meta: { requiresAuth: true }, // On marque la route comme protégée
  },
  {
    path: "/auteurs/ajouter",
    component: AuthorForm,
    meta: { requiresAuth: true },
  },
  {
    path: "/auteurs/modifier/:id",
    component: AuthorForm,
    meta: { requiresAuth: true },
  },
  { path: "/", redirect: "/auteurs" },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// "Garde" de navigation : exécutée avant chaque changement de page
router.beforeEach((to, from, next) => {
  const isAuthenticated = !!localStorage.getItem("authToken");

  if (to.meta.requiresAuth && !isAuthenticated) {
    // Si la page demande une auth et qu'on n'a pas de token -> vers login
    next("/login");
  } else {
    next(); // Sinon, on laisse passer
  }
});

export default router;
