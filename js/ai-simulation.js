/* ==========================================================================
   CiviVision AI - Computer Vision Detection Simulation Engine
   ========================================================================== */

const AISimulation = {
  currentFileImage: null,
  detectedData: null,

  handleFileUpload(file) {
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      this.currentFileImage = e.target.result;
      this.startAIScan(this.currentFileImage);
    };
    reader.readAsDataURL(file);
  },

  handleSampleImage(url, categoryKey = 'pothole') {
    this.currentFileImage = url;
    this.startAIScan(url, categoryKey);
  },

  startAIScan(imgUrl, categoryKey = 'pothole') {
    // Show AI Detection view with loading state
    App.navigateTo('ai-detection');

    const previewImg = document.getElementById('ai-preview-image');
    if (previewImg) previewImg.src = imgUrl;

    const scanOverlay = document.getElementById('ai-scan-animation-overlay');
    if (scanOverlay) scanOverlay.style.display = 'block';

    const resultDetails = document.getElementById('ai-results-details');
    if (resultDetails) resultDetails.style.opacity = '0.3';

    // Reset confidence progress fill bar
    const confFill = document.getElementById('ai-confidence-bar-fill');
    if (confFill) confFill.style.width = '0%';

    // Simulated 2.2 second AI analysis progress
    Toast.show('AI Computer Vision model scanning image for infrastructure defects...', 'info', 'Analyzing Image');

    setTimeout(() => {
      if (scanOverlay) scanOverlay.style.display = 'none';
      if (resultDetails) resultDetails.style.opacity = '1';

      // Pick appropriate template dataset
      const template = MockData.aiDetectionTemplates[categoryKey] || MockData.aiDetectionTemplates.default;
      this.detectedData = {
        ...template,
        imageUrl: imgUrl
      };

      // Populate AI Analysis screen elements
      document.getElementById('ai-detected-issue').innerText = template.issue;
      document.getElementById('ai-confidence-score').innerText = template.confidence;
      document.getElementById('ai-severity-badge').innerText = template.severity;
      document.getElementById('ai-priority-badge').innerText = template.priority;
      document.getElementById('ai-est-time').innerText = template.estTime;
      document.getElementById('ai-recommended-dept').innerText = template.department;

      // Animate confidence progress bar
      if (confFill) {
        setTimeout(() => {
          confFill.style.width = template.confidence;
        }, 100);
      }

      // Draw bounding box
      const boundingBox = document.getElementById('ai-bounding-box-el');
      if (boundingBox) {
        boundingBox.style.top = template.box.top;
        boundingBox.style.left = template.box.left;
        boundingBox.style.width = template.box.width;
        boundingBox.style.height = template.box.height;
        boundingBox.style.display = 'block';
      }

      Toast.show(`Defect Identified: ${template.issue} (${template.confidence} Confidence)`, 'success', 'AI Detection Complete');
    }, 2200);
  },

  confirmAndSubmitReport() {
    if (!this.detectedData) {
      Toast.show('No AI data available.', 'warning');
      return;
    }

    // Create new complaint record into local memory state
    const newComplaint = {
      id: `CIV-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      title: document.getElementById('report-title-input')?.value || this.detectedData.issue,
      category: this.detectedData.issue.includes('Pothole') ? 'Pothole' : (this.detectedData.issue.includes('Garbage') ? 'Garbage Overflow' : 'Water Leakage'),
      categoryId: 'pothole',
      description: document.getElementById('report-desc-input')?.value || 'Reported via CiviVision AI automated photo scan.',
      location: document.getElementById('report-location-input')?.value || 'Sector 14 Flyover Road, Zone 2',
      lat: 28.6200 + (Math.random() * 0.02 - 0.01),
      lng: 77.2100 + (Math.random() * 0.02 - 0.01),
      status: 'Pending',
      priority: this.detectedData.priority.split(' ')[0],
      severityScore: this.detectedData.severity,
      confidence: this.detectedData.confidence,
      reportedBy: App.currentUser ? App.currentUser.name : 'Citizen User',
      userPhone: App.currentUser ? App.currentUser.phone : '9876543210',
      dateReported: 'Just now',
      estRepairTime: this.detectedData.estTime,
      department: this.detectedData.department,
      assignedOfficer: 'Pending Auto-Dispatch',
      imageUrl: this.detectedData.imageUrl || 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&w=600&q=80',
      timeline: [
        { title: 'Submitted', time: 'Just now', desc: 'Complaint registered by citizen with AI photo validation.' },
        { title: 'AI Verified', time: 'Just now', desc: `AI verified with ${this.detectedData.confidence} confidence.` }
      ]
    };

    // Prepend to complaints array
    MockData.complaints.unshift(newComplaint);

    Toast.show(`Complaint #${newComplaint.id} submitted successfully!`, 'success', 'Report Registered');

    // Navigate to Tracking page for this complaint
    App.viewComplaintDetail(newComplaint.id);
  }
};
