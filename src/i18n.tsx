import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "ar" | "en";

type Dict = Record<string, { ar: string; en: string }>;

export const t: Dict = {
  // Navbar
  "nav.home": { ar: "الرئيسية", en: "Home" },
  "nav.skills": { ar: "المهارات", en: "Skills" },
  "nav.projects": { ar: "المشاريع", en: "Projects" },
  "nav.contact": { ar: "تواصل", en: "Contact" },
  "nav.cta": { ar: "تواصل معي", en: "Contact Me" },

  // Hero
  "hero.tag": { ar: "متاح لمشاريع جديدة", en: "Available for new projects" },
  "hero.title1": { ar: "مطوّر واجهات ويب", en: "Web Frontend Developer" },
  "hero.title2": { ar: "أصنع تجارب رقمية سلسة", en: "I craft smooth digital experiences" },
  "hero.desc": {
    ar: "مرحباً، أنا قحطان — مطوّر واجهات أمامية متخصص في بناء مواقع وتطبيقات ويب سريعة وأنيقة وسهلة الاستخدام، مع اهتمام بالتفاصيل وتجربة المستخدم.",
    en: "Hi, I'm Qahtan — a frontend developer specialized in building fast, elegant and user-friendly websites and web apps, with attention to detail and user experience.",
  },
  "hero.cta": { ar: "تواصل معي", en: "Contact Me" },
  "hero.works": { ar: "استعرض أعمالي", en: "View My Work" },
  "hero.stat1": { ar: "سنوات خبرة", en: "Years Experience" },
  "hero.stat2": { ar: "مشروع منجز", en: "Projects Done" },
  "hero.stat3": { ar: "رضا العملاء", en: "Client Satisfaction" },
  "hero.stat1v": { ar: "٢", en: "2" },
  "hero.stat2v": { ar: "+٤٠", en: "40+" },
  "hero.stat3v": { ar: "١٠٠٪", en: "100%" },

  // Skills
  "skills.eyebrow": { ar: "مهاراتي", en: "My Skills" },
  "skills.title": { ar: "ما الذي أتقنه", en: "What I Master" },
  "skills.sub": {
    ar: "مجموعة من المهارات التقنية التي أمتلكها لتقديم حلول ويب متكاملة وعصرية.",
    en: "A set of technical skills I own to deliver complete and modern web solutions.",
  },
  "skills.html": {
    ar: "هيكلة صفحات الويب بدلالات واضحة وتوافق مع معايير الوصول.",
    en: "Structuring web pages with clear semantics and accessibility compliance.",
  },
  "skills.css": {
    ar: "تصميم واجهات متجاوبة وحديثة مع الحركات والانتقالات السلسة.",
    en: "Designing modern responsive interfaces with smooth animations and transitions.",
  },
  "skills.js": {
    ar: "إضافة التفاعلية والمنطق البرمجي وبناء تطبيقات ويب ديناميكية.",
    en: "Adding interactivity and logic to build dynamic web applications.",
  },
  "skills.support": {
    ar: "تشخيص الأعطال وحل المشكلات التقنية ومرافقة المستخدمين.",
    en: "Diagnosing faults, solving technical issues and supporting users.",
  },

  // Projects
  "projects.eyebrow": { ar: "أعمالي", en: "My Work" },
  "projects.title": { ar: "معرض الأعمال", en: "Portfolio" },
  "projects.sub": {
    ar: "مجموعة من المشاريع والواجهات العملية التي بنيتها لتعكس أسلوبي في تطوير الويب. انقر على أي مشروع لتجربته مباشرة داخل الموقع.",
    en: "A collection of real projects and interfaces I built to reflect my web development style. Click any project to try it live inside the site.",
  },
  "projects.view": { ar: "عرض التفاصيل", en: "View Details" },
  "p.store.tag": { ar: "تطبيق ويب", en: "Web App" },
  "p.store.title": { ar: "متجر إلكتروني تفاعلي", en: "Interactive E-commerce Store" },
  "p.store.desc": {
    ar: "عرض منتجات مع فلاتر وتصنيفات، سلة شراء تضيف وتحذف وتحسب المجموع، وإتمام طلب تجريبي.",
    en: "Product listing with filters and categories, a cart that adds/removes and totals, plus a demo checkout.",
  },
  "p.dashboard.tag": { ar: "لوحة تحكم", en: "Dashboard" },
  "p.dashboard.title": { ar: "لوحة متابعة مبيعات ومهام", en: "Sales & Tasks Dashboard" },
  "p.dashboard.desc": {
    ar: "بطاقات مؤشرات، مخطط أداء، وجدول بيانات قابل للبحث والتصفية حسب الحالة.",
    en: "KPI cards, performance chart, and a searchable, filterable data table by status.",
  },
  "p.landing.tag": { ar: "صفحة هبوط", en: "Landing Page" },
  "p.landing.title": { ar: "صفحة هبوط لخدمة تجارية", en: "Business Service Landing Page" },
  "p.landing.desc": {
    ar: "أقسام تعريفية، مزايا، باقات وخطط، ونموذج تواصل تفاعلي يعمل بشكل كامل.",
    en: "Intro sections, features, plans and pricing, plus a fully working contact form.",
  },
  "p.tasks.tag": { ar: "إدارة مهام", en: "Task Manager" },
  "p.tasks.title": { ar: "تطبيق إدارة مهام (Kanban)", en: "Task Manager App (Kanban)" },
  "p.tasks.desc": {
    ar: "إضافة مهام مع تحديد الأولوية والحالة، تصفية وبحث وحذف، ولوحة كانبان تفاعلية.",
    en: "Add tasks with priority and status, filter, search and delete — on an interactive Kanban board.",
  },
  "p.clinic.tag": { ar: "موقع خدمات", en: "Services Site" },
  "p.clinic.title": { ar: "مركز طبي مع حجز مواعيد", en: "Medical Center with Booking" },
  "p.clinic.desc": {
    ar: "عرض الخدمات والأقسام وفريق العمل، مع نموذج حجز موعد تفاعلي وتأكيد فوري.",
    en: "Services, departments and team showcase, with an interactive booking form and instant confirmation.",
  },
  "p.calculator.tag": { ar: "حاسبة تفاعلية", en: "Interactive Calculator" },
  "p.calculator.title": { ar: "حاسبة تكاليف وعروض أسعار", en: "Cost & Quote Calculator" },
  "p.calculator.desc": {
    ar: "اختيار الخدمة والمزايا والكمية والمدة لحساب التكلفة التقديرية فوراً مع ملخص واضح.",
    en: "Pick service, features, quantity and duration to estimate cost instantly with a clear summary.",
  },

  // Contact
  "contact.eyebrow": { ar: "تواصل", en: "Contact" },
  "contact.title": { ar: "لنبدأ العمل معاً", en: "Let's Work Together" },
  "contact.sub": {
    ar: "لديك فكرة أو مشروع؟ أرسل لي رسالة وسأرد عليك في أسرع وقت.",
    en: "Have an idea or a project? Send me a message and I'll reply as soon as possible.",
  },
  "contact.infoTitle": { ar: "معلومات التواصل", en: "Contact Information" },
  "contact.infoDesc": {
    ar: "يسعدني التواصل معك لمناقشة مشروعك أو الإجابة عن أي استفسار تقني. اختر الطريقة الأنسب لك.",
    en: "I'd be happy to discuss your project or answer any technical question. Choose the way that suits you best.",
  },
  "contact.email": { ar: "البريد الإلكتروني", en: "Email" },
  "contact.phone": { ar: "الهاتف", en: "Phone" },
  "contact.location": { ar: "الموقع", en: "Location" },
  "contact.locationVal": { ar: "الرياض، المملكة العربية السعودية", en: "Riyadh, Saudi Arabia" },
  "contact.name": { ar: "الاسم الكامل", en: "Full Name" },
  "contact.namePh": { ar: "أدخل اسمك", en: "Enter your name" },
  "contact.subject": { ar: "الموضوع", en: "Subject" },
  "contact.subjectPh": { ar: "موضوع الرسالة", en: "Message subject" },
  "contact.message": { ar: "الرسالة", en: "Message" },
  "contact.messagePh": { ar: "اكتب رسالتك هنا...", en: "Write your message here..." },
  "contact.send": { ar: "إرسال الرسالة", en: "Send Message" },
  "contact.sending": { ar: "جارٍ الإرسال...", en: "Sending..." },
  "contact.ok": { ar: "تم إرسال رسالتك بنجاح! سأعود إليك في أقرب وقت.", en: "Your message was sent successfully! I'll get back to you soon." },
  "contact.errFill": { ar: "يرجى تعبئة جميع الحقول.", en: "Please fill in all fields." },
  "contact.err": { ar: "حدث خطأ أثناء الإرسال. حاول مرة أخرى لاحقاً.", en: "An error occurred while sending. Please try again later." },

  // Footer
  "footer.rights": { ar: "© ٢٠٢٦ قحطان البني — جميع الحقوق محفوظة", en: "© 2026 Qahtan Al-Bony — All rights reserved" },
  "footer.made": { ar: "صُمم بكل حب باستخدام", en: "Made with love using" },

  // Project Shell
  "shell.back": { ar: "العودة لمعرض الأعمال", en: "Back to Portfolio" },

  // Store
  "store.title": { ar: "متجر إلكتروني تفاعلي", en: "Interactive E-commerce Store" },
  "store.sub": { ar: "تصفح المنتجات، فلتر حسب التصنيف، أضف إلى السلة وأتمم الطلب", en: "Browse products, filter by category, add to cart and checkout" },
  "store.search": { ar: "ابحث عن منتج...", en: "Search for a product..." },
  "store.all": { ar: "الكل", en: "All" },
  "store.electronics": { ar: "إلكترونيات", en: "Electronics" },
  "store.accessories": { ar: "إكسسوارات", en: "Accessories" },
  "store.cart": { ar: "سلة المشتريات", en: "Shopping Cart" },
  "store.cartEmpty": { ar: "السلة فارغة.", en: "Your cart is empty." },
  "store.addToCart": { ar: "أضف للسلة", en: "Add to Cart" },
  "store.total": { ar: "المجموع", en: "Total" },
  "store.checkout": { ar: "إتمام الطلب", en: "Checkout" },
  "store.ordered": { ar: "تم إتمام الطلب بنجاح! شكراً لتسوقك.", en: "Order placed successfully! Thanks for shopping." },
  "store.noMatch": { ar: "لا توجد منتجات مطابقة.", en: "No matching products." },
  "store.p1": { ar: "سماعات لاسلكية", en: "Wireless Headphones" },
  "store.p2": { ar: "ساعة ذكية", en: "Smart Watch" },
  "store.p3": { ar: "حقيبة ظهر", en: "Backpack" },
  "store.p4": { ar: "كاميرا رقمية", en: "Digital Camera" },
  "store.p5": { ar: "نظارة شمسية", en: "Sunglasses" },
  "store.p6": { ar: "لوحة مفاتيح ميكانيكية", en: "Mechanical Keyboard" },
  "store.p7": { ar: "محفظة جلدية", en: "Leather Wallet" },
  "store.p8": { ar: "مكبر صوت محمول", en: "Portable Speaker" },

  // Dashboard
  "dash.title": { ar: "لوحة تحكم مبيعات ومهام", en: "Sales & Tasks Dashboard" },
  "dash.sub": { ar: "مؤشرات أداء، مخطط تقدم، وجدول بيانات قابل للبحث والتصفية", en: "KPIs, progress chart, and a searchable, filterable data table" },
  "dash.kpi1": { ar: "إجمالي المبيعات", en: "Total Sales" },
  "dash.kpi2": { ar: "طلبات مكتملة", en: "Completed Orders" },
  "dash.kpi3": { ar: "قيد التنفيذ", en: "In Progress" },
  "dash.kpi4": { ar: "ملغي", en: "Cancelled" },
  "dash.chartTitle": { ar: "المبيعات حسب الطلب", en: "Sales by Order" },
  "dash.stDone": { ar: "مكتمل", en: "Completed" },
  "dash.stProgress": { ar: "قيد التنفيذ", en: "In Progress" },
  "dash.stCancel": { ar: "ملغي", en: "Cancelled" },
  "dash.search": { ar: "ابحث بالمنتج أو العميل...", en: "Search by product or client..." },
  "dash.all": { ar: "الكل", en: "All" },
  "dash.colId": { ar: "#", en: "#" },
  "dash.colProduct": { ar: "المنتج", en: "Product" },
  "dash.colClient": { ar: "العميل", en: "Client" },
  "dash.colAmount": { ar: "المبلغ", en: "Amount" },
  "dash.colStatus": { ar: "الحالة", en: "Status" },
  "dash.colDate": { ar: "التاريخ", en: "Date" },
  "dash.noResults": { ar: "لا توجد نتائج.", en: "No results." },

  // Landing
  "lp.title": { ar: "صفحة هبوط لخدمة تجارية", en: "Business Service Landing Page" },
  "lp.sub": { ar: "أقسام تعريفية، مزايا، باقات، ونموذج تواصل تفاعلي", en: "Intro sections, features, plans, and an interactive contact form" },
  "lp.eyebrow": { ar: "خدمة تطوير الويب", en: "Web Development Service" },
  "lp.heroTitle1": { ar: "نبني حضورك الرقمي", en: "We build your digital presence" },
  "lp.heroTitle2": { ar: "باحترافية تامة", en: "with complete professionalism" },
  "lp.heroDesc": {
    ar: "نساعدك على إطلاق موقعك أو متجرك الإلكتروني بأحدث التقنيات وأرقى التصاميم، مع دعم فني متواصل لضمان نجاح مشروعك.",
    en: "We help you launch your website or online store with the latest technologies and finest designs, plus continuous support to ensure your project's success.",
  },
  "lp.plansBtn": { ar: "استعرض الباقات", en: "View Plans" },
  "lp.contactBtn": { ar: "تواصل معنا", en: "Contact Us" },
  "lp.why": { ar: "لماذا نحن", en: "Why Us" },
  "lp.featuresTitle": { ar: "مزايانا", en: "Our Features" },
  "lp.pricing": { ar: "الأسعار", en: "Pricing" },
  "lp.plansTitle": { ar: "اختر باقتك", en: "Choose Your Plan" },
  "lp.contact": { ar: "تواصل", en: "Contact" },
  "lp.contactTitle": { ar: "أرسل لنا رسالة", en: "Send Us a Message" },
  "lp.name": { ar: "الاسم", en: "Name" },
  "lp.namePh": { ar: "أدخل اسمك", en: "Enter your name" },
  "lp.email": { ar: "البريد الإلكتروني", en: "Email" },
  "lp.message": { ar: "الرسالة", en: "Message" },
  "lp.messagePh": { ar: "اكتب رسالتك...", en: "Write your message..." },
  "lp.send": { ar: "إرسال", en: "Send" },
  "lp.sent": { ar: "تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.", en: "Your message was sent! We'll contact you soon." },
  "lp.f1t": { ar: "تصميم احترافي", en: "Professional Design" },
  "lp.f1d": { ar: "واجهات عصرية تعكس هوية علامتك التجارية بوضوح.", en: "Modern interfaces that clearly reflect your brand identity." },
  "lp.f2t": { ar: "سرعة فائقة", en: "Blazing Speed" },
  "lp.f2d": { ar: "تحسين كامل لأوقات التحميل وتجربة مستخدم سلسة.", en: "Fully optimized load times and a smooth user experience." },
  "lp.f3t": { ar: "دعم متواصل", en: "Continuous Support" },
  "lp.f3d": { ar: "فريق دعم متاح للإجابة على استفساراتك في أي وقت.", en: "A support team available to answer your questions anytime." },
  "lp.f4t": { ar: "أمان وموثوقية", en: "Security & Reliability" },
  "lp.f4d": { ar: "حماية بياناتك بأحدث معايير الأمان والخصوصية.", en: "Protecting your data with the latest security and privacy standards." },
  "lp.plan1": { ar: "الباقة الأساسية", en: "Basic Plan" },
  "lp.plan2": { ar: "الباقة الاحترافية", en: "Pro Plan" },
  "lp.plan3": { ar: "الباقة المخصصة", en: "Custom Plan" },
  "lp.popular": { ar: "الأكثر طلباً", en: "Most Popular" },
  "lp.custom": { ar: "حسب الطلب", en: "Custom" },
  "lp.start": { ar: "ابدأ الآن", en: "Start Now" },
  "lp.pf1": { ar: "موقع تعريفي", en: "Business website" },
  "lp.pf2": { ar: "٥ صفحات", en: "5 pages" },
  "lp.pf3": { ar: "نموذج تواصل", en: "Contact form" },
  "lp.pf4": { ar: "دعم ٣ أشهر", en: "3-month support" },
  "lp.pf5": { ar: "متجر إلكتروني", en: "Online store" },
  "lp.pf6": { ar: "صفحات غير محدودة", en: "Unlimited pages" },
  "lp.pf7": { ar: "بوابة دفع", en: "Payment gateway" },
  "lp.pf8": { ar: "دعم ٦ أشهر", en: "6-month support" },
  "lp.pf9": { ar: "حلول مخصصة", en: "Custom solutions" },
  "lp.pf10": { ar: "تكامل مع أنظمة", en: "System integrations" },
  "lp.pf11": { ar: "لوحة تحكم", en: "Admin panel" },
  "lp.pf12": { ar: "دعم سنوي", en: "Annual support" },

  // Tasks
  "tasks.title": { ar: "تطبيق إدارة مهام ومواعيد", en: "Tasks & Schedule Manager" },
  "tasks.sub": { ar: "أضف مهاماً، حدد الأولوية والحالة، صفّي واحذف بسهولة", en: "Add tasks, set priority and status, filter and delete easily" },
  "tasks.ph": { ar: "عنوان المهمة الجديدة...", en: "New task title..." },
  "tasks.add": { ar: "إضافة", en: "Add" },
  "tasks.search": { ar: "ابحث في المهام...", en: "Search tasks..." },
  "tasks.all": { ar: "الكل", en: "All" },
  "tasks.high": { ar: "عالية", en: "High" },
  "tasks.medium": { ar: "متوسطة", en: "Medium" },
  "tasks.low": { ar: "منخفضة", en: "Low" },
  "tasks.inProgress": { ar: "قيد التنفيذ", en: "In Progress" },
  "tasks.done": { ar: "مكتمل", en: "Completed" },
  "tasks.complete": { ar: "إكمال", en: "Complete" },
  "tasks.reopen": { ar: "إعادة فتح", en: "Reopen" },
  "tasks.del": { ar: "حذف", en: "Delete" },
  "tasks.empty": { ar: "لا مهام.", en: "No tasks." },
  "tasks.seed1": { ar: "تصميم صفحة الهبوط", en: "Design the landing page" },
  "tasks.seed2": { ar: "ربط نموذج التواصل", en: "Wire up the contact form" },
  "tasks.seed3": { ar: "تحسين سرعة التحميل", en: "Improve load speed" },
  "tasks.seed4": { ar: "كتابة محتوى الباقات", en: "Write plans content" },
  "tasks.seed5": { ar: "مراجعة التجاوب مع الجوال", en: "Review mobile responsiveness" },

  // Clinic
  "clinic.title": { ar: "مركز الشفاء الطبي", en: "Al-Shifa Medical Center" },
  "clinic.sub": { ar: "عرض الخدمات والأقسام والفريق الطبي مع حجز موعد فوري", en: "Services, departments and medical team with instant appointment booking" },
  "clinic.services": { ar: "خدماتنا", en: "Our Services" },
  "clinic.servicesTitle": { ar: "أقسام المركز", en: "Center Departments" },
  "clinic.depts": { ar: "الأقسام", en: "Departments" },
  "clinic.deptsTitle": { ar: "تخصصاتنا", en: "Our Specialties" },
  "clinic.team": { ar: "الفريق", en: "Our Team" },
  "clinic.teamTitle": { ar: "الفريق الطبي", en: "Medical Team" },
  "clinic.booking": { ar: "حجز موعد", en: "Book Appointment" },
  "clinic.bookingTitle": { ar: "احجز موعدك الآن", en: "Book Your Appointment Now" },
  "clinic.svc1": { ar: "استشارة عامة", en: "General Consultation" },
  "clinic.svc1d": { ar: "فحص شامل وتشخيص أولي للحالة.", en: "Comprehensive exam and initial diagnosis." },
  "clinic.svc2": { ar: "طب الأسنان", en: "Dentistry" },
  "clinic.svc2d": { ar: "تنظيف وحشو وتقويم الأسنان.", en: "Teeth cleaning, filling and orthodontics." },
  "clinic.svc3": { ar: "تحاليل مخبرية", en: "Lab Tests" },
  "clinic.svc3d": { ar: "تحاليل دم وبول شاملة.", en: "Comprehensive blood and urine tests." },
  "clinic.svc4": { ar: "الأشعة", en: "Radiology" },
  "clinic.svc4d": { ar: "أشعة سينية ورنين مغناطيسي.", en: "X-ray and MRI imaging." },
  "clinic.d1": { ar: "د. أحمد الزهراني", en: "Dr. Ahmed Al-Zahrani" },
  "clinic.d1s": { ar: "استشاري باطنة", en: "Internal Medicine Consultant" },
  "clinic.d2": { ar: "د. سارة القحطاني", en: "Dr. Sarah Al-Qahtani" },
  "clinic.d2s": { ar: "أخصائية أسنان", en: "Dentistry Specialist" },
  "clinic.d3": { ar: "د. خالد المطيري", en: "Dr. Khalid Al-Mutairi" },
  "clinic.d3s": { ar: "استشاري أطفال", en: "Pediatrics Consultant" },
  "clinic.d4": { ar: "د. نورة العتيبي", en: "Dr. Noura Al-Otaibi" },
  "clinic.d4s": { ar: "استشارية نساء", en: "OB-GYN Consultant" },
  "clinic.dep1": { ar: "الاستشاريون", en: "Consultants" },
  "clinic.dep2": { ar: "الأطفال", en: "Pediatrics" },
  "clinic.dep3": { ar: "النساء والولادة", en: "OB-GYN" },
  "clinic.dep4": { ar: "الطوارئ", en: "Emergency" },
  "clinic.name": { ar: "الاسم الكامل", en: "Full Name" },
  "clinic.namePh": { ar: "أدخل اسمك", en: "Enter your name" },
  "clinic.phone": { ar: "رقم الجوال", en: "Phone Number" },
  "clinic.service": { ar: "الخدمة", en: "Service" },
  "clinic.doctor": { ar: "الطبيب", en: "Doctor" },
  "clinic.date": { ar: "التاريخ", en: "Date" },
  "clinic.time": { ar: "الوقت المتاح", en: "Available Time" },
  "clinic.confirm": { ar: "تأكيد الحجز", en: "Confirm Booking" },
  "clinic.okTitle": { ar: "تم تأكيد حجز موعدك!", en: "Your appointment is confirmed!" },
  "clinic.rName": { ar: "الاسم:", en: "Name:" },
  "clinic.rService": { ar: "الخدمة:", en: "Service:" },
  "clinic.rDoctor": { ar: "الطبيب:", en: "Doctor:" },
  "clinic.rDate": { ar: "التاريخ:", en: "Date:" },
  "clinic.rTime": { ar: "الوقت:", en: "Time:" },
  "clinic.again": { ar: "حجز موعد آخر", en: "Book Another" },

  // Calculator
  "calc.title": { ar: "حاسبة تكاليف وعروض أسعار", en: "Cost & Quote Calculator" },
  "calc.sub": { ar: "اختر الخدمة والمزايا وعدد الصفحات ومدة الصيانة لتحصل على تقدير فوري", en: "Pick service, features, pages and maintenance duration for an instant estimate" },
  "calc.service": { ar: "نوع الخدمة", en: "Service Type" },
  "calc.features": { ar: "المزايا الإضافية", en: "Additional Features" },
  "calc.pages": { ar: "عدد الصفحات", en: "Number of Pages" },
  "calc.maintenance": { ar: "مدة الصيانة والدعم", en: "Maintenance & Support Duration" },
  "calc.from": { ar: "من", en: "From" },
  "calc.page": { ar: "صفحة", en: "pages" },
  "calc.month": { ar: "شهر", en: "months" },
  "calc.perPage": { ar: "١٥٠ ر.س لكل صفحة", en: "150 SAR per page" },
  "calc.perMonth": { ar: "٢٥٠ ر.س شهرياً", en: "250 SAR per month" },
  "calc.summary": { ar: "ملخص التكلفة", en: "Cost Summary" },
  "calc.featuresCost": { ar: "المزايا الإضافية", en: "Additional features" },
  "calc.pagesCost": { ar: "الصفحات", en: "Pages" },
  "calc.maintenanceCost": { ar: "الصيانة", en: "Maintenance" },
  "calc.subtotal": { ar: "المجموع قبل الضريبة", en: "Subtotal (before VAT)" },
  "calc.vat": { ar: "ضريبة القيمة المضافة (١٥٪)", en: "VAT (15%)" },
  "calc.total": { ar: "الإجمالي", en: "Total" },
  "calc.send": { ar: "إرسال عرض السعر", en: "Send Quote" },
  "calc.svcWebsite": { ar: "موقع تعريفي", en: "Business Website" },
  "calc.svcStore": { ar: "متجر إلكتروني", en: "E-commerce Store" },
  "calc.svcDashboard": { ar: "لوحة تحكم", en: "Admin Dashboard" },
  "calc.svcLanding": { ar: "صفحة هبوط", en: "Landing Page" },
  "calc.fResponsive": { ar: "تصميم متجاوب", en: "Responsive design" },
  "calc.fSeo": { ar: "تحسين محركات البحث", en: "SEO optimization" },
  "calc.fMultiLang": { ar: "متعدد اللغات", en: "Multi-language" },
  "calc.fAnalytics": { ar: "لوحة تحليلات", en: "Analytics panel" },
  "calc.fChat": { ar: "محادثة مباشرة", en: "Live chat" },
  "calc.fPayments": { ar: "بوابة دفع", en: "Payment gateway" },
};

type Ctx = {
  lang: Lang;
  dir: "rtl" | "ltr";
  setLang: (l: Lang) => void;
  tr: (key: string) => string;
};

const I18nContext = createContext<Ctx>({
  lang: "ar",
  dir: "rtl",
  setLang: () => {},
  tr: (k) => k,
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem("lang");
    return saved === "en" || saved === "ar" ? saved : "ar";
  });

  const dir = lang === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    localStorage.setItem("lang", lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  const tr = (key: string) => {
    const entry = t[key];
    if (!entry) return key;
    return entry[lang];
  };

  return (
    <I18nContext.Provider value={{ lang, dir, setLang, tr }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}

export function LangToggle() {
  const { lang, setLang } = useI18n();
  return (
    <button
      className="lang-toggle"
      onClick={() => setLang(lang === "ar" ? "en" : "ar")}
      aria-label="Switch language"
    >
      {lang === "ar" ? "EN" : "ع"}
    </button>
  );
}
