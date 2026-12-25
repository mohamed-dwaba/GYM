// Heavy libraries are fetched only when first needed.
const LIB_CHART = 'https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js';
const LIB_CONFETTI = 'https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js';
const libPromises = {};
function loadLib(src) {
  return libPromises[src] || (libPromises[src] = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src;
    s.onload = resolve;
    s.onerror = () => { delete libPromises[src]; s.remove(); reject(new Error('load failed: ' + src)); };
    document.head.appendChild(s);
  }));
}
window.confetti = function lazyConfetti(opts) {
  loadLib(LIB_CONFETTI).then(() => { if (window.confetti !== lazyConfetti) window.confetti(opts); }, () => {});
};


    const I18N = {
      ar: {
        brandTag: 'منصة الأداء الرياضي',
        navTraining: 'التدريب',
        navInsights: 'التحليل والأدوات',
        navDashboard: 'لوحة الأداء',
        navPrograms: 'البرامج التدريبية',
        navWorkout: 'جلسة التمرين',
        navGymMode: 'وضع الجيم',
        navLibrary: 'مكتبة التمارين',
        navCalendar: 'الجدول والتقويم',
        navAnalytics: 'العضلات والإحصائيات',
        navTools: 'أدوات المدرب',
        navMedia: 'إدارة الوسائط',
        mediaTitle: 'إدارة وسائط التمارين',
        mediaSub: 'تحقق من الفيديوهات وصور GIF لكل تمرين، اعتمد أو استبدل أي رابط YouTube مباشرة.',
        activeProgLabel: 'البرنامج النشط',
        resumeWorkout: 'متابعة التمرين',
        activeSystem: 'النظام النشط',
        startWorkoutCta: 'ابدأ التمرين الآن',
        openGymMode: 'وضع الجيم',
        changeProgram: 'تغيير البرنامج',
        nextSessionLabel: 'الجلسة القادمة',
        openSessionDetails: 'فتح تفاصيل الجلسة',
        thisWeekSchedule: 'جدول الأسبوع الحالي',
        viewCalendar: 'عرض التقويم',
        recentLoggedTitle: 'حالة التسجيل والإنجاز',
        viewAnalytics: 'التحليل الكامل',
        programsHeading: 'مكتبة البرامج التدريبية',
        programsSub: 'اختر نظامك التدريبي وتصفّح المراحل والأيام — جميع البيانات مستخرجة من ملفاتك الأصلية.',
        gymModeBtn: 'وضع الجيم',
        addExBtn: 'إضافة تمرين',
        resetDayBtn: 'تصفير',
        dayProgressLabel: 'نسبة إتمام الجلسة',
        weekLabel: 'الأسبوع',
        dayLabel: 'يوم التمرين',
        pb2BarTitle: 'حاسبة الأوزان التلقائية لبرنامج Powerbuilding 2.0 (%1RM)',
        exitGymMode: 'العودة للجدول',
        completeSetCta: 'إنهاء المجموعة',
        restTimerLabel: 'مؤقت الراحة',
        prevExercise: 'السابق',
        nextExercise: 'التالي',
        mnavHome: 'الرئيسية',
        mnavPrograms: 'البرامج',
        mnavWorkout: 'التمرين',
        mnavGym: 'جيم مود',
        mnavLibrary: 'المكتبة',
        gmBackBtn: 'الجدول',
        timerStart: 'تشغيل',
        anaHeroTitle: 'لوحة التحليلات وخريطة العضلات الحية',
        anaHeroSub: 'تتلوّن العضلات تلقائياً حسب التمارين اللي بتسجّلها فعلياً — اضغط على أي عضلة للتفاصيل',
        mapModeLive: 'مُنجَز (Live)',
        mapModeDay: 'خطة اليوم',
        mapModeWeek: 'خطة الأسبوع',
        legRest: 'لم تتمرن (0)',
        legLow: 'منخفض (1–3)',
        legMid: 'متوسط (4–7)',
        legDone: 'مكتمل 100%',
        chDone: 'مُنجَز فعلياً',
        chRem: 'المتبقي من الخطة',
        clearFilter: 'مسح الفلتر',
        pwaInstallBtn: 'تثبيت التطبيق',
        pwaLaterBtn: 'لاحقاً',
        gmShowTitle: 'ابدأ جلستك بتركيز كامل داخل الجيم',
        gmShowCta: 'تشغيل وضع الجيم',
        watchTutorial: 'مشاهدة فيديو الشرح',
        libraryTitle: 'مكتبة التمارين',
        librarySub: 'تصفّح كل التمارين الفريدة مع الحركة التوضيحية ورابط الفيديو المباشر والمفضلة.',
        onlyVideo: 'فيديو فقط',
        onlyFav: 'المفضلة',
        calendarTitle: 'الجدول والتقويم التدريبي',
        muscleMapTitle: 'خريطة العضلات المستهدفة',
        weeklyVolTitle: 'توزيع المجموعات الأسبوعي',
        weeklyVolSub: 'Working Sets لكل عضلة في الأسبوع المختار'
      },
      en: {
        brandTag: 'Performance System',
        navTraining: 'Training',
        navInsights: 'Insights & Tools',
        navDashboard: 'Dashboard',
        navPrograms: 'Programs',
        navWorkout: 'Workout',
        navGymMode: 'Gym Mode',
        navLibrary: 'Library',
        navCalendar: 'Schedule',
        navAnalytics: 'Analytics',
        navTools: 'Coach Tools',
        navMedia: 'Media Admin',
        mediaTitle: 'Media Registry & QA',
        mediaSub: 'Audit GIF & video coverage, preview matches, approve, reject, or replace YouTube embed URLs.',
        activeProgLabel: 'Active Program',
        resumeWorkout: 'Resume Workout',
        activeSystem: 'Active Program',
        startWorkoutCta: 'Start Workout',
        openGymMode: 'Gym Mode',
        changeProgram: 'Switch Program',
        nextSessionLabel: 'Up Next',
        openSessionDetails: 'Open Session',
        thisWeekSchedule: 'Current Week Split',
        viewCalendar: 'Full Schedule',
        recentLoggedTitle: 'Training Status',
        viewAnalytics: 'View Analytics',
        programsHeading: 'Program Library',
        programsSub: 'Select your training split and explore every phase — sourced directly from your uploaded spreadsheets.',
        gymModeBtn: 'Gym Mode',
        addExBtn: 'Add Exercise',
        resetDayBtn: 'Reset',
        dayProgressLabel: 'Session Progress',
        weekLabel: 'Week',
        dayLabel: 'Training Day',
        pb2BarTitle: 'Powerbuilding 2.0 Auto-Load Calculator (%1RM)',
        exitGymMode: 'Back to Session',
        completeSetCta: 'Complete Set',
        restTimerLabel: 'Rest Timer',
        prevExercise: 'Previous',
        nextExercise: 'Next',
        mnavHome: 'Home',
        mnavPrograms: 'Programs',
        mnavWorkout: 'Workout',
        mnavGym: 'Gym Mode',
        mnavLibrary: 'Library',
        gmBackBtn: 'Workout',
        timerStart: 'Start',
        anaHeroTitle: 'Live Training Analytics & Muscle Map',
        anaHeroSub: 'Muscles light up automatically from your logged sets — tap any muscle for details',
        mapModeLive: 'Completed (Live)',
        mapModeDay: 'Today Plan',
        mapModeWeek: 'Week Plan',
        legRest: 'Not trained (0)',
        legLow: 'Low (1–3)',
        legMid: 'Moderate (4–7)',
        legDone: '100% Done',
        chDone: 'Completed',
        chRem: 'Remaining Plan',
        clearFilter: 'Clear Filter',
        pwaInstallBtn: 'Install App',
        pwaLaterBtn: 'Later',
        gmShowTitle: 'Start your session with full gym focus',
        gmShowCta: 'Launch Gym Mode',
        watchTutorial: 'Watch Video Tutorial',
        libraryTitle: 'Exercise Library',
        librarySub: 'Explore every unique exercise with animated demos, direct video tutorials, and favorites.',
        onlyVideo: 'With Video',
        onlyFav: 'Favorites',
        calendarTitle: 'Training Schedule',
        muscleMapTitle: 'Targeted Muscle Map',
        weeklyVolTitle: 'Weekly Volume Distribution',
        weeklyVolSub: 'Working Sets per muscle group in the selected week'
      }
    };

    const MUSCLE_AR = {
      chest: 'الصدر', back: 'الظهر واللاتس', quads: 'الفخذ الأمامي', hamstrings: 'الفخذ الخلفي',
      glutes: 'المؤخرة', calves: 'السمانة', shoulders: 'الكتف الأمامي', side_delts: 'الكتف الجانبي',
      rear_delts: 'الكتف الخلفي', biceps: 'البايسبس', triceps: 'الترايسبس', traps: 'الترابيس',
      abs: 'البطن والكور', accessories: 'سواعد ورقبة', full_body: 'جسم كامل'
    };
    const MUSCLE_EN = {
      chest: 'Chest', back: 'Back & Lats', quads: 'Quads', hamstrings: 'Hamstrings',
      glutes: 'Glutes', calves: 'Calves', shoulders: 'Front Delts', side_delts: 'Side Delts',
      rear_delts: 'Rear Delts', biceps: 'Biceps', triceps: 'Triceps', traps: 'Traps',
      abs: 'Core / Abs', accessories: 'Accessories', full_body: 'Full Body'
    };
    const mLabel = m => (state.lang === 'en' ? MUSCLE_EN[m] : MUSCLE_AR[m]) || m;

    const STORE_KEY = 'iron_atlas_v2';
    const OLD_STORE_KEY = 'ironcoach_pro_v1';
    let state = {
      view: 'dashboard',
      progIdx: 0, hasSelectedProgram: false, phaseIdx: 0, weekIdx: 0, dayIdx: 0,
      gmIdx: 0,
      lang: 'ar',
      unit: 'kg',
      theme: 'dark',
      logs: {},
      swaps: {},
      favs: [],
      customEx: {},
      mediaOverrides: {}, // exId -> { url, status: 'verified'|'rejected' }
      orm: { squat: 120, bench: 90, deadlift: 150, ohp: 60 }
    };

    function loadState() {
      try {
        const s = localStorage.getItem(STORE_KEY) || localStorage.getItem(OLD_STORE_KEY);
        if (s) state = Object.assign(state, JSON.parse(s));
        if (!Array.isArray(state.favs)) state.favs = [];
      } catch (e) {}
    }
    function saveState() {
      try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {}
    }
    function toast(msg) {
      const el = document.getElementById('toast');
      el.textContent = msg;
      el.classList.remove('hidden');
      clearTimeout(window.__toastT);
      window.__toastT = setTimeout(() => el.classList.add('hidden'), 2400);
    }

    // Session elapsed timer
    let sessionSeconds = 0;
    setInterval(() => {
      sessionSeconds++;
      const m = String(Math.floor(sessionSeconds / 60)).padStart(2, '0');
      const s = String(sessionSeconds % 60).padStart(2, '0');
      const el = document.getElementById('sessionTimeText');
      if (el) el.textContent = `${m}:${s}`;
    }, 1000);

    // ===== Animated Exercise SVG Engine =====
    function detectPattern(name, muscle) {
      const n = (name || '').toLowerCase();
      if (n.includes('bench') || n.includes('larsen') || n.includes('chest press') || n.includes('push up') || n.includes('push-up') || n.includes('floor press') || n.includes('dip')) return 'bench';
      if (n.includes('fly') || n.includes('press-around') || n.includes('crossover') || n.includes('pec deck')) return n.includes('reverse') ? 'rear_fly' : 'fly';
      if (n.includes('pulldown') || n.includes('pull-up') || n.includes('pullup') || n.includes('chin-up') || n.includes('lat pull')) return 'pulldown';
      if (n.includes('row') || n.includes('meadows') || n.includes('helms')) return 'row';
      if (n.includes('face pull') || n.includes('reverse pec') || n.includes('reverse cable') || n.includes('band pull')) return 'rear_fly';
      if (n.includes('lateral') || n.includes('y-raise')) return 'lateral';
      if (n.includes('overhead press') || n.includes('ohp') || n.includes('shoulder press') || n.includes('arnold') || n.includes('military')) return 'ohp';
      if (n.includes('squat') || n.includes('lunge') || n.includes('step-up') || n.includes('leg press')) return 'squat';
      if (n.includes('rdl') || n.includes('deadlift') || n.includes('block pull') || n.includes('hyperextension') || n.includes('good morning')) return 'hinge';
      if (n.includes('leg curl') || n.includes('nordic') || n.includes('glute-ham')) return 'leg_curl';
      if (n.includes('leg extension')) return 'leg_ext';
      if (n.includes('calf') || n.includes('toe press')) return 'calf';
      if (n.includes('shrug')) return 'shrug';
      if (n.includes('curl') || n.includes('zottman')) return 'curl';
      if (n.includes('pushdown') || n.includes('pressdown') || n.includes('tricep') || n.includes('skull') || n.includes('kickback') || n.includes('french press')) return 'tricep';
      if (n.includes('crunch') || n.includes('ab wheel') || n.includes('plank') || n.includes('leg raise') || n.includes('llpt')) return 'abs';
      const fallback = { chest: 'bench', back: 'row', quads: 'squat', hamstrings: 'hinge', glutes: 'hinge', calves: 'calf', side_delts: 'lateral', shoulders: 'ohp', rear_delts: 'rear_fly', biceps: 'curl', triceps: 'tricep', abs: 'abs', traps: 'shrug' };
      return fallback[muscle] || 'bench';
    }

    function getExerciseSvg(name, muscle) {
      const p = detectPattern(name, muscle);
      const svgs = {
        bench: `<svg viewBox="0 0 100 100"><line x1="16" y1="68" x2="84" y2="68" class="ex-bench"/><line x1="26" y1="68" x2="26" y2="86" class="ex-bench"/><line x1="74" y1="68" x2="74" y2="86" class="ex-bench"/><circle cx="24" cy="59" r="7" class="ex-head"/><line x1="31" y1="62" x2="62" y2="63" class="ex-body"/><ellipse cx="43" cy="60" rx="10" ry="5.5" class="ex-muscle"/><polyline points="62,63 76,63 82,84" class="ex-body"/><g class="anim-updown"><line x1="42" y1="60" x2="42" y2="38" class="ex-body"/><line x1="16" y1="38" x2="68" y2="38" class="ex-equip"/><rect x="13" y="28" width="6" height="20" rx="2" class="ex-plate"/><rect x="65" y="28" width="6" height="20" rx="2" class="ex-plate"/></g></svg>`,
        pulldown: `<svg viewBox="0 0 100 100"><line x1="18" y1="12" x2="82" y2="12" class="ex-equip"/><line x1="50" y1="12" x2="50" y2="28" class="ex-cable"/><rect x="28" y="76" width="44" height="5" rx="2" class="ex-bench"/><circle cx="50" cy="40" r="7" class="ex-head"/><path d="M38,49 L62,49 L56,74 L44,74 Z" class="ex-body-thin"/><path d="M38,50 L45,70 L42,72 L34,54 Z" class="ex-muscle"/><path d="M62,50 L55,70 L58,72 L66,54 Z" class="ex-muscle"/><g class="anim-downup"><line x1="22" y1="24" x2="78" y2="24" class="ex-equip"/><polyline points="38,50 28,34 26,24" class="ex-body"/><polyline points="62,50 72,34 74,24" class="ex-body"/></g></svg>`,
        lateral: `<svg viewBox="0 0 100 100"><circle cx="50" cy="22" r="7" class="ex-head"/><line x1="50" y1="29" x2="50" y2="60" class="ex-body"/><polyline points="50,60 40,86" class="ex-body"/><polyline points="50,60 60,86" class="ex-body"/><circle cx="39" cy="34" r="5" class="ex-muscle"/><circle cx="61" cy="34" r="5" class="ex-muscle"/><g class="anim-swing-r"><line x1="58" y1="35" x2="58" y2="60" class="ex-body"/><rect x="54" y="59" width="9" height="5" rx="2" class="ex-plate"/></g><g class="anim-swing-l"><line x1="42" y1="35" x2="42" y2="60" class="ex-body"/><rect x="37" y="59" width="9" height="5" rx="2" class="ex-plate"/></g></svg>`,
        row: `<svg viewBox="0 0 100 100"><circle cx="64" cy="34" r="6.5" class="ex-head"/><line x1="59" y1="40" x2="36" y2="54" class="ex-body"/><ellipse cx="47" cy="44" rx="11" ry="4.5" transform="rotate(-30 47 44)" class="ex-muscle"/><polyline points="36,54 44,68 42,88" class="ex-body"/><polyline points="36,54 28,68 26,88" class="ex-body"/><g class="anim-row"><line x1="55" y1="44" x2="62" y2="70" class="ex-body"/><circle cx="62" cy="70" r="8" class="ex-plate" fill-opacity="0.9"/><circle cx="62" cy="70" r="2.5" fill="#fff"/></g></svg>`,
        tricep: `<svg viewBox="0 0 100 100"><line x1="68" y1="10" x2="68" y2="88" class="ex-equip"/><line x1="68" y1="16" x2="54" y2="44" class="ex-cable"/><circle cx="42" cy="22" r="7" class="ex-head"/><line x1="42" y1="29" x2="42" y2="60" class="ex-body"/><polyline points="42,60 36,88" class="ex-body"/><polyline points="42,60 48,88" class="ex-body"/><line x1="42" y1="32" x2="46" y2="46" class="ex-body"/><ellipse cx="43" cy="39" rx="3.8" ry="6.5" class="ex-muscle"/><g class="anim-pushdown"><line x1="46" y1="46" x2="64" y2="46" class="ex-body"/><circle cx="65" cy="46" r="3" class="ex-plate"/></g></svg>`,
        curl: `<svg viewBox="0 0 100 100"><circle cx="42" cy="22" r="7" class="ex-head"/><line x1="42" y1="29" x2="42" y2="60" class="ex-body"/><polyline points="42,60 35,88" class="ex-body"/><polyline points="42,60 49,88" class="ex-body"/><line x1="42" y1="33" x2="48" y2="50" class="ex-body"/><ellipse cx="46" cy="41" rx="4.2" ry="6.5" class="ex-muscle"/><g class="anim-curl"><line x1="48" y1="50" x2="67" y2="50" class="ex-body"/><rect x="64" y="45" width="7" height="10" rx="2" class="ex-plate"/></g></svg>`,
        abs: `<svg viewBox="0 0 100 100"><line x1="78" y1="10" x2="78" y2="88" class="ex-equip"/><line x1="78" y1="14" x2="62" y2="34" class="ex-cable"/><polyline points="50,66 36,84 20,84" class="ex-body"/><g class="anim-crunch"><line x1="50" y1="66" x2="54" y2="38" class="ex-body"/><ellipse cx="52" cy="52" rx="5.5" ry="11" class="ex-muscle"/><circle cx="58" cy="30" r="6.5" class="ex-head"/><polyline points="54,40 64,34 62,28" class="ex-body"/></g></svg>`,
        squat: `<svg viewBox="0 0 100 100"><line x1="16" y1="88" x2="84" y2="88" class="ex-bench"/><g class="anim-squat"><line x1="20" y1="28" x2="80" y2="28" class="ex-equip"/><rect x="16" y="19" width="6" height="18" rx="2" class="ex-plate"/><rect x="78" y="19" width="6" height="18" rx="2" class="ex-plate"/><circle cx="50" cy="20" r="6.5" class="ex-head"/><line x1="50" y1="27" x2="46" y2="54" class="ex-body"/><line x1="46" y1="54" x2="58" y2="68" class="ex-body"/><ellipse cx="53" cy="60" rx="5" ry="9" transform="rotate(-35 53 60)" class="ex-muscle"/><line x1="58" y1="68" x2="48" y2="86" class="ex-body"/></g></svg>`,
        hinge: `<svg viewBox="0 0 100 100"><line x1="14" y1="88" x2="86" y2="88" class="ex-bench"/><polyline points="42,58 46,72 44,87" class="ex-body"/><ellipse cx="40" cy="65" rx="4.5" ry="10" class="ex-muscle"/><g class="anim-hinge"><line x1="42" y1="58" x2="44" y2="30" class="ex-body"/><circle cx="44" cy="22" r="6.5" class="ex-head"/><line x1="44" y1="36" x2="58" y2="64" class="ex-body"/><circle cx="58" cy="66" r="8.5" class="ex-plate"/><circle cx="58" cy="66" r="2.5" fill="#fff"/></g></svg>`,
        ohp: `<svg viewBox="0 0 100 100"><circle cx="50" cy="28" r="6.5" class="ex-head"/><line x1="50" y1="35" x2="50" y2="64" class="ex-body"/><polyline points="50,64 42,88" class="ex-body"/><polyline points="50,64 58,88" class="ex-body"/><circle cx="40" cy="39" r="5" class="ex-muscle"/><circle cx="60" cy="39" r="5" class="ex-muscle"/><g class="anim-updown"><line x1="18" y1="32" x2="82" y2="32" class="ex-equip"/><rect x="14" y="24" width="6" height="16" rx="2" class="ex-plate"/><rect x="80" y="24" width="6" height="16" rx="2" class="ex-plate"/><polyline points="40,39 32,39 32,32" class="ex-body"/><polyline points="60,39 68,39 68,32" class="ex-body"/></g></svg>`,
        fly: `<svg viewBox="0 0 100 100"><circle cx="50" cy="24" r="6.5" class="ex-head"/><line x1="50" y1="31" x2="50" y2="62" class="ex-body"/><ellipse cx="50" cy="42" rx="11" ry="6" class="ex-muscle"/><polyline points="50,62 42,88" class="ex-body"/><polyline points="50,62 58,88" class="ex-body"/><g class="anim-fly"><line x1="50" y1="38" x2="18" y2="42" class="ex-body"/><line x1="50" y1="38" x2="82" y2="42" class="ex-body"/><circle cx="17" cy="42" r="4.5" class="ex-plate"/><circle cx="83" cy="42" r="4.5" class="ex-plate"/></g></svg>`,
        rear_fly: `<svg viewBox="0 0 100 100"><circle cx="50" cy="24" r="6.5" class="ex-head"/><line x1="50" y1="31" x2="50" y2="62" class="ex-body"/><ellipse cx="50" cy="39" rx="11" ry="5" class="ex-muscle"/><polyline points="50,62 42,88" class="ex-body"/><polyline points="50,62 58,88" class="ex-body"/><g class="anim-fly"><line x1="50" y1="38" x2="20" y2="32" class="ex-body"/><line x1="50" y1="38" x2="80" y2="32" class="ex-body"/><circle cx="19" cy="32" r="4" class="ex-plate"/><circle cx="81" cy="32" r="4" class="ex-plate"/></g></svg>`,
        leg_curl: `<svg viewBox="0 0 100 100"><rect x="20" y="54" width="38" height="6" rx="2" class="ex-bench"/><circle cx="28" cy="44" r="6" class="ex-head"/><line x1="34" y1="48" x2="54" y2="52" class="ex-body"/><ellipse cx="50" cy="52" rx="7" ry="4" class="ex-muscle"/><g class="anim-legcurl"><line x1="54" y1="52" x2="80" y2="52" class="ex-body"/><circle cx="78" cy="52" r="5" class="ex-plate"/></g></svg>`,
        leg_ext: `<svg viewBox="0 0 100 100"><polyline points="24,28 24,58 50,58" class="ex-bench"/><circle cx="32" cy="30" r="6.5" class="ex-head"/><line x1="32" y1="37" x2="32" y2="56" class="ex-body"/><line x1="32" y1="56" x2="46" y2="56" class="ex-body"/><ellipse cx="40" cy="53" rx="7" ry="4" class="ex-muscle"/><g class="anim-legext"><line x1="46" y1="56" x2="46" y2="82" class="ex-body"/><circle cx="46" cy="80" r="5" class="ex-plate"/></g></svg>`,
        calf: `<svg viewBox="0 0 100 100"><rect x="30" y="80" width="40" height="8" rx="2" class="ex-bench"/><g class="anim-calf"><circle cx="50" cy="20" r="6.5" class="ex-head"/><line x1="50" y1="27" x2="50" y2="56" class="ex-body"/><line x1="50" y1="56" x2="44" y2="79" class="ex-body"/><line x1="50" y1="56" x2="56" y2="79" class="ex-body"/><ellipse cx="44" cy="70" rx="3.5" ry="7" class="ex-muscle"/><ellipse cx="56" cy="70" rx="3.5" ry="7" class="ex-muscle"/></g></svg>`,
        shrug: `<svg viewBox="0 0 100 100"><circle cx="50" cy="24" r="6.5" class="ex-head"/><line x1="50" y1="31" x2="50" y2="62" class="ex-body"/><polyline points="50,62 42,88" class="ex-body"/><polyline points="50,62 58,88" class="ex-body"/><g class="anim-shrug"><polygon points="36,38 50,28 64,38 58,42 42,42" class="ex-muscle"/><line x1="36" y1="38" x2="36" y2="64" class="ex-body"/><line x1="64" y1="38" x2="64" y2="64" class="ex-body"/><rect x="31" y="62" width="10" height="6" rx="2" class="ex-plate"/><rect x="59" y="62" width="10" height="6" rx="2" class="ex-plate"/></g></svg>`
      };
      return svgs[p] || svgs.bench;
    }

    
    // ===== LIVE EXERCISE GIF LIBRARY: hasaneyldrm/exercises-dataset =====
    const DS_BASES = [
      'https://cdn.jsdelivr.net/gh/hasaneyldrm/exercises-dataset@main/',
      'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/'
    ];
    let dsBase = DS_BASES[0];
    let dsLoaded = false;
    let dsByName = [];
    let dsMatchCache = new Map();

    // Known high-precision synonym overrides for Jeff Nippard / sc.jpeg names -> exercises-dataset names
    const GIF_ALIASES = {
      'flat bench press (barbell)': 'barbell bench press',
      'bench press': 'barbell bench press',
      'larsen press': 'barbell bench press',
      'barbell bench press': 'barbell bench press',
      'db bench press': 'dumbbell bench press',
      'incline db press': 'dumbbell incline bench press',
      'low incline db press': 'dumbbell incline bench press',
      'high-incline smith machine press': 'smith incline bench press',
      'machine chest press': 'lever chest press',
      'lat pulldown (pronated grip)': 'cable lat pulldown',
      'lat pulldown': 'cable lat pulldown',
      'neutral-grip lat pulldown': 'cable neutral grip lat pulldown',
      'omni-grip lat pulldown': 'cable lat pulldown',
      '1-arm half kneeling lat pulldown': 'cable one arm lat pulldown',
      'barbell row': 'barbell bent over row',
      'pendlay row': 'barbell pendlay row',
      'cable seated row': 'cable seated row',
      'incline chest-supported db row': 'dumbbell incline row',
      'chest-supported row': 'lever seated row',
      'machine low row': 'lever seated row',
      'lateral raises (dumbbell)': 'dumbbell lateral raise',
      'db lateral raise': 'dumbbell lateral raise',
      'egyptian cable lateral raise': 'cable lateral raise',
      'lean-in constant tension db lateral raise': 'dumbbell lateral raise',
      'cross-body cable y-raise (side delt)': 'cable lateral raise',
      'single arm tricep pushdown': 'cable one arm tricep pushdown',
      'single-arm tricep pressdown': 'cable one arm tricep pushdown',
      'triceps pressdown': 'cable pushdown',
      'overhead cable triceps extension': 'cable overhead triceps extension',
      'overhead triceps extension': 'cable overhead triceps extension',
      'cable triceps kickback': 'cable kickback',
      'db triceps kickback': 'dumbbell kickback',
      'db skull crusher': 'dumbbell lying triceps extension',
      'unilateral preacher curl (dumbbell)': 'dumbbell preacher curl',
      'ez-bar curl': 'ez barbell curl',
      'db curl': 'dumbbell biceps curl',
      'cable curl': 'cable curl',
      'hammer cheat curl': 'dumbbell hammer curl',
      'hammer curl': 'dumbbell hammer curl',
      'high cable crunch (rope)': 'cable kneeling crunch',
      'cable crunch': 'cable kneeling crunch',
      'decline plate-weighted crunch': 'decline crunch',
      'squat': 'barbell full squat',
      'back squat': 'barbell full squat',
      'pause squat (back off)': 'barbell full squat',
      'front squat': 'barbell front squat',
      'hack squat': 'sled hack squat',
      'db bulgarian split squat': 'dumbbell single leg split squat',
      'goblet squat': 'dumbbell goblet squat',
      'barbell rdl': 'barbell romanian deadlift',
      'db rdl': 'dumbbell romanian deadlift',
      'dumbbell rdl': 'dumbbell romanian deadlift',
      'deadlift': 'barbell deadlift',
      'reset deadlift': 'barbell deadlift',
      'walking lunge': 'dumbbell lunge',
      'leg extension': 'lever leg extension',
      'seated leg curl': 'lever seated leg curl',
      'lying leg curl': 'lever lying leg curl',
      'nordic ham curl': 'nordic hamstring curl',
      'glute-ham raise': 'glute ham raise',
      'leg press toe press': 'sled calf press on leg press',
      'seated calf raise': 'lever seated calf raise',
      'standing calf raise': 'lever standing calf raise',
      'barbell overhead press': 'barbell standing overhead press',
      'standing dumbbell arnold press': 'dumbbell arnold press',
      'seated db shoulder press': 'dumbbell seated shoulder press',
      'machine shoulder press': 'lever shoulder press',
      'reverse pec deck': 'lever seated reverse fly',
      'reverse cable flye': 'cable rear delt fly',
      'seated face pull': 'cable face pull',
      'pec deck': 'lever seated fly',
      'db flye': 'dumbbell fly',
      'cable crossover ladder': 'cable cross-over',
      'weighted pull-up': 'pull-up',
      'pull-up': 'pull-up',
      'chin-up': 'chin-up',
      'db shrug': 'dumbbell shrug',
      'cable shrug-in': 'cable shrug',
      'plank': 'front plank',
      'ab wheel rollout': 'wheel rollout',
      '1" block pull': 'barbell deadlift',
      '2" block pull': 'barbell deadlift',
      '4" block pull': 'barbell deadlift',
      '6" block pull': 'barbell deadlift',
      '1-arm bottom-half overhead cable tricep extensions': 'cable overhead triceps extension',
      '1-arm db preacher curl': 'dumbbell one arm preacher curl',
      '1-arm half-kneeling lat pulldown': 'cable one arm lat pulldown',
      'a1. bottom-half db lat pullover': 'dumbbell pullover',
      'a1. press-around': 'cable one arm chest fly',
      'a1: cable crunch (abs)': 'cable kneeling crunch',
      'a1: ez bar pronated curl': 'ez barbell reverse curl',
      'a1: ez-bar modified bicep 21\'s': 'ez barbell curl',
      'a1: eccentric-accentuated ez bar or barbell curl': 'ez barbell curl',
      'a1: glute-ham raise [or nordic ham curl]': 'glute ham raise',
      'a1: hammer curl': 'dumbbell hammer curl',
      'a1: lean-in constant tension db lateral raise': 'dumbbell lateral raise',
      'a1: sissy squat': 'sissy squat',
      'a1: weighted crunch': 'weighted crunch',
      'a2. lat static stretch 30s': 'cable lat pulldown',
      'a2. pec static stretch 30s': 'dumbbell fly',
      'a2: bicep static stretch (30s)': 'dumbbell biceps curl',
      'a2: cable shrug-in (traps)': 'cable shrug',
      'a2: ez bar supinated curl': 'ez barbell curl',
      'a2: long-lever plank (optional)': 'front plank',
      'a2: nordic ham curl': 'nordic hamstring curl',
      'a2: prisoner back extension': 'hyperextension',
      'a2: rope overhead triceps extension': 'cable rope overhead triceps extension',
      'a2: side delt static stretch (30s)': 'dumbbell lateral raise',
      'a2: single-arm overhead triceps extension': 'cable one arm overhead triceps extension',
      'alternating db curl': 'dumbbell alternate biceps curl',
      'b1: cable curl': 'cable curl',
      'b1: concentration curl': 'dumbbell concentration curl',
      'b1: reverse pec deck (protracted scapulae)': 'lever seated reverse fly',
      'b2: cable triceps kickback': 'cable kickback',
      'b2: db lateral raise swing': 'dumbbell lateral raise',
      'b2: reverse pec deck (actively go through a protraction/retraction rom)': 'lever seated reverse fly',
      'b2: reverse pec deck (protraction/retraction rom)': 'lever seated reverse fly',
      'band pull-apart': 'band pull apart',
      'barbell bench press (back off)': 'barbell bench press',
      'barbell bench press (rpe 9.5 amrap)': 'barbell bench press',
      'barbell or ez bar curl': 'barbell curl',
      'barbell or dumbbell isometric hold (grip work)': 'dumbbell farmers walk',
      'bayesian cable curl': 'cable curl',
      'bayesian curl': 'cable curl',
      'bench press (back off amrap)': 'barbell bench press',
      'bench press (top set)': 'barbell bench press',
      'bent-over cable pec flye': 'cable cross-over',
      'bottom-half preacher curl': 'dumbbell preacher curl',
      'bulgarian split squat': 'dumbbell single leg split squat',
      'c1: plate shrug': 'barbell shrug',
      'c1: standing calf raise': 'lever standing calf raise',
      'c2: l-sit hold': 'hanging leg raise',
      'c2: neck flexion/extension (optional)': 'neck flexion',
      'cable pull-through': 'cable pull through',
      'cable reverse flye': 'cable rear delt fly',
      'close-grip barbell incline press': 'barbell incline bench press',
      'close-grip seated cable row': 'cable seated row',
      'close-grip bench press': 'barbell close grip bench press',
      'close-grip incline barbell bench press': 'barbell incline bench press',
      'constant-tension cable kneeling pullover': 'cable straight arm pulldown',
      'constant-tension cable triceps kickback': 'cable kickback',
      'corpse crunch': 'crunch',
      'deficit push-up': 'push-up',
      'diamond push up': 'diamond push-up',
      'diamond pushup': 'diamond push-up',
      'dip': 'triceps dip',
      'dumbbell walking lunge': 'dumbbell lunge',
      'dumbbell lateral raise 21s': 'dumbbell lateral raise',
      'dumbbell lateral raise iso-hold': 'dumbbell lateral raise',
      'ez-bar curl (heavy)': 'ez barbell curl',
      'eccentric-accentuated cable lateral raise, constant-tension cable lateral raise': 'cable lateral raise',
      'eccentric-accentuated barbell skull crusher': 'barbell lying triceps extension',
      'eccentric-accentuated leg extension': 'lever leg extension',
      'eccentric-accentuated pull-up': 'pull-up',
      'egyptian lateral raise': 'cable lateral raise',
      'enhanced-eccentric calf raise': 'lever standing calf raise',
      'floor skull crusher (heavy)': 'barbell lying triceps extension',
      'front squat [or box squat]': 'barbell front squat',
      'glute ham raise': 'glute ham raise',
      'glute-ham raise [or nordic ham curl]': 'glute ham raise',
      'hammer "cheat" curl': 'dumbbell hammer curl',
      'hanging leg raise': 'hanging leg raise',
      'helms row': 'dumbbell incline row',
      'hip abduction': 'lever seated hip abduction',
      'incline dumbbell curl': 'dumbbell incline curl',
      'incline dumbbell shrug': 'dumbbell shrug',
      'inverse zottman curl': 'dumbbell zottman curl',
      'kroc row': 'dumbbell one arm bent over row',
      'l-sit hold': 'hanging leg raise',
      'llpt plank': 'front plank',
      'lat pulldown (failure set)': 'cable lat pulldown',
      'lat pulldown (feeder sets)': 'cable lat pulldown',
      'lateral raise (choice)': 'dumbbell lateral raise',
      'leg press': 'sled 45 leg press',
      'leg curl (choice)': 'lever seated leg curl',
      'machine "strict form" row': 'lever seated row',
      'machine lateral raise': 'lever lateral raise',
      'machine lateral raise (+ myoreps)': 'lever lateral raise',
      'machine shrug': 'lever shrug',
      'meadows row': 'barbell one arm bent over row',
      'med-ball close grip push up': 'close grip push-up',
      'multi-height cable crossover': 'cable cross-over',
      'n1-style cross-body bicep curl': 'dumbbell cross body hammer curl',
      'n1-style cross-body cable bicep curl': 'cable curl',
      'n1-style cross-body triceps extension': 'cable one arm tricep pushdown',
      'neck flexion/extension (optional)': 'neck flexion',
      'omni-direction face pull': 'cable face pull',
      'omni-grip machine chest-supported row': 'lever seated row',
      'one-arm row': 'dumbbell one arm bent over row',
      'opposite stance deadlift': 'barbell sumo deadlift',
      'pause barbell bench press': 'barbell bench press',
      'pause db incline press': 'dumbbell incline bench press',
      'pec flye': 'lever seated fly',
      'pendlay row / bent over row': 'barbell pendlay row',
      'pin squat': 'barbell full squat',
      'pinch grip curl': 'dumbbell hammer curl',
      'plate front raise': 'plate front raise',
      'prone trap raise': 'dumbbell incline y raise',
      'pull-up (1 amrap set)': 'pull-up',
      'roman chair leg raise': 'captains chair leg raise',
      'rope facepull': 'cable face pull',
      'rope overhead triceps extension': 'cable rope overhead triceps extension',
      'slow barbell row (3 up, 3 down)': 'barbell bent over row',
      'seated cable row': 'cable seated row',
      'single-arm pulldown': 'cable one arm lat pulldown',
      'single-leg hip thrust': 'barbell hip thrust',
      'sliding leg curl': 'lever lying leg curl',
      'slow seated leg curl (3 up, 3 down)': 'lever seated leg curl',
      'slow-eccentric leg extension': 'lever leg extension',
      'squat or machine squat': 'barbell full squat',
      'squeeze-only triceps pressdown + stretch-only overhead triceps extension': 'cable pushdown',
      'stiff-leg deadlift': 'barbell stiff leg deadlift',
      'triceps pressdown 21s': 'cable pushdown',
      'unilateral leg curl (choice)': 'lever seated leg curl',
      'unilateral leg press': 'sled 45 leg press',
      'unilateral standing calf raise': 'lever standing calf raise',
      'wall slide': 'dumbbell shoulder press',
      'weighted dip': 'weighted triceps dip',
      'weighted eccentric-overload pull-up': 'pull-up',
      'weighted neutral-grip pull-up': 'pull-up',
      'wide-grip cable row': 'cable seated row',
      'wide-grip pull-up': 'wide grip pull-up',
      'wide-grip lat pulldown': 'cable lat pulldown'
    };

    function normEx(str) {
      return (str || '').toLowerCase()
        .replace(/\[.*?\]|\(.*?\)/g, ' ')
        .replace(/^(a1|a2|b1|b2|c1|c2)[:.]\s*/i, '').replace(/\b(omni-grip|omni-direction|constant-tension|eccentric-accentuated|enhanced-eccentric|slow-eccentric|unilateral|weighted)\b/g, ' ')
        .replace(/\bdb\b/g, 'dumbbell')
        .replace(/\bbb\b/g, 'barbell')
        .replace(/\brdl\b/g, 'romanian deadlift')
        .replace(/\bohp\b/g, 'overhead press')
        .replace(/\btriceps\b/g, 'tricep')
        .replace(/\bbiceps\b/g, 'bicep')
        .replace(/\bflye\b/g, 'fly')
        .replace(/\bpressdown\b/g, 'pushdown')
        .replace(/[^a-z0-9\s]/g, ' ')
        .replace(/\s+/g, ' ').trim();
    }

    function matchGifRecord(name) {
      if (!dsLoaded || !name) return null;
      const cacheKey = name.toLowerCase();
      if (dsMatchCache.has(cacheKey)) return dsMatchCache.get(cacheKey);
      const alias = GIF_ALIASES[cacheKey];
      const q = normEx(alias || name);
      if (!q) { dsMatchCache.set(cacheKey, null); return null; }

      // 1. Exact normalized match
      let best = dsByName.find(x => x.norm === q) || null;
      // 2. Token overlap scoring
      if (!best) {
        const qTokens = q.split(' ').filter(t => t.length > 1);
        let bestScore = 0;
        for (const item of dsByName) {
          let hits = 0;
          for (const t of qTokens) {
            if (item.norm.includes(t)) hits++;
          }
          if (hits === 0) continue;
          const score = (hits / Math.max(qTokens.length, 1)) * 2 + (hits / Math.max(item.tokens.length, 1));
          if (score > bestScore) { bestScore = score; best = item; }
        }
        if (bestScore < 1.05) best = null;
      }
      const res = best ? best.raw : null;
      dsMatchCache.set(cacheKey, res);
      return res;
    }

    function renderExerciseMedia(name, muscle, sizeClass = 'w-full h-full') {
      const rec = matchGifRecord(name);
      if (rec && rec.gif_url) {
        const gifUrl = dsBase + rec.gif_url;
        const imgUrl = rec.image ? (dsBase + rec.image) : '';
        return `<img src="${gifUrl}" ${imgUrl ? `data-thumb="${imgUrl}"` : ''} alt="${(name || '').replace(/"/g, '&quot;')}" loading="lazy" decoding="async" class="${sizeClass} object-contain bg-white rounded-lg" onerror="if(this.dataset.thumb && this.src!==this.dataset.thumb){this.src=this.dataset.thumb;}else{this.parentElement.innerHTML=window.__fallbackSvg(this.alt,'${muscle}');}" />`;
      }
      return `<div class="${sizeClass} flex flex-col items-center justify-center bg-slate-50 text-slate-500 p-4 text-center rounded-xl border border-slate-200/80"><div class="w-12 h-12 rounded-2xl bg-red-500/10 text-red-500 flex items-center justify-center mb-2"><svg viewBox="0 0 24 24" class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 12h16M7 8v8M17 8v8M5 9.5v5M19 9.5v5"/></svg></div><div class="text-xs font-extrabold text-slate-700 leading-snug">${(name || '').replace(/</g, '&lt;')}</div><div class="text-[10px] text-slate-400 mt-1">${!dsLoaded ? (state.lang === 'en' ? 'Loading animation…' : 'جاري تحميل الصورة…') : 'GIF unavailable • Switch to Video'}</div></div>`;
    }
    window.__fallbackSvg = (name, muscle) => `<div class="w-full h-full flex flex-col items-center justify-center bg-slate-50 text-slate-500 p-4 text-center rounded-xl border border-slate-200/80"><div class="w-12 h-12 rounded-2xl bg-red-500/10 text-red-500 flex items-center justify-center mb-2"><svg viewBox="0 0 24 24" class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 12h16M7 8v8M17 8v8M5 9.5v5M19 9.5v5"/></svg></div><div class="text-xs font-extrabold text-slate-700 leading-snug">${(name || '').replace(/</g, '&lt;')}</div><div class="text-[10px] text-slate-400 mt-1">GIF unavailable • Switch to Video</div></div>`;

    const GIF_CACHE_KEY = 'iron_atlas_gif_index_v1';
    function hydrateGifIndex(arr, base) {
      dsBase = base;
      dsByName = arr.map(raw => {
        const norm = normEx(raw.name);
        return { norm, tokens: norm.split(' ').filter(t => t.length > 1), raw };
      });
      dsLoaded = true;
      dsMatchCache.clear();
    }
    const GIF_CACHE_TTL = 7 * 24 * 60 * 60 * 1000;
    function refreshMediaViews() {
      if (state.view === 'workout') renderExercises();
      else if (state.view === 'gymmode') renderGymMode();
      else if (state.view === 'library') renderLibrary();
      lucide.createIcons();
    }
    async function loadExercisesDataset() {
      const badge = document.getElementById('dsStatusBadge');
      // Instant load from localStorage; skip the network while the copy is fresh.
      try {
        const parsed = JSON.parse(localStorage.getItem(GIF_CACHE_KEY));
        if (parsed && Array.isArray(parsed.arr) && parsed.arr.length > 100) {
          hydrateGifIndex(parsed.arr, parsed.base || DS_BASES[0]);
          if (badge) badge.textContent = `GIF Library: ${dsByName.length} ✓`;
          refreshMediaViews();
          if (Date.now() - (parsed.at || 0) < GIF_CACHE_TTL) return;
        }
      } catch (e) {}
      if (!dsLoaded && badge) badge.textContent = state.lang === 'en' ? 'Syncing GIFs…' : 'جاري تحميل صور GIF…';
      for (const base of DS_BASES) {
        try {
          const resp = await fetch(base + 'data/exercises.json');
          if (!resp.ok) continue;
          let arr = await resp.json();
          // Keep only the fields the app uses (much smaller, fits in localStorage)
          if (Array.isArray(arr)) arr = arr.map(({ name, gif_url, image }) => ({ name, gif_url, image }));
          if (Array.isArray(arr) && arr.length > 100) {
            dsBase = base;
            dsByName = arr.map(raw => {
              const norm = normEx(raw.name);
              return { norm, tokens: norm.split(' ').filter(t => t.length > 1), raw };
            });
            dsLoaded = true;
            dsMatchCache.clear();
            try { localStorage.setItem(GIF_CACHE_KEY, JSON.stringify({ base, arr, at: Date.now() })); } catch (e) {}
            if (badge) {
              badge.textContent = `GIF Library: ${arr.length} ✓`;
              badge.classList.remove('text-amber-400');
              badge.classList.add('text-emerald-400');
            }
            // Refresh active view so GIFs appear immediately
            if (state.view === 'workout') { renderExercises(); lucide.createIcons(); }
            if (state.view === 'gymmode') { renderGymMode(); lucide.createIcons(); }
            if (state.view === 'library') renderLibrary();
            return;
          }
        } catch (e) {}
      }
      if (badge) {
        badge.textContent = state.lang === 'en' ? 'Demo SVG Mode' : 'وضع الرسوم المتحركة';
      }
    }


    
    // ===== IN-APP VIDEO PLAYBACK, REGISTRY & MEDIA SWITCHER =====
    let activeVideoKey = null; // Single active video key across entire app (ensures only 1 iframe plays at a time)
    let modalMode = 'gif';
    let modalCurrentIdx = 0;
    let gmMode = 'gif';
    let mmFilter = 'all';

    const slugId = name => (name || '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');

    function parseYouTube(url) {
      if (!url || typeof url !== 'string') return null;
      const u = url.trim();
      let id = '', start = 0;
      const mShort = u.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/);
      const mWatch = u.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
      const mEmbed = u.match(/youtube(?:-nocookie)?\.com\/embed\/([a-zA-Z0-9_-]{11})/);
      const mShorts = u.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/);
      id = (mShort && mShort[1]) || (mWatch && mWatch[1]) || (mEmbed && mEmbed[1]) || (mShorts && mShorts[1]) || '';
      if (!id) return null;
      const mt = u.match(/[?&](?:t|start)=(\d+)/);
      if (mt) start = parseInt(mt[1], 10) || 0;
      const embedUrl = `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1&playsinline=1${start ? `&start=${start}` : ''}`;
      return { id, start, embedUrl, externalUrl: u };
    }

    function getMediaRecord(name, rawUrl) {
      const id = slugId(name);
      const ov = (state.mediaOverrides && state.mediaOverrides[id]) || null;
      const effectiveUrl = ov && ov.url !== undefined ? ov.url : (rawUrl || '');
      const status = ov && ov.status ? ov.status : (effectiveUrl ? 'verified' : 'missing');
      const yt = status === 'rejected' ? null : parseYouTube(effectiveUrl);
      const gifRec = matchGifRecord(name);
      return {
        id,
        name,
        gifUrl: gifRec && gifRec.gif_url ? (dsBase + gifRec.gif_url) : '',
        thumbUrl: gifRec && gifRec.image ? (dsBase + gifRec.image) : '',
        hasGif: Boolean(gifRec && gifRec.gif_url),
        yt,
        status,
        rawUrl: effectiveUrl,
        attribution: gifRec ? '© Gym visual — https://gymvisual.com/' : 'Iron Atlas Animated Vector'
      };
    }

    function buildEmbedFrameHtml(yt, title, backActionAttr) {
      const safeTitle = (title || 'Exercise Video').replace(/"/g, '&quot;');
      return `
        <div class="w-full h-full flex flex-col bg-slate-950 rounded-xl overflow-hidden relative">
          <div class="relative w-full aspect-video bg-black flex-1 flex items-center justify-center">
            <iframe
              src="${yt.embedUrl}"
              title="${safeTitle}"
              class="w-full h-full border-0"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerpolicy="strict-origin-when-cross-origin"
              allowfullscreen>
            </iframe>
          </div>
          <div class="flex items-center justify-between gap-2 px-2.5 py-1.5 bg-slate-900 text-[10px] font-bold">
            <button ${backActionAttr} class="text-slate-200 hover:text-white inline-flex items-center gap-1">
              <span>↩</span> <span>${state.lang === 'en' ? 'Back to GIF' : 'رجوع للـ GIF'}</span>
            </button>
            <a href="${yt.externalUrl}" target="_blank" rel="noopener noreferrer" class="text-red-400 hover:underline inline-flex items-center gap-1">
              <span>YouTube ↗</span>
            </a>
          </div>
        </div>`;
    }

    function renderMediaTogglePills(isVideo, hasVideo, toggleAttrsGif, toggleAttrsVid) {
      return `
        <div class="w-full grid grid-cols-2 gap-1 p-1 rounded-lg bg-slate-100 border border-slate-200/80 mb-2">
          <button ${toggleAttrsGif} class="py-1 px-2 rounded-md text-[10px] font-extrabold transition ${!isVideo ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}">
            GIF
          </button>
          ${hasVideo
            ? `<button ${toggleAttrsVid} class="py-1 px-2 rounded-md text-[10px] font-extrabold transition inline-flex items-center justify-center gap-1 ${isVideo ? 'bg-red-600 text-white shadow-sm' : 'text-red-600 hover:bg-red-50'}">▶ ${state.lang === 'en' ? 'Video' : 'فيديو'}</button>`
            : `<span class="py-1 px-2 rounded-md text-[10px] font-bold text-slate-400 text-center cursor-not-allowed">${state.lang === 'en' ? 'No Video' : 'لا يوجد فيديو'}</span>`
          }
        </div>`;
    }

    // ===== MEDIA MANAGEMENT DASHBOARD =====
    function renderMediaAdmin() {
      const q = (document.getElementById('mmSearch').value || '').trim().toLowerCase();
      const rows = uniqueLibrary.map(e => {
        const rec = getMediaRecord(e.name, e.url);
        return { ...e, rec };
      });
      const vCount = rows.filter(r => r.rec.yt && r.rec.status !== 'rejected').length;
      const missCount = rows.filter(r => !r.rec.yt || r.rec.status === 'rejected').length;
      document.getElementById('mmVerifiedBadge').textContent = `Verified Videos: ${vCount}`;
      document.getElementById('mmMissingBadge').textContent = `Missing: ${missCount}`;

      const filtered = rows.filter(({ name, rec }) => {
        if (q && !name.toLowerCase().includes(q)) return false;
        if (mmFilter === 'verified') return Boolean(rec.yt) && rec.status !== 'rejected';
        if (mmFilter === 'missing_video') return !rec.yt && rec.status !== 'rejected';
        if (mmFilter === 'missing_gif') return !rec.hasGif;
        if (mmFilter === 'rejected') return rec.status === 'rejected';
        return true;
      });

      document.getElementById('mmList').innerHTML = filtered.map(({ name, muscle, rec }) => `
        <div class="surface rounded-2xl p-4 flex flex-col sm:flex-row gap-3.5 items-stretch">
          <div class="w-full sm:w-28 h-28 bg-white rounded-xl p-1.5 flex items-center justify-center shrink-0 border border-slate-200/80">
            ${renderExerciseMedia(name, muscle)}
          </div>
          <div class="flex-1 min-w-0 space-y-2">
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <div class="text-xs font-extrabold ltr text-right truncate">${name}</div>
                <div class="text-[10px] muted mt-0.5 flex items-center gap-2 flex-wrap">
                  <span>${mLabel(muscle)}</span>
                  <span class="${rec.hasGif ? 'text-emerald-400' : 'text-amber-400'} font-bold">${rec.hasGif ? 'GIF ✓' : 'GIF Missing'}</span>
                  <span class="${rec.yt ? 'text-emerald-400' : (rec.status === 'rejected' ? 'text-red-400' : 'text-amber-400')} font-bold">${rec.yt ? 'Video ✓' : (rec.status === 'rejected' ? 'Rejected' : 'Video Missing')}</span>
                </div>
              </div>
              <span class="text-[9px] num muted px-1.5 py-0.5 rounded surface-2 shrink-0">${rec.id.slice(0, 14)}</span>
            </div>
            <div class="flex gap-1.5">
              <input type="url" data-mm-url="${rec.id}" value="${(rec.rawUrl || '').replace(/"/g, '&quot;')}" placeholder="https://youtu.be/..." class="flex-1 surface-2 rounded-lg px-2.5 py-1.5 text-[11px] ltr focus:outline-none focus:border-red-500" />
            </div>
            <div class="flex flex-wrap gap-1.5 text-[10px] font-bold">
              <button data-mm-save="${rec.id}" class="px-2.5 py-1 rounded-md bg-emerald-600/20 border border-emerald-500/40 text-emerald-400 hover:bg-emerald-600/30">اعتماد وحفظ</button>
              <button data-mm-reject="${rec.id}" class="px-2.5 py-1 rounded-md bg-red-600/15 border border-red-500/30 text-red-400 hover:bg-red-600/25">رفض</button>
              ${rec.yt ? `<a href="${rec.yt.externalUrl}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1 rounded-md btn-ghost">فتح الرابط ↗</a>` : ''}
            </div>
          </div>
        </div>
      `).join('');

      document.querySelectorAll('[data-mm-save]').forEach(b => b.addEventListener('click', () => {
        const id = b.dataset.mmSave;
        const inp = document.querySelector(`[data-mm-url="${id}"]`);
        const url = inp ? inp.value.trim() : '';
        if (!state.mediaOverrides) state.mediaOverrides = {};
        if (url && !parseYouTube(url)) { toast('الرجاء إدخال رابط YouTube صحيح'); return; }
        state.mediaOverrides[id] = { url, status: url ? 'verified' : 'missing' };
        saveState(); renderMediaAdmin(); toast('تم حفظ حالة الفيديو بنجاح!');
      }));
      document.querySelectorAll('[data-mm-reject]').forEach(b => b.addEventListener('click', () => {
        const id = b.dataset.mmReject;
        if (!state.mediaOverrides) state.mediaOverrides = {};
        state.mediaOverrides[id] = { url: '', status: 'rejected' };
        saveState(); renderMediaAdmin(); toast('تم رفض الفيديو وإعادته للـ GIF');
      }));
      lucide.createIcons();
    }

    // ===== Data Accessors =====
    if (!PROGRAMS[state.progIdx]) { state.progIdx = 0; state.phaseIdx = 0; state.weekIdx = 0; state.dayIdx = 0; }
    const activeProgram = () => PROGRAMS[state.progIdx] || PROGRAMS[0];
    const activePhase = () => activeProgram().phases[state.phaseIdx] || activeProgram().phases[0];
    const activeWeek = () => activePhase().weeks[state.weekIdx] || activePhase().weeks[0];
    const activeDay = () => activeWeek().days[state.dayIdx] || activeWeek().days[0];
    const dayKeyFor = (pIdx, phIdx, wIdx, dIdx) => `${PROGRAMS[pIdx].id}__${PROGRAMS[pIdx].phases[phIdx].id}__w${wIdx}__d${dIdx}`;
    const dayKey = () => dayKeyFor(state.progIdx, state.phaseIdx, state.weekIdx, state.dayIdx);
    const exKey = idx => `${dayKey()}__e${idx}`;
    const getDayExercises = () => (activeDay().exercises || []).concat(state.customEx[dayKey()] || []);

    function parseSetCount(s) {
      const m = String(s || '').match(/\d+/);
      return Math.max(1, Math.min(m ? parseInt(m[0], 10) : 3, 10));
    }
    function parseRestSeconds(r) {
      const s = String(r || '').toLowerCase();
      if (!s || s === '0 min' || s === '0') return 60;
      const m = s.match(/(\d+(?:\.\d+)?)/);
      if (!m) return 90;
      const v = parseFloat(m[1]);
      return s.includes('min') ? Math.round(v * 60) : Math.round(v);
    }
    function calcPb2Load(ex) {
      if (!ex.pct1rm) return '';
      const n = ex.name.toLowerCase();
      let base = n.includes('squat') ? state.orm.squat : (n.includes('bench') || n.includes('larsen')) ? state.orm.bench : (n.includes('deadlift') || n.includes('block pull')) ? state.orm.deadlift : (n.includes('ohp') || n.includes('overhead press')) ? state.orm.ohp : 0;
      if (!base) return '';
      const ms = String(ex.pct1rm).match(/(\d+(?:\.\d+)?)/g);
      if (!ms) return '';
      const step = state.unit === 'kg' ? 2.5 : 5;
      const rd = v => Math.round(v / step) * step;
      const pctStr = String(ex.pct1rm);
      const toFrac = v => (!pctStr.includes('%') && v <= 1.2) ? v : (v / 100);
      return ms.length >= 2 ? `${rd(base * toFrac(parseFloat(ms[0])))}-${rd(base * toFrac(parseFloat(ms[1])))} ${state.unit}` : `${rd(base * toFrac(parseFloat(ms[0])))} ${state.unit}`;
    }
    function getVariant(ex, idx) {
      const sw = state.swaps[exKey(idx)] || 0;
      if (sw === 1 && ex.sub1) return { name: ex.sub1, url: ex.sub1_url || ex.url, swapped: 1 };
      if (sw === 2 && ex.sub2) return { name: ex.sub2, url: ex.sub2_url || ex.url, swapped: 2 };
      return { name: ex.name, url: ex.url, swapped: 0 };
    }
    function getDayStats(pIdx, phIdx, wIdx, dIdx) {
      const dk = dayKeyFor(pIdx, phIdx, wIdx, dIdx);
      const day = PROGRAMS[pIdx].phases[phIdx].weeks[wIdx].days[dIdx];
      const exs = (day.exercises || []).concat(state.customEx[dk] || []);
      let total = 0, done = 0;
      exs.forEach((ex, i) => {
        const sc = parseSetCount(ex.sets);
        total += sc;
        const logs = state.logs[`${dk}__e${i}`] || [];
        done += logs.filter(l => l.done).length;
      });
      return { total, done, pct: total ? Math.round((done / total) * 100) : 0, count: exs.length };
    }

    // ===== I18N Apply =====
    function applyLanguage() {
      const isEn = state.lang === 'en';
      document.documentElement.lang = state.lang;
      document.documentElement.dir = isEn ? 'ltr' : 'rtl';
      document.getElementById('langToggle').textContent = isEn ? 'AR' : 'EN';
      document.querySelectorAll('[data-i18n]').forEach(el => {
        const k = el.dataset.i18n;
        if (I18N[state.lang][k]) el.textContent = I18N[state.lang][k];
      });
      document.querySelectorAll('.unit-label').forEach(el => el.textContent = state.unit);
      document.getElementById('unitToggle').textContent = state.unit.toUpperCase();
      if (typeof updateTimerUI === 'function' && document.getElementById('gmTimerStart')) updateTimerUI();
    }

    function updateSidebarSummary() {
      const p = activeProgram();
      const st = getDayStats(state.progIdx, state.phaseIdx, state.weekIdx, state.dayIdx);
      document.getElementById('sidebarProgName').textContent = p.title;
      document.getElementById('sidebarPct').textContent = `${st.pct}%`;
      document.getElementById('sidebarProgressBar').style.width = `${st.pct}%`;
    }

    // ===== VIEW SWITCHER =====
    const VIEW_TITLES = {
      dashboard: ['لوحة الأداء', 'Dashboard'],
      programs: ['البرامج التدريبية', 'Program Library'],
      workout: ['جلسة التمرين', 'Workout Session'],
      gymmode: ['وضع الجيم', 'Gym Mode'],
      library: ['مكتبة التمارين', 'Exercise Library'],
      calendar: ['الجدول والتقويم', 'Schedule & Calendar'],
      analytics: ['العضلات والإحصائيات', 'Analytics & Muscle Map'],
      tools: ['أدوات المدرب', 'Coach Tools'],
      media: ['إدارة الوسائط', 'Media Registry']
    };

    function switchView(v) {
      state.view = v;
      saveState();
      Object.keys(VIEW_TITLES).forEach(id => {
        const sec = document.getElementById(`view-${id}`);
        if (sec) sec.classList.toggle('hidden', id !== v);
      });
      document.querySelectorAll('.nav-item').forEach(b => b.classList.toggle('active', b.dataset.nav === v));
      document.querySelectorAll('.mnav-btn').forEach(b => {
        const active = b.dataset.nav === v;
        b.classList.toggle('text-red-500', active);
        b.classList.toggle('muted', !active);
      });
      document.getElementById('topbarBreadcrumb').textContent = VIEW_TITLES[v][state.lang === 'en' ? 1 : 0];
      document.getElementById('topbarSub').textContent = `${activeProgram().title} • ${activePhase().name} • ${activeWeek().name}`;
      updateSidebarSummary();

      if (v === 'dashboard') renderDashboard();
      if (v === 'programs') renderPrograms();
      if (v === 'workout') renderWorkoutView();
      if (v === 'gymmode') renderGymMode();
      if (v === 'library') renderLibrary();
      if (v === 'calendar') renderCalendar();
      if (v === 'analytics') renderAnalytics();
      if (v === 'tools') { update1rmCalc(); updatePlateCalc(); }
      if (v === 'media') renderMediaAdmin();
      if (v !== 'workout' && v !== 'gymmode') activeVideoKey = null;

      lucide.createIcons();
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    // ===== RENDER: DASHBOARD =====
    function renderDashboard() {
      const p = activeProgram();
      const ph = activePhase();
      const w = activeWeek();
      const d = activeDay();
      const st = getDayStats(state.progIdx, state.phaseIdx, state.weekIdx, state.dayIdx);
      const totalDays = p.phases.reduce((a, x) => a + x.weeks.reduce((b, y) => b + y.days.length, 0), 0);

      document.getElementById('dashHeroTitle').textContent = state.lang === 'en' ? p.title : (p.titleAr || p.title);
      document.getElementById('dashHeroDesc').textContent = state.lang === 'en' ? (p.descEn || ph.subtitle) : (p.desc || ph.subtitle);
      document.getElementById('dashProgMeta').textContent = `${p.phases.length} Phases • ${totalDays} Days`;

      document.getElementById('dashNextDayTitle').textContent = d.name;
      document.getElementById('dashNextDaySub').textContent = `${ph.name} • ${w.name} • ${st.count} Exercises`;

      const circ = 163.36;
      document.getElementById('dashRing').style.strokeDashoffset = String(circ - (circ * st.pct / 100));
      document.getElementById('dashRingPct').textContent = `${st.pct}%`;

      const exs = getDayExercises();
      document.getElementById('dashNextPreview').innerHTML = exs.slice(0, 4).map((ex, i) => `
        <div class="flex items-center justify-between text-xs gap-2">
          <span class="truncate ltr text-2 font-semibold">${i + 1}. ${ex.name}</span>
          <span class="num muted font-bold shrink-0">${ex.sets}×${ex.reps}</span>
        </div>
      `).join('');

      // Real KPIs computed from user logs + library
      let loggedSets = 0, completedDays = 0;
      Object.values(state.logs).forEach(arr => { if (Array.isArray(arr)) loggedSets += arr.filter(l => l.done).length; });
      p.phases.forEach((phx, phi) => phx.weeks.forEach((wx, wi) => wx.days.forEach((dx, di) => {
        if (getDayStats(state.progIdx, phi, wi, di).pct === 100) completedDays++;
      })));

      document.getElementById('dashKpis').innerHTML = `
        <div class="surface rounded-xl p-4"><div class="text-[11px] muted font-bold">${state.lang === 'en' ? 'Logged Sets' : 'مجموعات منجزة'}</div><div class="text-2xl font-black num mt-1 text-emerald-400">${loggedSets}</div></div>
        <div class="surface rounded-xl p-4"><div class="text-[11px] muted font-bold">${state.lang === 'en' ? 'Completed Days' : 'أيام مكتملة'}</div><div class="text-2xl font-black num mt-1">${completedDays}</div></div>
        <div class="surface rounded-xl p-4"><div class="text-[11px] muted font-bold">${state.lang === 'en' ? 'Unique Exercises' : 'التمارين الفريدة'}</div><div class="text-2xl font-black num mt-1">${uniqueLibrary.length}</div></div>
        <div class="surface rounded-xl p-4"><div class="text-[11px] muted font-bold">${state.lang === 'en' ? 'Video Tutorials' : 'روابط فيديو'}</div><div class="text-2xl font-black num mt-1 text-red-400">${uniqueLibrary.filter(x => x.url).length}</div></div>
      `;

      // Current Week Strip
      document.getElementById('dashWeekDays').innerHTML = w.days.map((dx, di) => {
        const ds = getDayStats(state.progIdx, state.phaseIdx, state.weekIdx, di);
        const dot = ds.pct === 100 ? 'bg-emerald-500' : ds.pct > 0 ? 'bg-amber-400' : 'bg-slate-600';
        return `
          <button data-dash-day="${di}" class="surface-2 rounded-xl p-3 text-right hover:border-red-500/40 transition flex items-center justify-between gap-2 ${di === state.dayIdx ? 'border-red-500/40' : ''}">
            <div class="min-w-0">
              <div class="flex items-center gap-2"><span class="w-2 h-2 rounded-full ${dot}"></span><span class="text-xs font-extrabold ltr truncate">${dx.name}</span></div>
              <div class="text-[11px] muted mt-0.5 num">${ds.count} exercises • ${ds.done}/${ds.total} sets</div>
            </div>
            <span class="text-xs font-black num ${ds.pct === 100 ? 'text-emerald-400' : 'muted'}">${ds.pct}%</span>
          </button>`;
      }).join('');
      document.querySelectorAll('[data-dash-day]').forEach(b => b.addEventListener('click', () => {
        state.dayIdx = +b.dataset.dashDay; saveState(); switchView('workout');
      }));

      // Activity panel
      const pcts = uniqueLibrary.filter(x => state.favs.includes(x.name.toLowerCase()));
      document.getElementById('dashActivityList').innerHTML = `
        <div class="surface-2 rounded-xl p-3 flex items-center justify-between text-xs"><span class="muted font-bold">${state.lang === 'en' ? 'Active Day Progress' : 'إنجاز اليوم الحالي'}</span><span class="font-black num text-emerald-400">${st.done} / ${st.total} sets</span></div>
        <div class="surface-2 rounded-xl p-3 flex items-center justify-between text-xs"><span class="muted font-bold">${state.lang === 'en' ? 'Saved Favorites' : 'التمارين المفضلة'}</span><span class="font-black num">${pcts.length}</span></div>
        <div class="surface-2 rounded-xl p-3 flex items-center justify-between text-xs"><span class="muted font-bold">${state.lang === 'en' ? 'Programs Available' : 'البرامج الجاهزة'}</span><span class="font-black num">${PROGRAMS.length}</span></div>
        <div class="surface-2 rounded-xl p-3 flex items-center justify-between text-xs"><span class="muted font-bold">${state.lang === 'en' ? 'Weight Unit' : 'وحدة الأوزان'}</span><span class="font-black num text-red-400">${state.unit.toUpperCase()}</span></div>
      `;
    }

    // ===== RENDER: PROGRAM LIBRARY (PRODUCT COVERS) =====
    function renderPrograms() {
      const accents = ['from-red-600/25 via-transparent', 'from-blue-600/20 via-transparent', 'from-amber-600/20 via-transparent', 'from-rose-600/25 via-transparent', 'from-emerald-600/20 via-transparent'];
      document.getElementById('programsTotalBadge').textContent = `${PROGRAMS.length} Programs`;
      document.getElementById('programCoverGrid').innerHTML = PROGRAMS.map((p, i) => {
        const isCurrent = Boolean(state.hasSelectedProgram) && i === state.progIdx;
        const weeks = p.phases.reduce((a, ph) => a + ph.weeks.length, 0);
        const days = p.phases.reduce((a, ph) => a + ph.weeks.reduce((b, w) => b + w.days.length, 0), 0);
        const exTotal = p.phases.reduce((a, ph) => a + ph.weeks.reduce((b, w) => b + w.days.reduce((c, d) => c + d.exercises.length, 0), 0), 0);
        return `
          <div class="surface rounded-2xl overflow-hidden flex flex-col justify-between transition hover:border-red-500/40 ${isCurrent ? 'border-red-500/60' : ''}">
            <div class="p-5 bg-gradient-to-br ${accents[i % accents.length]} cover-grid border-b border-white/5 space-y-3">
              <div class="flex items-center justify-between">
                <span class="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded bg-black/50 border border-white/10 text-red-400 ltr">${p.tag || 'Program'}</span>
                ${isCurrent ? `<span class="text-[10px] font-black px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400">${state.lang === 'en' ? 'ACTIVE' : 'نشط'}</span>` : ''}
              </div>
              <div>
                <h2 class="text-xl font-black ltr text-right leading-tight">${p.title}</h2>
                <div class="text-xs font-bold text-2 mt-1">${state.lang === 'en' ? (p.goal || '') : (p.titleAr || '')}</div>
              </div>
            </div>
            <div class="p-5 space-y-4 flex-1 flex flex-col justify-between">
              <p class="text-xs muted leading-relaxed">${state.lang === 'en' ? (p.descEn || p.phases[0].subtitle) : (p.desc || p.phases[0].subtitle)}</p>
              <div class="space-y-3">
                <div class="grid grid-cols-3 gap-2 text-center">
                  <div class="surface-2 rounded-lg p-2"><div class="text-[10px] muted font-bold">Phases</div><div class="text-sm font-black num">${p.phases.length}</div></div>
                  <div class="surface-2 rounded-lg p-2"><div class="text-[10px] muted font-bold">Weeks</div><div class="text-sm font-black num">${weeks}</div></div>
                  <div class="surface-2 rounded-lg p-2"><div class="text-[10px] muted font-bold">Entries</div><div class="text-sm font-black num">${exTotal}</div></div>
                </div>
                <button data-select-prog="${i}" class="w-full py-2.5 rounded-lg ${isCurrent ? 'btn-ghost border-emerald-500/40 text-emerald-400' : 'btn-primary'} text-xs font-extrabold flex items-center justify-center gap-2">
                  <span>${isCurrent ? (state.lang === 'en' ? 'Open Active Program' : 'فتح البرنامج النشط') : (state.lang === 'en' ? 'Select & Start' : 'اختيار وبدء البرنامج')}</span>
                  <i data-lucide="arrow-left" class="w-3.5 h-3.5"></i>
                </button>
              </div>
            </div>
          </div>`;
      }).join('');
      document.querySelectorAll('[data-select-prog]').forEach(b => b.addEventListener('click', () => {
        state.progIdx = +b.dataset.selectProg;
        state.hasSelectedProgram = true;
        state.phaseIdx = 0; state.weekIdx = 0; state.dayIdx = 0; state.gmIdx = 0;
        saveState(); switchView('workout');
      }));
    }

    // ===== RENDER: WORKOUT EXPERIENCE (TWO-COLUMN REDESIGN) =====
    function renderWorkoutView() {
      const p = activeProgram();
      const ph = activePhase();
      const w = activeWeek();
      const d = activeDay();

      document.getElementById('wkProgBadge').textContent = p.title;
      document.getElementById('wkPhaseBadge').textContent = `${ph.name} • ${w.name}`;
      document.getElementById('activeDayTitle').textContent = `Day ${state.dayIdx + 1} • ${d.name}`;
      document.getElementById('pb2Bar').classList.toggle('hidden', p.id !== 'pb2');

      // Phases (V3 Rich Educational Cards)
      const phaseRow = document.getElementById('phaseRow');
      const isEnPh = state.lang === 'en';
      const phaseMetaFor = (ph) => {
        const sub = String(ph.subtitle || '');
        const sl = sub.toLowerCase();
        if (sl.includes('base hypertrophy')) {
          return {
            arTitle: 'الأساس البنائي للعضلات',
            enTitle: 'Base Hypertrophy',
            badgeAr: 'حجم متوسط • شدة متوسطة',
            badgeEn: 'Moderate Volume • Moderate Intensity',
            descAr: 'تركيز على بناء قاعدة عضلية قوية وحجم تدريبي متوازن يجهزك للمرحلة التالية.'
          };
        }
        if (sl.includes('maximum effort')) {
          return {
            arTitle: 'أقصى قوة وشدة',
            enTitle: 'Maximum Effort',
            badgeAr: 'حجم أقل • شدة عالية',
            badgeEn: 'Low Volume • High Intensity',
            descAr: 'مجموعات أقل مع أوزان أثقل لتحفيز القوة القصوى وكسر الأرقام القياسية.'
          };
        }
        if (sl.includes('supercompensation')) {
          return {
            arTitle: 'الذروة والتضخيم الأقصى',
            enTitle: 'Supercompensation',
            badgeAr: 'حجم عالي • شدة متوسطة',
            badgeEn: 'High Volume • Moderate Intensity',
            descAr: 'رفع حجم التدريب لأعلى مستوى للوصول لأفضل نتيجة بناء عضلي في نهاية البرنامج.'
          };
        }
        if (sl.includes('alternating full body')) {
          return {
            arTitle: 'قوة وضخامة (متناوب)',
            enTitle: 'Alternating Full Body & PPL',
            badgeAr: '5-6 أيام • حساب %1RM تلقائي',
            badgeEn: '5-6x/wk • Auto %1RM Load',
            descAr: 'يبدّل بين أسابيع Full Body (5 أيام) وأسابيع PPL (6 أيام) لبناء القوة والحجم معاً.'
          };
        }
        return {
          arTitle: ph.name,
          enTitle: ph.name,
          badgeAr: `${ph.weeks.length} ${ph.weeks.length === 1 ? 'Week' : 'Weeks'}`,
          badgeEn: `${ph.weeks.length} ${ph.weeks.length === 1 ? 'Week' : 'Weeks'}`,
          descAr: sub || ''
        };
      };
      if (phaseRow) {
        phaseRow.classList.remove('hidden');
        const colsCls = p.phases.length >= 3 ? 'grid-cols-1 md:grid-cols-3' : (p.phases.length === 2 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1');
        phaseRow.className = 'w-full space-y-2';
        phaseRow.innerHTML = `
          <div class="phase-accordion-v3">
            <button type="button" id="phaseCollapseToggle" class="phase-accordion-head text-start">
              <div class="flex items-center gap-2 min-w-0">
                <span class="step-badge-v2" style="margin-inline-end:0">1</span>
                <span class="text-xs font-extrabold">${isEnPh ? 'Training Phase' : 'المرحلة التدريبية'}</span>
                <span class="px-2 py-0.5 rounded-md bg-red-500/15 text-red-400 text-[10px] font-black ltr shrink-0">${ph.name}</span>
                <span class="hidden sm:inline text-[11px] muted truncate">${isEnPh ? (ph.subtitle || '') : (phaseMetaFor(ph).arTitle + ' • ' + phaseMetaFor(ph).badgeAr)}</span>
              </div>
              <span class="phase-chev-pill shrink-0">
                <span>${state.phaseCollapsed ? (isEnPh ? 'Show' : 'عرض') : (isEnPh ? 'Hide' : 'إخفاء')}</span>
                <svg viewBox="0 0 24 24" class="w-3.5 h-3.5 transition-transform duration-200 ${state.phaseCollapsed ? '' : 'rotate-180'}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>
              </span>
            </button>
            <div id="phaseCardsInner" class="grid ${colsCls} gap-2.5 p-3 pt-2 border-t border-white/10 ${state.phaseCollapsed ? 'hidden' : ''}">
            ${p.phases.map((x, i) => {
              const meta = phaseMetaFor(x);
              let phTotal = 0, phDone = 0;
              x.weeks.forEach((wkObj, wI) => wkObj.days.forEach((_, dI) => {
                const dsP = getDayStats(state.progIdx, i, wI, dI);
                phTotal += dsP.total; phDone += dsP.done;
              }));
              const phPct = phTotal ? Math.round((phDone / phTotal) * 100) : 0;
              const isAct = i === state.phaseIdx;
              return `
              <button data-phase="${i}" class="phase-card-v3 text-start rounded-xl p-3.5 space-y-2 ${isAct ? 'active' : ''}">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-xs font-black ltr">${x.name}</span>
                  <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${isAct ? 'bg-red-500/20 text-red-400' : 'bg-white/10 muted'} num">${x.weeks.length} ${x.weeks.length === 1 ? 'Week' : 'Weeks'}</span>
                </div>
                <div class="text-xs font-extrabold">${isEnPh ? meta.enTitle : meta.arTitle}</div>
                <div class="text-[10px] font-bold text-amber-400">${isEnPh ? meta.badgeEn : meta.badgeAr}</div>
                <div class="text-[11px] muted leading-snug line-clamp-2">${isEnPh ? (x.subtitle || '') : meta.descAr}</div>
                <div class="space-y-1 pt-1">
                  <div class="flex justify-between text-[10px] muted"><span>${isAct ? (isEnPh ? 'Selected Phase' : 'المرحلة المفتوحة') : (isEnPh ? 'Switch to phase' : 'اضغط للتبديل')}</span><span class="num font-black ${phPct === 100 ? 'text-emerald-400' : ''}">${phPct}%</span></div>
                  <div class="h-1.5 rounded-full bg-white/10 overflow-hidden"><div class="h-full ${phPct === 100 ? 'bg-emerald-500' : 'bg-red-500'}" style="width:${phPct}%"></div></div>
                </div>
              </button>`;
            }).join('')}
            </div>
          </div>`;
        const togglePhaseFn = () => {
          state.phaseCollapsed = !state.phaseCollapsed;
          saveState();
          renderWorkoutView();
          if (window.lucide) lucide.createIcons();
        };
        document.getElementById('phaseCollapseToggle')?.addEventListener('click', togglePhaseFn);
        phaseRow.querySelectorAll('[data-phase]').forEach(b => b.addEventListener('click', () => {
          state.phaseIdx = +b.dataset.phase; state.weekIdx = 0; state.dayIdx = 0; state.gmIdx = 0;
          saveState(); renderWorkoutView(); if (window.lucide) lucide.createIcons();
        }));
      }

      // Weeks
      const ws = document.getElementById('weekSelect');
      ws.innerHTML = ph.weeks.map((x, i) => `<option value="${i}" ${i === state.weekIdx ? 'selected' : ''}>${x.name}</option>`).join('');
      ws.onchange = () => { state.weekIdx = +ws.value; state.dayIdx = 0; state.gmIdx = 0; saveState(); renderWorkoutView(); lucide.createIcons(); };

      // Days
      const dt = document.getElementById('dayTabs');
      dt.innerHTML = w.days.map((x, i) => {
        const ds = getDayStats(state.progIdx, state.phaseIdx, state.weekIdx, i);
        return `<button data-day="${i}" class="shrink-0 px-3 py-1.5 rounded-lg text-xs font-bold ltr transition inline-flex items-center gap-1.5 ${i === state.dayIdx ? 'bg-white text-slate-900 font-extrabold' : 'surface-2 muted hover:text-white'}">
          <span>${x.name}</span>
          ${ds.pct === 100 ? `<span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>` : ''}
        </button>`;
      }).join('');
      dt.querySelectorAll('[data-day]').forEach(b => b.addEventListener('click', () => {
        state.dayIdx = +b.dataset.day; state.gmIdx = 0; saveState(); renderWorkoutView(); lucide.createIcons();
      }));

      renderExercises();
    }

    function suggestedWeightHint(exName, muscle, pb2Load) {
      if (pb2Load) return pb2Load.replace(/\s*(kg|lb)$/i, '');
      const n = String(exName || '').toLowerCase();
      const lb = state.unit === 'lb';
      const toU = kg => lb ? Math.round((kg * 2.20462) / 5) * 5 : kg;
      if (n.includes('deadlift') || n.includes('block pull') || n.includes('leg press')) return `~${toU(80)} ${state.unit}`;
      if (n.includes('pause squat') || n.includes('front squat') || n.includes('pin squat')) return `~${toU(50)} ${state.unit}`;
      if (n.includes('squat') || n.includes('rdl') || n.includes('hip thrust')) return `~${toU(60)} ${state.unit}`;
      if (n.includes('bench') && !n.includes('db') && !n.includes('dumbbell')) return `~${toU(50)} ${state.unit}`;
      if (n.includes('barbell row') || n.includes('pendlay') || n.includes('pulldown') || n.includes('seated row') || n.includes('cable row')) return `~${toU(45)} ${state.unit}`;
      if (n.includes('chest-supported row') || n.includes('incline db') || n.includes('db bench') || n.includes('shoulder press') || n.includes('overhead press')) return `~${toU(20)} ${state.unit}`;
      if (n.includes('lateral raise') || n.includes('y-raise') || n.includes('reverse fly') || n.includes('rear delt') || n.includes('face pull')) return `~${toU(8)} ${state.unit}`;
      if (n.includes('calf') || n.includes('shrug')) return `~${toU(35)} ${state.unit}`;
      if (n.includes('leg curl') || n.includes('leg extension')) return `~${toU(35)} ${state.unit}`;
      if (n.includes('curl') || n.includes('tricep') || n.includes('pushdown') || n.includes('pressdown') || n.includes('extension') || n.includes('kickback') || n.includes('skull')) return `~${toU(15)} ${state.unit}`;
      if (n.includes('fly')) return `~${toU(12.5)} ${state.unit}`;
      return `~${toU(20)} ${state.unit}`;
    }

    function renderExercises() {
      const exs = getDayExercises();
      let totalSets = 0, doneSets = 0;
      const list = document.getElementById('exercisesList');

      list.innerHTML = exs.map((ex, idx) => {
        const key = exKey(idx);
        const setCount = parseSetCount(ex.sets);
        totalSets += setCount;
        if (!state.logs[key] || state.logs[key].length !== setCount) {
          state.logs[key] = Array.from({ length: setCount }, () => ({ done: false, w: '', r: '', rpe: '' }));
        }
        const logs = state.logs[key];
        const doneCount = logs.filter(l => l.done).length;
        doneSets += doneCount;
        const allDone = doneCount === setCount && setCount > 0;
        const v = getVariant(ex, idx);
        const pb2Load = calcPb2Load(ex);
        const restSec = parseRestSeconds(ex.rest);

        return `
        <article class="surface rounded-2xl overflow-hidden transition ${allDone ? 'border-emerald-500/45' : 'hover:border-white/20'}">
          <div class="grid grid-cols-1 md:grid-cols-12">
            <!-- MEDIA COLUMN (In-App GIF / Embedded Video Switcher) -->
            <div class="md:col-span-4 lg:col-span-4 bg-white flex flex-col items-center justify-between p-3 border-b md:border-b-0 md:border-l border-slate-200/80">
              ${(() => {
                const mRec = getMediaRecord(v.name, v.url);
                const slotKey = `card__${key}`;
                const isVid = Boolean(mRec.yt && activeVideoKey === slotKey);
                const pills = renderMediaTogglePills(
                  isVid,
                  Boolean(mRec.yt),
                  `data-media-gif="${slotKey}"`,
                  `data-media-vid="${slotKey}"`
                );
                const stage = isVid
                  ? `<div class="w-full aspect-video rounded-xl overflow-hidden">${buildEmbedFrameHtml(mRec.yt, v.name, `data-media-gif="${slotKey}"`)}</div>`
                  : `<button data-open-modal="${idx}" class="demo-stage border-0 w-full max-w-[210px] aspect-square rounded-xl p-1 group mx-auto">${renderExerciseMedia(v.name, ex.muscle)}<span class="absolute bottom-1.5 right-1.5 bg-slate-900/85 text-white text-[10px] font-bold px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition">Zoom</span></button>`;
                return `${pills}${stage}<div class="w-full flex items-center justify-between gap-1.5 pt-2"><span class="text-[10px] font-black uppercase tracking-wider text-red-600 bg-red-50 px-2 py-0.5 rounded">${mLabel(ex.muscle)}</span><span class="text-[10px] text-slate-400 font-semibold">${mRec.yt ? 'Embed Ready' : 'GIF Only'}</span></div>`;
              })()}
            </div>

            <!-- INFO & SET TRACKING COLUMN -->
            <div class="md:col-span-8 lg:col-span-8 p-4 sm:p-5 space-y-4">
              <!-- Title & Actions -->
              <div class="flex flex-wrap items-start justify-between gap-3">
                <div class="space-y-2 min-w-0">
                  <div class="flex items-center gap-2 flex-wrap">
                    <span class="num text-[11px] font-black text-red-400 bg-red-500/10 px-2 py-0.5 rounded">${String(idx + 1).padStart(2, '0')}</span>
                    <h3 class="text-lg font-black ltr text-right leading-snug">${v.name}</h3>
                    ${v.swapped ? `<span class="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/15 text-amber-400">Alt ${v.swapped}</span>` : ''}
                    ${allDone ? `<span class="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400">✓ Completed</span>` : ''}
                  </div>
                  <!-- Structured Metric Chips -->
                  <div class="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
                    <span class="px-2.5 py-1 rounded-md surface-2 num">${ex.sets || '-'} sets</span>
                    <span class="px-2.5 py-1 rounded-md surface-2 num">${ex.reps || '-'} reps</span>
                    ${ex.warmup && ex.warmup !== '0' ? `<span class="px-2.5 py-1 rounded-md surface-3 muted num">WU: ${ex.warmup}</span>` : ''}
                    ${ex.rpe ? `<span class="px-2.5 py-1 rounded-md bg-amber-500/12 text-amber-400 num">RPE ${ex.rpe}</span>` : ''}
                    ${pb2Load ? `<span class="px-2.5 py-1 rounded-md bg-red-500/15 text-red-400 num">Load: ${pb2Load}</span>` : (ex.pct1rm ? `<span class="px-2.5 py-1 rounded-md surface-2 text-red-400 num">${ex.pct1rm}</span>` : '')}
                  </div>
                </div>
                <div class="flex items-center gap-1.5 shrink-0">
                  <button data-timer="${restSec}" data-timer-name="${v.name.replace(/"/g, '&quot;')}" class="px-3 py-1.5 rounded-lg btn-ghost text-[11px] font-bold inline-flex items-center gap-1.5 num">
                    <i data-lucide="timer" class="w-3.5 h-3.5 text-red-400"></i> ${ex.rest || restSec + 's'}
                  </button>
                  <button data-open-modal="${idx}" class="p-2 rounded-lg btn-ghost" title="Details"><i data-lucide="maximize-2" class="w-3.5 h-3.5"></i></button>
                </div>
              </div>

              <!-- Coaching Cue -->
              ${ex.notes ? `<div class="text-xs text-2 leading-relaxed surface-2 rounded-lg px-3.5 py-2.5 border-r-2 border-red-500/50">${ex.notes}</div>` : ''}

              <!-- Quick Substitutions -->
              ${(ex.sub1 || ex.sub2) ? `
                <div class="flex flex-wrap items-center gap-1.5 text-[11px]">
                  <span class="muted font-bold">${state.lang === 'en' ? 'Alternatives:' : 'البدائل:'}</span>
                  <button data-swap="${idx}" data-swap-val="0" class="px-2.5 py-1 rounded-md font-bold border transition ${v.swapped === 0 ? 'bg-red-500/15 border-red-500/40 text-red-400' : 'surface-2 muted hover:text-white'}">${state.lang === 'en' ? 'Primary' : 'الأساسي'}</button>
                  ${ex.sub1 ? `<button data-swap="${idx}" data-swap-val="1" class="px-2.5 py-1 rounded-md font-bold border ltr transition ${v.swapped === 1 ? 'bg-amber-500/15 border-amber-500/40 text-amber-400' : 'surface-2 muted hover:text-white'}">${ex.sub1}</button>` : ''}
                  ${ex.sub2 ? `<button data-swap="${idx}" data-swap-val="2" class="px-2.5 py-1 rounded-md font-bold border ltr transition ${v.swapped === 2 ? 'bg-amber-500/15 border-amber-500/40 text-amber-400' : 'surface-2 muted hover:text-white'}">${ex.sub2}</button>` : ''}
                </div>
              ` : ''}

              <!-- Clean Set Tracking Table -->
              <div class="space-y-1.5">
                <div class="grid grid-cols-12 gap-2 px-2 text-[10px] font-bold uppercase tracking-wider muted">
                  <div class="col-span-2">Set</div>
                  <div class="col-span-4">${state.unit.toUpperCase()}</div>
                  <div class="col-span-3">Reps</div>
                  <div class="col-span-3 text-center">Done</div>
                </div>
                ${logs.map((l, si) => `
                  <div class="grid grid-cols-12 gap-2 items-center px-2 py-1.5 rounded-lg transition ${l.done ? 'bg-emerald-500/10 border border-emerald-500/30 set-done-anim' : 'surface-2'}">
                    <div class="col-span-2 text-xs font-black num muted">S${si + 1}</div>
                    <div class="col-span-4"><input type="number" step="0.5" step="${state.unit === 'kg' ? '2.5' : '5'}" min="0" placeholder="${suggestedWeightHint(v.name, ex.muscle, pb2Load)}" value="${l.w}" data-log-w="${key}__${si}" class="w-full bg-transparent border-b border-white/15 focus:border-red-500 text-xs font-bold num py-0.5 focus:outline-none" /></div>
                    <div class="col-span-3"><input type="number" placeholder="${ex.reps || 'reps'}" value="${l.r}" data-log-r="${key}__${si}" class="w-full bg-transparent border-b border-white/15 focus:border-red-500 text-xs font-bold num py-0.5 focus:outline-none" /></div>
                    <div class="col-span-3 flex justify-center">
                      <label class="cursor-pointer">
                        <input type="checkbox" class="sr-only set-check" data-log-d="${key}__${si}" ${l.done ? 'checked' : ''} />
                        <span class="w-7 h-7 rounded-lg border border-white/20 flex items-center justify-center text-xs font-black transition">✓</span>
                      </label>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </article>`;
      }).join('');

      document.getElementById('dayExCount').textContent = `${exs.length} ${state.lang === 'en' ? 'exercises' : 'تمارين'}`;
      document.getElementById('daySetsCount').textContent = `${doneSets}/${totalSets} ${state.lang === 'en' ? 'sets' : 'مجموعات'}`;
      document.getElementById('dayEstTime').textContent = `~${Math.round(totalSets * 3.2)} min`;
      const pct = totalSets ? Math.round((doneSets / totalSets) * 100) : 0;
      document.getElementById('dayProgressText').textContent = `${pct}%`;
      document.getElementById('dayProgressBar').style.width = `${pct}%`;
      updateSidebarSummary();

      bindExerciseEvents();
    }

    function bindExerciseEvents() {
            document.querySelectorAll('[data-media-vid]').forEach(b => b.addEventListener('click', () => {
        activeVideoKey = b.dataset.mediaVid; renderExercises(); lucide.createIcons();
      }));
      document.querySelectorAll('[data-media-gif]').forEach(b => b.addEventListener('click', () => {
        if (activeVideoKey === b.dataset.mediaGif) activeVideoKey = null;
        renderExercises(); lucide.createIcons();
      }));
      document.querySelectorAll('[data-open-modal]').forEach(el => el.addEventListener('click', () => openExModal(+el.dataset.openModal)));
      document.querySelectorAll('[data-timer]').forEach(el => el.addEventListener('click', () => startTimer(+el.dataset.timer, el.dataset.timerName)));
      document.querySelectorAll('[data-swap]').forEach(el => el.addEventListener('click', () => {
        state.swaps[exKey(+el.dataset.swap)] = +el.dataset.swapVal;
        saveState(); renderExercises(); lucide.createIcons();
      }));
      const parseKey = str => { const i = str.lastIndexOf('__'); return [str.slice(0, i), +str.slice(i + 2)]; };
      document.querySelectorAll('[data-log-w]').forEach(inp => inp.addEventListener('input', () => {
        const [k, si] = parseKey(inp.dataset.logW); state.logs[k][si].w = inp.value; saveState();
      }));
      document.querySelectorAll('[data-log-r]').forEach(inp => inp.addEventListener('input', () => {
        const [k, si] = parseKey(inp.dataset.logR); state.logs[k][si].r = inp.value; saveState();
      }));
      document.querySelectorAll('[data-log-d]').forEach(chk => chk.addEventListener('change', () => {
        const [k, si] = parseKey(chk.dataset.logD);
        const prev = parseInt(document.getElementById('dayProgressText').textContent) || 0;
        state.logs[k][si].done = chk.checked;
        saveState(); renderExercises(); lucide.createIcons();
        const now = parseInt(document.getElementById('dayProgressText').textContent) || 0;
        if (now === 100 && prev < 100) {
          showWorkoutWinModal();
        }
      }));
    }

    // ===== RENDER: GYM MODE (ONE-HANDED) =====
    function renderGymMode() {
      hideInlineWin();
      const exs = getDayExercises();
      if (!exs.length) return;
      if (state.gmIdx >= exs.length) state.gmIdx = 0;
      const ex = exs[state.gmIdx];
      const v = getVariant(ex, state.gmIdx);
      const key = exKey(state.gmIdx);
      const sc = parseSetCount(ex.sets);
      if (!state.logs[key] || state.logs[key].length !== sc) {
        state.logs[key] = Array.from({ length: sc }, () => ({ done: false, w: '', r: '' }));
      }
      const logs = state.logs[key];
      const nextIdx = logs.findIndex(l => !l.done);
      const activeSetIdx = nextIdx === -1 ? sc - 1 : nextIdx;
      const activeLog = logs[activeSetIdx];

      document.getElementById('gmCounter').textContent = `${state.gmIdx + 1} / ${exs.length}`;
      document.getElementById('gmMuscle').textContent = mLabel(ex.muscle);
      document.getElementById('gmTitle').textContent = v.name;
      const topProg = document.getElementById('gmTopProgBar');
      if (topProg) topProg.style.width = `${Math.round(((state.gmIdx + 1) / exs.length) * 100)}%`;
      const topCtx = document.getElementById('gmTopCtxText');
      if (topCtx) topCtx.textContent = `${activeDay().name} • ${state.gmIdx + 1} / ${exs.length}`;
      const dotsEl = document.getElementById('gmStepDots');
      if (dotsEl) {
        dotsEl.innerHTML = exs.map((eItem, di) => {
          const dArr = state.logs[exKey(di)] || [];
          const dDone = dArr.length > 0 && dArr.every(x => x.done);
          const cls = di === state.gmIdx ? 'gm-step-dot active' : (dDone ? 'gm-step-dot done' : 'gm-step-dot');
          return `<span class="${cls}" title="${di + 1}"></span>`;
        }).join('');
      }
      const gmLoadCalc = calcPb2Load(ex);
      const gmLoadText = gmLoadCalc || (ex.pct1rm ? (String(ex.pct1rm).includes('%') ? `${ex.pct1rm} 1RM` : `${Math.round(parseFloat(ex.pct1rm) <= 1.2 ? parseFloat(ex.pct1rm) * 100 : parseFloat(ex.pct1rm))}% 1RM`) : '');
      const gmHasWarmup = ex.warmup && String(ex.warmup).trim() !== '' && String(ex.warmup).trim() !== '-' && String(ex.warmup).trim() !== '0';
      const gmChipBase = 'px-2.5 py-1 rounded-md text-[11px] font-bold num ltr inline-flex items-center gap-1';
      document.getElementById('gmMeta').innerHTML = `
        ${gmHasWarmup ? `<span class="${gmChipBase} bg-sky-500/10 border border-sky-500/25 text-sky-300">Warm-up: ${ex.warmup}</span>` : ''}
        <span class="${gmChipBase} bg-white/5 border border-white/10">Working: ${ex.sets || '-'} sets</span>
        <span class="${gmChipBase} bg-white/5 border border-white/10">Reps: ${ex.reps || '-'}</span>
        ${gmLoadText ? `<span class="${gmChipBase} bg-emerald-500/10 border border-emerald-500/25 text-emerald-400">Load: ${gmLoadText}</span>` : ''}
        <span class="${gmChipBase} bg-amber-500/10 border border-amber-500/25 text-amber-400">RPE: ${ex.rpe || '-'}</span>
        <span class="${gmChipBase} bg-white/5 border border-white/10">Rest: ${ex.rest || '90s'}</span>
      `;
      const gmRec = getMediaRecord(v.name, v.url);
      const gmSlot = `gm__${key}`;
      const gmIsVid = Boolean(gmRec.yt && activeVideoKey === gmSlot);
      const gmBox = document.getElementById('gmAnimBox');
      gmBox.className = gmIsVid ? 'w-full rounded-2xl overflow-hidden border border-white/10 p-2 bg-slate-900/40 flex flex-col gap-2' : 'demo-stage rounded-2xl w-full mx-auto p-3 flex flex-col gap-3';
      gmBox.innerHTML = (gmIsVid
        ? `${renderMediaTogglePills(true, true, `id="gmTogGif"`, `id="gmTogVid"`)}${buildEmbedFrameHtml(gmRec.yt, v.name, `id="gmTogGif2"`)}`
        : `${renderMediaTogglePills(false, Boolean(gmRec.yt), `id="gmTogGif"`, `id="gmTogVid"`)}<div class="w-full flex-1 flex items-center justify-center">${renderExerciseMedia(v.name, ex.muscle)}</div>`);
      const g1 = document.getElementById('gmTogGif'), g2 = document.getElementById('gmTogGif2'), gv = document.getElementById('gmTogVid');
      if (g1) g1.onclick = () => { activeVideoKey = null; renderGymMode(); lucide.createIcons(); };
      if (g2) g2.onclick = () => { activeVideoKey = null; renderGymMode(); lucide.createIcons(); };
      if (gv) gv.onclick = () => { activeVideoKey = gmSlot; renderGymMode(); lucide.createIcons(); };

      const wStep = state.unit === 'kg' ? 2.5 : 5;
      const wHint = typeof suggestedWeightHint === 'function' ? suggestedWeightHint(v.name, ex.muscle, calcPb2Load(ex)).replace(/[^0-9.]/g, '') || '20' : '20';
      const rHint = (String(ex.reps || '8').match(/\d+/) || ['8'])[0];
      const isEnGm = state.lang === 'en';
      document.getElementById('gmSetArea').innerHTML = `
        <div class="flex items-center justify-between gap-3 px-0.5">
          <span class="px-2.5 py-1 rounded-full ${nextIdx === -1 ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/35' : 'bg-red-500/15 text-red-400 border border-red-500/35'} text-[11px] font-black inline-flex items-center gap-1.5">
            <span class="w-1.5 h-1.5 rounded-full ${nextIdx === -1 ? 'bg-emerald-400' : 'bg-red-400'}"></span>
            ${nextIdx === -1 ? (isEnGm ? 'Completed' : 'مكتمل ✓') : (isEnGm ? 'In Progress' : 'قيد التنفيذ')}
          </span>
          <span class="ltr text-base font-black tracking-tight">Set ${activeSetIdx + 1} of ${sc}</span>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <!-- Weight Stepper -->
          <div class="gm-stepper-card rounded-lg p-4 space-y-3">
            <div class="flex items-center justify-between text-[11px] font-bold muted">
              <span>${isEnGm ? 'Weight' : 'الوزن'}</span>
              <span class="ltr">${state.unit}</span>
            </div>
            <div class="flex items-center justify-between gap-2">
              <button type="button" id="gmWMinus" class="gm-step-btn w-10 h-10 rounded-md font-black text-lg flex items-center justify-center shrink-0">−</button>
              <input id="gmWeightInput" type="number" step="${wStep}" min="0" value="${activeLog.w}" placeholder="${wHint}" class="w-full min-w-0 text-center text-xl font-black num bg-transparent focus:outline-none" />
              <button type="button" id="gmWPlus" class="gm-step-btn w-10 h-10 rounded-md font-black text-lg flex items-center justify-center shrink-0">+</button>
            </div>
          </div>
          <!-- Reps Stepper -->
          <div class="gm-stepper-card rounded-lg p-4 space-y-3">
            <div class="flex items-center justify-between text-[11px] font-bold muted">
              <span>${isEnGm ? 'Reps' : 'التكرارات'}</span>
              <span class="ltr text-emerald-400 font-extrabold">${ex.reps ? (isEnGm ? 'Target: ' : 'الهدف: ') + ex.reps : ''}</span>
            </div>
            <div class="flex items-center justify-between gap-2">
              <button type="button" id="gmRMinus" class="gm-step-btn w-10 h-10 rounded-md font-black text-lg flex items-center justify-center shrink-0">−</button>
              <input id="gmRepsInput" type="number" min="0" value="${activeLog.r}" placeholder="${rHint}" class="w-full min-w-0 text-center text-xl font-black num bg-transparent focus:outline-none" />
              <button type="button" id="gmRPlus" class="gm-step-btn w-10 h-10 rounded-md font-black text-lg flex items-center justify-center shrink-0">+</button>
            </div>
          </div>
        </div>
      `;
      const wInp = document.getElementById('gmWeightInput');
      const rInp = document.getElementById('gmRepsInput');
      wInp.addEventListener('input', e => { logs[activeSetIdx].w = e.target.value; saveState(); });
      rInp.addEventListener('input', e => { logs[activeSetIdx].r = e.target.value; saveState(); });
      document.getElementById('gmWPlus').addEventListener('click', () => {
        const cur = parseFloat(wInp.value || wHint) || 0;
        const next = Math.max(0, +(cur + wStep).toFixed(1));
        wInp.value = next; logs[activeSetIdx].w = String(next); saveState();
      });
      document.getElementById('gmWMinus').addEventListener('click', () => {
        const cur = parseFloat(wInp.value || wHint) || 0;
        const next = Math.max(0, +(cur - wStep).toFixed(1));
        wInp.value = next; logs[activeSetIdx].w = String(next); saveState();
      });
      document.getElementById('gmRPlus').addEventListener('click', () => {
        const cur = parseInt(rInp.value || rHint, 10) || 0;
        const next = Math.max(0, cur + 1);
        rInp.value = next; logs[activeSetIdx].r = String(next); saveState();
      });
      document.getElementById('gmRMinus').addEventListener('click', () => {
        const cur = parseInt(rInp.value || rHint, 10) || 0;
        const next = Math.max(0, cur - 1);
        rInp.value = next; logs[activeSetIdx].r = String(next); saveState();
      });

      const yt = document.getElementById('gmYoutube');
      if (v.url) { yt.href = v.url; yt.classList.remove('hidden'); } else { yt.classList.add('hidden'); }
      // Highlight #gmNextBtn as "Finish Day" on the final exercise
      const gmNextEl = document.getElementById('gmNextBtn');
      if (gmNextEl) {
        const isLastEx = state.gmIdx >= exs.length - 1;
        if (isLastEx) {
          gmNextEl.innerHTML = `<span data-i18n="finishDay">${state.lang === 'en' ? 'Finish Day' : 'إنهاء اليوم'}</span> <i data-lucide="trophy" class="w-4 h-4 text-emerald-400"></i>`;
          gmNextEl.className = 'px-4 py-2 rounded-md bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/25 text-xs font-extrabold inline-flex items-center gap-1.5 transition';
        } else {
          gmNextEl.innerHTML = `<span data-i18n="nextExercise">${state.lang === 'en' ? 'Next' : 'التالي'}</span> <i data-lucide="chevron-left" class="w-4 h-4"></i>`;
          gmNextEl.className = 'px-4 py-2 rounded-md btn-ghost text-xs font-extrabold inline-flex items-center gap-1';
        }
      }

      document.getElementById('gmCompleteBtn').onclick = () => {
        const before = getActiveDayStats();
        logs[activeSetIdx].done = true;
        saveState();
        const after = getActiveDayStats();
        const isLastEx = state.gmIdx >= exs.length - 1;
        const isLastSetOfEx = logs.every(l => l.done);
        renderGymMode();
        lucide.createIcons();
        if ((after.totalSets > 0 && after.doneSets === after.totalSets && before.doneSets < after.totalSets) || (isLastEx && isLastSetOfEx)) {
          showWorkoutWinModal();
        } else {
          startTimer(parseRestSeconds(ex.rest), v.name);
          toast(`Set ${activeSetIdx + 1} completed!`);
        }
      };
    }

    // ===== REST TIMER + CIRCULAR RING =====
    let timerSec = 90, timerMax = 90, timerInt = null;
    // ===== INLINE IN-CARD 100% CELEBRATION =====
    function getActiveDayStats() {
      const exs = getDayExercises();
      let totalSets = 0, doneSets = 0, doneExs = 0, totalVol = 0;
      exs.forEach((ex, i) => {
        const sc = parseSetCount(ex.sets);
        const arr = state.logs[exKey(i)] || [];
        let exDone = 0;
        for (let s = 0; s < sc; s++) {
          totalSets++;
          if (arr[s] && arr[s].done) {
            doneSets++;
            exDone++;
            const w = parseFloat(arr[s].w) || 0;
            const r = parseFloat(arr[s].r) || 0;
            totalVol += w * r;
          }
        }
        if (sc > 0 && exDone === sc) doneExs++;
      });
      return { totalExs: exs.length, doneExs, totalSets, doneSets, totalVol: Math.round(totalVol) };
    }

    function hideInlineWin() {
      document.getElementById('gmDonePanel')?.classList.add('hidden');
      document.getElementById('gmActiveBody')?.classList.remove('hidden');
    }

    function showWorkoutWinModal() {
      const body = document.getElementById('gmActiveBody');
      const done = document.getElementById('gmDonePanel');
      if (!body || !done) {
        if (typeof confetti === 'function') confetti({ particleCount: 90, spread: 70, origin: { y: 0.65 } });
        toast(state.lang === 'en' ? '100% Completed Today!' : 'عاش يا بطل! أنجزت 100% من اليوم');
        return;
      }
      const isEn = state.lang === 'en';
      document.getElementById('gmDoneTitle').textContent = isEn ? 'Awesome! 100% Completed Today' : 'عاش يا بطل! أنجزت 100% من اليوم';
      document.getElementById('gmDoneSub').textContent = isEn ? `${activeDay().name} — all done.` : `${activeDay().name} — خلّصت كل التمارين.`;
      document.getElementById('gmDoneBackText').textContent = isEn ? 'Back to Exercises' : 'رجوع للتمارين';
      const bar = document.getElementById('gmTopProgBar');
      if (bar) bar.style.width = '100%';
      body.classList.add('hidden');
      done.classList.remove('hidden');
      lucide.createIcons();
      if (typeof confetti === 'function') {
        const iaColors = ['#10b981', '#ef4444', '#f59e0b', '#ffffff', '#38bdf8'];
        const fireSideCannons = (yPos, count) => {
          confetti({ particleCount: count, angle: 60, spread: 62, startVelocity: 52, origin: { x: 0, y: yPos }, colors: iaColors });
          confetti({ particleCount: count, angle: 120, spread: 62, startVelocity: 52, origin: { x: 1, y: yPos }, colors: iaColors });
        };
        fireSideCannons(0.68, 65);
        setTimeout(() => fireSideCannons(0.55, 50), 240);
      }
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        [523.25, 659.25, 783.99].forEach((freq, i) => {
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.type = 'sine'; o.frequency.value = freq;
          g.gain.setValueAtTime(0.06, ctx.currentTime + i * 0.11);
          g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.11 + 0.28);
          o.connect(g); g.connect(ctx.destination);
          o.start(ctx.currentTime + i * 0.11);
          o.stop(ctx.currentTime + i * 0.11 + 0.29);
        });
      } catch (e) {}
    }

    document.getElementById('gmDoneBackBtn')?.addEventListener('click', () => {
      hideInlineWin();
      renderGymMode();
      lucide.createIcons();
    });

    function playBeep() {
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine'; o.frequency.value = 880; g.gain.value = 0.14;
        o.connect(g); g.connect(ctx.destination); o.start();
        setTimeout(() => { o.stop(); ctx.close(); }, 320);
      } catch (e) {}
    }
    function updateTimerUI() {
      const m = String(Math.floor(timerSec / 60)).padStart(2, '0');
      const s = String(timerSec % 60).padStart(2, '0');
      const txt = `${m}:${s}`;
      document.getElementById('timerDisplay').textContent = txt;
      document.getElementById('gmTimerText').textContent = txt;
      document.getElementById('timerToggle').querySelector('span').textContent = timerInt ? (state.lang === 'en' ? 'Pause' : 'إيقاف') : (state.lang === 'en' ? 'Start' : 'تشغيل');
      document.getElementById('gmTimerStart').textContent = timerInt ? (state.lang === 'en' ? 'Pause' : 'إيقاف') : (state.lang === 'en' ? 'Start' : 'تشغيل');
      const ring = document.getElementById('gmTimerRing');
      if (ring && timerMax > 0) ring.style.strokeDashoffset = String(169.65 * (1 - timerSec / timerMax));
    }
    function startTimer(sec, label) {
      if (typeof sec === 'number') { timerSec = sec; timerMax = Math.max(sec, 1); }
      if (label) document.getElementById('timerLabel').textContent = label;
      clearInterval(timerInt);
      timerInt = setInterval(() => {
        if (timerSec > 0) { timerSec--; updateTimerUI(); }
        else { clearInterval(timerInt); timerInt = null; updateTimerUI(); playBeep(); toast('Rest Complete! Ready for next set'); }
      }, 1000);
      updateTimerUI();
    }

    // ===== EXERCISE LIBRARY =====
    let uniqueLibrary = [];
    function buildLibrary() {
      const map = new Map();
      PROGRAMS.forEach(p => p.phases.forEach(ph => ph.weeks.forEach(w => w.days.forEach(d => d.exercises.forEach(ex => {
        const k = ex.name.toLowerCase();
        if (!map.has(k)) map.set(k, { name: ex.name, muscle: ex.muscle, url: ex.url, notes: ex.notes });
        else if (!map.get(k).url && ex.url) map.get(k).url = ex.url;
      })))));
      uniqueLibrary = [...map.values()].sort((a, b) => a.name.localeCompare(b.name));
      const sel = document.getElementById('libMuscleFilter');
      sel.innerHTML = `<option value="all">All Muscles (${uniqueLibrary.length})</option>` + [...new Set(uniqueLibrary.map(e => e.muscle))].sort().map(m => `<option value="${m}">${MUSCLE_AR[m]} / ${MUSCLE_EN[m]}</option>`).join('');
      document.getElementById('newExMuscle').innerHTML = Object.entries(MUSCLE_AR).map(([k, v]) => `<option value="${k}">${v} (${MUSCLE_EN[k]})</option>`).join('');
    }
    function renderLibrary() {
      const q = document.getElementById('libSearch').value.trim().toLowerCase();
      const mf = document.getElementById('libMuscleFilter').value;
      const onlyL = document.getElementById('libOnlyLinks').checked;
      const onlyF = document.getElementById('libOnlyFav').checked;
      const filtered = uniqueLibrary.filter(e => {
        if (q && !e.name.toLowerCase().includes(q)) return false;
        if (mf !== 'all' && e.muscle !== mf) return false;
        if (onlyL && !e.url) return false;
        if (onlyF && !state.favs.includes(e.name.toLowerCase())) return false;
        return true;
      });
      document.getElementById('libraryCountBadge').textContent = `${filtered.length} exercises`;
      document.getElementById('libraryGrid').innerHTML = filtered.slice(0, 96).map(e => {
        const fav = state.favs.includes(e.name.toLowerCase());
        return `
        <div class="surface rounded-xl overflow-hidden flex flex-col hover:border-red-500/40 transition">
          <div class="bg-white p-3 flex items-center justify-center relative border-b border-slate-200/80">
            <div class="w-36 h-36 flex items-center justify-center">${renderExerciseMedia(e.name, e.muscle)}</div>
            <button data-fav="${e.name.replace(/"/g, '&quot;')}" class="absolute top-2 left-2 p-1.5 rounded-lg bg-slate-100 hover:bg-red-50 transition" title="Favorite">
              <i data-lucide="heart" class="w-3.5 h-3.5 ${fav ? 'text-red-500 fill-red-500' : 'text-slate-400'}"></i>
            </button>
          </div>
          <div class="p-3.5 flex-1 flex flex-col justify-between gap-2">
            <div>
              <div class="text-[10px] font-black uppercase text-red-400 tracking-wide">${mLabel(e.muscle)}</div>
              <div class="text-sm font-extrabold ltr text-right mt-0.5 leading-snug">${e.name}</div>
            </div>
            ${e.url ? `<a href="${e.url}" target="_blank" rel="noopener noreferrer" class="py-1.5 px-3 rounded-lg bg-red-600/15 hover:bg-red-600/25 border border-red-500/30 text-red-400 text-[11px] font-bold inline-flex items-center justify-center gap-1.5 transition"><i data-lucide="youtube" class="w-3.5 h-3.5"></i> Video Tutorial</a>` : `<span class="text-[10px] muted text-center py-1.5">Animated Demo Available</span>`}
          </div>
        </div>`;
      }).join('');
      document.querySelectorAll('[data-fav]').forEach(b => b.addEventListener('click', () => {
        const k = b.dataset.fav.toLowerCase();
        if (state.favs.includes(k)) state.favs = state.favs.filter(x => x !== k);
        else state.favs.push(k);
        saveState(); renderLibrary();
      }));
      lucide.createIcons();
    }

    // ===== CALENDAR & WEEKLY SCHEDULE =====
    function renderCalendar() {
      const p = activeProgram();
      const ph = activePhase();
      document.getElementById('calendarProgSub').textContent = `${p.title} • ${ph.name} (${ph.weeks.length} Weeks)`;
      document.getElementById('calendarWeeksGrid').innerHTML = ph.weeks.map((w, wi) => `
        <div class="surface rounded-2xl p-4 space-y-3">
          <div class="flex items-center justify-between">
            <span class="text-sm font-black ltr">${w.name}</span>
            <span class="text-[11px] muted font-bold num">${w.days.length} workouts</span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2.5">
            ${w.days.map((d, di) => {
              const ds = getDayStats(state.progIdx, state.phaseIdx, wi, di);
              const statusCls = ds.pct === 100 ? 'border-emerald-500/50 bg-emerald-500/10' : ds.pct > 0 ? 'border-amber-400/50 bg-amber-500/10' : 'surface-2';
              return `
                <button data-cal-jump="${wi}__${di}" class="rounded-xl p-3 text-right border transition hover:border-red-500/50 ${statusCls}">
                  <div class="text-xs font-extrabold ltr truncate">${d.name}</div>
                  <div class="flex items-center justify-between mt-1.5 text-[10px] font-bold num">
                    <span class="muted">${ds.count} ex</span>
                    <span class="${ds.pct === 100 ? 'text-emerald-400' : ds.pct > 0 ? 'text-amber-400' : 'muted'}">${ds.pct}%</span>
                  </div>
                </button>`;
            }).join('')}
          </div>
        </div>
      `).join('');
      document.querySelectorAll('[data-cal-jump]').forEach(b => b.addEventListener('click', () => {
        const [wi, di] = b.dataset.calJump.split('__').map(Number);
        state.weekIdx = wi; state.dayIdx = di; state.gmIdx = 0;
        saveState(); switchView('workout');
      }));
    }

    // ===== ANALYTICS & MUSCLE HEATMAP =====
    let volChart = null;
    // ===== LIVE INTERACTIVE ANATOMICAL MUSCLE MAP & ANALYTICS =====
    let iaMapMode = 'live'; // 'live' | 'day' | 'week'
    let iaSelectedMuscle = null;

    function computeMuscleStatsForWeek() {
      const prog = activeProgram(), ph = activePhase(), wk = activeWeek();
      const planned = {}, done = {}, vol = {}, exNames = {};
      const dayPlanned = {}, dayDone = {}, dayVol = {};

      wk.days.forEach((d, dIdx) => {
        const dk = dayKeyFor(state.progIdx, state.phaseIdx, state.weekIdx, dIdx);
        const exs = (d.exercises || []).concat(state.customEx[dk] || []);
        exs.forEach((ex, eIdx) => {
          const m = ex.muscle || 'other';
          const sc = parseSetCount(ex.sets);
          const ek = `${dk}__e${eIdx}`;
          const logs = state.logs[ek] || [];
          planned[m] = (planned[m] || 0) + sc;
          if (dIdx === state.dayIdx) dayPlanned[m] = (dayPlanned[m] || 0) + sc;
          if (!exNames[m]) exNames[m] = new Set();
          exNames[m].add(ex.name);
          for (let s = 0; s < sc; s++) {
            if (logs[s] && logs[s].done) {
              done[m] = (done[m] || 0) + 1;
              const sv = (parseFloat(logs[s].w) || 0) * (parseFloat(logs[s].r) || 0);
              vol[m] = (vol[m] || 0) + sv;
              if (dIdx === state.dayIdx) {
                dayDone[m] = (dayDone[m] || 0) + 1;
                dayVol[m] = (dayVol[m] || 0) + sv;
              }
            }
          }
        });
      });

      return { planned, done, vol, exNames, dayPlanned, dayDone, dayVol };
    }

    function getMuscleHeatColor(m, stats, mode) {
      const resolveSets = (map) => {
        if (m === 'front_delts') return (map.shoulders || 0);
        if (m === 'side_delts') return (map.side_delts || 0) + (map.shoulders || 0);
        if (m === 'rear_delts') return (map.rear_delts || 0) + Math.round((map.shoulders || 0) * 0.4);
        if (m === 'forearms') return (map.accessories || 0) + Math.round(((map.back || 0) + (map.biceps || 0)) * 0.25);
        return map[m] || 0;
      };
      if (mode === 'live') {
        const dSets = resolveSets(stats.done);
        const pSets = resolveSets(stats.planned);
        if (dSets <= 0) return { fill: '#1e2530', stroke: 'rgba(255,255,255,0.14)', glow: false };
        if (pSets > 0 && dSets >= pSets) return { fill: '#10b981', stroke: '#34d399', glow: true, glowColor: 'rgba(16,185,129,0.55)' };
        if (dSets >= 4) return { fill: '#ef4444', stroke: '#f87171', glow: true, glowColor: 'rgba(239,68,68,0.5)' };
        return { fill: '#f59e0b', stroke: '#fbbf24', glow: true, glowColor: 'rgba(245,158,11,0.45)' };
      }
      const src = mode === 'day' ? stats.dayPlanned : stats.planned;
      const val = resolveSets(src);
      if (val <= 0) return { fill: '#1e2530', stroke: 'rgba(255,255,255,0.14)', glow: false };
      if (mode === 'day') {
        if (val >= 5) return { fill: '#ef4444', stroke: '#f87171', glow: true, glowColor: 'rgba(239,68,68,0.55)' };
        if (val >= 2) return { fill: '#f97316', stroke: '#fb923c', glow: true, glowColor: 'rgba(249,115,22,0.45)' };
        return { fill: '#f59e0b', stroke: '#fbbf24', glow: false };
      }
      if (val >= 10) return { fill: '#ef4444', stroke: '#f87171', glow: true, glowColor: 'rgba(239,68,68,0.55)' };
      if (val >= 5) return { fill: '#f97316', stroke: '#fb923c', glow: true, glowColor: 'rgba(249,115,22,0.4)' };
      return { fill: '#f59e0b', stroke: '#fbbf24', glow: false };
    }

    function updateMuscleDetailBar(mKey, stats) {
      const box = document.getElementById('iaMuscleDetail');
      if (!box) return;
      if (!mKey) {
        const totalDone = Object.values(stats.done).reduce((a, b) => a + b, 0);
        const totalPlan = Object.values(stats.planned).reduce((a, b) => a + b, 0);
        const isEn = state.lang === 'en';
        box.innerHTML = `<div class="flex items-center justify-between w-full gap-2 flex-wrap">
          <span class="muted font-semibold">${isEn ? 'Tap any muscle on the body to inspect sets & volume.' : 'اضغط على أي عضلة في الجسم لعرض المجموعات المنجزة والحجم.'}</span>
          <span class="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[10px] font-black num ltr">${totalDone} / ${totalPlan} sets</span>
        </div>`;
        return;
      }
      const mapLookup = (mKey === 'front_delts') ? 'shoulders' : (mKey === 'forearms' ? 'accessories' : mKey);
      const dSets = stats.done[mapLookup] || 0;
      const pSets = stats.planned[mapLookup] || 0;
      const vLift = Math.round(stats.vol[mapLookup] || 0);
      const pct = pSets > 0 ? Math.min(100, Math.round((dSets / pSets) * 100)) : (dSets > 0 ? 100 : 0);
      const label = mLabel(mapLookup);
      box.innerHTML = `
        <div class="w-full space-y-2">
          <div class="flex items-center justify-between gap-2 flex-wrap">
            <div class="flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full ${dSets > 0 ? 'bg-emerald-400' : 'bg-slate-500'}"></span>
              <span class="font-black text-sm">${label}</span>
              <span class="text-[10px] font-extrabold px-2 py-0.5 rounded bg-white/10 num ltr">${pct}%</span>
            </div>
            <div class="flex items-center gap-3 text-[11px] font-bold num ltr">
              <span class="text-emerald-400">${dSets} / ${pSets} sets</span>
              <span class="text-amber-400">${vLift.toLocaleString()} ${state.unit}</span>
            </div>
          </div>
          <div class="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
            <div class="h-full rounded-full transition-all duration-300 ${pct >= 100 ? 'bg-emerald-500' : 'bg-gradient-to-l from-red-500 to-amber-500'}" style="width:${pct}%"></div>
          </div>
        </div>
      `;
    }

    function renderAnatomicalSvg(stats) {
      const pAttr = (m) => {
        const c = getMuscleHeatColor(m, stats, iaMapMode);
        const sel = iaSelectedMuscle === m ? 'ia-selected' : '';
        const filterStyle = c.glow ? `filter:drop-shadow(0 0 6px ${c.glowColor});` : '';
        return `data-muscle="${m}" class="ia-muscle-part ${sel}" fill="${c.fill}" stroke="${c.stroke}" stroke-width="1.15" style="${filterStyle}"`;
      };

      const frontSvg = `
        <div class="flex flex-col items-center gap-2 flex-1 max-w-[195px]">
          <span class="text-[10px] font-black tracking-[0.18em] uppercase text-slate-400">FRONT</span>
          <svg viewBox="0 0 180 340" class="w-full max-w-[175px] h-auto select-none">
            <!-- Silhouette Base -->
            <ellipse cx="90" cy="28" rx="16" ry="20" fill="#171c24" stroke="rgba(255,255,255,0.16)" stroke-width="1.2"/>
            <path d="M81,46 L99,46 L102,60 L78,60 Z" fill="#171c24" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>
            <!-- Traps (Front Upper Slope) -->
            <path ${pAttr('traps')} d="M77,54 L60,64 L78,67 Z"/>
            <path ${pAttr('traps')} d="M103,54 L120,64 L102,67 Z"/>
            <!-- Shoulders (Front & Side Delts) -->
            <path ${pAttr('side_delts')} d="M58,64 C47,66 41,76 42,88 C45,92 52,93 58,90 C59,80 61,71 58,64 Z"/>
            <path ${pAttr('side_delts')} d="M122,64 C133,66 139,76 138,88 C135,92 128,93 122,90 C121,80 119,71 122,64 Z"/>
            <path ${pAttr('front_delts')} d="M59,66 C63,72 64,81 62,89 L57,89 C57,80 58,72 59,66 Z"/>
            <path ${pAttr('front_delts')} d="M121,66 C117,72 116,81 118,89 L123,89 C123,80 122,72 121,66 Z"/>
            <!-- Sculpted Chest (Pecs) -->
            <path ${pAttr('chest')} d="M62,67 C71,65 81,66 88,69 L88,97 C80,101 66,100 60,93 C58,85 59,75 62,67 Z"/>
            <path ${pAttr('chest')} d="M118,67 C109,65 99,66 92,69 L92,97 C100,101 114,100 120,93 C122,85 121,75 118,67 Z"/>
            <!-- Biceps -->
            <path ${pAttr('biceps')} d="M41,92 C36,104 35,118 39,129 C44,132 50,128 52,118 C54,108 53,97 49,91 Z"/>
            <path ${pAttr('biceps')} d="M139,92 C144,104 145,118 141,129 C136,132 130,128 128,118 C126,108 127,97 131,91 Z"/>
            <!-- Forearms -->
            <path ${pAttr('forearms')} d="M37,133 C32,146 28,162 29,174 L38,175 C42,163 46,147 47,134 Z"/>
            <path ${pAttr('forearms')} d="M143,133 C148,146 152,162 151,174 L142,175 C138,163 134,147 133,134 Z"/>
            <!-- Hands -->
            <ellipse cx="32" cy="183" rx="6" ry="9" fill="#171c24" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>
            <ellipse cx="148" cy="183" rx="6" ry="9" fill="#171c24" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>
            <!-- Abs (6-pack sculpted blocks) -->
            <path ${pAttr('abs')} d="M77,102 L89,102 L89,117 L76,117 Z"/>
            <path ${pAttr('abs')} d="M91,102 L103,102 L104,117 L91,117 Z"/>
            <path ${pAttr('abs')} d="M76,120 L89,120 L89,136 L77,136 Z"/>
            <path ${pAttr('abs')} d="M91,120 L104,120 L103,136 L91,136 Z"/>
            <path ${pAttr('abs')} d="M78,139 L89,139 L89,158 L81,158 Z"/>
            <path ${pAttr('abs')} d="M91,139 L102,139 L99,158 L91,158 Z"/>
            <!-- Obliques -->
            <path ${pAttr('abs')} d="M61,99 C61,115 63,136 69,154 L76,154 C74,136 73,116 74,102 Z" opacity="0.82"/>
            <path ${pAttr('abs')} d="M119,99 C119,115 117,136 111,154 L104,154 C106,136 107,116 106,102 Z" opacity="0.82"/>
            <!-- Quads (Outer Sweep + Teardrop) -->
            <path ${pAttr('quads')} d="M61,163 C55,186 55,217 62,239 C68,242 78,241 82,231 C86,214 87,188 86,166 C78,162 69,161 61,163 Z"/>
            <path ${pAttr('quads')} d="M119,163 C125,186 125,217 118,239 C112,242 102,241 98,231 C94,214 93,188 94,166 C102,162 111,161 119,163 Z"/>
            <!-- Knees -->
            <ellipse cx="71" cy="249" rx="9" ry="7" fill="#171c24" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>
            <ellipse cx="109" cy="249" rx="9" ry="7" fill="#171c24" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>
            <!-- Calves -->
            <path ${pAttr('calves')} d="M63,259 C59,274 60,295 66,312 L75,312 C79,296 81,275 78,259 Z"/>
            <path ${pAttr('calves')} d="M117,259 C121,274 120,295 114,312 L105,312 C101,296 99,275 102,259 Z"/>
            <!-- Feet -->
            <path d="M63,315 L77,315 L75,328 L58,328 Z" fill="#171c24" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>
            <path d="M103,315 L117,315 L122,328 L105,328 Z" fill="#171c24" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>
          </svg>
        </div>
      `;

      const backSvg = `
        <div class="flex flex-col items-center gap-2 flex-1 max-w-[195px]">
          <span class="text-[10px] font-black tracking-[0.18em] uppercase text-slate-400">BACK</span>
          <svg viewBox="0 0 180 340" class="w-full max-w-[175px] h-auto select-none">
            <!-- Head & Neck -->
            <ellipse cx="90" cy="28" rx="16" ry="20" fill="#171c24" stroke="rgba(255,255,255,0.16)" stroke-width="1.2"/>
            <path d="M81,46 L99,46 L102,58 L78,58 Z" fill="#171c24" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>
            <!-- Upper Traps -->
            <path ${pAttr('traps')} d="M76,55 L58,66 L81,82 L99,82 L122,66 L104,55 Z"/>
            <!-- Rear Delts -->
            <path ${pAttr('rear_delts')} d="M56,66 C46,69 41,79 43,90 C48,93 56,92 61,86 C62,78 60,71 56,66 Z"/>
            <path ${pAttr('rear_delts')} d="M124,66 C134,69 139,79 137,90 C132,93 124,92 119,86 C118,78 120,71 124,66 Z"/>
            <!-- Lats / Mid & Lower Back (V-Taper) -->
            <path ${pAttr('back')} d="M61,87 L88,87 L88,154 L72,150 C63,130 58,108 61,87 Z"/>
            <path ${pAttr('back')} d="M119,87 L92,87 L92,154 L108,150 C117,130 122,108 119,87 Z"/>
            <!-- Triceps (Horseshoe) -->
            <path ${pAttr('triceps')} d="M41,92 C35,105 35,119 40,130 C46,131 51,127 53,117 C54,106 53,96 49,91 Z"/>
            <path ${pAttr('triceps')} d="M139,92 C145,105 145,119 140,130 C134,131 129,127 127,117 C126,106 127,96 131,91 Z"/>
            <!-- Forearms -->
            <path ${pAttr('forearms')} d="M37,133 C32,146 28,162 29,174 L38,175 C42,163 46,147 47,134 Z"/>
            <path ${pAttr('forearms')} d="M143,133 C148,146 152,162 151,174 L142,175 C138,163 134,147 133,134 Z"/>
            <!-- Hands -->
            <ellipse cx="32" cy="183" rx="6" ry="9" fill="#171c24" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>
            <ellipse cx="148" cy="183" rx="6" ry="9" fill="#171c24" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>
            <!-- Glutes -->
            <path ${pAttr('glutes')} d="M62,158 C57,172 58,189 67,198 C76,202 85,198 88,190 L88,159 Z"/>
            <path ${pAttr('glutes')} d="M118,158 C123,172 122,189 113,198 C104,202 95,198 92,190 L92,159 Z"/>
            <!-- Hamstrings -->
            <path ${pAttr('hamstrings')} d="M62,202 C57,219 58,236 64,248 L80,248 C85,235 86,216 84,200 Z"/>
            <path ${pAttr('hamstrings')} d="M118,202 C123,219 122,236 116,248 L100,248 C95,235 94,216 96,200 Z"/>
            <!-- Calves (Gastrocnemius) -->
            <path ${pAttr('calves')} d="M63,256 C58,274 60,295 66,312 L75,312 C80,294 81,274 78,256 Z"/>
            <path ${pAttr('calves')} d="M117,256 C122,274 120,295 114,312 L105,312 C100,294 99,274 102,256 Z"/>
            <!-- Feet -->
            <path d="M63,315 L77,315 L75,328 L58,328 Z" fill="#171c24" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>
            <path d="M103,315 L117,315 L122,328 L105,328 Z" fill="#171c24" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>
          </svg>
        </div>
      `;

      const container = document.getElementById('muscleMapContainer');
      if (!container) return;
      container.innerHTML = frontSvg + backSvg;

      container.querySelectorAll('.ia-muscle-part').forEach(el => {
        const m = el.getAttribute('data-muscle');
        el.addEventListener('mouseenter', () => updateMuscleDetailBar(m, stats));
        el.addEventListener('click', () => {
          iaSelectedMuscle = iaSelectedMuscle === m ? null : m;
          renderAnatomicalSvg(stats);
          updateMuscleDetailBar(iaSelectedMuscle, stats);
        });
      });
    }

    // Wire mode tabs once
    document.querySelectorAll('#iaMapModeTabs .ia-map-mode-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        iaMapMode = btn.getAttribute('data-map-mode') || 'live';
        document.querySelectorAll('#iaMapModeTabs .ia-map-mode-btn').forEach(b => {
          b.classList.remove('active', 'live-mode');
        });
        btn.classList.add('active');
        if (iaMapMode === 'live') btn.classList.add('live-mode');
        renderAnalytics();
      });
    });

    function renderAnalytics() {
      const day = activeDay(), week = activeWeek();
      const isEn = state.lang === 'en';
      document.getElementById('heatmapDayName').textContent = iaMapMode === 'live'
        ? (isEn ? `Live progress • ${week.name}` : `التقدم الفعلي • ${week.name}`)
        : iaMapMode === 'day'
          ? `${activeProgram().title} • ${day.name}`
          : `${activeProgram().title} • ${week.name}`;
      document.getElementById('chartWeekBadge').textContent = week.name;

      const stats = computeMuscleStatsForWeek();
      renderAnatomicalSvg(stats);
      updateMuscleDetailBar(iaSelectedMuscle, stats);

      // Horizontal stacked chart: Completed (emerald) vs Remaining Planned (crimson-translucent)
      const entries = Object.entries(stats.planned).sort((a, b) => b[1] - a[1]);
      const labels = entries.map(([k]) => mLabel(k));
      const doneData = entries.map(([k]) => stats.done[k] || 0);
      const remData = entries.map(([k, v]) => Math.max(0, v - (stats.done[k] || 0)));

      if (!window.Chart) {
        loadLib(LIB_CHART).then(() => { if (state.view === 'analytics') renderAnalytics(); }, () => {});
        return;
      }
      if (volChart) volChart.destroy();
      volChart = new Chart(document.getElementById('volumeChart').getContext('2d'), {
        type: 'bar',
        data: {
          labels,
          datasets: [
            { label: isEn ? 'Completed' : 'مُنجَز', data: doneData, backgroundColor: '#10b981', borderRadius: 4, barPercentage: 0.68 },
            { label: isEn ? 'Remaining' : 'المتبقي', data: remData, backgroundColor: 'rgba(239, 68, 68, 0.48)', borderRadius: 4, barPercentage: 0.68 }
          ]
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            x: { stacked: true, ticks: { color: '#94a3b8', stepSize: 2, font: { size: 10, weight: 'bold' } }, grid: { color: 'rgba(148,163,184,0.08)' } },
            y: { stacked: true, ticks: { color: '#e2e8f0', font: { size: 11, weight: 'bold' } }, grid: { display: false } }
          }
        }
      });

      const totalPlan = entries.reduce((a, [, v]) => a + v, 0);
      const totalDone = doneData.reduce((a, b) => a + b, 0);
      const pctAll = totalPlan ? Math.round((totalDone / totalPlan) * 100) : 0;
      const top = entries[0] ? `${mLabel(entries[0][0])} (${entries[0][1]} sets)` : '-';
      document.getElementById('coachInsightsBox').innerHTML = isEn
        ? `<strong>Coach Summary:</strong> ${week.name} is <span class="text-emerald-400 font-black num">${pctAll}%</span> done (<span class="font-bold num">${totalDone}/${totalPlan}</span> sets). Highest planned focus: <span class="text-red-400 font-bold">${top}</span>.`
        : `<strong>ملخص الكوتش:</strong> أنجزت <span class="text-emerald-400 font-black num">${pctAll}%</span> من ${week.name} (<span class="font-bold num">${totalDone}/${totalPlan}</span> مجموعة). أعلى تركيز أسبوعي: <span class="text-red-400 font-bold">${top}</span>.`;

      document.getElementById('analyticsKpis').innerHTML = `
        <div class="ia-ana-card p-4"><div class="text-[10px] font-bold muted uppercase">${isEn ? 'Programs' : 'البرامج'}</div><div class="text-2xl font-black num text-red-500 mt-1">${PROGRAMS.length}</div></div>
        <div class="ia-ana-card p-4"><div class="text-[10px] font-bold muted uppercase">${isEn ? 'Unique Exercises' : 'تمارين المكتبة'}</div><div class="text-2xl font-black num mt-1">${uniqueLibrary.length}</div></div>
        <div class="ia-ana-card p-4"><div class="text-[10px] font-bold muted uppercase">${isEn ? 'Week Sets' : 'مجموعات الأسبوع'}</div><div class="text-2xl font-black num text-emerald-400 mt-1">${totalDone}/${totalPlan}</div></div>
        <div class="ia-ana-card p-4"><div class="text-[10px] font-bold muted uppercase">${isEn ? 'Video Tutorials' : 'فيديوهات الشرح'}</div><div class="text-2xl font-black num text-amber-400 mt-1">${uniqueLibrary.filter(x => x.url).length}</div></div>
      `;
    }

    // ===== EXERCISE MODAL =====
    function openExModal(idx) {
      const ex = getDayExercises()[idx];
      if (!ex) return;
      const v = getVariant(ex, idx);
      document.getElementById('modalMuscleTag').textContent = mLabel(ex.muscle);
      document.getElementById('modalExName').textContent = v.name;
      const mRec = getMediaRecord(v.name, v.url);
      const mSlot = `modal__${idx}`;
      const mIsVid = Boolean(mRec.yt && activeVideoKey === mSlot);
      const mBox = document.getElementById('modalAnimBox');
      mBox.className = mIsVid ? 'w-full rounded-2xl overflow-hidden border border-white/10' : 'demo-stage rounded-2xl w-full aspect-square max-w-[260px] mx-auto p-3 flex-col';
      mBox.innerHTML = mIsVid
        ? `${renderMediaTogglePills(true, true, `id="mTogGif"`, `id="mTogVid"`)}${buildEmbedFrameHtml(mRec.yt, v.name, `id="mTogGif2"`)}`
        : `${renderMediaTogglePills(false, Boolean(mRec.yt), `id="mTogGif"`, `id="mTogVid"`)}<div class="w-full flex-1 flex items-center justify-center">${renderExerciseMedia(v.name, ex.muscle)}</div>`;
      const mg = document.getElementById('mTogGif'), mg2 = document.getElementById('mTogGif2'), mv = document.getElementById('mTogVid');
      if (mg) mg.onclick = () => { activeVideoKey = null; openExModal(idx); };
      if (mg2) mg2.onclick = () => { activeVideoKey = null; openExModal(idx); };
      if (mv) mv.onclick = () => { activeVideoKey = mSlot; openExModal(idx); };
      document.getElementById('modalMetrics').innerHTML = `
        <div class="surface-2 rounded-lg p-2.5"><div class="text-[10px] muted">Sets</div><div class="font-black num">${ex.sets || '-'}</div></div>
        <div class="surface-2 rounded-lg p-2.5"><div class="text-[10px] muted">Reps</div><div class="font-black num">${ex.reps || '-'}</div></div>
        <div class="surface-2 rounded-lg p-2.5"><div class="text-[10px] muted">RPE</div><div class="font-black text-amber-400 num">${ex.rpe || '-'}</div></div>
        <div class="surface-2 rounded-lg p-2.5"><div class="text-[10px] muted">Rest</div><div class="font-black text-red-400 num">${ex.rest || '-'}</div></div>
      `;
      document.getElementById('modalNotesBox').textContent = ex.notes || 'Control the eccentric phase and drive smoothly through the full range of motion.';
      let sh = '';
      if (ex.sub1 || ex.sub2) {
        sh = `<div class="text-[11px] font-bold muted">Alternatives:</div><div class="flex flex-wrap gap-1.5">`;
        if (ex.sub1) sh += `<button class="px-2.5 py-1 rounded-md btn-ghost text-[11px] font-bold ltr" data-mswap="${idx}" data-mswapv="1">${ex.sub1}</button>`;
        if (ex.sub2) sh += `<button class="px-2.5 py-1 rounded-md btn-ghost text-[11px] font-bold ltr" data-mswap="${idx}" data-mswapv="2">${ex.sub2}</button>`;
        sh += `</div>`;
      }
      document.getElementById('modalSubsBox').innerHTML = sh;
      document.querySelectorAll('[data-mswap]').forEach(b => b.addEventListener('click', () => {
        state.swaps[exKey(+b.dataset.mswap)] = +b.dataset.mswapv;
        saveState(); renderExercises(); lucide.createIcons(); openExModal(+b.dataset.mswap);
      }));
      const yt = document.getElementById('modalYoutubeLink');
      if (v.url) { yt.href = v.url; yt.classList.remove('hidden'); } else { yt.classList.add('hidden'); }
      document.getElementById('exModal').classList.remove('hidden');
      lucide.createIcons();
    }

    // ===== TOOLBOX =====
    function update1rmCalc() {
      const w = parseFloat(document.getElementById('calcWeight').value) || 0;
      const r = parseFloat(document.getElementById('calcReps').value) || 1;
      const orm = r <= 1 ? w : w * (1 + r / 30);
      document.getElementById('calc1rmResult').textContent = `${orm.toFixed(1)} ${state.unit}`;
      document.getElementById('calcPctTable').innerHTML = [95, 90, 85, 80, 75, 70, 65, 60].map(p => `
        <div class="surface-2 rounded-lg p-2"><div class="text-[10px] muted font-bold num">${p}%</div><div class="font-black num">${(orm * p / 100).toFixed(1)}</div></div>
      `).join('');
    }
    function updatePlateCalc() {
      const target = parseFloat(document.getElementById('plateTarget').value) || 0;
      const bar = parseFloat(document.getElementById('plateBar').value) || 20;
      const wrap = document.getElementById('plateVisual');
      if (target < bar) { wrap.innerHTML = `<div class="text-xs text-red-400 font-bold">Target weight is below bar weight</div>`; return; }
      let side = (target - bar) / 2;
      const plates = state.unit === 'kg' ? [25, 20, 15, 10, 5, 2.5, 1.25] : [45, 35, 25, 10, 5, 2.5];
      const colors = { 25: '#dc2626', 20: '#2563eb', 15: '#eab308', 10: '#16a34a', 5: '#f8fafc', 2.5: '#475569', 1.25: '#94a3b8', 45: '#dc2626', 35: '#eab308' };
      const chosen = [];
      for (const p of plates) { while (side + 0.001 >= p) { chosen.push(p); side -= p; } }
      wrap.innerHTML = chosen.length ? `<div class="text-[11px] font-bold muted num">Per side: ${((target - bar) / 2).toFixed(2)} ${state.unit}</div><div class="flex items-center justify-center gap-1 flex-wrap ltr"><div class="w-8 h-2.5 bg-slate-400 rounded-l"></div>${chosen.map(p => `<div class="px-2 py-2.5 rounded text-[11px] font-black num" style="background:${colors[p] || '#334155'};color:${p === 5 ? '#0f172a' : '#fff'}">${p}</div>`).join('')}</div>` : `<div class="text-xs muted font-bold">Empty bar (${bar} ${state.unit})</div>`;
    }

    // ===== BOOT =====
    document.addEventListener('DOMContentLoaded', () => {
      loadState();
      if (state.theme === 'light') document.documentElement.classList.add('light');
      buildLibrary();
      applyLanguage();

      // PB2 inputs
      ['squat', 'bench', 'deadlift', 'ohp'].forEach(k => {
        const el = document.getElementById('orm' + k[0].toUpperCase() + k.slice(1));
        el.value = state.orm[k];
        el.addEventListener('input', () => { state.orm[k] = parseFloat(el.value) || 0; saveState(); renderExercises(); lucide.createIcons(); });
      });

      // Nav links
      document.querySelectorAll('[data-nav]').forEach(b => b.addEventListener('click', () => switchView(b.dataset.nav)));
      document.querySelectorAll('[data-nav-jump]').forEach(b => b.addEventListener('click', () => switchView(b.dataset.navJump)));
      document.getElementById('sidebarResumeBtn').addEventListener('click', () => switchView('workout'));
      document.getElementById('dashStartWorkoutBtn').addEventListener('click', () => switchView('workout'));
      document.getElementById('dashResumeNextBtn').addEventListener('click', () => switchView('workout'));
      document.getElementById('dashGymModeBtn').addEventListener('click', () => switchView('gymmode'));
      document.getElementById('dashProgramsBtn').addEventListener('click', () => switchView('programs'));
      document.getElementById('wkOpenGymMode').addEventListener('click', () => switchView('gymmode'));

      // Utility toggles
      document.getElementById('langToggle').addEventListener('click', () => {
        state.lang = state.lang === 'ar' ? 'en' : 'ar';
        saveState(); applyLanguage(); switchView(state.view);
      });
      document.getElementById('unitToggle').addEventListener('click', () => {
        state.unit = state.unit === 'kg' ? 'lbs' : 'kg';
        saveState(); applyLanguage(); switchView(state.view);
      });
      document.getElementById('themeToggle').addEventListener('click', () => {
        state.theme = state.theme === 'dark' ? 'light' : 'dark';
        document.documentElement.classList.toggle('light', state.theme === 'light');
        saveState();
      });

      // Timer buttons
      document.getElementById('timerToggle').addEventListener('click', () => { if (timerInt) { clearInterval(timerInt); timerInt = null; updateTimerUI(); } else startTimer(); });
      document.getElementById('timerMinus').addEventListener('click', () => { timerSec = Math.max(0, timerSec - 15); updateTimerUI(); });
      document.getElementById('timerPlus').addEventListener('click', () => { timerSec += 30; timerMax = Math.max(timerMax, timerSec); updateTimerUI(); });
      document.getElementById('timerReset').addEventListener('click', () => { clearInterval(timerInt); timerInt = null; timerSec = 90; timerMax = 90; updateTimerUI(); });
      document.getElementById('gmTimerStart').addEventListener('click', () => { if (timerInt) { clearInterval(timerInt); timerInt = null; updateTimerUI(); } else startTimer(); });
      document.getElementById('gmTimerPlus').addEventListener('click', () => { timerSec += 30; timerMax = Math.max(timerMax, timerSec); updateTimerUI(); });
      document.getElementById('gmTimerReset').addEventListener('click', () => { clearInterval(timerInt); timerInt = null; timerSec = 90; timerMax = 90; updateTimerUI(); });

      // Gym mode navigation
      document.getElementById('gmPrevBtn').addEventListener('click', () => { const n = getDayExercises().length; state.gmIdx = (state.gmIdx - 1 + n) % n; renderGymMode(); lucide.createIcons(); });
      document.getElementById('gmNextBtn').addEventListener('click', () => {
        const n = getDayExercises().length;
        if (!n) return;
        if (state.gmIdx >= n - 1) {
          showWorkoutWinModal();
          return;
        }
        state.gmIdx++;
        renderGymMode();
        lucide.createIcons();
      });

      // Reset Day
      document.getElementById('resetDayBtn').addEventListener('click', () => {
        getDayExercises().forEach((_, i) => { const k = exKey(i); if (state.logs[k]) state.logs[k].forEach(l => l.done = false); });
        saveState(); renderExercises(); lucide.createIcons(); toast('Day progress reset');
      });

      // Modals
      document.getElementById('closeExModal').addEventListener('click', () => { if (activeVideoKey && activeVideoKey.startsWith('modal__')) activeVideoKey = null; document.getElementById('exModal').classList.add('hidden'); });
      document.querySelectorAll('.speed-btn').forEach(btn => btn.addEventListener('click', () => {
        document.documentElement.style.setProperty('--anim-speed', btn.dataset.speed);
        document.querySelectorAll('.speed-btn').forEach(b => { b.className = 'speed-btn px-2.5 py-1 rounded-md btn-ghost font-bold num'; });
        btn.className = 'speed-btn px-2.5 py-1 rounded-md btn-primary font-bold num';
      }));
      document.getElementById('addExerciseOpenBtn').addEventListener('click', () => document.getElementById('addModal').classList.remove('hidden'));
      document.getElementById('closeAddModal').addEventListener('click', () => document.getElementById('addModal').classList.add('hidden'));
      document.getElementById('addExForm').addEventListener('submit', e => {
        e.preventDefault();
        const k = dayKey();
        if (!state.customEx[k]) state.customEx[k] = [];
        state.customEx[k].push({
          name: document.getElementById('newExName').value.trim(),
          sets: document.getElementById('newExSets').value.trim(),
          reps: document.getElementById('newExReps').value.trim(),
          rest: document.getElementById('newExRest').value.trim() || '1-2 min',
          muscle: document.getElementById('newExMuscle').value,
          url: document.getElementById('newExUrl').value.trim(),
          notes: document.getElementById('newExNotes').value.trim(),
          warmup: '0', rpe: '8-9', sub1: '', sub2: ''
        });
        saveState(); e.target.reset();
        document.getElementById('addModal').classList.add('hidden');
        renderExercises(); lucide.createIcons(); toast('Exercise added!');
      });

      document.getElementById('backupBtn').addEventListener('click', () => document.getElementById('backupModal').classList.remove('hidden'));
      document.getElementById('closeBackupModal').addEventListener('click', () => document.getElementById('backupModal').classList.add('hidden'));
      document.getElementById('exportJsonBtn').addEventListener('click', () => {
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
        const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'iron_atlas_backup.json'; a.click();
        toast('Backup exported');
      });
      document.getElementById('importJsonInput').addEventListener('change', e => {
        const f = e.target.files[0]; if (!f) return;
        const r = new FileReader();
        r.onload = () => {
          try { state = Object.assign(state, JSON.parse(r.result)); saveState(); applyLanguage(); switchView(state.view); document.getElementById('backupModal').classList.add('hidden'); toast('Backup restored!'); }
          catch (err) { toast('Invalid JSON file'); }
        };
        r.readAsText(f);
      });

            document.getElementById('mmSearch').addEventListener('input', renderMediaAdmin);
      document.querySelectorAll('.mm-filter-btn').forEach(btn => btn.addEventListener('click', () => {
        mmFilter = btn.dataset.mmFilter;
        document.querySelectorAll('.mm-filter-btn').forEach(b => { b.className = 'mm-filter-btn px-3 py-2 rounded-lg btn-ghost text-xs font-bold'; });
        btn.className = 'mm-filter-btn px-3 py-2 rounded-lg btn-primary text-xs font-bold';
        renderMediaAdmin();
      }));
      document.getElementById('libSearch').addEventListener('input', renderLibrary);
      document.getElementById('libMuscleFilter').addEventListener('change', renderLibrary);
      document.getElementById('libOnlyLinks').addEventListener('change', renderLibrary);
      document.getElementById('libOnlyFav').addEventListener('change', renderLibrary);
      ['calcWeight', 'calcReps'].forEach(id => document.getElementById(id).addEventListener('input', update1rmCalc));
      ['plateTarget', 'plateBar'].forEach(id => document.getElementById(id).addEventListener('input', updatePlateCalc));

      updateTimerUI();
      switchView(state.view || 'dashboard');
      loadExercisesDataset();
    });
;
  (function() {
    // ===== IRON ATLAS V3 ENHANCEMENT LAYER =====
    if (typeof state === 'undefined' || typeof PROGRAMS === 'undefined') return;

    // Ensure V3 state collections exist (strictly separate from original PROGRAMS)
    if (!Array.isArray(state.customWorkouts)) state.customWorkouts = [];
    let selectedMuscleFilter = '';
    let cwDraft = [];

    function escV3(s) {
      return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    }
    function normName(s) {
      return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    }

    // Toast helper (no alert/confirm/prompt)
    function showV3Toast(msg) {
      let el = document.getElementById('v3Toast');
      if (!el) {
        el = document.createElement('div');
        el.id = 'v3Toast';
        el.style.cssText = 'position:fixed;bottom:24px;left:50%;transform:translateX(-50%);z-index:9999;padding:10px 18px;border-radius:12px;background:#10b981;color:#fff;font-size:12px;font-weight:800;box-shadow:0 10px 25px rgba(0,0,0,0.35);transition:opacity .25s ease;';
        document.body.appendChild(el);
      }
      el.textContent = msg;
      el.style.opacity = '1';
      clearTimeout(el._t);
      el._t = setTimeout(() => { el.style.opacity = '0'; }, 2400);
    }

    // Update themeToggle icon dynamically between sun & moon
    function syncThemeIcon() {
      const btn = document.getElementById('themeToggle');
      if (!btn) return;
      const isLight = document.documentElement.classList.contains('light');
      btn.innerHTML = `<i data-lucide="${isLight ? 'moon' : 'sun'}" class="w-4 h-4"></i>`;
      if (window.lucide) lucide.createIcons({ nodes: [btn] });
    }
    const origThemeBtn = document.getElementById('themeToggle');
    if (origThemeBtn) {
      origThemeBtn.addEventListener('click', () => setTimeout(syncThemeIcon, 30));
    }
    setTimeout(syncThemeIcon, 80);

    // Build Previous Performance lookup from real state.logs
    function findPreviousPerformance(exName) {
      const target = normName(exName);
      if (!target || !state.logs) return null;
      const curPrefix = `${PROGRAMS[state.progIdx].id}__p${state.phaseIdx}__w${state.weekIdx}__d${state.dayIdx}__`;
      let best = null;
      Object.keys(state.logs).forEach(k => {
        if (k.startsWith(curPrefix)) return;
        const m = k.match(/^(.+)__p(\d+)__w(\d+)__d(\d+)__e(\d+)$/);
        if (!m) return;
        const [, pid, phI, wI, dI, eI] = m;
        const pObj = PROGRAMS.find(x => x.id === pid);
        const exObj = pObj?.phases?.[+phI]?.weeks?.[+wI]?.days?.[+dI]?.exercises?.[+eI];
        if (!exObj || normName(exObj.name) !== target) return;
        const logged = (state.logs[k] || []).filter(s => s && s.done && (s.w || s.r));
        if (!logged.length) return;
        const score = (+phI) * 10000 + (+wI) * 100 + (+dI);
        if (!best || score >= best.score) {
          best = { score, label: `${pObj.title} • W${+wI + 1}D${+dI + 1}`, sets: logged };
        }
      });
      return best;
    }

    // Render Prominent V3 Workout Day Cards inside #dayCardsGrid
    function renderDayCardsV3() {
      const grid = document.getElementById('dayCardsGrid');
      if (!grid) return;
      const w = activeWeek();
      if (!w || !w.days) return;
      const isEn = state.lang === 'en';
      let doneDays = 0;
      // Find first uncompleted day in exact spreadsheet order
      let nextIdx = w.days.findIndex((_, i) => getDayStats(state.progIdx, state.phaseIdx, state.weekIdx, i).pct < 100);
      if (nextIdx === -1) nextIdx = 0;

      // Also find global next incomplete day across the entire active program
      const pAll = activeProgram();
      let gNext = null;
      for (let phI = 0; phI < pAll.phases.length && !gNext; phI++) {
        const phO = pAll.phases[phI];
        for (let wI = 0; wI < phO.weeks.length && !gNext; wI++) {
          const wO = phO.weeks[wI];
          for (let dI = 0; dI < wO.days.length && !gNext; dI++) {
            const dsG = getDayStats(state.progIdx, phI, wI, dI);
            if (dsG.pct < 100) {
              gNext = { phI, wI, dI, phName: phO.name, wName: wO.name, dName: wO.days[dI].name, count: dsG.count, total: dsG.total };
            }
          }
        }
      }
      const coachBanner = document.getElementById('nextDayCoachBanner');
      if (coachBanner && gNext) {
        const onIt = gNext.phI === state.phaseIdx && gNext.wI === state.weekIdx && gNext.dI === state.dayIdx;
        coachBanner.classList.remove('hidden');
        coachBanner.innerHTML = `
          <div class="flex items-center gap-2 min-w-0 text-[11px]">
            <span class="w-2 h-2 rounded-full ${onIt ? 'bg-emerald-500' : 'bg-amber-400'} shrink-0"></span>
            <span class="font-extrabold text-emerald-400 shrink-0">${isEn ? 'Next in Plan:' : 'التمرين المطلوب بالترتيب:'}</span>
            <span class="ltr font-bold truncate">${escV3(gNext.phName)} • ${escV3(gNext.wName)} • Day ${gNext.dI + 1} (${escV3(gNext.dName)})</span>
            <span class="muted num shrink-0">(${gNext.count} ${isEn ? 'ex' : 'تمارين'} • ${gNext.total} ${isEn ? 'sets' : 'مج'})</span>
          </div>
          ${onIt
            ? `<span class="text-[10px] font-black px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 shrink-0">${isEn ? 'ACTIVE NOW' : 'مفتوح الآن'}</span>`
            : `<button id="jumpNextDayBtn" class="text-[10px] font-black px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white shrink-0">${isEn ? 'Go to Next Day' : 'افتح تمرين اليوم'}</button>`}
        `;
        const jb = document.getElementById('jumpNextDayBtn');
        if (jb) {
          jb.addEventListener('click', () => {
            state.phaseIdx = gNext.phI; state.weekIdx = gNext.wI; state.dayIdx = gNext.dI; state.gmIdx = 0;
            saveState(); renderWorkoutView(); if (window.lucide) lucide.createIcons();
          });
        }
      }

      const dLen = w.days.length;
      grid.className = 'grid gap-2.5 ' + (
        dLen === 5 ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-5' :
        dLen === 6 ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' :
        dLen === 4 ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4' :
        'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
      );
      grid.innerHTML = w.days.map((d, i) => {
        const ds = getDayStats(state.progIdx, state.phaseIdx, state.weekIdx, i);
        const exs = (d.exercises || []).concat(state.customEx[dayKeyFor(state.progIdx, state.phaseIdx, state.weekIdx, i)] || []);
        const warmups = exs.reduce((acc, ex) => acc + (parseInt(String(ex.warmup || '0').match(/\d+/)?.[0] || '0', 10) || 0), 0);
        const estMin = Math.max(15, Math.round(ds.total * 3.8 + warmups * 1.5));
        const status = ds.pct === 100 ? 'done' : ds.done > 0 ? 'prog' : 'todo';
        if (status === 'done') doneDays++;
        const statusLabel = status === 'done'
          ? (isEn ? 'Completed' : 'مكتمل')
          : status === 'prog'
            ? (isEn ? 'In Progress' : 'قيد التنفيذ')
            : (isEn ? 'Not Started' : 'لم يبدأ');
        const statusCls = status === 'done'
          ? 'bg-emerald-500/20 text-emerald-400'
          : status === 'prog'
            ? 'bg-amber-500/20 text-amber-400'
            : 'bg-white/10 muted';
        const isActive = i === state.dayIdx;

        return `
        <button data-v3day="${i}" class="day-card-v3 text-start rounded-xl p-3.5 space-y-2.5 ${isActive ? 'active' : ''} ${status === 'done' ? 'done' : ''}">
          <div class="flex items-start justify-between gap-2">
            <div class="min-w-0">
              <div class="flex items-center gap-1.5 min-w-0"><span class="shrink-0 text-[9px] font-black px-1.5 py-0.5 rounded bg-white/10 text-red-400 num">DAY ${i + 1}</span>${nextIdx === i ? `<span class="shrink-0 text-[9px] font-black px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400">${isEn ? 'NEXT' : 'التالي'}</span>` : ''}</div><div class="text-xs font-extrabold ltr text-start truncate mt-1">${escV3(d.name)}</div>
              <div class="text-[10px] muted mt-0.5 num">${ds.count} ${isEn ? 'exercises' : 'تمارين'} • ${ds.total} ${isEn ? 'sets' : 'مجموعات'} • ~${estMin} min</div>
            </div>
            <span class="shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full ${statusCls}">${statusLabel}</span>
          </div>
          <div class="space-y-1">
            <div class="flex items-center justify-between text-[10px]">
              <span class="muted font-semibold">${isActive ? (isEn ? 'Viewing' : 'مفتوح الآن') : (isEn ? 'Open Day' : 'افتح اليوم')}</span>
              <span class="num font-black ${status === 'done' ? 'text-emerald-400' : ''}">${ds.pct}%</span>
            </div>
            <div class="h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div class="h-full transition-all ${status === 'done' ? 'bg-emerald-500' : 'bg-red-500'}" style="width:${ds.pct}%"></div>
            </div>
          </div>
        </button>`;
      }).join('');

      const badge = document.getElementById('wkWeekSummaryBadge');
      if (badge) badge.textContent = `${doneDays}/${w.days.length} ${w.days.length === 1 ? 'day' : 'days'} complete`;

      grid.querySelectorAll('[data-v3day]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.dayIdx = +btn.dataset.v3day;
          state.gmIdx = 0;
          saveState();
          renderWorkoutView();
          if (window.lucide) lucide.createIcons();
        });
      });
    }

    // Wrap renderWorkoutView to keep Day Cards synced
    if (typeof renderWorkoutView === 'function') {
      const _origRenderWorkout = renderWorkoutView;
      window.renderWorkoutView = function() {
        _origRenderWorkout();
        renderDayCardsV3();
        injectPreviousPerformanceBanners();
      };
      renderWorkoutView = window.renderWorkoutView;
    }

    // Inject Previous Performance banners on exercise cards without altering prescribed data
    function injectPreviousPerformanceBanners() {
      const list = document.getElementById('exercisesList');
      if (!list) return;
      const exs = getDayExercises();
      const cards = list.querySelectorAll('article');
      cards.forEach((card, idx) => {
        if (card.querySelector('.v3-prev-perf')) return;
        const ex = exs[idx];
        if (!ex) return;
        const prev = findPreviousPerformance(ex.name);
        if (!prev) return;
        const isEn = state.lang === 'en';
        const summary = prev.sets.map(s => `${s.w || '-'}×${s.r || '-'}${s.rpe ? `@${s.rpe}` : ''}`).join('  |  ');
        const bar = document.createElement('div');
        bar.className = 'v3-prev-perf flex flex-wrap items-center justify-between gap-2 px-3 py-2 bg-blue-500/10 border-t border-blue-500/20 text-[11px]';
        bar.innerHTML = `<span class="text-blue-400 font-bold ltr">PREV (${escV3(prev.label)}): <span class="num text-white/90">${escV3(summary)}</span></span>
          <button type="button" class="px-2 py-0.5 rounded bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 font-bold text-[10px]">${isEn ? 'Copy prev' : 'نسخ السابق'}</button>`;
        bar.querySelector('button').addEventListener('click', () => {
          const key = exKey(idx);
          const logs = state.logs[key] || [];
          prev.sets.forEach((ps, si) => {
            if (logs[si]) {
              if (!logs[si].w) logs[si].w = ps.w || '';
              if (!logs[si].r) logs[si].r = ps.r || '';
              if (!logs[si].rpe && ps.rpe) logs[si].rpe = ps.rpe;
            }
          });
          saveState();
          renderExercises();
          injectPreviousPerformanceBanners();
          showV3Toast(isEn ? 'Previous actuals copied (prescribed values unchanged)' : 'تم نسخ الأرقام السابقة دون تعديل الوصفة الأصلية');
        });
        card.appendChild(bar);
      });
    }

    // ===== Interactive Muscle Filter Library =====
    function buildUniqueExerciseCatalog() {
      const map = new Map();
      PROGRAMS.forEach(p => {
        p.phases.forEach(ph => ph.weeks.forEach(w => w.days.forEach(d => {
          (d.exercises || []).forEach(ex => {
            const k = normName(ex.name);
            if (!map.has(k)) map.set(k, { name: ex.name, muscle: ex.muscle || 'full_body', url: ex.url || '', sets: ex.sets, reps: ex.reps });
          });
        })));
      });
      return Array.from(map.values());
    }
    const ALL_EX_CATALOG = buildUniqueExerciseCatalog();

    function renderInteractiveMuscleMap() {
      const pills = document.getElementById('interactiveMusclePills');
      const resBox = document.getElementById('interactiveMuscleResults');
      const resGrid = document.getElementById('imResultsGrid');
      const resCnt = document.getElementById('imResultsCount');
      const clearBtn = document.getElementById('clearMuscleFilter');
      if (!pills) return;
      const isEn = state.lang === 'en';
      const muscles = Array.from(new Set(ALL_EX_CATALOG.map(e => e.muscle))).sort();
      const labelFor = m => (isEn ? (typeof MUSCLE_EN !== 'undefined' && MUSCLE_EN[m]) : (typeof MUSCLE_AR !== 'undefined' && MUSCLE_AR[m])) || m.replace(/_/g, ' ');

      pills.innerHTML = muscles.map(m => {
        const cnt = ALL_EX_CATALOG.filter(e => e.muscle === m).length;
        return `<button data-im="${escV3(m)}" class="muscle-pill-btn px-3 py-1.5 rounded-full text-xs font-bold border border-white/10 surface-2 ${selectedMuscleFilter === m ? 'active' : ''}">
          ${escV3(labelFor(m))} <span class="opacity-70 num">(${cnt})</span>
        </button>`;
      }).join('');

      pills.querySelectorAll('[data-im]').forEach(b => {
        b.addEventListener('click', () => {
          selectedMuscleFilter = (selectedMuscleFilter === b.dataset.im) ? '' : b.dataset.im;
          renderInteractiveMuscleMap();
        });
      });

      if (clearBtn) {
        clearBtn.classList.toggle('hidden', !selectedMuscleFilter);
        clearBtn.onclick = () => { selectedMuscleFilter = ''; renderInteractiveMuscleMap(); };
      }

      if (!selectedMuscleFilter) {
        resBox.classList.add('hidden');
        return;
      }
      const matches = ALL_EX_CATALOG.filter(e => e.muscle === selectedMuscleFilter);
      resBox.classList.remove('hidden');
      resCnt.textContent = `${labelFor(selectedMuscleFilter)} — ${matches.length} ${isEn ? 'exercises' : 'تمارين'}`;
      resGrid.innerHTML = matches.map(ex => `
        <div class="surface-2 rounded-xl p-3 flex items-center justify-between gap-2 border border-white/10">
          <div class="min-w-0">
            <div class="text-xs font-extrabold ltr text-start truncate">${escV3(ex.name)}</div>
            <div class="text-[10px] muted num mt-0.5">${escV3(ex.sets || '3')}×${escV3(ex.reps || '10')} ${ex.url ? '• Video ✓' : ''}</div>
          </div>
          ${ex.url ? `<a href="${escV3(ex.url)}" target="_blank" rel="noopener" class="shrink-0 p-1.5 rounded-lg bg-red-500/15 text-red-400 hover:bg-red-500/25"><i data-lucide="play" class="w-3.5 h-3.5"></i></a>` : ''}
        </div>`).join('');
      if (window.lucide) lucide.createIcons({ nodes: [resGrid] });
    }
    renderInteractiveMuscleMap();

    // ===== Custom Workouts Builder =====
    function renderCustomWorkouts() {
      const sel = document.getElementById('cwExSelect');
      if (sel && !sel.options.length) {
        sel.innerHTML = ALL_EX_CATALOG.slice().sort((a,b) => a.name.localeCompare(b.name)).map(e => `<option value="${escV3(e.name)}">${escV3(e.name)}</option>`).join('');
      }
      const saved = document.getElementById('cwSavedList');
      if (!saved) return;
      const isEn = state.lang === 'en';
      if (!state.customWorkouts.length) {
        saved.innerHTML = `<div class="col-span-full text-center py-6 text-xs muted border border-dashed border-white/15 rounded-xl">${isEn ? 'No custom workout templates yet. Click "+ New Custom Workout" to create one.' : 'لا توجد قوالب تمارين مخصصة بعد. اضغط "تمرين مخصص جديد" للبدء.'}</div>`;
        return;
      }
      saved.innerHTML = state.customWorkouts.map((cw, ci) => `
        <div class="surface-2 rounded-xl p-3.5 border border-white/10 space-y-2">
          <div class="flex items-center justify-between gap-2">
            <div class="font-extrabold text-sm truncate">${escV3(cw.name)}</div>
            <button data-cwdel="${ci}" class="text-[11px] font-bold text-red-400 hover:text-red-300 px-2 py-0.5 rounded bg-red-500/10">${isEn ? 'Delete' : 'حذف'}</button>
          </div>
          <div class="space-y-1">
            ${(cw.exercises || []).map((e, ei) => `<div class="text-[11px] flex justify-between muted"><span class="ltr truncate">${ei+1}. ${escV3(e.name)}</span><span class="num shrink-0">${escV3(e.sets)}×${escV3(e.reps)} • ${escV3(e.rest)}</span></div>`).join('')}
          </div>
        </div>`).join('');
      saved.querySelectorAll('[data-cwdel]').forEach(b => {
        b.addEventListener('click', () => {
          state.customWorkouts.splice(+b.dataset.cwdel, 1);
          saveState();
          renderCustomWorkouts();
          showV3Toast(isEn ? 'Template deleted' : 'تم حذف القالب');
        });
      });
    }
    function renderCwDraft() {
      const box = document.getElementById('cwDraftList');
      if (!box) return;
      box.innerHTML = cwDraft.map((e, i) => `
        <div class="flex items-center justify-between gap-2 text-[11px] surface rounded-lg px-3 py-1.5">
          <span class="font-bold ltr truncate">${i+1}. ${escV3(e.name)}</span>
          <div class="flex items-center gap-2 shrink-0">
            <span class="num muted">${e.sets}×${escV3(e.reps)} (${escV3(e.rest)})</span>
            <button data-draftrem="${i}" class="text-red-400 font-bold">✕</button>
          </div>
        </div>`).join('');
      box.querySelectorAll('[data-draftrem]').forEach(b => b.addEventListener('click', () => { cwDraft.splice(+b.dataset.draftrem, 1); renderCwDraft(); }));
    }
    document.getElementById('cwNewBtn')?.addEventListener('click', () => {
      cwDraft = [];
      document.getElementById('cwFormBox')?.classList.remove('hidden');
      renderCwDraft();
    });
    document.getElementById('cwCancelBtn')?.addEventListener('click', () => document.getElementById('cwFormBox')?.classList.add('hidden'));
    document.getElementById('cwAddExBtn')?.addEventListener('click', () => {
      const name = document.getElementById('cwExSelect')?.value;
      const sets = Math.max(1, parseInt(document.getElementById('cwSetsInput')?.value || '3', 10));
      const reps = document.getElementById('cwRepsInput')?.value || '8-12';
      const rest = document.getElementById('cwRestInput')?.value || '90 sec';
      if (!name) return;
      cwDraft.push({ name, sets, reps, rest });
      renderCwDraft();
    });
    document.getElementById('cwSaveBtn')?.addEventListener('click', () => {
      const name = (document.getElementById('cwNameInput')?.value || '').trim();
      if (!name || !cwDraft.length) {
        showV3Toast(state.lang === 'en' ? 'Enter a name and add at least 1 exercise' : 'أدخل اسم القالب وأضف تمريناً واحداً على الأقل');
        return;
      }
      state.customWorkouts.push({ id: 'cw_' + Date.now(), name, exercises: cwDraft.slice(), createdAt: new Date().toISOString() });
      saveState();
      cwDraft = [];
      document.getElementById('cwNameInput').value = '';
      document.getElementById('cwFormBox')?.classList.add('hidden');
      renderCustomWorkouts();
      showV3Toast(state.lang === 'en' ? 'Custom workout saved!' : 'تم حفظ التمرين المخصص بنجاح');
    });
    renderCustomWorkouts();

    // ===== JSON Export / Import Backup =====
    document.getElementById('exportJsonBtnV3')?.addEventListener('click', () => {
      const payload = { version: 'IRON_ATLAS_V3', exportedAt: new Date().toISOString(), state };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `iron_atlas_backup_${new Date().toISOString().slice(0,10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showV3Toast(state.lang === 'en' ? 'Backup exported' : 'تم تصدير النسخة الاحتياطية');
    });
    document.getElementById('importJsonInputV3')?.addEventListener('change', (ev) => {
      const file = ev.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          const imported = parsed.state || parsed;
          if (typeof imported !== 'object' || !imported) throw new Error('Invalid');
          Object.assign(state, imported);
          saveState();
          renderDayCardsV3();
          renderCustomWorkouts();
          renderInteractiveMuscleMap();
          showV3Toast(state.lang === 'en' ? 'Backup restored successfully!' : 'تم استعادة النسخة الاحتياطية بنجاح');
        } catch (err) {
          showV3Toast(state.lang === 'en' ? 'Invalid JSON backup file' : 'ملف النسخة الاحتياطية غير صالح');
        }
      };
      reader.readAsText(file);
    });

    // Initial render sync if already on workout view
    setTimeout(() => {
      renderDayCardsV3();
      injectPreviousPerformanceBanners();
    }, 120);
  })();
