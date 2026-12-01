// ============================================================
//  OBELISK — كل بيانات الموقع هنا (أسعار، باقات، خصومات، فريق)
//  كل نص له نسخة عربي (ar) وإنجليزي (en).
//  المشاريع نفسها في works.js
// ============================================================

window.OB = {
  // رقم الواتساب اللي بيستقبل الطلبات (من غير +)
  whatsapp: "201065295984",

  // خصومات "صمّم باقتك": بتتحسب على عدد القطع (الموقع والأبلكيشن مش داخلين في العد ولا في الخصم)
  tiers: [
    { min: 20, percent: 10 },
    { min: 30, percent: 50 },
  ],

  // ---------------- الخدمات الفردية (من PDF الأسعار) ----------------
  services: [
    {
      group: { ar: "الهوية", en: "Identity" }, tag: "IDENTITY", motif: "eye",
      items: [
        { id: "logo", name: { ar: "تصميم لوجو", en: "Logo design" }, note: { ar: "السعر لكل لوجو", en: "Per logo" }, price: 7000 },
        { id: "identity", name: { ar: "تصميم هوية بصرية", en: "Visual identity" }, note: { ar: "السعر لكل مشروع", en: "Per project" }, price: 20000, from: true },
      ],
    },
    {
      group: { ar: "الويب والتطبيقات", en: "Web & Apps" }, tag: "WEB & APPS", motif: "obelisk",
      items: [
        { id: "website", name: { ar: "ويب سايت", en: "Website" }, note: { ar: "السعر لكل مشروع", en: "Per project" }, price: 20000, from: true, noDiscount: true },
        { id: "app", name: { ar: "أبلكيشن", en: "Mobile app" }, note: { ar: "السعر لكل مشروع", en: "Per project" }, price: 50000, from: true, noDiscount: true },
      ],
    },
    {
      group: { ar: "السوشيال ميديا والفيديو", en: "Social & Video" }, tag: "SOCIAL & VIDEO", motif: "lotus",
      items: [
        { id: "reel", name: { ar: "إنتاج ريل", en: "Reel production" }, note: { ar: "لحد دقيقة واحدة", en: "Up to 1 minute" }, price: 1000 },
        { id: "motion", name: { ar: "موشن جرافيك", en: "Motion graphics" }, note: { ar: "لحد دقيقة واحدة", en: "Up to 1 minute" }, price: 1000 },
        { id: "post", name: { ar: "تصميم بوست / كاروسيل", en: "Post / carousel design" }, note: { ar: "السعر لكل بوست", en: "Per post" }, price: 1000 },
      ],
    },
    {
      group: { ar: "يوتيوب", en: "YouTube" }, tag: "YOUTUBE", motif: "sun",
      items: [
        { id: "yt", name: { ar: "مونتاج فيديو يوتيوب", en: "YouTube video edit" }, note: { ar: "لحد ١٠ دقايق", en: "Up to 10 minutes" }, price: 3000 },
        { id: "thumb", name: { ar: "تصميم ثمبنيل يوتيوب", en: "YouTube thumbnail" }, note: { ar: "السعر لكل صورة", en: "Per thumbnail" }, price: 1000 },
      ],
    },
  ],

  // ---------------- الباقات ----------------
  packages: {
    content: {
      title: { ar: "باقات المحتوى", en: "Content packages" }, tag: "CONTENT PACKAGES",
      sub: { ar: "اختار حجم الباقة، وإحنا نظبط نوع المحتوى وإيقاع النشر على احتياج البراند.", en: "Pick the size. We tune the content mix and posting rhythm to your brand." },
      noteTitle: { ar: "الكمية ثابتة، وجدول النشر مرن", en: "Fixed quantity, flexible schedule" },
      note: { ar: "إجمالي القطع ثابت في كل باقة. بنوزّعها بين البوستات والريلز والستوريز، وبنحدد أيام النشر حسب خطة البراند.", en: "The total number of pieces is fixed. We split them between posts, reels and stories, and set the posting days around your plan." },
      list: [
        { name: "Start", price: 15000, pieces: 30, tone: "cream", lines: { ar: ["٣٠ قطعة محتوى", "١٥ ريل + ١٥ بوست", "توزيع مقترح للقطع داخل الباقة"], en: ["30 content pieces", "15 reels + 15 posts", "Suggested split inside the package"] } },
        { name: "Double", price: 25000, pieces: 60, tone: "pink", hot: true, lines: { ar: ["٦٠ قطعة محتوى", "٣٠ ريل + ٣٠ بوست", "توزيع مقترح للقطع داخل الباقة"], en: ["60 content pieces", "30 reels + 30 posts", "Suggested split inside the package"] } },
        { name: "Quadro", price: 45000, pieces: 120, tone: "orange", lines: { ar: ["١٢٠ قطعة محتوى في الشهر", "مزيج من البوستات والريلز والستوريز", "على حسب احتياج البراند"], en: ["120 content pieces a month", "A mix of posts, reels and stories", "Shaped around your brand"] } },
      ],
    },
    youtube: {
      title: { ar: "باقات اليوتيوبرز", en: "YouTube packages" }, tag: "YOUTUBE PACKAGES",
      sub: { ar: "مونتاج الفيديوهات وتصميم الصور المصغّرة للقناة.", en: "Video editing and thumbnail design for your channel." },
      noteTitle: { ar: "كل فيديو معاه الثمبنيل بتاعه", en: "Every video comes with its thumbnail" },
      note: { ar: "كل باقة فيها نفس عدد الفيديوهات والثمبنيلز. مدة الفيديو بعد المونتاج لحد ١٠ دقايق.", en: "Each package has the same number of videos and thumbnails. Each edited video runs up to 10 minutes." },
      list: [
        { name: "Launch", price: 12000, videos: 4, tone: "cream", lines: { ar: ["مونتاج ٤ فيديوهات", "٤ ثمبنيل يوتيوب", "لحد ١٠ دقايق لكل فيديو"], en: ["4 edited videos", "4 YouTube thumbnails", "Up to 10 minutes each"] } },
        { name: "Creator", price: 20000, videos: 8, tone: "pink", hot: true, lines: { ar: ["مونتاج ٨ فيديوهات", "٨ ثمبنيل يوتيوب", "لحد ١٠ دقايق لكل فيديو"], en: ["8 edited videos", "8 YouTube thumbnails", "Up to 10 minutes each"] } },
        { name: "Studio", price: 35000, videos: 16, tone: "orange", lines: { ar: ["مونتاج ١٦ فيديو", "١٦ ثمبنيل يوتيوب", "لحد ١٠ دقايق لكل فيديو"], en: ["16 edited videos", "16 YouTube thumbnails", "Up to 10 minutes each"] } },
      ],
    },
  },

  // ---------------- الشغل المختار (أفقي) — أسماء ملفات من works.js ----------------
  featured: [
    "awada-black-november.jpg", "al-hawra-identity-01.webp", "dahabe-cinematic-bracelet.jpg", "nasonov-wax-bridge-poster.webp",
    "mawardy-app.jpg", "brand-beit-al-nahl-1.webp", "v58.jpg", "social-360-nutrition-1.webp",
    "watad-promo.jpg", "nasonov-saudi-launch-poster.webp", "femalegym-push-day.jpg", "brand-gedo-mosad-1.webp",
  ],

  // ---------------- العملاء ----------------
  clients: [
    "02-Bee-One", "03-Beit-Al-Nahl-Siam", "04-Areen-Supplements", "11-Feeh-Shefaa", "12-360-Nutrition",
    "13-Applied-Nutrition", "16-Ensajam-Real-Estate", "17-Rhino-Furniture", "18-House-of-Supplements",
    "19-R-Symbol", "28-Dr-Fathy-Elwardy", "29-Roja", "33-NEVO", "34-F-Monogram", "35-Falk-Art-Space", "36-Icon",
  ],

  // ---------------- أصحاب أوبليسك ----------------
  team: [
    {
      id: "mawardy",
      name: { ar: "محمد المواردي", en: "Mohamed Almawardy" },
      role: { ar: "المالك والمدير التنفيذي", en: "Owner & CEO" },
      craft: "VIDEO · MOTION · DEVELOPMENT",
      photo: "assets/team/mohamed-tv.webp",
      bio: {
        ar: "فيديو إديتور وموشن ديزاينر بقاله ٨ سنين بيعمل فيديو قصير للبراندات والبيزنس المحلي: ريلز، إعلانات، وفيديوهات توكينج هيد بإيقاع سريع، مع موشن جرافيك وساوند ديزاين وفويس أوفر، وفيديو منتجات بالذكاء الاصطناعي. وكمان بيبني مواقع وتطبيقات، منها لعبة على Google Play عدّت ١٠٠ ألف تنزيل.",
        en: "Video editor and motion designer with 8 years of short-form work for brands and local businesses: reels, ads and fast-paced talking-head videos, with motion graphics, sound design, voiceover and AI product video. He also builds websites and apps, including a Google Play game with more than 100,000 downloads.",
      },
      stats: [
        { v: 8, s: "", l: { ar: "سنين خبرة", en: "years of experience" } },
        { v: 180, s: "+", l: { ar: "فيديو في البورتفوليو", en: "videos in the portfolio" } },
        { v: 100, s: "K+", l: { ar: "تنزيل للعبة واحدة", en: "downloads of one game" } },
        { v: 8, s: "", l: { ar: "قطاعات، من العقارات للطب", en: "industries, from real estate to healthcare" } },
      ],
      skills: ["Premiere Pro", "After Effects", "Remotion", "FFmpeg", "ElevenLabs", "Kling AI", { ar: "موشن جرافيك", en: "Motion graphics" }, { ar: "ساوند ديزاين", en: "Sound design" }, { ar: "فيديو بالذكاء الاصطناعي", en: "AI video" }, { ar: "مواقع وتطبيقات", en: "Websites & apps" }],
      timeline: [
        { y: { ar: "٢٠٢٥ — دلوقتي", en: "2025 — now" }, t: { ar: "مؤسس MAWARDY Studio", en: "Founder, MAWARDY Studio" }, d: { ar: "أكتر من ١٢٠ ريل لسلسلة محتوى لـ ٨ قطاعات، حملة بلاك نوفمبر لعوادة سنتر، وفيلم منتج سينمائي لـ dahabe.", en: "120+ reels for a content series across 8 industries, the Black November campaign for Awada Center, and a cinematic product film for dahabe." } },
        { y: { ar: "٢٠١٨ — ٢٠٢٤", en: "2018 — 2024" }, t: { ar: "فيديو إديتور وموشن ديزاينر فريلانس", en: "Freelance video editor & motion designer" }, d: { ar: "إعلانات وريلز وفيديوهات طويلة في العقارات والطب والرياضة والسفر والتعليم والتجزئة والأثاث.", en: "Ads, reels and long-form videos for real estate, healthcare, sports, travel, education, retail and furniture." } },
        { y: { ar: "تطبيقات ومواقع", en: "Apps & websites" }, t: { ar: "Guess The Football Player · MAWARDY · TOT", en: "Guess The Football Player · MAWARDY · TOT" }, d: { ar: "أكتر من ١٠٠ ألف تنزيل و٢٤٠٠ تقييم، منصة بيع وشراء، و٤ مواقع منشورة.", en: "100K+ downloads and 2,400+ ratings, a classifieds platform, and 4 published websites." } },
      ],
      links: [
        { n: { ar: "الموقع", en: "Website" }, u: "https://www.mawardy.space" },
        { n: "Behance", u: "https://www.behance.net/mohamedalmawar" },
        { n: "Instagram", u: "https://www.instagram.com/justmo222" },
        { n: "WhatsApp", u: "https://wa.me/201065295984" },
      ],
    },
    {
      id: "gohary",
      name: { ar: "أحمد الجوهري", en: "Ahmed Elgohary" },
      role: { ar: "المالك والمدير الإبداعي", en: "Owner & Creative Director" },
      craft: "BRANDING · DESIGN · MARKETING",
      photo: "assets/team/gohary-beanbag.webp",
      bio: {
        ar: "سينيور جرافيك ديزاينر بخبرة أكتر من ٦ سنين، واشتغل من ٢٠٢٠ مع أكتر من ١٠٠ براند في مصر والسعودية. بيجمع بين التصميم وعقلية الماركتنج: هوية بصرية، حملات سوشيال، ديجيتال ماركتنج، مونتاج وموشن جرافيك للبيزنس في مصر والخليج.",
        en: "Senior graphic designer with 6+ years of experience, working with 100+ brands across Egypt and Saudi Arabia since 2020. He pairs design with a marketing mindset: visual identity, social campaigns, digital marketing, video editing and motion graphics for businesses in Egypt and the GCC.",
      },
      stats: [
        { v: 6, s: "+", l: { ar: "سنين خبرة", en: "years of experience" } },
        { v: 100, s: "+", l: { ar: "براند في مصر والسعودية", en: "brands in Egypt & Saudi Arabia" } },
        { v: 1000, s: "+", l: { ar: "مشروع اتسلّم", en: "projects delivered" } },
        { v: 2, s: "", l: { ar: "سوقين: مصر والخليج", en: "markets: Egypt & the GCC" } },
      ],
      skills: ["Brand Identity", "Logo Design", "Packaging", "Art Direction", "Social Campaigns", "Digital Marketing", "Motion Graphics", "Video Editing", "Personal Branding"],
      timeline: [
        { y: { ar: "٢٠٢٠ — دلوقتي", en: "2020 — now" }, t: { ar: "جرافيك ديزاينر فريلانس", en: "Freelance graphic designer" }, d: { ar: "براندنج وحملات وكرييتيف دايركشن لأكتر من ١٠٠ براند.", en: "Branding, campaigns and creative direction for 100+ brands." } },
        { y: { ar: "٢٠٢٠–٢٠٢٢ / ٢٠٢٤–٢٠٢٦", en: "2020–2022 / 2024–2026" }, t: { ar: "جرافيك ديزاينر · Black Hole", en: "Graphic designer · Black Hole" }, d: { ar: "أصول البراند وحملات السوشيال والمواد التسويقية.", en: "Brand assets, social campaigns and marketing materials." } },
        { y: { ar: "٢٠٢٠ — ٢٠٢٤", en: "2020 — 2024" }, t: { ar: "مؤسس وكرييتيف ليد · Icon Anime Events", en: "Founder & creative lead · Icon Anime Events" }, d: { ar: "اتجاه البراند والفيجوالز الترويجية للإيفنتات.", en: "Brand direction and promotional visuals for events." } },
      ],
      links: [
        { n: { ar: "الموقع", en: "Website" }, u: "https://www.gohary.online" },
        { n: "Behance", u: "https://www.behance.net/ahmedelgohary20" },
        { n: "Instagram", u: "https://www.instagram.com/ahmed_d_gohary/" },
        { n: "LinkedIn", u: "https://www.linkedin.com/in/ahmed-elgohary-239434237/" },
        { n: "WhatsApp", u: "https://wa.me/201005242871" },
      ],
    },
  ],
};
