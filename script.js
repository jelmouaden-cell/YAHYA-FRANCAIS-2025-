/* ============================================
   L'AVENTURE DE YAHYA - SCRIPT PRINCIPAL
   Gestion de la progression, localStorage,
   navigation, et utilitaires globaux
   ============================================ */

// ============================================
// CONSTANTES ET DONNÉES
// ============================================

const APP_NAME = 'YahyaFrancais';
const TOTAL_LESSONS = 20;
const TOTAL_WEEKS = 4;

const LESSONS_DATA = [
  // Semaine 1
  { id: 1, week: 1, title: "L'Alphabet français", objective: "Apprendre les 26 lettres de l'alphabet français", icon: "🔤" },
  { id: 2, week: 1, title: "La Prononciation", objective: "Maîtriser les sons de base en français", icon: "🗣️" },
  { id: 3, week: 1, title: "Les Salutations", objective: "Apprendre à saluer et prendre congé", icon: "👋" },
  { id: 4, week: 1, title: "Se présenter", objective: "Dire son nom, son âge et d'où on vient", icon: "🧑" },
  { id: 5, week: 1, title: "Les Nombres (1-20)", objective: "Compter de 1 à 20 en français", icon: "🔢" },
  // Semaine 2
  { id: 6, week: 2, title: "La Famille", objective: "Vocabulaire de la famille", icon: "👨‍👩‍👧‍👦" },
  { id: 7, week: 2, title: "L'École", objective: "Les objets et lieux de l'école", icon: "🏫" },
  { id: 8, week: 2, title: "Les Couleurs", objective: "Apprendre les couleurs en français", icon: "🎨" },
  { id: 9, week: 2, title: "Les Jours de la semaine", objective: "Les 7 jours et leur ordre", icon: "📅" },
  { id: 10, week: 2, title: "Révision Semaine 2", objective: "Réviser les leçons 6 à 9", icon: "📝" },
  // Semaine 3
  { id: 11, week: 3, title: "Je suis / Tu es", objective: "Le verbe être au présent", icon: "✅" },
  { id: 12, week: 3, title: "Les Animaux", objective: "Vocabulaire des animaux", icon: "🐾" },
  { id: 13, week: 3, title: "Les Fruits", objective: "Les fruits et légumes", icon: "🍎" },
  { id: 14, week: 3, title: "Questions simples", objective: "Poser des questions de base", icon: "❓" },
  { id: 15, week: 3, title: "Révision Semaine 3", objective: "Réviser les leçons 11 à 14", icon: "📝" },
  // Semaine 4
  { id: 16, week: 4, title: "Lecture simple", objective: "Lire de courts textes", icon: "📖" },
  { id: 17, week: 4, title: "Compréhension", objective: "Comprendre un texte court", icon: "🧠" },
  { id: 18, week: 4, title: "Écriture", objective: "Écrire des phrases simples", icon: "✍️" },
  { id: 19, week: 4, title: "Lecture avec audio", objective: "Lire et écouter en même temps", icon: "🎧" },
  { id: 20, week: 4, title: "Évaluation finale", objective: "Bilan de tout le programme", icon: "🏆" }
];

// ============================================
// GESTION DU LOCALSTORAGE
// ============================================

const Storage = {
  getKey(key) {
    return `${APP_NAME}_${key}`;
  },

  get(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(this.getKey(key));
      return item ? JSON.parse(item) : defaultValue;
    } catch (e) {
      console.warn('Erreur lecture localStorage:', e);
      return defaultValue;
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(this.getKey(key), JSON.stringify(value));
      return true;
    } catch (e) {
      console.warn('Erreur écriture localStorage:', e);
      return false;
    }
  },

  remove(key) {
    try {
      localStorage.removeItem(this.getKey(key));
    } catch (e) {
      console.warn('Erreur suppression localStorage:', e);
    }
  },

  clear() {
    try {
      Object.keys(localStorage)
        .filter(k => k.startsWith(APP_NAME))
        .forEach(k => localStorage.removeItem(k));
    } catch (e) {
      console.warn('Erreur nettoyage localStorage:', e);
    }
  }
};

