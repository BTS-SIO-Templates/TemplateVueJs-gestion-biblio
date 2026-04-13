# Vue 3 + Vite

# 🚀 Projet Frontend Vue.js 3

Bienvenue dans ce projet de développement Frontend ! Ce projet va vous permettre de consommer l'API de gestion des auteurs que vous avez développée avec **Symfony & API Platform**.

---

## 🛠️ Configuration de l'environnement

L'environnement de développement est entièrement pré-configuré via **GitHub Codespaces**.
Dès l'ouverture du Codespace :

1. Les extensions nécessaires (**Volar**, **Snippets**) s'installent automatiquement.
2. Les bibliothèques du projet (dépendances) sont installées automatiquement.

---

## 💻 Commandes Principales

Ouvrez un terminal dans VS Code et utilisez les commandes suivantes :

### 1. Lancer le serveur de développement

C'est la commande que vous utiliserez le plus. Elle permet de voir votre site en direct.

```bash
npm run dev
```

### 2. Si vous avez besoin d'installer un nouvel outil (ex: une bibliothèque d'icônes ou de graphiques)

```bash
npm install <nom-du-paquet>
```

### 3. Compiler pour la production

```bash
npm run build
```

## 📂 Structure du Projet

| Dossier / Fichier     | Rôle                                                                               |
| :-------------------- | :--------------------------------------------------------------------------------- |
| **`.devcontainer/`**  | Configuration de l'environnement GitHub Codespaces (extensions, Node.js).          |
| **`src/components/`** | Contient vos composants Vue réutilisables (ex: `AuthorList.vue`).                  |
| **`src/router/`**     | Configuration du routage pour naviguer entre les pages (ex: `/login`, `/auteurs`). |
| **`src/assets/`**     | Fichiers statiques comme les images, logos ou fichiers CSS globaux.                |
| **`src/App.vue`**     | Composant racine (le "parent") qui contient le point d'ancrage des routes.         |
| **`src/main.js`**     | Point d'entrée JavaScript : il initialise Vue et charge les plugins (Router).      |
| **`index.html`**      | Le fichier HTML principal où l'application Vue est injectée.                       |
| **`package.json`**    | Liste des dépendances (librairies) et scripts de lancement du projet.              |

---

## ⚡ Snippets (Raccourcis de code)

Pour coder plus vite, saisissez le raccourci dans un fichier `.vue` et appuyez sur **Tabulation** ou **Entrée**.

### 1. Structure de base

- `vbase-3-setup` : Génère le squelette complet d'un composant (Template, Script Setup et Style).

### 2. Logique et Données

- `vref` : Crée une variable réactive : `const name = ref(initialValue)`.
- `vonmounted` : Génère le hook de cycle de vie `onMounted(() => { ... })`.
- `clg` : Génère un `console.log(object)`.

### 3. Directives de Template (HTML)

- `vfor` : Génère une boucle : `v-for="item in items" :key="item.id"`.
- `vif` : Génère une condition d'affichage : `v-if="condition"`.
- `vmodel` : Crée une liaison de données sur un input (Two-way binding).

### 4. Routage

- `vrouter` : Importe et initialise `useRouter` ou `useRoute` pour la navigation.

