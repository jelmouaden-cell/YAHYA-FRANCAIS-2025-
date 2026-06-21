/* ============================================
   L'AVENTURE DE YAHYA - JEUX ÉDUCATIFS
   4 jeux complets : Mémoire, Mots mélangés,
   Quiz rapide, Correspondance
   ============================================ */

// ============================================
// DONNÉES DES JEUX
// ============================================

const MEMORY_CARDS = [
  { id: 1, pair: 'bonjour', french: 'Bonjour', arabic: 'Salam' },
  { id: 2, pair: 'merci', french: 'Merci', arabic: 'Chokran' },
  { id: 3, pair: 'chat', french: 'Le chat', arabic: '9ett' },
  { id: 4, pair: 'chien', french: 'Le chien', arabic: 'Kelb' },
  { id: 5, pair: 'pomme', french: 'La pomme', arabic: 'Tofe77a' },
  { id: 6, pair: 'soleil', french: 'Le soleil', arabic: 'Chems' },
  { id: 7, pair: 'maison', french: 'La maison', arabic: 'Dar' },
  { id: 8, pair: 'ecole', french: "L'école", arabic: 'Madrasa' }
];

const SCRAMBLE_WORDS = [
  { word: 'BONJOUR', hint: 'Salutation du matin', answer: 'BONJOUR' },
  { word: 'MERCI', hint: 'Pour remercier', answer: 'MERCI' },
  { word: 'CHAT', hint: 'Animal qui fait miaou', answer: 'CHAT' },
  { word: 'CHIEN', hint: 'Animal qui aboie', answer: 'CHIEN' },
  { word: 'POMME', hint: 'Fruit rouge ou vert', answer: 'POMME' },
  { word: 'SOLEIL', hint: 'Brille dans le ciel', answer: 'SOLEIL' },
  { word: 'MAISON', hint: 'Endroit où on habite', answer: 'MAISON' },
  { word: 'ECOLE', hint: 'Endroit pour apprendre', answer: 'ECOLE' },
  { word: 'FAMILLE', hint: 'Papa, maman, frères, sœurs', answer: 'FAMILLE' },
  { word: 'AMI', hint: 'Personne que tu aimes bien', answer: 'AMI' },
  { word: 'LIVRE', hint: 'On lit ça', answer: 'LIVRE' },
  { word: 'TABLE', hint: 'Meuble pour manger', answer: 'TABLE' },
  { word: 'ROUGE', hint: 'Couleur du drapeau du Maroc', answer: 'ROUGE' },
  { word: 'BLEU', hint: 'Couleur du ciel', answer: 'BLEU' },
  { word: 'VERT', hint: 'Couleur de l\'herbe', answer: 'VERT' }
];

const QUIZ_QUESTIONS = [
  { question: "Comment dit-on '1' en français ?", options: ["Un", "Deux", "Trois", "Quatre"], correct: 0 },
  { question: "Que signifie 'Bonjour' ?", options: ["Au revoir", "Salam / Bonjour", "Merci", "Oui"], correct: 1 },
  { question: "Comment dit-on 'chat' en arabe ?", options: ["Kelb", "9ett", "3ossfor", "7out"], correct: 1 },
  { question: "Quelle est la couleur du ciel ?", options: ["Rouge", "Bleu", "Vert", "Jaune"], correct: 1 },
  { question: "Combien de jours dans une semaine ?", options: ["5", "6", "7", "8"], correct: 2 },
  { question: "Comment dit-on 'Je m'appelle' ?", options: ["Mon nom est", "Je suis", "J'habite", "J'ai"], correct: 0 },
  { question: "Quel animal fait 'miaou' ?", options: ["Le chien", "Le chat", "L'oiseau", "Le poisson"], correct: 1 },
  { question: "Le verbe 'être' pour 'je' est :", options: ["Es", "Est", "Suis", "Sommes"], correct: 2 },
  { question: "Comment dit-on 'merci' ?", options: ["Chokran / Merci", "Salam", "Au revoir", "Oui"], correct: 0 },
  { question: "Quel fruit est rouge et rond ?", options: ["Banane", "Pomme", "Orange", "Raisin"], correct: 1 },
  { question: "Le 'H' en français est :", options: ["Toujours prononcé", "Muet", "Nasal", "Long"], correct: 1 },
  { question: "Comment dit-on 'la mère' ?", options: ["Le père", "La mère", "Le frère", "La sœur"], correct: 1 },
  { question: "Quel jour vient après lundi ?", options: ["Dimanche", "Mardi", "Mercredi", "Jeudi"], correct: 1 },
  { question: "La couleur de l'herbe est :", options: ["Rouge", "Bleue", "Verte", "Jaune"], correct: 2 },
  { question: "Comment dit-on 'au revoir' ?", options: ["Salam", "Bslama / Au revoir", "Chokran", "Oui"], correct: 1 }
];

