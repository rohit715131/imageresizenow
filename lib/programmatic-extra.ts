import { FAQItem } from './types';

/**
 * Extra, page-specific content for the thinnest programmatic pages.
 *
 * Search Console (Dec 2026) reported 6 pages "Crawled - currently not indexed" and
 * 7 "Discovered - currently not indexed". These pages had ~100 words of unique copy
 * and near-identical FAQs, so Google treated them as thin. This content is merged into
 * RESIZE_PAGES / COMPRESS_PAGES / CONVERT_PAGES in programmatic-data.ts.
 *
 * Keep claims honest to what the tool actually does (see lib/image-processor.ts):
 * - target-size compression outputs JPEG (or WebP), lowers quality first, then shrinks
 *   dimensions in 30% steps (never below ~100 px)
 * - re-encoding through canvas drops EXIF metadata
 * - unsupported output formats (e.g. AVIF in some browsers) fall back to PNG
 */
export interface ExtraContent {
  faqs?: FAQItem[];
  contentSections?: { title: string; content: string }[];
  relatedPages?: { title: string; href: string }[];
}

export const EXTRA_CONTENT: Record<string, ExtraContent> = {
  // ==========================================
  // COMPRESS
  // ==========================================
  'compress/1kb': {
    faqs: [
      {
        question: 'Why does my photo not reach exactly 1 KB?',
        answer:
          'A detailed photo carries a lot of information, and the tool will not shrink an image below roughly 100 pixels on its shortest side. Simple graphics, logos and icons reach 1 KB easily; busy photos often land between 2 and 5 KB. If a form truly needs 1 KB, crop the image tightly to the subject first.',
      },
      {
        question: 'Which format is best for a 1 KB image?',
        answer:
          'JPEG or WebP. Lossless PNG files are almost never this small for photos, so the compressor automatically saves the result as a lossy format that can hit tiny targets.',
      },
      {
        question: 'Is it safe to compress private images here?',
        answer:
          'Yes. The image is compressed inside your browser and is never uploaded, so nothing is stored on a server.',
      },
    ],
    contentSections: [
      {
        title: 'Tips for Getting an Image Under 1 KB',
        content:
          'Start by cropping away everything except the subject, because every extra pixel costs bytes. Plain backgrounds compress far better than textured ones, and grayscale images are smaller than color. If you only need a placeholder or a micro-thumbnail, resize the image to a small size such as 100x100 pixels before compressing. Our tool then lowers the quality step by step until the file fits.',
      },
    ],
    relatedPages: [
      { title: 'Resize Image by Pixels', href: '/resize' },
      { title: 'Crop Image Online', href: '/crop' },
    ],
  },

  'compress/5kb': {
    faqs: [
      {
        question: 'How do I compress a signature to 5 KB?',
        answer:
          'Scan or photograph your signature on plain white paper, crop it tightly, then upload it here with the 5 KB target. Dark ink on a white background compresses very well, so the strokes stay sharp even at 5 KB.',
      },
      {
        question: 'What size in pixels is a 5 KB image?',
        answer:
          'It depends on detail. A simple signature can be 300x100 pixels at under 5 KB, while a color photo usually needs to be around 150x150 pixels or smaller. The tool picks the largest size that still fits.',
      },
      {
        question: 'Can I compress PNG to 5 KB?',
        answer:
          'Yes. You can upload PNG files, and the result is saved as a JPEG because lossy compression is needed to reach such a small size reliably.',
      },
    ],
    contentSections: [
      {
        title: 'Where 5 KB Image Limits Are Used',
        content:
          'Very small limits like 5 KB show up on older government and university portals, some bank KYC forms, forum avatars, and email signatures. Because these systems reject anything even one byte over the limit, the compressor always aims slightly under 5 KB so your upload passes validation on the first try.',
      },
    ],
    relatedPages: [
      { title: 'Exam Signature Resize (140x60)', href: '/resize/exam-signature' },
      { title: 'Compress to 25 KB', href: '/compress/25kb' },
    ],
  },

  'compress/10kb': {
    faqs: [
      {
        question: 'How do I reduce a photo to 10 KB without it looking blurry?',
        answer:
          'Crop the photo to just your face and shoulders first, then resize it to the dimensions the form asks for (for example 200x230 pixels). A small image at good quality looks much sharper than a large image squeezed to 10 KB.',
      },
      {
        question: 'Which forms need a 10 KB signature or photo?',
        answer:
          'Many Indian recruitment and admission portals (such as SSC, banking and state PSC forms) ask for a signature between 10 KB and 20 KB, and some ask for a photo under 10 KB. Always check the exact limit and pixel size in the official notification.',
      },
      {
        question: 'Can I compress an image to 10 KB on my phone?',
        answer:
          'Yes. The compressor works in Chrome, Safari and other mobile browsers. Pick the photo from your gallery, compress it, and the 10 KB file is saved to your downloads.',
      },
    ],
    contentSections: [
      {
        title: 'How to Compress an Image to 10 KB: Step by Step',
        content:
          'Open the image on this page; the 10 KB target is already set. The compressor first lowers JPEG quality and checks the size after each pass. If the file is still too big, it reduces the dimensions by about 30% and tries again, so you always get the sharpest image that fits under 10 KB. The before and after sizes are shown so you can confirm the result before downloading.',
      },
      {
        title: 'Common Mistakes When Uploading 10 KB Files',
        content:
          'The most common rejection reasons are a file that is 10.2 KB instead of under 10 KB, a wrong file type (such as PNG when the form wants JPG), and wrong pixel dimensions. This tool saves a JPG that stays under the limit, and you can resize to the exact pixel size first using our exam photo and signature presets.',
      },
    ],
    relatedPages: [
      { title: 'Govt Exam Photo (200x230)', href: '/resize/exam-photo' },
      { title: 'Compress to 5 KB', href: '/compress/5kb' },
    ],
  },

  'compress/25kb': {
    faqs: [
      {
        question: 'What is the difference between 25 KB and 20 KB targets?',
        answer:
          'Only the size limit. Some forms say "between 10 KB and 25 KB" or "maximum 25 KB". Using the exact limit the form asks for keeps as much quality as possible instead of compressing more than necessary.',
      },
      {
        question: 'My form says the photo must be between 20 KB and 25 KB. Will this work?',
        answer:
          'Yes in most cases. The compressor aims just under the target, so a 25 KB target usually gives a file in the low 20s of KB. If your image is already small, check the result size shown before downloading.',
      },
      {
        question: 'Does compressing remove location data from my photo?',
        answer:
          'Yes. Re-encoding the image removes EXIF metadata such as GPS location and camera details, which also saves a few kilobytes.',
      },
    ],
    contentSections: [
      {
        title: 'Getting a Passport-Style Photo Under 25 KB',
        content:
          'For application photos, crop to a head-and-shoulders frame with a plain light background, resize to the pixel size requested in the form, and then compress to 25 KB. Following that order keeps facial details clear, which matters because many portals reject blurry or pixelated photos during verification.',
      },
    ],
    relatedPages: [
      { title: 'Passport Photo Resize', href: '/resize/passport-photo' },
      { title: 'Compress to 20 KB', href: '/compress/20kb' },
      { title: 'Compress to 50 KB', href: '/compress/50kb' },
    ],
  },

  'compress/40kb': {
    faqs: [
      {
        question: 'Why would a form ask for a 40 KB photo?',
        answer:
          'Some exam and admission forms allow photos up to 40 KB or 50 KB so faces stay clear for identity checks while keeping their databases small. Using the full 40 KB keeps the best possible quality.',
      },
      {
        question: 'How do I compress a JPG to 40 KB?',
        answer:
          'Upload the JPG on this page, keep the 40 KB target, and download. The tool adjusts quality automatically and shows the final size so you can confirm it is under 40 KB.',
      },
      {
        question: 'Will my photo lose quality at 40 KB?',
        answer:
          'For a typical form photo of around 400 to 600 pixels wide, 40 KB is enough to look clear. Very large phone photos are scaled down a little so they fit without visible blockiness.',
      },
    ],
    contentSections: [
      {
        title: '40 KB: A Good Balance of Size and Clarity',
        content:
          'A 40 KB limit is generous compared with 10 KB or 20 KB, so you can keep a reasonable resolution and natural skin tones. If the form also specifies pixel dimensions, resize first and then compress; the result will usually be well under the limit with almost no visible loss.',
      },
    ],
    relatedPages: [
      { title: 'Compress to 50 KB', href: '/compress/50kb' },
      { title: 'Compress to 25 KB', href: '/compress/25kb' },
      { title: 'Govt Exam Photo (200x230)', href: '/resize/exam-photo' },
    ],
  },

  'compress/50kb': {
    faqs: [
      {
        question: 'How do I reduce photo size to 50 KB?',
        answer:
          'Upload the photo here, keep the 50 KB target and click compress. The tool lowers quality and, only if needed, the dimensions, then shows the final size. Download the file and upload it to your form.',
      },
      {
        question: 'Can I compress a 5 MB phone photo to 50 KB?',
        answer:
          'Yes. Large phone photos are reduced in both quality and dimensions to fit. For the clearest result, crop the photo to the part you need before compressing.',
      },
      {
        question: 'Is there a limit on how many images I can compress?',
        answer:
          'No. The tool is free, needs no account and has no daily limit, because all the work happens on your own device.',
      },
    ],
    contentSections: [
      {
        title: 'Where 50 KB Photo Limits Are Common',
        content:
          'A 50 KB limit is common for passport and visa application photos, job portal profile pictures, university admission forms and many government exam registrations. It is large enough for a clear face photo at around 600 pixels, so the best approach is to crop to head and shoulders and let the compressor keep the highest quality that fits.',
      },
      {
        title: 'Compress to 50 KB vs. Resize to Smaller Pixels',
        content:
          'Compressing keeps the dimensions and lowers quality; resizing lowers the pixel count. If your form specifies both a pixel size and a KB limit, resize to the pixel size first using our resize tool, then compress here. That order gives the sharpest result.',
      },
    ],
    relatedPages: [
      { title: 'Compress to 40 KB', href: '/compress/40kb' },
      { title: 'Resize Image by Pixels', href: '/resize' },
      { title: 'Passport Photo Resize', href: '/resize/passport-photo' },
    ],
  },

  'compress/100kb': {
    faqs: [
      {
        question: 'How do I compress an image to 100 KB online?',
        answer:
          'Upload your image, keep the 100 KB target and click compress. You will see the original and new size side by side before downloading.',
      },
      {
        question: 'Is 100 KB good enough quality for a website or email?',
        answer:
          'Yes. A 100 KB JPEG at around 1200 pixels wide looks sharp on most screens and loads quickly, which is why it is a common target for blog images, product photos and email attachments.',
      },
      {
        question: 'Can I compress a PNG screenshot to 100 KB?',
        answer:
          'Yes. The result is saved as a JPEG, which is much smaller than PNG for screenshots with photos or gradients. Text in the screenshot stays readable.',
      },
    ],
    contentSections: [
      {
        title: 'Why 100 KB Images Help Websites Load Faster',
        content:
          'Large images are the most common reason web pages load slowly. Keeping each photo around 100 KB means a page with ten images still loads in about a second on a typical mobile connection, which improves user experience and Core Web Vitals. Upload limits on many forms, CMS platforms and online marketplaces also use 100 KB as a cap.',
      },
    ],
    relatedPages: [
      { title: 'Compress to 200 KB', href: '/compress/200kb' },
      { title: 'Convert PNG to WebP', href: '/convert/png-to-webp' },
      { title: 'Compress PDF to 100 KB', href: '/compress-pdf-to-100kb' },
    ],
  },

  'compress/200kb': {
    faqs: [
      {
        question: 'How do I reduce an image to 200 KB?',
        answer:
          'Drop the image on this page with the 200 KB target selected and click compress. Most phone photos reach 200 KB with only a quality adjustment, so the original dimensions are usually kept.',
      },
      {
        question: 'Will a 200 KB photo look good when printed?',
        answer:
          'For small prints such as ID cards or documents, yes. For large prints you should keep the original file, because compression removes fine detail that printers can show.',
      },
      {
        question: 'Can I compress several images to 200 KB?',
        answer:
          'Compress them one after another. Each image takes only a second or two, and nothing is uploaded, so there is no waiting for a server.',
      },
    ],
    contentSections: [
      {
        title: 'When to Use a 200 KB Limit',
        content:
          'A 200 KB limit is common for scanned documents and certificates on application portals, for product images on marketplaces, and for attachments in support tickets. It keeps text and fine details readable while cutting a typical 3 to 5 MB phone photo down by more than 90%.',
      },
      {
        title: 'Compressing Scanned Documents to 200 KB',
        content:
          'If you are uploading a scanned certificate or ID, crop away the empty margins first and make sure the scan is well lit. Clean, high-contrast scans compress far better and stay readable at 200 KB. If the document is a PDF, use our PDF compressor instead.',
      },
    ],
    relatedPages: [
      { title: 'Compress to 100 KB', href: '/compress/100kb' },
      { title: 'Compress to 1 MB', href: '/compress/1mb' },
      { title: 'Compress PDF to 200 KB', href: '/compress-pdf-to-200kb' },
    ],
  },

  'compress/1mb': {
    faqs: [
      {
        question: 'How do I reduce an image size to 1 MB?',
        answer:
          'Upload the image here with the 1 MB target and click compress. Most 4 to 12 MB phone and camera photos fit under 1 MB at full or near-full resolution with no visible loss.',
      },
      {
        question: 'Why is my photo bigger than 1 MB in the first place?',
        answer:
          'Modern phone cameras save 12 to 50 megapixel images with high-quality settings, which easily produces 3 to 10 MB files. Most of that detail is invisible on screens, so compressing to 1 MB is safe for sharing and uploads.',
      },
      {
        question: 'Can I compress to 2 MB or 500 KB instead?',
        answer:
          'Yes. Type any size in KB into the target box, for example 500 for 500 KB or 2048 for 2 MB.',
      },
    ],
    contentSections: [
      {
        title: 'Where a 1 MB Image Limit Applies',
        content:
          'Many job portals, visa and passport websites, insurance claim forms and email services cap uploads at 1 MB per image. Compressing to just under 1 MB keeps almost all of the original quality while making sure the upload is accepted.',
      },
    ],
    relatedPages: [
      { title: 'Compress to 200 KB', href: '/compress/200kb' },
      { title: 'Compress PDF Online', href: '/compress-pdf' },
      { title: 'Convert iPhone HEIC to JPG', href: '/convert/heic-to-jpg' },
    ],
  },

  // ==========================================
  // CONVERT
  // ==========================================
  'convert/jpg-to-avif': {
    faqs: [
      {
        question: 'How much smaller is AVIF than JPG?',
        answer:
          'At similar visual quality, AVIF files are often 30% to 50% smaller than JPEG, which makes them a strong choice for website images.',
      },
      {
        question: 'Does every browser support AVIF?',
        answer:
          'All current versions of Chrome, Edge, Firefox and Safari can display AVIF images. Creating AVIF files in the browser depends on your browser; if yours cannot encode AVIF, the tool saves a PNG instead, so try a recent version of Chrome if you need AVIF output.',
      },
      {
        question: 'Should I use AVIF or WebP for my website?',
        answer:
          'AVIF usually gives smaller files, while WebP encodes faster and is supported by slightly more older devices. Many sites serve AVIF with a WebP or JPEG fallback.',
      },
    ],
    contentSections: [
      {
        title: 'When to Convert JPG to AVIF',
        content:
          'Convert to AVIF when you control the website or app showing the image, such as blog photos, product galleries or hero banners. For files you send to other people or upload to forms, keep JPG, because many upload forms and older apps still do not accept AVIF.',
      },
    ],
    relatedPages: [
      { title: 'WebP vs JPG vs AVIF Guide', href: '/guides/webp-vs-jpg-vs-avif-comparison' },
      { title: 'Convert PNG to WebP', href: '/convert/png-to-webp' },
    ],
  },

  'convert/webp-to-png': {
    faqs: [
      {
        question: 'Why can I not open WebP images on my computer?',
        answer:
          'Some older photo viewers, editing apps and upload forms do not support WebP. Converting to PNG gives you a file that opens everywhere.',
      },
      {
        question: 'Does converting WebP to PNG keep transparency?',
        answer:
          'Yes. PNG supports transparent backgrounds, so logos and stickers saved as WebP keep their transparent areas after conversion.',
      },
      {
        question: 'Why is the PNG file larger than the WebP?',
        answer:
          'PNG is a lossless format, so it stores every pixel exactly and is usually larger than WebP. If you need a smaller file, convert to JPG or compress the image afterwards.',
      },
    ],
    contentSections: [
      {
        title: 'Saving WebP Images from Websites as PNG',
        content:
          'Many websites now serve images as WebP to load faster. When you save one of these images, you get a .webp file that some programs cannot open. Upload it here, convert to PNG, and you can edit it in any image editor, insert it into documents or upload it to sites that only accept PNG or JPG.',
      },
    ],
    relatedPages: [
      { title: 'Convert PNG to JPG', href: '/convert/png-to-jpg' },
      { title: 'Convert PNG to WebP', href: '/convert/png-to-webp' },
    ],
  },

  'convert/png-to-jpg': {
    faqs: [
      {
        question: 'What happens to the transparent background when converting PNG to JPG?',
        answer:
          'JPG does not support transparency, so transparent areas are filled with a solid color. White is used by default, which works well for documents and forms.',
      },
      {
        question: 'Why convert PNG to JPG?',
        answer:
          'JPG files are usually much smaller than PNG for photos, and many forms and portals only accept JPG or JPEG uploads.',
      },
      {
        question: 'Is JPG the same as JPEG?',
        answer:
          'Yes. JPG and JPEG are the same format; the shorter .jpg extension comes from older systems that only allowed three-letter extensions.',
      },
    ],
    contentSections: [
      {
        title: 'Converting PNG Screenshots and Photos to JPG',
        content:
          'Screenshots and phone images saved as PNG can be several megabytes. Converting them to JPG often cuts the size by 70% or more, which makes them easier to email, share on chat apps or upload to forms with size limits. If you then need a specific size, use the compress tool to reach an exact KB target.',
      },
    ],
    relatedPages: [
      { title: 'Compress to 100 KB', href: '/compress/100kb' },
      { title: 'Convert JPG to PNG', href: '/convert/jpg-to-png' },
    ],
  },

  'convert/jpg-to-png': {
    faqs: [
      {
        question: 'Does converting JPG to PNG improve quality?',
        answer:
          'No. PNG stores the image without further loss, but it cannot restore detail already removed by JPEG compression. It does prevent extra quality loss if you edit and save the image again.',
      },
      {
        question: 'Will converting JPG to PNG make the background transparent?',
        answer:
          'No. A JPG has no transparency, so the PNG keeps the same background. You would need a background remover to make it transparent.',
      },
      {
        question: 'Why is my PNG file larger than the JPG?',
        answer:
          'PNG is lossless and stores every pixel exactly, so photos usually become larger. This is normal; use JPG when you need a smaller file.',
      },
    ],
    contentSections: [
      {
        title: 'When You Should Convert JPG to PNG',
        content:
          'Convert to PNG when a website or app only accepts PNG, when you plan to edit the image several times (each JPG re-save loses a little quality), or when you are adding text and graphics on top of a photo. For sharing photos, JPG remains the better choice because the files are much smaller.',
      },
    ],
    relatedPages: [
      { title: 'Convert PNG to JPG', href: '/convert/png-to-jpg' },
      { title: 'PNG to PDF', href: '/png-to-pdf' },
    ],
  },

  // ==========================================
  // RESIZE
  // ==========================================
  'resize/1920x1080': {
    faqs: [
      {
        question: 'What is a 1920x1080 image?',
        answer:
          'An image 1920 pixels wide and 1080 pixels tall, also called Full HD or 1080p. It has a 16:9 aspect ratio, the same shape as most monitors, TVs and YouTube videos.',
      },
      {
        question: 'How do I resize an image to 1920x1080 without stretching it?',
        answer:
          'If your image is not already 16:9, crop it to a 16:9 ratio first with our crop tool, then resize to 1920x1080. That keeps people and objects in their natural proportions.',
      },
      {
        question: 'Can I make a small image 1920x1080?',
        answer:
          'Yes, but enlarging a small image cannot add real detail, so it may look soft. For best results start with an image at least 1920 pixels wide.',
      },
    ],
    contentSections: [
      {
        title: 'Where 1920x1080 Images Are Used',
        content:
          '1920x1080 is the standard size for desktop wallpapers, PowerPoint and Google Slides backgrounds, YouTube channel video frames, Zoom and Teams virtual backgrounds, and full-width website hero images. Resizing to exactly 1920x1080 makes sure the image fills the screen without black bars or automatic cropping.',
      },
    ],
    relatedPages: [
      { title: 'Crop to 16:9', href: '/crop' },
      { title: 'Compress to 200 KB', href: '/compress/200kb' },
    ],
  },

  'resize/1280x720': {
    faqs: [
      {
        question: 'Is 1280x720 the right YouTube thumbnail size?',
        answer:
          'Yes. YouTube recommends 1280x720 pixels (16:9) for custom thumbnails, with a file size under 2 MB.',
      },
      {
        question: 'What does 1280x720 mean?',
        answer:
          'It is 1280 pixels wide by 720 pixels tall, known as HD or 720p, with a 16:9 aspect ratio.',
      },
      {
        question: 'My thumbnail is over 2 MB. What should I do?',
        answer:
          'After resizing to 1280x720, use the compress tool with a 1 MB or 200 KB target. The thumbnail will stay sharp and upload without errors.',
      },
    ],
    contentSections: [
      {
        title: 'Making a YouTube Thumbnail at 1280x720',
        content:
          'Design or pick a frame that is already 16:9, then resize it here to exactly 1280x720. Keep important text and faces away from the bottom-right corner, where YouTube shows the video length. Large, high-contrast text stays readable even when the thumbnail appears small in search results and on phones.',
      },
    ],
    relatedPages: [
      { title: 'Resize to 1920x1080', href: '/resize/1920x1080' },
      { title: 'Compress to 1 MB', href: '/compress/1mb' },
    ],
  },

  'resize/exam-photo': {
    faqs: [
      {
        question: 'What photo size do government exam forms ask for?',
        answer:
          'Requirements differ by exam, but many Indian recruitment forms ask for a recent color photo around 200x230 pixels, saved as JPG, between about 20 KB and 50 KB. Always confirm the exact numbers in the official notification.',
      },
      {
        question: 'Why does the portal reject my photo even though it looks fine?',
        answer:
          'Usually the file is over the KB limit, the pixel size is wrong, or the file is not a JPG. Resize to the required pixels here, then compress to the KB limit with our compressor, and the upload should pass.',
      },
      {
        question: 'Can I use a selfie for an exam photo?',
        answer:
          'Use a front-facing photo with a plain light background, good lighting and your full face visible. Crop it to head and shoulders before resizing so your face fills most of the frame.',
      },
    ],
    contentSections: [
      {
        title: 'Exam Photo Checklist Before You Upload',
        content:
          'Check four things before uploading: the pixel dimensions match the notification, the file size is within the KB range, the file type is JPG or JPEG, and your face is clearly visible on a light background. This page handles the dimensions; then use the 20 KB or 50 KB compressor to hit the size limit.',
      },
    ],
    relatedPages: [
      { title: 'Compress to 20 KB', href: '/compress/20kb' },
      { title: 'Compress to 50 KB', href: '/compress/50kb' },
    ],
  },

  'resize/passport-photo': {
    faqs: [
      {
        question: 'What is the passport photo size in pixels?',
        answer:
          'A 2x2 inch photo (used for US passports and visas) is 600x600 pixels at 300 DPI. Other countries use different sizes, such as 35x45 mm, so check your official guidelines.',
      },
      {
        question: 'How do I make a passport-size photo online for free?',
        answer:
          'Crop your photo to a square around your head and shoulders, then resize it to 600x600 pixels here. If the website has a KB limit, compress it afterwards with our KB compressor.',
      },
      {
        question: 'Can I print the resized passport photo?',
        answer:
          'Yes. A 600x600 pixel image prints at 2x2 inches at 300 DPI, which is standard photo-print quality.',
      },
    ],
    contentSections: [
      {
        title: 'Tips for an Accepted Passport Photo',
        content:
          'Use a plain white or off-white background, face the camera directly, keep a neutral expression, and avoid shadows on your face or behind you. Your head should take up most of the frame. Resize to the exact pixel size first, then check whether the application site also has a file size limit.',
      },
    ],
    relatedPages: [
      { title: 'Compress to 50 KB', href: '/compress/50kb' },
      { title: 'Crop Image Online', href: '/crop' },
    ],
  },
};
