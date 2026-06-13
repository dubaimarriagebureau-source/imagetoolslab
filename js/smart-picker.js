/**
 * ImageToolsLab — Smart File Picker v2.0
 * ════════════════════════════════════════
 * STEP 1: Add your API keys below (lines 20-27)
 * STEP 2: Make sure imagetoolslab.com is in your
 *         Google & Dropbox app's allowed domains
 */

// ╔══════════════════════════════════════════════╗
// ║         YOUR API KEYS — EDIT HERE            ║
// ╚══════════════════════════════════════════════╝
const PICKER_CONFIG = {
  googleApiKey:     'AIzaSyA3VDna4ufrTe_XdSwPm8FUcKwZ8Ij3yUk',
  googleClientId:   '5045961852-s681ipq7gumnq6g94e41nm1jfeh8p9bo.apps.googleusercontent.com',
  dropboxAppKey:    'jrlhkjpg3ptuth2',
  oneDriveClientId: 'YOUR_ONEDRIVE_CLIENT_ID',
};
// ════════════════════════════════════════════════

(function injectCSS() {
  if (document.getElementById('itl-picker-styles')) return;
  const s = document.createElement('style');
  s.id = 'itl-picker-styles';
  s.textContent = `
.itl-picker-wrap { width:100%; }

/* Drop zone */
.itl-drop-zone {
  border: 2px dashed #c7d2fe;
  border-radius: 16px;
  padding: 36px 24px 28px;
  text-align: center;
  background: linear-gradient(135deg,#fafbff 0%,#f5f3ff 100%);
  transition: border-color .2s, background .2s, transform .15s;
}
.itl-drop-zone.drag-over {
  border-color: #6366f1;
  background: linear-gradient(135deg,#eef2ff 0%,#ede9fe 100%);
  transform: scale(1.01);
}
.itl-drop-icon { font-size:2.8rem; margin-bottom:10px; line-height:1; }
.itl-drop-title { font-size:1rem; font-weight:700; color:#1e293b; margin-bottom:4px; }
.itl-drop-sub { font-size:12px; color:#94a3b8; margin-bottom:20px; }

/* Split button */
.itl-picker-btn-row {
  display:inline-flex; align-items:stretch;
  border-radius:10px; overflow:visible;
  position:relative; box-shadow:0 2px 8px rgba(99,102,241,.25);
}
.itl-choose-btn {
  background:#6366f1; color:white; border:none;
  padding:11px 20px; font-size:14px; font-weight:700;
  cursor:pointer; border-radius:10px 0 0 10px;
  transition:background .15s; white-space:nowrap;
  display:flex; align-items:center; gap:7px;
}
.itl-choose-btn:hover { background:#4f46e5; }
.itl-choose-btn svg { flex-shrink:0; }
.itl-dropdown-trigger {
  background:#4f46e5; color:white; border:none;
  border-left:1px solid rgba(255,255,255,.2);
  padding:11px 13px; font-size:12px; cursor:pointer;
  border-radius:0 10px 10px 0; transition:background .15s;
  display:flex; align-items:center;
}
.itl-dropdown-trigger:hover { background:#4338ca; }
.itl-chevron { transition:transform .2s; display:inline-block; }
.itl-chevron.open { transform:rotate(180deg); }

/* Dropdown menu */
.itl-dropdown-menu {
  display:none; position:absolute;
  top:calc(100% + 6px); left:0;
  min-width:230px; background:white;
  border:1px solid #e2e8f0; border-radius:12px;
  box-shadow:0 10px 40px rgba(0,0,0,.13);
  z-index:9999; overflow:hidden;
  animation:itlSlideIn .15s ease;
}
.itl-dropdown-menu.open { display:block; }
@keyframes itlSlideIn {
  from { opacity:0; transform:translateY(-8px); }
  to   { opacity:1; transform:translateY(0); }
}
.itl-menu-item {
  display:flex; align-items:center; gap:12px;
  padding:11px 16px; cursor:pointer; font-size:13px;
  font-weight:600; color:#1e293b; transition:background .1s;
  border:none; background:none; width:100%; text-align:left;
}
.itl-menu-item:hover { background:#f8fafc; }
.itl-menu-item + .itl-menu-item { border-top:1px solid #f1f5f9; }
.itl-menu-icon {
  width:30px; height:30px; border-radius:7px;
  display:flex; align-items:center; justify-content:center;
  font-size:15px; flex-shrink:0;
}
.mi-device   { background:#eef2ff; }
.mi-url      { background:#f0fdf4; }
.mi-gdrive   { background:#fef2f2; }
.mi-dropbox  { background:#eff6ff; }
.mi-onedrive { background:#f0f9ff; }
.itl-menu-label { flex:1; }
.itl-menu-badge { display:none; }


/* URL Modal — Simple Clean */
.itl-url-backdrop {
  display:none; position:fixed; inset:0;
  background:rgba(0,0,0,.55); z-index:99999;
  align-items:center; justify-content:center;
  padding:16px;
}
.itl-url-backdrop.open { display:flex; }
.itl-url-modal {
  background:white; border-radius:16px;
  width:100%; max-width:540px;
  box-shadow:0 24px 60px rgba(0,0,0,.2);
  animation:itlSlideIn .18s ease;
  overflow:hidden;
}
.itl-url-top {
  display:flex; align-items:center; justify-content:space-between;
  padding:22px 24px 18px;
}
.itl-url-title { font-size:1.05rem; font-weight:800; color:#0f172a; }
.itl-url-close {
  background:none; border:none; cursor:pointer;
  font-size:18px; color:#94a3b8; line-height:1;
  padding:4px 8px; border-radius:6px; transition:background .15s;
}
.itl-url-close:hover { background:#f1f5f9; color:#1e293b; }
.itl-url-rows { padding:0 24px 16px; display:flex; flex-direction:column; gap:10px; }
.itl-url-row { display:flex; align-items:center; gap:8px; }
.itl-url-inp {
  flex:1; padding:13px 16px; border:1.5px solid #e2e8f0;
  border-radius:10px; font-size:14px; outline:none;
  transition:border-color .15s; background:#f8fafc;
  color:#1e293b;
}
.itl-url-inp:focus { border-color:#6366f1; background:white; }
.itl-url-inp::placeholder { color:#94a3b8; }
.itl-url-row-del {
  background:none; border:none; cursor:pointer;
  color:#94a3b8; font-size:16px; padding:4px 8px;
  border-radius:6px; transition:color .15s;
  flex-shrink:0;
}
.itl-url-row-del:hover { color:#ef4444; }
.itl-url-bottom {
  display:flex; align-items:center; justify-content:space-between;
  padding:16px 24px; background:#f8fafc;
  border-top:1px solid #f1f5f9;
}
.itl-url-add-more {
  background:none; border:1.5px solid #e2e8f0; color:#475569;
  padding:10px 18px; border-radius:9px; font-weight:600;
  font-size:13px; cursor:pointer; transition:all .15s;
}
.itl-url-add-more:hover { border-color:#6366f1; color:#6366f1; }
.itl-url-submit {
  background:#6366f1; color:white; border:none;
  padding:11px 28px; border-radius:9px; font-weight:700;
  font-size:14px; cursor:pointer; transition:background .15s;
}
.itl-url-submit:hover { background:#4f46e5; }

/* Loading */
.itl-loading { display:none; align-items:center; justify-content:center; gap:10px; padding:14px; color:#6366f1; font-weight:600; font-size:13px; }
.itl-loading.show { display:flex; }
.itl-spinner { width:18px; height:18px; border:2.5px solid #e2e8f0; border-top-color:#6366f1; border-radius:50%; animation:itlSpin .7s linear infinite; }
@keyframes itlSpin { to { transform:rotate(360deg); } }
  `;
  document.head.appendChild(s);
})();