const MATCHING_PAIRS = [
  { french: 'Bonjour', arabic: 'Salam' },
  { french: 'Merci', arabic: 'Chokran' },
  { french: 'Au revoir', arabic: 'Bslama' },
  { french: 'Le chat', arabic: '9ett' },
  { french: 'Le chien', arabic: 'Kelb' },
  { french: 'La pomme', arabic: 'Tofe77a' },
  { french: 'Le soleil', arabic: 'Chems' },
  { french: 'La maison', arabic: 'Dar' },
  { french: "L'école", arabic: 'Madrasa' },
  { french: 'Le livre', arabic: 'Ktab' },
  { french: 'La table', arabic: 'Tbela' },
  { french: 'Rouge', arabic: 'Ahmar' }
];

// ============================================
// JEU 1 : MÉMOIRE
// ============================================

function startMemoryGame() {
  const gameContent = document.getElementById('game-content');
  let cards = [];
  let flippedCards = [];
  let matchedPairs = 0;
  let moves = 0;
  let gameStarted = false;
  let startTime = Date.now();

  // Créer les paires de cartes
  const selectedCards = MEMORY_CARDS.slice(0, 6); // 6 paires = 12 cartes
  selectedCards.forEach(card => {
    cards.push({ ...card, type: 'french', content: card.french, flipped: false, matched: false });
    cards.push({ ...card, type: 'arabic', content: card.arabic, flipped: false, matched: false });
  });

  // Mélanger
  cards = shuffleArray(cards);

  // Timer
  if (window.gameTimer) clearInterval(window.gameTimer);
  window.gameTimer = setInterval(() => {
    const elapsed = Math.floor((Date.now() - startTime) / 1000);
    document.getElementById('game-time').textContent = elapsed + 's';
  }, 1000);

  function renderGrid() {
    gameContent.innerHTML = `
      <div class="memory-grid" id="memory-grid">
        ${cards.map((card, idx) => `
          <div class="memory-card ${card.flipped ? 'flipped' : ''} ${card.matched ? 'matched' : ''}" 
               data-index="${idx}" onclick="handleMemoryClick(${idx})">
            <div class="memory-card-front">❓</div>
            <div class="memory-card-back">${card.content}</div>
          </div>
        `).join('')}
      </div>
    `;
  }

  window.handleMemoryClick = function(index) {
    const card = cards[index];
    if (card.flipped || card.matched || flippedCards.length >= 2) return;

    if (!gameStarted) {
      gameStarted = true;
      startTime = Date.now();
    }

    card.flipped = true;
    flippedCards.push({ index, card });
    renderGrid();

    if (flippedCards.length === 2) {
      moves++;
      updateGameStats(matchedPairs * 10, Math.floor((Date.now() - startTime) / 1000), moves);

      const [first, second] = flippedCards;
      if (first.card.pair === second.card.pair && first.card.type !== second.card.type) {
        // Match !
        setTimeout(() => {
          first.card.matched = true;
          second.card.matched = true;
          matchedPairs++;
          flippedCards = [];
          updateGameStats(matchedPairs * 10 + moves, Math.floor((Date.now() - startTime) / 1000), moves);
          renderGrid();

          if (matchedPairs === selectedCards.length) {
            clearInterval(window.gameTimer);
            const time = Math.floor((Date.now() - startTime) / 1000);
            const score = matchedPairs * 10 + Math.max(0, 100 - time);
            const stars = score >= 50 ? 3 : score >= 30 ? 2 : 1;
            setTimeout(() => showGameResult(score, time, stars), 500);
          }
        }, 500);
      } else {
        // Pas de match
        setTimeout(() => {
          first.card.flipped = false;
          second.card.flipped = false;
          flippedCards = [];
          renderGrid();
        }, 1000);
      }
    }
  };

  renderGrid();
}

