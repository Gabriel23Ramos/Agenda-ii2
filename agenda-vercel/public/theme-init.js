var t = 'light'; try { if (localStorage.getItem('agenda-tema') === 'dark') t = 'dark'; } catch (e) {}
document.documentElement.setAttribute('data-theme', t);
