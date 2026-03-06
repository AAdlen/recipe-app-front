# Cahier des charges  – Partie React  
## Application de recettes (CRUD)  
### Avec Vite, React 19 et JSON Server pour simuler le backend

---

## 1. Introduction et objectifs pédagogiques

Ce document vous guide pas à pas pour développer l’interface utilisateur d’une application de recettes de cuisine avec **React 19** et **Vite**. L’application communique avec une **API REST simulée** grâce à **JSON Server**, ce qui vous permet de vous concentrer sur le frontend sans avoir à coder un vrai backend.

Vous allez mettre en pratique les concepts fondamentaux de React :

- Création de composants fonctionnels
- Hooks (`useState`, `useEffect`, `useParams`, `useNavigate`)
- Gestion de formulaires et de champs contrôlés
- Communication avec une API (via `fetch` ou `axios`)
- Routage avec React Router
- Gestion des états de chargement et d’erreur
- Organisation du code et bonnes pratiques

L’approche est progressive : chaque sprint ajoute une fonctionnalité et se termine par une application fonctionnelle.

---

## 2. Prérequis techniques

- **Node.js** (version 18 ou supérieure) installé
- Connaissances de base en HTML, CSS et JavaScript (ES6)
- Un éditeur de code (VS Code recommandé)

---

## 3. Mise en place du projet avec Vite, React 19 et JSON Server

### 3.1. Créer le projet frontend avec Vite

Ouvrez un terminal et exécutez :

```bash
npm create vite@latest recipe-app-front -- --template react
cd recipe-app-front
```

### 3.2. Installer les dépendances nécessaires

- **react-router-dom** pour la navigation
- **axios** pour les appels API (vous pouvez aussi utiliser `fetch`)

```bash
npm install react-router-dom axios
```

### 3.3. Installer et configurer JSON Server (backend simulé)

JSON Server va nous fournir une API REST complète à partir d’un simple fichier JSON.

- Installez JSON Server globalement (ou en dépendance de développement) :

```bash
npm install -g json-server
```

ou en local :

```bash
npm install --save-dev json-server
```

- Créez un fichier `db.json` à la racine du projet (au même niveau que `package.json`). Ce fichier contiendra les données initiales de l'application.

```json
{
  "recipes": [
    {
      "id": 1,
      "title": "Pâtes carbonara",
      "description": "Les vraies pâtes à la romaine",
      "ingredients": ["spaghetti", "œufs", "pecorino", "guanciale", "poivre"],
      "steps": ["Faire revenir le guanciale", "Battre les œufs avec le fromage", "Mélanger le tout hors du feu"],
      "prepTime": 20,
      "category": "plat"
    },
    {
      "id": 2,
      "title": "Salade César",
      "description": "Une salade fraîche et savoureuse",
      "ingredients": ["laitue", "poulet", "parmesan", "croûtons", "sauce César"],
      "steps": ["Griller le poulet", "Laver la laitue", "Mélanger tous les ingrédients"],
      "prepTime": 15,
      "category": "entrée"
    }
  ]
}
```

- Ajoutez un script dans `package.json` pour lancer facilement JSON Server :

```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview",
  "server": "json-server --watch db.json --port 3000"
}
```

### 3.4. Lancer le backend simulé et le frontend

- Dans un premier terminal, lancez JSON Server :

```bash
npm run server
```

Vous devriez voir un message indiquant que le serveur tourne sur `http://localhost:3000`. Les ressources disponibles sont : `http://localhost:3000/recipes`.

- Dans un second terminal, lancez le frontend Vite :

```bash
npm run dev
```

Votre application React est accessible sur `http://localhost:5173`.

### 3.5. Nettoyer les fichiers par défaut

- Supprimez le contenu de `src/App.jsx` et `src/App.css`
- Supprimez les fichiers inutiles comme `src/assets/react.svg`

---

## 4. Organisation des dossiers (à créer)

Créez la structure suivante dans le dossier `src` :

```
src/
|-- components/        # Composants réutilisables (boutons, cartes, etc.)
|-- pages/             # Composants de page (Home, Detail, Formulaire)
|-- services/          # Appels API centralisés
|-- App.jsx            # Composant principal + configuration des routes
|-- main.jsx           # Point d'entrée (déjà présent)
```

---

## 5. Tâches à réaliser (Todos)

### **Sprint 1 – Afficher la liste des recettes**

**Objectif** : Récupérer toutes les recettes depuis l’API JSON Server et les afficher sous forme de cartes.

