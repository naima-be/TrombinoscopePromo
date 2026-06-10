/* Burger menu — responsive navigation */
(function () {
  function initBurger() {
    var burger = document.getElementById('menu-icon');
    var navLiens = document.querySelector('.nav-liens');
    if (!burger || !navLiens) return;

    function fermer() {
      burger.classList.remove('ouvert');
      navLiens.classList.remove('ouvert');
      document.body.style.overflow = '';
    }

    function ouvrir() {
      burger.classList.add('ouvert');
      navLiens.classList.add('ouvert');
      document.body.style.overflow = 'hidden';
    }

    burger.addEventListener('click', function () {
      if (navLiens.classList.contains('ouvert')) { fermer(); } else { ouvrir(); }
    });

    // Fermer si on clique sur un lien
    navLiens.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', fermer);
    });

    // Fermer si on redimensionne au-dessus du breakpoint mobile
    window.addEventListener('resize', function () {
      if (window.innerWidth > 768) fermer();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBurger);
  } else {
    initBurger();
  }
})();
