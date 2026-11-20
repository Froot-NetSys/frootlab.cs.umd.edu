(function () {
  var menuButton = document.querySelector('.menu-toggle');
  var nav = document.getElementById('primary-nav');

  if (menuButton && nav) {
    menuButton.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('is-open');
      menuButton.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }
})();

/*
  Dark mode toggle. The page follows the OS colour scheme unless the user
  pins the other one: the pin is stored in localStorage and applied by setting
  <meta name="color-scheme"> ("light dark" = follow the OS), which the CSS maps
  onto color-scheme. The inline script in each page's <head> applies a stored
  pin before first paint. CSS also picks which icon and label the button shows,
  so nothing here needs to react to OS changes.
*/
(function () {
  var STORAGE_KEY = 'froot-theme';
  var FOLLOW_OS = 'light dark';
  var meta = document.querySelector('meta[name="color-scheme"]');
  var toggles = document.querySelectorAll('.theme-toggle');

  if (!meta || !toggles.length) {
    return;
  }

  var osDark = window.matchMedia('(prefers-color-scheme: dark)');

  function osScheme() {
    return osDark.matches ? 'dark' : 'light';
  }

  function shownScheme() {
    return meta.content === 'light' || meta.content === 'dark' ? meta.content : osScheme();
  }

  /* Switching to the OS scheme undoes the pin instead of storing it, so the
     page goes back to following the OS. A pin that the OS later comes to
     match is kept: plenty of systems switch scheme by time of day. */
  toggles.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var next = shownScheme() === 'dark' ? 'light' : 'dark';
      var pin = next === osScheme() ? null : next;
      meta.content = pin || FOLLOW_OS;
      try {
        if (pin) {
          localStorage.setItem(STORAGE_KEY, pin);
        } else {
          localStorage.removeItem(STORAGE_KEY);
        }
      } catch (e) {
        /* Storage blocked: the change still applies to this page. */
      }
    });
  });

  /* Keep other open tabs in step. */
  window.addEventListener('storage', function (e) {
    if (e.key === STORAGE_KEY || e.key === null) {
      meta.content = e.newValue === 'light' || e.newValue === 'dark' ? e.newValue : FOLLOW_OS;
    }
  });
})();
