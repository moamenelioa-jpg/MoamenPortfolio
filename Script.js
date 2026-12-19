// Arabic is the source language; English is applied without replacing page structure.
const translations = {
  'تخطى إلى المحتوى': 'Skip to content',
  'عنّي': 'About', 'مجالات الخبرة': 'Expertise', 'أعمال BIM': 'BIM work', 'الأعمال': 'Projects', 'لنتواصل': 'Get in touch',
  'هندسة كهربائية   /   BIM': 'ELECTRICAL ENGINEERING / BIM',
  'أفكار هندسية': 'Engineering ideas', 'تأخذ شكلها': 'shaped into', 'على أرض الواقع': 'reality',
  'أنا مؤمن عبدالله عليوة، مهندس كهرباء أعمل على تصميم وتنسيق الأنظمة الكهربائية وتحويل المخططات إلى حلول واضحة قابلة للتنفيذ.': 'I’m Moamen Abdullah Eliwa, an electrical engineer working on the design and coordination of electrical systems, turning plans into clear, buildable solutions.',
  'استكشف أعمالي': 'Explore my work', 'تحميل السيرة الذاتية': 'Download CV', 'من الفكرة إلى التنفيذ': 'From concept to construction', 'تصميم مدروس. تفاصيل دقيقة.': 'Thoughtful design. Precise details.', 'اكتشف المزيد': 'Discover more',
  '/ مجالات الخبرة': '/ EXPERTISE', 'مهارات مترابطة.': 'Connected skills.', 'رؤية أشمل.': 'A wider perspective.', 'من توزيع الطاقة إلى الأنظمة الذكية، مجموعة من المهارات التي تخدم المشروع ككل.': 'From power distribution to intelligent systems, a range of skills serving the project as a whole.',
  'النمذجة والتنسيق': 'Modeling & coordination', 'نمذجة الأنظمة الكهربائية وتنسيق المسارات مع التخصصات الأخرى ومراجعة التعارضات.': 'Modeling electrical systems, coordinating routes with other disciplines, and reviewing clashes.',
  'القوى والتوزيع الكهربائي': 'Electrical power & distribution', 'مخططات القوى، توزيع الأحمال، اللوحات الكهربائية ومخططات الخط الواحد.': 'Power layouts, load distribution, electrical panels, and single-line diagrams.',
  'الإضاءة': 'Lighting', 'توزيع وحدات الإضاءة وتحليل مستويات الإضاءة وإعداد المخططات.': 'Lighting layouts, illumination analysis, and drawing preparation.',
  'التيار الخفيف والاتصالات': 'ELV & communications', 'أنظمة البيانات والاتصالات، المراقبة، التحكم في الدخول والنداء العام.': 'Data and communications, CCTV, access control, and public address systems.',
  'أنظمة السلامة': 'Life safety systems', 'توزيع أجهزة نظام إنذار الحريق وإعداد المخططات المرتبطة به.': 'Fire alarm device layouts and associated drawings.',
  'التحليل والوثائق الفنية': 'Analysis & technical documentation', 'تحليل الشبكات الكهربائية وإعداد المخططات التنفيذية وجداول الكميات.': 'Electrical network analysis, shop drawings, and bills of quantities.',
  '/ نمذجة وتنسيق': '/ MODELING & COORDINATION', 'الأعمال الكهربائية': 'Electrical work', 'بتقنية BIM.': 'with BIM.',
  'من نمذجة الإضاءة والقوى ومسارات الكابلات في Revit إلى مراجعة النموذج والتعارضات باستخدام Navisworks.': 'From modeling lighting, power, and cable routes in Revit to reviewing models and clashes in Navisworks.',
  'نموذج أدق. تنسيق أوضح.': 'More precise models. Clearer coordination.', 'نماذج ومخططات كهربائية مرتبطة بسياق المبنى، تدعم مراجعة المسارات والتنسيق بين التخصصات قبل التنفيذ.': 'Electrical models and drawings grounded in the building context support route review and coordination between disciplines before construction.',
  'النمذجة': 'Modeling', 'التنسيق': 'Coordination', 'مراجعة التعارضات': 'Clash review', 'النمذجة الكهربائية': 'Electrical modeling', 'نماذج من أعمال الإضاءة والقوى ومسارات الكابلات.': 'Examples of lighting, power, and cable routing work.',
  'نموذج الإضاءة': 'Lighting model', 'توزيع وحدات الإضاءة ودوائرها على مخطط السقف.': 'Lighting fixtures and circuits laid out on a reflected ceiling plan.',
  'نموذج القوى': 'Power model', 'توزيع المخارج الكهربائية وإظهار توصيلاتها على المخطط.': 'Electrical outlets and their connections shown on plan.',
  'مسارات الكابلات': 'Cable routing', 'نمذجة مسارات مجاري الكابلات وتوضيح أبعادها.': 'Modeling cable trunking routes and documenting their dimensions.',
  'التنسيق ومراجعة التعارضات': 'Coordination & clash review', 'مراجعة النموذج وتجميع ملاحظات التنسيق في تقارير واضحة.': 'Reviewing models and documenting coordination findings in clear reports.',
  'مراجعة نموذج المبنى': 'Building model review', 'استعراض نموذج المشروع في بيئة تنسيق ثلاثية الأبعاد.': 'Reviewing the project model in a 3D coordination environment.',
  'تنسيق الأنظمة': 'Systems coordination', 'مراجعة مواقع العناصر الكهربائية ومساراتها ضمن النموذج.': 'Reviewing electrical element locations and routes within the model.',
  'تقارير التعارضات': 'Clash reports', 'توثيق التعارضات ومواقعها والعناصر المرتبطة بها لمراجعتها.': 'Documenting clashes, locations, and associated elements for review.',
  'مهتم بالتعاون في مشروع كهربائي يعتمد على BIM؟': 'Interested in collaborating on an electrical BIM project?', 'تواصل معي': 'Get in touch',
  '/ أعمال مختارة': '/ SELECTED WORK', 'التفاصيل تصنع': 'The details', 'الفرق.': 'make the difference.', 'نماذج من مجالات العمل، من التنسيق والنمذجة إلى المخططات الكهربائية وأنظمة التيار الخفيف.': 'Selected work spanning coordination, modeling, electrical drawings, and ELV systems.',
  'نموذج ثلاثي الأبعاد': '3D model', 'التنسيق وكشف التعارضات': 'Coordination & clash detection', 'تنسيق مسارات الأنظمة الكهربائية مع باقي التخصصات ضمن نموذج مشترك.': 'Coordinating electrical system routes with other disciplines in a shared model.',
  'مخططات كهربائية': 'Electrical drawings', 'القوى والتوزيع': 'Power & distribution', 'نماذج من مخططات القوى وتوزيع الأنظمة الكهربائية.': 'Examples of power layouts and electrical distribution drawings.',
  'مخططات إضاءة': 'Lighting drawings', 'تصميم الإضاءة': 'Lighting design', 'توزيع وحدات الإضاءة وإعداد المخططات الخاصة بها.': 'Lighting fixture layouts and associated drawings.',
  'إنذار الحريق': 'Fire alarm', 'مخطط يوضح توزيع أجهزة ومسارات نظام إنذار الحريق.': 'A drawing showing fire alarm device locations and routes.',
  'التيار الخفيف': 'ELV systems', 'البيانات والاتصالات': 'Data & communications', 'مخططات أنظمة البيانات والاتصالات ضمن المشروع.': 'Data and communications system drawings for the project.',
  'المزيد من التفاصيل': 'MORE DETAILS', 'استعرض نموذج المشروع الكامل': 'Explore the project presentation', 'ملف عرض لمشروع مستشفى الطوارئ.': 'A presentation of the Emergency Hospital project.', 'فتح ملف المشروع': 'Open project file',
  '/ تواصل معي': '/ GET IN TOUCH', 'لنبنِ شيئاً': 'Let’s build', 'متقناً معاً.': 'something thoughtful.', 'هل لديك مشروع أو فرصة للتعاون؟ يسعدني أن أسمع منك.': 'Have a project or an opportunity to collaborate? I’d be happy to hear from you.',
  'تواصل مهنياً': 'Connect professionally', 'تواصل مباشرة': 'Get in touch directly', 'المزيد عن خبرتي': 'More about my experience', 'السيرة الذاتية': 'Curriculum vitae',
  '© 2026 مؤمن عليوة. جميع الحقوق محفوظة.': '© 2026 Moamen Eliwa. All rights reserved.', 'العودة للأعلى ↑': 'Back to top ↑', 'العودة للرئيسية ↑': 'Back to home ↑',
  '/ عنّي': '/ ABOUT', 'أهلاً، أنا': 'Hello, I’m', 'مؤمن عليوة.': 'Moamen Eliwa.',
  'أجمع بين التصميم الكهربائي والنمذجة والتنسيق لتقديم صورة أوضح للمشروع في كل مرحلة.': 'I bring together electrical design, modeling, and coordination to give teams a clearer picture at every stage of a project.',
  'أعمل على الأنظمة الكهربائية وأنظمة التيار الخفيف، من المخططات والحسابات إلى نماذج BIM والتنسيق بين التخصصات. أهتم بوضوح المخرجات ودقة التفاصيل لدعم فرق المشروع أثناء التنفيذ.': 'I work on electrical and ELV systems, from drawings and calculations to BIM models and multidisciplinary coordination. I focus on clear deliverables and precise details that support project teams during construction.',
  'تشمل أعمالي نمذجة الإضاءة والقوى ومسارات الكابلات باستخدام Revit، ومراجعة النماذج والتعارضات باستخدام Navisworks.': 'My work includes modeling lighting, power, and cable routes in Revit, and reviewing models and clashes in Navisworks.',
  'استكشف أعمال BIM': 'Explore BIM work', 'مؤمن عبدالله عليوة': 'Moamen Abdullah Eliwa', 'لنتحدث عن مشروعك.': 'Let’s discuss your project.',
  'مؤمن عليوة - الصفحة الرئيسية': 'Moamen Eliwa - home', 'التنقل الرئيسي': 'Main navigation', 'مراحل العمل': 'Workflow stages',
  'نموذج لتنسيق مسارات الأنظمة داخل المبنى': 'A coordinated model of building system routes',
  'فتح صورة نموذج الإضاءة في Revit بالحجم الكامل': 'Open full-size Revit lighting model', 'مخطط إضاءة كهربائي داخل Revit': 'Electrical lighting plan in Revit',
  'فتح صورة نموذج القوى في Revit بالحجم الكامل': 'Open full-size Revit power model', 'مخطط قوى ومخارج كهربائية داخل Revit': 'Power and electrical outlet plan in Revit',
  'فتح صورة مسارات الكابلات في Revit بالحجم الكامل': 'Open full-size Revit cable routing image', 'مسار مجرى كابلات كهربائية داخل Revit': 'Cable trunking route in Revit',
  'فتح صورة نموذج المبنى في Navisworks بالحجم الكامل': 'Open full-size Navisworks building model', 'نموذج مبنى ثلاثي الأبعاد في Navisworks': '3D building model in Navisworks',
  'فتح صورة تنسيق الأنظمة في Navisworks بالحجم الكامل': 'Open full-size Navisworks systems coordination image', 'عرض ثلاثي الأبعاد للأنظمة داخل Navisworks': '3D view of systems in Navisworks',
  'فتح صورة تقرير التعارضات في Navisworks بالحجم الكامل': 'Open full-size Navisworks clash report', 'تقرير تعارضات من Navisworks يوضح العناصر ومواقعها': 'Navisworks clash report showing elements and locations',
  'نموذج تنسيق الأنظمة في BIM': 'BIM systems coordination model', 'مخطط توزيع القوى الكهربائية': 'Electrical power distribution drawing', 'مخطط نظام الإضاءة': 'Lighting system drawing', 'مخطط نظام إنذار الحريق': 'Fire alarm system drawing', 'مخطط شبكة البيانات والاتصالات': 'Data and communications network drawing',
  'الصورة الرسمية للمهندس مؤمن عبدالله عليوة': 'Official portrait of engineer Moamen Abdullah Eliwa'
};

