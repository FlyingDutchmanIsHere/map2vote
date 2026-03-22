/* ═══════════════════════════════════════════════════
   map-core.js — Leaflet Map Initialization & Utilities
   ═══════════════════════════════════════════════════ */

const MapCore = (() => {
  // ── TILE LAYERS ──
  const TILES = {
    light: {
      url: 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
      attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors © <a href="https://carto.com/attributions">CARTO</a>',
      maxZoom: 19,
      label: 'Light'
    },
    dark: {
      url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
      attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors © <a href="https://carto.com/attributions">CARTO</a>',
      maxZoom: 19,
      label: 'Dark'
    },
    osm: {
      url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
      label: 'OpenStreetMap'
    },
    satellite: {
      url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      attribution: 'Tiles © Esri — Source: Esri, DigitalGlobe',
      maxZoom: 18,
      label: 'Satellite (ESRI)'
    },
    topo: {
      url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
      attribution: '© <a href="https://opentopomap.org">OpenTopoMap</a>',
      maxZoom: 17,
      label: 'Topo'
    }
  };

  // ── DEFAULT EXTENTS ──
  const EXTENTS = {
    india:     { center: [20.5937, 78.9629], zoom: 5 },
    tamilnadu: { center: [11.1271, 78.6569], zoom: 7 },
    chennai:   { center: [13.0827, 80.2707], zoom: 10 }
  };

  // ── GEOJSON SOURCES ──
  // Using public GitHub-hosted GeoJSON datasets
  const GEOJSON_URLS = {
    india_states:          'https://raw.githubusercontent.com/datameet/maps/master/Country/india-states.geojson',
    tn_districts:          'https://raw.githubusercontent.com/datameet/maps/master/Districts/tamilnadu.geojson',
    tn_assembly_fallback:  null  // Loaded locally or via user upload
  };

  // Cache for loaded GeoJSON
  const _geoCache = {};

  /**
   * Initialize a Leaflet map in a container
   * @param {string} containerId - DOM element id
   * @param {Object} opts - options: tileKey, extent, zoomControl
   * @returns {L.Map}
   */
  function initMap(containerId, opts = {}) {
    const {
      tileKey = 'light',
      extent  = 'tamilnadu',
      zoomControl = true,
      scrollWheelZoom = true
    } = opts;

    const ext = EXTENTS[extent] || EXTENTS.tamilnadu;

    const map = L.map(containerId, {
      center:          ext.center,
      zoom:            ext.zoom,
      zoomControl,
      scrollWheelZoom,
      attributionControl: true,
      preferCanvas:    true
    });

    const tileConf = TILES[tileKey] || TILES.light;
    L.tileLayer(tileConf.url, {
      attribution: tileConf.attribution,
      maxZoom:     tileConf.maxZoom,
      subdomains:  'abcd'
    }).addTo(map);

    return map;
  }

  /**
   * Switch tile layer on existing map
   */
  function switchTile(map, tileKey) {
    map.eachLayer(layer => {
      if (layer instanceof L.TileLayer) map.removeLayer(layer);
    });
    const tileConf = TILES[tileKey] || TILES.light;
    L.tileLayer(tileConf.url, {
      attribution: tileConf.attribution,
      maxZoom:     tileConf.maxZoom,
      subdomains:  'abcd'
    }).addTo(map);
  }

  /**
   * Set map extent
   */
  function setExtent(map, extentKey) {
    const ext = EXTENTS[extentKey] || EXTENTS.tamilnadu;
    map.setView(ext.center, ext.zoom, { animate: true });
  }

  /**
   * Fetch and cache GeoJSON
   * @param {string} key - one of keys in GEOJSON_URLS
   * @returns {Promise<Object>} GeoJSON FeatureCollection
   */
  async function loadGeoJSON(key) {
    if (_geoCache[key]) return _geoCache[key];

    const url = GEOJSON_URLS[key];
    if (!url) return null;

    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      _geoCache[key] = data;
      return data;
    } catch (err) {
      console.warn(`GeoJSON load failed [${key}]:`, err.message);
      return null;
    }
  }

  /**
   * Add GeoJSON layer with style and popups
   * @returns {L.GeoJSON|null}
   */
  function addGeoLayer(map, geojson, opts = {}) {
    if (!geojson) return null;

    const {
      style       = _defaultStyle,
      hoverStyle  = _hoverStyle,
      onEachFeature,
      popupFn,
      pane
    } = opts;

    const layer = L.geoJSON(geojson, {
      style,
      pane,
      onEachFeature: (feature, lyr) => {
        // Hover
        lyr.on({
          mouseover(e) {
            e.target.setStyle(hoverStyle(feature));
            e.target.bringToFront();
          },
          mouseout(e) {
            layer.resetStyle(e.target);
          },
          click(e) {
            if (popupFn) {
              const html = popupFn(feature, e);
              if (html) {
                L.popup({ maxWidth: 260, className: 'map2vote-popup' })
                  .setLatLng(e.latlng)
                  .setContent(html)
                  .openOn(map);
              }
            }
          }
        });
        if (onEachFeature) onEachFeature(feature, lyr);
      }
    }).addTo(map);

    return layer;
  }

  /**
   * Add choropleth layer — coloured by data lookup
   * @param {L.Map} map
   * @param {Object} geojson
   * @param {Function} colorFn - (feature) => cssColor
   * @param {Object} opts
   */
  function addChoroplethLayer(map, geojson, colorFn, opts = {}) {
    const { popupFn, labelField, showLabels = false } = opts;

    const layerGroup = L.layerGroup().addTo(map);

    const geoLayer = L.geoJSON(geojson, {
      style(feature) {
        return {
          fillColor:   colorFn(feature) || '#cccccc',
          fillOpacity: 0.75,
          color:       '#ffffff',
          weight:      1,
          opacity:     1
        };
      },
      onEachFeature(feature, lyr) {
        lyr.on({
          mouseover(e) {
            e.target.setStyle({ fillOpacity: 0.95, weight: 2, color: '#ffffff' });
            e.target.bringToFront();
          },
          mouseout(e) {
            geoLayer.resetStyle(e.target);
          },
          click(e) {
            if (popupFn) {
              const html = popupFn(feature, e);
              if (html) {
                L.popup({ maxWidth: 280, className: 'map2vote-popup' })
                  .setLatLng(e.latlng)
                  .setContent(html)
                  .openOn(map);
              }
            }
          }
        });
      }
    });

    layerGroup.addLayer(geoLayer);

    // Optional labels
    if (showLabels && labelField) {
      geojson.features.forEach(feature => {
        const name = feature.properties[labelField];
        if (!name) return;
        try {
          const center = L.geoJSON(feature).getBounds().getCenter();
          const icon = L.divIcon({
            className: '',
            html: `<div class="geo-label">${name}</div>`,
            iconAnchor: [0, 0]
          });
          layerGroup.addLayer(L.marker(center, { icon, interactive: false }));
        } catch (e) { /* skip */ }
      });
    }

    return layerGroup;
  }

  /**
   * Fit map to GeoJSON bounds
   */
  function fitToGeoJSON(map, geojson, padding = [20, 20]) {
    try {
      const bounds = L.geoJSON(geojson).getBounds();
      if (bounds.isValid()) {
        map.fitBounds(bounds, { padding, animate: true });
      }
    } catch (e) { /* ignore */ }
  }

  /**
   * Remove all GeoJSON / data layers (keep tile layers)
   */
  function clearDataLayers(map) {
    map.eachLayer(layer => {
      if (!(layer instanceof L.TileLayer)) {
        map.removeLayer(layer);
      }
    });
  }

  /**
   * Build TN district popup HTML
   */
  function buildDistrictPopup(feature) {
    const p = feature.properties;
    const name = p.NAME_2 || p.DISTRICT || p.dtname || p.name || 'Unknown';
    return `<div class="popup-header">${name}</div>
            <div class="popup-district">Tamil Nadu District</div>`;
  }

  /**
   * Build constituency popup with election data
   */
  function buildConstituencyPopup(feature, electionData) {
    const p = feature.properties;
    const constName = p.AC_NAME || p.CONST_NAME || p.name || 'Unknown';

    // Find matching election record
    const record = electionData.find(r =>
      r.name.toLowerCase() === constName.toLowerCase() ||
      (p.AC_NO && parseInt(p.AC_NO) === r.id)
    );

    if (!record) {
      return `<div class="popup-header">${constName}</div>
              <div class="popup-district">Assembly Constituency</div>
              <div class="popup-district" style="color:var(--text-faint)">No data loaded</div>`;
    }

    const partyColor = PARTY_COLORS[record.party] || '#607D8B';

    return `
      <div class="popup-header">${record.name}</div>
      <div class="popup-district">${record.district} District</div>
      <div class="popup-party-badge" style="background:${partyColor}">${record.party}</div>
      <div class="popup-rows">
        <div class="popup-row">
          <span class="popup-row-label">Winner</span>
          <span class="popup-row-value">${record.winner}</span>
        </div>
        <div class="popup-row">
          <span class="popup-row-label">Votes</span>
          <span class="popup-row-value">${(record.votes || 0).toLocaleString('en-IN')}</span>
        </div>
        <div class="popup-row">
          <span class="popup-row-label">Runner-up</span>
          <span class="popup-row-value">${record.runner_party || '—'}</span>
        </div>
      </div>`;
  }

  // ── PRIVATE HELPERS ──
  function _defaultStyle() {
    return {
      fillColor:   '#64748b',
      fillOpacity: 0.3,
      color:       '#ffffff',
      weight:      1,
      opacity:     0.8
    };
  }

  function _hoverStyle() {
    return {
      fillColor:   '#d4380d',
      fillOpacity: 0.5,
      color:       '#ffffff',
      weight:      2,
      opacity:     1
    };
  }

  /**
   * Generate a color scale between two colors for a numeric range
   */
  function numericColorScale(value, min, max, colorLow = '#fffde7', colorHigh = '#e65100') {
    if (max === min) return colorLow;
    const t = Math.max(0, Math.min(1, (value - min) / (max - min)));

    // Parse hex colors
    const parseHex = h => {
      const n = parseInt(h.slice(1), 16);
      return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    };

    const [r1, g1, b1] = parseHex(colorLow);
    const [r2, g2, b2] = parseHex(colorHigh);

    const r = Math.round(r1 + (r2 - r1) * t);
    const g = Math.round(g1 + (g2 - g1) * t);
    const b = Math.round(b1 + (b2 - b1) * t);

    return `rgb(${r},${g},${b})`;
  }

  /**
   * Get party color
   */
  function getPartyColor(partyName) {
    return PARTY_COLORS[partyName] || '#9E9E9E';
  }

  /**
   * Create a small thumbnail map (non-interactive)
   */
  function initThumbnailMap(containerId, tileKey = 'light') {
    const map = L.map(containerId, {
      center:             EXTENTS.tamilnadu.center,
      zoom:               EXTENTS.tamilnadu.zoom - 1,
      zoomControl:        false,
      scrollWheelZoom:    false,
      dragging:           false,
      touchZoom:          false,
      doubleClickZoom:    false,
      boxZoom:            false,
      keyboard:           false,
      attributionControl: false,
      preferCanvas:       true
    });

    const tileConf = TILES[tileKey] || TILES.light;
    L.tileLayer(tileConf.url, { subdomains: 'abcd', maxZoom: 10 }).addTo(map);

    return map;
  }

  // ── PUBLIC API ──
  return {
    TILES,
    EXTENTS,
    GEOJSON_URLS,
    initMap,
    switchTile,
    setExtent,
    loadGeoJSON,
    addGeoLayer,
    addChoroplethLayer,
    fitToGeoJSON,
    clearDataLayers,
    buildDistrictPopup,
    buildConstituencyPopup,
    numericColorScale,
    getPartyColor,
    initThumbnailMap
  };
})();
