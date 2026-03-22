/* ═══════════════════════════════════════════════════════════════
   Map2Vote — MyMaps Module
   Shows the last 10 exported maps stored in localStorage.
   ═══════════════════════════════════════════════════════════════ */
const MyMaps = (() => {

  /* ── Init ─────────────────────────────────────────────────── */
  function init() {
    _render();
    _bindEvents();
  }

  /* ── Render ───────────────────────────────────────────────── */
  function refresh() { _render(); }

  function _render() {
    const grid   = document.getElementById('myMapsGrid');
    const empty  = document.getElementById('myMapsEmpty');
    const count  = document.getElementById('myMapsCount');
    if (!grid) return;

    const maps = ExportEngine.loadMyMaps();        // [{id,title,format,dataUrl,ts}]
    if (count) count.textContent = maps.length;

    if (!maps.length) {
      grid.innerHTML = '';
      if (empty) empty.hidden = false;
      return;
    }
    if (empty) empty.hidden = true;

    grid.innerHTML = maps.map(m => _cardHTML(m)).join('');

    // Bind card buttons
    grid.querySelectorAll('[data-action]').forEach(btn => {
      btn.addEventListener('click', e => {
        const action = btn.dataset.action;
        const id     = btn.dataset.id;
        if (action === 'download') _downloadMap(id);
        if (action === 'delete')   _confirmDelete(id);
        if (action === 'preview')  _previewMap(id);
      });
    });
  }

  function _cardHTML(m) {
    const date = _formatDate(m.ts);
    const ext  = (m.format || 'png').toLowerCase();
    const size = m.dataUrl ? _approxSize(m.dataUrl) : '—';

    return `
      <article class="my-map-card" data-id="${m.id}">
        <div class="my-map-thumb" data-action="preview" data-id="${m.id}" title="Preview">
          <img src="${m.dataUrl}" alt="${_esc(m.title)}" loading="lazy" />
          <div class="my-map-thumb-overlay">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
          </div>
        </div>
        <div class="my-map-info">
          <h3 class="my-map-title" title="${_esc(m.title)}">${_esc(m.title)}</h3>
          <div class="my-map-meta">
            <span class="meta-badge">${ext.toUpperCase()}</span>
            <span class="meta-size">${size}</span>
            <span class="meta-date">${date}</span>
          </div>
        </div>
        <div class="my-map-actions">
          <button class="icon-btn" data-action="download" data-id="${m.id}"
                  title="Download ${ext.toUpperCase()}">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" stroke-width="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="7 10 12 15 17 10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
          </button>
          <button class="icon-btn icon-btn--danger" data-action="delete" data-id="${m.id}"
                  title="Delete">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" stroke-width="2">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
              <path d="M10 11v6"/><path d="M14 11v6"/>
              <path d="M9 6V4h6v2"/>
            </svg>
          </button>
        </div>
      </article>`;
  }

  /* ── Actions ──────────────────────────────────────────────── */
  function _downloadMap(id) {
    const maps = ExportEngine.loadMyMaps();
    const m    = maps.find(x => x.id === id);
    if (!m) return;
    const ext = (m.format || 'png').toLowerCase();
    const safe = m.title.replace(/[^a-z0-9_\-]/gi, '_').toLowerCase();
    ExportEngine.downloadDataURL(m.dataUrl, `${safe}.${ext}`);
    _showToast(`Downloaded "${m.title}"`);
  }

  function _confirmDelete(id) {
    const maps = ExportEngine.loadMyMaps();
    const m    = maps.find(x => x.id === id);
    if (!m) return;

    const overlay = document.getElementById('deleteConfirmOverlay');
    const msgEl   = document.getElementById('deleteConfirmMsg');
    if (overlay && msgEl) {
      msgEl.textContent = `Delete "${m.title}"? This cannot be undone.`;
      overlay.dataset.pendingId = id;
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    } else {
      // Fallback: native confirm
      if (window.confirm(`Delete "${m.title}"?`)) _doDelete(id);
    }
  }

  function _doDelete(id) {
    ExportEngine.deleteExport(id);
    _render();
    _showToast('Map deleted.');
  }

  function _previewMap(id) {
    const maps = ExportEngine.loadMyMaps();
    const m    = maps.find(x => x.id === id);
    if (!m) return;

    const overlay = document.getElementById('imagePreviewOverlay');
    const img     = document.getElementById('imagePreviewImg');
    const title   = document.getElementById('imagePreviewTitle');
    if (overlay && img) {
      img.src = m.dataUrl;
      if (title) title.textContent = m.title;
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  /* ── Delete confirmation modal ────────────────────────────── */
  function _bindEvents() {
    // Delete confirmation modal confirm btn
    const confirmBtn = document.getElementById('deleteConfirmOkBtn');
    const cancelBtn  = document.getElementById('deleteConfirmCancelBtn');
    const overlay    = document.getElementById('deleteConfirmOverlay');

    if (confirmBtn) {
      confirmBtn.addEventListener('click', () => {
        const id = overlay && overlay.dataset.pendingId;
        if (id) _doDelete(id);
        _closeDeleteModal();
      });
    }
    if (cancelBtn) cancelBtn.addEventListener('click', _closeDeleteModal);
    if (overlay) {
      overlay.addEventListener('click', e => {
        if (e.target === overlay) _closeDeleteModal();
      });
    }

    // Image preview close
    const previewOverlay = document.getElementById('imagePreviewOverlay');
    const previewClose   = document.getElementById('imagePreviewClose');
    if (previewClose) {
      previewClose.addEventListener('click', () => {
        if (previewOverlay) previewOverlay.classList.remove('active');
        document.body.style.overflow = '';
      });
    }
    if (previewOverlay) {
      previewOverlay.addEventListener('click', e => {
        if (e.target === previewOverlay) {
          previewOverlay.classList.remove('active');
          document.body.style.overflow = '';
        }
      });
    }

    // Clear all button
    const clearAll = document.getElementById('clearAllMapsBtn');
    if (clearAll) {
      clearAll.addEventListener('click', () => {
        if (window.confirm('Clear all saved maps? This cannot be undone.')) {
          ExportEngine.clearAllExports();
          _render();
          _showToast('All maps cleared.');
        }
      });
    }

    // Keyboard ESC
    document.addEventListener('keydown', e => {
      if (e.key !== 'Escape') return;
      if (overlay && overlay.classList.contains('active')) _closeDeleteModal();
      if (previewOverlay && previewOverlay.classList.contains('active')) {
        previewOverlay.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  function _closeDeleteModal() {
    const overlay = document.getElementById('deleteConfirmOverlay');
    if (overlay) {
      overlay.classList.remove('active');
      delete overlay.dataset.pendingId;
    }
    document.body.style.overflow = '';
  }

  /* ── Helpers ──────────────────────────────────────────────── */
  function _formatDate(ts) {
    if (!ts) return '';
    const d = new Date(ts);
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  function _approxSize(dataUrl) {
    if (!dataUrl) return '—';
    const bytes = Math.round((dataUrl.length * 3) / 4 / 1024);
    return bytes > 1024 ? `${(bytes / 1024).toFixed(1)} MB` : `${bytes} KB`;
  }

  function _showToast(msg) {
    if (typeof App !== 'undefined' && App.showToast) {
      App.showToast(msg);
    } else {
      const t = document.getElementById('toast');
      if (!t) return;
      t.textContent = msg;
      t.classList.add('show');
      setTimeout(() => t.classList.remove('show'), 3000);
    }
  }

  function _esc(str) {
    return String(str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  return { init, refresh };
})();