;
  (function() {
    if (typeof PROGRAMS === 'undefined' || typeof state === 'undefined') return;
    function escR(s) {
      return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    }

    function renderProgramCompare() {
      const tbody = document.getElementById('programCompareBody');
      if (!tbody) return;
      const isEn = state.lang === 'en';
      const headRow = document.getElementById('programCompareHeadRow');
      if (headRow) {
        const labels = isEn
          ? ['Program', 'Frequency', 'Phases', 'Weeks', 'Workout Days', 'Entries']
          : ['البرنامج', 'الأيام / الأسبوع', 'المراحل', 'الأسابيع', 'أيام التمرين', 'التمارين'];
        headRow.innerHTML = labels.map((lbl, idx) =>
          `<th class="py-2.5 px-3 ${idx === 0 ? 'text-start' : 'text-center'} font-bold whitespace-nowrap">${lbl}</th>`
        ).join('');
      }
      tbody.innerHTML = PROGRAMS.map((p, i) => {
        const weeks = p.phases.reduce((a, ph) => a + (ph.weeks?.length || 0), 0);
        const days = p.phases.reduce((a, ph) => a + (ph.weeks || []).reduce((b, w) => b + (w.days?.length || 0), 0), 0);
        const entries = p.phases.reduce((a, ph) => a + (ph.weeks || []).reduce((b, w) => b + (w.days || []).reduce((c, d) => c + (d.exercises?.length || 0), 0), 0), 0);
        const active = Boolean(state.hasSelectedProgram) && i === state.progIdx;
        return `<tr class="${active ? 'bg-red-500/10' : 'hover:bg-white/5'} transition">
          <td class="py-2.5 px-3 text-start font-bold whitespace-nowrap"><span class="ltr inline-block">${escR(p.title)}</span>${active ? ' <span class="ms-1.5 text-[9px] font-extrabold px-1.5 py-0.5 rounded bg-red-500/20 text-red-400 align-middle">ACTIVE</span>' : ''}</td>
          <td class="py-2.5 px-3 text-center whitespace-nowrap"><span class="num">${escR(p.freq || '-')}</span></td>
          <td class="py-2.5 px-3 text-center"><span class="num font-semibold">${p.phases.length}</span></td>
          <td class="py-2.5 px-3 text-center"><span class="num font-semibold">${weeks}</span></td>
          <td class="py-2.5 px-3 text-center"><span class="num font-semibold">${days}</span></td>
          <td class="py-2.5 px-3 text-center"><span class="num font-semibold">${entries}</span></td>
        </tr>`;
      }).join('');
    }

    function renderWorkoutRoadmap() {
      const box = document.getElementById('workoutRoadmapGrid');
      const lbl = document.getElementById('roadmapActiveLabel');
      if (!box) return;
      const p = activeProgram();
      if (lbl) lbl.textContent = p.title;
      box.innerHTML = p.phases.map((ph, phI) => `
        <div class="surface-2 rounded-xl p-3 space-y-2 border border-white/10">
          <div class="text-xs font-extrabold ltr flex justify-between">
            <span>${escR(ph.name)}</span>
            <span class="muted num ltr">${ph.weeks.length} ${ph.weeks.length === 1 ? 'Week' : 'Weeks'}</span>
          </div>
          <div class="space-y-2">
            ${ph.weeks.map((wk, wI) => `
              <div class="space-y-1">
                <div class="text-[10px] font-bold muted ltr">${escR(wk.name)}</div>
                <div class="flex flex-wrap gap-1.5">
                  ${wk.days.map((d, dI) => {
                    const ds = getDayStats(state.progIdx, phI, wI, dI);
                    const cls = ds.pct === 100
                      ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
                      : ds.done > 0
                        ? 'bg-amber-500/20 text-amber-400 border-amber-500/40'
                        : 'bg-white/5 muted border-white/10';
                    const isCur = phI === state.phaseIdx && wI === state.weekIdx && dI === state.dayIdx;
                    return `<button data-rm="${phI}:${wI}:${dI}" class="px-2 py-1 rounded-lg text-[10px] font-bold border ltr ${cls} ${isCur ? 'ring-1 ring-red-500' : ''}">
                      ${escR(d.name)} <span class="num">${ds.pct}%</span>
                    </button>`;
                  }).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `).join('');
      box.querySelectorAll('[data-rm]').forEach(btn => {
        btn.addEventListener('click', () => {
          const [phI, wI, dI] = btn.dataset.rm.split(':').map(Number);
          state.phaseIdx = phI; state.weekIdx = wI; state.dayIdx = dI; state.gmIdx = 0;
          saveState();
          if (typeof switchView === 'function') switchView('workout');
          else document.querySelector('[data-nav="workout"]')?.click();
        });
      });
    }

    function renderWeeklyReport() {
      const body = document.getElementById('weeklyReportBody');
      const badge = document.getElementById('wrActiveWeekBadge');
      const prBox = document.getElementById('weeklyReportPrBox');
      if (!body) return;
      const w = activeWeek();
      const isEn = state.lang === 'en';
      if (badge) badge.textContent = `${activeProgram().title} • ${w.name}`;

      let plannedDays = w.days.length, completedDays = 0, totalSets = 0, doneSets = 0, totalReps = 0, totalVol = 0;
      let bestSet = null;
      const pid = activeProgram().id;

      w.days.forEach((d, dI) => {
        const ds = getDayStats(state.progIdx, state.phaseIdx, state.weekIdx, dI);
        if (ds.pct === 100 && ds.total > 0) completedDays++;
        totalSets += ds.total;
        doneSets += ds.done;
        (d.exercises || []).forEach((ex, eI) => {
          const logs = state.logs[`${pid}__p${state.phaseIdx}__w${state.weekIdx}__d${dI}__e${eI}`] || [];
          logs.forEach(s => {
            if (!s || !s.done) return;
            const wt = parseFloat(s.w) || 0;
            const rp = parseInt(s.r, 10) || 0;
            totalReps += rp;
            if (wt > 0 && rp > 0) {
              totalVol += wt * rp;
              if (!bestSet || wt > bestSet.wt) bestSet = { name: ex.name, wt, rp };
            }
          });
        });
      });

      const pct = totalSets ? Math.round((doneSets / totalSets) * 100) : 0;
      const tiles = [
        { lbl: isEn ? 'Completed Days' : 'الأيام المكتملة', val: `${completedDays}/${plannedDays}` },
        { lbl: isEn ? 'Working Sets' : 'المجموعات المنجزة', val: `${doneSets}/${totalSets} (${pct}%)` },
        { lbl: isEn ? 'Total Reps' : 'إجمالي التكرارات', val: totalReps ? totalReps.toLocaleString() : '—' },
        { lbl: isEn ? 'Training Volume' : 'حجم التدريب', val: totalVol ? `${Math.round(totalVol).toLocaleString()} ${state.unit}` : '—' },
      ];
      body.innerHTML = tiles.map(t => `
        <div class="surface-2 rounded-xl p-3 border border-white/10">
          <div class="text-[10px] font-bold muted uppercase">${escR(t.lbl)}</div>
          <div class="text-lg font-black num mt-1">${escR(t.val)}</div>
        </div>
      `).join('');

      if (prBox) {
        if (bestSet) {
          prBox.classList.remove('hidden');
          prBox.innerHTML = `<span class="text-emerald-400 font-bold">${isEn ? 'Top Logged Load This Week:' : 'أعلى وزن مسجل هذا الأسبوع:'}</span> <span class="ltr font-extrabold">${escR(bestSet.name)}</span> — <span class="num font-black">${bestSet.wt} ${state.unit} × ${bestSet.rp}</span>`;
        } else {
          prBox.classList.remove('hidden');
          prBox.innerHTML = `<span class="muted">${isEn ? 'No completed sets with logged weights for this week yet. Log sets in Workout or Gym Mode to populate real analytics.' : 'لا توجد مجموعات مكتملة مسجلة بأوزان في هذا الأسبوع بعد. سجّل تمارينك لعرض الإحصائيات الفعلية.'}</span>`;
        }
      }
    }

    // Re-render whenever user switches views
    document.querySelectorAll('[data-nav]').forEach(b => {
      b.addEventListener('click', () => {
        setTimeout(() => {
          renderProgramCompare();
          renderWorkoutRoadmap();
          renderWeeklyReport();
        }, 60);
      });
    });
    setTimeout(() => {
      renderProgramCompare();
      renderWorkoutRoadmap();
      renderWeeklyReport();
    }, 150);
  })();
;
  (function() {
    const DISMISS_KEY = 'iron_atlas_pwa_banner_dismissed_v1';
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
    const isIos = /iphone|ipad|ipod/i.test(window.navigator.userAgent);
    const installBtn = document.getElementById('pwaInstallBtn');
    const dashBanner = document.getElementById('pwaDashBanner');
    const bannerInstall = document.getElementById('pwaBannerInstall');
    const bannerDismiss = document.getElementById('pwaBannerDismiss');
    const iosModal = document.getElementById('pwaIosModal');
    const iosClose = document.getElementById('pwaIosClose');
    const manualBox = document.getElementById('pwaManualInstructions');
    const offlineBadge = document.getElementById('pwaOfflineBadge');
    const updateBanner = document.getElementById('pwaUpdateBanner');
    const updateBtn = document.getElementById('pwaUpdateBtn');

    let deferredPrompt = null;
    let waitingWorker = null;

    function isDismissed() {
      try { return localStorage.getItem(DISMISS_KEY) === '1'; } catch (e) { return false; }
    }
    function setDismissed() {
      try { localStorage.setItem(DISMISS_KEY, '1'); } catch (e) {}
    }

    function showManualInstallGuide() {
      if (!manualBox || !iosModal) return;
      if (isIos) {
        manualBox.innerHTML =
          '<p><strong>على iPhone / iPad (Safari):</strong></p>' +
          '<ol class="list-decimal ps-4 space-y-1">' +
          '<li>اضغط على زر المشاركة (<strong>Share</strong>) في أسفل المتصفح.</li>' +
          '<li>اختر <strong>Add to Home Screen</strong> (إضافة إلى الشاشة الرئيسية).</li>' +
          '<li>اضغط <strong>Add</strong> لفتح IRON ATLAS كتطبيق مستقل.</li>' +
          '</ol>';
      } else {
        manualBox.innerHTML =
          '<p><strong>على Android / Desktop (Chrome أو Edge أو Samsung Internet):</strong></p>' +
          '<ol class="list-decimal ps-4 space-y-1">' +
          '<li>افتح قائمة المتصفح (الثلاث نقط <strong>⋮</strong>).</li>' +
          '<li>اختر <strong>Install App</strong> أو <strong>Add to Home Screen</strong>.</li>' +
          '<li>أكد التثبيت وسيظهر IRON ATLAS على شاشتك الرئيسية.</li>' +
          '</ol>';
      }
      iosModal.classList.remove('hidden');
    }

    async function triggerInstall() {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice.catch(() => null);
        deferredPrompt = null;
        if (choice && choice.outcome === 'accepted') {
          installBtn?.classList.add('hidden');
          dashBanner?.classList.add('hidden');
        }
      } else {
        showManualInstallGuide();
      }
    }

    // Show install UI only when NOT already installed
    if (!isStandalone) {
      if (installBtn) {
        installBtn.classList.remove('hidden');
        installBtn.classList.add('inline-flex');
      }
      if (dashBanner && !isDismissed()) {
        dashBanner.classList.remove('hidden');
      }
    }

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      if (!isStandalone) {
        installBtn?.classList.remove('hidden');
        installBtn?.classList.add('inline-flex');
        if (!isDismissed()) dashBanner?.classList.remove('hidden');
      }
    });

    window.addEventListener('appinstalled', () => {
      deferredPrompt = null;
      installBtn?.classList.add('hidden');
      dashBanner?.classList.add('hidden');
    });

    installBtn?.addEventListener('click', triggerInstall);
    bannerInstall?.addEventListener('click', triggerInstall);
    bannerDismiss?.addEventListener('click', () => {
      setDismissed();
      dashBanner?.classList.add('hidden');
    });
    iosClose?.addEventListener('click', () => iosModal?.classList.add('hidden'));
    iosModal?.addEventListener('click', (e) => { if (e.target === iosModal) iosModal.classList.add('hidden'); });

    // Offline / Online live indicator (logs always persist locally in localStorage)
    function syncNetworkBadge() {
      if (!offlineBadge) return;
      offlineBadge.classList.toggle('hidden', navigator.onLine);
    }
    window.addEventListener('online', syncNetworkBadge);
    window.addEventListener('offline', syncNetworkBadge);
    syncNetworkBadge();

    // Service Worker registration & safe update prompt
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js', { scope: './' })
          .then((reg) => {
            if (reg.waiting) {
              waitingWorker = reg.waiting;
              updateBanner?.classList.remove('hidden');
            }
            reg.addEventListener('updatefound', () => {
              const nw = reg.installing;
              if (!nw) return;
              nw.addEventListener('statechange', () => {
                if (nw.state === 'installed' && navigator.serviceWorker.controller) {
                  waitingWorker = nw;
                  updateBanner?.classList.remove('hidden');
                }
              });
            });
          })
          .catch(() => {});

        let refreshing = false;
        const hadController = !!navigator.serviceWorker.controller;
        navigator.serviceWorker.addEventListener('controllerchange', () => {
          if (refreshing || !hadController) return;
          refreshing = true;
          window.location.reload();
        });
      });
    }

    updateBtn?.addEventListener('click', () => {
      if (waitingWorker) {
        waitingWorker.postMessage({ type: 'SKIP_WAITING' });
      }
      updateBanner?.classList.add('hidden');
    });
  })();
;
  (function() {
    if (typeof state === 'undefined') return;
    // Live-sync V3 Day Cards whenever user checks off sets inside #exercisesList
    const exList = document.getElementById('exercisesList');
    if (exList) {
      exList.addEventListener('change', (e) => {
        if (e.target && (e.target.matches('[data-log-done]') || e.target.matches('[data-log-w]') || e.target.matches('[data-log-r]'))) {
          setTimeout(() => {
            if (typeof window.renderWorkoutView === 'function') {
              // Refresh day card percentages only without rebuilding active inputs
              const grid = document.getElementById('dayCardsGrid');
              if (grid && typeof activeWeek === 'function' && typeof getDayStats === 'function') {
                const w = activeWeek();
                let doneDays = 0;
                const isEn = state.lang === 'en';
                grid.querySelectorAll('[data-v3day]').forEach((btn) => {
                  const i = +btn.dataset.v3day;
                  const ds = getDayStats(state.progIdx, state.phaseIdx, state.weekIdx, i);
                  const status = ds.pct === 100 ? 'done' : ds.done > 0 ? 'prog' : 'todo';
                  if (status === 'done') doneDays++;
                  btn.classList.toggle('done', status === 'done');
                  const bar = btn.querySelector('.h-full');
                  if (bar) {
                    bar.style.width = ds.pct + '%';
                    bar.className = 'h-full transition-all ' + (status === 'done' ? 'bg-emerald-500' : 'bg-red-500');
                  }
                  const pctSpan = btn.querySelectorAll('.num');
                  if (pctSpan.length) pctSpan[pctSpan.length - 1].textContent = ds.pct + '%';
                  const badge = btn.querySelector('span.rounded-full');
                  if (badge) {
                    badge.textContent = status === 'done' ? (isEn ? 'Completed' : 'مكتمل') : status === 'prog' ? (isEn ? 'In Progress' : 'قيد التنفيذ') : (isEn ? 'Not Started' : 'لم يبدأ');
                    badge.className = 'shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full ' + (status === 'done' ? 'bg-emerald-500/20 text-emerald-400' : status === 'prog' ? 'bg-amber-500/20 text-amber-400' : 'bg-white/10 muted');
                  }
                });
                const wb = document.getElementById('wkWeekSummaryBadge');
                if (wb) wb.textContent = `${doneDays}/${w.days.length} ${w.days.length === 1 ? 'day' : 'days'} complete`;
              }
            }
          }, 40);
        }
      });
    }

    // Re-sync V3 sections on language toggle
    const langBtn = document.getElementById('langToggle');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        setTimeout(() => {
          const isEn = state.lang === 'en';
          const headRow = document.getElementById('programCompareHeadRow');
          if (headRow) {
            const labels = isEn
              ? ['Program', 'Frequency', 'Phases', 'Weeks', 'Workout Days', 'Entries']
              : ['البرنامج', 'الأيام / الأسبوع', 'المراحل', 'الأسابيع', 'أيام التمرين', 'التمارين'];
            headRow.innerHTML = labels.map((lbl, idx) =>
              `<th class="py-2.5 px-3 ${idx === 0 ? 'text-start' : 'text-center'} font-bold whitespace-nowrap">${lbl}</th>`
            ).join('');
          }
          // Refresh day cards & header language
          if (typeof renderWorkoutView === 'function' && !document.getElementById('view-workout')?.classList.contains('hidden')) {
            renderWorkoutView();
          }
        }, 60);
      });
    }
  })();
;
  (function() {
    if (typeof state === 'undefined') return;
    function syncWeekPillsV3() {
      const ws = document.getElementById('weekSelect');
      if (!ws || typeof activePhase !== 'function') return;
      let wrap = document.getElementById('weekPillsBarV3');
      if (!wrap) {
        wrap = document.createElement('div');
        wrap.id = 'weekPillsBarV3';
        wrap.className = 'w-full space-y-1.5';
        ws.parentNode.insertBefore(wrap, ws);
      }
      ws.classList.add('hidden');
      const ph = activePhase();
      const isEn = state.lang === 'en';
      wrap.innerHTML = `
        <div class="flex items-center justify-between text-[11px]">
          <span class="font-extrabold uppercase tracking-wider muted"><span class="step-badge-v2">2</span>Week</span>
          <span class="muted num">${ph.weeks.length} ${ph.weeks.length === 1 ? 'Week' : 'Weeks'}</span>
        </div>
        <div class="flex flex-wrap gap-1.5">
          ${ph.weeks.map((wk, i) => `
            <button data-wpv3="${i}" class="week-pill-v3 px-3 py-1.5 rounded-lg text-xs font-extrabold num ltr ${i === state.weekIdx ? 'active' : ''}">
              Week ${i + 1}
            </button>
          `).join('')}
        </div>`;
      wrap.querySelectorAll('[data-wpv3]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.weekIdx = +btn.dataset.wpv3;
          state.dayIdx = 0; state.gmIdx = 0;
          saveState();
          renderWorkoutView();
          if (window.lucide) lucide.createIcons();
        });
      });
    }

    if (typeof window.renderWorkoutView === 'function') {
      const _prev = window.renderWorkoutView;
      window.renderWorkoutView = function() {
        _prev();
        syncWeekPillsV3();
      };
      renderWorkoutView = window.renderWorkoutView;
    }
    setTimeout(syncWeekPillsV3, 180);
  })();
;
  (function() {
    // ===== IRON ATLAS — MOTION CONTROLLER (Lightweight, Zero Dependencies) =====
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    // 1. Subtle staggered entrance observer for cards
    const io = ('IntersectionObserver' in window)
      ? new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('ia-in');
            io.unobserve(entry.target);
          });
        }, { threshold: 0.06, rootMargin: '0px 0px -20px 0px' })
      : null;

    function observeCards() {
      const targets = document.querySelectorAll('#programCoverGrid > div, #exercisesList > article, #dayCardsGrid > button, #view-dashboard > .grid > div');
      targets.forEach((el, idx) => {
        if (el.dataset.iaObs) return;
        el.dataset.iaObs = '1';
        el.style.transitionDelay = `${Math.min(idx, 5) * 42}ms`;
        if (io) {
          el.classList.add('ia-reveal');
          io.observe(el);
        }
      });
    }

    // 2. Micro-celebration flash when ticking a workout set done
    document.addEventListener('change', (ev) => {
      const t = ev.target;
      if (t && t.matches && t.matches('[data-log-done]') && t.checked) {
        const row = t.closest('.grid, .flex, div');
        if (row) {
          row.classList.remove('ia-done-flash');
          void row.offsetWidth;
          row.classList.add('ia-done-flash');
        }
      }
    });

    // 3. Re-apply card entrance reveals when switching views or days
    document.querySelectorAll('[data-nav]').forEach((b) => {
      b.addEventListener('click', () => setTimeout(observeCards, 60));
    });
    if (typeof window.renderWorkoutView === 'function') {
      const _prevR = window.renderWorkoutView;
      window.renderWorkoutView = function() {
        _prevR();
        setTimeout(observeCards, 30);
      };
      renderWorkoutView = window.renderWorkoutView;
    }

    // 4. Add subtle ambient motion class to dashboard hero banner (desktop only via CSS)
    const dashHero = document.querySelector('#view-dashboard .relative');
    if (dashHero) dashHero.classList.add('ia-hero-ambient');

    // Initial pass
    setTimeout(observeCards, 120);
  })();
;
  (function() {
    const gmView = document.getElementById('view-gymmode');
    if (!gmView) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    function triggerGmSwap() {
      const card = gmView.querySelector('.surface');
      if (!card) return;
      card.classList.remove('gm-swap-anim');
      void card.offsetWidth;
      card.classList.add('gm-swap-anim');
    }

    // Trigger crisp slide-fade animation whenever switching exercises or opening Gym Mode
    if (typeof window.renderGymMode === 'function') {
      const _origGm = window.renderGymMode;
      window.renderGymMode = function() {
        _origGm();
        triggerGmSwap();
      };
      renderGymMode = window.renderGymMode;
    }

    // Pulse glow on Gym Mode card when completing a set
    gmView.addEventListener('change', (ev) => {
      if (ev.target && ev.target.type === 'checkbox' && ev.target.checked) {
        const card = gmView.querySelector('.surface');
        if (card) {
          card.classList.remove('gm-set-done-pulse');
          void card.offsetWidth;
          card.classList.add('gm-set-done-pulse');
        }
      }
    });
  })();
;
  (function() {
    const card = document.getElementById('iaGymShowcaseCard');
    if (!card || typeof state === 'undefined' || typeof activeProgram !== 'function') return;

    function syncGymShowcase() {
      const p = activeProgram(), ph = activePhase(), w = activeWeek(), d = activeDay();
      const ds = getDayStats(state.progIdx, state.phaseIdx, state.weekIdx, state.dayIdx);
      const isEn = state.lang === 'en';

      const ctx = document.getElementById('gmShowcaseCtxBadge');
      const ttl = document.getElementById('gmShowcaseTitle');
      const sub = document.getElementById('gmShowcaseSub');
      const stats = document.getElementById('gmShowcaseStats');
      const btnText = document.getElementById('gmShowcaseBtnText');

      if (ctx) ctx.textContent = `${p.title} • ${ph.name} • ${w.name} • Day ${state.dayIdx + 1}`;
      if (ttl) ttl.textContent = isEn ? 'Enter Distraction-Free Gym Mode' : 'ابدأ جلستك بتركيز كامل داخل الجيم';
      if (sub) sub.textContent = isEn
        ? 'Large exercise visuals, instant GIF/video switching, set tracking, and an automatic rest timer built for your workout.'
        : 'واجهة سريعة بكارت تمرين كبير، تبديل فوري بين GIF والفيديو، تسجيل الأوزان والتكرارات، ومؤقت راحة ذكي تلقائي.';
      if (btnText) btnText.textContent = isEn
        ? (ds.done > 0 && ds.pct < 100 ? 'Resume Gym Mode' : 'Launch Gym Mode')
        : (ds.done > 0 && ds.pct < 100 ? 'استكمال وضع الجيم' : 'تشغيل وضع الجيم');

      if (stats) {
        stats.innerHTML = `
          <span class="px-2.5 py-1 rounded-lg bg-white/10 border border-white/10 ltr">${d.name}</span>
          <span class="px-2.5 py-1 rounded-lg bg-white/10 border border-white/10 num">${ds.count} ${isEn ? 'Exercises' : 'تمارين'}</span>
          <span class="px-2.5 py-1 rounded-lg ${ds.pct === 100 ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' : 'bg-white/10 border-white/10'} border num">${ds.done}/${ds.total} ${isEn ? 'Sets' : 'مجموعات'} (${ds.pct}%)</span>
        `;
      }
    }

    document.getElementById('gmShowcaseStartBtn')?.addEventListener('click', () => {
      if (typeof switchView === 'function') switchView('gymmode');
      else document.querySelector('[data-nav="gymmode"]')?.click();
    });

    // Subtle desktop-only pointer spotlight + 3D perspective tilt
    const canHover = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (canHover && !reduced) {
      let raf = null;
      card.addEventListener('mousemove', (e) => {
        if (raf) cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          const r = card.getBoundingClientRect();
          const x = e.clientX - r.left;
          const y = e.clientY - r.top;
          const rx = ((y / r.height) - 0.5) * -5.5;
          const ry = ((x / r.width) - 0.5) * 6.5;
          card.style.setProperty('--mx', `${x}px`);
          card.style.setProperty('--my', `${y}px`);
          card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`;
        });
      });
      card.addEventListener('mouseleave', () => {
        if (raf) cancelAnimationFrame(raf);
        card.style.transform = '';
      });
    }

    document.querySelectorAll('[data-nav], #langToggle').forEach(el => {
      el.addEventListener('click', () => setTimeout(syncGymShowcase, 80));
    });
    setTimeout(syncGymShowcase, 160);
  })();
;
  (function() {
    const replayGmCard = () => {
      const card = document.querySelector('#view-gymmode > div > .surface');
      if (!card) return;
      card.style.animation = 'none';
      void card.offsetWidth;
      card.style.animation = 'gmCardEnterV2 280ms var(--ease-athletic) both';
    };
    document.getElementById('gmPrevBtn')?.addEventListener('click', () => setTimeout(replayGmCard, 20));
    document.getElementById('gmNextBtn')?.addEventListener('click', () => setTimeout(replayGmCard, 20));
    document.getElementById('gmCompleteBtn')?.addEventListener('click', () => {
      const card = document.querySelector('#view-gymmode > div > .surface');
      if (!card) return;
      card.classList.remove('gm-set-done-pulse');
      void card.offsetWidth;
      card.classList.add('gm-set-done-pulse');
    });
  })();
