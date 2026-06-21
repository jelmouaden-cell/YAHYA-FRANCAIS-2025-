# 🚀 L'Aventure de Yahya

## Plateforme Éducative de Français pour les Vacances d'Été

Une plateforme web complète et interactive pour aider Yahya Armich, élève marocain de 5e/6e année primaire, à améliorer son français pendant les vacances d'été.

---

## 📋 Sommaire

- [Description](#description)
- [Fonctionnalités](#fonctionnalités)
- [Technologies](#technologies)
- [Installation](#installation)
- [Utilisation](#utilisation)
- [Structure du projet](#structure-du-projet)
- [Programme des 20 leçons](#programme-des-20-leçons)
- [Les 4 jeux éducatifs](#les-4-jeux-éducatifs)
- [Système de progression](#système-de-progression)
- [Certificat](#certificat)
- [Déploiement](#déploiement)
- [Licence](#licence)

---

## 📝 Description

"L'Aventure de Yahya" est une plateforme éducative complète conçue spécialement pour Yahya Armich. Elle propose :

- **20 leçons de français** réparties sur 4 semaines
- **4 jeux éducatifs** interactifs
- Un **système de progression** avec étoiles et badges
- Un **certificat de réussite** personnalisé

Le design est moderne, coloré et adapté aux enfants, avec une interface intuitive et responsive.

---

## ✨ Fonctionnalités

### 📚 20 Leçons Progressives
- Contenu complet avec explications, vocabulaire et exemples
- Mini quiz interactifs à la fin de chaque leçon
- Système d'étoiles basé sur les résultats des quiz

### 🎮 4 Jeux Éducatifs
- **Jeu de Mémoire** : Trouve les paires de mots français-arabe
- **Mots Mélangés** : Remets les lettres dans le bon ordre
- **Quiz Rapide** : Réponds aux questions contre la montre
- **Correspondance** : Associe les mots français à leur traduction

### ⭐ Système de Progression
- Étoiles gagnées à chaque leçon et jeu
- 12 badges à collectionner
- Barre de progression visuelle
- Sauvegarde automatique dans le navigateur (localStorage)

### 🏆 Certificat de Réussite
- Débloqué après les 20 leçons
- Personnalisé avec le nom de Yahya
- Date automatique
- Bouton imprimer et télécharger en PDF

### 📱 Responsive Design
- Parfaitement utilisable sur téléphone, tablette et ordinateur
- Interface adaptée aux écrans de toutes tailles

---

## 🛠️ Technologies

- **HTML5** - Structure sémantique
- **CSS3** - Design moderne avec variables CSS, flexbox, grid et animations
- **JavaScript (Vanilla)** - Logique interactive sans dépendances externes
- **localStorage** - Sauvegarde des progrès

**Aucune dépendance externe obligatoire** - Le projet fonctionne immédiatement après téléchargement.

---

## 🚀 Installation

### Méthode 1 : Téléchargement direct

1. Télécharge le dossier `yahya-francais`
2. Ouvre le fichier `index.html` dans ton navigateur
3. C'est prêt !

### Méthode 2 : Cloner le dépôt

```bash
git clone https://github.com/utilisateur/yahya-francais.git
cd yahya-francais
# Ouvre index.html dans ton navigateur
```

### Méthode 3 : Serveur local (recommandé pour le développement)

```bash
cd yahya-francais
# Avec Python 3
python -m http.server 8000
# Avec Node.js
npx serve .
# Avec PHP
php -S localhost:8000
```

Puis ouvre `http://localhost:8000` dans ton navigateur.

---

## 🎮 Utilisation

### Page d'Accueil
- Voir ta progression globale
- Accéder rapidement aux leçons, jeux et certificat
- Visualiser les badges débloqués

### Leçons
- Naviguer par semaine ou voir toutes les leçons
- Chaque leçon contient : explication, vocabulaire, exemples, quiz
- Gagne jusqu'à 3 étoiles par quiz
- Les leçons se débloquent au fur et à mesure

### Jeux
- 4 jeux pour réviser en s'amusant
- Chaque jeu a son propre système de score
- Gagne des étoiles supplémentaires

### Certificat
- Se débloque automatiquement après les 20 leçons
- Peut être imprimé ou téléchargé en PDF

---

## 📁 Structure du projet

```
yahya-francais/
│
├── index.html          # Page d'accueil
├── lecons.html         # Page des 20 leçons
├── jeux.html           # Page des 4 jeux
├── certificat.html     # Page du certificat
├── styles.css          # Styles globaux (CSS)
├── script.js           # Logique principale
├── lecons.js           # Contenu des 20 leçons + quiz
├── jeux.js             # Logique des 4 jeux
├── certificat.js       # Logique du certificat
└── README.md           # Ce fichier
```

---

## 📅 Programme des 20 Leçons

### Semaine 1 - Les bases
| Leçon | Titre | Objectif |
|-------|-------|----------|
| 1 | L'Alphabet français | Apprendre les 26 lettres |
| 2 | La Prononciation | Maîtriser les sons de base |
| 3 | Les Salutations | Saluer et prendre congé |
| 4 | Se présenter | Dire son nom, âge, origine |
| 5 | Les Nombres (1-20) | Compter de 1 à 20 |

### Semaine 2 - Le monde autour de toi
| Leçon | Titre | Objectif |
|-------|-------|----------|
| 6 | La Famille | Vocabulaire de la famille |
| 7 | L'École | Objets et lieux de l'école |
| 8 | Les Couleurs | Apprendre les couleurs |
| 9 | Les Jours de la semaine | Les 7 jours |
| 10 | Révision Semaine 2 | Réviser les leçons 6-9 |

### Semaine 3 - Communication
| Leçon | Titre | Objectif |
|-------|-------|----------|
| 11 | Je suis / Tu es | Le verbe être |
| 12 | Les Animaux | Vocabulaire des animaux |
| 13 | Les Fruits | Fruits et légumes |
| 14 | Questions simples | Poser des questions |
| 15 | Révision Semaine 3 | Réviser les leçons 11-14 |

### Semaine 4 - Lecture et écriture
| Leçon | Titre | Objectif |
|-------|-------|----------|
| 16 | Lecture simple | Lire de courts textes |
| 17 | Compréhension | Comprendre un texte |
| 18 | Écriture | Écrire des phrases simples |
| 19 | Lecture avec audio | Lire et écouter |
| 20 | Évaluation finale | Bilan complet |

---

## 🎮 Les 4 Jeux Éducatifs

### 1. 🧠 Jeu de Mémoire
- 12 cartes (6 paires français-arabe)
- Retourne les cartes pour trouver les paires
- Score basé sur le nombre de coups et le temps
- Entraîne la mémoire visuelle

### 2. 🔤 Mots Mélangés
- 10 mots à découvrir
- Les lettres sont mélangées
- Indices fournis pour chaque mot
- Score basé sur le nombre de mots trouvés

### 3. ⚡ Quiz Rapide
- 10 questions à choix multiples
- Chronomètre de 60 secondes
- Bonus de temps pour les réponses rapides
- Questions variées sur tout le programme

### 4. 🎯 Correspondance
- 8 paires de mots français-arabe
- Clique sur un mot français puis sur sa traduction
- Score basé sur le nombre de coups
- Effets visuels pour les bonnes et mauvaises paires

---

## ⭐ Système de Progression

### Étoiles
- Gagnées en complétant les quiz des leçons (0-3 étoiles)
- Gagnées en jouant aux jeux (0-3 étoiles)
- Total possible : 60+ étoiles

### Badges (12 à collectionner)
| Badge | Condition | Icône |
|-------|-----------|-------|
| Premier pas | Terminer la 1ère leçon | 🌟 |
| Bon début | Terminer 5 leçons | 📚 |
| À mi-parcours | Terminer 10 leçons | 🎯 |
| Presque là | Terminer 15 leçons | 🚀 |
| Champion | Terminer les 20 leçons | 🏆 |
| Brillant | Gagner 10 étoiles | ⭐ |
| Étoile filante | Gagner 30 étoiles | ✨ |
| Semaine 1 | Terminer la semaine 1 | 📅 |
| Semaine 2 | Terminer la semaine 2 | 📅 |
| Semaine 3 | Terminer la semaine 3 | 📅 |
| Semaine 4 | Terminer la semaine 4 | 📅 |

### Sauvegarde
- Les progrès sont sauvegardés automatiquement dans le navigateur
- Fonctionne même après fermeture du navigateur
- Pas besoin de compte ou de connexion

---

## 🏆 Certificat

Le certificat se débloque automatiquement quand les 20 leçons sont terminées.

**Contenu du certificat :**
- Titre : "CERTIFICAT DE RÉUSSITE"
- Nom : Yahya Armich
- Programme : Français - Vacances d'été 2025
- Statistiques : leçons, étoiles, badges
- Date automatique
- Signature numérique

**Actions possibles :**
- 🖨️ Imprimer le certificat
- 💾 Télécharger en PDF (nécessite jsPDF)

---

## 🌐 Déploiement

### GitHub Pages

1. Crée un dépôt GitHub
2. Pousse les fichiers :
```bash
git init
git add .
git commit -m "Premier commit - Plateforme Yahya"
git branch -M main
git remote add origin https://github.com/UTILISATEUR/yahya-francais.git
git push -u origin main
```
3. Va dans **Settings > Pages**
4. Sélectionne la branche **main** et le dossier **root**
5. Clique sur **Save**
6. Ton site sera disponible à `https://UTILISATEUR.github.io/yahya-francais/`

### Netlify

1. Va sur [netlify.com](https://netlify.com)
2. Glisse-dépose le dossier `yahya-francais`
3. C'est en ligne !

### Vercel

1. Va sur [vercel.com](https://vercel.com)
2. Importe le dépôt GitHub
3. Déploiement automatique !

---

## 📝 Notes

### Réinitialisation des progrès
Pour réinitialiser tous les progrès, ouvre la console du navigateur (F12) et tape :
```javascript
Progression.reset();
```

### Compatibilité
- Chrome / Edge : ✅ Recommandé
- Firefox : ✅ Compatible
- Safari : ✅ Compatible
- Mobile (iOS/Android) : ✅ Responsive

### Performance
- Temps de chargement : < 1 seconde
- Pas de requêtes réseau (sauf pour jsPDF en option)
- Fonctionne hors-ligne après le premier chargement

---

## ❤️ Crédits

- **Créé pour** : Yahya Armich
- **Programme** : Français pour les vacances d'été 2025
- **Pays** : Maroc 🇲🇦
- **Niveau** : 5e / 6e année primaire

**Bonne chance Yahya ! Tu vas réussir ! 🚀⭐**

---

## 📄 Licence

Ce projet est destiné à un usage éducatif personnel pour Yahya Armich.

---

<p align="center">
  <strong>🚀 L'Aventure de Yahya 🚀</strong><br>
  <em>Apprends le français en t'amusant !</em><br><br>
  ⭐ Fait avec amour pour Yahya ⭐
</p>
