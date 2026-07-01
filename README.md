# HEC Prep - Apprentissage Adaptatif 🎓

Une application web de révision pour les étudiants en Prépa HEC, utilisant l'algorithme SM-2 (SuperMemo 2) et la répétition espacée agressive.

## 🚀 Fonctionnalités

- **Authentification locale** : Connexion simple avec pseudo
- **80 questions hardcodées** : 40 Géopolitique + 40 Mathématiques
- **Mélange QCM + Texte libre** : Deux formats de questions
- **Algorithme SM-2** : Répétition espacée optimisée (4h → 1j → 3j)
- **Révision agressive** : Calendrier court pour apprentissage rapide
- **Indices contextuels** : Jusqu'à 2 indices avant révélation
- **Révélation progressive** : Après 3 mauvaises tentatives
- **Dark Mode minimaliste** : Interface reposante pour longues sessions
- **Offline 100%** : Fonctionne sans internet, données en localStorage
- **Responsive** : Fonctionne sur iPhone, iPad, desktop

## 📱 Utilisation

### Localement (développement)

```bash
cd hec-prep-app

# Lancer un serveur HTTP simple
python3 -m http.server 8000

# Ou avec Node.js
npx http-server
```

Ouvrez `http://localhost:8000` dans votre navigateur.

### Sur iPhone

1. Lancez le serveur local (voir ci-dessus)
2. Trouvez votre adresse IP locale :
   ```bash
   ifconfig | grep inet
   ```
3. Sur iPhone, accédez à `http://VOTRE_IP:8000`
4. (Optionnel) Mettez en favoris ou ajoutez à l'écran d'accueil

## 🏗️ Architecture

```
hec-prep-app/
├── index.html       # Page principale
├── style.css        # Styles (dark mode)
├── app.js          # Logique de l'app
├── sm2.js          # Algorithme SM-2 + StorageManager
├── questions.js    # 100 questions + metadata
└── README.md
```

## 🧠 Algorithme d'Apprentissage (SM-2)

### Calendrier agressif (demandé)

- **1ère bonne réponse** → Révision dans **4 heures**
- **2ème bonne réponse** → Révision dans **1 jour**
- **3ème bonne réponse** → Révision dans **3 jours**
- **Ensuite** → Intervalle multiplié par facteur de difficulté (ease)

### Après mauvaise réponse

- Réinitialisation à **4 heures** de révision
- Facteur de difficulté diminue

## 💾 Storage

Tout est sauvegardé en **localStorage** :
- Profil utilisateur
- Progression par question (SM-2 metadata)
- Historique des tentatives
- Dates de prochaine révision

**Zéro serveur requis** ✅

## 🎯 Questions

**80 questions hardcodées** (40 Géopolitique + 40 Mathématiques)

### Géopolitique (40 questions)

- Producteurs pétroliers
- Géopolitique maritime
- ONU et institutions internationales
- BRICS, OTAN, UE
- Conflits régionaux
- Traités et accords
- Soft power et hard power

### Mathématiques (50 questions)

- Équations et systèmes
- Dérivées et intégrales
- Algèbre linéaire
- Probabilités et statistiques
- Logarithmes et exponentielles
- Trigonométrie
- Géométrie analytique

## 🔄 Workflow d'étude

1. **Login** → Créez ou retrouvez votre compte (pseudo local)
2. **Dashboard** → Voyez le nombre de questions à réviser par matière
3. **Sélectionnez une matière** → Lancez la session de révision
4. **Répondez** → QCM ou texte libre
5. **Retours**:
   - ✅ Bon → Programmé pour révision SM-2
   - ❌ Mauvais → Indice + réessai (max 3)
   - ❌ 3 échecs → Réponse révélée + explication
6. **Progression** → Barre de progression, stats journalières

## 📊 Statistiques

- **Questions totales** : 80
- **Révisées aujourd'hui** : Tracker temps réel
- **Réussite du jour** : % de bonnes réponses

## 🚀 Déploiement GitHub Pages

```bash
# Initialiser git
git init
git add .
git commit -m "feat: Initial commit - HEC Prep avec SM-2"

# Ajouter remote
git remote add origin https://github.com/VOTRE_USERNAME/hec-prep-app.git
git branch -M main
git push -u origin main

# Activer GitHub Pages
# Settings → Pages → Source: main branch
```

Puis accédez à : `https://VOTRE_USERNAME.github.io/hec-prep-app/`

## 🛠️ Technologies

- **Vanilla HTML5** : Aucune dépendance frontend
- **CSS Grid + Flexbox** : Responsive design
- **Vanilla JavaScript** : Classe ES6+
- **localStorage** : Persistence locale
- **SM-2 Algorithm** : Algorithme Anki (prouvé efficace)

## 📝 Prochaines améliorations

- [ ] Exporter/importer progressions
- [ ] Plus de matières (Anglais, Philo, etc.)
- [ ] Graphiques de progression
- [ ] Statistiques par topic
- [ ] Mode dark/light toggle
- [ ] Sync cloud optionnel (Firebase)
- [ ] App mobile native (React Native)

## 📄 Licence

MIT - Libre d'utilisation

---

**Made with ❤️ for HEC students**
