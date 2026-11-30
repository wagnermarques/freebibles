import { LitElement, html, css } from 'lit'
import './styles.css'
import { BIBLE_CATALOG, SAMPLE_VERSES } from './data/catalog.js'

export class FreeBiblesApp extends LitElement {
  static properties = {
    _tab: { state: true },
    _query: { state: true },
    _langFilter: { state: true },
    _statusFilter: { state: true },
    _selectedVerseId: { state: true },
    _compareIds: { state: true },
    _theme: { state: true },
    _copiedId: { state: true },
  }

  static styles = css`
    :host {
      display: block;
      min-height: 100vh;
    }

    .topbar {
      position: sticky;
      top: 0;
      z-index: 20;
      background: var(--surface);
      border-bottom: 1px solid var(--border);
      padding: 12px 20px;
    }

    .topbar-inner {
      max-width: 1120px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .brand-mark {
      width: 34px;
      height: 34px;
      border-radius: 10px;
      background: var(--primary-soft);
      color: var(--primary);
      display: grid;
      place-items: center;
      font-weight: 700;
      font-size: 0.95rem;
    }

    .brand h1 {
      margin: 0;
      font-size: 1.1rem;
      font-weight: 700;
      letter-spacing: -0.01em;
    }

    .brand p {
      margin: 0;
      font-size: 0.78rem;
      color: var(--text-muted);
    }

    .nav-tabs {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
    }

    .tab-btn,
    .icon-btn {
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--text-muted);
      padding: 7px 14px;
      border-radius: 999px;
      font: inherit;
      font-size: 0.85rem;
      font-weight: 500;
      cursor: pointer;
      transition: all 140ms ease;
    }

    .tab-btn:hover,
    .icon-btn:hover {
      border-color: var(--primary);
      color: var(--text);
    }

    .tab-btn[aria-selected='true'] {
      background: var(--primary);
      border-color: var(--primary);
      color: #ffffff;
    }

    main {
      max-width: 1120px;
      margin: 0 auto;
      padding: 24px 20px 56px;
    }

    .filters {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
      margin-bottom: 20px;
      align-items: center;
    }

    .search-input,
    .select-input {
      background: var(--surface);
      color: var(--text);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 9px 12px;
      font: inherit;
      font-size: 0.9rem;
    }

    .search-input {
      flex: 1 1 260px;
    }

    .stats {
      font-size: 0.85rem;
      color: var(--text-muted);
      margin-left: auto;
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(330px, 1fr));
      gap: 16px;
    }

    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 18px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 10px;
    }

    .card-title {
      margin: 0;
      font-size: 1.05rem;
      font-weight: 600;
    }

    .card-sub {
      margin: 2px 0 0;
      font-size: 0.82rem;
      color: var(--text-muted);
    }

    .badges {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
    }

    .badge {
      display: inline-flex;
      align-items: center;
      padding: 3px 9px;
      border-radius: 999px;
      font-size: 0.75rem;
      font-weight: 600;
    }

    .badge-bundled {
      background: var(--success-soft);
      color: var(--success);
    }

    .badge-candidate {
      background: var(--info-soft);
      color: var(--info);
    }

    .badge-evaluating {
      background: var(--warning-soft);
      color: var(--warning);
    }

    .badge-license {
      background: var(--surface-alt);
      color: var(--text);
    }

    .meta-list {
      margin: 0;
      padding: 0;
      list-style: none;
      display: grid;
      gap: 4px;
      font-size: 0.84rem;
      color: var(--text-muted);
    }

    .meta-list strong {
      color: var(--text);
      font-weight: 500;
    }

    .caveat {
      background: var(--surface-alt);
      border-left: 3px solid var(--warning);
      padding: 8px 10px;
      border-radius: 6px;
      font-size: 0.82rem;
      color: var(--text-muted);
    }

    .card-actions {
      margin-top: auto;
      padding-top: 8px;
      border-top: 1px solid var(--border);
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
      font-size: 0.84rem;
    }

    a {
      color: var(--primary);
      text-decoration: none;
      font-weight: 500;
    }

    a:hover {
      text-decoration: underline;
    }

    .copy-btn {
      border: 1px solid var(--border);
      background: var(--surface-alt);
      color: var(--text);
      border-radius: 8px;
      padding: 5px 10px;
      font: inherit;
      font-size: 0.78rem;
      cursor: pointer;
    }

    .compare-controls {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
      margin-bottom: 18px;
      align-items: center;
    }

    .compare-chips {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      margin-bottom: 18px;
    }

    .chip {
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--text-muted);
      border-radius: 999px;
      padding: 6px 12px;
      font: inherit;
      font-size: 0.82rem;
      cursor: pointer;
    }

    .chip[data-active='true'] {
      background: var(--primary-soft);
      border-color: var(--primary);
      color: var(--primary);
      font-weight: 600;
    }

    .compare-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 16px;
    }

    .verse-quote {
      font-family: 'Source Serif 4', Georgia, serif;
      font-size: 1.08rem;
      line-height: 1.65;
      margin: 6px 0 0;
    }

    .verse-empty {
      font-size: 0.88rem;
      color: var(--text-muted);
      font-style: italic;
    }

    .docs-panel {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 22px;
      display: grid;
      gap: 18px;
    }

    .docs-panel h2,
    .docs-panel h3 {
      margin: 0 0 6px;
    }

    pre {
      margin: 0;
      padding: 14px;
      border-radius: 10px;
      background: var(--surface-alt);
      border: 1px solid var(--border);
      overflow-x: auto;
      font-size: 0.84rem;
      line-height: 1.5;
    }
  `

