/**
 * ImageToolsLab — SEO Sections Auto-Injector
 * Adds: How To Use, Why Use Us, FAQ, Related Tools, Schema.org JSON-LD
 * Just include this script on any tool page. It reads the current filename
 * and injects the correct content automatically.
 */
(function () {

  /* ─────────────────────────────────────────────
     1. PER-TOOL DATA
  ───────────────────────────────────────────── */
  const TOOLS = {

    'compress.html': {
      title: 'Image Compressor',
      tagline: 'Reduce image file size without losing visible quality.',
      steps: [
        { icon: '📁', heading: 'Upload Your Image', desc: 'Click "Choose Image" or drag & drop a JPG, PNG, WebP or GIF onto the upload area. No file size limit.' },
        { icon: '🎚️', heading: 'Set Quality Level', desc: 'Use the quality slider to balance file size vs. sharpness. 70–85% is ideal for web images.' },
        { icon: '⬇️', heading: 'Download Compressed File', desc: 'Click Download to save your compressed image instantly — no signup, no watermark.' },
      ],
      features: [
        { icon: '🔒', title: '100% Private', desc: 'Your image never leaves your device. All compression runs in the browser using JavaScript.' },
        { icon: '⚡', title: 'Instant Results', desc: 'No uploading to servers means near-instant compression, even on large files.' },
        { icon: '🎯', title: 'Smart Quality Control', desc: 'Fine-tune quality from 1–100%. Preview the output before downloading.' },
        { icon: '🖼️', title: 'All Major Formats', desc: 'Compress JPG, PNG, WebP and GIF images without format conversion.' },
      ],
      faqs: [
        { q: 'How much can I reduce an image size?', a: 'Typically 50–90% depending on the original file and quality setting. A 5MB JPG can easily become 500KB at 80% quality with minimal visible difference.' },
        { q: 'Will the image dimensions change?', a: 'No. This tool only reduces file size by adjusting compression. Image width and height stay exactly the same.' },
        { q: 'What quality setting should I use for websites?', a: '75–85% is the sweet spot for web images — small file size with no noticeable quality loss to the human eye.' },
        { q: 'Does compressing an image reduce its quality permanently?', a: 'Yes — JPEG compression is lossy, meaning some data is permanently removed. Always keep a backup of your original.' },
      ],
      related: ['resize.html', 'convert.html', 'bulk-compress.html', 'webp-converter.html', 'jpg-to-png.html'],
    },

    'convert.html': {
      title: 'Image Converter',
      tagline: 'Convert images between JPG, PNG, WebP, AVIF, BMP, GIF and more.',
      steps: [
        { icon: '📁', heading: 'Upload Your Image', desc: 'Select any image file — JPG, PNG, WebP, GIF, BMP, TIFF, SVG or AVIF.' },
        { icon: '🔄', heading: 'Choose Output Format', desc: 'Pick your desired output format from the dropdown. WebP is great for web, PNG for transparency, JPG for photos.' },
        { icon: '⬇️', heading: 'Download Converted File', desc: 'Hit Convert and download your image in the new format — free, clean, no watermark.' },
      ],
      features: [
        { icon: '🌐', title: '50+ Format Support', desc: 'Convert between all major image formats including modern ones like WebP and AVIF.' },
        { icon: '🔒', title: 'Client-Side Processing', desc: 'No file uploads needed. Your images stay on your device throughout the whole conversion.' },
        { icon: '🎯', title: 'Quality Control', desc: 'Adjust output quality for lossy formats to balance file size and sharpness.' },
        { icon: '📱', title: 'Works on Mobile', desc: 'Fully functional on iOS and Android browsers — no app needed.' },
      ],
      faqs: [
        { q: 'What is the best format for web images?', a: 'WebP is the best modern format for web — it is 25–35% smaller than JPG with the same quality and supported by all modern browsers.' },
        { q: 'What format should I use for images with transparency?', a: 'Use PNG or WebP. JPG does not support transparency and will replace transparent areas with white.' },
        { q: 'Can I convert a PNG to JPG without losing quality?', a: 'You can convert PNG to JPG, but since JPG is a lossy format, some quality is lost. Set quality to 90–100% to minimise this.' },
        { q: 'Is SVG to PNG conversion supported?', a: 'Yes. Use our dedicated SVG to PNG tool for best results with scale factor control.' },
      ],
      related: ['jpg-to-png.html', 'png-to-jpg.html', 'webp-converter.html', 'svg-to-png.html', 'heic-to-jpg.html'],
    },

    'resize.html': {
      title: 'Resize Image',
      tagline: 'Resize images to exact pixels, percentages or preset dimensions.',
      steps: [
        { icon: '📁', heading: 'Upload Your Image', desc: 'Drop or select any image file. Supports JPG, PNG, WebP, GIF and more.' },
        { icon: '📐', heading: 'Set New Dimensions', desc: 'Enter width and height in pixels, or choose a percentage. Enable "Keep Aspect Ratio" to avoid distortion.' },
        { icon: '⬇️', heading: 'Download Resized Image', desc: 'Download your perfectly-sized image instantly.' },
      ],
      features: [
        { icon: '🔗', title: 'Aspect Ratio Lock', desc: 'Automatically maintain proportions when resizing so your image never looks stretched.' },
        { icon: '📐', title: 'Pixel-Perfect Control', desc: 'Enter exact pixel dimensions for professional accuracy.' },
        { icon: '📊', title: 'Percentage Resize', desc: 'Scale by percentage — great for making an image half or double its current size.' },
        { icon: '🖼️', title: 'Preset Sizes', desc: 'Quick presets for common sizes: 1920×1080 (Full HD), 1280×720 (HD), Instagram, Facebook cover and more.' },
      ],
      faqs: [
        { q: 'Will resizing reduce image quality?', a: 'Enlarging an image can reduce sharpness as pixels are interpolated. Shrinking an image generally looks fine and reduces file size too.' },
        { q: 'What is the best image size for a website?', a: 'For full-width hero images use 1920×1080px. For thumbnails 400×300px or smaller. Always compress after resizing for fastest page load.' },
        { q: 'Can I resize without changing the file size?', a: 'Not exactly — smaller pixel dimensions usually mean a smaller file. But file size also depends on compression quality.' },
        { q: 'What does "Keep Aspect Ratio" mean?', a: 'It means if you change the width, the height automatically adjusts proportionally so the image does not look squashed or stretched.' },
      ],
      related: ['compress.html', 'crop.html', 'bulk-compress.html', 'image-editor.html', 'watermark.html'],
    },

    'crop.html': {
      title: 'Crop Image',
      tagline: 'Crop images freely or to exact aspect ratios online.',
      steps: [
        { icon: '📁', heading: 'Upload Your Image', desc: 'Select or drag-and-drop your image onto the tool.' },
        { icon: '✂️', heading: 'Select Crop Area', desc: 'Drag the crop handles to choose exactly what to keep. Use an aspect ratio preset like 1:1 for Instagram.' },
        { icon: '⬇️', heading: 'Download Cropped Image', desc: 'Click Crop and download your perfectly trimmed image.' },
      ],
      features: [
        { icon: '📐', title: 'Aspect Ratio Presets', desc: 'Square (1:1), Widescreen (16:9), Portrait (4:5), Classic (4:3) and free-form.' },
        { icon: '🎯', title: 'Pixel-Accurate Cropping', desc: 'See exact pixel coordinates as you drag for precise cropping.' },
        { icon: '🔄', title: 'Non-Destructive Preview', desc: 'See the cropped result in real-time before committing.' },
        { icon: '📱', title: 'Social Media Ready', desc: 'Quick presets for Instagram post, story, Facebook cover, Twitter header and more.' },
      ],
      faqs: [
        { q: 'What aspect ratio should I use for Instagram?', a: 'For Instagram posts use 1:1 (square) or 4:5 (portrait). For stories and reels use 9:16.' },
        { q: 'Can I crop a PNG with transparency?', a: 'Yes. Transparent areas in PNG images are preserved when you crop.' },
        { q: 'What is the difference between crop and resize?', a: 'Cropping removes parts of the image. Resizing changes the entire image dimensions without removing content.' },
        { q: 'Will cropping reduce file size?', a: 'Yes — a smaller image has fewer pixels so the file is typically smaller, especially after re-compressing.' },
      ],
      related: ['resize.html', 'rotate.html', 'image-editor.html', 'compress.html', 'watermark.html'],
    },

    'rotate.html': {
      title: 'Rotate & Flip Image',
      tagline: 'Rotate images 90°, 180°, 270° or flip horizontally and vertically.',
      steps: [
        { icon: '📁', heading: 'Upload Your Image', desc: 'Select any image — JPG, PNG, WebP, GIF, BMP.' },
        { icon: '🔃', heading: 'Choose Rotation or Flip', desc: 'Click Rotate Left, Rotate Right, Flip Horizontal or Flip Vertical.' },
        { icon: '⬇️', heading: 'Download Result', desc: 'Download your rotated or flipped image instantly.' },
      ],
      features: [
        { icon: '🔃', title: '90° Step Rotation', desc: 'Rotate left or right in 90-degree increments.' },
        { icon: '↔️', title: 'Mirror Flip', desc: 'Flip horizontally (left/right mirror) or vertically (upside down).' },
        { icon: '⚡', title: 'Instant Preview', desc: 'See the result immediately before downloading.' },
        { icon: '🔒', title: 'No Upload Needed', desc: 'Runs entirely in your browser — your images stay private.' },
      ],
      faqs: [
        { q: 'Why is my photo displaying sideways?', a: 'Cameras save rotation data as EXIF metadata. Some apps ignore this. Use our tool to physically rotate the pixel data to match.' },
        { q: 'Does rotating change the image quality?', a: 'For PNG rotation is lossless. For JPEG, re-encoding introduces minor quality loss. Use 100% quality setting to minimise this.' },
        { q: 'Can I rotate a GIF?', a: 'Yes, however animated GIFs will be converted to a static image on rotation.' },
        { q: 'What is the difference between rotate and flip?', a: 'Rotate turns the image clockwise or counter-clockwise. Flip creates a mirror image either left-right or top-bottom.' },
      ],
      related: ['crop.html', 'resize.html', 'image-editor.html', 'compress.html', 'watermark.html'],
    },

    'jpg-to-png.html': {
      title: 'JPG to PNG Converter',
      tagline: 'Convert JPG images to PNG format with transparency support.',
      steps: [
        { icon: '📁', heading: 'Upload Your JPG', desc: 'Select or drag-and-drop your JPG or JPEG image.' },
        { icon: '🔄', heading: 'Convert', desc: 'The tool instantly converts your image to PNG format in the browser.' },
        { icon: '⬇️', heading: 'Download PNG', desc: 'Save your PNG file — ready for use in designs that need transparency.' },
      ],
      features: [
        { icon: '🔍', title: 'Lossless PNG Output', desc: 'PNG uses lossless compression — no quality is lost in the output file.' },
        { icon: '🌐', title: 'Transparency Support', desc: 'PNG format supports alpha transparency, unlike JPG.' },
        { icon: '⚡', title: 'Instant Conversion', desc: 'Browser-based conversion — no waiting for server uploads.' },
        { icon: '🆓', title: 'Completely Free', desc: 'No limits, no signup, no watermarks. Convert as many files as you want.' },
      ],
      faqs: [
        { q: 'Why convert JPG to PNG?', a: 'PNG supports transparency and uses lossless compression. It is ideal for logos, icons, and graphics that need crisp edges.' },
        { q: 'Will the PNG file be larger than the JPG?', a: 'Yes, usually. PNG files are typically 2–5× larger than equivalent JPGs because PNG uses lossless compression.' },
        { q: 'Does JPG to PNG add a transparent background?', a: 'No. Converting JPG to PNG does not create transparency — it just changes the format. JPGs do not have an alpha channel to begin with.' },
        { q: 'Is there a quality difference between JPG and PNG?', a: 'PNG output will look at least as good as the JPG input since it is lossless. Any quality loss already in the JPG cannot be recovered.' },
      ],
      related: ['png-to-jpg.html', 'convert.html', 'webp-converter.html', 'svg-to-png.html', 'compress.html'],
    },

    'png-to-jpg.html': {
      title: 'PNG to JPG Converter',
      tagline: 'Convert PNG images to compressed JPG with custom quality control.',
      steps: [
        { icon: '📁', heading: 'Upload Your PNG', desc: 'Select or drag-and-drop your PNG image.' },
        { icon: '🎚️', heading: 'Adjust Quality', desc: 'Choose output quality (1–100%). 85% is recommended for sharp images with small file size.' },
        { icon: '⬇️', heading: 'Download JPG', desc: 'Download your JPG — much smaller file, ready for email, web or sharing.' },
      ],
      features: [
        { icon: '📉', title: 'Significant Size Reduction', desc: 'JPG files are typically 60–80% smaller than equivalent PNGs for photographs.' },
        { icon: '🎚️', title: 'Quality Slider', desc: 'Fine-tune compression quality from 1 to 100% for full control over the output.' },
        { icon: '🔒', title: 'Browser-Based', desc: 'No file uploads. All conversion happens locally on your device.' },
        { icon: '🌐', title: 'Universal Compatibility', desc: 'JPG is supported everywhere — email, social media, printers and every website.' },
      ],
      faqs: [
        { q: 'Why convert PNG to JPG?', a: 'JPG files are much smaller making them faster to load and easier to share. Great for photographs that do not need transparency.' },
        { q: 'What happens to transparency when converting PNG to JPG?', a: 'Transparent areas are filled with white (or the background colour you choose) because JPG does not support transparency.' },
        { q: 'What quality setting should I choose?', a: '85% is the standard recommendation — good visual quality with a much smaller file size compared to 100%.' },
        { q: 'Can I convert PNG to JPG without losing quality?', a: 'Some quality loss is unavoidable since JPG is lossy. Use 90–100% quality to keep it as sharp as possible.' },
      ],
      related: ['jpg-to-png.html', 'compress.html', 'convert.html', 'webp-converter.html', 'bulk-compress.html'],
    },

    'grayscale.html': {
      title: 'Grayscale Converter',
      tagline: 'Convert colour images to black & white instantly.',
      steps: [
        { icon: '📁', heading: 'Upload Your Image', desc: 'Select any colour image — JPG, PNG, WebP, GIF.' },
        { icon: '⚫', heading: 'Convert to Grayscale', desc: 'The tool instantly applies a greyscale conversion in the browser.' },
        { icon: '⬇️', heading: 'Download Result', desc: 'Download your black & white image.' },
      ],
      features: [
        { icon: '🎨', title: 'True Grayscale', desc: 'Uses luminance-weighted conversion for natural-looking black and white output.' },
        { icon: '⚡', title: 'Instant Preview', desc: 'See the black and white result immediately.' },
        { icon: '🔒', title: 'Privacy First', desc: 'Images are processed locally in your browser with zero server uploads.' },
        { icon: '🆓', title: 'Free & Unlimited', desc: 'Convert as many images as you want, completely free.' },
      ],
      faqs: [
        { q: 'How is grayscale different from black & white?', a: 'Grayscale includes all shades between black and white (256 levels). True black & white only has two tones. Most "B&W photos" are actually grayscale.' },
        { q: 'Will the file size change after conversion?', a: 'PNG and grayscale can sometimes reduce file size. JPG size depends mainly on quality settings rather than colour depth.' },
        { q: 'Can I apply the grayscale effect to PNG with transparency?', a: 'Yes. Transparency is preserved when converting a PNG to grayscale.' },
        { q: 'Is there a way to partially desaturate instead of full grayscale?', a: 'Yes — use our Image Editor tool which has a saturation slider for partial desaturation.' },
      ],
      related: ['image-editor.html', 'convert.html', 'compress.html', 'watermark.html', 'blur-bg.html'],
    },

    'webp-converter.html': {
      title: 'WebP Converter',
      tagline: 'Convert any image to WebP — up to 35% smaller file size for the web.',
      steps: [
        { icon: '📁', heading: 'Upload Your Image', desc: 'Select a JPG, PNG, GIF or other image to convert.' },
        { icon: '⚡', heading: 'Choose Output Format & Quality', desc: 'Select WebP as the target. Adjust quality for the best balance of size and clarity.' },
        { icon: '⬇️', heading: 'Download WebP', desc: 'Download your WebP file — ready for use on any modern website.' },
      ],
      features: [
        { icon: '📉', title: '25–35% Smaller Files', desc: 'WebP beats JPG and PNG on file size while maintaining equivalent visual quality.' },
        { icon: '🌐', title: 'Universal Browser Support', desc: 'Chrome, Firefox, Safari 14+, Edge and all modern mobile browsers fully support WebP.' },
        { icon: '✨', title: 'Supports Transparency', desc: 'Unlike JPEG, WebP supports alpha transparency — a great PNG replacement too.' },
        { icon: '🔄', title: 'Two-Way Conversion', desc: 'Convert any image TO WebP, or convert WebP BACK to JPG or PNG.' },
      ],
      faqs: [
        { q: 'Should I use WebP for my website?', a: 'Yes — WebP is the recommended image format for websites. Smaller files mean faster page load and better SEO rankings.' },
        { q: 'Does WebP support transparency like PNG?', a: 'Yes. WebP supports full alpha-channel transparency, making it a smaller alternative to PNG for transparent graphics.' },
        { q: 'Is WebP supported by all browsers?', a: 'All major modern browsers support WebP: Chrome, Firefox, Safari 14+, Edge, Opera and all modern mobile browsers.' },
        { q: 'What is the difference between WebP and AVIF?', a: 'AVIF is newer and can achieve even smaller files than WebP but has less universal browser support. WebP is the safe choice today.' },
      ],
      related: ['convert.html', 'compress.html', 'jpg-to-png.html', 'svg-to-png.html', 'bulk-compress.html'],
    },

    'heic-to-jpg.html': {
      title: 'HEIC to JPG Converter',
      tagline: 'Convert iPhone HEIC/HEIF photos to universally compatible JPG.',
      steps: [
        { icon: '📱', heading: 'Upload Your HEIC File', desc: 'Select your iPhone or iPad photo in .heic or .heif format.' },
        { icon: '🔄', heading: 'Convert', desc: 'The tool converts your HEIC photo to JPG format in the browser.' },
        { icon: '⬇️', heading: 'Download JPG', desc: 'Save your JPG — compatible with every device, app and website.' },
      ],
      features: [
        { icon: '📱', title: 'iPhone HEIC Support', desc: 'HEIC is Apple\'s default photo format on iPhone 7 and newer. We convert it to universal JPG.' },
        { icon: '🎚️', title: 'Quality Control', desc: 'Choose your output JPG quality to balance file size vs. sharpness.' },
        { icon: '🔒', title: 'Private & Secure', desc: 'Photos are processed in your browser. Nothing is uploaded to any server.' },
        { icon: '⚡', title: 'No App Install', desc: 'Works directly in your browser — no software download needed.' },
      ],
      faqs: [
        { q: 'What is a HEIC file?', a: 'HEIC (High Efficiency Image Container) is Apple\'s default photo format since iOS 11. It produces files ~50% smaller than JPG with the same quality.' },
        { q: 'Why can\'t I open HEIC on Windows or Android?', a: 'HEIC is an Apple proprietary format. Windows and Android do not natively support it. Converting to JPG solves this.' },
        { q: 'How do I stop iPhone saving photos as HEIC?', a: 'Go to Settings → Camera → Formats and select "Most Compatible". Your iPhone will then save photos as JPG by default.' },
        { q: 'Will converting HEIC to JPG reduce quality?', a: 'At 90%+ quality the conversion looks identical. JPG is slightly less efficient than HEIC, so the file will be larger.' },
      ],
      related: ['convert.html', 'jpg-to-png.html', 'compress.html', 'metadata.html', 'webp-converter.html'],
    },

    'svg-to-png.html': {
      title: 'SVG to PNG Converter',
      tagline: 'Export vector SVG files as high-resolution raster PNG images.',
      steps: [
        { icon: '📁', heading: 'Upload Your SVG', desc: 'Select your .svg file — icons, illustrations, logos all work perfectly.' },
        { icon: '📐', heading: 'Choose Scale & Background', desc: 'Select output scale (1x–8x) and background (transparent, white or black).' },
        { icon: '⬇️', heading: 'Download PNG', desc: 'Download your crisp PNG at the chosen resolution.' },
      ],
      features: [
        { icon: '📐', title: 'Scalable Output', desc: 'Export at 1x, 2x, 4x or 8x — perfect for retina screens and print.' },
        { icon: '✨', title: 'Transparent Background', desc: 'Keep the SVG background transparent in the PNG output.' },
        { icon: '🎨', title: 'Vector to Raster', desc: 'Preserves every detail of your vector artwork in the raster PNG.' },
        { icon: '⚡', title: 'Instant, Browser-Based', desc: 'No upload required. Conversion runs locally using browser Canvas API.' },
      ],
      faqs: [
        { q: 'Why convert SVG to PNG?', a: 'Some apps, email clients and older software do not support SVG. PNG is universally compatible while preserving image quality at the chosen resolution.' },
        { q: 'What scale factor should I use?', a: 'Use 2x for standard web/screen use, 4x for retina displays, and 8x for print or very large exports.' },
        { q: 'Will the PNG have a transparent background?', a: 'Yes if you select "Transparent" as the background option. Choose White or Black if you need a solid fill.' },
        { q: 'Can I convert SVG to JPG instead?', a: 'Use our general Image Converter or WebP Converter tool and select JPG as the output format after uploading your SVG.' },
      ],
      related: ['convert.html', 'jpg-to-png.html', 'webp-converter.html', 'compress.html', 'image-editor.html'],
    },

    'bulk-compress.html': {
      title: 'Bulk Image Compressor',
      tagline: 'Compress multiple images at once and download as a single ZIP file.',
      steps: [
        { icon: '📦', heading: 'Upload Multiple Images', desc: 'Select multiple images at once or drag-and-drop a batch. Supports JPG, PNG, WebP, GIF.' },
        { icon: '🎚️', heading: 'Set Quality', desc: 'Choose a single quality setting that applies to all images in the batch.' },
        { icon: '⬇️', heading: 'Download ZIP', desc: 'All compressed images are bundled into a ZIP file for one-click download.' },
      ],
      features: [
        { icon: '📦', title: 'Batch Processing', desc: 'Process dozens of images at once instead of one by one.' },
        { icon: '🗜️', title: 'ZIP Download', desc: 'All compressed files packed into a single convenient ZIP archive.' },
        { icon: '🔒', title: 'Fully Private', desc: 'All processing happens in your browser. Files are never uploaded to a server.' },
        { icon: '⏱️', title: 'Time Saver', desc: 'Compress an entire folder of images in seconds instead of hours.' },
      ],
      faqs: [
        { q: 'How many images can I compress at once?', a: 'There is no hard limit, but processing very large batches (100+ large images) may be slow depending on your device. We recommend batches of up to 50 images for best performance.' },
        { q: 'Does bulk compress reduce image dimensions?', a: 'No. Only the file size is reduced through compression. Image dimensions (pixel width and height) remain unchanged.' },
        { q: 'What formats are supported?', a: 'JPG and WebP images are compressed with lossy compression. PNG files use lossless compression so quality is fully preserved.' },
        { q: 'Can I download individual files instead of the ZIP?', a: 'Yes — each processed image shows a download button so you can save files individually if needed.' },
      ],
      related: ['compress.html', 'resize.html', 'webp-converter.html', 'convert.html', 'jpg-to-pdf.html'],
    },

    'watermark.html': {
      title: 'Add Watermark to Image',
      tagline: 'Protect your photos by adding a custom text watermark.',
      steps: [
        { icon: '📁', heading: 'Upload Your Image', desc: 'Select any image you want to watermark.' },
        { icon: '🔏', heading: 'Customise the Watermark', desc: 'Type your watermark text, choose position, font size, opacity and colour.' },
        { icon: '⬇️', heading: 'Download Watermarked Image', desc: 'Save your protected image — with the watermark permanently applied.' },
      ],
      features: [
        { icon: '📌', title: '9 Position Options', desc: 'Place watermark at corners, centre or tile it across the entire image.' },
        { icon: '🎨', title: 'Full Customisation', desc: 'Control text, font size, colour, and opacity for the perfect look.' },
        { icon: '🔄', title: 'Live Preview', desc: 'See exactly how the watermark looks as you adjust settings.' },
        { icon: '🔒', title: 'Private Processing', desc: 'Images never leave your device. 100% browser-based.' },
      ],
      faqs: [
        { q: 'Can someone remove my watermark?', a: 'A visible watermark can technically be cropped out or edited by someone with Photoshop skills. For maximum protection, place it centrally over the main subject.' },
        { q: 'What opacity should I use for watermarks?', a: '30–50% opacity is typical for professional watermarks — visible enough to deter copying but not too distracting.' },
        { q: 'Can I add a logo image as a watermark instead of text?', a: 'Currently this tool supports text watermarks. For image watermarks, use our Image Editor tool and overlay your logo manually.' },
        { q: 'Will the watermark affect image quality?', a: 'No. The watermark is added on top of the original pixels. Output quality depends on the quality setting when downloading.' },
      ],
      related: ['image-editor.html', 'resize.html', 'compress.html', 'crop.html', 'jpg-to-pdf.html'],
    },

    'blur-bg.html': {
      title: 'Blur Image / Background',
      tagline: 'Apply gaussian, tilt-shift or radial bokeh blur effects to your photos.',
      steps: [
        { icon: '📁', heading: 'Upload Your Image', desc: 'Select any image — JPG, PNG, WebP.' },
        { icon: '🌫️', heading: 'Choose Blur Mode & Strength', desc: 'Select Full Blur, Tilt-Shift (blurs top and bottom) or Radial (blurs edges). Adjust blur strength.' },
        { icon: '⬇️', heading: 'Download Blurred Image', desc: 'Save your image with the blur effect applied.' },
      ],
      features: [
        { icon: '🌫️', title: 'Three Blur Modes', desc: 'Full image blur, cinematic tilt-shift effect, and radial bokeh that mimics shallow depth of field.' },
        { icon: '🎚️', title: 'Adjustable Blur Strength', desc: 'Fine-tune from subtle 1px blur to heavy 40px gaussian blur.' },
        { icon: '⚡', title: 'Real-Time Preview', desc: 'See blur applied instantly before downloading.' },
        { icon: '🔒', title: '100% Private', desc: 'No uploads. Everything runs in your browser.' },
      ],
      faqs: [
        { q: 'What is tilt-shift blur?', a: 'Tilt-shift is a photographic technique that blurs the top and bottom of an image while keeping a horizontal band sharp — making scenes look like miniature models.' },
        { q: 'Can I blur only the background of an image?', a: 'Automatic background detection requires AI processing. Our radial mode keeps the centre sharp which approximates a background blur effect.' },
        { q: 'What blur strength should I use?', a: '5–10px for a subtle effect. 15–25px for a strong blur. 30–40px for a very heavy or artistic effect.' },
        { q: 'Does blurring reduce file size?', a: 'Slightly — blurred images have less detail so compress better. But the reduction is minimal compared to using our compressor tool.' },
      ],
      related: ['image-editor.html', 'watermark.html', 'grayscale.html', 'compress.html', 'crop.html'],
    },

    'metadata.html': {
      title: 'Image Metadata Viewer',
      tagline: 'Read EXIF data, camera settings and GPS location from your photos.',
      steps: [
        { icon: '📁', heading: 'Upload Your Photo', desc: 'Select a JPG photo taken with a digital camera or smartphone for best results.' },
        { icon: '🔍', heading: 'View Metadata', desc: 'All EXIF data is extracted and displayed — camera model, settings, date, GPS coordinates.' },
        { icon: '🗺️', heading: 'Open Location on Map', desc: 'If GPS data is present, click "View on Google Maps" to see exactly where the photo was taken.' },
      ],
      features: [
        { icon: '📸', title: 'Full EXIF Data', desc: 'Camera make & model, focal length, aperture, shutter speed, ISO, flash settings and more.' },
        { icon: '🗺️', title: 'GPS Location', desc: 'Extract GPS coordinates from photos and view the exact location on Google Maps.' },
        { icon: '📅', title: 'Date & Time', desc: 'See when a photo was actually taken (DateTimeOriginal) vs. when it was last modified.' },
        { icon: '🔒', title: 'Privacy Safe', desc: 'Data is read locally in your browser. Your photos are never sent to a server.' },
      ],
      faqs: [
        { q: 'What is EXIF data?', a: 'EXIF (Exchangeable Image File Format) data is metadata embedded in image files by cameras and phones — including camera settings, date, GPS location and more.' },
        { q: 'Why would I want to remove EXIF data?', a: 'EXIF data can reveal your location, device info and personal details. Before sharing photos publicly, it is good practice to strip EXIF data for privacy.' },
        { q: 'Do all photos have EXIF data?', a: 'Photos taken with cameras or smartphones usually have EXIF data. Screenshots, downloaded images and edited images often do not.' },
        { q: 'Can I see the GPS location from a WhatsApp or Instagram photo?', a: 'No — social media platforms (WhatsApp, Instagram, Facebook, Twitter) automatically strip all EXIF and GPS data before saving images.' },
      ],
      related: ['compress.html', 'watermark.html', 'color-picker.html', 'base64.html', 'heic-to-jpg.html'],
    },

    'color-picker.html': {
      title: 'Image Color Picker',
      tagline: 'Click anywhere on an image to extract exact HEX, RGB and HSL color values.',
      steps: [
        { icon: '📁', heading: 'Upload Your Image', desc: 'Drop any image — logo, photo, screenshot, design mockup.' },
        { icon: '🎨', heading: 'Click to Pick Colors', desc: 'Click anywhere on the image to extract that exact color. Picked colors are saved to your palette.' },
        { icon: '📋', heading: 'Copy Color Codes', desc: 'Copy HEX, RGB or HSL values with one click — ready to paste into CSS, Figma or any design tool.' },
      ],
      features: [
        { icon: '🎨', title: 'Three Color Formats', desc: 'Get HEX (#ff6b6b), RGB (rgb(255,107,107)) and HSL (hsl(0,100%,71%)) for every color.' },
        { icon: '🗂️', title: 'Color Palette Builder', desc: 'All clicked colors are saved as swatches so you can build a full color palette from any image.' },
        { icon: '📋', title: 'One-Click Copy', desc: 'Copy any color code to clipboard instantly with the copy button.' },
        { icon: '⚡', title: 'Pixel-Perfect Accuracy', desc: 'Picks the exact pixel color at your cursor position.' },
      ],
      faqs: [
        { q: 'What is a HEX color code?', a: 'A HEX color code like #ff6b6b is a 6-digit hexadecimal number representing RGB color values. It is the most common format used in CSS and web design.' },
        { q: 'What is the difference between RGB and HSL?', a: 'RGB specifies color as Red, Green, Blue values (0–255 each). HSL specifies Hue (0–360°), Saturation (0–100%) and Lightness (0–100%) — often more intuitive for designers.' },
        { q: 'Can I extract a full color palette from an image?', a: 'Yes! Click multiple spots on the image and each color is saved as a swatch in your palette below the image.' },
        { q: 'Why does the picked color look slightly different to what I expected?', a: 'Screens can render colors differently based on display profiles. The tool picks the exact pixel value in the image file itself.' },
      ],
      related: ['image-editor.html', 'watermark.html', 'grayscale.html', 'metadata.html', 'base64.html'],
    },

    'base64.html': {
      title: 'Image to Base64 Encoder',
      tagline: 'Encode images as Base64 strings for embedding directly in HTML, CSS or JavaScript.',
      steps: [
        { icon: '📁', heading: 'Upload Your Image', desc: 'Select any image — JPG, PNG, WebP, SVG, GIF, BMP.' },
        { icon: '💻', heading: 'Choose Output Format', desc: 'Select Data URL, Base64 only, HTML img tag or CSS url() format.' },
        { icon: '📋', heading: 'Copy or Download', desc: 'Copy the Base64 string to clipboard, or download it as a .txt file.' },
      ],
      features: [
        { icon: '💻', title: 'Four Output Formats', desc: 'Data URL, raw Base64, HTML <img> tag, or CSS url() — whichever your use case needs.' },
        { icon: '🔄', title: 'Decode Base64 Too', desc: 'Paste a Base64 or data URL string to decode it back into a viewable image.' },
        { icon: '📋', title: 'One-Click Copy', desc: 'Copy the entire encoded string to clipboard instantly.' },
        { icon: '⚡', title: 'Instant Encoding', desc: 'Encoding runs locally in the browser — results appear immediately.' },
      ],
      faqs: [
        { q: 'What is Base64 image encoding used for?', a: 'Embedding small images directly into HTML or CSS files without extra HTTP requests. Common for icons, email templates and single-file web pages.' },
        { q: 'Does Base64 encoding increase file size?', a: 'Yes — Base64 encoding increases size by approximately 33%. It is best used for small images like icons (under 10KB).' },
        { q: 'How do I use a Base64 image in CSS?', a: 'Use it as: background-image: url("data:image/png;base64,..."). Select "CSS url()" in our tool and it formats it ready to paste.' },
        { q: 'Can I decode a Base64 string back to an image?', a: 'Yes. Switch to the "Base64 → Image" tab, paste your Base64 or data URL, and click Decode Image to view and download it.' },
      ],
      related: ['color-picker.html', 'metadata.html', 'convert.html', 'svg-to-png.html', 'compress.html'],
    },

    'pdf-to-jpg.html': {
      title: 'PDF to JPG Converter',
      tagline: 'Extract every PDF page as a high-quality JPG image — 100% in-browser.',
      steps: [
        { icon: '📄', heading: 'Upload Your PDF', desc: 'Select your PDF file. Multi-page PDFs are fully supported.' },
        { icon: '⚙️', heading: 'Set Quality & Resolution', desc: 'Choose output JPG quality and scale factor (1x–4x) for high-resolution results.' },
        { icon: '⬇️', heading: 'Download Pages', desc: 'Download individual pages or all pages bundled in a ZIP file.' },
      ],
      features: [
        { icon: '📑', title: 'All Pages Extracted', desc: 'Every page in your PDF is converted to a separate JPG image.' },
        { icon: '🔍', title: 'High Resolution', desc: 'Scale up to 4x for crisp, print-quality JPG exports from PDF pages.' },
        { icon: '📦', title: 'ZIP Download', desc: 'Download all converted pages in one click as a ZIP archive.' },
        { icon: '🔒', title: 'No Upload Required', desc: 'PDF.js processes your file locally. Your document never leaves your device.' },
      ],
      faqs: [
        { q: 'What resolution is the JPG output?', a: 'At 1x scale, output matches the PDF\'s native resolution. Use 2x–4x to get higher resolution images suitable for large displays or print.' },
        { q: 'Can I convert only specific pages?', a: 'Currently the tool converts all pages. You can then keep only the individual JPGs you need after downloading.' },
        { q: 'Why would I convert a PDF to JPG?', a: 'To share individual pages as images, embed PDF content in a website, create thumbnails, or open PDF pages in applications that do not support PDF.' },
        { q: 'Does it work on password-protected PDFs?', a: 'No. Password-protected PDFs cannot be opened without the password. Remove protection first using a PDF unlock tool.' },
      ],
      related: ['jpg-to-pdf.html', 'compress.html', 'resize.html', 'convert.html', 'bulk-compress.html'],
    },

    'jpg-to-pdf.html': {
      title: 'JPG to PDF Converter',
      tagline: 'Combine one or more images into a single, clean PDF document.',
      steps: [
        { icon: '📁', heading: 'Upload Your Images', desc: 'Select one or multiple images — JPG, PNG, WebP and more are supported.' },
        { icon: '📑', heading: 'Arrange & Configure', desc: 'Set page size, image fit mode and margins. Drag images to reorder pages.' },
        { icon: '⬇️', heading: 'Download PDF', desc: 'Download your combined PDF document instantly.' },
      ],
      features: [
        { icon: '🗂️', title: 'Multi-Image Support', desc: 'Combine many images into one PDF — each image becomes a separate page.' },
        { icon: '📄', title: 'Page Size Options', desc: 'Choose A4, Letter or fit-to-image page size for your output PDF.' },
        { icon: '📐', title: 'Margin & Fit Control', desc: 'Set custom margins and choose how the image fills the page.' },
        { icon: '🔒', title: 'Privacy First', desc: 'Everything runs in your browser using jsPDF. Your images never leave your device.' },
      ],
      faqs: [
        { q: 'Can I reorder images before converting to PDF?', a: 'Yes. Remove images individually using the × button and re-add them in your preferred order, or drag thumbnails to rearrange.' },
        { q: 'What page size should I use?', a: 'A4 is the international standard (used in most of the world). Letter is standard in the USA and Canada. Use "Fit to Image" to match PDF page size to your image dimensions.' },
        { q: 'Is there a limit on how many images I can combine?', a: 'There is no hard limit, but very large batches (50+ high-resolution images) may be slow depending on your device memory.' },
        { q: 'Can I convert PNG with transparency to PDF?', a: 'Yes. Transparent PNG areas will be converted to white in the PDF, since PDF does not support image transparency.' },
      ],
      related: ['pdf-to-jpg.html', 'compress.html', 'bulk-compress.html', 'resize.html', 'watermark.html'],
    },

    'image-editor.html': {
      title: 'Image Editor',
      tagline: 'Adjust brightness, contrast, saturation, hue, blur and apply instant presets.',
      steps: [
        { icon: '📁', heading: 'Upload Your Image', desc: 'Select any image — JPG, PNG, WebP, GIF.' },
        { icon: '🖌️', heading: 'Adjust & Apply Effects', desc: 'Use sliders to control brightness, contrast, saturation, hue, blur and sepia. Or pick a quick preset.' },
        { icon: '⬇️', heading: 'Download Edited Image', desc: 'Download your edited image — no watermarks, no account needed.' },
      ],
      features: [
        { icon: '🎚️', title: '7 Adjustment Sliders', desc: 'Brightness, contrast, saturation, hue rotation, blur, sepia and opacity — all adjustable in real time.' },
        { icon: '⚡', title: '8 Quick Presets', desc: 'Vivid, Cool, Warm, B&W, Vintage, Fade, Sharp and Original — one-click effects.' },
        { icon: '👁️', title: 'Live Preview', desc: 'All changes are reflected immediately on your image as you adjust.' },
        { icon: '🔒', title: 'Browser-Based', desc: 'No uploads. Editing runs on your device using the Canvas API.' },
      ],
      faqs: [
        { q: 'Does the editor permanently change my original image?', a: 'No. The original file is untouched. Only when you click Download is a new edited copy created.' },
        { q: 'Can I undo changes?', a: 'Click the Reset button to revert all sliders back to zero and restore the original appearance.' },
        { q: 'What is the difference between brightness and exposure?', a: 'They are similar — brightness raises all pixels uniformly. True exposure (used in photo editors) affects highlights and shadows differently. Our brightness slider is a linear adjustment.' },
        { q: 'Can I use this as a filter for Instagram?', a: 'Yes! Apply a preset like Warm, Cool or Vintage for Instagram-style filters, then download and upload to Instagram.' },
      ],
      related: ['grayscale.html', 'blur-bg.html', 'watermark.html', 'crop.html', 'color-picker.html'],
    },

  };

  /* ─────────────────────────────────────────────
     2. ALL TOOLS LOOKUP (for related tools cards)
  ───────────────────────────────────────────── */
  const ALL_TOOLS_META = {
    'compress.html':       { name: 'Image Compressor',    icon: '🗜️', desc: 'Reduce file size up to 90%',           url: '/compress-image' },
    'convert.html':        { name: 'Image Converter',     icon: '🔄', desc: 'Convert between 50+ formats',          url: '/image-converter' },
    'resize.html':         { name: 'Resize Image',        icon: '↔️', desc: 'Resize to exact dimensions',           url: '/resize-image' },
    'crop.html':           { name: 'Crop Image',          icon: '✂️', desc: 'Crop freely or by aspect ratio',       url: '/crop-image' },
    'rotate.html':         { name: 'Rotate & Flip',       icon: '🔃', desc: 'Rotate 90°, 180° or flip',             url: '/rotate-image' },
    'jpg-to-png.html':     { name: 'JPG to PNG',          icon: '🖼️', desc: 'Convert JPG to transparent PNG',       url: '/jpg-to-png' },
    'png-to-jpg.html':     { name: 'PNG to JPG',          icon: '📸', desc: 'Compress PNG to smaller JPG',          url: '/png-to-jpg' },
    'grayscale.html':      { name: 'Grayscale',           icon: '⚫', desc: 'Convert photos to black & white',      url: '/grayscale' },
    'webp-converter.html': { name: 'WebP Converter',      icon: '⚡', desc: 'Convert to/from WebP format',          url: '/webp-converter' },
    'heic-to-jpg.html':    { name: 'HEIC to JPG',         icon: '📱', desc: 'Convert iPhone HEIC photos',           url: '/heic-to-jpg' },
    'svg-to-png.html':     { name: 'SVG to PNG',          icon: '🎨', desc: 'Export vector SVG as PNG',             url: '/svg-to-png' },
    'bulk-compress.html':  { name: 'Bulk Compressor',     icon: '📦', desc: 'Compress many images at once',         url: '/bulk-compress' },
    'watermark.html':      { name: 'Add Watermark',       icon: '🔏', desc: 'Add text watermark to photos',         url: '/add-watermark' },
    'blur-bg.html':        { name: 'Blur Background',     icon: '🌫️', desc: 'Apply blur effects to images',         url: '/blur-background' },
    'metadata.html':       { name: 'Image Metadata',      icon: '🔍', desc: 'View EXIF data & GPS location',        url: '/image-metadata' },
    'color-picker.html':   { name: 'Color Picker',        icon: '🎨', desc: 'Extract HEX/RGB/HSL from images',      url: '/color-picker' },
    'base64.html':         { name: 'Image to Base64',     icon: '💻', desc: 'Encode images as Base64 strings',      url: '/image-to-base64' },
    'pdf-to-jpg.html':     { name: 'PDF to JPG',          icon: '📄', desc: 'Extract PDF pages as JPG images',      url: '/pdf-to-jpg' },
    'jpg-to-pdf.html':     { name: 'JPG to PDF',          icon: '📋', desc: 'Combine images into one PDF',          url: '/jpg-to-pdf' },
    'image-editor.html':   { name: 'Image Editor',        icon: '🖌️', desc: 'Brightness, contrast, filters',        url: '/image-editor' },
  };

  /* ─────────────────────────────────────────────
     3. DETECT CURRENT PAGE
  ───────────────────────────────────────────── */
  // Map Netlify clean URL slugs to TOOLS keys
  const SLUG_MAP = {
    'compress-image':        'compress.html',
    'compress':              'compress.html',
    'image-converter':       'convert.html',
    'convert':               'convert.html',
    'resize-image':          'resize.html',
    'resize':                'resize.html',
    'crop-image':            'crop.html',
    'crop':                  'crop.html',
    'rotate-image':          'rotate.html',
    'rotate':                'rotate.html',
    'jpg-to-png':            'jpg-to-png.html',
    'png-to-jpg':            'png-to-jpg.html',
    'webp-converter':        'webp-converter.html',
    'heic-to-jpg':           'heic-to-jpg.html',
    'svg-to-png':            'svg-to-png.html',
    'bulk-compress':         'bulk-compress.html',
    'bulk-image-compressor': 'bulk-compress.html',
    'add-watermark':         'watermark.html',
    'watermark':             'watermark.html',
    'blur-background':       'blur-bg.html',
    'blur-image':            'blur-bg.html',
    'grayscale':             'grayscale.html',
    'black-and-white':       'grayscale.html',
    'image-editor':          'image-editor.html',
    'image-metadata':        'metadata.html',
    'exif-viewer':           'metadata.html',
    'color-picker':          'color-picker.html',
    'image-to-base64':       'base64.html',
    'base64-encoder':        'base64.html',
    'pdf-to-jpg':            'pdf-to-jpg.html',
    'jpg-to-pdf':            'jpg-to-pdf.html',
    'images-to-pdf':         'jpg-to-pdf.html',
  };

  const rawPath = window.location.pathname.split('/').pop() || '';
  const currentPage = rawPath.endsWith('.html') ? rawPath : (SLUG_MAP[rawPath] || '');
  const data = TOOLS[currentPage];
  if (!data) return; // Not a tool page — do nothing

  /* ─────────────────────────────────────────────
     4. BUILD SCHEMA.ORG JSON-LD
  ───────────────────────────────────────────── */
  const schemaFAQ = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: data.faqs.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a }
    }))
  };
  const schemaHowTo = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to use ' + data.title,
    description: data.tagline,
    step: data.steps.map((s, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: s.heading,
      text: s.desc
    }))
  };
  const schemaWebApp = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: data.title + ' — ImageToolsLab',
    url: 'https://imagetoolslab.com/pages/' + currentPage,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }
  };
  const schemaEl = document.createElement('script');
  schemaEl.type = 'application/ld+json';
  schemaEl.textContent = JSON.stringify([schemaFAQ, schemaHowTo, schemaWebApp]);
  document.head.appendChild(schemaEl);

  /* ─────────────────────────────────────────────
     5. BUILD HTML SECTIONS
  ───────────────────────────────────────────── */
  const relatedHTML = (data.related || []).map(slug => {
    const m = ALL_TOOLS_META[slug];
    if (!m) return '';
    return `<a href="${m.url}" class="seo-related-card">
      <span class="seo-related-icon">${m.icon}</span>
      <div>
        <div class="seo-related-name">${m.name}</div>
        <div class="seo-related-desc">${m.desc}</div>
      </div>
      <span class="seo-related-arrow">→</span>
    </a>`;
  }).join('');

  const stepsHTML = data.steps.map((s, i) => `
    <div class="seo-step">
      <div class="seo-step-num">${i + 1}</div>
      <div class="seo-step-icon">${s.icon}</div>
      <div class="seo-step-body">
        <h3>${s.heading}</h3>
        <p>${s.desc}</p>
      </div>
    </div>`).join('');

  const featuresHTML = data.features.map(f => `
    <div class="seo-feature-card">
      <div class="seo-feature-icon">${f.icon}</div>
      <h3>${f.title}</h3>
      <p>${f.desc}</p>
    </div>`).join('');

  const faqHTML = data.faqs.map((f, i) => `
    <div class="seo-faq-item" id="faq-${i}">
      <button class="seo-faq-q" onclick="itlToggleFaq(${i})" aria-expanded="false" aria-controls="faq-ans-${i}">
        <span>${f.q}</span>
        <span class="seo-faq-chevron">▾</span>
      </button>
      <div class="seo-faq-a" id="faq-ans-${i}" hidden><p>${f.a}</p></div>
    </div>`).join('');

  const html = `
<div id="itl-seo-sections">

  <!-- HOW TO USE -->
  <section class="seo-section seo-howto">
    <div class="container">
      <div class="seo-section-header">
        <div class="section-eyebrow">Simple Steps</div>
        <h2>How to use the ${data.title}</h2>
        <p>${data.tagline}</p>
      </div>
      <div class="seo-steps">${stepsHTML}</div>
    </div>
  </section>

  <!-- WHY USE US / FEATURES -->
  <section class="seo-section seo-features-bg">
    <div class="container">
      <div class="seo-section-header">
        <div class="section-eyebrow">Why ImageToolsLab</div>
        <h2>The best free ${data.title} online</h2>
      </div>
      <div class="seo-features-grid">${featuresHTML}</div>
    </div>
  </section>

  <!-- FAQ -->
  <section class="seo-section">
    <div class="container seo-faq-wrap">
      <div class="seo-section-header">
        <div class="section-eyebrow">FAQ</div>
        <h2>Frequently Asked Questions</h2>
      </div>
      <div class="seo-faq-list">${faqHTML}</div>
    </div>
  </section>

  <!-- RELATED TOOLS -->
  <section class="seo-section seo-related-bg">
    <div class="container">
      <div class="seo-section-header">
        <div class="section-eyebrow">More Free Tools</div>
        <h2>Related Image Tools</h2>
        <p>Discover more free tools — no signup, no limits, all browser-based.</p>
      </div>
      <div class="seo-related-grid">${relatedHTML}</div>
      <div style="text-align:center;margin-top:32px;">
        <a href="/#tools" class="btn-primary">View All 20+ Tools →</a>
      </div>
    </div>
  </section>

</div>`;

  /* ─────────────────────────────────────────────
     6. INJECT BEFORE FOOTER
  ───────────────────────────────────────────── */
  const footer = document.querySelector('footer.footer');
  if (footer) {
    footer.insertAdjacentHTML('beforebegin', html);
  } else {
    document.body.insertAdjacentHTML('beforeend', html);
  }

  /* ─────────────────────────────────────────────
     7. FAQ TOGGLE
  ───────────────────────────────────────────── */
  window.itlToggleFaq = function (i) {
    const btn = document.querySelector(`#faq-${i} .seo-faq-q`);
    const ans = document.getElementById(`faq-ans-${i}`);
    const open = !ans.hidden;
    ans.hidden = open;
    btn.setAttribute('aria-expanded', String(!open));
    btn.querySelector('.seo-faq-chevron').style.transform = open ? '' : 'rotate(180deg)';
  };

  /* ─────────────────────────────────────────────
     8. INJECT CSS (only once)
  ───────────────────────────────────────────── */
  if (document.getElementById('itl-seo-styles')) return;
  const css = document.createElement('style');
  css.id = 'itl-seo-styles';
  css.textContent = `
/* ── SEO Sections Global ── */
#itl-seo-sections { margin-top: 0; }
.seo-section { padding: 72px 0; }
.seo-features-bg { background: #f8fafc; }
.seo-related-bg  { background: #f0f4ff; }
.seo-section-header { text-align: center; margin-bottom: 48px; }
.seo-section-header h2 { font-size: clamp(1.5rem, 3vw, 2rem); font-weight: 800; color: #0f172a; margin: 8px 0 12px; }
.seo-section-header p  { color: #64748b; max-width: 540px; margin: 0 auto; font-size: 1rem; }

/* ── HOW TO STEPS ── */
.seo-steps { display: flex; flex-direction: column; gap: 20px; max-width: 780px; margin: 0 auto; }
.seo-step  { display: flex; align-items: flex-start; gap: 20px; background: #fff; border: 1px solid #e2e8f0; border-radius: 14px; padding: 22px 24px; transition: box-shadow .2s; }
.seo-step:hover { box-shadow: 0 4px 20px rgba(99,102,241,.1); border-color: #c7d2fe; }
.seo-step-num  { flex: 0 0 36px; height: 36px; border-radius: 50%; background: #6366f1; color: #fff; font-weight: 800; font-size: 15px; display: flex; align-items: center; justify-content: center; }
.seo-step-icon { font-size: 26px; flex: 0 0 36px; text-align: center; }
.seo-step-body h3 { font-size: 16px; font-weight: 700; color: #1e293b; margin: 0 0 4px; }
.seo-step-body p  { font-size: 14px; color: #64748b; margin: 0; }

/* ── FEATURES GRID ── */
.seo-features-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 20px; }
.seo-feature-card  { background: #fff; border: 1px solid #e2e8f0; border-radius: 14px; padding: 24px 22px; transition: transform .2s, box-shadow .2s; }
.seo-feature-card:hover { transform: translateY(-3px); box-shadow: 0 8px 24px rgba(99,102,241,.1); }
.seo-feature-icon  { font-size: 28px; margin-bottom: 12px; }
.seo-feature-card h3 { font-size: 15px; font-weight: 700; color: #1e293b; margin: 0 0 6px; }
.seo-feature-card p  { font-size: 13px; color: #64748b; margin: 0; line-height: 1.55; }

/* ── FAQ ── */
.seo-faq-wrap .seo-faq-list { max-width: 720px; margin: 0 auto; }
.seo-faq-item  { border: 1px solid #e2e8f0; border-radius: 12px; margin-bottom: 10px; overflow: hidden; background: #fff; }
.seo-faq-q     { width: 100%; background: none; border: none; padding: 18px 22px; display: flex; justify-content: space-between; align-items: center; gap: 12px; cursor: pointer; text-align: left; font-size: 15px; font-weight: 600; color: #1e293b; }
.seo-faq-q:hover { background: #f8fafc; }
.seo-faq-q span:first-child { flex: 1; }
.seo-faq-chevron { font-size: 18px; color: #6366f1; transition: transform .25s; flex-shrink: 0; }
.seo-faq-a { padding: 0 22px 18px; }
.seo-faq-a p { font-size: 14px; color: #475569; margin: 0; line-height: 1.7; }

/* ── RELATED TOOLS ── */
.seo-related-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 14px; }
.seo-related-card  { display: flex; align-items: center; gap: 14px; background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 16px 18px; text-decoration: none; transition: border-color .2s, box-shadow .2s, transform .2s; color: inherit; }
.seo-related-card:hover { border-color: #6366f1; box-shadow: 0 4px 16px rgba(99,102,241,.12); transform: translateY(-2px); color: inherit; text-decoration: none; }
.seo-related-icon  { font-size: 26px; flex-shrink: 0; }
.seo-related-name  { font-size: 14px; font-weight: 700; color: #1e293b; }
.seo-related-desc  { font-size: 12px; color: #94a3b8; margin-top: 2px; }
.seo-related-arrow { margin-left: auto; font-size: 18px; color: #6366f1; flex-shrink: 0; }

/* ── Responsive ── */
@media (max-width: 640px) {
  .seo-section { padding: 48px 0; }
  .seo-step { flex-wrap: wrap; gap: 12px; padding: 16px; }
  .seo-related-grid { grid-template-columns: 1fr 1fr; }
}
  `;
  document.head.appendChild(css);

})();
