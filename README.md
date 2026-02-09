# Weight Tracker v2 (Expo + React Native)

Application iOS de suivi de poids, pensée pour les débutants, avec des fonctions avancées : onboarding, historique, graphiques, statistiques, rappels, export/import CSV, biométrie, etc.

## ✅ Fonctionnalités principales

- **Onboarding rapide** : objectif, taille optionnelle, date de départ, rappel quotidien.
- **Ajout d’une mesure** : poids, date/heure, note, humeur, photo locale.
- **Historique** : liste + édition + suppression + filtres (7/30/90/365 jours).
- **Graphiques** : courbe poids + moyenne glissante.
- **Stats** : variations 7/30/90 jours, tendance, min/max, projection simple.
- **Notifications** : rappel quotidien + snooze 30 min.
- **Export / Import** : CSV + partage (share sheet).
- **Sécurité** : FaceID/TouchID si disponible.
- **Paramètres** : unité kg/lb, thème, objectif, rappel, mode démo.
- **Données locales** : 100% local (AsyncStorage).

---

## 🧱 Architecture (propre et évolutive)

```
.
├── App.tsx
├── app.json
├── package.json
├── src
│   ├── components      # UI réutilisables
│   ├── constants       # clés de stockage
│   ├── context         # AppContext (state global)
│   ├── data            # données de démo
│   ├── screens         # écrans
│   ├── services        # notifications, biométrie, partage
│   ├── storage         # accès AsyncStorage
│   ├── types           # types TS
│   └── utils           # calculs, CSV, validation
└── __tests__           # tests unitaires
```

---

## 🚀 Lancer l’app en local (débutant)

### 1) Installer Node.js
- Télécharge Node.js **LTS** : https://nodejs.org
- Vérifie l’installation :

```bash
node -v
npm -v
```

### 2) Installer Expo CLI
```bash
npm install -g expo-cli
```

### 3) Installer les dépendances
```bash
npm install
```

### 4) Lancer le projet
```bash
npm run start
```

### 5) Ouvrir sur iPhone avec Expo Go
1. Installe **Expo Go** depuis l’App Store.
2. Assure-toi que ton iPhone et ton ordinateur sont **sur le même Wi-Fi**.
3. Scanne le QR code affiché dans le terminal.

---

## ⚠️ Problèmes courants (et solutions)

- **Le téléphone ne trouve pas l’app** :
  - Vérifie le Wi-Fi.
  - Passe Expo en mode `tunnel` :
    ```bash
    expo start --tunnel
    ```

- **Erreur de dépendances** :
  - Supprime `node_modules` et réinstalle :
    ```bash
    rm -rf node_modules
    npm install
    ```

- **Notifications non visibles** :
  - Autorise les notifications dans iOS.
  - Teste sur **un vrai iPhone** (pas le simulateur).

---

## 🧪 Tests unitaires (stats)

```bash
npm run test
```

---

## ✅ À faire plus tard (version App Store)

- Synchronisation iCloud / backup chiffré.
- Authentification sécurisée + passcode.
- Widgets iOS.
- Périodes personnalisées et annotations.
- Intégration Apple Health.
- Gestion avancée des photos (albums).
- Migration vers SQLite pour grands volumes.

---

## 🗂️ Fichiers principaux

- `App.tsx` : navigation + onboarding + lock biométrique.
- `src/screens/*` : écrans.
- `src/context/AppContext.tsx` : état global (entries + settings).
- `src/utils/stats.ts` : calculs statistiques.
- `src/services/*` : notifications, export/import, biométrie.

---

## 🧩 Notes de design

- Palette claire inspirée des apps santé.
- Cartes arrondies, espacements larges, typographie simple.
- CTA bien visible (“Ajouter une mesure”).

---

## 💡 Conseils débutant

- Commence par lancer l’app et tester l’onboarding.
- Ajoute 2-3 poids de test, puis regarde la courbe.
- Active le mode démo pour voir les stats rapidement.

