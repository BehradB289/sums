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
  link?: {
    label: string;
    url: string;
    handle: string;
  };
}

export interface InstitutionalLogo {
  id: string;
  name: string;
  department: string;
  logoPath: string;
  logoLitePath?: string;
  fallbackVariant?: number;
  websiteUrl?: string;
}

export interface VitrinHighlight {
  id: string;
  title: string;
  subtitle: string;
}

export interface SiteConfig {
  header: {
    siteTitle: string;
    schoolLogoLitePath: string;
    schoolLogoPath: string;
    navItems: { id: string; label: string }[];
  };
  hero: {
    kickerBadge: string;
    schoolName: string;
    animatedSubtitle: string;
    highlightedPhrases: string[];
    description: string;
    schoolPhotoLitePath: string;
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
    environmentImageLitePath: string;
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
    vitrinCardTitle: string;
    vitrinCardDescription: string;
    vitrinHighlights: VitrinHighlight[];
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
    // نسخه کم‌حجم برای بارگذاری فوری + نسخه اصلی باکیفیت که در پس‌زمینه جایگزین می‌شود (در پوشه public)
    schoolLogoLitePath: './complex-logo-lite.webp',
    schoolLogoPath: './complex-logo.png',
    navItems: [
      { id: 'hero', label: 'افتتاحیه' },
      { id: 'artemis-ai', label: 'هوش مصنوعی اژدر خان' },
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
    // تصویر پاییزی مجتمع (نسخه سبک برای نمایش فوری + نسخه باکیفیت اصلی در پس‌زمینه)
    schoolPhotoLitePath: './campus-autumn-lite.jpg',
    schoolPhotoPath: './campus-autumn.jpeg',
    schoolPhotoCaption: 'مجتمع آموزشی ـ فرهنگی علوم پزشکی شیراز',
    primaryCtaText: 'ورود به فضای نمایشگاه',
    secondaryCtaText: 'مشاهده پروژه‌های دانش‌آموزان',
  },

  artemisSection: {
    badgeText: 'AI EXHIBITION GUIDE • 3D MODEL',
    titlePrefix: 'نمایشگاه با مدل',
    modelTag: '3D',
    modelNamePersian: 'اژدر خان',
    modelNameLatin: 'Azhdar Khan',
    description:
      'اژدر خان دستیار هوشمند و راهنمای سه‌بعدی اختصاصی نمایشگاه پاییزی مجتمع علوم پزشکی شیراز است که با درک طبیعی زبان فارسی، بازدیدکنندگان را در میان غرفه‌های علمی هدایت کرده و به پرسش‌های پژوهشی در لحظه پاسخ می‌دهد.',
    // تصویر کاراکتر سه‌بعدی اژدر خان (نسخه سبک برای نمایش فوری + نسخه باکیفیت اصلی در پس‌زمینه)
    environmentImageLitePath: './azhdar-khan-lite.webp',
    environmentImagePath: './azhdar-khan.png',
    // فایل صوتی خوش‌آمدگویی فشرده‌شده اژدر خان در پوشه public
    voiceAudioPath: './azhdar-khan-voice.mp3',
    audioPromptHint: 'برای شنیدن صدای اژدر خان روی کاراکتر او کلیک کنید',
    audioPlayingHint: 'در حال پخش صدای اژدر خان — برای توقف دوباره کلیک کنید',
    audioDurationLabel: '۰۰:۰۹',
    ctaButtonText: 'ورود به فضای AI و تعامل با اژدر خان',
    // لینک مستقیم سامانه آنلاین هوش مصنوعی اژدر خان:
    artemisAppUrl: 'https://behradb289.github.io/loli/',
    openInNewTab: true,
    features: [
      { id: 'vrm', label: 'مدل سه‌بعدی تعاملی (3D VRM / WebGL)', icon: 'cube' },
      { id: 'voice', label: 'پاسخگویی هوشمند صوتی و متنی', icon: 'audio' },
      { id: 'guide', label: 'راهنمای اختصاصی غرفه‌های پژوهشی', icon: 'compass' },
    ],
  },

  projectsSection: {
    badgeText: 'SEASONAL RESEARCH EXHIBITION • ONLINE VITRIN',
    title: 'نمایشگاه فصلی و ویترین پروژه‌های دانش‌آموزان',
    description:
      'تمامی آثار پژوهشی، دست‌ساخته‌های خلاقانه، پژوهش‌های آزمایشگاهی و طرح‌های نوآورانه دانش‌آموزان مجتمع در تمامی مقاطع از کودکستان تا دبیرستان، به‌صورت متمرکز در سامانه اختصاصی «ویترین نمایشگاه» گردآوری و منتشر می‌شوند تا بازدیدکنندگان، خانواده‌ها و داوران بتوانند هر اثر را با جزئیات کامل مرور کنند.',
    livePushBadge: 'متصل به سامانه زنده ویترین نمایشگاه',
    ctaButtonText: 'ورود به ویترین آنلاین پروژه‌های دانش‌آموزان',
    // لینک مستقیم سامانه ویترین نمایشگاه پروژه‌های دانش‌آموزان:
    projectsPortalUrl: 'https://behradb289.github.io/vetren/',
    openInNewTab: true,
    vitrinCardTitle: 'دروازه اختصاصی مشاهده آثار پژوهشی مجتمع',
    vitrinCardDescription:
      'برای حفظ نظم، سرعت دسترسی و نمایش استاندارد مستندات هر طرح، فهرست کامل آثار دانش‌آموزان مستقیماً در محیط تعاملی ویترین میزبانی می‌شود.',
    vitrinHighlights: [
      {
        id: 'vh-levels',
        title: 'پوشش تمامی مقاطع مجتمع',
        subtitle: 'از ایده‌های خلاقانه کودکستان و دبستان تا پژوهش‌های تخصصی دبیرستان',
      },
      {
        id: 'vh-media',
        title: 'نمایش کامل مستندات هر اثر',
        subtitle: 'مرور تصاویر، توضیحات علمی، اسامی پژوهشگران و نتایج هر پروژه',
      },
      {
        id: 'vh-live',
        title: 'به‌روزرسانی پیوسته در طول هفته پژوهش',
        subtitle: 'افزوده شدن تدریجی طرح‌های برگزیده هم‌زمان با داوری آثار',
      },
    ],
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
        'برپایی این رویداد پژوهشی در سطح مجتمع، حاصل همدلی، هدایت علمی و پشتیبانی نهادهای پژوهشی، آموزشی، دانشگاهی و تلاش ارزشمند همراهان مجتمع است.',
      groups: [
        {
          id: 'ack-razi',
          roleTitle: 'پژوهش‌سرای رازی ناحیه ۲ شیراز',
          badgeLabel: 'همراهی و هدایت پژوهشی',
          people: [
            {
              name: 'مدیریت و کارشناسان پژوهش‌سرای رازی ناحیه ۲',
              subtitle: 'هدایت علمی، برگزاری کارگاه‌ها و پشتیبانی از طرح‌های پژوهشی',
            },
            {
              name: 'مربیان و داوران تخصصی پژوهش‌سرا',
              subtitle: 'مشاوره علمی و داوری آثار پژوهشگران دانش‌آموز',
            },
          ],
        },
        {
          id: 'ack-district',
          roleTitle: 'اداره آموزش و پرورش ناحیه ۲ شیراز',
          badgeLabel: 'پشتیبانی و هماهنگی منطقه‌ای',
          people: [
            {
              name: 'ریاست و معاونت آموزش و پرورش ناحیه ۲ شیراز',
              subtitle: 'حمایت از برگزاری نمایشگاه فصلی هفته پژوهش',
            },
            {
              name: 'واحد پژوهش و فناوری ناحیه ۲',
              subtitle: 'نظارت، برنامه‌ریزی و ترویج فرهنگ پژوهش دانش‌آموزی',
            },
          ],
        },
        {
          id: 'ack-sums',
          roleTitle: 'دانشگاه علوم پزشکی شیراز',
          badgeLabel: 'حمایت علمی و نهادی',
          people: [
            {
              name: 'دانشگاه علوم پزشکی و خدمات بهداشتی درمانی شیراز',
              subtitle: 'پشتیبانی علمی و فرهنگی از رویدادهای پژوهشی مجتمع',
            },
            {
              name: 'همراهان علمی و فرهنگی دانشگاه',
              subtitle: 'تقویت پیوند پژوهش دانش‌آموزی و علوم پزشکی',
            },
          ],
        },
        {
          id: 'ack-complex',
          roleTitle: 'مجتمع آموزشی ـ فرهنگی علوم پزشکی شیراز',
          badgeLabel: 'میزبان و برگزارکننده نمایشگاه',
          people: [
            {
              name: 'مدیریت، معاونت پژوهشی و کادر اجرایی مجتمع',
              subtitle: 'میزبانی و ساماندهی کامل نمایشگاه پاییزی هفته پژوهش',
            },
            {
              name: 'معلمان، مربیان و دانش‌آموزان تمامی مقاطع مجتمع',
              subtitle: 'از کودکستان تا دبیرستان؛ خلق آثار علمی و همراهی صمیمانه',
            },
          ],
        },
        {
          id: 'ack-dev',
          roleTitle: 'طراحی و توسعه سامانه نمایشگاه',
          badgeLabel: 'مهندسی وب و هوش مصنوعی',
          people: [
            {
              name: 'طراح و توسعه‌دهنده وب‌سایت، ویترین و راهنمای هوشمند اژدر خان',
              subtitle: 'طراحی رابط کاربری، پیاده‌سازی فنی، بهینه‌سازی و استقرار سامانه نمایشگاه',
            },
          ],
          link: {
            label: 'مشاهده صفحه گیت‌هاب توسعه‌دهنده',
            url: 'https://github.com/BehradB289',
            handle: 'github.com/BehradB289',
          },
        },
      ],
    },

    institutionalLogos: {
      sectionTitle: 'با همراهی نهادهای علمی، آموزشی و مجتمع میزبان',
      // تصاویر رسمی لوگوها را با همین نام‌ها در پوشه public قرار دهید:
      // 1) public/logo-razi.png    -> پژوهش‌سرای رازی ناحیه ۲ شیراز
      // 2) public/logo-nahieh2.png -> اداره آموزش و پرورش ناحیه ۲ شیراز
      // 3) public/logo-sums.png    -> دانشگاه علوم پزشکی شیراز
      // 4) public/complex-logo.png -> مجتمع آموزشی ـ فرهنگی علوم پزشکی شیراز (از قبل قرار داده شده)
      logos: [
        {
          id: 'logo-razi',
          name: 'پژوهش‌سرای رازی ناحیه ۲ شیراز',
          department: 'همراه و پشتیبان پژوهشی',
          logoPath: './logo-razi.png',
          fallbackVariant: 3,
        },
        {
          id: 'logo-nahieh2',
          name: 'اداره آموزش و پرورش ناحیه ۲ شیراز',
          department: 'واحد پژوهش و فناوری',
          logoPath: './logo-nahieh2.png',
          fallbackVariant: 1,
        },
        {
          id: 'logo-sums',
          name: 'دانشگاه علوم پزشکی شیراز',
          department: 'حامی علمی و نهادی',
          logoPath: './logo-sums.png',
          fallbackVariant: 0,
        },
        {
          id: 'logo-school',
          name: 'مجتمع آموزشی ـ فرهنگی علوم پزشکی شیراز',
          department: 'میزبان نمایشگاه پاییزی',
          logoLitePath: './complex-logo-lite.webp',
          logoPath: './complex-logo.png',
          fallbackVariant: 2,
        },
      ],
    },

    footer: {
      copyrightText: 'نمایشگاه پاییزی مجتمع علوم پزشکی شیراز • هفته پژوهش',
      editionTag: 'دوره پاییزی • ناحیه ۲ شیراز',
    },
  },
};