// ── URL Modal ─────────────────────────────────────────────────────────────────
let _urlResolve = null;
function showUrlModal() {
  return new Promise(resolve => {
    _urlResolve = resolve;
    let bd = document.getElementById('itl-url-backdrop');
    if (!bd) {
      bd = document.createElement('div');
      bd.id = 'itl-url-backdrop';
      bd.className = 'itl-url-backdrop';
      bd.innerHTML = `
        <div class="itl-url-modal">
          <div class="itl-url-top">
            <span class="itl-url-title">Add Files by URL</span>
            <button class="itl-url-close" id="itl-url-x">✕</button>
          </div>
          <div class="itl-url-rows" id="itl-url-rows">
            <div class="itl-url-row">
              <input class="itl-url-inp" type="url" placeholder="Enter URL"/>
            </div>
          </div>
          <div class="itl-url-bottom">
            <button class="itl-url-add-more" id="itl-url-more">+ Add More</button>
            <button class="itl-url-submit" id="itl-url-sub">Submit</button>
          </div>
        </div>`;
      document.body.appendChild(bd);

      document.getElementById('itl-url-x').onclick    = () => { bd.classList.remove('open'); resolve(null); };
      bd.onclick = e => { if (e.target === bd) { bd.classList.remove('open'); resolve(null); } };

      document.getElementById('itl-url-more').onclick = () => {
        const row = document.createElement('div');
        row.className = 'itl-url-row';
        row.innerHTML = `<input class="itl-url-inp" type="url" placeholder="Enter URL"/>
          <button class="itl-url-row-del" onclick="this.parentNode.remove()">✕</button>`;
        document.getElementById('itl-url-rows').appendChild(row);
        row.querySelector('input').focus();
      };

      document.getElementById('itl-url-sub').onclick = () => {
        const urls = Array.from(document.querySelectorAll('.itl-url-inp'))
          .map(i => i.value.trim()).filter(v => v.startsWith('http'));
        if (!urls.length) {
          const inp = document.querySelector('.itl-url-inp');
          if (inp) { inp.style.borderColor='#ef4444'; inp.focus(); setTimeout(()=>inp.style.borderColor='',2000); }
          return;
        }
        bd.classList.remove('open');
        resolve(urls[0]);
      };

      bd.addEventListener('keydown', e => {
        if (e.key === 'Enter') document.getElementById('itl-url-sub').click();
        if (e.key === 'Escape') { bd.classList.remove('open'); resolve(null); }
      });
    }

    // Reset to single row
    document.getElementById('itl-url-rows').innerHTML = `
      <div class="itl-url-row">
        <input class="itl-url-inp" type="url" placeholder="Enter URL"/>
      </div>`;
    bd.classList.add('open');
    setTimeout(() => document.querySelector('.itl-url-inp')?.focus(), 80);
  });
}
function _closeUrlModal(bd) { bd.classList.remove('open'); }
function _resetPreview() {}
function _loadPreview() {}
function _doConfirmUrl(bd) {
  const v = document.querySelector('.itl-url-inp')?.value.trim();
  if (v?.startsWith('http')) { bd.classList.remove('open'); if (_urlResolve) _urlResolve(v); }
}

