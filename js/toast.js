/* ==========================================================================
   CiviVision AI - Toast & UI Helper Engine
   ========================================================================== */

const Toast = {
  show(message, type = 'info', title = '') {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast-item toast-${type}`;

    let iconName = 'info';
    if (type === 'success') iconName = 'check-circle';
    if (type === 'warning') iconName = 'alert-triangle';
    if (type === 'danger') iconName = 'x-circle';

    toast.innerHTML = `
      <i data-lucide="${iconName}" style="font-size:1.2rem;"></i>
      <div style="flex:1;">
        ${title ? `<strong style="display:block; font-size:0.88rem; margin-bottom:2px;">${title}</strong>` : ''}
        <span style="font-size:0.85rem; color:var(--text-secondary);">${message}</span>
      </div>
      <i data-lucide="x" style="font-size:1rem; cursor:pointer; opacity:0.6;" onclick="this.parentElement.remove()"></i>
    `;

    container.appendChild(toast);

    if (window.lucide) {
      lucide.createIcons();
    }

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(50px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 4500);
  }
};

// Counter animation utility for stats
function animateCounter(elementId, targetValue, suffix = '', duration = 1500) {
  const el = document.getElementById(elementId);
  if (!el) return;

  const startValue = 0;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    // Ease out cubic
    const easedProgress = 1 - Math.pow(1 - progress, 3);
    const currentValue = Math.floor(startValue + (targetValue - startValue) * easedProgress);

    el.innerText = currentValue.toLocaleString() + suffix;

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}