- [ ] **Créer le service API** (`src/services/api.js`) :
  - Importer `axios` (ou utiliser `fetch`)
  - Définir la base URL : `const API_URL = 'http://localhost:3000/recipes'`
  - Exporter les fonctions :
    - `getRecipes` : GET `API_URL`
    - `getRecipe` : GET `API_URL/:id`
    - `createRecipe` : POST `API_URL`
    - `updateRecipe` : PUT `API_URL/:id`
    - `deleteRecipe` : DELETE `API_URL/:id`
  - Chaque fonction retourne la promesse de la requête.

- [ ] **Créer le composant `HomePage`** (`src/pages/HomePage.jsx`) :
  - États locaux :
    - `recipes` (tableau vide initial)
    - `loading` (booléen)
    - `error` (message ou null)
  - Utiliser `useEffect` pour appeler `getRecipes()` au montage du composant.
  - Mettre à jour les états en fonction de la réponse.
  - Afficher :
    - Un message de chargement si `loading` est vrai
    - Un message d’erreur si `error` n’est pas null
    - Sinon, mapper le tableau `recipes` pour afficher chaque recette

- [ ] **Créer le composant `RecipeCard`** (`src/components/RecipeCard.jsx`) :
  - Reçoit une `recipe` en `props`
  - Affiche : titre, description courte (extrait), temps de préparation, catégorie
  - Ajoute un bouton "Voir détail" (sans action pour l’instant)

- [ ] **Intégrer `RecipeCard` dans `HomePage`** en passant la recette.

- [ ] **Tester** : la liste doit s’afficher correctement (les données viennent de `db.json`).

---

### **Sprint 2 – Navigation et page de détail**

**Objectif** : Mettre en place le routage et afficher le détail complet d’une recette.

- [ ] **Configurer React Router** dans `src/App.jsx` :
  - Importer `BrowserRouter`, `Routes`, `Route` depuis `react-router-dom`
  - Définir les routes :
    - `/` → `HomePage`
    - `/recipe/:id` → `RecipeDetailPage`
    - `/add` → `RecipeFormPage` (à créer)
    - `/edit/:id` → `RecipeFormPage` (à créer)

- [ ] **Créer le composant `RecipeDetailPage`** (`src/pages/RecipeDetailPage.jsx`) :
  - Récupérer l’`id` avec `useParams()`
  - États : `recipe`, `loading`, `error`
  - `useEffect` pour appeler `getRecipe(id)` et mettre à jour les états
  - Afficher :
    - Titre
    - Description
    - Ingrédients (liste à puces)
    - Étapes (liste numérotée)
    - Temps de préparation
    - Catégorie
  - Ajouter des boutons "Modifier" (lien vers `/edit/:id`) et "Supprimer" (action à implémenter plus tard)

- [ ] **Lier la carte au détail** dans `HomePage` :
  - Utiliser `Link` de `react-router-dom` autour de la carte ou du bouton "Voir détail" pour rediriger vers `/recipe/:id`.

- [ ] **Tester** la navigation et l’affichage du détail.

---

### **Sprint 3 – Formulaire d’ajout et d’édition**

**Objectif** : Permettre à l’utilisateur d’ajouter une nouvelle recette ou de modifier une recette existante via un formulaire.

- [ ] **Créer le composant `RecipeFormPage`** (`src/pages/RecipeFormPage.jsx`) :
  - Déterminer le mode :
    - Utiliser `useParams()` pour récupérer un éventuel `id`
    - Si `id` existe → mode édition, sinon mode ajout
  - États :
    - `formData` : objet contenant les champs :
      - `title` (string)
      - `description` (string)
      - `ingredients` (string) – pour la saisie sous forme de texte séparé par des virgules
      - `steps` (string) – pour la saisie sous forme de texte multiligne (une étape par ligne)
      - `prepTime` (number)
      - `category` (string, valeurs possibles : 'entrée', 'plat', 'dessert')
    - `loading` (pour le chargement initial en mode édition)
    - `submitting` (pour désactiver le bouton pendant l’envoi)
    - `error` (éventuel)

- [ ] **En mode édition** :
  - Dans `useEffect`, appeler `getRecipe(id)` pour pré-remplir `formData`
  - Transformer les tableaux en chaînes :
    - `ingredients` : `ingredients.join(', ')`
    - `steps` : `steps.join('\n')`

- [ ] **Gestion du formulaire** :
  - Champs contrôlés avec `value={formData.field}` et `onChange={handleChange}`
  - `handleChange` met à jour l’état correspondant

- [ ] **Soumission** :
  - Empêcher le comportement par défaut
  - Transformer les données :
    - `ingredients` : découper la chaîne par virgule (`split(',').map(i => i.trim())`)
    - `steps` : découper par saut de ligne (`split('\n').filter(s => s.trim() !== '')`)
    - `prepTime` : convertir en nombre (`Number`)
  - Appeler la fonction API appropriée (`createRecipe` ou `updateRecipe`)
  - En cas de succès, rediriger vers la page de détail (ou la liste)
  - Gérer les erreurs (afficher un message)