// ── Fetch image from URL (fast multi-proxy) ───────────────────────────────────
async function fetchFromUrl(url) {
  const name = url.split('/').pop().split('?')[0].replace(/[^a-zA-Z0-9._-]/g,'') || 'image.jpg';

  // Helper: fetch with timeout
  async function tryFetch(fetchUrl, timeoutMs) {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      const res = await fetch(fetchUrl, { signal: ctrl.signal });
      clearTimeout(t);
      if (!res.ok) throw new Error('bad status');
      const blob = await res.blob();
      if (!blob || blob.size < 100) throw new Error('empty');
      return new File([blob], name, { type: blob.type.startsWith('image/') ? blob.type : 'image/jpeg' });
    } catch(e) { clearTimeout(t); throw e; }
  }

  // 1. Direct fetch (fast, works if CORS allowed)
  try { return await tryFetch(url, 5000); } catch(e) {}

  // 2. Race fastest proxies simultaneously
  const proxyUrls = [
    `https://wsrv.nl/?url=${encodeURIComponent(url)}&output=jpg`,
    `https://images.weserv.nl/?url=${encodeURIComponent(url)}`,
    `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`,
    `https://corsproxy.io/?${encodeURIComponent(url)}`,
  ];

  try {
    return await Promise.any(proxyUrls.map(p => tryFetch(p, 10000)));
  } catch(e) {}

  // 3. Canvas fallback
  try { return await loadViaCanvas(url, name); } catch(e) {}

  throw new Error('Could not load this image URL.\n\nTip: Right-click any image → "Copy image address" for a direct link.');
}

// Canvas fallback — loads image via <img> tag then converts to blob
function loadViaCanvas(url, name) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth || img.width;
      canvas.height = img.naturalHeight || img.height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);
      canvas.toBlob(blob => {
        if (blob && blob.size > 0) resolve(new File([blob], name, { type: 'image/png' }));
        else reject(new Error('Canvas failed'));
      }, 'image/png');
    };
    img.onerror = () => reject(new Error('Image load failed'));
    img.src = url;
    setTimeout(() => reject(new Error('Timeout')), 10000);
  });
}

// ── Google Drive ──────────────────────────────────────────────────────────────
let _gapiLoaded = false, _gsiLoaded = false;

