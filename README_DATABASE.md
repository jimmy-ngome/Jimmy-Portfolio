# Configuration Database et Vercel Blob

Ce guide explique comment configurer Neon PostgreSQL et Vercel Blob Storage pour votre portfolio.

## 📋 Prérequis

1. Un compte [Neon](https://neon.tech) (base de données PostgreSQL)
2. Un compte [Vercel](https://vercel.com) avec un projet Blob Storage configuré

## 🗄️ Configuration Neon PostgreSQL

### 1. Créer la base de données

1. Connectez-vous à votre compte Neon
2. Créez un nouveau projet ou utilisez un projet existant
3. Copiez votre **Connection String** (format: `postgresql://user:password@host:port/database?sslmode=require`)

### 2. Exécuter le schéma SQL

1. Ouvrez l'éditeur SQL dans votre dashboard Neon
2. Copiez le contenu du fichier `database/schema.sql`
3. Exécutez le script pour créer les tables et les données initiales

### 3. Variables d'environnement

Ajoutez votre `DATABASE_URL` dans Vercel :
- Allez dans votre projet Vercel → Settings → Environment Variables
- Ajoutez `DATABASE_URL` avec votre connection string

## 📦 Configuration Vercel Blob Storage

### 1. Créer un Blob Store

1. Dans votre dashboard Vercel, allez dans **Storage**
2. Cliquez sur **Create Database** → **Blob**
3. Donnez un nom à votre store (ex: `portfolio-media`)

### 2. Obtenir le token

1. Dans votre Blob Store, allez dans **Settings**
2. Copiez le **Read/Write Token**

### 3. Variables d'environnement

Ajoutez le token dans Vercel :
- Allez dans votre projet Vercel → Settings → Environment Variables
- Ajoutez `BLOB_READ_WRITE_TOKEN` avec votre token

## 🔧 Configuration locale

### 1. Créer le fichier `.env.local`

Créez un fichier `.env.local` à la racine du projet avec :

```env
DATABASE_URL=postgresql://user:password@host:port/database?sslmode=require
BLOB_READ_WRITE_TOKEN=vercel_blob_rw_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
VITE_API_URL=http://localhost:3000/api
```

### 2. Installer Vercel CLI (pour tester les API routes localement)

```bash
npm install -g vercel
```

### 3. Tester localement

Pour tester les API routes avec Vercel CLI :

```bash
vercel dev
```

## 🚀 Déploiement sur Vercel

1. **Connecter votre repo GitHub** à Vercel
2. **Ajouter les variables d'environnement** dans Vercel Dashboard :
   - `DATABASE_URL`
   - `BLOB_READ_WRITE_TOKEN`
3. **Déployer** : Vercel détectera automatiquement les API routes dans le dossier `api/`

## 📁 Structure des fichiers

```
├── api/
│   ├── lib/
│   │   └── db.js              # Connexion Neon
│   ├── projects.js            # API projets
│   ├── videos.js              # API vidéos
│   ├── settings.js            # API paramètres
│   └── upload.js              # API upload vers Blob
├── database/
│   └── schema.sql             # Schéma de base de données
├── src/
│   ├── lib/
│   │   └── api.js             # Client API frontend
│   └── context/
│       └── PortfolioContext.jsx # Context avec intégration API
└── vercel.json                # Configuration Vercel
```

## 🔍 Vérification

Une fois configuré, votre application devrait :
- ✅ Charger les projets depuis Neon
- ✅ Charger les vidéos depuis Neon
- ✅ Permettre l'upload de fichiers vers Vercel Blob
- ✅ Sauvegarder les modifications dans Neon

## 🐛 Dépannage

### Erreur de connexion à la base de données
- Vérifiez que `DATABASE_URL` est correctement configuré
- Vérifiez que votre IP est autorisée dans Neon (si nécessaire)

### Erreur d'upload vers Blob
- Vérifiez que `BLOB_READ_WRITE_TOKEN` est correct
- Vérifiez que le Blob Store est actif dans Vercel

### Les API routes ne fonctionnent pas
- Vérifiez que les fichiers dans `api/` sont bien déployés
- Vérifiez les logs dans Vercel Dashboard → Functions