// ============================================
// GESTION DE LA PROGRESSION
// ============================================

const Progression = {
  init() {
    if (!Storage.get('initialized', false)) {
      Storage.set('lessonsCompleted', []);
      Storage.set('stars', 0);
      Storage.set('badges', []);
      Storage.set('quizScores', {});
      Storage.set('gameScores', {});
      Storage.set('totalScore', 0);
      Storage.set('initialized', true);
      Storage.set('startDate', new Date().toISOString());
    }
  },

  reset() {
    Storage.clear();
    this.init();
    window.location.reload();
  },

  getCompletedLessons() {
    return Storage.get('lessonsCompleted', []);
  },

  isLessonCompleted(lessonId) {
    return this.getCompletedLessons().includes(lessonId);
  },

  completeLesson(lessonId, stars = 1) {
    const completed = this.getCompletedLessons();
    if (!completed.includes(lessonId)) {
      completed.push(lessonId);
      Storage.set('lessonsCompleted', completed);
      this.addStars(stars);
      this.checkBadges();
      this.checkCertificate();
      return true;
    }
    return false;
  },

  getStars() {
    return Storage.get('stars', 0);
  },

  addStars(count) {
    const current = this.getStars();
    Storage.set('stars', current + count);
    return current + count;
  },

  getBadges() {
    return Storage.get('badges', []);
  },

  addBadge(badgeId) {
    const badges = this.getBadges();
    if (!badges.includes(badgeId)) {
      badges.push(badgeId);
      Storage.set('badges', badges);
      return true;
    }
    return false;
  },

  getProgress() {
    const completed = this.getCompletedLessons().length;
    return Math.round((completed / TOTAL_LESSONS) * 100);
  },

  getQuizScore(lessonId) {
    const scores = Storage.get('quizScores', {});
    return scores[lessonId] || 0;
  },

  setQuizScore(lessonId, score) {
    const scores = Storage.get('quizScores', {});
    scores[lessonId] = score;
    Storage.set('quizScores', scores);
  },

  getWeekProgress(week) {
    const weekLessons = LESSONS_DATA.filter(l => l.week === week);
    const completed = this.getCompletedLessons();
    const weekCompleted = weekLessons.filter(l => completed.includes(l.id)).length;
    return {
      total: weekLessons.length,
      completed: weekCompleted,
      percent: Math.round((weekCompleted / weekLessons.length) * 100)
    };
  },

  checkBadges() {
    const completed = this.getCompletedLessons().length;
    const stars = this.getStars();
    const badges = this.getBadges();
    let newBadges = [];

    // Badge: Première leçon
    if (completed >= 1 && !badges.includes('first_lesson')) {
      this.addBadge('first_lesson');
      newBadges.push({ id: 'first_lesson', name: 'Premier pas', icon: '🌟', desc: 'Terminer ta première leçon' });
    }

    // Badge: 5 leçons
    if (completed >= 5 && !badges.includes('five_lessons')) {
      this.addBadge('five_lessons');
      newBadges.push({ id: 'five_lessons', name: 'Bon début', icon: '📚', desc: 'Terminer 5 leçons' });
    }

    // Badge: 10 leçons
    if (completed >= 10 && !badges.includes('ten_lessons')) {
      this.addBadge('ten_lessons');
      newBadges.push({ id: 'ten_lessons', name: 'À mi-parcours', icon: '🎯', desc: 'Terminer 10 leçons' });
    }

    // Badge: 15 leçons
    if (completed >= 15 && !badges.includes('fifteen_lessons')) {
      this.addBadge('fifteen_lessons');
      newBadges.push({ id: 'fifteen_lessons', name: 'Presque là', icon: '🚀', desc: 'Terminer 15 leçons' });
    }

    // Badge: Toutes les leçons
    if (completed >= 20 && !badges.includes('all_lessons')) {
      this.addBadge('all_lessons');
      newBadges.push({ id: 'all_lessons', name: 'Champion', icon: '🏆', desc: 'Terminer toutes les leçons' });
    }

    // Badge: 10 étoiles
    if (stars >= 10 && !badges.includes('ten_stars')) {
      this.addBadge('ten_stars');
      newBadges.push({ id: 'ten_stars', name: 'Brillant', icon: '⭐', desc: 'Gagner 10 étoiles' });
    }

    // Badge: 30 étoiles
    if (stars >= 30 && !badges.includes('thirty_stars')) {
      this.addBadge('thirty_stars');
      newBadges.push({ id: 'thirty_stars', name: 'Étoile filante', icon: '✨', desc: 'Gagner 30 étoiles' });
    }

    // Badge: Semaine 1 complète
    if (this.getWeekProgress(1).percent === 100 && !badges.includes('week1')) {
      this.addBadge('week1');
      newBadges.push({ id: 'week1', name: 'Semaine 1', icon: '📅', desc: 'Terminer la semaine 1' });
    }

    // Badge: Semaine 2 complète
    if (this.getWeekProgress(2).percent === 100 && !badges.includes('week2')) {
      this.addBadge('week2');
      newBadges.push({ id: 'week2', name: 'Semaine 2', icon: '📅', desc: 'Terminer la semaine 2' });
    }

    // Badge: Semaine 3 complète
    if (this.getWeekProgress(3).percent === 100 && !badges.includes('week3')) {
      this.addBadge('week3');
      newBadges.push({ id: 'week3', name: 'Semaine 3', icon: '📅', desc: 'Terminer la semaine 3' });
    }

    // Badge: Semaine 4 complète
    if (this.getWeekProgress(4).percent === 100 && !badges.includes('week4')) {
      this.addBadge('week4');
      newBadges.push({ id: 'week4', name: 'Semaine 4', icon: '📅', desc: 'Terminer la semaine 4' });
    }

    return newBadges;
  },

  checkCertificate() {
    return this.getCompletedLessons().length === TOTAL_LESSONS;
  }
};

