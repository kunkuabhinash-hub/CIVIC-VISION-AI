/* ==========================================================================
   CiviVision AI - Mock Data Engine
   Realistic civic infrastructure dataset for Smart India Hackathon Prototype
   ========================================================================== */

const MockData = {
  // Stats overview
  stats: {
    totalReported: 14280,
    resolvedIssues: 12940,
    avgResolutionHours: 28.5,
    activeMunicipalities: 42,
    cityHealthScore: 88,
    activeCitizens: 38450
  },

  // Categories list with colors and icons
  categories: [
    { id: 'pothole', name: 'Pothole', icon: 'alert-triangle', color: '#EF4444', dept: 'Public Works Department (PWD)' },
    { id: 'garbage', name: 'Garbage Overflow', icon: 'trash-2', color: '#F59E0B', dept: 'Solid Waste Management' },
    { id: 'streetlight', name: 'Broken Streetlight', icon: 'zap-off', color: '#3B82F6', dept: 'Electrical & Lighting Board' },
    { id: 'water_leakage', name: 'Water Leakage', icon: 'droplet', color: '#06B6D4', dept: 'Water Supply & Sewerage Board' },
    { id: 'manhole', name: 'Open Manhole', icon: 'shield-alert', color: '#DC2626', dept: 'Drainage & Stormwater Dept' },
    { id: 'road_crack', name: 'Road Crack', icon: 'activity', color: '#8B5CF6', dept: 'Highways & Infrastructure' }
  ],

  // Municipal officers for dispatching
  officers: [
    { id: 'OFF-101', name: 'Er. Rajesh Sharma', dept: 'Public Works Department (PWD)', zone: 'North Zone', phone: '+91 98765 11111', status: 'Available' },
    { id: 'OFF-102', name: 'Smt. Priya Nair', dept: 'Solid Waste Management', zone: 'Central Zone', phone: '+91 98765 22222', status: 'On Field' },
    { id: 'OFF-103', name: 'Er. Amitav Gupta', dept: 'Electrical & Lighting Board', zone: 'South Zone', phone: '+91 98765 33333', status: 'Available' },
    { id: 'OFF-104', name: 'Er. Vikram Deshmukh', dept: 'Water Supply & Sewerage Board', zone: 'West Zone', phone: '+91 98765 44444', status: 'Busy' },
    { id: 'OFF-105', name: 'Smt. Sunita Rao', dept: 'Drainage & Stormwater Dept', zone: 'East Zone', phone: '+91 98765 55555', status: 'Available' }
  ],

  // Sample complaint records with geolocation lat/lng for Leaflet.js
  // Centered around metropolitan area (New Delhi / Metro coordinates approx 28.6139, 77.2090)
  complaints: [
    {
      id: 'CIV-2026-9041',
      title: 'Dangerous Deep Pothole on Ring Road Flyover',
      category: 'Pothole',
      categoryId: 'pothole',
      description: 'A severe 1.5 ft deep pothole causing severe traffic slowdowns and potential bike accidents near Exit Ramp 4.',
      location: 'Ring Road, Sector 14, Zone 2',
      lat: 28.6280,
      lng: 77.2180,
      status: 'In Progress',
      priority: 'Critical',
      severityScore: 'Level 4 (Severe)',
      confidence: '97.2%',
      reportedBy: 'Karan Malhotra',
      userPhone: '9876543210',
      dateReported: '2026-08-05 09:30 AM',
      estRepairTime: '24-36 Hours',
      department: 'Public Works Department (PWD)',
      assignedOfficer: 'Er. Rajesh Sharma',
      imageUrl: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&w=600&q=80',
      timeline: [
        { title: 'Submitted', time: 'Aug 5, 09:30 AM', desc: 'Complaint registered by citizen with AI photo validation.' },
        { title: 'AI Verified', time: 'Aug 5, 09:31 AM', desc: 'AI computer vision detected Pothole with 97.2% confidence.' },
        { title: 'Department Assigned', time: 'Aug 5, 10:15 AM', desc: 'Routed to PWD. Officer Er. Rajesh Sharma assigned.' },
        { title: 'Repair Started', time: 'Aug 6, 08:00 AM', desc: 'Asphalt patching crew dispatched to field site.' }
      ]
    },
    {
      id: 'CIV-2026-8832',
      title: 'Overflowing Community Garbage Bin Near Market',
      category: 'Garbage Overflow',
      categoryId: 'garbage',
      description: 'Solid waste accumulating outside the designated bin for 3 days, causing foul smell and unhygienic conditions.',
      location: 'Main Commercial Market, Block B',
      lat: 28.6120,
      lng: 77.2040,
      status: 'Pending',
      priority: 'High',
      severityScore: 'Level 3 (Moderate)',
      confidence: '95.8%',
      reportedBy: 'Anita Desai',
      userPhone: '9876543210',
      dateReported: '2026-08-06 07:15 AM',
      estRepairTime: '12-18 Hours',
      department: 'Solid Waste Management',
      assignedOfficer: 'Smt. Priya Nair',
      imageUrl: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=600&q=80',
      timeline: [
        { title: 'Submitted', time: 'Aug 6, 07:15 AM', desc: 'Complaint submitted with geolocation timestamp.' },
        { title: 'AI Verified', time: 'Aug 6, 07:16 AM', desc: 'AI flagged as Garbage Overflow with High Priority.' }
      ]
    },
    {
      id: 'CIV-2026-7640',
      title: 'Broken Main Streetlight Column #42',
      category: 'Broken Streetlight',
      categoryId: 'streetlight',
      description: 'Streetlight has been flickering and completely off at night, creating unsafe dark stretch for pedestrians.',
      location: 'Green Park Extension, Avenue 3',
      lat: 28.6010,
      lng: 77.2250,
      status: 'Completed',
      priority: 'Medium',
      severityScore: 'Level 2 (Mild)',
      confidence: '93.5%',
      reportedBy: 'Karan Malhotra',
      userPhone: '9876543210',
      dateReported: '2026-08-03 06:45 PM',
      estRepairTime: 'Resolved',
      department: 'Electrical & Lighting Board',
      assignedOfficer: 'Er. Amitav Gupta',
      imageUrl: 'https://images.unsplash.com/photo-1509114397022-ed747cca3f65?auto=format&fit=crop&w=600&q=80',
      timeline: [
        { title: 'Submitted', time: 'Aug 3, 06:45 PM', desc: 'Citizen report uploaded.' },
        { title: 'AI Verified', time: 'Aug 3, 06:46 PM', desc: 'Verified fixture malfunction.' },
        { title: 'Department Assigned', time: 'Aug 4, 09:00 AM', desc: 'Electrical crew dispatched.' },
        { title: 'Repair Started', time: 'Aug 4, 11:30 AM', desc: 'Bulb assembly and wiring replaced.' },
        { title: 'Completed', time: 'Aug 4, 03:20 PM', desc: 'Streetlight functional. Case closed.' }
      ]
    },
    {
      id: 'CIV-2026-6512',
      title: 'Major Underground Water Pipeline Leak',
      category: 'Water Leakage',
      categoryId: 'water_leakage',
      description: 'Clean drinking water gushing onto the road at high pressure, causing water logging and wastage.',
      location: 'Civil Lines Road, Near Metro Pillar 114',
      lat: 28.6350,
      lng: 77.2110,
      status: 'In Progress',
      priority: 'Critical',
      severityScore: 'Level 4 (Severe)',
      confidence: '98.6%',
      reportedBy: 'Rahul Verma',
      userPhone: '9123456789',
      dateReported: '2026-08-06 11:10 AM',
      estRepairTime: '12-24 Hours',
      department: 'Water Supply & Sewerage Board',
      assignedOfficer: 'Er. Vikram Deshmukh',
      imageUrl: 'https://images.unsplash.com/photo-1584467735871-8e85353a8413?auto=format&fit=crop&w=600&q=80',
      timeline: [
        { title: 'Submitted', time: 'Aug 6, 11:10 AM', desc: 'Emergency citizen upload received.' },
        { title: 'AI Verified', time: 'Aug 6, 11:11 AM', desc: 'AI flagged as High-Volume Pipe Burst.' },
        { title: 'Department Assigned', time: 'Aug 6, 11:30 AM', desc: 'Valves closed; water squad on site.' }
      ]
    },
    {
      id: 'CIV-2026-5419',
      title: 'Uncovered Hazardous Manhole Near School Zone',
      category: 'Open Manhole',
      categoryId: 'manhole',
      description: 'Missing concrete cover over a deep stormwater drain posing extreme danger to schoolchildren.',
      location: 'Model Town 3, Primary School Road',
      lat: 28.6420,
      lng: 77.1980,
      status: 'Completed',
      priority: 'Critical',
      severityScore: 'Level 5 (Emergency)',
      confidence: '99.1%',
      reportedBy: 'Karan Malhotra',
      userPhone: '9876543210',
      dateReported: '2026-08-02 08:20 AM',
      estRepairTime: 'Resolved',
      department: 'Drainage & Stormwater Dept',
      assignedOfficer: 'Smt. Sunita Rao',
      imageUrl: 'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?auto=format&fit=crop&w=600&q=80',
      timeline: [
        { title: 'Submitted', time: 'Aug 2, 08:20 AM', desc: 'Critical report filed.' },
        { title: 'AI Verified', time: 'Aug 2, 08:21 AM', desc: 'AI Emergency flag triggered.' },
        { title: 'Completed', time: 'Aug 2, 01:15 PM', desc: 'Heavy-duty steel cover installed & secured.' }
      ]
    },
    {
      id: 'CIV-2026-4301',
      title: 'Longitudinal Asphalt Road Crack',
      category: 'Road Crack',
      categoryId: 'road_crack',
      description: 'Expanding fissure across 2 lanes of vehicular asphalt road.',
      location: 'Outer Ring Road, Subroto Park',
      lat: 28.5900,
      lng: 77.1850,
      status: 'Pending',
      priority: 'Low',
      severityScore: 'Level 1 (Minor)',
      confidence: '91.4%',
      reportedBy: 'Meera Kapur',
      userPhone: '9876543210',
      dateReported: '2026-08-06 02:00 PM',
      estRepairTime: '48-72 Hours',
      department: 'Highways & Infrastructure',
      assignedOfficer: 'Er. Rajesh Sharma',
      imageUrl: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&w=600&q=80',
      timeline: [
        { title: 'Submitted', time: 'Aug 6, 02:00 PM', desc: 'Logged for scheduled road maintenance.' }
      ]
    }
  ],

  // Sample notifications for citizen user
  notifications: [
    { id: 1, title: 'Repair Work Started', desc: 'PWD dispatched crew for Pothole #CIV-2026-9041.', time: '10m ago', unread: true },
    { id: 2, title: 'Issue Resolved! 🎉', desc: 'Streetlight #CIV-2026-7640 mark as resolved. Rating request.', time: '2h ago', unread: true },
    { id: 3, title: 'AI Verification Complete', desc: 'Garbage report verified with 95.8% confidence score.', time: '1d ago', unread: false }
  ],

  // AI Detection Preset Templates (for upload simulation)
  aiDetectionTemplates: {
    pothole: {
      issue: 'Severe Pothole & Surface Deterioration',
      confidence: '97.4%',
      severity: 'Level 4 (High Hazard)',
      priority: 'Critical Priority',
      estTime: '24-36 Hours',
      department: 'Public Works Department (PWD)',
      box: { top: '25%', left: '20%', width: '60%', height: '50%' }
    },
    garbage: {
      issue: 'Solid Waste & Illegal Dumping',
      confidence: '96.1%',
      severity: 'Level 3 (Public Health Risk)',
      priority: 'High Priority',
      estTime: '12-18 Hours',
      department: 'Solid Waste Management',
      box: { top: '15%', left: '15%', width: '70%', height: '65%' }
    },
    streetlight: {
      issue: 'Defective Electrical Pole Fixture',
      confidence: '94.8%',
      severity: 'Level 2 (Night Visibility Hazard)',
      priority: 'Medium Priority',
      estTime: '24 Hours',
      department: 'Electrical & Lighting Board',
      box: { top: '10%', left: '35%', width: '30%', height: '70%' }
    },
    default: {
      issue: 'Civic Infrastructure Defect Detected',
      confidence: '96.5%',
      severity: 'Level 3 (Action Required)',
      priority: 'High Priority',
      estTime: '24-48 Hours',
      department: 'Municipal Corporation General Division',
      box: { top: '20%', left: '20%', width: '60%', height: '55%' }
    }
  }
};
