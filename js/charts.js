/* ==========================================================================
   CiviVision AI - Chart.js Engine
   ========================================================================== */

const CivicCharts = {
  resolutionChart: null,
  monthlyChart: null,
  categoryChart: null,
  topAreasChart: null,

  initAnalytics() {
    this.renderResolutionDonut();
    this.renderMonthlyTrend();
    this.renderCategoryBar();
    this.renderTopAreasBar();
  },

  renderResolutionDonut() {
    const ctx = document.getElementById('chart-resolution-rate');
    if (!ctx) return;

    if (this.resolutionChart) this.resolutionChart.destroy();

    this.resolutionChart = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Resolved (90.6%)', 'In Progress (6.2%)', 'Pending (3.2%)'],
        datasets: [{
          data: [12940, 885, 455],
          backgroundColor: ['#10B981', '#14B8A6', '#F59E0B'],
          borderWidth: 0,
          hoverOffset: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom', labels: { font: { family: 'Inter', size: 12 } } },
          tooltip: { cornerRadius: 8 }
        },
        cutout: '72%'
      }
    });
  },

  renderMonthlyTrend() {
    const ctx = document.getElementById('chart-monthly-trend');
    if (!ctx) return;

    if (this.monthlyChart) this.monthlyChart.destroy();

    this.monthlyChart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
        datasets: [
          {
            label: 'Reported Issues',
            data: [1120, 1340, 1550, 1780, 1920, 2100, 2450, 2020],
            borderColor: '#EF4444',
            backgroundColor: 'rgba(239, 68, 68, 0.08)',
            fill: true,
            tension: 0.4
          },
          {
            label: 'Resolved Issues',
            data: [1050, 1280, 1490, 1690, 1850, 2010, 2380, 1950],
            borderColor: '#10B981',
            backgroundColor: 'rgba(16, 185, 129, 0.08)',
            fill: true,
            tension: 0.4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'top', labels: { font: { family: 'Inter' } } }
        },
        scales: {
          y: { grid: { color: 'rgba(226, 232, 240, 0.6)' } },
          x: { grid: { display: false } }
        }
      }
    });
  },

  renderCategoryBar() {
    const ctx = document.getElementById('chart-category-breakdown');
    if (!ctx) return;

    if (this.categoryChart) this.categoryChart.destroy();

    this.categoryChart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Potholes', 'Garbage', 'Streetlights', 'Water Leak', 'Open Manhole', 'Road Cracks'],
        datasets: [{
          label: 'Total Reports',
          data: [4520, 3810, 2400, 1650, 1100, 800],
          backgroundColor: ['#EF4444', '#F59E0B', '#3B82F6', '#06B6D4', '#DC2626', '#8B5CF6'],
          borderRadius: 8
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          y: { grid: { color: 'rgba(226, 232, 240, 0.6)' } },
          x: { grid: { display: false } }
        }
      }
    });
  },

  renderTopAreasBar() {
    const ctx = document.getElementById('chart-top-areas');
    if (!ctx) return;

    if (this.topAreasChart) this.topAreasChart.destroy();

    this.topAreasChart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Central Market', 'Sector 14 Flyover', 'Green Park Ex', 'Civil Lines Road', 'Model Town 3'],
        datasets: [{
          label: 'Complaints Registered',
          data: [840, 690, 520, 480, 390],
          backgroundColor: '#14B8A6',
          borderRadius: 8
        }]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { color: 'rgba(226, 232, 240, 0.6)' } },
          y: { grid: { display: false } }
        }
      }
    });
  }
};
