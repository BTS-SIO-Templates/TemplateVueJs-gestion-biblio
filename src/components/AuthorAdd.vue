<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const nom = ref("");
const prenom = ref("");
const nationaliteIri = ref(""); // On stockera ici l'IRI (ex: /apiPlatform/nationalites/1)
const nationalities = ref([]); // Pour remplir le menu déroulant
const error = ref(null);
const sending = ref(false);

// 1. Charger les nationalités au montage pour le formulaire
onMounted(async () => {
  try {
    const response = await fetch(
      `${import.meta.env.VITE_API_BASE_URL}/nationalites`,
    );
    const data = await response.json();
    nationalities.value = data["hydra:member"] || data;
  } catch (err) {
    console.error("Impossible de charger les nationalités");
  }
});

const addAuthor = async () => {
  sending.value = true;
  const token = localStorage.getItem("authToken");

  try {
    const response = await fetch(
      `${import.meta.env.VITE_API_BASE_URL}/auteurs`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          nom: nom.value,
          prenom: prenom.value,
          // On envoie l'IRI sélectionné directement
          nationalite: nationaliteIri.value,
        }),
      },
    );

    if (!response.ok) throw new Error("Erreur lors de l'enregistrement.");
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
    <div class="card shadow">
      <div class="card-header bg-primary text-white">
        <h4>Nouvel Auteur</h4>
      </div>
      <div class="card-body">
        <form @submit.prevent="addAuthor">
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
              <option value="">Sélectionnez une nationalité...</option>
              <option
                v-for="nat in nationalities"
                :key="nat.id"
                :value="nat['@id']"
              >
                {{ nat.libelle }}
              </option>
            </select>
          </div>

          <button
            type="submit"
            class="btn btn-success w-100"
            :disabled="sending"
          >
            Enregistrer
          </button>
        </form>
      </div>
    </div>
  </div>
</template>
