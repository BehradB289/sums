/**
 * ============================================================================
 * پرونده پیکربندی متمرکز نمایشگاه پاییزی علوم پزشکی شیراز
 * Centralized Site Configuration — Edit all copy, images, audio, URLs, quotes,
 * acknowledgements, and university logos right here without touching components.
 * ============================================================================
 */

export interface AckPerson {
  name: string;
  subtitle?: string;
}

export interface AcknowledgementGroup {
  id: string;
  roleTitle: string;
  badgeLabel: string;
  people: AckPerson[];
}

export interface InstitutionalLogo {
  id: string;
  name: string;
  department: string;
  logoPath: string; // مثال: './assets/logos/sums.png'
  websiteUrl?: string;
}

export interface ProjectHighlightPreview {
  id: string;
  title: string;
  category: string;
  studentTeam: string;
  statusLabel: string;
  summary?: string;
}

export interface SiteConfig {
  header: {
    siteTitle: string;
    schoolLogoPath: string;
    navItems: { id: string; label: string }[];
  };
  hero: {
    kickerBadge: string;
    schoolName: string;
    animatedSubtitle: string;
    highlightedPhrases: string[];
    description: string;
    schoolPhotoPath: string;
    schoolPhotoCaption: string;
    primaryCtaText: string;
    secondaryCtaText: string;
  };
  artemisSection: {
    badgeText: string;
    titlePrefix: string;
    modelTag: string;
    modelNamePersian: string;
    modelNameLatin: string;
    description: string;
    environmentImagePath: string;
    voiceAudioPath: string;
    audioPromptHint: string;
    audioPlayingHint: string;
    audioDurationLabel: string;
    ctaButtonText: string;
    artemisAppUrl: string;
    openInNewTab: boolean;
    features: { id: string; label: string; icon: 'cube' | 'audio' | 'compass' }[];
  };
  projectsSection: {
    badgeText: string;
    title: string;
    description: string;
    livePushBadge: string;
    ctaButtonText: string;
    projectsPortalUrl: string;
    openInNewTab: boolean;
    previewCards: ProjectHighlightPreview[];
  };
  closingSection: {
    quoteCard: {
      sectionLabel: string;
      quoteText: string;
      scholarName: string;
      scholarTitle: string;
      eraOrField: string;
    };
    acknowledgements: {
      sectionTitle: string;
      sectionSubtitle: string;
      groups: AcknowledgementGroup[];
    };
    institutionalLogos: {
      sectionTitle: string;
      logos: InstitutionalLogo[];
    };
    footer: {
      copyrightText: string;
      editionTag: string;
    };
  };
}

