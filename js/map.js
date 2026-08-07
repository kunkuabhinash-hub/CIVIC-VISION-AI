/* ==========================================================================
   CiviVision AI - Leaflet Interactive Map Module
   ========================================================================== */

const CivicMap = {
  liveMap: null,
  miniMap: null,
  markersGroup: null,

  initLiveMap(containerId = 'live-leaflet-map') {
    const el = document.getElementById(containerId);
    if (!el) return;

    if (this.liveMap) {
      this.liveMap.remove();
    }

    // Centered around metropolitan region (New Delhi 28.6139, 77.2090)
    this.liveMap = L.map(containerId, {
      zoomControl: true,
      scrollWheelZoom: true
    }).setView([28.6180, 77.2100], 13);

    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://carto.com/">CARTO</a> &copy; OpenStreetMap',
      subdomains: 'abcd',
      maxZoom: 19
    }).addTo(this.liveMap);

    this.markersGroup = L.layerGroup().addTo(this.liveMap);
    this.renderMarkers(MockData.complaints);
  },

  initMiniMap(containerId = 'mini-dashboard-map') {
    const el = document.getElementById(containerId);
    if (!el) return;

    if (this.miniMap) {
      this.miniMap.remove();
    }

    this.miniMap = L.map(containerId, {
      zoomControl: false,
      scrollWheelZoom: false,
      dragging: false
    }).setView([28.6180, 77.2100], 12);

    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      maxZoom: 19
    }).addTo(this.miniMap);

    // Add mini markers
    MockData.complaints.slice(0, 4).forEach(item => {
      const color = this.getCategoryColor(item.category);
      const icon = L.divIcon({
        className: 'mini-marker',
        html: `<div style="background:${color}; width:12px; height:12px; border-radius:50%; border:2px solid #fff; box-shadow:0 0 6px ${color};"></div>`,
        iconSize: [12, 12]
      });
      L.marker([item.lat, item.lng], { icon }).addTo(this.miniMap);
    });
  },

  renderMarkers(complaintsList) {
    if (!this.markersGroup) return;
    this.markersGroup.clearLayers();

    complaintsList.forEach(item => {
      const color = this.getCategoryColor(item.category);
      const iconSvg = `
        <div style="background:${color}; width:36px; height:36px; border-radius:50%; border:3px solid #ffffff; box-shadow:0 4px 12px rgba(0,0,0,0.3); display:flex; align-items:center; justify-content:center; color:#fff;">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="9"/>
            <line x1="12" y1="8" x2="12" y2="12"/>
            <line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
        </div>
      `;

      const customIcon = L.divIcon({
        className: 'custom-map-pin',
        html: iconSvg,
        iconSize: [36, 36],
        iconAnchor: [18, 36],
        popupAnchor: [0, -36]
      });

      const statusBadgeClass = item.status === 'Completed' ? 'badge-completed' : (item.status === 'In Progress' ? 'badge-in-progress' : 'badge-pending');

      const popupHtml = `
        <div class="custom-map-popup" style="width: 220px;">
          <img src="${item.imageUrl}" class="popup-card-img" alt="${item.category}">
          <div class="popup-card-body">
            <span class="badge-civic ${statusBadgeClass}" style="margin-bottom:6px;">${item.status}</span>
            <h6 style="margin:0 0 4px 0; font-size:0.9rem; font-weight:700;">${item.title}</h6>
            <p style="font-size:0.75rem; color:#64748b; margin:0 0 8px 0;"><i data-lucide="map-pin"></i> ${item.location}</p>
            <button onclick="App.viewComplaintDetail('${item.id}')" class="btn-civic-primary" style="width:100%; padding:6px 12px; font-size:0.78rem; justify-content:center;">
              Track Issue &rarr;
            </button>
          </div>
        </div>
      `;

      const marker = L.marker([item.lat, item.lng], { icon: customIcon });
      marker.bindPopup(popupHtml, { className: 'custom-leaflet-popup' });
      this.markersGroup.addLayer(marker);
    });
  },

  filterMarkers(category) {
    if (!category || category === 'all') {
      this.renderMarkers(MockData.complaints);
    } else {
      const filtered = MockData.complaints.filter(c => c.categoryId === category || c.category.toLowerCase().includes(category.toLowerCase()));
      this.renderMarkers(filtered);
    }
  },

  getCategoryColor(categoryName) {
    const cat = MockData.categories.find(c => c.name.toLowerCase() === categoryName.toLowerCase() || c.id === categoryName);
    return cat ? cat.color : '#14B8A6';
  }
};