  constructor() {
    super()
    this._tab = 'catalog'
    this._query = ''
    this._langFilter = 'all'
    this._statusFilter = 'all'
    this._selectedVerseId = SAMPLE_VERSES[0].id
    this._compareIds = ['alm1911', 'blivre', 'bpm', 'poronbv']
    this._theme = 'system'
    this._copiedId = null
  }

  _toggleTheme() {
    const next = this._theme === 'dark' ? 'light' : 'dark'
    this._theme = next
    document.documentElement.setAttribute('data-theme', next)
  }

  _filteredCatalog() {
    const q = this._query.trim().toLowerCase()
    return BIBLE_CATALOG.filter((item) => {
      if (this._langFilter !== 'all' && item.language !== this._langFilter) return false
      if (this._statusFilter !== 'all' && item.status !== this._statusFilter) return false
      if (!q) return true
      return (
        item.name.toLowerCase().includes(q) ||
        item.fullName.toLowerCase().includes(q) ||
        item.license.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      )
    })
  }

  _toggleCompare(id) {
    if (this._compareIds.includes(id)) {
      if (this._compareIds.length > 1) {
        this._compareIds = this._compareIds.filter((x) => x !== id)
      }
    } else {
      this._compareIds = [...this._compareIds, id]
    }
  }

  async _copyAttribution(item) {
    const text = item.attribution
      ? `${item.fullName} — ${item.attribution} (${item.license}: ${item.licenseUrl})`
      : `${item.fullName} (${item.license})`
    try {
      await navigator.clipboard.writeText(text)
      this._copiedId = item.id
      setTimeout(() => {
        if (this._copiedId === item.id) this._copiedId = null
      }, 1800)
    } catch {
      // Clipboard indisponível em contexto não seguro
    }
  }

  _renderCatalog() {
    const items = this._filteredCatalog()
    return html`
      <div class="filters">
        <input
          class="search-input"
          type="search"
          placeholder="Buscar por nome, licença ou descrição..."
          .value=${this._query}
          @input=${(e) => (this._query = e.target.value)}
        />
        <select
          class="select-input"
          .value=${this._langFilter}
          @change=${(e) => (this._langFilter = e.target.value)}
        >
          <option value="all">Todos os idiomas</option>
          <option value="pt-BR">Português</option>
          <option value="en">Inglês</option>
        </select>
        <select
          class="select-input"
          .value=${this._statusFilter}
          @change=${(e) => (this._statusFilter = e.target.value)}
        >
          <option value="all">Todos os status</option>
          <option value="bundled">Integradas no app</option>
          <option value="candidate">Candidatas</option>
          <option value="evaluating">Em verificação</option>
        </select>
        <span class="stats">${items.length} de ${BIBLE_CATALOG.length} traduções</span>
      </div>

      <div class="grid">
        ${items.map(
          (item) => html`
            <article class="card">
              <div class="card-header">
                <div>
                  <h2 class="card-title">${item.name}</h2>
                  <p class="card-sub">${item.fullName} · ${item.year}</p>
                </div>
                <span class="badge badge-${item.status}">${item.statusLabel}</span>
              </div>

              <div class="badges">
                <span class="badge badge-license">${item.languageLabel}</span>
                <span class="badge badge-license">${item.license}</span>
              </div>

              <p style="margin:0;font-size:0.9rem;">${item.description}</p>

              <ul class="meta-list">
                <li><strong>Tradição:</strong> ${item.textTradition}</li>
                <li><strong>Ortografia:</strong> ${item.orthography}</li>
                <li><strong>Formatos:</strong> ${item.formats.join(', ')}</li>
                ${item.attribution ? html`<li><strong>Atribuição:</strong> ${item.attribution}</li>` : ''}
              </ul>

              ${item.caveats ? html`<div class="caveat">${item.caveats}</div>` : ''}

              <div class="card-actions">
                <div style="display:flex;gap:12px;flex-wrap:wrap;">
                  <a href=${item.sourceUrl} target="_blank" rel="noopener noreferrer">Fonte (${item.sourceName}) ↗</a>
                  <a href=${item.licenseUrl} target="_blank" rel="noopener noreferrer">Licença ↗</a>
                </div>
                <button class="copy-btn" @click=${() => this._copyAttribution(item)}>
                  ${this._copiedId === item.id ? 'Copiado!' : 'Copiar citação'}
                </button>
              </div>
            </article>
          `
        )}
      </div>
    `
  }

