(() => {
  const root = document.documentElement;
  const themeColor = document.querySelector('#theme-color');

  function readPreference(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function savePreference(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // The controls still work during this visit when storage is unavailable.
    }
  }

  function applyAppearance(appearance) {
    root.dataset.theme = appearance;
    themeColor.content = appearance === 'dark' ? '#141c27' : '#fcfaf6';
  }

  applyAppearance(readPreference('site-appearance') === 'dark' ? 'dark' : 'light');

  document.addEventListener('DOMContentLoaded', () => {
    const panel = document.querySelector('.preferences');
    if (!panel) return;
    const summary = panel.querySelector('summary');
    const languageSelect = document.querySelector('#language');
    const appearanceSelect = document.querySelector('#appearance');
    const translations = [];

    for (const element of document.querySelectorAll('[data-zh]')) {
      const node = [...element.childNodes].find(child =>
        child.nodeType === Node.TEXT_NODE && child.data.trim()
      );
      const english = node.data;
      translations.push(chinese => { node.data = chinese ? element.dataset.zh : english; });
    }

    for (const attribute of ['alt', 'aria-label', 'content']) {
      const translated = 'data-zh-' + attribute;
      for (const element of document.querySelectorAll('[' + translated + ']')) {
        const english = element.getAttribute(attribute);
        const chineseText = element.getAttribute(translated);
        translations.push(chinese => element.setAttribute(attribute, chinese ? chineseText : english));
      }
    }

    function applyLanguage(language) {
      const chinese = language === 'zh';
      root.lang = chinese ? 'zh-CN' : 'en-NZ';
      for (const translate of translations) translate(chinese);
      languageSelect.value = language;
    }

    applyLanguage(readPreference('site-language') === 'zh' ? 'zh' : 'en');
    appearanceSelect.value = root.dataset.theme;
    panel.hidden = false;

    languageSelect.addEventListener('change', () => {
      applyLanguage(languageSelect.value);
      savePreference('site-language', languageSelect.value);
    });
    appearanceSelect.addEventListener('change', () => {
      applyAppearance(appearanceSelect.value);
      savePreference('site-appearance', appearanceSelect.value);
    });
    document.addEventListener('click', event => {
      if (!panel.contains(event.target)) panel.open = false;
    });
    panel.addEventListener('keydown', event => {
      if (event.key === 'Escape' && panel.open) {
        panel.open = false;
        summary.focus();
      }
    });
  });
})();
