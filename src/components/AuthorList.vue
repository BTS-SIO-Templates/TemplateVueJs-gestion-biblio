<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
// URL de votre API Symfony
const API_URL = `${import.meta.env.VITE_API_BASE_URL}/auteurs`;

// 1. Déclaration des états réactifs (équivalent du useState)
const authors = ref([]);
const loading = ref(true);
const error = ref(null);

// 2. Logique d'appel API au montage (équivalent du useEffect)
onMounted(async () => {
  const token = localStorage.getItem("authToken"); // on récupére le token du localStorage

  if (!token) {
    // si pas de token, redirection vers la page de login
    router.push("/login");
    return;
  }

  try {
    const response = await fetch(
      `${import.meta.env.VITE_API_BASE_URL}/auteurs`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`, // Ajout du token
        },
      },
    );

    if (response.status === 401) {
      localStorage.removeItem("authToken");
      router.push("/login");
      return;
    }

    if (!response.ok) throw new Error("Erreur lors de la récupération");

    const data = await response.json();
    authors.value = data["hydra:member"] || data;
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
});

const deleteAuthor = async (id) => {
  // 1. Demander confirmation à l'utilisateur
  if (!confirm("Êtes-vous sûr de vouloir supprimer cet auteur ?")) {
    return;
  }

  const token = localStorage.getItem("authToken");
  const url = `${import.meta.env.VITE_API_BASE_URL}/auteurs/${id}`;

  try {
    const response = await fetch(url, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) throw new Error("Erreur lors de la suppression.");

    // 2. Mise à jour de l'interface (suppression locale de l'auteur)
    // Cela évite de recharger toute la page
    authors.value = authors.value.filter((author) => author.id !== id);

    alert("Auteur supprimé avec succès.");
  } catch (err) {
    alert(err.message);
  }
};
</script>
<template>
  <div class="container mt-5">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1 class="text-primary">Liste des Auteurs</h1>
      <router-link to="/auteurs/ajouter" class="btn btn-primary">
        + Ajouter un auteur
      </router-link>
      <span v-if="authors.length" class="badge bg-secondary">
        {{ authors.length }} auteurs trouvés
      </span>
    </div>

    <div v-if="loading" class="text-center my-5">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Chargement...</span>
      </div>
    </div>

    <div v-else-if="error" class="alert alert-danger" role="alert">
      <strong>Erreur :</strong> {{ error }}
    </div>

    <div v-else class="card shadow-sm">
      <div class="card-body p-0">
        <table class="table table-striped table-hover mb-0">
          <thead class="table-dark">
            <tr>
              <th scope="col" class="ps-4">Nom</th>
              <th scope="col">Prénom</th>
              <th scope="col">Nationalité</th>
              <th scope="col" class="text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="author in authors" :key="author.id">
              <td class="fw-bold">{{ author.nom }}</td>
              <td class="ps-4">{{ author.prenom }}</td>
              <td>
                <span class="badge rounded-pill bg-light text-dark border">
                  {{ author.nationalite.libelle }}
                </span>
              </td>
              <td class="text-center">
                <router-link
                  :to="`/auteurs/modifier/${author.id}`"
                  class="btn btn-sm btn-outline-warning me-2"
                >
                  Modifier
                </router-link>
                <button
                  @click="deleteAuthor(author.id)"
                  class="btn btn-sm btn-outline-danger"
                >
                  Supprimer
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div v-if="!loading && authors.length === 0" class="text-center mt-4">
      <p class="text-muted">Aucun auteur disponible.</p>
    </div>
  </div>
</template>