// ============================================
// JEU 2 : MOTS MÉLANGÉS
// ============================================

function startScrambleGame() {
  const gameContent = document.getElementById('game-content');
  let currentIndex = 0;
  let score = 0;
  let correctAnswers = 0;
  let startTime = Date.now();
  let currentWord = null;

  const gameWords = shuffleArray([...SCRAMBLE_WORDS]).slice(0, 10);

  if (window.gameTimer) clearInterval(window.gameTimer);
  window.gameTimer = setInterval(() => {
    const elapsed = Math.floor((Date.now() - startTime) / 1000);
    document.getElementById('game-time').textContent = elapsed + 's';
  }, 1000);

  function renderWord() {
    if (currentIndex >= gameWords.length) {
      clearInterval(window.gameTimer);
      const time = Math.floor((Date.now() - startTime) / 1000);
      const finalScore = score + correctAnswers * 10;
      const stars = correctAnswers >= 8 ? 3 : correctAnswers >= 5 ? 2 : correctAnswers >= 3 ? 1 : 0;
      showGameResult(finalScore, time, stars);
      return;
    }

    currentWord = gameWords[currentIndex];
    const scrambled = scrambleWord(currentWord.word);

    gameContent.innerHTML = `
      <div class="scramble-word">
        <div style="margin-bottom: 1rem;">
          <span class="badge badge-primary">Mot ${currentIndex + 1} / ${gameWords.length}</span>
        </div>
        <div class="scramble-hint">💡 Indice : ${currentWord.hint}</div>
        <div class="scramble-letters">
          ${scrambled.split('').map((letter, i) => `
            <div class="scramble-letter" style="animation-delay: ${i * 0.05}s">${letter}</div>
          `).join('')}
        </div>
        <div style="margin-top: 1.5rem;">
          <input type="text" class="scramble-input" id="scramble-input" 
                 placeholder="Ton réponse..." maxlength="20" autocomplete="off">
        </div>
        <div style="margin-top: 1rem;">
          <button class="btn btn-primary" onclick="checkScrambleAnswer()">✅ Vérifier</button>
          <button class="btn btn-outline btn-sm" onclick="skipScrambleWord()">⏭️ Passer</button>
        </div>
        <div id="scramble-feedback" style="margin-top: 1rem; font-weight: 700;"></div>
      </div>
    `;

    // Focus automatique
    setTimeout(() => {
      const input = document.getElementById('scramble-input');
      if (input) input.focus();
    }, 100);

    // Entrée pour valider
    const input = document.getElementById('scramble-input');
    if (input) {
      input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') checkScrambleAnswer();
      });
    }
  }

  window.checkScrambleAnswer = function() {
    const input = document.getElementById('scramble-input');
    const feedback = document.getElementById('scramble-feedback');
    if (!input || !feedback) return;

    const answer = input.value.trim().toUpperCase();
    if (!answer) return;

    if (answer === currentWord.answer) {
      correctAnswers++;
      score += 10;
      feedback.innerHTML = '<span style="color: #16A34A;">✅ Correct ! Bravo !</span>';
      updateGameStats(score, Math.floor((Date.now() - startTime) / 1000), currentIndex + 1);

      setTimeout(() => {
        currentIndex++;
        renderWord();
      }, 1000);
    } else {
      feedback.innerHTML = '<span style="color: #DC2626;">❌ Essaie encore !</span>';
      input.value = '';
      input.focus();
    }
  };

  window.skipScrambleWord = function() {
    currentIndex++;
    renderWord();
  };

  renderWord();
}

