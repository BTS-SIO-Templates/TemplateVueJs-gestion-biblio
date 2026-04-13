<script setup>
import { RouterView, RouterLink, useRouter, useRoute } from "vue-router";
import { ref, watch } from "vue";

const router = useRouter();
const route = useRoute();
const isAuthenticated = ref(false);

// Fonction de vérification du token
const updateAuthStatus = () => {
  isAuthenticated.value = !!localStorage.getItem("authToken");
};

// On surveille les changements de route pour mettre à jour l'état
// (Le passage du Login à la Liste déclenchera la mise à jour)
watch(
  () => route.path,
  () => {
    updateAuthStatus();
  },
  { immediate: true },
);

const logout = () => {
  localStorage.removeItem("authToken");
  updateAuthStatus();
  router.push("/login");
};
</script>

<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm mb-4">
    <div class="container">
      <RouterLink class="navbar-brand fw-bold text-info" to="/">
        <i class="bi bi-book me-2"></i>BiblioManager
      </RouterLink>

      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav me-auto">
          <li class="nav-item" v-if="isAuthenticated">
            <RouterLink class="nav-link" to="/auteurs">
              <i class="bi bi-people me-1"></i> Auteurs
            </RouterLink>
          </li>
        </ul>

        <div class="d-flex">
          <RouterLink
            v-if="!isAuthenticated"
            class="btn btn-outline-info btn-sm"
            to="/login"
          >
            Se connecter
          </RouterLink>
          <button v-else @click="logout" class="btn btn-outline-danger btn-sm">
            <i class="bi bi-box-arrow-right me-1"></i> Déconnexion
          </button>
        </div>
      </div>
    </div>
  </nav>

  <main class="container">
    <RouterView />
  </main>
</template>

<style>
/* Style pour le lien actif */
.nav-link.router-link-active {
  color: #0dcaf0 !important;
  font-weight: 500;
}
</style>