// Résumé-based About page content.
Object.assign(translations, {
  'مهندس كهرباء أجمع بين التصميم والتنفيذ والاختبار والتشغيل، مع اهتمام بالتنسيق والدقة في كل مرحلة من المشروع.': 'I am an electrical engineer bringing together design, site execution, testing, and commissioning, with a focus on coordination and precision at every stage.',
  'تمتد خبرتي من إعداد المخططات وحسابات الأحمال إلى تنفيذ أنظمة القوى والتيار الخفيف في الموقع، ومراجعة إجراءات الاختبار والتنسيق بين فرق المشروع لدعم التسليم.': 'My experience spans drawings and load calculations, site execution of power and ELV systems, testing procedure reviews, and coordination between project teams to support handover.',
  'أستخدم Revit وNavisworks في النمذجة والتنسيق، إلى جانب AutoCAD وDIALux وEcodial في إعداد المخططات والتصميم الكهربائي.': 'I use Revit and Navisworks for modeling and coordination, alongside AutoCAD, DIALux, and Ecodial for drawings and electrical design.',
  'حلول التيار الخفيف والعطاءات': 'ELV solutions & tendering',
  'إعداد العروض الفنية وتقديرات التكاليف وجداول الكميات، ومراجعة متطلبات العملاء وعروض الموردين لأنظمة التيار الخفيف والأنظمة السمعية والبصرية.': 'Preparing technical proposals, cost estimates, and bills of quantities, and reviewing client requirements and supplier quotations for ELV and audiovisual systems.',
  'فاست فيجن · عمل حر': 'Fast Vision · Freelance',
  'أوراسكوم للإنشاءات · مشروع فندق بورتولونا، رأس الحكمة': 'Orascom Construction · Portaluna Hotel project, Ras El Hekma',
  'جامعة الأزهر · 2023': 'Al-Azhar University · 2023',
  '/ خبرتي': '/ EXPERIENCE', 'من المخطط': 'From drawings', 'إلى التشغيل.': 'to commissioning.',
  'خبرة تشمل المكتب الفني والتنفيذ بالموقع واختبارات الأنظمة الكهربائية.': 'Experience across technical office work, site execution, and electrical systems testing.',
  'الاختبار والتشغيل': 'Testing & commissioning',
  'أعمال اختبار وتشغيل لأنظمة توزيع القوى ولوحات الجهد المنخفض والجهد المتوسط ووحدات RMU، مع مراجعة واجهات إنذار الحريق وأنظمة إدارة المباني.': 'Testing and commissioning work on power distribution, LV and MV switchgear, and RMUs, including review of fire alarm and building management system interfaces.',
  'مشروع فندق بورتولونا، رأس الحكمة': 'Portaluna Hotel project, Ras El Hekma',
  'التنفيذ الكهربائي بالموقع': 'Electrical site execution',
  'الإشراف على تركيب الأنظمة الكهربائية والتيار الخفيف، بما يشمل الإضاءة والقوى والتأريض وإنذار الحريق ونداء التمريض وشبكات البيانات.': 'Supervision of electrical and ELV installations, including lighting, power, grounding, fire alarm, nurse call, and data networks.',
  'مستشفى العين السخنة للطوارئ': 'Ain Sokhna Emergency Hospital',
  'المكتب الفني والتوثيق': 'Technical office & documentation',
  'إعداد مخططات التنفيذ والمخططات النهائية وحسابات الأحمال ومقاسات الكابلات وهبوط الجهد، والمساهمة في حصر الكميات والتنسيق مع فرق الموقع.': 'Preparing shop and as-built drawings, load calculations, cable sizing, and voltage drop analysis, while supporting quantity takeoffs and site coordination.',
  'دلتا للمقاولات': 'Delta for Construction', '/ التعليم': '/ EDUCATION',
  'بكالوريوس هندسة القوى والآلات الكهربائية': 'B.Sc. in Electrical Power and Machines Engineering', 'جامعة الأزهر': 'Al-Azhar University'
});

