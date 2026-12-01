// ============================================================
//  OBELISK — كل بيانات الموقع هنا (أسعار، باقات، شغل، فريق)
//  عدّل الأرقام والنصوص من الملف ده بس، والموقع يتحدّث لوحده.
// ============================================================

const MAWARDY_VIDEO = "https://raw.githubusercontent.com/mmawardy/mawardy-portfolio/main/assets/video/";
const GOHARY_VIDEO = "https://gohary.online/assets/";

window.OB = {
  // رقم الواتساب اللي بيستقبل الطلبات (من غير +)
  whatsapp: "201065295984",

  // خصم الباكدج المخصص: بيتفعّل لما العميل يختار عدد قطع >= min
  discount: { min: 20, percent: 10 },

  // ---------------- الخدمات الفردية (من PDF الأسعار) ----------------
  services: [
    {
      group: "الهوية", en: "IDENTITY", motif: "eye",
      items: [
        { id: "logo", name: "تصميم لوجو", note: "السعر لكل لوجو", price: 7000 },
        { id: "identity", name: "تصميم هوية بصرية", note: "السعر لكل مشروع", price: 20000, from: true },
      ],
    },
    {
      group: "الويب والتطبيقات", en: "WEB & APPS", motif: "obelisk",
      items: [
        { id: "website", name: "ويب سايت", note: "السعر لكل مشروع", price: 20000, from: true },
        { id: "app", name: "أبلكيشن", note: "السعر لكل مشروع", price: 50000, from: true },
      ],
    },
    {
      group: "السوشيال ميديا والفيديو", en: "SOCIAL & VIDEO", motif: "lotus",
      items: [
        { id: "reel", name: "إنتاج ريل", note: "لحد دقيقة واحدة", price: 1000 },
        { id: "motion", name: "موشن جرافيك", note: "لحد دقيقة واحدة", price: 1000 },
        { id: "post", name: "تصميم بوست / كاروسيل", note: "السعر لكل بوست", price: 1000 },
      ],
    },
    {
      group: "يوتيوب", en: "YOUTUBE", motif: "sun",
      items: [
        { id: "yt", name: "مونتاج فيديو يوتيوب", note: "لحد ١٠ دقايق", price: 3000 },
        { id: "thumb", name: "تصميم ثمبنيل يوتيوب", note: "السعر لكل صورة", price: 1000 },
      ],
    },
  ],

  // ---------------- الباقات ----------------
  packages: {
    content: {
      title: "باقات المحتوى", en: "CONTENT PACKAGES",
      sub: "اختار حجم الباقة، ونظبط نوع المحتوى وإيقاع النشر على احتياج البراند.",
      note: "إجمالي القطع ثابت في كل باقة. بنظبط توزيعها بين البوستات والريلز والستوريز، وبنحدد أيام النشر حسب خطة البراند.",
      list: [
        { name: "Start", price: 15000, pieces: 30, lines: ["٣٠ قطعة محتوى", "١٥ ريل + ١٥ بوست", "توزيع مقترح للقطع داخل الباقة"], tone: "cream" },
        { name: "Double", price: 25000, pieces: 60, lines: ["٦٠ قطعة محتوى", "٣٠ ريل + ٣٠ بوست", "توزيع مقترح للقطع داخل الباقة"], tone: "pink", hot: true },
        { name: "Quadro", price: 45000, pieces: 120, lines: ["١٢٠ قطعة محتوى في الشهر", "مزيج من البوستات والريلز والستوريز", "حسب احتياج البراند"], tone: "orange" },
      ],
    },
    youtube: {
      title: "باقات اليوتيوبرز", en: "YOUTUBE PACKAGES",
      sub: "مونتاج الفيديوهات وتصميم الصور المصغّرة للقناة.",
      note: "كل فيديو مع الثمبنيل بتاعه. مدة كل فيديو بعد المونتاج لحد ١٠ دقايق.",
      list: [
        { name: "Launch", price: 12000, videos: 4, lines: ["مونتاج ٤ فيديو", "٤ ثمبنيل يوتيوب", "لحد ١٠ دقايق لكل فيديو"], tone: "cream" },
        { name: "Creator", price: 20000, videos: 8, lines: ["مونتاج ٨ فيديو", "٨ ثمبنيل يوتيوب", "لحد ١٠ دقايق لكل فيديو"], tone: "pink", hot: true },
        { name: "Studio", price: 35000, videos: 16, lines: ["مونتاج ١٦ فيديو", "١٦ ثمبنيل يوتيوب", "لحد ١٠ دقايق لكل فيديو"], tone: "orange" },
      ],
    },
  },

  // ---------------- الشغل المختار (أفقي) ----------------
  featured: [
    { t: "عوادة سنتر", s: "حملة بلاك نوفمبر · ريلز", by: "m", img: "assets/work/m/awada-black-november.jpg", video: MAWARDY_VIDEO + "awada-black-november.mp4", tall: true },
    { t: "الحوراء", s: "هوية بصرية وتغليف", by: "g", img: "assets/work/g/al-hawra-identity-01.webp" },
    { t: "dahabe · Saeed Jewelry", s: "فيلم منتج سينمائي بالـ AI", by: "m", img: "assets/work/m/dahabe-cinematic-bracelet.jpg", video: MAWARDY_VIDEO + "dahabe-cinematic-bracelet.mp4", tall: true },
    { t: "بيت النحل صيام", s: "هوية بصرية", by: "g", img: "assets/work/g/brand-beit-al-nahl-1.webp" },
    { t: "تطبيق مواردي", s: "إعلان موشن لإطلاق التطبيق", by: "m", img: "assets/work/m/mawardy-app.jpg", video: MAWARDY_VIDEO + "MAWARDY-Ad-Motion-v5.mp4", tall: true },
    { t: "فيه شفاء", s: "هوية بصرية", by: "g", img: "assets/work/g/brand-fihi-shefaa-1.webp" },
    { t: "The Latin District", s: "عقارات · العلمين الجديدة", by: "m", img: "assets/work/m/v58.jpg", video: MAWARDY_VIDEO + "v58.mp4", tall: true },
    { t: "راينو للأثاث", s: "موشن · بيع الفايدة", by: "g", img: "assets/work/g/personal-cover-6.webp", video: GOHARY_VIDEO + "personal-motion-3.mp4" },
    { t: "جامعة الوتد", s: "حملة إعلانية", by: "m", img: "assets/work/m/watad-promo.jpg", video: MAWARDY_VIDEO + "watad-promo.mp4", tall: true },
    { t: "ناسونوف", s: "إطلاق في السعودية · موشن", by: "g", img: "assets/work/g/nasonov-saudi-launch-cover.webp", video: GOHARY_VIDEO + "nasonov-saudi-launch.mp4" },
  ],

  // ---------------- جدار الشغل (بفلاتر) ----------------
  wall: [
    { cat: "reels", t: "عوادة · نزول الأسعار", by: "m", img: "assets/work/m/awada-prices.jpg", video: MAWARDY_VIDEO + "awada-prices.mp4" },
    { cat: "social", t: "360 Nutrition", by: "g", img: "assets/work/g/social-360-nutrition-1.webp" },
    { cat: "reels", t: "عوادة · +٢٠٠ هدية", by: "m", img: "assets/work/m/awada-gifts.jpg", video: MAWARDY_VIDEO + "awada-gifts.mp4" },
    { cat: "identity", t: "جدو مسعد", by: "g", img: "assets/work/g/brand-gedo-mosad-1.webp", wide: true },
    { cat: "social", t: "Applied Nutrition", by: "g", img: "assets/work/g/social-applied-nutrition-1.webp" },
    { cat: "motion", t: "مواردي · السوق كله في مكان", by: "m", img: "assets/work/m/mawardy-asking.jpg", video: MAWARDY_VIDEO + "MAWARDY-Ad-v8.mp4" },
    { cat: "reels", t: "Palm Hills · إطلاق جديد", by: "m", img: "assets/work/m/v28.jpg", video: MAWARDY_VIDEO + "v28.mp4" },
    { cat: "social", t: "د. أشرف مهدي", by: "g", img: "assets/work/g/social-dr-ashraf-1.webp" },
    { cat: "motion", t: "بيت النحل · لو النحل اختفى", by: "g", img: "assets/work/g/beit-bees-disappeared-cover.webp", video: GOHARY_VIDEO + "beit-bees-disappeared.mp4", wide: true },
    { cat: "reels", t: "Heavyweight Boxing", by: "m", img: "assets/work/m/v40.jpg", video: MAWARDY_VIDEO + "v40.mp4" },
    { cat: "social", t: "انسجام العقارية", by: "g", img: "assets/work/g/social-ensijam-real-state-1.webp" },
    { cat: "reels", t: "Fast Pain Relief", by: "m", img: "assets/work/m/v56.jpg", video: MAWARDY_VIDEO + "v56.mp4" },
    { cat: "identity", t: "نافع", by: "g", img: "assets/work/g/brand-nafe3-1.webp" },
    { cat: "motion", t: "Vinut Juice", by: "m", img: "assets/work/m/v06.jpg", video: MAWARDY_VIDEO + "v06.mp4" },
    { cat: "social", t: "هاوس أوف سابلمنتس", by: "g", img: "assets/work/g/social-house-of-supplments-1.webp" },
    { cat: "reels", t: "براندك يستاهل يتشاف", by: "m", img: "assets/work/m/mawardy-w-brand.jpg", video: MAWARDY_VIDEO + "mawardy-w-brand.mp4" },
    { cat: "identity", t: "شمسات", by: "g", img: "assets/work/g/brand-shamsat-1.webp", wide: true },
    { cat: "reels", t: "Travel Positively", by: "m", img: "assets/work/m/v08.jpg", video: MAWARDY_VIDEO + "v08.mp4" },
    { cat: "social", t: "جدو مسعد · سوشيال", by: "g", img: "assets/work/g/social-gedo-mosad-1.webp" },
    { cat: "motion", t: "ريندر بيتحرك", by: "m", img: "assets/work/m/mawardy-x-eng-render.jpg", video: MAWARDY_VIDEO + "mawardy-x-eng-render.mp4" },
    { cat: "social", t: "Smart Center", by: "g", img: "assets/work/g/social-smart-center-1.webp" },
    { cat: "reels", t: "Dream Preschool", by: "m", img: "assets/work/m/v16.jpg", video: MAWARDY_VIDEO + "v16.mp4" },
    { cat: "motion", t: "ناسونوف · جسر الشمع", by: "g", img: "assets/work/g/nasonov-wax-bridge-cover.webp", video: GOHARY_VIDEO + "nasonov-wax-bridge.mp4", wide: true },
    { cat: "social", t: "Muscle Store", by: "g", img: "assets/work/g/social-muscle-store-1.webp" },
  ],

  // ---------------- العملاء ----------------
  clients: [
    "02-Bee-One", "03-Beit-Al-Nahl-Siam", "04-Areen-Supplements", "11-Feeh-Shefaa", "12-360-Nutrition",
    "13-Applied-Nutrition", "16-Ensajam-Real-Estate", "17-Rhino-Furniture", "18-House-of-Supplements",
    "19-R-Symbol", "28-Dr-Fathy-Elwardy", "29-Roja", "33-NEVO", "34-F-Monogram", "35-Falk-Art-Space", "36-Icon",
  ],

  // ---------------- الفريق ----------------
  team: [
    {
      id: "mawardy",
      name: "محمد المواردي", en: "Mohamed Almawardy",
      role: "Co-Founder · فيديو وموشن وتطوير",
      roleEn: "VIDEO · MOTION · DEVELOPMENT",
      photo: "assets/team/mohamed.webp",
      bio: "فيديو إديتور وموشن ديزاينر بخبرة ٨ سنين في الفيديو القصير للبراندات والبيزنس المحلي: ريلز، إعلانات، فيديوهات توكينج هيد بإيقاع سريع، موشن جرافيك، ساوند ديزاين، فويس أوفر وفيديو منتجات بالذكاء الاصطناعي. وكمان بيبني مواقع وتطبيقات، منها لعبة على Google Play عدّت ١٠٠ ألف تنزيل.",
      stats: [
        { v: 8, s: "", l: "سنين خبرة" },
        { v: 180, s: "+", l: "فيديو في البورتفوليو" },
        { v: 100, s: "K+", l: "تنزيل للعبة واحدة" },
        { v: 8, s: "", l: "قطاعات من العقارات للطب" },
      ],
      skills: ["Premiere Pro", "After Effects", "Remotion", "FFmpeg", "ElevenLabs", "Kling AI", "موشن جرافيك", "ساوند ديزاين", "فيديو بالـ AI", "مواقع وتطبيقات"],
      timeline: [
        { y: "٢٠٢٥ — الآن", t: "مؤسس MAWARDY Studio", d: "+١٢٠ ريل لسلسلة محتوى لـ ٨ قطاعات، حملة بلاك نوفمبر لعوادة سنتر، وفيلم منتج سينمائي لـ dahabe." },
        { y: "٢٠١٨ — ٢٠٢٤", t: "فيديو إديتور وموشن ديزاينر فريلانس", d: "إعلانات وريلز وفيديوهات طويلة لعقارات، طب، رياضة، سفر، تعليم، تجزئة وأثاث." },
        { y: "أبلكيشنز ومواقع", t: "Guess The Football Player · MAWARDY · TOT", d: "+١٠٠ ألف تنزيل و+٢٤٠٠ تقييم، منصة بيع وشراء، و٤ مواقع منشورة." },
      ],
      links: [
        { n: "الموقع", u: "https://www.mawardy.space" },
        { n: "Behance", u: "https://www.behance.net/mohamedalmawar" },
        { n: "Instagram", u: "https://www.instagram.com/justmo222" },
        { n: "WhatsApp", u: "https://wa.me/201065295984" },
      ],
    },
    {
      id: "gohary",
      name: "أحمد الجوهري", en: "Ahmed Elgohary",
      role: "Co-Founder · هوية وتصميم وماركتنج",
      roleEn: "BRANDING · DESIGN · MARKETING",
      photo: "assets/team/gohary.webp",
      bio: "سينيور جرافيك ديزاينر بخبرة +٦ سنين، اشتغل مع أكتر من ١٠٠ براند في مصر والسعودية من ٢٠٢٠. بيجمع بين التصميم وعقلية الماركتنج: هوية بصرية، حملات سوشيال، ديجيتال ماركتنج، مونتاج وموشن جرافيك للبيزنس في مصر والخليج.",
      stats: [
        { v: 6, s: "+", l: "سنين خبرة" },
        { v: 100, s: "+", l: "براند في مصر والسعودية" },
        { v: 83, s: "", l: "مشروع في البورتفوليو" },
        { v: 2, s: "", l: "سوق: مصر والخليج" },
      ],
      skills: ["Brand Identity", "Logo Design", "Packaging", "Art Direction", "Social Campaigns", "Digital Marketing", "Motion Graphics", "Video Editing", "Personal Branding"],
      timeline: [
        { y: "٢٠٢٠ — الآن", t: "جرافيك ديزاينر فريلانس", d: "براندنج وحملات وكرييتيف دايركشن لأكتر من ١٠٠ براند." },
        { y: "٢٠٢٠–٢٠٢٢ / ٢٠٢٤–٢٠٢٦", t: "جرافيك ديزاينر · Black Hole", d: "أصول البراند وحملات السوشيال والمواد التسويقية." },
        { y: "٢٠٢٠ — ٢٠٢٤", t: "مؤسس وكرييتيف ليد · Icon Anime Events", d: "اتجاه البراند والفيجوالز الترويجية للإيفنتات." },
      ],
      links: [
        { n: "الموقع", u: "https://www.gohary.online" },
        { n: "Behance", u: "https://www.behance.net/ahmedelgohary20" },
        { n: "Instagram", u: "https://www.instagram.com/ahmed_d_gohary/" },
        { n: "LinkedIn", u: "https://www.linkedin.com/in/ahmed-elgohary-239434237/" },
        { n: "WhatsApp", u: "https://wa.me/201005242871" },
      ],
    },
  ],
};
