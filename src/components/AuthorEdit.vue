<script setup>
import { ref, onMounted } from "vue";
import { useRouter, useRoute } from "vue-router";

const router = useRouter();
const route = useRoute(); // Pour récupérer l'ID dans l'URL

const nom = ref("");
const prenom = ref("");
const nationaliteIri = ref("");
const nationalities = ref([]);
const loading = ref(true);
const error = ref(null);
const sending = ref(false);

// L'ID est récupéré depuis l'URL (ex: /auteurs/modifier/42)
const authorId = route.params.id;

onMounted(async () => {
  const token = localStorage.getItem("authToken");

  try {
    // 1. Charger les nationalités pour le select
    const resNat = await fetch(
      `${import.meta.env.VITE_API_BASE_URL}/nationalites`,
    );
    const dataNat = await resNat.json();
    nationalities.value = dataNat["hydra:member"] || dataNat;

    // 2. Charger les données actuelles de l'auteur
    const resAuth = await fetch(
      `${import.meta.env.VITE_API_BASE_URL}/auteurs/${authorId}`,
      {
        headers: { Authorization: `Bearer ${token}` },
      },
    );

    if (!resAuth.ok) throw new Error("Impossible de charger l'auteur");

    const author = await resAuth.json();
    nom.value = author.nom;
    prenom.value = author.prenom;
    // On extrait l'IRI de la nationalité pour le select
    nationaliteIri.value = author.nationalite["@id"];
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
});

const updateAuthor = async () => {
  sending.value = true;
  const token = localStorage.getItem("authToken");

  try {
    const response = await fetch(
      `${import.meta.env.VITE_API_BASE_URL}/auteurs/${authorId}`,
      {
        method: "PUT", // Ou PATCH
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          nom: nom.value,
          prenom: prenom.value,
          nationalite: nationaliteIri.value,
        }),
      },
    );

    if (!response.ok) throw new Error("Erreur lors de la modification");
    router.push("/auteurs");
  } catch (err) {
    error.value = err.message;
  } finally {
    sending.value = false;
  }
};
</script>

<template>
  <div class="container mt-5">
    <div v-if="loading" class="text-center">Chargement...</div>

    <div v-else class="card shadow">
      <div class="card-header bg-warning text-dark">
        <h2 class="mb-0 h4">Modifier l'auteur #{{ authorId }}</h2>
      </div>
      <div class="card-body">
        <form @submit.prevent="updateAuthor">
          <div class="mb-3">
            <label class="form-label">Prénom</label>
            <input v-model="prenom" type="text" class="form-control" required />
          </div>
          <div class="mb-3">
            <label class="form-label">Nom</label>
            <input v-model="nom" type="text" class="form-control" required />
          </div>
          <div class="mb-3">
            <label class="form-label">Nationalité</label>
            <select v-model="nationaliteIri" class="form-select" required>
              <option
                v-for="nat in nationalities"
                :key="nat.id"
                :value="nat['@id']"
              >
                {{ nat.libelle }}
              </option>
            </select>
          </div>

          <div v-if="error" class="alert alert-danger">{{ error }}</div>

          <div class="d-flex justify-content-between">
            <button
              type="button"
              class="btn btn-secondary"
              @click="router.push('/auteurs')"
            >
              Annuler
            </button>
            <button type="submit" class="btn btn-warning" :disabled="sending">
              {{
                sending ? "Modification..." : "Enregistrer les modifications"
              }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
