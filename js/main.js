// ============================================
//   ImageToolsLab — Main JavaScript
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initUploadZone();
  initCategoryTabs();
  initToastContainer();
});

// ── HEADER ──────────────────────────────────
function initHeader() {
  const header = document.getElementById('header');
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');

  // Mobile menu
  if (hamburger && nav) {
    hamburger.addEventListener('click', () => {
      nav.classList.toggle('open');
    });
    document.addEventListener('click', (e) => {
      if (!header.contains(e.target)) nav.classList.remove('open');
    });
  }

  // Scroll shadow
  window.addEventListener('scroll', () => {
    if (header) header.style.boxShadow = window.scrollY > 8 ? '0 2px 16px rgba(0,0,0,.08)' : '';
  }, { passive: true });
}

// ── HERO UPLOAD ZONE ────────────────────────
function initUploadZone() {
  const zone = document.getElementById('uploadZone');
  const input = document.getElementById('heroFileInput');
  const selector = document.getElementById('toolSelector');
  if (!zone || !input) return;

  // Drag & Drop
  zone.addEventListener('dragover', (e) => { e.preventDefault(); zone.classList.add('dragover'); });
  zone.addEventListener('dragleave', () => zone.classList.remove('dragover'));
  zone.addEventListener('drop', (e) => {
    e.preventDefault(); zone.classList.remove('dragover');
    const files = e.dataTransfer.files;
    if (files.length) handleHeroFile(files[0]);
  });

  // Click anywhere on zone (not just button)
  zone.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-upload')) return;
    input.click();
  });

  // File input change
  input.addEventListener('change', () => {
    if (input.files.length) handleHeroFile(input.files[0]);
  });
}

function handleHeroFile(file) {
  if (!file.type.startsWith('image/')) {
    showToast('Please upload an image file.', 'error');
    return;
  }
  // Store file for tool pages and show tool selector
  sessionStorage.setItem('pendingFileName', file.name);
  sessionStorage.setItem('pendingFileSize', file.size);
  const selector = document.getElementById('toolSelector');
  if (selector) selector.classList.remove('hidden');
  showToast(`"${file.name}" ready — choose a tool below!`, 'success');
}

// ── CATEGORY TABS ────────────────────────────
function initCategoryTabs() {
  const tabs = document.querySelectorAll('.cat-tab');
  const cards = document.querySelectorAll('.tool-card');
  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const cat = tab.dataset.cat;
      cards.forEach(card => {
        if (cat === 'all' || card.dataset.cat === cat) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

// ── TOAST NOTIFICATIONS ───────────────────────
let toastContainer;
function initToastContainer() {
  toastContainer = document.createElement('div');
  toastContainer.className = 'toast-container';
  document.body.appendChild(toastContainer);
}

window.showToast = function(msg, type = 'success', duration = 3500) {
  if (!toastContainer) initToastContainer();
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = msg;
  toastContainer.appendChild(toast);
  setTimeout(() => toast.remove(), duration);
};

// ── UTILITY HELPERS (used by tool pages) ─────────

// Convert image file to canvas
window.fileToCanvas = function(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);
      URL.revokeObjectURL(url);
      resolve({ canvas, img });
    };
    img.onerror = () => reject(new Error('Failed to load image'));
    img.src = url;
  });
};

// Convert canvas to blob
window.canvasToBlob = function(canvas, mimeType = 'image/jpeg', quality = 0.85) {
  return new Promise(resolve => {
    canvas.toBlob(blob => resolve(blob), mimeType, quality);
  });
};

// Format bytes
window.formatBytes = function(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
};

// Download blob as file
window.downloadBlob = function(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
};

// Setup drop area
window.setupDropArea = function(areaEl, inputEl, onFile) {
  areaEl.addEventListener('click', () => inputEl.click());
  areaEl.addEventListener('dragover', (e) => { e.preventDefault(); areaEl.classList.add('active'); });
  areaEl.addEventListener('dragleave', () => areaEl.classList.remove('active'));
  areaEl.addEventListener('drop', (e) => {
    e.preventDefault(); areaEl.classList.remove('active');
    if (e.dataTransfer.files.length) onFile(e.dataTransfer.files[0]);
  });
  inputEl.addEventListener('change', () => { if (inputEl.files.length) onFile(inputEl.files[0]); });
};

// Get MIME type from extension
window.getMimeType = function(ext) {
  const map = {
    jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png',
    webp: 'image/webp', gif: 'image/gif', bmp: 'image/bmp',
    avif: 'image/avif', tiff: 'image/tiff', svg: 'image/svg+xml'
  };
  return map[ext.toLowerCase()] || 'image/png';
};
