## Adding SEO Sections to Your Existing Tool Pages

The following pages already exist on your server and need ONE line added before `</body>`:

```
pages/compress.html
pages/convert.html  
pages/resize.html
pages/crop.html
pages/rotate.html
pages/jpg-to-png.html
pages/png-to-jpg.html
pages/grayscale.html
```

### What to add:

Open each of these files and find this line near the bottom:
```html
<script src="../js/main.js"></script>
```

Add this line IMMEDIATELY AFTER it:
```html
<script src="../js/seo-sections.js"></script>
```

That's it! The SEO sections (How To, Features, FAQ, Related Tools + Schema.org) 
will automatically appear on every tool page.
