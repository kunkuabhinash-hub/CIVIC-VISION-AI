/* ==========================================================================
   CiviVision AI - Portal-First Auth & Role-Based Layout Controller
   Independent App Shells: Citizen Public Portal vs Municipal Control Center
   ========================================================================== */

const App = {
  currentUser: null, // { role: 'citizen'|'admin', name: string, phone: string }
  activeOtpRole: null, // 'citizen' | 'admin'
  otpTimer: null,
  activeComplaintId: null,

  init() {
    this.setupEventListeners();
    this.initOtpInputs();
    
    // Hash based navigation support
    window.addEventListener('hashchange', () => this.handleHashChange());
    
    // On load, default to portal selection if not authenticated
    if (!this.currentUser) {
      this.navigateTo('portal-select', true);
    } else {
      this.handleHashChange();
    }

    // Init Theme
    const savedTheme = localStorage.getItem('civivision_theme') || 'light';
    this.setTheme(savedTheme);
  },

  handleHashChange() {
    const hash = window.location.hash.replace('#', '') || 'portal-select';
    
    // Guard: If not logged in, enforce portal-select
    if (!this.currentUser && hash !== 'portal-select') {
      this.navigateTo('portal-select', true);
      return;
    }
    
    // Role-based route guard
    if (this.currentUser) {
      const citizenAllowed = ['dashboard-citizen', 'report-issue', 'my-reports', 'tracking', 'live-map', 'settings-citizen'];
      const adminAllowed = ['dashboard-admin', 'complaint-mgmt', 'assign-officers', 'live-map-admin', 'analytics-admin', 'users-admin', 'settings-admin'];

      if (this.currentUser.role === 'citizen' && !citizenAllowed.includes(hash)) {
        this.navigateTo('dashboard-citizen', true);
        return;
      }
      if (this.currentUser.role === 'admin' && !adminAllowed.includes(hash)) {
        this.navigateTo('dashboard-admin', true);
        return;
      }
    }

    this.navigateTo(hash, false);
  },

  navigateTo(pageId, updateHash = true) {
    const loader = document.getElementById('page-transition-loader');
    if (loader) loader.classList.add('show');

    setTimeout(() => {
      const portalView = document.getElementById('page-portal-select');
      const citizenShell = document.getElementById('citizen-app-shell');
      const adminShell = document.getElementById('admin-app-shell');

      if (!this.currentUser || pageId === 'portal-select') {
        if (portalView) portalView.classList.add('active');
        if (citizenShell) citizenShell.style.display = 'none';
        if (adminShell) adminShell.style.display = 'none';
      } else if (this.currentUser.role === 'citizen') {
        if (portalView) portalView.classList.remove('active');
        if (citizenShell) citizenShell.style.display = 'block';
        if (adminShell) adminShell.style.display = 'none';
      } else if (this.currentUser.role === 'admin') {
        if (portalView) portalView.classList.remove('active');
        if (citizenShell) citizenShell.style.display = 'none';
        if (adminShell) adminShell.style.display = 'block';
      }

      // Hide all sub pages inside active shell
      document.querySelectorAll('.page-view').forEach(el => {
        if (el.id !== 'page-portal-select') el.classList.remove('active');
      });

      const targetPage = document.getElementById(`page-${pageId}`);
      if (targetPage) {
        targetPage.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });

        if (updateHash) {
          history.pushState(null, null, `#${pageId}`);
        }

        // Page-specific initializations
        this.onPageEntered(pageId);
      }

      if (loader) loader.classList.remove('show');
    }, 350);
  },

  onPageEntered(pageId) {
    if (pageId === 'portal-select') {
      this.resetPortalSelection();
    } else if (pageId === 'dashboard-citizen') {
      this.renderCitizenDashboard();
      setTimeout(() => CivicMap.initMiniMap('mini-dashboard-map'), 200);
    } else if (pageId === 'my-reports') {
      this.renderMyReports();
    } else if (pageId === 'live-map') {
      setTimeout(() => CivicMap.initLiveMap('live-leaflet-map'), 200);
    } else if (pageId === 'live-map-admin') {
      setTimeout(() => CivicMap.initLiveMap('admin-leaflet-map'), 200);
    } else if (pageId === 'analytics-admin') {
      setTimeout(() => CivicCharts.initAnalytics(), 200);
    } else if (pageId === 'dashboard-admin' || pageId === 'complaint-mgmt') {
      this.renderAdminDashboard();
    } else if (pageId === 'assign-officers' || pageId === 'users-admin') {
      this.renderOfficersTable();
    }

    if (window.lucide) {
      lucide.createIcons();
    }
  },

  // Portal Selector Screen Reset
  resetPortalSelection() {
    const selectorSection = document.getElementById('portal-cards-selector');
    const formSection = document.getElementById('portal-auth-form-card');
    
    if (selectorSection) {
      selectorSection.style.display = 'flex';
      selectorSection.style.opacity = '1';
      selectorSection.style.transform = 'scale(1)';
    }

    if (formSection) {
      formSection.style.display = 'none';
      formSection.classList.remove('show');
    }

    const citizenCard = document.getElementById('portal-card-citizen');
    const adminCard = document.getElementById('portal-card-admin');

    if (citizenCard) {
      citizenCard.classList.remove('card-expanding', 'card-fading');
      citizenCard.style.opacity = '1';
    }
    if (adminCard) {
      adminCard.classList.remove('card-expanding', 'card-fading');
      adminCard.style.opacity = '1';
    }
  },

  selectPortal(role) {
    this.activeOtpRole = role;
    const citizenCard = document.getElementById('portal-card-citizen');
    const adminCard = document.getElementById('portal-card-admin');
    const selectorSection = document.getElementById('portal-cards-selector');
    const formSection = document.getElementById('portal-auth-form-card');

    if (role === 'citizen') {
      if (citizenCard) citizenCard.classList.add('card-expanding');
      if (adminCard) adminCard.classList.add('card-fading');
    } else {
      if (adminCard) adminCard.classList.add('card-expanding');
      if (citizenCard) citizenCard.classList.add('card-fading');
    }

    setTimeout(() => {
      if (selectorSection) selectorSection.style.display = 'none';
      if (formSection) {
        formSection.style.display = 'block';
        setTimeout(() => formSection.classList.add('show'), 50);
      }

      this.setupPortalFormUI(role);
    }, 400);
  },

  setupPortalFormUI(role) {
    const titleEl = document.getElementById('portal-form-title');
    const subtitleEl = document.getElementById('portal-form-subtitle');
    const phoneStep = document.getElementById('portal-phone-step');
    const otpStep = document.getElementById('portal-otp-step');
    const demoFillBtn = document.getElementById('portal-demo-autofill-btn');

    if (phoneStep) phoneStep.style.display = 'block';
    if (otpStep) otpStep.style.display = 'none';

    if (role === 'citizen') {
      if (titleEl) titleEl.innerText = 'Citizen Portal Access';
      if (subtitleEl) subtitleEl.innerText = 'Enter mobile number to report & track civic issues';
      if (demoFillBtn) {
        demoFillBtn.innerHTML = '<i data-lucide="zap"></i> Auto-Fill Citizen Demo (9876543210)';
        demoFillBtn.onclick = () => this.autoFillDemo('citizen');
      }
    } else {
      if (titleEl) titleEl.innerText = 'Municipal Control Center';
      if (subtitleEl) subtitleEl.innerText = 'Administrator & Officer Dispatch Login';
      if (demoFillBtn) {
        demoFillBtn.innerHTML = '<i data-lucide="zap"></i> Auto-Fill Admin Demo (9999999999)';
        demoFillBtn.onclick = () => this.autoFillDemo('admin');
      }
    }

    if (window.lucide) lucide.createIcons();
  },

  autoFillDemo(role) {
    this.activeOtpRole = role;
    const phoneInput = document.getElementById('portal-mobile-input');

    if (role === 'citizen') {
      if (phoneInput) phoneInput.value = '9876543210';
      this.sendOtp();
      setTimeout(() => {
        const boxes = document.querySelectorAll('#portal-otp-step .otp-box');
        const demoOtp = '123456';
        boxes.forEach((box, i) => box.value = demoOtp[i]);
      }, 300);
    } else {
      if (phoneInput) phoneInput.value = '9999999999';
      this.sendOtp();
      setTimeout(() => {
        const boxes = document.querySelectorAll('#portal-otp-step .otp-box');
        const demoOtp = '654321';
        boxes.forEach((box, i) => box.value = demoOtp[i]);
      }, 300);
    }
  },

  sendOtp() {
    const phoneVal = document.getElementById('portal-mobile-input')?.value.trim() || '';

    if (phoneVal.length < 10) {
      Toast.show('Please enter a valid 10-digit mobile number.', 'warning', 'Invalid Mobile Number');
      return;
    }

    const phoneStep = document.getElementById('portal-phone-step');
    const otpStep = document.getElementById('portal-otp-step');
    const demoOtpDisplay = document.getElementById('portal-demo-otp-hint');

    if (phoneStep) phoneStep.style.display = 'none';
    if (otpStep) otpStep.style.display = 'block';

    if (demoOtpDisplay) {
      demoOtpDisplay.innerText = this.activeOtpRole === 'citizen' ? '123456' : '654321';
    }

    Toast.show(`6-digit OTP sent to +91 ${phoneVal}`, 'success', 'OTP Sent');
    this.startOtpTimer();
  },

  startOtpTimer() {
    let seconds = 30;
    const timerEl = document.getElementById('portal-timer-count');
    const resendBtn = document.getElementById('portal-resend-btn');
    if (resendBtn) resendBtn.style.pointerEvents = 'none';

    if (this.otpTimer) clearInterval(this.otpTimer);

    this.otpTimer = setInterval(() => {
      seconds--;
      if (timerEl) timerEl.innerText = `${seconds}s`;
      if (seconds <= 0) {
        clearInterval(this.otpTimer);
        if (timerEl) timerEl.innerText = 'Expired';
        if (resendBtn) {
          resendBtn.style.pointerEvents = 'auto';
          resendBtn.style.opacity = '1';
        }
      }
    }, 1000);
  },

  verifyOtp() {
    const boxes = document.querySelectorAll('#portal-otp-step .otp-box');
    let otpVal = '';
    boxes.forEach(box => otpVal += box.value.trim());

    if (otpVal.length < 6) {
      Toast.show('Please enter all 6 digits of the OTP.', 'warning');
      return;
    }

    if (this.activeOtpRole === 'citizen') {
      if (otpVal === '123456') {
        this.currentUser = { role: 'citizen', name: 'Karan Malhotra', phone: '+91 98765 43210' };
        Toast.show('Welcome back, Karan!', 'success', 'Citizen Portal Access Granted');
        this.updateUserDisplays();
        this.navigateTo('dashboard-citizen');
      } else {
        Toast.show('Incorrect OTP. Use 123456 for Citizen Demo.', 'danger', 'Invalid OTP');
      }
    } else {
      if (otpVal === '654321') {
        this.currentUser = { role: 'admin', name: 'Municipal Comm. Sharma', phone: '+91 99999 99999' };
        Toast.show('Welcome Administrator!', 'success', 'Control Center Access Granted');
        this.updateUserDisplays();
        this.navigateTo('dashboard-admin');
      } else {
        Toast.show('Incorrect OTP. Use 654321 for Admin Demo.', 'danger', 'Invalid OTP');
      }
    }
  },

  logout() {
    this.currentUser = null;
    Toast.show('Logged out session. Returning to Portal Selector.', 'info');
    this.navigateTo('portal-select');
  },

  updateUserDisplays() {
    if (this.currentUser) {
      const citizenName = document.getElementById('citizen-user-name');
      const adminName = document.getElementById('admin-user-name');
      if (citizenName) citizenName.innerText = this.currentUser.name;
      if (adminName) adminName.innerText = this.currentUser.name;
    }
  },

  initOtpInputs() {
    document.querySelectorAll('.otp-container').forEach(container => {
      const inputs = container.querySelectorAll('.otp-box');
      inputs.forEach((input, index) => {
        input.addEventListener('keyup', (e) => {
          if (e.key >= '0' && e.key <= '9') {
            if (index < inputs.length - 1) inputs[index + 1].focus();
          } else if (e.key === 'Backspace') {
            if (index > 0) inputs[index - 1].focus();
          }
        });
      });
    });
  },

  // Citizen Dashboard Rendering
  renderCitizenDashboard() {
    const listContainer = document.getElementById('dashboard-recent-reports-list');
    if (!listContainer) return;

    listContainer.innerHTML = '';
    const citizenComplaints = MockData.complaints.slice(0, 3);

    citizenComplaints.forEach((item, idx) => {
      const statusBadge = item.status === 'Completed' ? 'badge-completed' : (item.status === 'In Progress' ? 'badge-in-progress' : 'badge-pending');
      const card = document.createElement('div');
      card.className = 'glass-card glass-card-interactive p-3 mb-3';
      card.style.opacity = '0';
      card.style.transform = 'translateY(12px)';
      card.style.transition = `all 0.4s cubic-bezier(0.16, 1, 0.3, 1) ${idx * 0.1}s`;
      card.onclick = () => this.viewComplaintDetail(item.id);

      card.innerHTML = `
        <div class="d-flex align-items-center gap-3">
          <img src="${item.imageUrl}" style="width:68px; height:68px; object-fit:cover; border-radius:14px;" alt="${item.category}">
          <div style="flex:1;">
            <div class="d-flex align-items-center justify-content-between mb-1">
              <span class="badge-civic ${statusBadge}">${item.status}</span>
              <small class="text-muted" style="font-size:0.75rem;">${item.dateReported}</small>
            </div>
            <h6 style="margin:0 0 4px 0; font-weight:700;">${item.title}</h6>
            <p class="text-secondary small mb-0"><i data-lucide="map-pin" style="width:14px;"></i> ${item.location}</p>
          </div>
        </div>
      `;
      listContainer.appendChild(card);

      setTimeout(() => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, 50);
    });
  },

  // My Reports Listing
  renderMyReports(categoryFilter = 'all', searchKeyword = '') {
    const container = document.getElementById('my-reports-grid');
    if (!container) return;

    container.innerHTML = '';
    let items = MockData.complaints;

    if (categoryFilter !== 'all') {
      items = items.filter(c => c.categoryId === categoryFilter || c.category.toLowerCase().includes(categoryFilter));
    }

    if (searchKeyword) {
      items = items.filter(c => c.title.toLowerCase().includes(searchKeyword.toLowerCase()) || c.location.toLowerCase().includes(searchKeyword.toLowerCase()));
    }

    if (items.length === 0) {
      container.innerHTML = `
        <div class="text-center py-5 w-100">
          <i data-lucide="inbox" style="font-size:3rem; color:var(--text-muted); margin-bottom:12px;"></i>
          <h5>No Complaints Found</h5>
          <p class="text-secondary">Try adjusting your category filter or search query.</p>
        </div>
      `;
      if (window.lucide) lucide.createIcons();
      return;
    }

    items.forEach((item) => {
      const statusBadge = item.status === 'Completed' ? 'badge-completed' : (item.status === 'In Progress' ? 'badge-in-progress' : 'badge-pending');
      const col = document.createElement('div');
      col.className = 'col-md-6 col-lg-4 mb-4';

      col.innerHTML = `
        <div class="glass-card glass-card-interactive h-100 p-0 overflow-hidden d-flex flex-column" onclick="App.viewComplaintDetail('${item.id}')">
          <div style="position:relative;">
            <img src="${item.imageUrl}" style="width:100%; height:180px; object-fit:cover;" alt="${item.category}">
            <span class="badge-civic ${statusBadge}" style="position:absolute; top:14px; right:14px;">${item.status}</span>
            <span class="badge-civic badge-critical" style="position:absolute; top:14px; left:14px;">AI Verified: ${item.confidence}</span>
          </div>
          <div class="p-4 d-flex flex-column justify-content-between flex-grow-1">
            <div>
              <div class="d-flex align-items-center gap-2 mb-2">
                <span style="font-size:0.75rem; font-weight:700; color:var(--primary-accent); text-transform:uppercase;">#${item.id}</span>
                <span style="font-size:0.75rem; color:var(--text-muted);">&bull; ${item.category}</span>
              </div>
              <h5 style="font-size:1.05rem; font-weight:700; margin-bottom:8px;">${item.title}</h5>
              <p class="text-secondary small mb-3"><i data-lucide="map-pin" style="width:14px;"></i> ${item.location}</p>
            </div>
            <div class="pt-3 border-top d-flex align-items-center justify-content-between" style="border-color:var(--card-border) !important;">
              <small class="text-muted" style="font-size:0.78rem;"><i data-lucide="clock" style="width:12px;"></i> ${item.dateReported}</small>
              <span class="text-primary font-weight-bold" style="font-size:0.85rem;">View Timeline &rarr;</span>
            </div>
          </div>
        </div>
      `;
      container.appendChild(col);
    });

    if (window.lucide) lucide.createIcons();
  },

  // Complaint Tracking View
  viewComplaintDetail(complaintId) {
    const complaint = MockData.complaints.find(c => c.id === complaintId) || MockData.complaints[0];
    this.activeComplaintId = complaint.id;

    this.navigateTo('tracking');

    document.getElementById('track-id-display').innerText = complaint.id;
    document.getElementById('track-title-display').innerText = complaint.title;
    document.getElementById('track-location-display').innerText = complaint.location;
    document.getElementById('track-dept-display').innerText = complaint.department;
    document.getElementById('track-officer-display').innerText = complaint.assignedOfficer;
    document.getElementById('track-img-display').src = complaint.imageUrl;
    document.getElementById('track-priority-display').innerText = complaint.priority;

    // Render step-by-step tracking timeline
    const timelineContainer = document.getElementById('track-steps-timeline');
    if (timelineContainer) {
      timelineContainer.innerHTML = '';
      const allSteps = ['Submitted', 'AI Verified', 'Department Assigned', 'Repair Started', 'Completed'];

      allSteps.forEach((stepName) => {
        const found = complaint.timeline.find(t => t.title === stepName);
        const isCompleted = Boolean(found);
        const isActive = stepName === complaint.status || (stepName === 'Submitted' && complaint.status === 'Pending');

        const stepDiv = document.createElement('div');
        stepDiv.className = `tracking-step ${isCompleted ? 'step-completed' : ''} ${isActive ? 'step-active' : ''}`;

        let icon = isCompleted ? 'check' : 'clock';
        if (stepName === 'AI Verified') icon = 'cpu';
        if (stepName === 'Department Assigned') icon = 'user-check';
        if (stepName === 'Repair Started') icon = 'wrench';

        stepDiv.innerHTML = `
          <div class="step-icon-wrapper">
            <i data-lucide="${icon}"></i>
          </div>
          <div class="step-content">
            <h6 class="step-title">${stepName}</h6>
            <div class="step-time">${found ? found.time : 'Pending Action'}</div>
            <p style="font-size:0.85rem; color:var(--text-secondary); margin-top:4px;">${found ? found.desc : 'Waiting for municipal crew stage progression.'}</p>
          </div>
        `;
        timelineContainer.appendChild(stepDiv);
      });
    }

    if (window.lucide) lucide.createIcons();
  },

  // Admin Dashboard & Complaints Management
  renderAdminDashboard() {
    const tableBody = document.getElementById('admin-complaints-tbody');
    if (!tableBody) return;

    tableBody.innerHTML = '';

    MockData.complaints.forEach(item => {
      const statusBadge = item.status === 'Completed' ? 'badge-completed' : (item.status === 'In Progress' ? 'badge-in-progress' : 'badge-pending');
      const tr = document.createElement('tr');

      tr.innerHTML = `
        <td style="font-weight:700; color:var(--primary-accent);">#${item.id}</td>
        <td>
          <div class="d-flex align-items-center gap-3">
            <img src="${item.imageUrl}" style="width:40px; height:40px; border-radius:8px; object-fit:cover;" alt="thumb">
            <div>
              <div style="font-weight:600; font-size:0.9rem;">${item.title}</div>
              <small class="text-muted" style="font-size:0.75rem;">${item.location}</small>
            </div>
          </div>
        </td>
        <td><span class="badge-civic ${statusBadge}">${item.status}</span></td>
        <td><span class="badge-civic badge-critical">${item.priority}</span></td>
        <td style="font-size:0.85rem;">${item.department}</td>
        <td style="font-size:0.85rem; font-weight:600;">${item.assignedOfficer}</td>
        <td>
          <div class="dropdown">
            <button class="btn btn-sm btn-civic-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown" style="padding:4px 12px; font-size:0.8rem;">
              Actions
            </button>
            <ul class="dropdown-menu shadow-sm">
              <li><a class="dropdown-header">Update Status</a></li>
              <li><a class="dropdown-item" href="javascript:void(0)" onclick="App.updateAdminStatus('${item.id}', 'In Progress')">Mark Repair Started</a></li>
              <li><a class="dropdown-item" href="javascript:void(0)" onclick="App.updateAdminStatus('${item.id}', 'Completed')">Mark Resolved</a></li>
              <li><hr class="dropdown-divider"></li>
              <li><a class="dropdown-item" href="javascript:void(0)" onclick="App.openAssignModal('${item.id}')">Assign Officer</a></li>
            </ul>
          </div>
        </td>
      `;
      tableBody.appendChild(tr);
    });

    if (window.lucide) lucide.createIcons();
  },

  // Admin Field Engineers & Officers Management Table
  renderOfficersTable() {
    const tableBody = document.getElementById('admin-officers-tbody');
    if (!tableBody) return;

    tableBody.innerHTML = '';

    MockData.officers.forEach(off => {
      const statusBadge = off.status === 'Available' ? 'badge-completed' : (off.status === 'On Field' ? 'badge-in-progress' : 'badge-pending');
      const tr = document.createElement('tr');

      tr.innerHTML = `
        <td style="font-weight:700; color:var(--primary-accent);">${off.id}</td>
        <td style="font-weight:600;">${off.name}</td>
        <td style="font-size:0.85rem;">${off.dept}</td>
        <td style="font-size:0.85rem;">${off.zone}</td>
        <td style="font-size:0.85rem;">${off.phone}</td>
        <td><span class="badge-civic ${statusBadge}">${off.status}</span></td>
      `;
      tableBody.appendChild(tr);
    });

    if (window.lucide) lucide.createIcons();
  },

  updateAdminStatus(complaintId, newStatus) {
    const item = MockData.complaints.find(c => c.id === complaintId);
    if (item) {
      item.status = newStatus;
      item.timeline.push({
        title: newStatus,
        time: 'Just now',
        desc: `Status updated to ${newStatus} by Administrator.`
      });
      Toast.show(`Complaint #${item.id} status updated to '${newStatus}'`, 'success', 'Status Updated');
      this.renderAdminDashboard();
    }
  },

  openAssignModal(complaintId) {
    this.activeComplaintId = complaintId;
    const modal = new bootstrap.Modal(document.getElementById('assignOfficerModal'));
    modal.show();
  },

  confirmAssignOfficer() {
    const officerSelect = document.getElementById('modal-officer-select');
    const selectedName = officerSelect.value;

    const item = MockData.complaints.find(c => c.id === this.activeComplaintId);
    if (item) {
      item.assignedOfficer = selectedName;
      item.status = 'In Progress';
      item.timeline.push({
        title: 'Department Assigned',
        time: 'Just now',
        desc: `Assigned to Field Engineer ${selectedName}.`
      });
      Toast.show(`Assigned ${selectedName} to Complaint #${item.id}`, 'success', 'Officer Dispatched');
      this.renderAdminDashboard();

      const modalEl = document.getElementById('assignOfficerModal');
      const modal = bootstrap.Modal.getInstance(modalEl);
      if (modal) modal.hide();
    }
  },

  // Theme Toggler
  setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('civivision_theme', theme);
    const themeIcon = document.getElementById('theme-toggle-icon');
    if (themeIcon) {
      themeIcon.setAttribute('data-lucide', theme === 'dark' ? 'sun' : 'moon');
      if (window.lucide) lucide.createIcons();
    }
  },

  toggleTheme() {
    const current = localStorage.getItem('civivision_theme') || 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    this.setTheme(next);
  },

  setupEventListeners() {
    // Category click on My Reports
    document.querySelectorAll('.filter-cat-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        document.querySelectorAll('.filter-cat-btn').forEach(b => b.classList.remove('active', 'btn-civic-primary'));
        document.querySelectorAll('.filter-cat-btn').forEach(b => b.classList.add('btn-civic-secondary'));

        e.target.classList.remove('btn-civic-secondary');
        e.target.classList.add('btn-civic-primary', 'active');

        const cat = e.target.getAttribute('data-cat');
        this.renderMyReports(cat);
      });
    });

    // Search input on My Reports
    const searchInput = document.getElementById('reports-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.renderMyReports('all', e.target.value);
      });
    }
  }
};

// Initialize App on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
