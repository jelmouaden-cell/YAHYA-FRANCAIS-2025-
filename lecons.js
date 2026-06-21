/* ============================================
   L'AVENTURE DE YAHYA - CONTENU DES LEÇONS
   Toutes les leçons avec quiz interactifs
   ============================================ */

const LESSONS_CONTENT = {
  1: {
    title: "L'Alphabet français",
    objective: "Apprendre les 26 lettres de l'alphabet français",
    explanation: `
      <p>Le français utilise le même alphabet que l'anglais : <strong>26 lettres</strong> de A à Z.</p>
      <p>Contrairement à l'arabe, on écrit de <strong>la gauche vers la droite</strong>.</p>
      <p>Il y a des lettres majuscules (A, B, C) et des lettres minuscules (a, b, c).</p>
    `,
    vocabulary: [
      { word: "A a", translation: "[ah] - comme dans 'chat'" },
      { word: "B b", translation: "[bé] - comme dans 'bonjour'" },
      { word: "C c", translation: "[cé] - comme dans 'cerise'" },
      { word: "D d", translation: "[dé] - comme dans 'danse'" },
      { word: "E e", translation: "[euh] - comme dans 'petit'" },
      { word: "F f", translation: "[effe] - comme dans 'fleur'" },
      { word: "G g", translation: "[jé] - comme dans 'gorille'" },
      { word: "H h", translation: "[ahche] - muet en français" },
      { word: "I i", translation: "[i] - comme dans 'lit'" },
      { word: "J j", translation: "[ji] - comme dans 'jeu'" },
      { word: "L l", translation: "[elle] - comme dans 'lune'" },
      { word: "M m", translation: "[emm] - comme dans 'maison'" },
      { word: "N n", translation: "[enn] - comme dans 'nuit'" },
      { word: "O o", translation: "[o] - comme dans 'porte'" },
      { word: "P p", translation: "[pé] - comme dans 'père'" },
      { word: "R r", translation: "[err] - se prononce à l'arrière de la gorge" },
      { word: "S s", translation: "[ess] - comme dans 'soleil'" },
      { word: "T t", translation: "[té] - comme dans 'table'" },
      { word: "U u", translation: "[u] - comme dans 'tu'" },
      { word: "V v", translation: "[vé] - comme dans 'vélo'" }
    ],
    examples: [
      { french: "A-B-C-D-E-F-G", arabic: "Les premières lettres de l'alphabet" },
      { french: "Mon prénom est Yahya : Y-A-H-Y-A", arabic: "Comment écrire ton prénom" },
      { french: "France s'écrit F-R-A-N-C-E", arabic: "Exemple de mot en français" }
    ],
    quiz: [
      { question: "Combien y a-t-il de lettres dans l'alphabet français ?", options: ["24", "25", "26", "27"], correct: 2 },
      { question: "Comment s'écrit la première lettre de l'alphabet ?", options: ["E", "A", "I", "O"], correct: 1 },
      { question: "La lettre 'H' est-elle prononcée en français ?", options: ["Oui, toujours", "Non, elle est muette", "Parfois", "Seulement à la fin"], correct: 1 },
      { question: "Comment écrit-on 'Yahya' en français ?", options: ["Y-A-H-I-A", "Y-A-H-Y-A", "I-A-H-Y-A", "Y-A-H-I-E"], correct: 1 }
    ]
  },

  2: {
    title: "La Prononciation",
    objective: "Maîtriser les sons de base en français",
    explanation: `
      <p>La prononciation française a quelques règles spéciales :</p>
      <ul>
        <li>Le <strong>'R'</strong> se prononce à l'arrière de la gorge, comme un grattage doux.</li>
        <li>Le <strong>'U'</strong> : arrondis les lèvres et dis 'i'.</li>
        <li>Les <strong>accents</strong> changent la prononciation : é, è, ê.</li>
        <li>Le <strong>'H'</strong> est toujours muet en français.</li>
        <li>La <strong>liaison</strong> : on relie parfois le dernier son d'un mot avec le premier du mot suivant.</li>
      </ul>
    `,
    vocabulary: [
      { word: "Bonjour", translation: "[bon-jour] - son 'on' nasal" },
      { word: "Merci", translation: "[mer-si] - son 'er' ouvert" },
      { word: "Au revoir", translation: "[o ruh-vwar] - liaison" },
      { word: "S'il vous plaît", translation: "[seel voo pleh] - son 'il'" },
      { word: "Oui", translation: "[wi] - comme 'we' en anglais" },
      { word: "Non", translation: "[non] - son nasal" },
      { word: "Chat", translation: "[sha] - le 't' est muet" },
      { word: "Pain", translation: "[pan] - son nasal" }
    ],
    examples: [
      { french: "Bonjour, comment ça va ?", arabic: "Prononce 'bon-jour' en nasal" },
      { french: "Je m'appelle Yahya", arabic: "Le 'J' se prononce 'je'" },
      { french: "Merci beaucoup", arabic: "Le 'c' devant 'i' se prononce 's'" }
    ],
    quiz: [
      { question: "Comment prononce-t-on le 'R' en français ?", options: ["Comme en arabe", "À l'arrière de la gorge", "Comme un 'L'", "On ne le prononce pas"], correct: 1 },
      { question: "Le 'H' en français est :", options: ["Toujours prononcé", "Parfois prononcé", "Toujours muet", "Nasal"], correct: 2 },
      { question: "Comment prononce-t-on 'chat' ?", options: ["[chat]", "[cha]", "[cat]", "[shat]"], correct: 1 },
      { question: "Le son 'on' dans 'bonjour' est :", options: ["Un son nasal", "Un son oral", "Muet", "Un 'o' long"], correct: 0 }
    ]
  },

  3: {
    title: "Les Salutations",
    objective: "Apprendre à saluer et prendre congé",
    explanation: `
      <p>En français, il y a différentes façons de saluer selon le moment de la journée et la situation :</p>
      <ul>
        <li><strong>Bonjour</strong> : on le dit le matin et l'après-midi (de 6h à 18h environ)</li>
        <li><strong>Bonsoir</strong> : on le dit le soir (après 18h)</li>
        <li><strong>Salut</strong> : entre amis (plus informel)</li>
        <li><strong>Bonne nuit</strong> : avant de dormir</li>
      </ul>
      <p>Pour dire au revoir :</p>
      <ul>
        <li><strong>Au revoir</strong> : la formule universelle</li>
        <li><strong>À bientôt</strong> : quand on va revoir la personne</li>
        <li><strong>À demain</strong> : quand on se revoit demain</li>
      </ul>
    `,
    vocabulary: [
      { word: "Bonjour", translation: "Salutation du matin et de l'après-midi" },
      { word: "Bonsoir", translation: "Salutation du soir" },
      { word: "Salut", translation: "Salutation informelle" },
      { word: "Au revoir", translation: "Pour dire adieu" },
      { word: "À bientôt", translation: "À la prochaine fois" },
      { word: "À demain", translation: "On se voit demain" },
      { word: "Bonne nuit", translation: "Avant de dormir" },
      { word: "Bon après-midi", translation: "Pour souhaiter un bon après-midi" }
    ],
    examples: [
      { french: "Bonjour monsieur !", arabic: "Salutation formelle le matin" },
      { french: "Salut les amis !", arabic: "Salutation entre amis" },
      { french: "Au revoir et à demain !", arabic: "Dire au revoir" },
      { french: "Bonne nuit papa !", arabic: "Avant de dormir" }
    ],
    quiz: [
      { question: "Quelle salutation utilise-t-on le matin ?", options: ["Bonsoir", "Bonjour", "Salut", "Bonne nuit"], correct: 1 },
      { question: "Quand dit-on 'Bonsoir' ?", options: ["Le matin", "L'après-midi", "Le soir", "La nuit"], correct: 2 },
      { question: "'Salut' est :", options: ["Formel", "Informel", "Un adieu", "Une excuse"], correct: 1 },
      { question: "Que dit-on avant de dormir ?", options: ["Au revoir", "À demain", "Bonne nuit", "Bonsoir"], correct: 2 }
    ]
  },

  4: {
    title: "Se présenter",
    objective: "Dire son nom, son âge et d'où on vient",
    explanation: `
      <p>Pour se présenter en français, on utilise ces phrases :</p>
      <ul>
        <li><strong>Je m'appelle...</strong> = Mon nom est...</li>
        <li><strong>J'ai... ans</strong> = Mon âge est...</li>
        <li><strong>Je suis...</strong> = Je suis de...</li>
        <li><strong>Je viens de...</strong> = J'arrive de...</li>
      </ul>
      <p>Exemple complet :</p>
      <p>"<strong>Bonjour ! Je m'appelle Yahya, j'ai 11 ans et je viens du Maroc.</strong>"</p>
    `,
    vocabulary: [
      { word: "Je m'appelle", translation: "Mon nom est" },
      { word: "J'ai ... ans", translation: "J'ai ... ans (âge)" },
      { word: "Je suis", translation: "Je suis" },
      { word: "Je viens de", translation: "Je viens de / J'arrive de" },
      { word: "Le Maroc", translation: "Le pays du Maroc" },
      { word: "Français / Française", translation: "La nationalité" },
      { word: "Élève", translation: "Quelqu'un qui étudie à l'école" },
      { word: "Le prénom", translation: "Le nom de la personne" }
    ],
    examples: [
      { french: "Je m'appelle Yahya Armich.", arabic: "Présenter son nom complet" },
      { french: "J'ai 11 ans.", arabic: "Dire son âge" },
      { french: "Je viens du Maroc. Je suis marocain.", arabic: "Dire d'où on vient" },
      { french: "Je suis élève en 6ème année primaire.", arabic: "Dire sa classe" }
    ],
    quiz: [
      { question: "Comment dit-on 'Mon nom est Yahya' ?", options: ["Je suis Yahya", "Je m'appelle Yahya", "Mon nom Yahya", "J'appelle Yahya"], correct: 1 },
      { question: "Comment dit-on son âge en français ?", options: ["Je suis 11", "J'ai 11 ans", "Mon âge 11", "Je fais 11"], correct: 1 },
      { question: "'Je viens du Maroc' signifie :", options: ["J'habite au Maroc", "Je suis originaire du Maroc", "Je voyage au Maroc", "J'aime le Maroc"], correct: 1 },
      { question: "Complète : '_______, je m'appelle Yahya.'", options: ["Au revoir", "Bonjour", "Merci", "Oui"], correct: 1 }
    ]
  },

  5: {
    title: "Les Nombres (1-20)",
    objective: "Compter de 1 à 20 en français",
    explanation: `
      <p>Les nombres en français ont des règles spéciales :</p>
      <ul>
        <li>17, 18, 19 sont formés avec 10+7, 10+8, 10+9 : <strong>dix-sept, dix-huit, dix-neuf</strong></li>
        <li>21, 31, 41... ajoutent 'et un' : <strong>vingt et un, trente et un</strong></li>
        <li>70 = 60+10 : <strong>soixante-dix</strong></li>
        <li>80 = 4×20 : <strong>quatre-vingts</strong></li>
      </ul>
    `,
    vocabulary: [
      { word: "Un", translation: "1 - wahid" },
      { word: "Deux", translation: "2 - jouj" },
      { word: "Trois", translation: "3 - tlata" },
      { word: "Quatre", translation: "4 - rb3a" },
      { word: "Cinq", translation: "5 - khamsa" },
      { word: "Six", translation: "6 - stta" },
      { word: "Sept", translation: "7 - sb3a" },
      { word: "Huit", translation: "8 - tmenia" },
      { word: "Neuf", translation: "9 - ts3oud" },
      { word: "Dix", translation: "10 - 3achra" },
      { word: "Onze", translation: "11 - 7da3char" },
      { word: "Douze", translation: "12 - tna3char" },
      { word: "Vingt", translation: "20 - 3ichrine" }
    ],
    examples: [
      { french: "J'ai onze ans.", arabic: "Dire son âge : 11 ans" },
      { french: "Il y a vingt élèves dans la classe.", arabic: "20 élèves" },
      { french: "J'ai cinq frères et trois sœurs.", arabic: "Compter sa famille" }
    ],
    quiz: [
      { question: "Comment dit-on '5' en français ?", options: ["Six", "Cinq", "Sept", "Quatre"], correct: 1 },
      { question: "Comment dit-on '15' ?", options: ["Cinq-dix", "Dix-cinq", "Quinze", "Cinqante"], correct: 2 },
      { question: "Comment dit-on '20' ?", options: ["Deux-dix", "Vingt", "Dix-deux", "Vingts"], correct: 1 },
      { question: "Comment dit-on '11' ?", options: ["Dix-un", "Un-dix", "Onze", "Onze-dix"], correct: 2 }
    ]
  },

  6: {
    title: "La Famille",
    objective: "Vocabulaire de la famille",
    explanation: `
      <p>En français, la famille se dit <strong>"la famille"</strong>.</p>
      <p>Voici les membres de la famille :</p>
      <ul>
        <li><strong>Les parents</strong> = le père et la mère</li>
        <li><strong>Les grands-parents</strong> = le grand-père et la grand-mère</li>
        <li><strong>Les enfants</strong> = les garçons et les filles</li>
        <li><strong>Les frères et sœurs</strong> = les enfants des mêmes parents</li>
      </ul>
    `,
    vocabulary: [
      { word: "Le père", translation: "Papa / Ab" },
      { word: "La mère", translation: "Maman / Oum" },
      { word: "Le frère", translation: "Khouya" },
      { word: "La sœur", translation: "Okht" },
      { word: "Le grand-père", translation: "Jed" },
      { word: "La grand-mère", translation: "Jdda" },
      { word: "L'oncle", translation: "3amm / Khal" },
      { word: "La tante", translation: "3amma / Khala" },
      { word: "Le cousin", translation: "Bent 3amm / Weld 3amm" },
      { word: "La cousine", translation: "Bent 3amm / Bent khal" }
    ],
    examples: [
      { french: "Mon père s'appelle Ahmed.", arabic: "Parler de son père" },
      { french: "J'ai deux frères et une sœur.", arabic: "Compter ses frères et sœurs" },
      { french: "Ma grand-mère habite à Casablanca.", arabic: "Parler de sa grand-mère" }
    ],
    quiz: [
      { question: "Comment dit-on 'père' en français ?", options: ["Mère", "Père", "Frère", "Oncle"], correct: 1 },
      { question: "'La sœur' signifie :", options: ["Le frère", "La mère", "La sœur (fille)", "La tante"], correct: 2 },
      { question: "Le 'grand-père' est :", options: ["Le père du père", "Le frère du père", "Le fils du père", "L'oncle"], correct: 0 },
      { question: "'J'ai deux frères' = ", options: ["J'ai 2 sœurs", "J'ai 2 frères", "J'ai 2 cousins", "J'ai 2 oncles"], correct: 1 }
    ]
  },

  7: {
    title: "L'École",
    objective: "Les objets et lieux de l'école",
    explanation: `
      <p>L'école en français se dit <strong>"l'école"</strong>.</p>
      <p>Voici le vocabulaire essentiel pour l'école :</p>
      <ul>
        <li><strong>La classe</strong> = la salle où on étudie</li>
        <li><strong>Le professeur / L'enseignant</strong> = celui qui enseigne</li>
        <li><strong>L'élève</strong> = celui qui apprend</li>
        <li><strong>Le tableau</strong> = où le professeur écrit</li>
      </ul>
    `,
    vocabulary: [
      { word: "L'école", translation: "L'endroit pour apprendre" },
      { word: "La classe", translation: "La salle de cours" },
      { word: "Le professeur", translation: "L'enseignant" },
      { word: "L'élève", translation: "L'étudiant" },
      { word: "Le livre", translation: "Le livre d'école" },
      { word: "Le cahier", translation: "Pour écrire" },
      { word: "Le stylo", translation: "Pour écrire à l'encre" },
      { word: "Le crayon", translation: "Pour écrire au graphite" },
      { word: "La règle", translation: "Pour mesurer et tracer" },
      { word: "La gomme", translation: "Pour effacer" }
    ],
    examples: [
      { french: "J'adore mon école.", arabic: "Aimer son école" },
      { french: "Le professeur écrit au tableau.", arabic: "Le professeur au travail" },
      { french: "J'ai un livre et un cahier.", arabic: "Les fournitures scolaires" }
    ],
    quiz: [
      { question: "Où étudient les élèves ?", options: ["À la maison", "À l'école", "Au parc", "Au magasin"], correct: 1 },
      { question: "Qui enseigne à l'école ?", options: ["L'élève", "Le professeur", "Le directeur", "Le parent"], correct: 1 },
      { question: "On écrit dans un :", options: ["Livre", "Cahier", "Tableau", "Cartable"], correct: 1 },
      { question: "'Le stylo' sert à :", options: ["Effacer", "Mesurer", "Écrire", "Dessiner"], correct: 2 }
    ]
  },

  8: {
    title: "Les Couleurs",
    objective: "Apprendre les couleurs en français",
    explanation: `
      <p>Les couleurs en français sont des adjectifs. Ils s'accordent avec le nom qu'ils décrivent.</p>
      <p>Exemples :</p>
      <ul>
        <li>Un <strong>chat noir</strong> / Une <strong>chaise noire</strong></li>
        <li>Un <strong>ciel bleu</strong> / Une <strong>mer bleue</strong></li>
      </ul>
      <p>En général, on ajoute un 'e' à la fin pour le féminin.</p>
    `,
    vocabulary: [
      { word: "Rouge", translation: "Ahmar" },
      { word: "Bleu / Bleue", translation: "Azraq" },
      { word: "Vert / Verte", translation: "Akhdar" },
      { word: "Jaune", translation: "Asfar" },
      { word: "Noir / Noire", translation: "Aswad" },
      { word: "Blanc / Blanche", translation: "Abyad" },
      { word: "Rose", translation: "Wardi" },
      { word: "Orange", translation: "Bortou9ali" },
      { word: "Violet / Violette", translation: "Arjouan" },
      { word: "Marron", translation: "9a7wi" },
      { word: "Gris / Grise", translation: "Rmadi" },
      { word: "Noir et blanc", translation: "Aswad w abyad" }
    ],
    examples: [
      { french: "Le drapeau du Maroc est rouge.", arabic: "La couleur du drapeau marocain" },
      { french: "J'aime le ciel bleu.", arabic: "Décrire le ciel" },
      { french: "Ma voiture est noire.", arabic: "Décrire une voiture" }
    ],
    quiz: [
      { question: "Comment dit-on 'rouge' ?", options: ["Rouge", "Rougue", "Roug", "Rouja"], correct: 0 },
      { question: "La couleur du ciel est :", options: ["Rouge", "Vert", "Bleu", "Jaune"], correct: 2 },
      { question: "'Noir' en arabe c'est :", options: ["Abyad", "Aswad", "Ahmar", "Akhdar"], correct: 1 },
      { question: "La couleur du drapeau du Maroc est :", options: ["Bleu", "Vert", "Rouge", "Jaune"], correct: 2 }
    ]
  },

  9: {
    title: "Les Jours de la semaine",
    objective: "Les 7 jours et leur ordre",
    explanation: `
      <p>La semaine a <strong>7 jours</strong> en français :</p>
      <ol>
        <li><strong>Lundi</strong> - le premier jour de la semaine de travail</li>
        <li><strong>Mardi</strong></li>
        <li><strong>Mercredi</strong> - souvent, pas d'école l'après-midi au Maroc</li>
        <li><strong>Jeudi</strong></li>
        <li><strong>Vendredi</strong> - jour de prière</li>
        <li><strong>Samedi</strong> - début du week-end</li>
        <li><strong>Dimanche</strong> - jour de repos</li>
      </ol>
      <p>Attention : en France, la semaine commence le <strong>lundi</strong>, pas le dimanche !</p>
    `,
    vocabulary: [
      { word: "Lundi", translation: "Premier jour de travail" },
      { word: "Mardi", translation: "Deuxième jour" },
      { word: "Mercredi", translation: "Troisième jour" },
      { word: "Jeudi", translation: "Quatrième jour" },
      { word: "Vendredi", translation: "Cinquième jour" },
      { word: "Samedi", translation: "Sixième jour" },
      { word: "Dimanche", translation: "Jour de repos" },
      { word: "La semaine", translation: "7 jours" },
      { word: "Le week-end", translation: "Samedi et dimanche" },
      { word: "Aujourd'hui", translation: "Ce jour" },
      { word: "Demain", translation: "Le jour suivant" },
      { word: "Hier", translation: "Le jour précédent" }
    ],
    examples: [
      { french: "Aujourd'hui, c'est lundi.", arabic: "Dire quel jour on est" },
      { french: "Demain, c'est mardi.", arabic: "Le jour suivant" },
      { french: "Le week-end, je ne vais pas à l'école.", arabic: "Parler du week-end" }
    ],
    quiz: [
      { question: "Quel est le premier jour de la semaine en France ?", options: ["Dimanche", "Lundi", "Samedi", "Vendredi"], correct: 1 },
      { question: "Combien y a-t-il de jours dans une semaine ?", options: ["5", "6", "7", "8"], correct: 2 },
      { question: "Quel jour vient après mercredi ?", options: ["Mardi", "Jeudi", "Vendredi", "Lundi"], correct: 1 },
      { question: "Le week-end comprend :", options: ["Samedi et dimanche", "Vendredi et samedi", "Dimanche et lundi", "Jeudi et vendredi"], correct: 0 }
    ]
  },

  10: {
    title: "Révision Semaine 2",
    objective: "Réviser les leçons 6 à 9",
    explanation: `
      <p>Cette leçon révise les points importants des leçons 6 à 9 :</p>
      <ul>
        <li><strong>La famille</strong> : père, mère, frère, sœur, grand-père, grand-mère</li>
        <li><strong>L'école</strong> : école, classe, professeur, élève, livre, cahier, stylo</li>
        <li><strong>Les couleurs</strong> : rouge, bleu, vert, jaune, noir, blanc, rose, orange</li>
        <li><strong>Les jours</strong> : lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche</li>
      </ul>
    `,
    vocabulary: [
      { word: "La famille", translation: "La famille" },
      { word: "L'école", translation: "L'école" },
      { word: "Les couleurs", translation: "Les couleurs" },
      { word: "Les jours", translation: "Les jours de la semaine" },
      { word: "Réviser", translation: "Étudier à nouveau" },
      { word: "Se souvenir", translation: "Retenir en mémoire" }
    ],
    examples: [
      { french: "Ma mère est enseignante.", arabic: "Parler de sa mère" },
      { french: "Mon cartable est bleu.", arabic: "Décrire son cartable" },
      { french: "J'adore le vendredi !", arabic: "Parler de son jour préféré" }
    ],
    quiz: [
      { question: "Le frère de ma mère est mon :", options: ["Oncle", "Cousin", "Tante", "Grand-père"], correct: 0 },
      { question: "On écrit les leçons dans un :", options: ["Livre", "Cahier", "Tableau", "Cartable"], correct: 1 },
      { question: "Le drapeau du Maroc est :", options: ["Bleu", "Rouge", "Vert", "Jaune"], correct: 1 },
      { question: "Quel jour vient avant vendredi ?", options: ["Samedi", "Jeudi", "Mercredi", "Dimanche"], correct: 1 }
    ]
  },

  11: {
    title: "Je suis / Tu es",
    objective: "Le verbe être au présent",
    explanation: `
      <p>Le verbe <strong>"être"</strong> est le verbe le plus important en français. Il veut dire "être/exister".</p>
      <table style="width: 100%; border-collapse: collapse; margin: 1rem 0; background: var(--white); border-radius: var(--radius-md); overflow: hidden;">
        <tr style="background: var(--gradient-primary); color: white;">
          <th style="padding: 0.75rem;">Pronom</th>
          <th style="padding: 0.75rem;">Verbe être</th>
          <th style="padding: 0.75rem;">Exemple</th>
        </tr>
        <tr><td style="padding: 0.5rem; border-bottom: 1px solid var(--medium-gray);">Je</td><td style="padding: 0.5rem; border-bottom: 1px solid var(--medium-gray);">suis</td><td style="padding: 0.5rem; border-bottom: 1px solid var(--medium-gray);">Je suis Yahya</td></tr>
        <tr><td style="padding: 0.5rem; border-bottom: 1px solid var(--medium-gray);">Tu</td><td style="padding: 0.5rem; border-bottom: 1px solid var(--medium-gray);">es</td><td style="padding: 0.5rem; border-bottom: 1px solid var(--medium-gray);">Tu es mon ami</td></tr>
        <tr><td style="padding: 0.5rem; border-bottom: 1px solid var(--medium-gray);">Il</td><td style="padding: 0.5rem; border-bottom: 1px solid var(--medium-gray);">est</td><td style="padding: 0.5rem; border-bottom: 1px solid var(--medium-gray);">Il est professeur</td></tr>
        <tr><td style="padding: 0.5rem; border-bottom: 1px solid var(--medium-gray);">Elle</td><td style="padding: 0.5rem; border-bottom: 1px solid var(--medium-gray);">est</td><td style="padding: 0.5rem; border-bottom: 1px solid var(--medium-gray);">Elle est élève</td></tr>
        <tr><td style="padding: 0.5rem; border-bottom: 1px solid var(--medium-gray);">Nous</td><td style="padding: 0.5rem; border-bottom: 1px solid var(--medium-gray);">sommes</td><td style="padding: 0.5rem; border-bottom: 1px solid var(--medium-gray);">Nous sommes amis</td></tr>
        <tr><td style="padding: 0.5rem; border-bottom: 1px solid var(--medium-gray);">Vous</td><td style="padding: 0.5rem; border-bottom: 1px solid var(--medium-gray);">êtes</td><td style="padding: 0.5rem; border-bottom: 1px solid var(--medium-gray);">Vous êtes gentils</td></tr>
        <tr><td style="padding: 0.5rem;">Ils/Elles</td><td style="padding: 0.5rem;">sont</td><td style="padding: 0.5rem;">Ils sont élèves</td></tr>
      </table>
    `,
    vocabulary: [
      { word: "Je suis", translation: "I am / Ana" },
      { word: "Tu es", translation: "You are / Nta" },
      { word: "Il est", translation: "He is / Howa" },
      { word: "Elle est", translation: "She is / Hiya" },
      { word: "Nous sommes", translation: "We are / 7na" },
      { word: "Vous êtes", translation: "You are (pl.) / Ntoma" },
      { word: "Ils sont", translation: "They are (m.) / Houma" },
      { word: "Être", translation: "Le verbe 'être' / Koun" }
    ],
    examples: [
      { french: "Je suis marocain.", arabic: "Dire sa nationalité" },
      { french: "Tu es mon meilleur ami.", arabic: "Parler à un ami" },
      { french: "Elle est très gentille.", arabic: "Décrire quelqu'un" },
      { french: "Nous sommes en classe.", arabic: "Dire où on est" }
    ],
    quiz: [
      { question: "Comment dit-on 'I am' en français ?", options: ["Je suis", "Tu es", "Il est", "Nous sommes"], correct: 0 },
      { question: "'Tu es' correspond à :", options: ["Je", "Tu / Vous (singulier)", "Il", "Nous"], correct: 1 },
      { question: "Complète : 'Elle ______ professeur.'", options: ["suis", "es", "est", "sommes"], correct: 2 },
      { question: "Comment dit-on 'We are' ?", options: ["Je suis", "Vous êtes", "Nous sommes", "Ils sont"], correct: 2 }
    ]
  },

  12: {
    title: "Les Animaux",
    objective: "Vocabulaire des animaux",
    explanation: `
      <p>Voici les noms des animaux les plus courants en français :</p>
      <p>En français, les animants ont un genre (masculin ou féminin) :</p>
      <ul>
        <li><strong>Un chat</strong> (mâle) / <strong>Une chatte</strong> (femelle)</li>
        <li><strong>Un chien</strong> (mâle) / <strong>Une chienne</strong> (femelle)</li>
      </ul>
    `,
    vocabulary: [
      { word: "Le chat", translation: "Le chat / 9ett" },
      { word: "Le chien", translation: "Le chien / Kelb" },
      { word: "L'oiseau", translation: "L'oiseau / 3ossfor" },
      { word: "Le poisson", translation: "Le poisson / 7out" },
      { word: "Le lapin", translation: "Le lapin / 9niya" },
      { word: "Le cheval", translation: "Le cheval / 3oud" },
      { word: "La vache", translation: "La vache / B9ara" },
      { word: "Le mouton", translation: "Le mouton / Kharouf" },
      { word: "La poule", translation: "La poule / Djejja" },
      { word: "Le lion", translation: "Le lion / Lbid" },
      { word: "L'éléphant", translation: "L'éléphant / Fil" },
      { word: "Le singe", translation: "Le singe / 9erd" }
    ],
    examples: [
      { french: "J'ai un chat noir.", arabic: "Parler de son animal" },
      { french: "Le chien aboie.", arabic: "Le chien fait du bruit" },
      { french: "Les oiseaux chantent le matin.", arabic: "Les oiseaux le matin" }
    ],
    quiz: [
      { question: "Comment dit-on 'chat' en français ?", options: ["Chat", "Chien", "Oiseau", "Lapin"], correct: 0 },
      { question: "Le 'chien' en arabe c'est :", options: ["9ett", "Kelb", "3ossfor", "7out"], correct: 1 },
      { question: "Quel animal fait 'miaou' ?", options: ["Le chien", "Le chat", "L'oiseau", "La vache"], correct: 1 },
      { question: "'Le poisson' vit :", options: ["Dans l'arbre", "Dans l'eau", "Dans la maison", "Dans le désert"], correct: 1 }
    ]
  },

  13: {
    title: "Les Fruits",
    objective: "Les fruits et légumes",
    explanation: `
      <p>Voici le vocabulaire des fruits et légumes en français :</p>
      <p>En français, on dit <strong>"des fruits"</strong> et <strong>"des légumes"</strong>.</p>
      <p>Le Maroc produit beaucoup d'agrumes comme les <strong>oranges</strong> !</p>
    `,
    vocabulary: [
      { word: "La pomme", translation: "Pomme / Tofe77a" },
      { word: "La banane", translation: "Banane / Banane" },
      { word: "L'orange", translation: "Orange / Limouna" },
      { word: "Le raisin", translation: "Raisin / 3inb" },
      { word: "La fraise", translation: "Fraise / Farawla" },
      { word: "La pastèque", translation: "Pastèque / Della7a" },
      { word: "La tomate", translation: "Tomate / Maticha" },
      { word: "La carotte", translation: "Carotte / Khizzou" },
      { word: "L'oignon", translation: "Oignon / Bessel" },
      { word: "La pomme de terre", translation: "Pomme de terre / 9a7tba" },
      { word: "Le concombre", translation: "Concombre / 9iyya9" },
      { word: "Le citron", translation: "Citron / Hamd" }
    ],
    examples: [
      { french: "J'aime les oranges du Maroc.", arabic: "Les oranges marocaines" },
      { french: "Ma mère achète des pommes au marché.", arabic: "Acheter des fruits" },
      { french: "La salade a des tomates et des concombres.", arabic: "Les légumes d'une salade" }
    ],
    quiz: [
      { question: "Comment dit-on 'pomme' ?", options: ["Pomme", "Banane", "Orange", "Fraise"], correct: 0 },
      { question: "La couleur d'une orange est :", options: ["Rouge", "Jaune", "Orange", "Vert"], correct: 2 },
      { question: "'La tomate' est :", options: ["Un fruit", "Un légume", "Une viande", "Un poisson"], correct: 1 },
      { question: "Le Maroc est célèbre pour ses :", options: ["Pommes", "Bananes", "Oranges", "Fraises"], correct: 2 }
    ]
  },

  14: {
    title: "Questions simples",
    objective: "Poser des questions de base",
    explanation: `
      <p>Pour poser des questions en français, on utilise ces mots interrogatifs :</p>
      <ul>
        <li><strong>Quoi / Que</strong> = Quoi ? (pour les choses)</li>
        <li><strong>Qui</strong> = Qui ? (pour les personnes)</li>
        <li><strong>Où</strong> = Où ? (pour les lieux)</li>
        <li><strong>Quand</strong> = Quand ? (pour le temps)</li>
        <li><strong>Comment</strong> = Comment ? (pour la manière)</li>
        <li><strong>Pourquoi</strong> = Pourquoi ? (pour la raison)</li>
        <li><strong>Combien</strong> = Combien ? (pour la quantité)</li>
      </ul>
    `,
    vocabulary: [
      { word: "Quoi ?", translation: "Chnou ? / Qu'est-ce que ?" },
      { word: "Qui ?", translation: "Chkoun ?" },
      { word: "Où ?", translation: "Fin ?" },
      { word: "Quand ?", translation: "Imta ? / Fatch ?" },
      { word: "Comment ?", translation: "Kifash ?" },
      { word: "Pourquoi ?", translation: "3lash ?" },
      { word: "Combien ?", translation: "Ch7al ?" },
      { word: "Quel / Quelle ?", translation: "Chnou naw3 ? / Ash ?" }
    ],
    examples: [
      { french: "Quel est ton nom ? → Je m'appelle Yahya.", arabic: "Demander le nom" },
      { french: "Où habites-tu ? → J'habite à Casablanca.", arabic: "Demander le lieu" },
      { french: "Combien as-tu d'années ? → J'ai 11 ans.", arabic: "Demander l'âge" },
      { french: "Comment vas-tu ? → Je vais bien, merci !", arabic: "Demander des nouvelles" }
    ],
    quiz: [
      { question: "Pour demander le nom, on dit :", options: ["Où es-tu ?", "Quel est ton nom ?", "Comment vas-tu ?", "Quand viens-tu ?"], correct: 1 },
      { question: "'Où' sert à demander :", options: ["Une personne", "Un lieu", "Une chose", "Une heure"], correct: 1 },
      { question: "Pour demander l'âge :", options: ["Combien as-tu d'années ?", "Quel âge as-tu ?", "Les deux sont corrects", "Aucune"], correct: 2 },
      { question: "'Pourquoi' demande :", options: ["Le lieu", "La raison", "Le temps", "La personne"], correct: 1 }
    ]
  },

  15: {
    title: "Révision Semaine 3",
    objective: "Réviser les leçons 11 à 14",
    explanation: `
      <p>Cette leçon révise les points importants des leçons 11 à 14 :</p>
      <ul>
        <li><strong>Le verbe être</strong> : je suis, tu es, il/elle est, nous sommes, vous êtes, ils/elles sont</li>
        <li><strong>Les animaux</strong> : chat, chien, oiseau, poisson, lapin, cheval, vache, mouton</li>
        <li><strong>Les fruits</strong> : pomme, banane, orange, raisin, fraise, pastèque, tomate, carotte</li>
        <li><strong>Les questions</strong> : quoi, qui, où, quand, comment, pourquoi, combien</li>
      </ul>
    `,
    vocabulary: [
      { word: "Être", translation: "Le verbe 'être'" },
      { word: "Les animaux", translation: "Les animaux" },
      { word: "Les fruits", translation: "Les fruits" },
      { word: "Les questions", translation: "Les mots interrogatifs" },
      { word: "Réviser", translation: "Étudier à nouveau" }
    ],
    examples: [
      { french: "Je suis un élève marocain.", arabic: "Utiliser le verbe être" },
      { french: "Le chat mange du poisson.", arabic: "Phrase avec un animal" },
      { french: "Où habites-tu ? J'habite à Rabat.", arabic: "Poser une question" }
    ],
    quiz: [
      { question: "Complète : 'Nous _______ élèves.'", options: ["suis", "es", "est", "sommes"], correct: 3 },
      { question: "Quel animal fait 'ouaf ouaf' ?", options: ["Le chat", "Le chien", "L'oiseau", "Le mouton"], correct: 1 },
      { question: "La couleur d'une banane est :", options: ["Rouge", "Jaune", "Verte", "Orange"], correct: 1 },
      { question: "Pour demander la raison, on utilise :", options: ["Où", "Quand", "Pourquoi", "Comment"], correct: 2 }
    ]
  },

  16: {
    title: "Lecture simple",
    objective: "Lire de courts textes",
    explanation: `
      <p>La lecture est très importante pour apprendre le français !</p>
      <p>Voici un petit texte à lire :</p>
      <div class="example-box">
        <p class="french" style="font-style: normal; margin-bottom: 0.5rem;"><strong>Ma journée</strong></p>
        <p class="french">Je m'appelle Yahya. Je suis un élève. Je me réveille à sept heures du matin. Je prends mon petit déjeuner. Je vais à l'école à huit heures. J'adore l'école !</p>
      </div>
      <p><strong>Astuce pour lire :</strong></p>
      <ul>
        <li>Lis lentement et distinctement</li>
        <li>Ne cherches pas à comprendre chaque mot</li>
        <li>Essaye de deviner le sens des mots inconnus</li>
        <li>Relis le texte plusieurs fois</li>
      </ul>
    `,
    vocabulary: [
      { word: "Lire", translation: "Lire / 9ra" },
      { word: "Le texte", translation: "Le texte / Nass" },
      { word: "La phrase", translation: "La phrase / Jomla" },
      { word: "Le mot", translation: "Le mot / Kelma" },
      { word: "Comprendre", translation: "Comprendre / Fhem" },
      { word: "Se réveiller", translation: "Se réveiller / Fii9" },
      { word: "Le petit déjeuner", translation: "Le petit déjeuner / Ftou9" },
      { word: "La journée", translation: "La journée / Nhar" }
    ],
    examples: [
      { french: "Je lis un livre intéressant.", arabic: "Parler de sa lecture" },
      { french: "Lis ce texte attentivement.", arabic: "Conseil de lecture" },
      { french: "Je comprends cette phrase.", arabic: "Comprendre une phrase" }
    ],
    quiz: [
      { question: "Dans le texte, à quelle heure Yahya se réveille-t-il ?", options: ["6 heures", "7 heures", "8 heures", "9 heures"], correct: 1 },
      { question: "Qu'est-ce que Yahya prend le matin ?", options: ["Le déjeuner", "Le dîner", "Le petit déjeuner", "Un goûter"], correct: 2 },
      { question: "Où va Yahya à huit heures ?", options: ["À la maison", "Au parc", "À l'école", "Au marché"], correct: 2 },
      { question: "'Lire' signifie :", options: ["Écrire", "Parler", "Regarder des mots et les comprendre", "Écouter"], correct: 2 }
    ]
  },

  17: {
    title: "Compréhension",
    objective: "Comprendre un texte court",
    explanation: `
      <p>La compréhension, c'est comprendre ce qu'on lit ou ce qu'on entend.</p>
      <p>Lis ce texte et réponds aux questions :</p>
      <div class="example-box">
        <p class="french" style="font-style: normal; margin-bottom: 0.5rem;"><strong>La famille de Yahya</strong></p>
        <p class="french">Yahya habite à Casablanca avec sa famille. Il y a six personnes dans sa famille : son père, sa mère, ses deux frères, sa petite sœur et lui. Son père est médecin et sa mère est enseignante. Yahya a onze ans. Il est en 6ème année primaire. Il aime jouer au football et lire des livres.</p>
      </div>
      <p><strong>Questions de compréhension :</strong></p>
      <ol>
        <li>Où habite Yahya ?</li>
        <li>Combien de personnes y a-t-il dans sa famille ?</li>
        <li>Que fait le père de Yahya ?</li>
        <li>Quels sont les loisirs de Yahya ?</li>
      </ol>
    `,
    vocabulary: [
      { word: "Comprendre", translation: "Comprendre / Fhem" },
      { word: "La question", translation: "La question / Sou9al" },
      { word: "La réponse", translation: "La réponse / Jawab" },
      { word: "Le texte", translation: "Le texte" },
      { word: "Habiter", translation: "Habiter / Sken" },
      { word: "Les loisirs", translation: "Les loisirs / Temwen" },
      { word: "Le médecin", translation: "Le docteur / Tbib" },
      { word: "L'enseignant", translation: "L'enseignant / Mo3allim" }
    ],
    examples: [
      { french: "J'habite à Casablanca.", arabic: "Dire où on habite" },
      { french: "Mon père est médecin.", arabic: "Parler du métier de son père" },
      { french: "J'aime jouer au football.", arabic: "Parler de ses loisirs" }
    ],
    quiz: [
      { question: "Où habite Yahya selon le texte ?", options: ["À Rabat", "À Marrakech", "À Casablanca", "À Fès"], correct: 2 },
      { question: "Combien de personnes dans la famille de Yahya ?", options: ["4", "5", "6", "7"], correct: 2 },
      { question: "Que fait la mère de Yahya ?", options: ["Médecin", "Enseignante", "Avocate", "Commerçante"], correct: 1 },
      { question: "Quel sport Yahya aime-t-il ?", options: ["Le basketball", "Le football", "Le tennis", "La natation"], correct: 1 }
    ]
  },

  18: {
    title: "Écriture",
    objective: "Écrire des phrases simples",
    explanation: `
      <p>Pour écrire en français, voici quelques règles :</p>
      <ul>
        <li>Toujours commencer une phrase par une <strong>majuscule</strong></li>
        <li>Toujours finir une phrase par un <strong>point</strong> (.), un <strong>point d'interrogation</strong> (?) ou un <strong>point d'exclamation</strong> (!)</li>
        <li>Les noms propres (prénoms, villes, pays) prennent une majuscule</li>
        <li>L'apostrophe remplace une voyelle muette : l'école (la école → l'école)</li>
      </ul>
      <p><strong>Exercice d'écriture :</strong> Écris 3 phrases sur toi-même.</p>
    `,
    vocabulary: [
      { word: "Écrire", translation: "Écrire / Kteb" },
      { word: "La phrase", translation: "La phrase / Jomla" },
      { word: "La majuscule", translation: "La lettre capitale" },
      { word: "Le point", translation: "Le point ." },
      { word: "La virgule", translation: "La virgule ," },
      { word: "Le point d'interrogation", translation: "Le ?" },
      { word: "L'apostrophe", translation: "L'apostrophe ' " },
      { word: "Le nom propre", translation: "Nom propre (Yahya, Maroc)" }
    ],
    examples: [
      { french: "Je m'appelle Yahya.", arabic: "Phrase avec apostrophe" },
      { french: "J'habite au Maroc.", arabic: "Phrase avec apostrophe" },
      { french: "Quel âge as-tu ?", arabic: "Phrase avec point d'interrogation" }
    ],
    quiz: [
      { question: "Une phrase commence toujours par :", options: ["Une minuscule", "Une majuscule", "Un nombre", "Une virgule"], correct: 1 },
      { question: "Quel signe termine une question ?", options: ["Le point .", "Le point d'interrogation ?", "Le point d'exclamation !", "La virgule ,"], correct: 1 },
      { question: "'L'école' = 'la école' avec :", options: ["Un trait d'union", "Une apostrophe", "Une majuscule", "Un accent"], correct: 1 },
      { question: "Les noms propres prennent :", options: ["Une minuscule", "Une majuscule", "Un accent", "Un trait d'union"], correct: 1 }
    ]
  },

  19: {
    title: "Lecture avec audio",
    objective: "Lire et écouter en même temps",
    explanation: `
      <p>Lire et écouter en même temps est une excellente méthode pour apprendre !</p>
      <p><strong>Le son 'eu' :</strong> prononce 'e' avec les lèvres arrondies</p>
      <ul>
        <li><strong>Je veux</strong> [vœ] = Je veux</li>
        <li><strong>Le peu</strong> [pœ] = Un peu</li>
        <li><strong>Le feu</strong> [fœ] = Le feu</li>
      </ul>
      <p><strong>Le son 'oin' :</strong></p>
      <ul>
        <li><strong>Un loin</strong> = Loin</li>
        <li><strong>Un coin</strong> = Coin</li>
        <li><strong>Un mouchoir</strong> = Mouchoir</li>
      </ul>
      <p><strong>Astuce :</strong> Utilise le bouton lecture ci-dessous pour entendre la prononciation !</p>
    `,
    vocabulary: [
      { word: "Écouter", translation: "Écouter / Sm3" },
      { word: "La prononciation", translation: "La prononciation" },
      { word: "Le son", translation: "Le son / Sout" },
      { word: "L'accent", translation: "L'accent" },
      { word: "La liaison", translation: "La liaison" },
      { word: "Le 'eu'", translation: "Son [œ]" },
      { word: "Le 'oin'", translation: "Son [wɛ̃]" },
      { word: "Le 'an'", translation: "Son nasal [ɑ̃]" }
    ],
    examples: [
      { french: "Je veux apprendre le français.", arabic: "Phrase avec 'eu'" },
      { french: "Le chat est sur le toit.", arabic: "Phrase simple" },
      { french: "Nous allons à l'école ensemble.", arabic: "Phrase avec liaison" }
    ],
    quiz: [
      { question: "Quel son étudie-t-on dans cette leçon ?", options: ["Le 'oi'", "Le 'eu' et 'oin'", "Le 'an'", "Le 'ou'"], correct: 1 },
      { question: "Comment prononce-t-on 'veux' ?", options: ["[vuh]", "[vœ]", "[veux]", "[voo]"], correct: 1 },
      { question: "Le son 'oin' est dans :", options: ["Pain", "Loin", "Main", "Vin"], correct: 1 },
      { question: "Lire et écouter ensemble aide à :", options: ["Écrire mieux", "Améliorer la prononciation", "Compter", "Dessiner"], correct: 1 }
    ]
  },

  20: {
    title: "Évaluation finale",
    objective: "Bilan de tout le programme",
    explanation: `
      <p><strong>Félicitations Yahya !</strong> Tu arrives à la dernière leçon !</p>
      <p>Cette évaluation couvre tout ce que tu as appris pendant ces 4 semaines :</p>
      <ul>
        <li>L'alphabet et la prononciation</li>
        <li>Les salutations et se présenter</li>
        <li>Les nombres, la famille, l'école</li>
        <li>Les couleurs et les jours</li>
        <li>Le verbe être</li>
        <li>Les animaux et les fruits</li>
        <li>Les questions</li>
        <li>La lecture et l'écriture</li>
      </ul>
      <p>Bonne chance ! Tu peux le faire !</p>
    `,
    vocabulary: [
      { word: "L'évaluation", translation: "L'examen / L'tichan" },
      { word: "Le bilan", translation: "Le bilan" },
      { word: "Félicitations", translation: "Bravo / Mabrouk" },
      { word: "Réussir", translation: "Réussir / Naje7" },
      { word: "Le certificat", translation: "Le certificat / Chahada" },
      { word: "Le programme", translation: "Le programme / Brnamaj" }
    ],
    examples: [
      { french: "Félicitations pour ton travail !", arabic: "Encouragement" },
      { french: "Tu as bien réussi !", arabic: "Féliciter" },
      { french: "Je suis fier de toi !", arabic: "Expression de fierté" }
    ],
    quiz: [
      { question: "Combien de lettres dans l'alphabet français ?", options: ["24", "25", "26", "27"], correct: 2 },
      { question: "Comment dit-on 'Je suis marocain' ?", options: ["Je suis marocain", "Je m'appelle marocain", "Je viens marocain", "J'ai marocain"], correct: 0 },
      { question: "Quel verbe utilise-t-on pour dire 'I am' ?", options: ["Avoir", "Être", "Aller", "Faire"], correct: 1 },
      { question: "Comment dit-on '7' en français ?", options: ["Six", "Sept", "Huit", "Neuf"], correct: 1 },
      { question: "Le drapeau du Maroc est :", options: ["Bleu et blanc", "Rouge", "Vert et rouge", "Rouge avec une étoile verte"], correct: 3 },
      { question: "Quel jour vient après mardi ?", options: ["Lundi", "Mercredi", "Jeudi", "Vendredi"], correct: 1 },
      { question: "'Où' sert à demander :", options: ["Une personne", "Un lieu", "Une heure", "Une raison"], correct: 1 },
      { question: "Comment écrit-on 'Yahya' ?", options: ["Y-A-H-I-A", "Y-A-H-Y-A", "I-A-H-Y-A", "Y-A-H-I-E"], correct: 1 }
    ]
  }
};

// Exposer globalement
window.LESSONS_CONTENT = LESSONS_CONTENT;