- [ ] **Bouton "Annuler"** : retour à la page précédente avec `useNavigate()`

- [ ] **Tester** l’ajout et la modification (vérifier que le fichier `db.json` est bien mis à jour).

---

### **Sprint 4 – Suppression et rafraîchissement des données**

**Objectif** : Implémenter la suppression d’une recette et s’assurer que les listes se mettent à jour après chaque opération.

- [ ] **Dans `RecipeDetailPage`** :
  - Ajouter un bouton "Supprimer"
  - Au clic, afficher une confirmation (`window.confirm`)
  - Si confirmé, appeler `deleteRecipe(id)`
  - Après suppression, rediriger vers la liste (`/`)
  - Gérer les erreurs éventuelles

- [ ] **Dans `HomePage`** :
  - Pour que la liste soit mise à jour après un ajout/modification/suppression, on peut :
    - **Option simple** : après chaque action, rediriger vers la liste (`/`). Le composant `HomePage` sera remonté et rechargera les données.
    - **Option plus propre** : définir une fonction `fetchRecipes` dans `HomePage` et la passer aux composants enfants (via props) ou utiliser un contexte. Mais pour ce projet, l’option simple est acceptable.

  - **Alternative** : utiliser un état `refresh` dans `HomePage` et le passer comme dépendance du `useEffect`. Après chaque action, on incrémente `refresh` pour forcer le rechargement. Cela nécessite de remonter l’information depuis le formulaire (lifting state up) – à voir selon votre niveau.

- [ ] **Dans `RecipeCard` (optionnel)** :
  - Si vous avez mis un bouton "Supprimer" directement sur la carte, il faut également gérer la suppression et la mise à jour de la liste.

- [ ] **Tester** le cycle complet : ajout, modification, suppression.

---

### **Sprint 5 – Améliorations (bonus)**

**Objectif** : Rendre l’application plus robuste, agréable et professionnelle.

- [ ] **Indicateurs de chargement** : ajouter des spinners ou des messages "Chargement..." pendant les appels API.
- [ ] **Gestion des erreurs** : afficher des messages explicites pour l’utilisateur (par exemple, avec une petite notification).
- [ ] **Validation du formulaire** : côté client, vérifier que les champs obligatoires ne sont pas vides, que le temps est positif, etc.
- [ ] **Confirmation de suppression** (déjà fait).
- [ ] **Amélioration du style** : utiliser CSS modules, Tailwind, ou un framework comme Bootstrap pour rendre l’interface plus jolie.
- [ ] **Page 404** : créer une page pour les routes inexistantes.
- [ ] **Recherche / filtre** : ajouter un champ de recherche pour filtrer les recettes par titre ou catégorie.
- [ ] **Champs dynamiques** : permettre d’ajouter/supprimer des ingrédients ou des étapes avec des boutons plutôt qu’un simple texte.

---

## 6. Conseils et rappels importants

- **Structure d’un composant** : importez React, définissez la fonction, exportez-la.
- **Hooks** : appelez-les toujours au niveau racine du composant, jamais dans des conditions ou des boucles.
- **Gestion des appels API** : gérez toujours les états `loading` et `error` pour une meilleure expérience utilisateur.
- **Clés dans les listes** : lorsque vous utilisez `map()`, n’oubliez pas l’attribut `key` unique (par exemple `recipe.id`).
- **Navigation programmatique** : utilisez `const navigate = useNavigate();` puis `navigate('/path')`.
- **Communication parent-enfant** : si un composant enfant doit modifier l’état du parent, passez une fonction en prop.
- **JSON Server** : il génère automatiquement des `id` (incrémentaux) lors des créations. Pensez à ne pas inclure `id` dans le corps de vos requêtes POST.

---

## 7. Ressources utiles

- [Documentation officielle de React](https://fr.reactjs.org/)
- [Guide Vite](https://vitejs.dev/guide/)
- [React Router](https://reactrouter.com/)
- [Axios](https://axios-http.com/)
- [JSON Server](https://github.com/typicode/json-server)

---

## 8. Critères d’évaluation (pour l’enseignant)

| Critère | Description |
|--------|-------------|
| **Fonctionnalités** | L’application affiche la liste, le détail, permet l’ajout, la modification et la suppression. |
| **Appels API** | Les requêtes GET, POST, PUT, DELETE sont correctement implémentées et fonctionnent avec JSON Server. |
| **Routage** | Les routes fonctionnent et la navigation est fluide. |
| **Gestion des états** | Les états de chargement et d’erreur sont gérés. |
| **Code** | Le code est organisé (dossiers, composants), les noms sont explicites. |
| **Validation** | Le formulaire est fonctionnel et les données sont correctement transformées. |

---

**Bon développement !**  