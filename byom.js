/* ═══════════════════════════════════════════════════════════════
   byom.js — Build Your Own Map (7-step wizard)
═══════════════════════════════════════════════════════════════ */

const BYOMBuilder = (() => {

  /* ── State ────────────────────────────────────────────── */
  let _map = null;
  let _step = 1;
  const TOTAL_STEPS = 7;

  const _state = {
    // Step 1
    basemap: 'light',
    // Step 2
    extent: 'tamilnadu',
    // Step 3
    layers: { india_states: false, tn_districts: false, tn_assembly: false },
    layerLabels: true,
    // Step 4
    dataRange: 'districts',
    // Step 5
    headers: [],  // [{name, unit}]  unit: count|percentage|text
    // Step 6
    importedData: null, // {headers, rows}
    // Step 7
    mapTitle: '',
    primaryField: '',
    bins: [],     // [{min,max,color,label}] for count/percentage
    includeLegend: true,
    includeTitle: true,
  };

  let _geoLayers = {};   // active Leaflet GeoJSON layers
  let _dataLayer = null; // choropleth / data layer

  /* ── Init ─────────────────────────────────────────────── */
  function init() {
    const ext = MapCore.EXTENTS[_state.extent];
    _map = MapCore.initMap('byomMap', _state.basemap, ext.center, ext.zoom);

    document.getElementById('prevStep').addEventListener('click', _prevStep);
    document.getElementById('nextStep').addEventListener('click', _nextStep);
    document.getElementById('resetView').addEventListener('click', _resetView);
    document.getElementById('fullscreenMap').addEventListener('click', _toggleFullscreen);

    _renderStepDots();
    _renderStep();
  }

  /* ── Navigation ───────────────────────────────────────── */
  function _prevStep() {
    if (_step > 1) { _step--; _renderStep(); }
  }

  function _nextStep() {
    const err = _validateStep(_step);
    if (err) { _showStepError(err); return; }
    if (_step < TOTAL_STEPS) {
      _step++;
      _renderStep();
    } else {
      _openExportModal();
    }
  }

  function _validateStep(s) {
    if (s === 5 && _state.headers.length === 0) return 'Add at least one data header.';
    if (s === 6 && !_state.importedData) return 'Please import your data file first.';
    if (s === 7 && !_state.mapTitle.trim()) return 'Please enter a title for your map.';
    if (s === 7 && !_state.primaryField && _state.headers.some(h => h.unit !== 'text')) {
      return 'Please select a primary field for the legend.';
    }
    return null;
  }

  function _showStepError(msg) {
    let err = document.getElementById('stepError');
    if (!err) {
      err = document.createElement('div');
      err.id = 'stepError';
      err.className = 'step-error';
      document.getElementById('optionsBody').prepend(err);
    }
    err.textContent = msg;
    err.style.display = 'block';
    setTimeout(() => { err.style.display = 'none'; }, 3500);
  }

  /* ── Render step frame ────────────────────────────────── */
  function _renderStep() {
    // Update progress
    document.getElementById('stepLabel').textContent = `Step ${_step} of ${TOTAL_STEPS}`;
    document.getElementById('stepProgressFill').style.width = `${(_step / TOTAL_STEPS) * 100}%`;
    document.getElementById('prevStep').disabled = _step === 1;

    const nextBtn = document.getElementById('nextStep');
    if (_step === TOTAL_STEPS) {
      nextBtn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg> Export`;
    } else {
      nextBtn.innerHTML = `Next <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>`;
    }

    // Highlight dot
    document.querySelectorAll('.step-dot').forEach((d, i) => {
      d.classList.toggle('active', i + 1 === _step);
      d.classList.toggle('done', i + 1 < _step);
    });

    // Render body
    const body = document.getElementById('optionsBody');
    const renders = [null, _step1, _step2, _step3, _step4, _step5, _step6, _step7];
    body.innerHTML = '';
    renders[_step] && renders[_step](body);
  }

  function _renderStepDots() {
    const dotsEl = document.getElementById('stepDots');
    const labels = ['Basemap','Extent','Layers','Data Range','Headers','Import','Layout'];
    dotsEl.innerHTML = labels.map((lbl, i) => `
      <button class="step-dot ${i === 0 ? 'active' : ''}" data-step="${i + 1}" title="${lbl}" aria-label="Step ${i+1}: ${lbl}"></button>
    `).join('');
    dotsEl.querySelectorAll('.step-dot').forEach(d => {
      d.addEventListener('click', () => {
        const target = Number(d.dataset.step);
        if (target < _step) { _step = target; _renderStep(); }
      });
    });
  }

  /* ── STEP 1: Basemap ─────────────────────────────────── */
  function _step1(body) {
    body.innerHTML = `
      <div class="step-section">
        <h3 class="step-title">Choose Basemap</h3>
        <p class="step-hint">Sets the background style of your map.</p>
        <div class="tile-grid">
          ${[
            { key:'light',     label:'Light',     desc:'Clean white background' },
            { key:'dark',      label:'Dark',       desc:'Dark mode, high contrast' },
            { key:'osm',       label:'Street',     desc:'OpenStreetMap default' },
            { key:'satellite', label:'Satellite',  desc:'ESRI aerial imagery' },
            { key:'topo',      label:'Topo',       desc:'Topographic terrain' },
          ].map(t => `
            <button class="tile-option ${_state.basemap === t.key ? 'selected' : ''}" data-tile="${t.key}">
              <div class="tile-preview tile-preview-${t.key}"></div>
              <span class="tile-label">${t.label}</span>
              <span class="tile-desc">${t.desc}</span>
            </button>
          `).join('')}
        </div>
      </div>`;

    body.querySelectorAll('.tile-option').forEach(btn => {
      btn.addEventListener('click', () => {
        _state.basemap = btn.dataset.tile;
        body.querySelectorAll('.tile-option').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        MapCore.switchTile(_map, _state.basemap);
      });
    });
  }

  /* ── STEP 2: Extent ──────────────────────────────────── */
  function _step2(body) {
    body.innerHTML = `
      <div class="step-section">
        <h3 class="step-title">Default Map Extent</h3>
        <p class="step-hint">Where the map is centered when first opened.</p>
        <div class="extent-options">
          ${[
            { key:'india',      label:'India',        icon:'🇮🇳' },
            { key:'tamilnadu',  label:'Tamil Nadu',   icon:'📍' },
            { key:'chennai',    label:'Chennai',      icon:'🏙️' },
          ].map(e => `
            <button class="extent-btn ${_state.extent === e.key ? 'selected' : ''}" data-extent="${e.key}">
              <span class="extent-icon">${e.icon}</span>
              <span class="extent-label">${e.label}</span>
            </button>
          `).join('')}
        </div>
      </div>`;

    body.querySelectorAll('.extent-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        _state.extent = btn.dataset.extent;
        body.querySelectorAll('.extent-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        MapCore.setExtent(_map, _state.extent);
      });
    });
  }

  /* ── STEP 3: Boundary layers ─────────────────────────── */
  function _step3(body) {
    const layerDefs = [
      { key:'india_states', label:'India States',           geoKey:'india_states' },
      { key:'tn_districts', label:'TN Districts',           geoKey:'tn_districts' },
      { key:'tn_assembly',  label:'TN Assembly Constituencies', geoKey:'tn_assembly' },
    ];

    body.innerHTML = `
      <div class="step-section">
        <h3 class="step-title">Boundary Layers</h3>
        <p class="step-hint">Turn on up to 2 boundary layers. Layers load from OpenStreetMap data.</p>
        <div class="layer-list">
          ${layerDefs.map(l => `
            <div class="layer-row">
              <div class="layer-info">
                <span class="layer-name">${l.label}</span>
              </div>
              <label class="toggle-switch">
                <input type="checkbox" class="layer-toggle" data-layer="${l.key}"
                       ${_state.layers[l.key] ? 'checked' : ''}/>
                <span class="toggle-slider"></span>
              </label>
            </div>
          `).join('')}
        </div>
        <div class="layer-opts">
          <label class="checkbox-option">
            <input type="checkbox" id="labelToggle" ${_state.layerLabels ? 'checked' : ''}/>
            Show boundary labels
          </label>
        </div>
        <p class="layer-note">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          GeoJSON boundaries load from public GitHub repos. First load may take a moment.
        </p>
      </div>`;

    body.querySelectorAll('.layer-toggle').forEach(chk => {
      chk.addEventListener('change', () => {
        const key = chk.dataset.layer;
        const activeCount = Object.values(_state.layers).filter(Boolean).length;

        if (chk.checked && !_state.layers[key] && activeCount >= 2) {
          chk.checked = false;
          App.showToast('Maximum 2 boundary layers allowed.', 'warn');
          return;
        }
        _state.layers[key] = chk.checked;
        _syncBoundaryLayers();
      });
    });

    body.getElementById && body.getElementById('labelToggle');
    const lt = body.querySelector('#labelToggle');
    if (lt) {
      lt.addEventListener('change', () => {
        _state.layerLabels = lt.checked;
        _syncBoundaryLayers();
      });
    }
  }

  function _syncBoundaryLayers() {
    // Remove all boundary layers
    Object.values(_geoLayers).forEach(l => { try { _map.removeLayer(l); } catch {} });
    _geoLayers = {};

    const layerUrls = {
      india_states: MapCore.GEOJSON_URLS.india_states,
      tn_districts: MapCore.GEOJSON_URLS.tn_districts,
      tn_assembly:  MapCore.GEOJSON_URLS.tn_assembly,
    };

    Object.entries(_state.layers).forEach(([key, on]) => {
      if (!on) return;
      const url = layerUrls[key];
      if (!url) return;
      MapCore.loadGeoJSON(url).then(gj => {
        if (!gj) return;
        const layer = MapCore.addGeoLayer(_map, gj, {
          style: {
            color: 'var(--accent)',
            weight: key === 'india_states' ? 1.5 : 1,
            fillOpacity: 0,
            opacity: 0.7,
          },
          showLabels: _state.layerLabels,
          labelProp: key === 'india_states' ? 'NAME_1' : (key === 'tn_districts' ? 'DISTRICT' : 'ASSEMBLY_N'),
        });
        if (layer) _geoLayers[key] = layer;
      }).catch(() => {
        App.showToast(`Could not load ${key} boundary. Check network.`, 'error');
      });
    });
  }

  /* ── STEP 4: Data range ──────────────────────────────── */
  function _step4(body) {
    const ranges = DataManager.DATA_RANGES;
    body.innerHTML = `
      <div class="step-section">
        <h3 class="step-title">Data Range</h3>
        <p class="step-hint">What geographic unit will your data describe?</p>
        <div class="range-options">
          ${Object.entries(ranges).map(([key, cfg]) => `
            <button class="range-btn ${_state.dataRange === key ? 'selected' : ''}" data-range="${key}">
              <span class="range-label">${cfg.label}</span>
              <span class="range-count">${cfg.rows.length} rows</span>
            </button>
          `).join('')}
        </div>
        <div class="range-preview">
          <p class="range-preview-label">Preview — first 5 rows:</p>
          <div class="range-preview-rows" id="rangePreviewRows"></div>
        </div>
      </div>`;

    const renderPreview = (key) => {
      const previewEl = body.querySelector('#rangePreviewRows');
      const rows = ranges[key].rows.slice(0, 5);
      previewEl.innerHTML = `<div class="preview-table">
        <div class="preview-row header-row"><span>Name</span></div>
        ${rows.map(r => `<div class="preview-row"><span>${r}</span></div>`).join('')}
        ${ranges[key].rows.length > 5 ? `<div class="preview-row muted-row"><span>… and ${ranges[key].rows.length - 5} more</span></div>` : ''}
      </div>`;
    };
    renderPreview(_state.dataRange);

    body.querySelectorAll('.range-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        _state.dataRange = btn.dataset.range;
        _state.importedData = null; // reset imported data when range changes
        body.querySelectorAll('.range-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        renderPreview(_state.dataRange);
      });
    });
  }

  /* ── STEP 5: Headers & units ─────────────────────────── */
  function _step5(body) {
    const MAX_HEADERS = 10;
    const UNITS = ['count', 'percentage', 'text'];

    const renderHeaderList = () => {
      const list = body.querySelector('#headerList');
      if (!list) return;
      list.innerHTML = _state.headers.length === 0
        ? `<p class="muted-text">No headers yet. Add one below.</p>`
        : _state.headers.map((h, i) => `
          <div class="header-row-item">
            <span class="header-idx">${i + 1}</span>
            <span class="header-name">${_escHtml(h.name)}</span>
            <span class="header-unit unit-${h.unit}">${h.unit}</span>
            <button class="btn-icon header-del" data-idx="${i}" title="Remove header">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>`).join('');

      list.querySelectorAll('.header-del').forEach(btn => {
        btn.addEventListener('click', () => {
          _state.headers.splice(Number(btn.dataset.idx), 1);
          renderHeaderList();
          updateAddBtn();
        });
      });
    };

    const updateAddBtn = () => {
      const addBtn = body.querySelector('#addHeaderBtn');
      if (addBtn) addBtn.disabled = _state.headers.length >= MAX_HEADERS;
    };

    body.innerHTML = `
      <div class="step-section">
        <h3 class="step-title">Data Headers &amp; Units</h3>
        <p class="step-hint">Define up to ${MAX_HEADERS} columns for your data. These become the Excel template headers.</p>

        <div class="header-input-row">
          <input type="text" id="newHeaderName" class="form-input" placeholder="Header name (e.g. Vote Share)" maxlength="40"/>
          <select id="newHeaderUnit" class="form-select">
            ${UNITS.map(u => `<option value="${u}">${u.charAt(0).toUpperCase() + u.slice(1)}</option>`).join('')}
          </select>
          <button class="btn-primary btn-sm" id="addHeaderBtn">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Add
          </button>
        </div>

        <div class="header-list" id="headerList"></div>

        <p class="step-note"><strong>count</strong> — numeric values (e.g. vote count)<br/>
        <strong>percentage</strong> — 0–100 values<br/>
        <strong>text</strong> — names, labels (shown in popup only)</p>
      </div>`;

    renderHeaderList();
    updateAddBtn();

    const nameInp = body.querySelector('#newHeaderName');
    const unitSel = body.querySelector('#newHeaderUnit');
    const addBtn  = body.querySelector('#addHeaderBtn');

    addBtn.addEventListener('click', () => {
      const name = nameInp.value.trim();
      if (!name) { nameInp.focus(); return; }
      if (_state.headers.find(h => h.name.toLowerCase() === name.toLowerCase())) {
        App.showToast('Header name already exists.', 'warn'); return;
      }
      _state.headers.push({ name, unit: unitSel.value });
      nameInp.value = '';
      nameInp.focus();
      renderHeaderList();
      updateAddBtn();
    });

    nameInp.addEventListener('keydown', e => {
      if (e.key === 'Enter') addBtn.click();
    });
  }

  /* ── STEP 6: Import data ─────────────────────────────── */
  function _step6(body) {
    const rangeLabel = DataManager.DATA_RANGES[_state.dataRange]?.label || _state.dataRange;

    body.innerHTML = `
      <div class="step-section">
        <h3 class="step-title">Import Your Data</h3>
        <p class="step-hint">Download the Excel template, fill in your data, then upload.</p>

        <div class="import-flow">
          <div class="import-step-box">
            <div class="import-step-num">1</div>
            <div class="import-step-body">
              <strong>Download Template</strong>
              <p>Pre-loaded with <em>${rangeLabel}</em> rows and your ${_state.headers.length} header(s).</p>
              <button class="btn-ghost btn-sm" id="dlTemplateBtn">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                  <polyline points="7 10 12 15 17 10"/>
                  <line x1="12" y1="15" x2="12" y2="3"/>
                </svg>
                Download .xlsx template
              </button>
            </div>
          </div>

          <div class="import-step-box">
            <div class="import-step-num">2</div>
            <div class="import-step-body">
              <strong>Fill in Data</strong>
              <p>Open in Excel/Google Sheets, fill in values for each row, save as .xlsx or .csv</p>
            </div>
          </div>

          <div class="import-step-box">
            <div class="import-step-num">3</div>
            <div class="import-step-body">
              <strong>Upload File</strong>
              <label class="upload-label" id="uploadLabel">
                <input type="file" id="dataFileInput" accept=".xlsx,.xls,.csv" style="display:none"/>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                  <polyline points="17 8 12 3 7 8"/>
                  <line x1="12" y1="3" x2="12" y2="15"/>
                </svg>
                <span id="uploadLabelText">Click or drag .xlsx / .csv here</span>
              </label>
            </div>
          </div>
        </div>

        <div class="import-status" id="importStatus" style="display:none;"></div>
        <div class="import-preview" id="importPreview" style="display:none;"></div>
      </div>`;

    // Download template
    body.querySelector('#dlTemplateBtn').addEventListener('click', () => {
      DataManager.downloadTemplate(_state.dataRange, _state.headers.map(h => `${h.name} (${h.unit})`));
    });

    // File input
    const fileInput = body.querySelector('#dataFileInput');
    const uploadLabel = body.querySelector('#uploadLabel');

    fileInput.addEventListener('change', e => {
      if (e.target.files[0]) _handleFileImport(e.target.files[0], body);
    });

    // Drag & drop
    uploadLabel.addEventListener('dragover', e => { e.preventDefault(); uploadLabel.classList.add('drag-over'); });
    uploadLabel.addEventListener('dragleave', () => uploadLabel.classList.remove('drag-over'));
    uploadLabel.addEventListener('drop', e => {
      e.preventDefault();
      uploadLabel.classList.remove('drag-over');
      const file = e.dataTransfer.files[0];
      if (file) _handleFileImport(file, body);
    });

    // If already imported, show preview
    if (_state.importedData) {
      _showImportPreview(_state.importedData, body);
    }
  }

  async function _handleFileImport(file, body) {
    const statusEl = body.querySelector('#importStatus');
    statusEl.style.display = 'block';
    statusEl.className = 'import-status loading';
    statusEl.innerHTML = `<span class="spinner"></span> Parsing ${file.name}…`;

    try {
      let result;
      if (file.name.endsWith('.csv')) {
        result = await DataManager.parseCSVFile(file);
      } else {
        result = await DataManager.parseExcelFile(file);
      }

      if (result.error) {
        statusEl.className = 'import-status error';
        statusEl.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg> ${result.error}`;
        return;
      }

      _state.importedData = result;
      body.querySelector('#uploadLabelText').textContent = file.name;

      statusEl.className = 'import-status success';
      statusEl.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg> Loaded ${result.rows.length} rows, ${result.headers.length} columns`;

      _showImportPreview(result, body);
      _applyDataLayer();

    } catch (e) {
      statusEl.className = 'import-status error';
      statusEl.innerHTML = `Error reading file: ${e.message}`;
    }
  }

  function _showImportPreview(data, body) {
    const el = body.querySelector('#importPreview');
    if (!el) return;
    const maxCols = Math.min(data.headers.length, 5);
    const maxRows = Math.min(data.rows.length, 5);
    el.style.display = 'block';
    el.innerHTML = `
      <p class="preview-table-label">Preview (first ${maxRows} of ${data.rows.length} rows):</p>
      <div class="preview-table-wrap">
        <table class="preview-table-el">
          <thead><tr>${data.headers.slice(0, maxCols).map(h => `<th>${_escHtml(h)}</th>`).join('')}</tr></thead>
          <tbody>${data.rows.slice(0, maxRows).map(row =>
            `<tr>${data.headers.slice(0, maxCols).map(h => `<td>${_escHtml(String(row[h] ?? ''))}</td>`).join('')}</tr>`
          ).join('')}</tbody>
        </table>
      </div>`;
  }

  function _applyDataLayer() {
    if (!_state.importedData || !_state.primaryField) return;
    if (_dataLayer) { try { _map.removeLayer(_dataLayer); } catch {} _dataLayer = null; }

    const rangeKey = _state.dataRange;
    const url = rangeKey === 'assembly'
      ? MapCore.GEOJSON_URLS.tn_assembly
      : (rangeKey === 'districts' ? MapCore.GEOJSON_URLS.tn_districts : MapCore.GEOJSON_URLS.india_states);

    const bins = _state.bins.length > 0 ? _state.bins
      : DataManager.autoGenerateBins(_state.importedData.rows, _state.primaryField);

    const lookup = DataManager.buildDataLookup(_state.importedData.rows, _state.importedData.headers[0]);
    const labelProp = rangeKey === 'assembly' ? 'ASSEMBLY_N'
      : (rangeKey === 'districts' ? 'DISTRICT' : 'NAME_1');

    const colorFn = DataManager.buildColorFn(lookup, labelProp, _state.primaryField, bins, false);

    MapCore.loadGeoJSON(url).then(gj => {
      if (!gj) return;
      _dataLayer = MapCore.addChoroplethLayer(_map, gj, {
        style: feat => ({
          fillColor: colorFn(feat),
          fillOpacity: 0.75,
          color: 'rgba(0,0,0,0.2)',
          weight: 0.8
        }),
        interactive: true,
        onEachFeature: (feat, layer) => {
          const geoName = feat.properties?.[labelProp] || '';
          const rowData = lookup[geoName.toLowerCase()] || {};
          const popupHtml = _buildDataPopup(geoName, rowData);
          layer.bindPopup(popupHtml, { maxWidth: 280 });
          layer.on('mouseover', function() { this.openPopup(); });
        }
      });
    }).catch(() => {});
  }

  function _buildDataPopup(name, rowData) {
    const rows = _state.headers.map(h => {
      const val = rowData[h.name] ?? rowData[h.name.toLowerCase()] ?? '—';
      return `<tr><td class="popup-key">${_escHtml(h.name)}</td><td class="popup-val">${_escHtml(String(val))} <span class="popup-unit">${h.unit !== 'text' ? h.unit : ''}</span></td></tr>`;
    }).join('');
    return `<div class="map-popup"><strong>${_escHtml(name)}</strong><table class="popup-table">${rows}</table></div>`;
  }

  /* ── STEP 7: Legend & layout ─────────────────────────── */
  function _step7(body) {
    const numericHeaders = _state.headers.filter(h => h.unit === 'count' || h.unit === 'percentage');

    const renderBins = () => {
      const binsEl = body.querySelector('#binsContainer');
      if (!binsEl) return;
      if (_state.bins.length === 0) {
        binsEl.innerHTML = '<p class="muted-text">Auto bins will be generated from your data.</p>';
        return;
      }
      binsEl.innerHTML = _state.bins.map((bin, i) => `
        <div class="bin-row">
          <input type="color" class="bin-color" data-idx="${i}" value="${bin.color}"/>
          <span class="bin-range">${bin.min} – ${bin.max}</span>
          <input type="text" class="bin-label form-input-sm" data-idx="${i}" value="${_escHtml(bin.label || '')}" placeholder="Label…"/>
        </div>`).join('');

      binsEl.querySelectorAll('.bin-color').forEach(inp => {
        inp.addEventListener('input', () => {
          _state.bins[Number(inp.dataset.idx)].color = inp.value;
          _applyDataLayer();
        });
      });
      binsEl.querySelectorAll('.bin-label').forEach(inp => {
        inp.addEventListener('input', () => {
          _state.bins[Number(inp.dataset.idx)].label = inp.value;
        });
      });
    };

    body.innerHTML = `
      <div class="step-section">
        <h3 class="step-title">Legend &amp; Layout</h3>

        <div class="form-group">
          <label class="form-label">Map Title *</label>
          <input type="text" id="mapTitleInput" class="form-input" placeholder="Enter your map title…"
                 maxlength="80" value="${_escHtml(_state.mapTitle)}"/>
        </div>

        ${numericHeaders.length > 0 ? `
        <div class="form-group">
          <label class="form-label">Primary Field (for legend colours)</label>
          <select id="primaryFieldSelect" class="form-select">
            <option value="">— Select field —</option>
            ${numericHeaders.map(h => `<option value="${h.name}" ${_state.primaryField === h.name ? 'selected' : ''}>${_escHtml(h.name)} (${h.unit})</option>`).join('')}
          </select>
        </div>

        <div class="form-group">
          <label class="form-label">Colour Bins</label>
          <div class="bins-actions">
            <button class="btn-ghost btn-sm" id="autoGenBins">Auto-generate bins</button>
            <button class="btn-ghost btn-sm" id="clearBins">Clear bins</button>
          </div>
          <div id="binsContainer"></div>
        </div>` : ''}

        <div class="form-group">
          <label class="form-label">Layout Options</label>
          <div class="checkbox-group">
            <label class="checkbox-option">
              <input type="checkbox" id="inclTitleChk" ${_state.includeTitle ? 'checked' : ''}/>
              Include title in export
            </label>
            <label class="checkbox-option">
              <input type="checkbox" id="inclLegendChk" ${_state.includeLegend ? 'checked' : ''}/>
              Include legend in export
            </label>
          </div>
        </div>

        <div class="map-preview-label">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          Click <strong>Export</strong> to finalize and save your map.
        </div>
      </div>`;

    // Title
    const titleInp = body.querySelector('#mapTitleInput');
    titleInp.addEventListener('input', () => { _state.mapTitle = titleInp.value; });

    // Primary field
    const pfSel = body.querySelector('#primaryFieldSelect');
    if (pfSel) {
      pfSel.addEventListener('change', () => {
        _state.primaryField = pfSel.value;
        _state.bins = [];
        _applyDataLayer();
        renderBins();
      });
    }

    // Auto bins
    body.querySelector('#autoGenBins')?.addEventListener('click', () => {
      if (!_state.primaryField || !_state.importedData) {
        App.showToast('Select a primary field and import data first.', 'warn');
        return;
      }
      _state.bins = DataManager.autoGenerateBins(_state.importedData.rows, _state.primaryField);
      _applyDataLayer();
      renderBins();
    });

    body.querySelector('#clearBins')?.addEventListener('click', () => {
      _state.bins = [];
      _applyDataLayer();
      renderBins();
    });

    body.querySelector('#inclTitleChk')?.addEventListener('change', e => {
      _state.includeTitle = e.target.checked;
    });
    body.querySelector('#inclLegendChk')?.addEventListener('change', e => {
      _state.includeLegend = e.target.checked;
    });

    renderBins();
  }

  /* ── Export ───────────────────────────────────────────── */
  function _openExportModal() {
    const overlay = document.getElementById('exportOverlay');
    const titleInput = document.getElementById('exportTitle');
    if (overlay && titleInput) {
      titleInput.value = _state.mapTitle;
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
      window._pendingExportConfig = { ..._state, isBuilt: true };
    }
  }

  /* ── Map controls ─────────────────────────────────────── */
  function _resetView() {
    MapCore.setExtent(_map, _state.extent);
  }

  function _toggleFullscreen() {
    const panel = document.getElementById('byomMapPanel');
    if (!panel) return;
    panel.classList.toggle('map-fullscreen');
    if (_map) setTimeout(() => _map.invalidateSize(), 300);
  }

  /* ── Util ─────────────────────────────────────────────── */
  function _escHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function getMap() { return _map; }
  function getState() { return _state; }

  return { init, getMap, getState };
})();