Object.assign(translations, { 'طباعة معرض الأعمال': 'Print portfolio', 'نسخة للطباعة أو الحفظ': 'Print or save a copy' });

// Illustrative skill photographs and their accessible descriptions.
Object.assign(translations, {
  'صور توضيحية من': 'Illustrative photos from',
  'مهندس يراجع تصاميم مبنى على شاشتي حاسوب': 'An engineer reviewing building designs on two computer screens',
  'فني يعمل على قواطع لوحة كهربائية': 'A technician working on circuit breakers in an electrical panel',
  'وحدات إضاءة حديثة في سقف مساحة عمل': 'Modern ceiling lighting in a workspace',
  'كابلات شبكة متصلة بمعدات الاتصالات': 'Network cables connected to communications equipment',
  'نقطة إنذار حريق حمراء مثبتة على الحائط': 'A red fire alarm call point mounted on a wall',
  'مخطط فني وقلم على مكتب': 'A technical drawing and pencil on a desk'
});

const translatedNodes = [];
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
while (walker.nextNode()) {
  const node = walker.currentNode;
  const original = node.nodeValue;
  const key = original.trim();
  if (Object.hasOwn(translations, key)) {
    const leading = original.match(/^\s*/)[0];
    const trailing = original.match(/\s*$/)[0];
    translatedNodes.push({ node, ar: original, en: leading + translations[key] + trailing });
  }
}
const translatedAttributes = [];
document.querySelectorAll('[alt], [aria-label]').forEach(element => {
  for (const name of ['alt', 'aria-label']) {
    const value = element.getAttribute(name);
    if (value && Object.hasOwn(translations, value)) translatedAttributes.push({ element, name, ar: value, en: translations[value] });
  }
});
const toggle = document.querySelector('.language-toggle');
let language = 'ar';
try { if (localStorage.getItem('portfolio-language') === 'en') language = 'en'; } catch (_) { /* Arabic remains available when storage is disabled. */ }
function applyLanguage(next) {
  language = next;
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  translatedNodes.forEach(item => { item.node.nodeValue = item[language]; });
  translatedAttributes.forEach(item => item.element.setAttribute(item.name, item[language]));
  const about = location.pathname.toLowerCase().endsWith('/about.html');
  document.title = language === 'en' ? (about ? 'About | Moamen Eliwa' : 'Moamen Eliwa | Electrical & BIM Engineer') : (about ? 'عنّي | مؤمن عليوة' : 'مؤمن عليوة | مهندس كهرباء و BIM');
  if (toggle) {
    toggle.textContent = language === 'ar' ? 'English' : 'العربية';
    toggle.setAttribute('aria-label', language === 'ar' ? 'Switch language to English' : 'التبديل إلى اللغة العربية');
    toggle.hidden = false;
  }
  try { localStorage.setItem('portfolio-language', language); } catch (_) { /* The current page still switches without storage. */ }
}
if (toggle) toggle.addEventListener('click', () => applyLanguage(language === 'ar' ? 'en' : 'ar'));
applyLanguage(language);