// ============================================
// JEU 3 : QUIZ RAPIDE
// ============================================

function startQuickQuizGame() {
  const gameContent = document.getElementById('game-content');
  let currentIndex = 0;
  let score = 0;
  let correctCount = 0;
  let timeLeft = 60; // 60 secondes
  let timerInterval = null;

  const gameQuestions = shuffleArray([...QUIZ_QUESTIONS]).slice(0, 10);

  if (window.gameTimer) clearInterval(window.gameTimer);

  function startTimer() {
    timerInterval = setInterval(() => {
      timeLeft--;
      document.getElementById('timer-display').textContent = timeLeft;
      document.getElementById('timer-fill').style.width = (timeLeft / 60 * 100) + '%';
      document.getElementById('game-time').textContent = (60 - timeLeft) + 's';

      if (timeLeft <= 10) {
        document.getElementById('timer-display').style.color = '#DC2626';
      }

      if (timeLeft <= 0) {
        clearInterval(timerInterval);
        endGame();
      }
    }, 1000);
  }

  function renderQuestion() {
    if (currentIndex >= gameQuestions.length) {
      endGame();
      return;
    }

    const q = gameQuestions[currentIndex];

    gameContent.innerHTML = `
      <div class="quick-quiz-timer">
        <div class="timer-display" id="timer-display">${timeLeft}</div>
        <div class="timer-bar">
          <div class="timer-fill" id="timer-fill" style="width: 100%"></div>
        </div>
        <div style="font-size: 0.875rem; color: var(--text-light); margin-top: 0.5rem;">
          Question ${currentIndex + 1} / ${gameQuestions.length}
        </div>
      </div>
      <div class="quiz-question" style="font-size: 1.25rem; margin-bottom: 1.5rem;">${q.question}</div>
      <div class="quiz-options" style="grid-template-columns: 1fr;">
        ${q.options.map((opt, idx) => `
          <button class="quiz-option" onclick="handleQuizAnswer(${idx})" data-index="${idx}">${opt}</button>
        `).join('')}
      </div>
      <div id="quiz-feedback" style="text-align: center; margin-top: 1rem; font-weight: 700; display: none;"></div>
    `;
  }

  window.handleQuizAnswer = function(answerIndex) {
    const q = gameQuestions[currentIndex];
    const isCorrect = answerIndex === q.correct;
    const feedback = document.getElementById('quiz-feedback');

    // Désactiver les boutons
    document.querySelectorAll('.quiz-option').forEach(btn => btn.classList.add('disabled'));
    document.querySelectorAll('.quiz-option')[q.correct].classList.add('correct');

    if (isCorrect) {
      correctCount++;
      score += 10 + timeLeft; // Bonus de temps
      feedback.innerHTML = '<span style="color: #16A34A;">✅ Bonne réponse !</span>';
    } else {
      document.querySelectorAll('.quiz-option')[answerIndex].classList.add('incorrect');
      feedback.innerHTML = '<span style="color: #DC2626;">❌ Mauvaise réponse</span>';
    }

    feedback.style.display = 'block';
    updateGameStats(score, 60 - timeLeft, currentIndex + 1);

    setTimeout(() => {
      currentIndex++;
      renderQuestion();
    }, 1200);
  };

  function endGame() {
    if (timerInterval) clearInterval(timerInterval);
    const time = 60 - timeLeft;
    const stars = correctCount >= 8 ? 3 : correctCount >= 5 ? 2 : correctCount >= 3 ? 1 : 0;
    showGameResult(score, time, stars);
  }

  // Démarrer
  startTimer();
  renderQuestion();
}

// ============================================
// JEU 4 : CORRESPONDANCE
// ============================================

