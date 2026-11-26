/**
 * Prestiva front-end behaviour (no framework needed).
 *   1. Theme toggle      light by default; dark only when the visitor chooses it
 *   2. Page loader       the Prestiva logo for 5 seconds, once per browser session
 *   3. Mobile menu       open / close the navigation drawer
 *   4. Copy buttons      [data-copy="text"]
 *
 * The first-paint theme and loader flags are set by a tiny inline script in the layout <head>,
 * so the page never flashes the wrong theme.
 */
(function () {
  'use strict';

  var THEME_KEY = 'prestiva-theme';
  var LOADER_KEY = 'prestiva-loader-seen';
  var LOADER_MS = 5000;
  var root = document.documentElement;

  /** Safe wrappers: storage can be blocked in private windows. */
  function read(store, key) {
    try { return window[store].getItem(key); } catch (e) { return null; }
  }
  function write(store, key, value) {
    try { window[store].setItem(key, value); } catch (e) { /* ignore */ }
  }

  /* 1. Theme ------------------------------------------------------------- */
  function applyTheme(theme) {
    root.classList.toggle('dark', theme === 'dark');
    document.querySelectorAll('[data-theme-toggle]').forEach(function (button) {
      button.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
      button.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    });
  }

  document.querySelectorAll('[data-theme-toggle]').forEach(function (button) {
    button.addEventListener('click', function () {
      var next = root.classList.contains('dark') ? 'light' : 'dark';
      write('localStorage', THEME_KEY, next);
      applyTheme(next);
    });
  });
  applyTheme(root.classList.contains('dark') ? 'dark' : 'light');

  /* 2. Loader ------------------------------------------------------------ */
  var loader = document.getElementById('page-loader');
  if (loader) {
    if (read('sessionStorage', LOADER_KEY)) {
      loader.remove();
    } else {
      document.body.classList.add('overflow-hidden');
      window.setTimeout(function () {
        loader.classList.add('opacity-0');
        document.body.classList.remove('overflow-hidden');
        write('sessionStorage', LOADER_KEY, '1');
        window.setTimeout(function () { loader.remove(); }, 400);
      }, LOADER_MS);
    }
  }

  /* 3. Mobile menu ------------------------------------------------------- */
  var menuButton = document.querySelector('[data-menu-button]');
  var menu = document.querySelector('[data-menu]');
  if (menuButton && menu) {
    menuButton.addEventListener('click', function () {
      var open = menu.classList.toggle('hidden') === false;
      menuButton.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !menu.classList.contains('hidden')) {
        menu.classList.add('hidden');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.focus();
      }
    });
  }

  /* 4. Copy buttons ------------------------------------------------------ */
  document.querySelectorAll('[data-copy]').forEach(function (button) {
    button.addEventListener('click', function () {
      var label = button.textContent;
      var done = function () {
        button.textContent = 'Copied';
        window.setTimeout(function () { button.textContent = label; }, 1500);
      };
      if (navigator.clipboard) {
        navigator.clipboard.writeText(button.getAttribute('data-copy')).then(done, function () {});
      }
    });
  });
})();