// Keep image links functional as ordinary links when dialogs are unavailable.
const galleryLinks = [...document.querySelectorAll('.bim-gallery .bim-image, .project-grid .project-image')];
if (galleryLinks.length && typeof HTMLDialogElement !== 'undefined' && typeof HTMLDialogElement.prototype.showModal === 'function') {
  const viewer = document.createElement('dialog');
  viewer.className = 'work-viewer';
  viewer.setAttribute('aria-labelledby', 'viewer-title');
  viewer.innerHTML = '<div class="viewer-head"><span class="viewer-count"></span><button class="viewer-close" type="button">×</button></div><img class="viewer-image" alt=""><div class="viewer-details"><div aria-live="polite"><h2 id="viewer-title"></h2><p class="viewer-description"></p></div><div class="viewer-controls"><button class="viewer-step viewer-previous" type="button"></button><button class="viewer-step viewer-next" type="button"></button><a class="viewer-original" target="_blank" rel="noopener"></a></div></div>';
  document.body.append(viewer);
  const viewerImage = viewer.querySelector('.viewer-image');
  const viewerTitle = viewer.querySelector('#viewer-title');
  const viewerDescription = viewer.querySelector('.viewer-description');
  const viewerCount = viewer.querySelector('.viewer-count');
  const closeButton = viewer.querySelector('.viewer-close');
  const previousButton = viewer.querySelector('.viewer-previous');
  const nextButton = viewer.querySelector('.viewer-next');
  const originalLink = viewer.querySelector('.viewer-original');
  let currentGroup = [];
  let currentIndex = 0;
  let returnFocus = null;
  function renderViewer() {
    const link = currentGroup[currentIndex];
    const card = link.closest('article');
    const sourceImage = link.querySelector('img');
    viewerImage.src = link.href;
    viewerImage.alt = sourceImage.alt;
    viewerTitle.textContent = card.querySelector('h3, h4').textContent;
    viewerDescription.textContent = card.querySelector('p').textContent;
    viewerCount.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(currentGroup.length).padStart(2, '0')}`;
    const english = document.documentElement.lang === 'en';
    closeButton.setAttribute('aria-label', english ? 'Close image viewer' : 'إغلاق عارض الصور');
    previousButton.textContent = english ? 'Previous' : 'السابق';
    nextButton.textContent = english ? 'Next' : 'التالي';
    originalLink.textContent = english ? 'Open original ↗' : 'فتح الصورة الأصلية ↗';
    originalLink.href = link.href;
  }
  function moveViewer(offset) {
    currentIndex = (currentIndex + offset + currentGroup.length) % currentGroup.length;
    renderViewer();
  }
  galleryLinks.forEach(link => link.addEventListener('click', event => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const container = link.closest('.bim-gallery, .project-grid');
    currentGroup = [...container.querySelectorAll('.bim-image, .project-image')];
    currentIndex = currentGroup.indexOf(link);
    returnFocus = link;
    renderViewer();
    viewer.showModal();
    closeButton.focus();
  }));
  closeButton.addEventListener('click', () => viewer.close());
  previousButton.addEventListener('click', () => moveViewer(-1));
  nextButton.addEventListener('click', () => moveViewer(1));
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      const forward = document.documentElement.dir === 'rtl' ? event.key === 'ArrowLeft' : event.key === 'ArrowRight';
      moveViewer(forward ? 1 : -1);
    }
  });
  viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
  viewer.addEventListener('close', () => { if (returnFocus) returnFocus.focus(); });
}

const progress = document.createElement('div');
progress.className = 'reading-progress';
progress.setAttribute('aria-hidden', 'true');
document.body.append(progress);
function updateProgress() {
  const distance = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0;
  progress.style.transform = `scaleX(${ratio})`;
}
window.addEventListener('scroll', updateProgress, { passive: true });
window.addEventListener('resize', updateProgress);
updateProgress();


// Print the complete portfolio only after its illustrations and fonts are ready.
async function printPortfolio() {
  const printButton = document.querySelector('button.print-portfolio');
  if (printButton) { printButton.disabled = true; printButton.setAttribute('aria-busy', 'true'); }
  try {
    const images = [...document.querySelectorAll('main img')];
    images.forEach(image => { image.loading = 'eager'; });
    await Promise.all(images.map(image => image.decode().catch(() => {})));
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    window.print();
  } finally {
    if (printButton) { printButton.disabled = false; printButton.removeAttribute('aria-busy'); }
  }
}
const printButton = document.querySelector('button.print-portfolio');
if (printButton) printButton.addEventListener('click', printPortfolio);
if (printButton && new URLSearchParams(location.search).get('print') === '1') {
  history.replaceState(null, '', location.pathname + location.hash);
  if (document.readyState === 'complete') printPortfolio();
  else window.addEventListener('load', printPortfolio, { once: true });
}

// The background video is decorative; users can pause it or use the still poster.
const heroMedia = document.querySelector('.hero-media');
const heroVideo = document.querySelector('.hero-video');
const heroVideoToggle = document.querySelector('.hero-video-toggle');
if (heroMedia && heroVideo && heroVideoToggle) {
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const icon = heroVideoToggle.querySelector('.hero-video-icon');
  const label = heroVideoToggle.querySelector('.hero-video-label');
  function updateVideoControl() {
    const english = document.documentElement.lang === 'en';
    const playing = !heroVideo.paused;
    label.textContent = playing ? (english ? 'Pause video' : 'إيقاف الفيديو') : (english ? 'Play video' : 'تشغيل الفيديو');
    icon.textContent = playing ? 'Ⅱ' : '▶';
  }
  async function startHeroVideo() {
    if (motionPreference.matches) {
      heroVideo.pause();
      heroMedia.classList.remove('has-video');
      heroVideoToggle.hidden = true;
      heroVideo.removeAttribute('src');
      heroVideo.load();
      return;
    }
    if (!heroVideo.getAttribute('src')) heroVideo.src = heroVideo.dataset.src;
    try {
      await heroVideo.play();
      heroMedia.classList.add('has-video');
      heroVideoToggle.hidden = false;
      updateVideoControl();
    } catch (_) {
      heroMedia.classList.remove('has-video');
      heroVideoToggle.hidden = true;
    }
  }
  heroVideoToggle.addEventListener('click', async () => {
    if (heroVideo.paused) {
      try { await heroVideo.play(); } catch (_) { heroVideoToggle.hidden = true; heroMedia.classList.remove('has-video'); }
    } else heroVideo.pause();
    updateVideoControl();
  });
  heroVideo.addEventListener('playing', updateVideoControl);
  heroVideo.addEventListener('pause', updateVideoControl);
  heroVideo.addEventListener('error', () => { heroMedia.classList.remove('has-video'); heroVideoToggle.hidden = true; });
  if (toggle) toggle.addEventListener('click', updateVideoControl);
  if (motionPreference.addEventListener) motionPreference.addEventListener('change', startHeroVideo);
  else if (motionPreference.addListener) motionPreference.addListener(startHeroVideo);
  startHeroVideo();
}