function startMatchingGame() {
  const gameContent = document.getElementById('game-content');
  let selectedItem = null;
  let matchedCount = 0;
  let moves = 0;
  let score = 0;
  let startTime = Date.now();

  // Sélectionner 8 paires aléatoires
  const selectedPairs = shuffleArray([...MATCHING_PAIRS]).slice(0, 8);
  const frenchItems = selectedPairs.map((p, i) => ({ id: i, text: p.french, type: 'french', pairId: i }));
  const arabicItems = selectedPairs.map((p, i) => ({ id: i + 100, text: p.arabic, type: 'arabic', pairId: i }));

  // Mélanger chaque colonne séparément
  const shuffledFrench = shuffleArray([...frenchItems]);
  const shuffledArabic = shuffleArray([...arabicItems]);

  if (window.gameTimer) clearInterval(window.gameTimer);
  window.gameTimer = setInterval(() => {
    const elapsed = Math.floor((Date.now() - startTime) / 1000);
    document.getElementById('game-time').textContent = elapsed + 's';
  }, 1000);

  function renderMatching() {
    gameContent.innerHTML = `
      <div class="matching-container">
        <div class="matching-column">
          <h4 style="text-align: center; margin-bottom: 1rem; color: var(--primary);">🇫🇷 Français</h4>
          ${shuffledFrench.map(item => `
            <div class="matching-item ${item.matched ? 'matched' : ''} ${item.selected ? 'selected' : ''}" 
                 data-id="${item.id}" onclick="handleMatchingClick(${item.id})">
              ${item.text}
            </div>
          `).join('')}
        </div>
        <div class="matching-column">
          <h4 style="text-align: center; margin-bottom: 1rem; color: var(--secondary);">🇲🇦 Arabe</h4>
          ${shuffledArabic.map(item => `
            <div class="matching-item ${item.matched ? 'matched' : ''} ${item.selected ? 'selected' : ''}" 
                 data-id="${item.id}" onclick="handleMatchingClick(${item.id})">
              ${item.text}
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  function getItemById(id) {
    return shuffledFrench.find(i => i.id === id) || shuffledArabic.find(i => i.id === id);
  }

  window.handleMatchingClick = function(id) {
    const item = getItemById(id);
    if (!item || item.matched) return;

    if (!selectedItem) {
      // Sélectionner le premier élément
      selectedItem = item;
      item.selected = true;
      renderMatching();
    } else {
      // Sélectionner le deuxième élément
      moves++;
      const first = selectedItem;
      const second = item;

      // Vérifier si c'est une paire
      if (first.pairId === second.pairId && first.type !== second.type) {
        // Match !
        first.matched = true;
        second.matched = true;
        matchedCount++;
        score += 10 + Math.max(0, 50 - moves);
        updateGameStats(score, Math.floor((Date.now() - startTime) / 1000), moves);

        // Jouer un son visuel
        Confetti.launch(1000);
      } else {
        // Mauvaise paire
        first.selected = false;
        second.selected = false;

        // Animation d'erreur
        const firstEl = document.querySelector(`[data-id="${first.id}"]`);
        const secondEl = document.querySelector(`[data-id="${second.id}"]`);
        if (firstEl) firstEl.classList.add('wrong');
        if (secondEl) secondEl.classList.add('wrong');

        setTimeout(() => {
          if (firstEl) firstEl.classList.remove('wrong');
          if (secondEl) secondEl.classList.remove('wrong');
        }, 500);
      }

      selectedItem = null;
      renderMatching();

      // Vérifier si le jeu est terminé
      if (matchedCount === selectedPairs.length) {
        clearInterval(window.gameTimer);
        const time = Math.floor((Date.now() - startTime) / 1000);
        const stars = score >= 60 ? 3 : score >= 40 ? 2 : 1;
        setTimeout(() => showGameResult(score, time, stars), 500);
      }
    }
  };

  renderMatching();
}

// ============================================
// UTILITAIRES
// ============================================

function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function scrambleWord(word) {
  let scrambled;
  do {
    scrambled = word.split('').sort(() => Math.random() - 0.5).join('');
  } while (scrambled === word && word.length > 1);
  return scrambled;
}

// Exposer les fonctions globalement
window.startMemoryGame = startMemoryGame;
window.startScrambleGame = startScrambleGame;
window.startQuickQuizGame = startQuickQuizGame;
window.startMatchingGame = startMatchingGame;
window.shuffleArray = shuffleArray;
window.scrambleWord = scrambleWord;
