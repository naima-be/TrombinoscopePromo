 const carte = L.map('carte').setView([46.5, 2.5], 6);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap'
    }).addTo(carte);

    // On charge depuis promo.json (nouvelle structure)
    fetch('../promo.json')
      .then(function(r) { return r.json(); })
      .then(function(data) {

        data.apprenants.forEach(function(a) {
          if (a.coordonnees && a.coordonnees.latitude && a.coordonnees.longitude) {


            L.marker([
               parseFloat(a.coordonnees.latitude),
               parseFloat(a.coordonnees.longitude)
            ])
              .addTo(carte)
              .bindPopup('<strong>' + a.prenom + ' ' + a.nom + '</strong><br>📍 ' + a.ville);
          }
        });
      });