
# TP 11 — Communication HTTP entre Frontend et Backend avec Fetch et Axios

## Description
Ce projet React permet de comprendre la communication HTTP entre un frontend et un backend REST à l’aide de :

- Fetch API
- Axios
- JSON Server

Le projet démontre les opérations CRUD, la gestion des erreurs, les uploads de fichiers, le cache, les requêtes parallèles et les appels HTTP asynchrones.

---

# Technologies utilisées

- React.js
- JavaScript ES6
- Fetch API
- Axios
- JSON Server
- CSS3
- LocalStorage
- FormData

---

# Installation du projet

## 1. Création du projet

```bash
npx create-react-app tp11-http-client
cd tp11-http-client
````

## 2. Installation des dépendances

```bash
npm install axios
npm install -g json-server
```

---

# Lancement du projet

## 1. Démarrer JSON Server

```bash
json-server --watch db.json --port 3001
```

## 2. Démarrer React

```bash
npm start
```

---

# Structure du projet

```txt
src/
├── components/
│   ├── FetchStudents.js
│   ├── FetchArticleDetails.js
│   ├── FileSender.js
│   ├── AxiosArticles.js
│   └── AxiosTools.js
├── services/
│   ├── axiosClient.js
│   ├── authManager.js
│   └── cacheManager.js
├── hooks/
│   └── useHttpRequest.js
├── App.js
└── App.css
```

---

# Fonctionnalités réalisées

## Partie Fetch API

* Récupération des étudiants
* Ajout d’étudiants
* Gestion des erreurs HTTP
* Gestion des timeouts avec AbortController
* Récupération des détails d’un article
* Upload de fichiers

## Partie Axios

* Configuration d’une instance Axios
* Intercepteurs de requêtes et réponses
* CRUD complet des articles
* Upload avec barre de progression
* Recherche avec cache
* Requêtes parallèles avec Promise.all

---

# Endpoints API utilisés

```txt
GET    /students
POST   /students

GET    /articles
POST   /articles
DELETE /articles/:id

GET    /messages
```

---

# Différence entre Fetch et Axios

## Fetch API

### Avantages

* API native du navigateur
* Pas besoin d’installation
* Léger et rapide

### Inconvénients

* Gestion des erreurs moins pratique
* Pas de progression upload native
* Plus de code nécessaire

---

## Axios

### Avantages

* Syntaxe plus simple
* Gestion automatique du JSON
* Intercepteurs
* Timeout intégré
* Upload avec progression
* Gestion des erreurs améliorée

### Inconvénients

* Dépendance externe
* Taille supplémentaire du projet

---

# Résultat obtenu

L’application permet :

* D’ajouter et afficher des étudiants
* D’afficher les détails d’articles
* D’envoyer des fichiers
* De créer et supprimer des articles
* D’effectuer des recherches HTTP
* D’utiliser un système de cache
* D’exécuter plusieurs requêtes en parallèle

---

# Conclusion


https://github.com/user-attachments/assets/760929da-005b-4fad-845a-5f2d2c65b0ad




Ce TP nous a permis de comprendre le fonctionnement des communications HTTP dans une application React moderne.

Nous avons appris à utiliser Fetch API et Axios pour envoyer et recevoir des données depuis un backend REST, gérer les erreurs, effectuer des uploads de fichiers et optimiser les performances grâce au cache et aux requêtes parallèles.

---

```
```
