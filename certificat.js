/* ============================================
   L'AVENTURE DE YAHYA - CERTIFICAT
   Gestion du certificat, impression et PDF
   ============================================ */

// ============================================
// VÉRIFICATION DU STATUT DU CERTIFICAT
// ============================================

function checkCertificateStatus() {
  const allCompleted = Progression.checkCertificate();
  const completed = Progression.getCompletedLessons();
  const progress = Progression.getProgress();

  if (allCompleted) {
    // Afficher le certificat débloqué
    document.getElementById('certificate-locked').style.display = 'none';
    document.getElementById('certificate-unlocked').style.display = 'block';

    // Remplir les statistiques
    const stars = Progression.getStars();
    const badges = Progression.getBadges();

    document.getElementById('cert-lessons').textContent = `${completed.length}/${TOTAL_LESSONS}`;
    document.getElementById('cert-stars').textContent = stars;
    document.getElementById('cert-badges').textContent = badges.length;

    // Date
    const now = new Date();
    const dateStr = now.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
    document.getElementById('cert-date').textContent = dateStr;

    // Sauvegarder la date d'obtention
    if (!Storage.get('certificateDate')) {
      Storage.set('certificateDate', now.toISOString());
      Confetti.launch(5000);
      Toast.show('🎉 Félicitations ! Tu as obtenu ton certificat !', 'success', 5000);
    }
  } else {
    // Afficher le certificat verrouillé
    document.getElementById('certificate-locked').style.display = 'block';
    document.getElementById('certificate-unlocked').style.display = 'none';

    // Mettre à jour la progression
    document.getElementById('lock-progress-text').textContent = progress + '%';
    document.getElementById('lock-progress-bar').style.width = progress + '%';
  }
}

// ============================================
// IMPRESSION DU CERTIFICAT
// ============================================

function printCertificate() {
  window.print();
}

// ============================================
// TÉLÉCHARGEMENT EN PDF
// ============================================

function downloadCertificate() {
  const certElement = document.getElementById('certificate-print-area');
  
  // Créer un canvas à partir du certificat
  import('https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.esm.js')
    .then(({ default: html2canvas }) => {
      return html2canvas(certElement, {
        scale: 2,
        backgroundColor: '#ffffff',
        logging: false,
        useCORS: true
      });
    })
    .then(canvas => {
      // Convertir en image
      const imgData = canvas.toDataURL('image/png');
      
      // Créer le PDF
      const { jsPDF } = window.jspdf;
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4'
      });

      const imgWidth = 297;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      const yPosition = (210 - imgHeight) / 2;

      pdf.addImage(imgData, 'PNG', 0, yPosition, imgWidth, imgHeight);
      pdf.save('certificat-yahya-armich.pdf');
      
      Toast.show('Certificat téléchargé ! 📄', 'success');
    })
    .catch(err => {
      console.warn('Erreur PDF:', err);
      // Fallback : imprimer en PDF via le navigateur
      Toast.show('Utilise la fonction Imprimer et choisis "Enregistrer au PDF"', 'info', 5000);
      setTimeout(printCertificate, 1000);
    });
}

// Charger jsPDF dynamiquement
function loadScript(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

// Charger les bibliothèques nécessaires pour le PDF
if (typeof window.jspdf === 'undefined') {
  loadScript('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js')
    .catch(() => console.warn('jsPDF non chargé, fallback vers impression'));
}

// Exposer les fonctions globalement
window.checkCertificateStatus = checkCertificateStatus;
window.printCertificate = printCertificate;
window.downloadCertificate = downloadCertificate;