function loadGoogleLibs(cb) {
  let pending = 2;
  function done() { if(--pending===0) cb(); }

  if (!_gapiLoaded) {
    const s1 = document.createElement('script');
    s1.src = 'https://apis.google.com/js/api.js';
    s1.onload = () => { _gapiLoaded=true; window.gapi.load('client:picker', done); };
    document.head.appendChild(s1);
  } else { done(); }

  if (!_gsiLoaded) {
    const s2 = document.createElement('script');
    s2.src = 'https://accounts.google.com/gsi/client';
    s2.onload = () => { _gsiLoaded=true; done(); };
    document.head.appendChild(s2);
  } else { done(); }
}

function openGoogleDrivePicker(onFile) {
  if (!PICKER_CONFIG.googleApiKey || PICKER_CONFIG.googleApiKey==='YOUR_GOOGLE_API_KEY') {
    alert('⚙️ Google Drive needs setup.\n\nOpen js/smart-picker.js and paste your:\n• googleApiKey\n• googleClientId\n\nGet them free at: console.cloud.google.com');
    return;
  }
  loadGoogleLibs(() => {
    const tokenClient = google.accounts.oauth2.initTokenClient({
      client_id: PICKER_CONFIG.googleClientId,
      scope: 'https://www.googleapis.com/auth/drive.readonly',
      callback: (tokenResponse) => {
        if (tokenResponse.error) { alert('Google sign-in failed: ' + tokenResponse.error); return; }
        const picker = new google.picker.PickerBuilder()
          .setAppId(PICKER_CONFIG.googleClientId.split('-')[0])
          .setOAuthToken(tokenResponse.access_token)
          .setDeveloperKey(PICKER_CONFIG.googleApiKey)
          .addView(new google.picker.DocsView(google.picker.ViewId.DOCS_IMAGES).setIncludeFolders(true))
          .addView(new google.picker.DocsView().setIncludeFolders(true).setMimeTypes('image/jpeg,image/png,image/webp,image/gif,image/bmp,image/svg+xml'))
          .setOrigin(window.location.protocol + '//' + window.location.host)
          .setCallback(async (data) => {
            if (data[google.picker.Response.ACTION] === google.picker.Action.PICKED) {
              const doc = data[google.picker.Response.DOCUMENTS][0];
              try {
                const r = await fetch(
                  `https://www.googleapis.com/drive/v3/files/${doc.id}?alt=media`,
                  { headers: { Authorization: 'Bearer ' + tokenResponse.access_token } }
                );
                if (!r.ok) throw new Error('Download failed');
                const blob = await r.blob();
                onFile(new File([blob], doc.name, { type: blob.type }));
              } catch(e) { alert('Could not download from Google Drive: ' + e.message); }
            }
          })
          .build();
        picker.setVisible(true);
      }
    });
    tokenClient.requestAccessToken({ prompt: 'consent' });
  });
}

// ── Dropbox ───────────────────────────────────────────────────────────────────
function openDropboxPicker(onFile) {
  if (!PICKER_CONFIG.dropboxAppKey || PICKER_CONFIG.dropboxAppKey==='YOUR_DROPBOX_APP_KEY') {
    alert('⚙️ Dropbox needs setup.\n\nOpen js/smart-picker.js and paste your:\n• dropboxAppKey\n\nGet it free at: dropbox.com/developers/apps');
    return;
  }

  function launchDropbox() {
    Dropbox.choose({
      success: async (files) => {
        try {
          // Dropbox gives direct link — fetch it
          const directLink = files[0].link.replace('www.dropbox.com','dl.dropboxusercontent.com').replace('?dl=0','');
          const f = await fetchFromUrl(directLink);
          onFile(f);
        } catch(e) { alert('Could not load from Dropbox: ' + e.message); }
      },
      cancel: () => {},
      linkType: 'direct',
      multiselect: false,
      extensions: ['.jpg','.jpeg','.png','.webp','.gif','.bmp','.svg','.heic'],
      folderselect: false,
    });
  }

  if (window.Dropbox) {
    launchDropbox();
  } else {
    // Dropbox dropins.js must be loaded with the app key as data attribute
    // Remove old script if key changed
    const old = document.getElementById('dropboxjs');
    if (old) old.remove();
    const s = document.createElement('script');
    s.src = 'https://www.dropbox.com/static/api/2/dropins.js';
    s.id = 'dropboxjs';
    s.setAttribute('data-app-key', PICKER_CONFIG.dropboxAppKey);
    s.onload = launchDropbox;
    s.onerror = () => alert('Could not load Dropbox SDK. Check your App Key.');
    document.head.appendChild(s);
  }
}

