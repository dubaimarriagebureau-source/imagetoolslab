# ImageToolsLab — Complete Deployment Guide

## 📁 Project Structure

```
imagetoolslab/
├── index.html              ← Homepage (main page)
├── css/
│   └── style.css           ← All styles
├── js/
│   └── main.js             ← Shared JavaScript utilities
├── assets/
│   └── favicon.svg         ← Site favicon
└── pages/
    ├── compress.html       ✅ Fully working
    ├── convert.html        ✅ Fully working
    ├── resize.html         ✅ Fully working
    ├── crop.html           ✅ Fully working
    ├── rotate.html         ✅ Fully working
    ├── jpg-to-png.html     ✅ Fully working
    ├── png-to-jpg.html     ✅ Fully working
    ├── grayscale.html      ✅ Fully working
    └── privacy.html        ✅ Static page
```

---

## 🧪 LOCAL TESTING (Before Going Live)

### Option 1: VS Code Live Server (EASIEST)
1. Install VS Code → https://code.visualstudio.com
2. Install extension: "Live Server" by Ritwick Dey
3. Open the `imagetoolslab/` folder in VS Code
4. Right-click `index.html` → "Open with Live Server"
5. Browser opens at: http://127.0.0.1:5500/

### Option 2: Python (Built-in)
Open terminal in the `imagetoolslab/` folder and run:
```bash
# Python 3
python -m http.server 8080

# Python 2
python -m SimpleHTTPServer 8080
```
Then open: http://localhost:8080

### Option 3: Node.js
```bash
npx serve .
# OR
npm install -g http-server
http-server -p 8080
```

### ⚠️ Important: NEVER open index.html directly as a file
- Wrong: `file:///C:/imagetoolslab/index.html`
- Right: `http://localhost:8080/`
Direct file:// opening breaks JavaScript module loading.

---

## 🚀 GOING LIVE — Step by Step

### Step 1: Buy Domain
- Buy `imagetoolslab.com` on: Namecheap, GoDaddy, or Cloudflare Registrar
- Cloudflare Registrar is cheapest (~$9/year for .com)

### Step 2: Choose Hosting

**Option A: Netlify (BEST FOR BEGINNERS — FREE)**
1. Create account at https://netlify.com
2. Drag & drop your `imagetoolslab/` folder onto Netlify dashboard
3. Site goes live instantly on a *.netlify.app URL
4. Go to Domain Settings → Add Custom Domain → type `imagetoolslab.com`
5. Update your domain's nameservers to Netlify's nameservers
6. Done! SSL (https) is automatic and free.

**Option B: GitHub Pages (FREE)**
1. Create a GitHub account at https://github.com
2. Create a new repository named `imagetoolslab`
3. Upload all files (or use GitHub Desktop)
4. Go to Settings → Pages → Source: main branch
5. Add custom domain in Pages settings
6. Point domain DNS to GitHub Pages IPs

**Option C: Cloudflare Pages (FREE — FASTEST)**
1. Sign up at https://pages.cloudflare.com
2. Connect GitHub repo OR upload folder
3. Build settings: No framework, output directory = `/`
4. Add custom domain in Cloudflare dashboard
5. Automatic HTTPS + global CDN

### Step 3: Set Up DNS (Namecheap example)
If using Netlify:
1. Login to Namecheap → Manage Domain → Nameservers
2. Change to: dns1.p01.nsone.net, dns2.p01.nsone.net, etc.
   (Netlify gives you exact nameservers)

If using GitHub Pages:
1. In Namecheap DNS: Add 4 A records pointing to GitHub IPs
2. Add CNAME: www → yourusername.github.io

---

## 🔧 CUSTOMIZATION CHECKLIST

Before going live, update these:

1. **Meta tags in index.html**
   - Update og:url to `https://imagetoolslab.com`
   - Update og:image (create a 1200x630 screenshot of your site)

2. **Footer copyright** — Already set to ImageToolsLab

3. **Contact email in Privacy Policy**
   - Change `privacy@imagetoolslab.com` to your real email

4. **Google Analytics (optional)**
   Add before `</head>` in index.html:
   ```html
   <!-- Google tag (gtag.js) -->
   <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXX"></script>
   <script>
     window.dataLayer = window.dataLayer || [];
     function gtag(){dataLayer.push(arguments);}
     gtag('js', new Date());
     gtag('config', 'G-XXXXXXXX');
   </script>
   ```

---

## 📈 SEO Setup

1. **Google Search Console**
   - Go to https://search.google.com/search-console
   - Add property → enter `imagetoolslab.com`
   - Verify via HTML tag in `<head>`
   - Submit sitemap: `imagetoolslab.com/sitemap.xml`

2. **Create sitemap.xml** (place in root folder):
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://imagetoolslab.com/</loc><priority>1.0</priority></url>
  <url><loc>https://imagetoolslab.com/pages/compress.html</loc><priority>0.9</priority></url>
  <url><loc>https://imagetoolslab.com/pages/convert.html</loc><priority>0.9</priority></url>
  <url><loc>https://imagetoolslab.com/pages/resize.html</loc><priority>0.9</priority></url>
  <url><loc>https://imagetoolslab.com/pages/crop.html</loc><priority>0.8</priority></url>
  <url><loc>https://imagetoolslab.com/pages/rotate.html</loc><priority>0.8</priority></url>
  <url><loc>https://imagetoolslab.com/pages/jpg-to-png.html</loc><priority>0.8</priority></url>
  <url><loc>https://imagetoolslab.com/pages/png-to-jpg.html</loc><priority>0.8</priority></url>
  <url><loc>https://imagetoolslab.com/pages/grayscale.html</loc><priority>0.7</priority></url>
</urlset>
```

3. **Create robots.txt** (place in root):
```
User-agent: *
Allow: /
Sitemap: https://imagetoolslab.com/sitemap.xml
```

---

## 🐛 COMMON BUGS & FIXES

| Problem | Fix |
|---------|-----|
| Blank page, CSS not loading | Don't open as file://. Use local server |
| "setupDropArea is not a function" | main.js is loading, wait for DOMContentLoaded |
| Image doesn't appear after upload | Check browser console (F12) for errors |
| Download doesn't work | Some browsers block blob:// downloads. Try Chrome |
| HEIC files don't convert | HEIC needs server-side or a special library (heic2any) |
| "Canvas tainted" error | Caused by CORS on external images — only local files work |

---

## 💡 Next Steps / Future Features

- [ ] WebP Converter page (pages/webp-converter.html)
- [ ] Image Editor with filters (brightness/contrast/saturation)
- [ ] Bulk image compressor (pages/bulk-compress.html)
- [ ] Add Watermark tool
- [ ] HEIC to JPG (needs `heic2any` npm package)
- [ ] PDF to JPG (needs `pdf.js` library)
- [ ] Color Picker tool
- [ ] Image Base64 encoder
- [ ] Add Google AdSense for monetization

---

## ✅ PRE-LAUNCH CHECKLIST

- [ ] Test all tools in Chrome, Firefox, Safari
- [ ] Test on mobile (iOS Safari + Android Chrome)
- [ ] All links work (no 404s)
- [ ] Images load correctly
- [ ] Downloads work in all tested browsers
- [ ] HTTPS enabled (auto with Netlify/Cloudflare)
- [ ] Google Search Console set up
- [ ] sitemap.xml submitted
- [ ] Privacy Policy page is live
- [ ] Contact email is real
