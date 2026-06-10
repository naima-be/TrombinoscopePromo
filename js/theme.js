

function appliquerTheme() {
  
  const theme = localStorage.getItem('theme') || 'clair';

  if (theme === 'sombre') {
    document.body.classList.add('sombre');   
    document.body.classList.remove('clair');
  } else {
    document.body.classList.add('clair');    
    document.body.classList.remove('sombre');
  }
}


appliquerTheme();