// ── OneDrive ──────────────────────────────────────────────────────────────────
function openOneDrivePicker(onFile) {
  if (!PICKER_CONFIG.oneDriveClientId || PICKER_CONFIG.oneDriveClientId==='YOUR_ONEDRIVE_CLIENT_ID') {
    alert('⚙️ OneDrive needs setup.\n\nOpen js/smart-picker.js and paste your:\n• oneDriveClientId\n\nGet it free at: portal.azure.com');
    return;
  }
  if (!window.OneDrive) {
    const s = document.createElement('script');
    s.src = 'https://js.live.net/v7.2/OneDrive.js';
    s.onload = () => _launchOneDrive(onFile);
    document.head.appendChild(s);
  } else {
    _launchOneDrive(onFile);
  }
}
function _launchOneDrive(onFile) {
  OneDrive.open({
    clientId: PICKER_CONFIG.oneDriveClientId,
    action: 'download',
    multiSelect: false,
    openInNewWindow: true,
    advanced: { filter: '.jpg,.jpeg,.png,.webp,.gif,.bmp,.svg' },
    success: async (files) => {
      try {
        const f = await fetchFromUrl(files.value[0]['@microsoft.graph.downloadUrl']);
        onFile(f);
      } catch(e) { alert('Could not load from OneDrive: ' + e.message); }
    },
    error: (e) => alert('OneDrive error: ' + e)
  });
}