  _renderCompare() {
    const selectedVerse = SAMPLE_VERSES.find((v) => v.id === this._selectedVerseId) ?? SAMPLE_VERSES[0]
    const selectedItems = BIBLE_CATALOG.filter((item) => this._compareIds.includes(item.id))

    return html`
      <div class="compare-controls">
        <label style="font-size:0.9rem;font-weight:500;">
          Versículo de referência:
          <select
            class="select-input"
            style="margin-left:8px;"
            .value=${this._selectedVerseId}
            @change=${(e) => (this._selectedVerseId = e.target.value)}
          >
            ${SAMPLE_VERSES.map((v) => html`<option value=${v.id}>${v.reference}</option>`)}
          </select>
        </label>
      </div>

      <div class="compare-chips">
        ${BIBLE_CATALOG.map(
          (item) => html`
            <button
              class="chip"
              data-active=${this._compareIds.includes(item.id)}
              @click=${() => this._toggleCompare(item.id)}
            >
              ${item.name}
            </button>
          `
        )}
      </div>

      <div class="compare-grid">
        ${selectedItems.map((item) => {
          const text = item.samples?.[selectedVerse.id]
          return html`
            <article class="card">
              <div class="card-header">
                <div>
                  <h2 class="card-title">${item.name}</h2>
                  <p class="card-sub">${selectedVerse.reference} · ${item.license}</p>
                </div>
                <span class="badge badge-${item.status}">${item.statusLabel}</span>
              </div>
              ${text
                ? html`<blockquote class="verse-quote">“${text}”</blockquote>`
                : item.ntOnly && selectedVerse.id === 'sl-23-1'
                  ? html`<p class="verse-empty">
                      Esta tradução contém apenas o Novo Testamento (27 livros).
                    </p>`
                  : html`<p class="verse-empty">
                      Amostra ainda não importada para o catálogo local. Consulte a
                      <a href=${item.sourceUrl} target="_blank" rel="noopener noreferrer">fonte primária ↗</a>.
                    </p>`}
            </article>
          `
        })}
      </div>
    `
  }

  _renderDocs() {
    return html`
      <section class="docs-panel">
        <div>
          <h2>Integração e Auditoria de Licenças</h2>
          <p style="margin:0;color:var(--text-muted);">
            Diretrizes para avaliar e empacotar novos textos bíblicos no formato usado pelo
            <code>biblereaderapp</code> (<code>public/data/&lt;id&gt;/</code>).
          </p>
        </div>

        <div>
          <h3>Checklist antes de empacotar uma tradução</h3>
          <ul class="meta-list" style="gap:6px;">
            <li>1. Confirmar na fonte primária (eBible.org, Wikisource, etc.) que o texto é Domínio Público, CC0, CC BY ou CC BY-SA.</li>
            <li>2. Evitar edições revisadas posteriormente com copyright (ex.: distinguir TB 1917 de edições modernas).</li>
            <li>3. Registrar <code>license</code>, <code>licenseUrl</code> e <code>attribution</code> para exibição na UI do leitor.</li>
            <li>4. Verificar completude dos 66 livros e consistência de numeração de capítulos/versículos.</li>
          </ul>
        </div>

        <div>
          <h3>Estrutura de dados compatível (<code>biblereaderapp</code>)</h3>
          <pre>public/data/&lt;translation-id&gt;/
├── books-index.json
└── books/
    ├── gn.json
    ├── sl.json
    └── jo.json</pre>
        </div>

        <div>
          <h3>Formato de cada arquivo de livro (<code>books/&lt;id&gt;.json</code>)</h3>
          <pre>{
  "id": "jo",
  "name": "João",
  "testament": "nt",
  "chapters": [
    [
      "No princípio era o Verbo...",
      "Ele estava no princípio com Deus."
    ]
  ]
}</pre>
        </div>
      </section>
    `
  }

  render() {
    return html`
      <header class="topbar">
        <div class="topbar-inner">
          <div class="brand">
            <div class="brand-mark">FB</div>
            <div>
              <h1>FreeBibles</h1>
              <p>Catálogo, licenças e comparação de textos bíblicos livres</p>
            </div>
          </div>

          <nav class="nav-tabs" aria-label="Navegação">
            <button
              class="tab-btn"
              aria-selected=${this._tab === 'catalog'}
              @click=${() => (this._tab = 'catalog')}
            >
              Catálogo
            </button>
            <button
              class="tab-btn"
              aria-selected=${this._tab === 'compare'}
              @click=${() => (this._tab = 'compare')}
            >
              Comparar textos
            </button>
            <button
              class="tab-btn"
              aria-selected=${this._tab === 'docs'}
              @click=${() => (this._tab = 'docs')}
            >
              Documentação & Schema
            </button>
            <button class="icon-btn" title="Alternar tema claro/escuro" @click=${this._toggleTheme}>
              ${this._theme === 'dark' ? '☀️ Claro' : '🌙 Escuro'}
            </button>
          </nav>
        </div>
      </header>

      <main>
        ${this._tab === 'catalog' ? this._renderCatalog() : ''}
        ${this._tab === 'compare' ? this._renderCompare() : ''}
        ${this._tab === 'docs' ? this._renderDocs() : ''}
      </main>
    `
  }
}

customElements.define('freebibles-app', FreeBiblesApp)