// ============================================
// CONFETTIS
// ============================================

const Confetti = {
  launch(duration = 3000) {
    const container = document.createElement('div');
    container.className = 'confetti-container';
    document.body.appendChild(container);

    const colors = ['#F94144', '#F8961E', '#F9C74F', '#43AA8B', '#00BBF9', '#9B5DE5', '#F15BB5', '#FF6B35'];

    for (let i = 0; i < 80; i++) {
      const confetti = document.createElement('div');
      confetti.className = 'confetti';
      confetti.style.left = Math.random() * 100 + '%';
      confetti.style.bottom = '-10px';
      confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      confetti.style.width = (Math.random() * 10 + 5) + 'px';
      confetti.style.height = (Math.random() * 10 + 5) + 'px';
      confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
      confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
      confetti.style.animationDelay = (Math.random() * 1) + 's';
      container.appendChild(confetti);
    }

    setTimeout(() => {
      container.remove();
    }, duration + 2000);
  }
};

// ============================================
// MODAL
// ============================================

const Modal = {
  show(options) {
    const { icon, title, text, buttons } = options;

    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.id = 'modal-overlay';

    let buttonsHtml = '';
    if (buttons && buttons.length > 0) {
      buttonsHtml = '<div class="flex flex-center gap-1 flex-wrap">' +
        buttons.map(btn => 
          `<button class="btn ${btn.class || 'btn-primary'}" onclick="${btn.onclick || ''}">${btn.text}</button>`
        ).join('') +
        '</div>';
    }

    overlay.innerHTML = `
      <div class="modal">
        <div class="modal-icon">${icon || '🎉'}</div>
        <h3 class="modal-title">${title || ''}</h3>
        <p class="modal-text">${text || ''}</p>
        ${buttonsHtml}
      </div>
    `;

    document.body.appendChild(overlay);

    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        this.close();
      }
    });
  },

  close() {
    const overlay = document.getElementById('modal-overlay');
    if (overlay) {
      overlay.remove();
    }
  }
};

