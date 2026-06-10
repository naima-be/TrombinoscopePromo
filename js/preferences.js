 /*Préférences — lecture + enregistrement localStorage */

    window.addEventListener('DOMContentLoaded', function() {

      // Lire les préférences enregistrées 
      const theme = localStorage.getItem('theme') || 'clair';
      const vue   = localStorage.getItem('vue')   || 'liste';

      // Mettre à jour le select du thème
      document.getElementById('select-theme').value = theme;

      // Cocher le bon bouton radio
      document.getElementById('radio-pref-' + vue).checked = true;
      majStyleRadio();

      // Appliquer le thème en direct quand on change le select 
      document.getElementById('select-theme').addEventListener('change', function() {
        if (this.value === 'sombre') {
          document.body.classList.add('sombre');
          document.body.classList.remove('clair');
        } else {
          document.body.classList.add('clair');
          document.body.classList.remove('sombre');
        }
      });

      // Mettre à jour le style visuel des radios au changement
      document.querySelectorAll('input[name="affichage"]').forEach(function(r) {
        r.addEventListener('change', majStyleRadio);
      });

    });

    // Mettre à jour la classe "selectionnee" sur le bon label
    function majStyleRadio() {
      document.getElementById('label-liste').classList.remove('selectionnee');
      document.getElementById('label-cartes').classList.remove('selectionnee');

      const choix = document.querySelector('input[name="affichage"]:checked');
      if (choix) {
        document.getElementById('label-' + choix.value).classList.add('selectionnee');
      }
    }

    // Enregistrer dans localStorage
    function enregistrer() {
      const theme = document.getElementById('select-theme').value;
      const vue   = document.querySelector('input[name="affichage"]:checked').value;

      localStorage.setItem('theme', theme);
      localStorage.setItem('vue',   vue);

      // Afficher la confirmation
      const msg = document.getElementById('message-ok');
      msg.style.display = 'block';
      setTimeout(function() { msg.style.display = 'none'; }, 2000);
    }