export const siteConfig: SiteConfig = {
  header: {
    siteTitle: 'نمایشگاه پاییزی علوم پزشکی شیراز',
    // لوگوی نارنجی‌شده مجتمع آموزشی ـ فرهنگی علوم پزشکی شیراز (در پوشه public)
    schoolLogoPath: './complex-logo.png',
    navItems: [
      { id: 'hero', label: 'افتتاحیه' },
      { id: 'artemis-ai', label: 'هوش مصنوعی آرتمیس' },
      { id: 'projects-portal', label: 'پروژه‌های دانش‌آموزان' },
      { id: 'acknowledgements', label: 'قدردانی و حامیان' },
    ],
  },

  hero: {
    kickerBadge: 'هفته پژوهش و فناوری • ناحیه ۲ شیراز',
    schoolName: 'مجتمع آموزشی ـ فرهنگی علوم پزشکی شیراز',
    animatedSubtitle: 'افتتاح نمایشگاه فصلی پژوهشی ناحیه ۲ شیراز به مناسبت هفته پژوهش',
    highlightedPhrases: ['نمایشگاه فصلی پژوهشی', 'هفته پژوهش'],
    description:
      'محفل ارائه دستاوردهای علمی، خلاقیت‌ها و پژوهش‌های اصیل دانش‌آموزان مجتمع از کودکستان تا دبیرستان؛ همراه با تجربه تعاملی راهنمای هوشمند سه‌بعدی و ویترین زنده پروژه‌ها.',
    // تصویر پاییزی مجتمع آموزشی ـ فرهنگی علوم پزشکی شیراز (در پوشه public)
    schoolPhotoPath: './campus-autumn.jpeg',
    schoolPhotoCaption: 'مجتمع آموزشی ـ فرهنگی علوم پزشکی شیراز',
    primaryCtaText: 'ورود به فضای نمایشگاه',
    secondaryCtaText: 'مشاهده پروژه‌های دانش‌آموزان',
  },

  artemisSection: {
    badgeText: 'AI EXHIBITION GUIDE • 3D MODEL',
    titlePrefix: 'نمایشگاه با مدل',
    modelTag: '3D',
    modelNamePersian: 'آرتمیس',
    modelNameLatin: 'Artemis',
    description:
      'آرتمیس دستیار هوشمند و راهنمای سه‌بعدی اختصاصی نمایشگاه پاییزی مجتمع علوم پزشکی شیراز است که با درک طبیعی زبان فارسی، بازدیدکنندگان را در میان غرفه‌های علمی هدایت کرده و به پرسش‌های پژوهشی در لحظه پاسخ می‌دهد.',
    // تصویر کاراکتر سه‌بعدی آرتمیس در پوشه public (با کلیک مستقیم روی کاراکتر، پیام خوش‌آمدگویی صوتی پخش می‌شود)
    environmentImagePath: './artemis-character.png',
    // فایل صوتی خوش‌آمدگویی آرتمیس را در پوشه public با نام artemis-voice.mp3 قرار دهید
    voiceAudioPath: './artemis-voice.mp3',
    audioPromptHint: 'برای شنیدن پیام خوش‌آمدگویی روی کاراکتر آرتمیس کلیک کنید',
    audioPlayingHint: 'در حال پخش پیام خوش‌آمدگویی صوتی آرتمیس',
    audioDurationLabel: '۰۰:۴۵',
    ctaButtonText: 'ورود به فضای AI و تعامل با آرتمیس',
    // لینک مستقیم سامانه آنلاین هوش مصنوعی آرتمیس خود را اینجا جایگذاری کنید:
    artemisAppUrl: 'https://example.com/artemis',
    openInNewTab: true,
    features: [
      { id: 'vrm', label: 'مدل سه‌بعدی تعاملی (3D VRM / WebGL)', icon: 'cube' },
      { id: 'voice', label: 'پاسخگویی هوشمند صوتی و متنی', icon: 'audio' },
      { id: 'guide', label: 'راهنمای اختصاصی غرفه‌های پژوهشی', icon: 'compass' },
    ],
  },

  projectsSection: {
    badgeText: 'SEASONAL RESEARCH EXHIBITION • LIVE REPOSITORY',
    title: 'نمایشگاه فصلی و پروژه‌های دانش‌آموزان',
    description:
      'پژوهش‌های آزمایشگاهی، سامانه‌های مهندسی نرم‌افزار، طرح‌های سلامت دیجیتال و نوآوری‌های بین‌رشته‌ای دانش‌آموزان مجتمع پس از داوری علمی، یکی پس از دیگری روی سکوی تعاملی نمایشگاه منتشر و در دسترس بازدیدکنندگان قرار می‌گیرند.',
    livePushBadge: 'آماده انتشار آثار برگزیده',
    ctaButtonText: 'ورود به محیط تعاملی نمایشگاه و مشاهده پروژه‌ها',
    // لینک ویترین یا مخزن نمایشگاه پروژه‌های دانش‌آموزان را اینجا جایگذاری کنید:
    projectsPortalUrl: './vitrin/index.html',
    openInNewTab: false,
    // لیست پروژه‌ها فعلاً خالی گذاشته شده است؛ هر زمان پروژه‌های واقعی آماده شد به این آرایه اضافه کنید:
    previewCards: [],
  },

  closingSection: {
    quoteCard: {
      sectionLabel: 'کلام ماندگار علم و پژوهش',
      // می‌توانید متن سخن و نام دانشمند ایرانی را هر زمان از این بخش تغییر دهید:
      quoteText:
        'پژوهش و تفکر در نشانه‌های طبیعت، چراغی است که آدمی را از تاریکی تقلید به روشنای یقین و آفرینش علمی رهنمون می‌سازد.',
      scholarName: 'حکیم ابوعلی سینا',
      scholarTitle: 'دانشمند، پزشک و فیلسوف بزرگ ایرانی',
      eraOrField: 'سده چهارم و پنجم هجری • طب، حکمت و علوم طبیعی',
    },

    acknowledgements: {
      sectionTitle: 'سپاس و قدردانی از همراهان نمایشگاه',
      sectionSubtitle:
        'برپایی این رویداد پژوهشی در سطح مجتمع، حاصل همدلی، هدایت علمی و تلاش شبانه‌روزی مدیران، اساتید، داوران و دانش‌آموزان پرتلاش است.',
      // برای افزودن نقش یا فرد جدید، کافی است یک مورد تازه به آرایه زیر اضافه کنید:
      groups: [
        {
          id: 'ack-principal',
          roleTitle: 'مدیریت محترم مجتمع',
          badgeLabel: 'هدایت و حمایت اجرایی',
          people: [
            { name: 'مدیریت مجتمع آموزشی ـ فرهنگی علوم پزشکی شیراز', subtitle: 'حمایت همه‌جانبه از فرهنگ پژوهش در سراسر مجتمع' },
            { name: 'شورای راهبردی و آموزشی مجتمع', subtitle: 'برنامه‌ریزی کلان رویدادهای هفته پژوهش' },
          ],
        },
        {
          id: 'ack-research',
          roleTitle: 'معاونت پژوهشی و فناوری مجتمع',
          badgeLabel: 'دبیرخانه علمی نمایشگاه',
          people: [
            { name: 'واحد پژوهش و آزمایشگاه‌های مجتمع', subtitle: 'ارزیابی، مشاوره و استانداردسازی آثار علمی' },
            { name: 'سرپرستان کارگاه‌های علمی پاییزی', subtitle: 'راهبری تیم‌های پژوهشی دانش‌آموزان' },
          ],
        },
        {
          id: 'ack-district',
          roleTitle: 'کارشناسی پژوهش ناحیه ۲ شیراز',
          badgeLabel: 'نظارت و هماهنگی منطقه‌ای',
          people: [
            { name: 'واحد پژوهش و فناوری آموزش و پرورش ناحیه ۲', subtitle: 'حمایت از برگزاری نمایشگاه فصلی ناحیه' },
            { name: 'کمیته ارزیابی نمایشگاه‌های دانش‌آموزی', subtitle: 'داوری تخصصی و ترویج علم' },
          ],
        },
        {
          id: 'ack-mentors',
          roleTitle: 'معلمان، مربیان و داوران علمی',
          badgeLabel: 'کادر آموزشی تمامی مقاطع',
          people: [
            { name: 'مربیان و آموزگاران کودکستان و دبستان مجتمع', subtitle: 'پرورش کنجکاوی و خلاقیت علمی از کودکی' },
            { name: 'دبیران تخصصی و داوران متوسطه مجتمع', subtitle: 'هدایت علمی، روش‌شناسی و داوری پژوهش‌ها' },
          ],
        },
        {
          id: 'ack-tech',
          roleTitle: 'تیم طراحی، توسعه و زیرساخت فنی',
          badgeLabel: 'مهندسی وب و هوش مصنوعی',
          people: [
            { name: 'تیم توسعه سکوی نمایشگاه و آرتمیس', subtitle: 'طراحی رابط کاربری، مدل سه‌بعدی و استقرار' },
            { name: 'تیم مستندسازی و رسانه مجتمع', subtitle: 'ثبت آثار و تولید محتوای دیجیتال' },
          ],
        },
      ],
    },

    institutionalLogos: {
      sectionTitle: 'با همراهی مقاطع تحصیلی مجتمع و نهادهای آموزشی ناحیه',
      // تصاویر رسمی لوگوها را در پوشه public قرار دهید (لوگوی مجتمع به صورت پیش‌فرض متصل شده است):
      logos: [
        {
          id: 'logo-levels',
          name: 'مقاطع تحصیلی مجتمع (کودکستان تا دبیرستان)',
          department: 'مشارکت تمامی پایه‌های آموزشی',
          logoPath: './logo-levels.png',
        },
        {
          id: 'logo-edu-d2',
          name: 'آموزش و پرورش ناحیه ۲ شیراز',
          department: 'واحد پژوهش و فناوری',
          logoPath: './logo-edu-district2.png',
        },
        {
          id: 'logo-school',
          name: 'مجتمع آموزشی ـ فرهنگی علوم پزشکی شیراز',
          department: 'میزبان نمایشگاه پاییزی',
          logoPath: './complex-logo.png',
        },
        {
          id: 'logo-committee',
          name: 'کمیته پژوهش و فناوری مجتمع',
          department: 'دبیرخانه اجرایی آثار',
          logoPath: './logo-research-committee.png',
        },
      ],
    },

    footer: {
      copyrightText: 'نمایشگاه پاییزی مجتمع علوم پزشکی شیراز • هفته پژوهش',
      editionTag: 'دوره پاییزی • ناحیه ۲ شیراز',
    },
  },
};