// ── MAIN initSmartPicker ──────────────────────────────────────────────────────
window.initSmartPicker = function(opts) {
  const {
    containerId,
    accept     = 'image/*',
    onFile,
    label      = 'Choose Image',
    subLabel   = 'JPG, PNG, WebP, GIF, BMP supported',
    icon       = '🖼️'
  } = opts;

  const container = document.getElementById(containerId);
  if (!container) return;

  const id = containerId; // shorthand

  container.innerHTML = `
    <div class="itl-picker-wrap">
      <div class="itl-drop-zone" id="itl-dz-${id}">
        <div class="itl-drop-icon">${icon}</div>
        <div class="itl-drop-title">Drop file here or choose below</div>
        <div class="itl-drop-sub">${subLabel}</div>
        <div class="itl-picker-btn-row">
          <button class="itl-choose-btn" id="itl-main-${id}">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
            ${label}
          </button>
          <button class="itl-dropdown-trigger" id="itl-trig-${id}" aria-label="More options">
            <span class="itl-chevron" id="itl-chev-${id}">▾</span>
          </button>
          <div class="itl-dropdown-menu" id="itl-menu-${id}">
            <button class="itl-menu-item" id="itl-dev-${id}">
              <div class="itl-menu-icon mi-device">💻</div>
              <span class="itl-menu-label">From Device</span>
              <span class="itl-menu-badge badge-free">Free</span>
            </button>
            <button class="itl-menu-item" id="itl-url-${id}">
              <div class="itl-menu-icon mi-url">🔗</div>
              <span class="itl-menu-label">From URL</span>
              <span class="itl-menu-badge badge-free">Free</span>
            </button>
            <button class="itl-menu-item" id="itl-gd-${id}">
              <div class="itl-menu-icon mi-gdrive">
                <svg width="15" height="15" viewBox="0 0 87.3 78" xmlns="http://www.w3.org/2000/svg"><path d="m6.6 66.85 3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8h-27.5c0 1.55.4 3.1 1.2 4.5z" fill="#0066da"/><path d="m43.65 25-13.75-23.8c-1.35.8-2.5 1.9-3.3 3.3l-25.4 44a9.06 9.06 0 0 0-1.2 4.5h27.5z" fill="#00ac47"/><path d="m73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5h-27.5l5.85 11.5z" fill="#ea4335"/><path d="m43.65 25 13.75-23.8c-1.35-.8-2.9-1.2-4.5-1.2h-18.5c-1.6 0-3.15.45-4.5 1.2z" fill="#00832d"/><path d="m59.8 53h-32.3l-13.75 23.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.45 4.5-1.2z" fill="#2684fc"/><path d="m73.4 26.5-12.7-22c-.8-1.4-1.95-2.5-3.3-3.3l-13.75 23.8 16.15 28h27.45c0-1.55-.4-3.1-1.2-4.5z" fill="#ffba00"/></svg>
              </div>
              <span class="itl-menu-label">From Google Drive</span>
              <span class="itl-menu-badge badge-setup" id="itl-gd-badge-${id}">Connect</span>
            </button>
            <button class="itl-menu-item" id="itl-db-${id}">
              <div class="itl-menu-icon mi-dropbox">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="#0061ff" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L6 6l6 4-6 4 6 4 6-4-6-4 6-4-6-4zM6 14l-6 4 6 4 6-4-6-4zm12 0l-6 4 6 4 6-4-6-4z"/></svg>
              </div>
              <span class="itl-menu-label">From Dropbox</span>
              <span class="itl-menu-badge badge-setup" id="itl-db-badge-${id}">Connect</span>
            </button>
            <button class="itl-menu-item" id="itl-od-${id}">
              <div class="itl-menu-icon mi-onedrive">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M20.5 14.5A3.5 3.5 0 0 0 17 11a3.5 3.5 0 0 0-.5.04A5 5 0 0 0 7.1 11.5 3.5 3.5 0 0 0 4 15a3 3 0 0 0 3 3h13a2.5 2.5 0 0 0 .5-5z" stroke="#0078d4" stroke-width="1.5" fill="none"/></svg>
              </div>
              <span class="itl-menu-label">From OneDrive</span>
              <span class="itl-menu-badge badge-setup">Connect</span>
            </button>
          </div>
        </div>
        <input type="file" id="itl-fi-${id}" accept="${accept}" hidden/>
        <div class="itl-loading" id="itl-load-${id}">
          <div class="itl-spinner"></div> Loading image...
        </div>
      </div>
    </div>`;

  // Update badges if keys are set
  if (PICKER_CONFIG.googleApiKey !== 'YOUR_GOOGLE_API_KEY') {
    const b = document.getElementById(`itl-gd-badge-${id}`);
    if (b) { b.textContent='Ready'; b.className='itl-menu-badge badge-free'; }
  }
  if (PICKER_CONFIG.dropboxAppKey !== 'YOUR_DROPBOX_APP_KEY') {
    const b = document.getElementById(`itl-db-badge-${id}`);
    if (b) { b.textContent='Ready'; b.className='itl-menu-badge badge-free'; }
  }

  const dz      = document.getElementById(`itl-dz-${id}`);
  const fileInp = document.getElementById(`itl-fi-${id}`);
  const menu    = document.getElementById(`itl-menu-${id}`);
  const chev    = document.getElementById(`itl-chev-${id}`);
  const loading = document.getElementById(`itl-load-${id}`);

  function closeMenu() { menu.classList.remove('open'); chev.classList.remove('open'); }
  function openMenu(e) { e.stopPropagation(); menu.classList.toggle('open'); chev.classList.toggle('open', menu.classList.contains('open')); }

  document.getElementById(`itl-trig-${id}`).addEventListener('click', openMenu);
  document.addEventListener('click', closeMenu);

  // Device
  document.getElementById(`itl-main-${id}`).addEventListener('click', () => fileInp.click());
  document.getElementById(`itl-dev-${id}`).addEventListener('click', () => { closeMenu(); fileInp.click(); });
  fileInp.addEventListener('change', () => { if (fileInp.files[0]) onFile(fileInp.files[0]); });

  // Drag & Drop
  dz.addEventListener('dragover', e => { e.preventDefault(); dz.classList.add('drag-over'); });
  dz.addEventListener('dragleave', () => dz.classList.remove('drag-over'));
  dz.addEventListener('drop', e => {
    e.preventDefault(); dz.classList.remove('drag-over');
    if (e.dataTransfer.files[0]) onFile(e.dataTransfer.files[0]);
  });

  // URL
  document.getElementById(`itl-url-${id}`).addEventListener('click', async () => {
    closeMenu();
    const url = await showUrlModal();
    if (!url) return;
    loading.classList.add('show');
    loading.querySelector('span').textContent = 'Fetching image...';
    try {
      const f = await fetchFromUrl(url);
      loading.classList.remove('show');
      onFile(f);
    } catch (e) {
      loading.classList.remove('show');
      alert('❌ ' + e.message);
    }
  });

  // Google Drive
  document.getElementById(`itl-gd-${id}`).addEventListener('click', () => {
    closeMenu();
    openGoogleDrivePicker(f => onFile(f));
  });

  // Dropbox
  document.getElementById(`itl-db-${id}`).addEventListener('click', () => {
    closeMenu();
    openDropboxPicker(f => onFile(f));
  });

  // OneDrive
  document.getElementById(`itl-od-${id}`).addEventListener('click', () => {
    closeMenu();
    openOneDrivePicker(f => onFile(f));
  });
};
