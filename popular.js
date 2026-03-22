/* ═══════════════════════════════════════════════════════════════
   popular.js — Popular Maps Module
═══════════════════════════════════════════════════════════════ */

const Popular = (() => {
  let _maps = [];
  let _filtered = [];
  let _thumbnailMaps = {};
  let _activeFilter = 'all';
  let _searchQuery = '';
  let _previewMapInstance = null;

  function init() {
    const community = _loadCommunityMaps();
    _maps = [...POPULAR_MAPS, ...community];
    _filtered = [..._maps];
    _bindSearchInput();
    _bindFilterChips();
    _bindModalClose();
    _render();
  }

  function _loadCommunityMaps() {
    try {
      const raw = localStorage.getItem('m2v_community_maps');
      return raw ? JSON.parse(raw) : [];
    } catch { return []; }
  }

  function addCommunityMap(cfg) {
    try {
      const existing = _loadCommunityMaps();
      const deduped = existing.filter(m => m.id !== cfg.id);
      localStorage.setItem('m2v_community_maps', JSON.stringify([cfg, ...deduped].slice(0, 30)));
      init();
    } catch (e) { console.warn('community save failed', e); }
  }

  function _bindSearchInput() {
    const inp = document.getElementById('mapSearch');
    if (!inp) return;
    inp.addEventListener('input', e => {
      _searchQuery = e.target.value.trim().toLowerCase();
      _applyFilter();
    });
  }

  function focusSearch() {
    const inp = document.getElementById('mapSearch');
    if (inp) inp.focus();
  }

  function _bindFilterChips() {
    const bar = document.querySelector('.filter-bar');
    if (!bar) return;
    bar.addEventListener('click', e => {
      const chip = e.target.closest('.filter-chip');
      if (!chip) return;
      bar.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      _activeFilter = chip.dataset.filter;
      _applyFilter();
    });
  }

  function _applyFilter() {
    _filtered = _maps.filter(m => {
      const fOk = _activeFilter === 'all' || (m.tags && m.tags.includes(_activeFilter));
      const q = _searchQuery;
      const sOk = !q ||
        m.title.toLowerCase().includes(q) ||
        (m.description || '').toLowerCase().includes(q) ||
        (m.tags || []).some(t => t.toLowerCase().includes(q));
      return fOk && sOk;
    });
    _render();
  }

  function _fv(n) {
    if (!n) return '0';
    if (n >= 1000) return (n / 1000).toFixed(1) + 'k';
    return String(n);
  }

  function _render() {
    const grid = document.getElementById('popularGrid');
    if (!grid) return;

    Object.values(_thumbnailMaps).forEach(m => { try { m.remove(); } catch {} });
    _thumbnailMaps = {};

    if (_filtered.length === 0) {
      grid.innerHTML = `<div class="empty-state">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" stroke-width="1.5">
          <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <p>No maps match <strong>${_escHtml(_searchQuery || _activeFilter)}</strong></p>
        <p class="muted-text">Try a different search or filter</p>
      </div>`;
      return;
    }

    grid.innerHTML = _filtered.map(m => `
      <article class="map-card" data-id="${m.id}" role="button" tabindex="0"
               aria-label="Open map: ${_escHtml(m.title)}">
        <div class="card-thumb" id="thumb-${m.id}"></div>
        <div class="card-body">
          <div class="card-tags">
            ${(m.tags || []).map(t => `<span class="tag">${_escHtml(t)}</span>`).join('')}
            ${m.community ? '<span class="tag tag-community">Community</span>' : ''}
          </div>
          <h3 class="card-title">${_escHtml(m.title)}</h3>
          <p class="card-desc">${_escHtml(m.description || '')}</p>
          <div class="card-footer">
            <span class="card-views">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
              ${_fv(m.views)}
            </span>
            <button class="card-download-btn btn-ghost btn-sm" data-id="${m.id}" title="Export this map">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              Export
            </button>
          </div>
        </div>
      </article>
    `).join('');

    grid.querySelectorAll('.map-card').forEach(card => {
      const id = card.dataset.id;
      card.addEventListener('click', e => {
        if (e.target.closest('.card-download-btn')) return;
        _openPreview(id);
      });
      card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); _openPreview(id); }
      });
    });

    grid.querySelectorAll('.card-download-btn').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        _triggerExport(btn.dataset.id);
      });
    });

    requestAnimationFrame(() => _filtered.forEach(m => _initThumb(m)));
  }

  function _initThumb(m) {
    const el = document.getElementById('thumb-' + m.id);
    if (!el || _thumbnailMaps[m.id]) return;
    const lmap = MapCore.initThumbnailMap('thumb-' + m.id, m.basemap || 'light', m.extent || 'tamilnadu');
    if (!lmap) return;
    _thumbnailMaps[m.id] = lmap;

    if (m.boundaryLayer) {
      const url = MapCore.GEOJSON_URLS[m.boundaryLayer];
      if (url) {
        MapCore.loadGeoJSON(url).then(gj => {
          if (!gj) return;
          const style = _getLayerStyle(m);
          MapCore.addChoroplethLayer(lmap, gj, { style, interactive: false });
        }).catch(() => {});
      }
    }
  }

  function _getLayerStyle(m) {
    if (m.id === 'tn-2021-results' || m.id === 'tn-2021-alliance') {
      return (feat) => {
        const name = feat.properties?.ASSEMBLY_N || feat.properties?.assembly ||
                     feat.properties?.name || feat.properties?.NAME || '';
        const con = TN_CONSTITUENCIES_2021.find(c =>
          c.name.toLowerCase() === name.toLowerCase().trim());
        const partyOrAlliance = (con && m.id === 'tn-2021-alliance')
          ? _getAlliance(con.party) : (con ? con.party : null);
        const color = partyOrAlliance ? MapCore.getPartyColor(partyOrAlliance) : '#cccccc';
        return { fillColor: color, fillOpacity: 0.8, color: 'rgba(0,0,0,0.15)', weight: 0.5 };
      };
    }
    return () => ({ fillColor: '#D4380D', fillOpacity: 0.25, color: '#D4380D', weight: 1 });
  }

  function _getAlliance(party) {
    for (const [alliance, parties] of Object.entries(PARTY_ALLIANCES_2021)) {
      if (parties.includes(party)) return alliance;
    }
    return 'Independent';
  }

  function _openPreview(id) {
    const m = _maps.find(x => x.id === id);
    if (!m) return;

    const overlay = document.getElementById('previewOverlay');
    const titleEl = document.getElementById('previewMapTitle');
    const container = document.getElementById('previewMapContainer');
    const metaEl = document.getElementById('previewMeta');
    if (!overlay) return;

    titleEl.textContent = m.title;
    metaEl.innerHTML = `
      <div class="preview-tag-row">
        ${(m.tags || []).map(t => `<span class="tag">${_escHtml(t)}</span>`).join('')}
      </div>
      <p class="preview-desc-text">${_escHtml(m.description || '')}</p>`;

    if (_previewMapInstance) {
      try { _previewMapInstance.remove(); } catch {}
      _previewMapInstance = null;
    }
    container.innerHTML = '<div id="previewMapEl" style="width:100%;height:420px;border-radius:8px;overflow:hidden;"></div>';

    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';

    requestAnimationFrame(() => {
      const ext = MapCore.EXTENTS[m.extent || 'tamilnadu'];
      _previewMapInstance = MapCore.initMap('previewMapEl', m.basemap || 'light', ext.center, ext.zoom);

      if (m.boundaryLayer) {
        const url = MapCore.GEOJSON_URLS[m.boundaryLayer];
        if (url) {
          MapCore.loadGeoJSON(url).then(gj => {
            if (!gj || !_previewMapInstance) return;
            const style = _getLayerStyle(m);
            MapCore.addChoroplethLayer(_previewMapInstance, gj, {
              style,
              interactive: true,
              onEachFeature: (feat, layer) => {
                const name = feat.properties?.ASSEMBLY_N || feat.properties?.assembly ||
                             feat.properties?.name || feat.properties?.NAME || '';
                const con = TN_CONSTITUENCIES_2021.find(c =>
                  c.name.toLowerCase() === name.toLowerCase().trim());
                if (con) {
                  layer.bindPopup(MapCore.buildConstituencyPopup(con), { maxWidth: 280 });
                  layer.on('mouseover', function() { this.openPopup(); });
                } else if (name) {
                  layer.bindPopup(`<strong>${name}</strong>`, { maxWidth: 200 });
                }
              }
            });
          }).catch(() => {});
        }
      }
    });

    m.views = (m.views || 0) + 1;
    const dlBtn = document.getElementById('downloadPreviewBtn');
    if (dlBtn) dlBtn.onclick = () => _triggerExport(id);
  }

  function _bindModalClose() {
    const overlay = document.getElementById('previewOverlay');
    document.getElementById('closePreview')   ?.addEventListener('click', closePreview);
    document.getElementById('closePreviewBtn')?.addEventListener('click', closePreview);
    if (overlay) overlay.addEventListener('click', e => {
      if (e.target === overlay) closePreview();
    });
  }

  function closePreview() {
    const overlay = document.getElementById('previewOverlay');
    if (overlay) overlay.classList.remove('active');
    document.body.style.overflow = '';
    if (_previewMapInstance) {
      try { _previewMapInstance.remove(); } catch {}
      _previewMapInstance = null;
    }
  }

  function _triggerExport(id) {
    const m = _maps.find(x => x.id === id);
    if (!m) return;
    closePreview();
    const exportOverlay = document.getElementById('exportOverlay');
    const titleInput = document.getElementById('exportTitle');
    if (exportOverlay && titleInput) {
      titleInput.value = m.title;
      exportOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
      window._pendingExportConfig = { ...m, isPrebuilt: true };
    }
  }

  function _escHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  return { init, addCommunityMap, focusSearch, closePreview };
})();
