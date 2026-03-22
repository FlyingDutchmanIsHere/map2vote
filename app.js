/* ═══════════════════════════════════════════════════════════════
   Map2Vote — App Bootstrap
   Handles: module routing, theme toggle, export modal,
            toast notifications, keyboard shortcuts.
   ═══════════════════════════════════════════════════════════════ */
const App = (() => {

  /* ── State ────────────────────────────────────────────────── */
  let _activeModule = 'popular';
  const STORAGE_THEME = 'map2vote_theme';

  /* ── Boot ─────────────────────────────────────────────────── */
  function init() {
    _applyStoredTheme();
    _bindNav();
    _bindThemeToggle();
    _bindExportModal();
    _bindKeyboard();
    _routeToHash();

    // Init all modules
    if (typeof Popular   !== 'undefined') Popular.init();
    if (typeof BYOMBuilder !== 'undefined') BYOMBuilder.init();
    if (typeof MyMaps    !== 'undefined') MyMaps.init();

    // "Start Building" button in empty My Maps state
    const goBtn = document.getElementById('goToBuilderBtn');
    if (goBtn) goBtn.addEventListener('click', () => {
      _switchModule('byom');
      history.replaceState(null, '', '#byom');
    });

    // Close export via X button
    const closeExport = document.getElementById('closeExport');
    if (closeExport) closeExport.addEventListener('click', _closeExportModal);

    // Badge: My Maps count
    _updateMyMapsBadge();
  }

  /* ── Navigation ───────────────────────────────────────────── */
  function _bindNav() {
    document.querySelectorAll('[data-nav]').forEach(btn => {
      btn.addEventListener('click', () => {
        _switchModule(btn.dataset.nav);
        history.replaceState(null, '', `#${btn.dataset.nav}`);
      });
    });
  }

  function _routeToHash() {
    const hash = (location.hash || '#popular').replace('#', '');
    const valid = ['popular', 'byom', 'mymaps'];
    _switchModule(valid.includes(hash) ? hash : 'popular');
  }

  function _switchModule(name) {
    _activeModule = name;

    // Sections — use hidden attribute
    document.querySelectorAll('.module-section').forEach(sec => {
      sec.hidden = sec.id !== `${name}Section`;
    });

    // Nav buttons
    document.querySelectorAll('[data-nav]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.nav === name);
    });

    // Invalidate map size when switching to BYOM
    if (name === 'byom' && typeof BYOMBuilder !== 'undefined') {
      const m = BYOMBuilder.getMap && BYOMBuilder.getMap();
      if (m) setTimeout(() => m.invalidateSize(), 80);
    }

    // Refresh My Maps when switching to it
    if (name === 'mymaps' && typeof MyMaps !== 'undefined') {
      MyMaps.refresh();
      _updateMyMapsBadge();
    }
  }

  /* ── Theme ────────────────────────────────────────────────── */
  function _applyStoredTheme() {
    const stored = localStorage.getItem(STORAGE_THEME);
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = stored || (prefersDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
    _updateThemeIcon(theme);
  }

  function _bindThemeToggle() {
    const btn = document.getElementById('themeToggle');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'light';
      const next = current === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem(STORAGE_THEME, next);
      _updateThemeIcon(next);
      showToast(next === 'dark' ? '🌙 Dark mode' : '☀️ Light mode');
    });
  }

  function _updateThemeIcon(theme) {
    const btn = document.getElementById('themeToggle');
    if (!btn) return;
    // Sun icon for light, moon icon for dark
    if (theme === 'dark') {
      btn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
      </svg>`;
      btn.title = 'Switch to light mode';
    } else {
      btn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="5"/>
        <line x1="12" y1="1" x2="12" y2="3"/>
        <line x1="12" y1="21" x2="12" y2="23"/>
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
        <line x1="1" y1="12" x2="3" y2="12"/>
        <line x1="21" y1="12" x2="23" y2="12"/>
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
      </svg>`;
      btn.title = 'Switch to dark mode';
    }
  }

  /* ── Export Modal ─────────────────────────────────────────── */
  function _bindExportModal() {
    const overlay    = document.getElementById('exportOverlay');
    const cancelBtn  = document.getElementById('cancelExportBtn');
    const confirmBtn = document.getElementById('confirmExportBtn');
    const fmtSelect  = document.getElementById('exportFormat');
    const visSelect  = document.getElementById('exportVisibility');

    if (cancelBtn) cancelBtn.addEventListener('click', _closeExportModal);
    if (overlay) {
      overlay.addEventListener('click', e => {
        if (e.target === overlay) _closeExportModal();
      });
    }

    if (confirmBtn) {
      confirmBtn.addEventListener('click', async () => {
        const titleInput = document.getElementById('exportTitle');
        const title  = (titleInput && titleInput.value.trim()) || 'Map2Vote Export';
        const format = fmtSelect  ? fmtSelect.value  : 'png';
        const vis    = visSelect  ? visSelect.value  : 'private';

        const config = window._pendingExportConfig || {};
        config.title      = title;
        config.format     = format;
        config.visibility = vis;

        confirmBtn.disabled = true;
        confirmBtn.textContent = 'Exporting…';

        try {
          const dataUrl = await ExportEngine.exportMap(config);
          ExportEngine.downloadDataURL(dataUrl, `${_slugify(title)}.${format}`);
          ExportEngine.saveToMyMaps(dataUrl, title, format, vis);
          _updateMyMapsBadge();
          showToast('✅ Map exported & saved!');
          _closeExportModal();
        } catch (err) {
          console.error('Export error:', err);
          showToast('❌ Export failed. Try again.');
        } finally {
          confirmBtn.disabled = false;
          confirmBtn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
          </svg> Export &amp; Save`;
        }
      });
    }
  }

  function _closeExportModal() {
    const overlay = document.getElementById('exportOverlay');
    if (overlay) overlay.classList.remove('active');
    document.body.style.overflow = '';
    window._pendingExportConfig = null;
  }

  /* ── Keyboard Shortcuts ───────────────────────────────────── */
  function _bindKeyboard() {
    document.addEventListener('keydown', e => {
      // ESC — close any open modal/overlay
      if (e.key === 'Escape') {
        document.querySelectorAll('.overlay.active, .modal-overlay.active').forEach(el => {
          el.classList.remove('active');
        });
        document.body.style.overflow = '';
        return;
      }

      // Ctrl/Cmd+K — focus search
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        _switchModule('popular');
        history.replaceState(null, '', '#popular');
        if (typeof Popular !== 'undefined' && Popular.focusSearch) {
          Popular.focusSearch();
        }
        return;
      }

      // Number shortcuts when no input focused
      if (document.activeElement.tagName === 'INPUT' ||
          document.activeElement.tagName === 'TEXTAREA' ||
          document.activeElement.tagName === 'SELECT') return;

      if (e.key === '1') { _switchModule('popular');  history.replaceState(null,'','#popular'); }
      if (e.key === '2') { _switchModule('byom');     history.replaceState(null,'','#byom'); }
      if (e.key === '3') { _switchModule('mymaps');   history.replaceState(null,'','#mymaps'); }
    });
  }

  /* ── Badge ────────────────────────────────────────────────── */
  function _updateMyMapsBadge() {
    const badge = document.getElementById('myMapsBadge');
    if (!badge) return;
    const count = ExportEngine.loadMyMaps().length;
    badge.textContent = count;
    badge.hidden = count === 0;
  }

  /* ── Toast ────────────────────────────────────────────────── */
  let _toastTimer;
  function showToast(msg, duration = 3000) {
    const t = document.getElementById('toast');
    if (!t) return;
    clearTimeout(_toastTimer);
    t.textContent = msg;
    t.classList.add('show');
    _toastTimer = setTimeout(() => t.classList.remove('show'), duration);
  }

  /* ── Helpers ──────────────────────────────────────────────── */
  function _slugify(str) {
    return str.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') || 'map';
  }

  /* ── DOM Ready ────────────────────────────────────────────── */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  return { showToast, switchModule: _switchModule };
})();
