/* ═══════════════════════════════════════════════════
   export-engine.js — Map Export to PNG / JPEG
   ═══════════════════════════════════════════════════ */

const ExportEngine = (() => {

  /**
   * Export a map panel + optional overlay to PNG or JPEG
   * @param {Object} config
   * @param {string} config.mapContainerId   - id of the map div
   * @param {string} config.title            - map title
   * @param {string} config.format           - 'png' | 'jpeg'
   * @param {boolean} config.includeTitle    - include title bar
   * @param {boolean} config.includeLegend   - include legend
   * @param {Array}  config.legendItems      - [{label, color}]
   * @param {string} config.theme            - 'light' | 'dark'
   * @returns {Promise<string>} - dataURL
   */
  async function exportMap(config) {
    const {
      mapContainerId = 'byomMap',
      title          = 'My Map',
      format         = 'png',
      includeTitle   = true,
      includeLegend  = false,
      legendItems    = [],
      theme          = document.documentElement.getAttribute('data-theme') || 'light'
    } = config;

    const mapEl = document.getElementById(mapContainerId);
    if (!mapEl) throw new Error(`Map element #${mapContainerId} not found`);

    // Create off-screen wrapper canvas
    const PADDING    = 16;
    const TITLE_H    = includeTitle ? 44 : 0;
    const LEGEND_W   = (includeLegend && legendItems.length) ? 170 : 0;
    const FOOTER_H   = 22; // attribution footer

    const mapW = mapEl.offsetWidth;
    const mapH = mapEl.offsetHeight;

    const totalW = mapW + LEGEND_W + (LEGEND_W ? PADDING : 0);
    const totalH = mapH + TITLE_H + FOOTER_H;

    // Capture map with html2canvas
    let mapCanvas;
    try {
      mapCanvas = await html2canvas(mapEl, {
        allowTaint:  true,
        useCORS:     true,
        logging:     false,
        scale:       2,
        width:       mapW,
        height:      mapH,
        ignoreElements: el => el.classList.contains('leaflet-control-attribution')
      });
    } catch (err) {
      console.warn('html2canvas error:', err);
      // Fallback: blank canvas
      mapCanvas = document.createElement('canvas');
      mapCanvas.width  = mapW * 2;
      mapCanvas.height = mapH * 2;
      const ctx = mapCanvas.getContext('2d');
      ctx.fillStyle = theme === 'dark' ? '#1a1e22' : '#e8e4db';
      ctx.fillRect(0, 0, mapCanvas.width, mapCanvas.height);
      ctx.fillStyle = theme === 'dark' ? '#888' : '#666';
      ctx.font = '24px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Map preview unavailable — tile load in progress', mapCanvas.width / 2, mapCanvas.height / 2);
    }

    // Build final composite canvas
    const SCALE  = 2;
    const canvas = document.createElement('canvas');
    canvas.width  = totalW * SCALE;
    canvas.height = totalH * SCALE;
    const ctx = canvas.getContext('2d');
    ctx.scale(SCALE, SCALE);

    const isDark = theme === 'dark';
    const bg     = isDark ? '#111214' : '#FFFFFF';
    const fg     = isDark ? '#E8E8EA' : '#1C1C1E';
    const muted  = isDark ? '#8B8B90' : '#6B6B6F';
    const accent = isDark ? '#FF5C35' : '#D4380D';
    const border = isDark ? '#2E3035' : '#E2E0D8';

    // Background
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, totalW, totalH);

    // ── Title bar ──
    if (includeTitle) {
      ctx.fillStyle = isDark ? '#1A1C1F' : '#F7F6F2';
      _roundRect(ctx, 0, 0, totalW, TITLE_H, 0);
      ctx.fill();

      // Border bottom
      ctx.strokeStyle = border;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, TITLE_H);
      ctx.lineTo(totalW, TITLE_H);
      ctx.stroke();

      // Logo dot
      ctx.fillStyle = accent;
      _roundRect(ctx, PADDING, (TITLE_H - 20) / 2, 20, 20, 5);
      ctx.fill();
      ctx.fillStyle = 'white';
      ctx.font = 'bold 9px Space Grotesk, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('M2V', PADDING + 10, TITLE_H / 2);

      // Title text
      ctx.fillStyle = fg;
      ctx.font = 'bold 14px Space Grotesk, sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(title, PADDING + 28, TITLE_H / 2);

      // Right: branding
      ctx.fillStyle = muted;
      ctx.font = '10px Space Grotesk, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText('Map2Vote · TN Elections 2026', totalW - PADDING, TITLE_H / 2);
    }

    // ── Map image ──
    const mY = TITLE_H;
    ctx.drawImage(mapCanvas, 0, mY, mapW, mapH);

    // ── Legend sidebar ──
    if (includeLegend && legendItems.length && LEGEND_W) {
      const lX = mapW + PADDING;
      const lY = mY + PADDING;

      ctx.fillStyle = isDark ? '#1A1C1F' : '#FFFFFF';
      ctx.strokeStyle = border;
      ctx.lineWidth = 1;
      _roundRect(ctx, lX, lY, LEGEND_W - PADDING, mapH - PADDING * 2, 10);
      ctx.fill();
      ctx.stroke();

      // Legend title
      ctx.fillStyle = fg;
      ctx.font = 'bold 11px Space Grotesk, sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText('Legend', lX + 10, lY + 12);

      // Items
      legendItems.slice(0, 20).forEach((item, i) => {
        const itemY = lY + 32 + i * 20;
        if (itemY + 16 > mY + mapH - PADDING) return;

        // Swatch
        ctx.fillStyle = item.color || '#cccccc';
        _roundRect(ctx, lX + 10, itemY, 12, 12, 3);
        ctx.fill();

        // Label
        ctx.fillStyle = muted;
        ctx.font = '10px Space Grotesk, sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(
          item.label || '—',
          lX + 28,
          itemY + 6,
          LEGEND_W - 48
        );
      });
    }

    // ── Footer ──
    const fY = TITLE_H + mapH;
    ctx.fillStyle = isDark ? '#1A1C1F' : '#F7F6F2';
    ctx.fillRect(0, fY, totalW, FOOTER_H);

    ctx.strokeStyle = border;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, fY);
    ctx.lineTo(totalW, fY);
    ctx.stroke();

    ctx.fillStyle = muted;
    ctx.font = '9px Space Grotesk, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('© OpenStreetMap contributors © CARTO', PADDING, fY + FOOTER_H / 2);

    ctx.textAlign = 'right';
    ctx.fillText(`Generated: ${new Date().toLocaleDateString('en-IN')}`, totalW - PADDING, fY + FOOTER_H / 2);

    // Export
    const mimeType = format === 'jpeg' ? 'image/jpeg' : 'image/png';
    const quality  = format === 'jpeg' ? 0.92 : 1.0;

    return canvas.toDataURL(mimeType, quality);
  }

  /**
   * Trigger a download of a dataURL
   */
  function downloadDataURL(dataUrl, filename) {
    const link = document.createElement('a');
    link.href     = dataUrl;
    link.download = filename;
    link.click();
  }

  /**
   * Save export to localStorage (My Maps)
   */
  function saveToMyMaps(dataUrl, title, format, visibility = 'private') {
    const KEY      = 'map2vote_exports';
    const MAX_SAVE = 10;

    let exports = [];
    try {
      exports = JSON.parse(localStorage.getItem(KEY) || '[]');
    } catch (_) {}

    const entry = {
      id:         Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
      title:      title || 'Untitled Map',
      format,
      visibility,
      dataUrl,
      createdAt:  new Date().toISOString()
    };

    exports.unshift(entry);

    // Keep only newest MAX_SAVE
    if (exports.length > MAX_SAVE) {
      exports = exports.slice(0, MAX_SAVE);
    }

    try {
      localStorage.setItem(KEY, JSON.stringify(exports));
    } catch (e) {
      // Storage full — remove oldest and retry
      exports.pop();
      try { localStorage.setItem(KEY, JSON.stringify(exports)); } catch (_) {}
    }

    return entry;
  }

  /**
   * Load all saved exports
   */
  function loadMyMaps() {
    try {
      return JSON.parse(localStorage.getItem('map2vote_exports') || '[]');
    } catch (_) { return []; }
  }

  /**
   * Delete a saved export by id
   */
  function deleteExport(id) {
    let exports = loadMyMaps();
    exports = exports.filter(e => e.id !== id);
    localStorage.setItem('map2vote_exports', JSON.stringify(exports));
  }

  /**
   * Clear all exports
   */
  function clearAllExports() {
    localStorage.removeItem('map2vote_exports');
  }

  // Helper: rounded rectangle path
  function _roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  return {
    exportMap,
    downloadDataURL,
    saveToMyMaps,
    loadMyMaps,
    deleteExport,
    clearAllExports
  };
})();
