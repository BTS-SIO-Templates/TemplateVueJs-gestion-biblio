<script setup>
import { ref, onMounted, watch } from "vue";

const authors = ref([]);
const nationalities = ref([]);
const searchNom = ref("");
const selectedNationalite = ref("");
const loading = ref(false);

// 1. La fonction "moteur" qui sera appelée par tout le monde
const fetchAuthors = async () => {
  loading.value = true;
  const token = localStorage.getItem("authToken");

  // 1. On définit l'URL de base
  const baseUrl = `${import.meta.env.VITE_API_BASE_URL}/auteurs`;

  // 2. On prépare les paramètres
  const params = new URLSearchParams();

  // On n'ajoute le paramètre que s'il y a une valeur saisie
  if (searchNom.value.trim() !== "") {
    params.append("nom", searchNom.value.trim());
  }

  if (selectedNationalite.value !== "") {
    params.append("nationalite", selectedNationalite.value);
  }

  // 3. On assemble l'URL finale
  // params.toString() générera par exemple "nom=Hugo&nationalite.libelle=Française"
  const finalUrl = params.toString()
    ? `${baseUrl}?${params.toString()}`
    : baseUrl;

  try {
    const response = await fetch(finalUrl, {
      headers: { Authorization: `Bearer ${token}` },
    });
    console.log("URL appelée :", finalUrl);
    const data = await response.json();
    console.log("Données reçues de l'API :", data);
    authors.value = data["hydra:member"] || data;
  } catch (err) {
    console.error("Erreur :", err);
  } finally {
    loading.value = false;
  }
};

// 2. LE CHARGEMENT INITIAL (onMounted)
onMounted(async () => {
  // On charge d'abord les nationalités pour le filtre <select>
  const resNat = await fetch(
    `${import.meta.env.VITE_API_BASE_URL}/nationalites`,
  );
  const dataNat = await resNat.json();
  nationalities.value = dataNat["hydra:member"] || dataNat;

  // On lance le premier chargement des auteurs
  await fetchAuthors();
});

// 3. LA SURVEILLANCE (watch)
// Dès que l'utilisateur tape dans l'input ou change le select
watch([searchNom, selectedNationalite], () => {
  fetchAuthors();
});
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
    <div class="card bg-light mb-4">
      <div class="card-body">
        <div class="row g-3">
          <div class="col-md-6">
            <label class="form-label fw-bold">Rechercher par nom</label>
            <input
              v-model="searchNom"
              type="text"
              class="form-control"
              placeholder="Saisissez un nom..."
            />
          </div>

          <div class="col-md-6">
            <label class="form-label fw-bold">Filtrer par nationalité</label>
            <select v-model="selectedNationalite" class="form-select">
              <option value="">Toutes les nationalités</option>
              <option
                v-for="nat in nationalities"
                :key="nat.id"
                :value="nat['@id']"
              >
                {{ nat.libelle }}
              </option>
            </select>
          </div>
        </div>
      </div>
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
