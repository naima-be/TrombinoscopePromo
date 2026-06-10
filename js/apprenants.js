
let donneesPromo = null;


document.addEventListener('DOMContentLoaded', function() {

  // On charge le fichier JSON depuis la racine du projet
  fetch('promo.json')
    .then(function(reponse) {
      return reponse.json();   // on convertit en objet JavaScript
    })
    .then(function(data) {
      donneesPromo = data;     // on sauvegarde les données

      // On affiche la liste selon la préférence enregistrée
      const vue = localStorage.getItem('vue') || 'liste';
      afficherVue(vue);

      // On remplit tableau ET cartes
      remplirTableau(data.apprenants);
      remplirCartes(data.apprenants);

      // On coche le bon bouton radio selon la vue
      if (vue === 'cartes') {
        document.getElementById('radio-cartes').checked = true;
      } else {
        document.getElementById('radio-liste').checked = true;
      }
    });

  // Écouter les clics sur les boutons radio Liste / Cartes
  document.querySelectorAll('input[name="typeAffichage"]').forEach(function(radio) {    
    radio.addEventListener('change', function() {
      afficherVue(this.value);
    });
  });

});


/* Afficher la bonne vue liste ou cartes*/

function afficherVue(vue) {
  const divListe  = document.getElementById('zone-liste');
  const divCartes = document.getElementById('zone-cartes');

  if (vue === 'cartes') {
    divListe.classList.add('cache');
    divCartes.classList.remove('cache');
  } else {
    divCartes.classList.add('cache');
    divListe.classList.remove('cache');
  }
}


/* Remplir le tableau vue liste */

function remplirTableau(apprenants) {
  const tbody = document.getElementById('tbody-apprenants');

  // Pour chaque apprenant, on crée une ligne HTML
  apprenants.forEach(function(apprenant) {

    const ligne = document.createElement('tr');

    // Template littéral : les backticks ` permettent d'écrire du HTML avec des variables ${...}
    ligne.innerHTML = `
      <td>${apprenant.nom}</td>
      <td>${apprenant.prenom}</td>
      <td>${apprenant.ville}</td>
      <td>
        <button class="lien-detail" onclick="ouvrirModal(${apprenant.id})">Détail</button>
      </td>
    `;

    tbody.appendChild(ligne);
  });
}


/* Remplir la grille de cartes */

function remplirCartes(apprenants) {
  const conteneur = document.getElementById('zone-cartes');

  apprenants.forEach(function(apprenant) {

    const initiales = apprenant.prenom[0] + apprenant.nom[0];

    // Si l'apprenant a un avatar, on affiche une image, sinon les initiales
    let avatarHTML;
    if (apprenant.avatar) {
      avatarHTML = `<img src="images/${apprenant.avatar}" alt="${apprenant.prenom}" class="avatar-img" onerror="this.outerHTML='<div class=initiales-cercle>${initiales}</div>'" />`;
    } else {
      avatarHTML = `<div class="initiales-cercle">${initiales}</div>`;
    }

    const carte = document.createElement('div');
    carte.className = 'carte-apprenant';

    carte.innerHTML = `
      ${avatarHTML}
      <p class="c-nom">${apprenant.nom}</p>
      <p class="c-prenom">${apprenant.prenom}</p>
      <p class="c-ville">${apprenant.ville}</p>
      <button class="btn-carte-detail" onclick="ouvrirModal(${apprenant.id})">Détail</button>
    `;

    conteneur.appendChild(carte);
  });
}


/* Modal de détail avec avatar + anecdotes */

function ouvrirModal(id) {

  // On cherche l'apprenant par son id
  // .find() parcourt le tableau et retourne le premier élément qui correspond
  const apprenant = donneesPromo.apprenants.find(function(a) {
    return a.id === id;
  });

  if (!apprenant) return;  // sécurité

  const initiales = apprenant.prenom[0] + apprenant.nom[0];


  let avatarHTML;
  if (apprenant.avatar) {

    avatarHTML = `<img src="images/${apprenant.avatar}" alt="${apprenant.prenom}" class="modal-avatar-img"
      onerror="this.outerHTML='<div class=modal-initiales>${initiales}</div>'" />`;
  } else {

    avatarHTML = `<img src="images/avatar_defaut.svg" alt="avatar" class="modal-avatar-img" />`;
  }

  let anecdotesHTML = '';
  if (apprenant.anecdotes && apprenant.anecdotes.trim() !== '') {
  
    anecdotesHTML = `
      <div class="modal-anecdotes">
        <h4>Anecdotes :</h4>
        <ul>${apprenant.anecdotes}</ul>
      </div>
    `;
  }

  // Remplir le modal 
  document.getElementById('modal-contenu').innerHTML = `
    <div class="modal-header">
      ${avatarHTML}
      <div class="modal-infos">
        <p class="modal-nom">${apprenant.nom}</p>
        <p class="modal-prenom">${apprenant.prenom}</p>
        <p class="modal-ville">${apprenant.ville}</p>
      </div>
    </div>
    ${anecdotesHTML}
  `;

  // Afficher le modal
  document.getElementById('modal').classList.add('visible');
}



function fermerModal(event) {

  if (event && event.target.id !== 'modal') return;
  document.getElementById('modal').classList.remove('visible');
}

// Fermer avec le bouton ✕
function fermerModalBtn() {
  document.getElementById('modal').classList.remove('visible');
}
