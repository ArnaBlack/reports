class BlogPostCard extends HTMLElement {
  static get observedAttributes() {
    return ['title', 'date', 'image-url', 'dark-image-url', 'excerpt', 'links', 'theme'];
  }

  connectedCallback() {
    const theme = document.documentElement.dataset.theme || 'light';
    if (this.getAttribute('theme') !== theme) {
      this.setAttribute('theme', theme);
    } else {
      this.render();
    }
  }

  attributeChangedCallback(name) {
    if (!this.isConnected) return;
    const image = this.querySelector('.image');
    if (name === 'theme' && image) {
      image.src = this.imageUrl;
    } else {
      this.render();
    }
  }

  get imageUrl() {
    const light = this.getAttribute('image-url') || '';
    return this.getAttribute('theme') === 'dark'
      ? this.getAttribute('dark-image-url') || light
      : light;
  }

  render() {
    const title = this.getAttribute('title') || '';
    const date = this.getAttribute('date') || '';
    const excerpt = this.getAttribute('excerpt') || '';
    const linksJson = this.getAttribute('links') || '[]';

    let links = [];
    try {
      links = JSON.parse(linksJson);
    } catch (e) {
      console.error('Invalid links JSON:', e);
    }

    this.innerHTML = `
      <article class="card">
        <div class="image-container">
          <img src="${this.imageUrl}" alt="${title}" class="image" />
        </div>

        <div class="content">
          <div class="date-container">
            <svg class="calendar-icon" viewBox="0 0 24 24">
              <path d="M8 2v4m8-4v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/>
            </svg>
            <time>${date}</time>
          </div>

          <h3 class="title">${title}</h3>

          <p class="excerpt">${excerpt}</p>

          <ul class="links-container">
            ${links.map(link => `
                <li>
                  <a href="${link.url}" target="_blank" rel="noopener noreferrer" class="link">
                    <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
                      ${link.label === 'Видео'
                        ? '<circle cx="12" cy="12" r="9"/><path d="M10 8.5v7l5-3.5Z"/>'
                        : '<path d="M3 4h18v13H3zM12 17v4m-4 0h8M7 9h10M7 12h6"/>'}
                    </svg>
                    ${link.label}
                  </a>
                </li>
            `).join('')}
          </ul>
        </div>
      </article>
    `;
  }
}

customElements.define('blog-post-card', BlogPostCard);
