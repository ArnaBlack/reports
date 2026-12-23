class BlogHeader extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <header class="sky">
        <div class="container profile">
          <img class="avatar" src="src/picture/me.webp" alt="" width="148" height="148">
          <div class="intro">
            <h1>Анна Расторгуева</h1>
            <p class="role">Senior Fullstack Developer <span>Москва, Россия</span></p>
            <p class="bio">Выступаю на конференциях по веб-разработке. Здесь делюсь слайдами и записями своих докладов.</p>
            <ul class="social-links">
              <li>
                <a href="https://t.me/arnablack" target="_blank" rel="noopener noreferrer" class="social-link">
                  <svg class="icon" viewBox="0 0 24 24">
                    <path d="M3 5h18v14H3zM3 5l9 8 9-8"/>
                  </svg>
                  Telegram
                </a>
              </li>
              <li>
                <a href="https://github.com/arnablack" target="_blank" rel="noopener noreferrer" class="social-link">
                  <svg class="icon" viewBox="0 0 24 24">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
                  </svg>
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>
      </header>
    `;
  }
}

customElements.define('blog-header', BlogHeader);
