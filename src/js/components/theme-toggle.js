class ThemeToggle extends HTMLElement {
  systemTheme = window.matchMedia('(prefers-color-scheme: dark)');

  connectedCallback() {
    this.innerHTML = `
      <button class="theme-button" type="button" aria-label="Ночная тема">
        <svg class="icon sun" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="4"/>
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>
        </svg>
        <svg class="icon moon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z"/>
        </svg>
      </button>`;
    this.button = this.querySelector('button');
    this.button.onclick = () => {
      const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      localStorage.setItem('theme', theme);
      this.updateTheme();
    };
    this.updateTheme();
    this.systemTheme.addEventListener('change', this.updateTheme);
  }

  disconnectedCallback() {
    this.systemTheme.removeEventListener('change', this.updateTheme);
  }

  updateTheme = () => {
    const theme = localStorage.getItem('theme') || (this.systemTheme.matches ? 'dark' : 'light');
    document.documentElement.dataset.theme = theme;
    this.button.setAttribute('aria-pressed', theme === 'dark');
    document.querySelectorAll('blog-post-card').forEach(card => card.setAttribute('theme', theme));
  };
}

customElements.define('theme-toggle', ThemeToggle);