// ============================================
// NOTIFICATIONS (Toast)
// ============================================

const Toast = {
  show(message, type = 'success', duration = 3000) {
    const existing = document.querySelector('.toast-notification');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = `toast-notification alert alert-${type}`;
    toast.style.cssText = `
      position: fixed;
      top: 100px;
      right: 20px;
      z-index: 3000;
      animation: slideInRight 0.4s ease;
      box-shadow: var(--shadow-lg);
      border-radius: var(--radius-md);
      padding: 1rem 1.5rem;
      font-weight: 700;
      min-width: 250px;
    `;

    const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };
    toast.innerHTML = `${icons[type] || '✅'} ${message}`;

    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.animation = 'fadeIn 0.4s ease reverse forwards';
      setTimeout(() => toast.remove(), 400);
    }, duration);
  }
};

// ============================================
// FONCTIONS D'AFFICHAGE
// ============================================

function renderStars(count, max = 3) {
  let html = '<div class="stars-display">';
  for (let i = 0; i < max; i++) {
    if (i < count) {
      html += '<span class="star earned">⭐</span>';
    } else {
      html += '<span class="star empty">☆</span>';
    }
  }
  html += '</div>';
  return html;
}

function renderProgressBar(percent, showText = true) {
  return `
    <div class="progress-container">
      <div class="progress-fill" style="width: ${percent}%"></div>
      ${showText ? `<span class="progress-text">${percent}%</span>` : ''}
    </div>
  `;
}

function getWeekColor(week) {
  const colors = {
    1: 'var(--primary)',
    2: 'var(--secondary)',
    3: 'var(--purple)',
    4: 'var(--blue)'
  };
  return colors[week] || 'var(--primary)';
}

function getWeekGradient(week) {
  const gradients = {
    1: 'var(--gradient-primary)',
    2: 'var(--gradient-secondary)',
    3: 'var(--gradient-purple)',
    4: 'var(--gradient-blue)'
  };
  return gradients[week] || 'var(--gradient-primary)';
}

// ============================================
// NAVIGATION ACTIVE
// ============================================

function setActiveNav() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('active');
    }
  });
}

// ============================================
// MISE À JOUR DE LA NAVBAR
// ============================================

function updateNavbar() {
  const progress = Progression.getProgress();
  const stars = Progression.getStars();

  const progressFill = document.querySelector('.nav-progress-fill');
  const progressText = document.querySelector('.nav-progress-text');
  const starsDisplay = document.querySelector('.nav-stars-display');

  if (progressFill) {
    progressFill.style.width = progress + '%';
  }
  if (progressText) {
    progressText.textContent = progress + '%';
  }
  if (starsDisplay) {
    starsDisplay.textContent = stars;
  }
}

// ============================================
// INITIALISATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  Progression.init();
  setActiveNav();
  updateNavbar();
});

// Exposer les objets globalement pour les autres scripts
window.APP_NAME = APP_NAME;
window.TOTAL_LESSONS = TOTAL_LESSONS;
window.TOTAL_WEEKS = TOTAL_WEEKS;
window.LESSONS_DATA = LESSONS_DATA;
window.Storage = Storage;
window.Progression = Progression;
window.Confetti = Confetti;
window.Modal = Modal;
window.Toast = Toast;
window.renderStars = renderStars;
window.renderProgressBar = renderProgressBar;
window.getWeekColor = getWeekColor;
window.getWeekGradient = getWeekGradient;
window.updateNavbar = updateNavbar;
