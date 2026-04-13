<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const email = ref("");
const password = ref("");
const error = ref(null);

const handleLogin = async () => {
  error.value = null;
  const loginUrl = `${import.meta.env.VITE_API_BASE_URL}/login_check`;

  try {
    const response = await fetch(loginUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        mail: email.value, // Rappel : votre security.yaml utilise 'mail'
        password: password.value,
      }),
    });

    if (!response.ok) throw new Error("Identifiants invalides");

    const data = await response.json();

    // Stockage du token
    localStorage.setItem("authToken", data.token);

    // Redirection vers la liste
    router.push("/auteurs");
  } catch (err) {
    error.value = err.message;
  }
};
</script>

<template>
  <div class="container mt-5">
    <div class="row justify-content-center">
      <div class="col-md-4">
        <div class="card shadow">
          <div class="card-body">
            <h2 class="text-center mb-4">Connexion</h2>
            <form @submit.prevent="handleLogin">
              <div class="mb-3">
                <label class="form-label">Email</label>
                <input
                  v-model="email"
                  type="email"
                  class="form-control"
                  required
                />
              </div>
              <div class="mb-3">
                <label class="form-label">Mot de passe</label>
                <input
                  v-model="password"
                  type="password"
                  class="form-control"
                  required
                />
              </div>
              <div v-if="error" class="alert alert-danger">{{ error }}</div>
              <button type="submit" class="btn btn-primary w-100">
                Se connecter
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
