# DApp de Certification de Datasets

Ce projet est une application décentralisée (DApp) Web3 complète permettant la soumission, l'évaluation et la certification de jeux de données (datasets) sur la blockchain Ethereum. L'objectif est de créer un écosystème de données de confiance où la qualité est vérifiée par la communauté, et où les créateurs de données sont récompensés pour leurs contributions.

## Fonctionnalités Principales

### 🎨 Interface Utilisateur (UI/UX)
- **Design "Deep Space Glassmorphism" :** Refonte totale du site avec un design moderne, un fond noir profond avec un dégradé radial violet, et des composants en verre dépoli (translucides).
- **Tableau de Bord :** Panneau affichant les statistiques du réseau en temps réel (Nombre total de datasets, Tokens gagnés, Notations effectuées).
- **Animations & Gardes UX :** Indicateurs de chargement, toasts de notification, et badges dynamiques (ex: "⭐ Your Dataset").

### 🔐 Contrat Intelligent (Solidity)
- **Logique de Notation :** Les utilisateurs peuvent noter un dataset de 1 à 5 étoiles.
- **Règles Anti-Fraude :** Un utilisateur ne peut pas noter le même dataset deux fois, et **un créateur ne peut pas noter son propre dataset**.
- **Tokenomics :** Lorsqu'un utilisateur évalue un dataset, le **créateur du dataset** reçoit automatiquement une récompense de **10 Tokens**.

---

## Guide de Démarrage (Déploiement Local avec Ganache)

### 1. Prérequis
- Node.js (v18+)
- Extension de navigateur **MetaMask**
- Logiciel **Ganache** installé (pour la blockchain locale)

### 2. Démarrer Ganache
1. Ouvrez Ganache et créez un "Quickstart" ou un nouveau Workspace.
2. Assurez-vous que le serveur tourne sur `http://127.0.0.1:7545` avec le Chain ID `1337`.

### 3. Smart Contract
```bash
cd smart-contracts
npm install
# Déployer sur Ganache (le script copiera automatiquement l'adresse et l'ABI vers le Frontend)
npx hardhat run scripts/deploy.js --network ganache
```

### 4. Frontend
```bash
cd frontend
npm install
npm run dev
```
Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur. MetaMask vous proposera automatiquement de vous connecter au réseau Ganache.

---

## Critères d'Évaluation des Datasets (Guide de Notation 1 à 5 Étoiles)

Afin d'assurer la haute qualité de l'écosystème, les évaluateurs doivent se baser sur les critères stricts suivants :

### ⭐ 1. Fiabilité et Provenance (Authenticité)
- **Origine :** La source des données est-elle claire, vérifiée et digne de confiance ?
- **Biais :** Les données sont-elles exemptes de biais majeurs ou de manipulations intentionnelles ?

### ⭐ 2. Exhaustivité et Volume (Taille & Profondeur)
- **Quantité :** Le dataset contient-il suffisamment d'enregistrements pour être statistiquement significatif ou pour entraîner un modèle d'IA ?
- **Valeurs manquantes :** Y a-t-il trop de cellules vides, de données "Null" ou d'attributs manquants ?

### ⭐ 3. Qualité et Propreté (Nettoyage)
- **Formatage :** Les données sont-elles bien structurées (CSV, JSON, etc.) et prêtes à l'emploi ?
- **Bruit :** Les données contiennent-elles des doublons, des erreurs de syntaxe, ou des valeurs aberrantes non traitées ?

### ⭐ 4. Utilité et Pertinence (Valeur Pratique)
- **Applicabilité :** Ce dataset résout-il un vrai problème ou est-il très recherché par les développeurs/chercheurs ?
- **Fraîcheur :** Les données sont-elles récentes et à jour, ou sont-elles obsolètes ?

### ⭐ 5. Documentation et Métadonnées (Clarté)
- **Description :** Le créateur a-t-il fourni une explication claire de ce que contient le dataset ?
- **Schéma :** Les colonnes et les attributs sont-ils expliqués ?

**Comment attribuer la note finale :**
- **5 Étoiles :** Excellent. Parfaitement nettoyé, documenté, volumineux, prêt pour le Machine Learning.
- **4 Étoiles :** Très bon. Quelques petites valeurs manquantes mais globalement très utile.
- **3 Étoiles :** Moyen. Manque de documentation ou nécessite un gros travail de nettoyage avant utilisation.
- **2 Étoiles :** Mauvais. Beaucoup de doublons, données obsolètes ou source floue.
- **1 Étoile :** Inutilisable. Faux dataset, spam, ou données totalement corrompues.
