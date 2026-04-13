<script setup>
import { ref, onMounted, computed } from "vue";
import { useRouter, useRoute } from "vue-router";

const router = useRouter();
const route = useRoute();

// États du formulaire
const nom = ref("");
const prenom = ref("");
const nationaliteIri = ref("");
const nationalities = ref([]);
const loading = ref(false);
const sending = ref(false);

// Mode : si on a un ID dans l'URL, on est en modification
const isEdit = computed(() => !!route.params.id);
const authorId = route.params.id;

onMounted(async () => {
  loading.value = true;
  const token = localStorage.getItem("authToken");

  try {
    // 1. Charger les nationalités (nécessaire dans les deux modes)
    const resNat = await fetch(
      `${import.meta.env.VITE_API_BASE_URL}/nationalites`,
    );
    const dataNat = await resNat.json();
    nationalities.value = dataNat["hydra:member"] || dataNat;

    // 2. Si mode EDIT, charger les données de l'auteur
    if (isEdit.value) {
      const resAuth = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/auteurs/${authorId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      const author = await resAuth.json();
      nom.value = author.nom;
      prenom.value = author.prenom;
      nationaliteIri.value = author.nationalite["@id"];
    }
  } catch (err) {
    console.error("Erreur de chargement", err);
  } finally {
    loading.value = false;
  }
});

const saveAuthor = async () => {
  sending.value = true;
  const token = localStorage.getItem("authToken");

  // Configuration dynamique de la requête
  const url = isEdit.value
    ? `${import.meta.env.VITE_API_BASE_URL}/auteurs/${authorId}`
    : `${import.meta.env.VITE_API_BASE_URL}/auteurs`;

  const method = isEdit.value ? "PUT" : "POST";

  try {
    const response = await fetch(url, {
      method: method,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        nom: nom.value,
        prenom: prenom.value,
        nationalite: nationaliteIri.value,
      }),
    });

    if (!response.ok) throw new Error("Erreur lors de l'enregistrement");
    router.push("/auteurs");
  } catch (err) {
    alert(err.message);
  } finally {
    sending.value = false;
  }
};
</script>

<template>
  <div class="container mt-5">
    <div class="card shadow">
      <div
        :class="[
          'card-header text-white',
          isEdit ? 'bg-warning text-dark' : 'bg-primary',
        ]"
      >
        <h2 class="h4 mb-0">
          {{ isEdit ? "Modifier l'auteur" : "Ajouter un auteur" }}
        </h2>
      </div>
      <div class="card-body">
        <div v-if="loading" class="text-center">Chargement...</div>
        <form v-else @submit.prevent="saveAuthor">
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
              <option value="">Choisir...</option>
              <option v-for="n in nationalities" :key="n.id" :value="n['@id']">
                {{ n.libelle }}
              </option>
            </select>
          </div>

          <div class="d-flex justify-content-between mt-4">
            <button
              type="button"
              class="btn btn-secondary"
              @click="router.push('/auteurs')"
            >
              Annuler
            </button>
            <button
              type="submit"
              class="btn"
              :class="isEdit ? 'btn-warning' : 'btn-primary'"
              :disabled="sending"
            >
              {{
                sending
                  ? "Opération en cours..."
                  : isEdit
                    ? "Enregistrer les modifications"
                    : "Créer l'auteur"
              }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
