export const SWATCH_KEYS = ['obsidian', 'gold', 'silver', 'emerald', 'burgundy', 'sand'];

export const PRODUCTS = [
  {
    id: 'vr-perfume-01',
    category: 'perfumes',
    brand: 'VERA Atelier',
    price: 185000,
    originalPrice: 245000,
    discountPercent: 25,
    createdAt: 20261212,
    image: '/images/cutouts/perfume-oud.png',
    isCutout: true,
    colors: ['gold', 'obsidian', 'burgundy', 'sand'],
    sizes: ['50ml', '100ml'],
    attributes: {
      audience: 'men',
      scentFamily: 'oud-oriental',
      bottleSizes: ['50ml', '100ml'],
    },
    name: {
      'ku-sorani': 'عەتری ڤێرا ڕۆیاڵ عود',
      'ku-badini': 'عەترێ ڤێرا ڕۆیاڵ عود',
      ar: 'عطر فيرا رويال عود',
      en: 'VERA Royal Oud Extrait',
    },
    subtitle: {
      'ku-sorani': 'عودی کامبۆدی • زەعفەران • ئەنبەری گەرم',
      'ku-badini': 'عودێ کامبۆدی • زەعفەران • ئەنبەرا گەرم',
      ar: 'عود كمبودي • زعفران • عنبر دافئ',
      en: 'Cambodian Oud • Saffron • Warm Amber',
    },
    description: {
      'ku-sorani':
        'عەترێکی شاهانەی بێهاوتا بە چڕی ٣٠٪ ئێکسترەیت، تێکەڵەیەک لە دارعودی دێرین و زەعفەرانی ئاڵتوونی لەگەڵ ئەنبەر و مسکی سپی.',
      'ku-badini':
        'عەترەکێ شاهانە یێ بێهەڤتا ب چڕیا ٣٠٪ ئێکسترەیت، تێکەلەک ژ دارێ عودێ کەڤن و زەعفەرانێ دگەل ئەنبەر و مسکا سپی.',
      ar: 'عطر ملكي فاخر بتركيز ٣٠٪ إكستريت، يمزج خشب العود المعتق والزعفران الذهبي مع العنبر الدافئ والمسك الأبيض.',
      en: 'An opulent 30% extrait harmonizing aged Cambodian agarwood, golden saffron, and luminous white ambergris.',
    },
    specs: {
      material: {
        'ku-sorani': '٣٠٪ ڕۆنی عەتری سروشتی',
        'ku-badini': '٣٠٪ ڕۆنێ عەترێ سروشتی',
        ar: '٣٠٪ زيوت عطرية طبيعية',
        en: '30% Pure Extrait Oil',
      },
      origin: {
        'ku-sorani': 'گراس، فەڕەنسا',
        'ku-badini': 'گراس، فەڕەنسا',
        ar: 'غراس، فرنسا',
        en: 'Grasse, France',
      },
      warranty: {
        'ku-sorani': 'گەرەنتی ئەسڵیبوون و مانەوەی ٢٤ کاتژمێر',
        'ku-badini': 'گەرەنتیا ئەسڵیبوون و مانا ٢٤ دەمژمێران',
        ar: 'ضمان الأصالة وثبات ٢٤ ساعة',
        en: 'Certified Authenticity & 24h Sillage',
      },
      delivery: {
        'ku-sorani': '٢٤ کاتژمێر لە هەولێر، سلێمانی، دهۆک',
        'ku-badini': '٢٤ دەمژمێر ل هەولێر، سلێمانی، دهۆک',
        ar: 'توصيل خلال ٢٤ ساعة',
        en: '24h Courier Dispatch',
      },
    },
  },
  {
    id: 'vr-watch-01',
    category: 'watches',
    brand: 'Orion Swiss',
    price: 680000,
    originalPrice: 850000,
    discountPercent: 20,
    createdAt: 20261211,
    image: '/images/cutouts/watch-chrono.png',
    isCutout: true,
    colors: ['silver', 'obsidian', 'gold', 'emerald'],
    sizes: ['38mm', '42mm', '44mm'],
    attributes: {
      styleType: ['men', 'chronograph'],
      strap: 'steel',
    },
    name: {
      'ku-sorani': 'کاتژمێری ئۆریۆن کرۆنۆگراف',
      'ku-badini': 'دەمژمێرا ئۆریۆن کرۆنۆگراف',
      ar: 'ساعة أوريون كرونوغراف',
      en: 'Orion Swiss Chronograph',
    },
    subtitle: {
      'ku-sorani': 'ستیلێ ٣١٦L • شووشەی یاقووت • ماکینەی سویسری',
      'ku-badini': 'ستیلێ ٣١٦L • شیشا یاقووت • ماکینەیا سویسری',
      ar: 'فولاذ ٣١٦L • زجاج ياقوتي • حركة سويسرية',
      en: '316L Brushed Steel • Sapphire • Swiss Calibre',
    },
    description: {
      'ku-sorani':
        'کاتژمێرێکی کرۆنۆگرافی پیاوانە بە دیزاینی مۆدێرن و شووشەی یاقووتی دژە-ڕووشان، بەرگەگرتنی ئاو تا ٥٠ مەتر.',
      'ku-badini':
        'دەمژمێرەکا کرۆنۆگراف یا زەلامان ب دیزاینێ نووژەن و شیشا یاقووت یا دژە-خەدشان، بەرگەگرتنا ئاڤێ تا ٥٠ مەتر.',
      ar: 'ساعة كرونوغراف رجالية بتصميم عصري وزجاج ياقوتي مقاوم للخدوش ومقاومة للماء حتى ٥٠ متراً.',
      en: 'Precision Swiss chronograph featuring sunburst subdials, solid 316L steel bracelet, and 5 ATM water resistance.',
    },
    specs: {
      material: {
        'ku-sorani': 'پۆڵای ٣١٦L + شووشەی یاقووت',
        'ku-badini': 'ستیلێ ٣١٦L + شیشا یاقووت',
        ar: 'فولاذ ٣١٦L + زجاج ياقوتي',
        en: '316L Steel + Sapphire Crystal',
      },
      origin: {
        'ku-sorani': 'جنێڤ، سویسرا',
        'ku-badini': 'جنێڤ، سویسرا',
        ar: 'جنيف، سويسرا',
        en: 'Geneva, Switzerland',
      },
      warranty: {
        'ku-sorani': '٢ ساڵ گەرەنتی نێودەوڵەتی',
        'ku-badini': '٢ سال گەرەنتیا نیڤدەولەتی',
        ar: 'ضمان دولي لمدة سنتين',
        en: '2-Year International Warranty',
      },
      delivery: {
        'ku-sorani': 'بۆکسی دیاری تایبەت + گەیاندنی خێرا',
        'ku-badini': 'بۆکسێ دیاریێ تایبەت + گەهاندنا بلەز',
        ar: 'صندوق هدايا فاخر + توصيل سريع',
        en: 'Presentation Case + Express Delivery',
      },
    },
  },
  {
    id: 'vr-bag-01',
    category: 'bags',
    brand: 'VERA Atelier',
    price: 490000,
    originalPrice: 700000,
    discountPercent: 30,
    createdAt: 20261210,
    image: '/images/cutouts/bag-tote.webp',
    isCutout: true,
    colors: ['burgundy', 'obsidian', 'sand', 'emerald'],
    sizes: ['S', 'M', 'L'],
    attributes: {
      genderType: 'women',
      material: 'genuine-leather',
    },
    name: {
      'ku-sorani': 'جانتای دەستی ڤێرا لۆتۆس',
      'ku-badini': 'جانتایا دەستی یا ڤێرا لۆتۆس',
      ar: 'حقيبة يد فيرا لوتس الجلدية',
      en: 'VERA Lotus Atelier Tote',
    },
    subtitle: {
      'ku-sorani': 'چەرمی ئەسڵی ئیتاڵی • قفڵی زێڕینی ١٨ عەیار',
      'ku-badini': 'چەرمێ ئەسڵی یێ ئیتاڵی • قفلێ زێڕینێ ١٨ عەیار',
      ar: 'جلد إيطالي طبيعي • قفل مطلي بالذهب ١٨ قيراط',
      en: 'Italian Calfskin • 18k Plated Clasp • Hand-Stitched',
    },
    description: {
      'ku-sorani':
        'جانتای ئافرەتانی ئەتێلیێ لە چەرمی ئەسڵی نەرم، بە دوو دەستە و قایشی شان و ناوپۆشی سووێد بۆ ڕێکخستنی ورد.',
      'ku-badini':
        'جانتایا ئافرەتان ژ چەرمێ ئەسڵی یێ نەرم، ب دوو دەستکان و قایشێ ملان دگەل ناڤپۆشا سووێد.',
      ar: 'حقيبة يد نسائية فاخرة من الجلد الإيطالي الطبيعي ببطانة شمواه ناعمة وحزام كتف قابل للإزالة.',
      en: 'Architectural women’s carryall sculpted in supple Italian calfskin with suede-lined compartments and brass feet.',
    },
    specs: {
      material: {
        'ku-sorani': '١٠٠٪ چەرمی ئەسڵی ئیتاڵی',
        'ku-badini': '١٠٠٪ چەرمێ ئەسڵی یێ ئیتاڵی',
        ar: '١٠٠٪ جلد إيطالي طبيعي',
        en: '100% Full-Grain Italian Leather',
      },
      origin: {
        'ku-sorani': 'میلانۆ، ئیتاڵیا',
        'ku-badini': 'میلانۆ، ئیتاڵیا',
        ar: 'ميلانو، إيطاليا',
        en: 'Milan, Italy',
      },
      warranty: {
        'ku-sorani': '١ ساڵ گەرەنتی دوورین و چەرم',
        'ku-badini': '١ سال گەرەنتیا دروون و چەرمی',
        ar: 'ضمان سنة على الجلد والخياطة',
        en: '1-Year Artisan Care Warranty',
      },
      delivery: {
        'ku-sorani': 'لەگەڵ کیسی پاراستنی تۆز و بۆکس',
        'ku-badini': 'دگەل کیسێ پاراستنا تۆزێ و بۆکس',
        ar: 'مع كيس حفظ قماشي وصندوق فاخر',
        en: 'Includes Dust Bag & Gift Box',
      },
    },
  },
  {
    id: 'vr-acc-01',
    category: 'accessories',
    brand: 'Milano',
    price: 145000,
    originalPrice: null,
    discountPercent: 0,
    createdAt: 20261209,
    image: '/images/cutouts/acc-sunglasses-black.webp',
    isCutout: true,
    colors: ['obsidian', 'gold', 'sand', 'silver'],
    sizes: ['M', 'L'],
    attributes: {
      accessoryType: 'sunglasses',
      gender: 'men',
    },
    name: {
      'ku-sorani': 'چاویلکەی خۆری سۆلاريس پۆلارایزد',
      'ku-badini': 'بەرچاڤکێن ڕۆژێ یێن سۆلاريس پۆلارایزد',
      ar: 'نظارة شمسية سولاريس مستقطبة',
      en: 'Solaris Polarized Aviator',
    },
    subtitle: {
      'ku-sorani': 'ئەسیتەیتی ئیتاڵی • شوشەی UV400 پۆلارایزد',
      'ku-badini': 'ئەسیتەیتێ ئیتاڵی • شیشا UV400 پۆلارایزد',
      ar: 'أسيتات إيطالي • عدسات مستقطبة UV400',
      en: 'Mazzucchelli Acetate • UV400 Polarized Lenses',
    },
    description: {
      'ku-sorani':
        'چاویلکەی خۆری پیاوان بە فرەیمی سووک و قورسایی هاوسەنگ و عەدەسەی دژە-تیشک و درەوشانەوە.',
      'ku-badini':
        'بەرچاڤکێن ڕۆژێ یێن زەلامان ب فرەیمەکێ سڤک و عەدەسەیێن دژە-تیشک و بریقەدانێ.',
      ar: 'نظارة شمسية رجالية بإطار خفيف من الأسيتات الإيطالي وعدسات مستقطبة تمنع التوهج بالكامل.',
      en: "Sculpted men's sunglasses hand-carved from Italian acetate with anti-glare Carl Zeiss polarized lenses.",
    },
    specs: {
      material: {
        'ku-sorani': 'ئەسیتەیتی ئیتاڵی + تیتانیۆم',
        'ku-badini': 'ئەسیتەیتێ ئیتاڵی + تیتانیۆم',
        ar: 'أسيتات إيطالي + تيتانيوم',
        en: 'Italian Acetate & Titanium Core',
      },
      origin: {
        'ku-sorani': 'میلانی، ئیتاڵیا',
        'ku-badini': 'میلانۆ، ئیتاڵیا',
        ar: 'ميلانو، إيطاليا',
        en: 'Milan, Italy',
      },
      warranty: {
        'ku-sorani': '١ ساڵ گەرەنتی عەدەسە و فرەیم',
        'ku-badini': '١ سال گەرەنتیا عەدەسە و فرەیمی',
        ar: 'ضمان سنة على الإطار والعدسات',
        en: '1-Year Optical Warranty',
      },
      delivery: {
        'ku-sorani': 'جانتای چەرمی چاویلکە + قوماشی پاککەرەوە',
        'ku-badini': 'جانتایا چەرمی یا بەرچاڤکان + قوماشێ پاقژکرنێ',
        ar: 'حافظة جلدية + قطعة تنظيف ناعمة',
        en: 'Leather Case & Microfiber Cloth',
      },
    },
  },
  {
    id: 'vr-perfume-02',
    category: 'perfumes',
    brand: 'Paris Line',
    price: 160000,
    originalPrice: 200000,
    discountPercent: 20,
    createdAt: 20261208,
    image: '/images/cutouts/perfume-rose.webp',
    isCutout: true,
    colors: ['burgundy', 'gold', 'sand'],
    sizes: ['50ml', '100ml'],
    attributes: {
      audience: 'women',
      scentFamily: 'floral-french',
      bottleSizes: ['50ml', '100ml'],
    },
    name: {
      'ku-sorani': 'عەتری پاریس ڕۆز دێ نۆیت',
      'ku-badini': 'عەترێ پاریس ڕۆز دێ نۆیت',
      ar: 'عطر باريس روز دو نوي',
      en: 'Paris Rose de Nuit',
    },
    subtitle: {
      'ku-sorani': 'گوڵی دیمەشقی • یەسمین • ڤانێلای مەدەغەشقەر',
      'ku-badini': 'گولا دیمەشقی • یەسمین • ڤانێلایا مەدەغەشقەر',
      ar: 'ورد دمشقي • ياسمين • فانيليا مدغشقر',
      en: 'Damask Rose • Jasmine Sambac • Madagascar Vanilla',
    },
    description: {
      'ku-sorani':
        'بۆنێکی ئافرەتانەی نەرم و قووڵ لە گوڵی فەڕەنسی و پێچی ڤانێلا و چۆب سەندەل، نموونەیی بۆ ئێواران.',
      'ku-badini':
        'بێهنەکا ئافرەتان یا نەرم و کوور ژ گولێن فەڕەنسی و ڤانێلا و دارێ سەندەل، نموونەیی بۆ ئێڤاریان.',
      ar: 'عطر نسائي آسر يجمع بين بتلات الورد الفرنسي والياسمين مع لمسة دافئة من الفانيليا وخشب الصندل.',
      en: 'Velvety French floral composition weaving midnight Damask rose, orange blossom, and creamy sandalwood.',
    },
    specs: {
      material: {
        'ku-sorani': 'ئۆ دی پێرفیوم ئینسێنس',
        'ku-badini': 'ئۆ دی پێرفیوم ئینسێنس',
        ar: 'أو دي بارفان مركز',
        en: 'Eau de Parfum Intense',
      },
      origin: {
        'ku-sorani': 'پاریس، فەڕەنسا',
        'ku-badini': 'پاریس، فەڕەنسا',
        ar: 'باريس، فرنسا',
        en: 'Paris, France',
      },
      warranty: {
        'ku-sorani': 'بۆنی ئەسڵی ١٠٠٪ مۆرکراو',
        'ku-badini': 'بێهنا ئەسڵی ١٠٠٪ مۆرکری',
        ar: 'أصلي ١٠٠٪ ومغلف حرارياً',
        en: '100% Factory-Sealed Authentic',
      },
      delivery: {
        'ku-sorani': '٢٤ کاتژمێر لە هەولێر، سلێمانی، دهۆک',
        'ku-badini': '٢٤ دەمژمێر ل هەولێر، سلێمانی، دهۆک',
        ar: 'توصيل خلال ٢٤ ساعة',
        en: '24h Courier Dispatch',
      },
    },
  },
  {
    id: 'vr-watch-02',
    category: 'watches',
    brand: 'Aurelia',
    price: 540000,
    originalPrice: null,
    discountPercent: 0,
    createdAt: 20261207,
    image: '/images/cutouts/watch-classic.png',
    isCutout: true,
    colors: ['gold', 'sand', 'silver', 'obsidian'],
    sizes: ['38mm', '42mm'],
    attributes: {
      styleType: ['women', 'classic'],
      strap: 'leather',
    },
    name: {
      'ku-sorani': 'کاتژمێری ئاورێلیا کلاسیک گۆڵد',
      'ku-badini': 'دەمژمێرا ئاورێلیا کلاسیک گۆڵد',
      ar: 'ساعة أوريليا كلاسيك ذهبية',
      en: 'Aurelia Classic Heritage',
    },
    subtitle: {
      'ku-sorani': 'قایشی چەرمی ئیتاڵی • کیسەی زێڕین • کلاسیک',
      'ku-badini': 'قایشێ چەرمێ ئیتاڵی • کیسێ زێڕین • کلاسیک',
      ar: 'سوار جلد إيطالي • هيكل ذهبي • تصميم كلاسيكي',
      en: 'Italian Calfskin Strap • Champagne Dial • Ultra-Slim',
    },
    description: {
      'ku-sorani':
        'کاتژمێرێکی کلاسیکی ناسک بۆ ئافرەتان بە قایشی چەرمی نەرم و دیزاینی مینیمالیستیی سویسری.',
      'ku-badini':
        'دەمژمێرەکا کلاسیک یا نازک بۆ ئافرەتان ب قایشێ چەرمێ نەرم و دیزاینێ مینیمالیستێ سویسری.',
      ar: 'ساعة نسائية كلاسيكية رفيعة بسوار جلد طبيعي ناعم وميناء بلون الشمبانيا بتصميم سويسري أنيق.',
      en: 'Ultra-thin dress timepiece crafted for understated elegance with mother-of-pearl indices and stitched leather strap.',
    },
    specs: {
      material: {
        'ku-sorani': 'زێڕی ڕووپۆش ١٨ عەیار + چەرمی ناپا',
        'ku-badini': 'زێڕێ ڕووپۆش ١٨ عەیار + چەرمێ ناپا',
        ar: 'طلاء ذهب ١٨ قيراط + جلد نابا',
        en: '18k Gold PVD + Nappa Leather',
      },
      origin: {
        'ku-sorani': 'زوریخ، سویسرا',
        'ku-badini': 'زوریخ، سویسرا',
        ar: 'زيورخ، سويسرا',
        en: 'Zurich, Switzerland',
      },
      warranty: {
        'ku-sorani': '٢ ساڵ گەرەنتی فەرمی',
        'ku-badini': '٢ سال گەرەنتیا فەرمی',
        ar: 'ضمان رسمي لمدة سنتين',
        en: '2-Year Official Warranty',
      },
      delivery: {
        'ku-sorani': 'گەیاندنی بیمەکراو بۆ هەموو شارەکان',
        'ku-badini': 'گەهاندنا بیمەکری بۆ هەمی باژێڕان',
        ar: 'توصيل مؤمن لكافة المدن',
        en: 'Insured Express Delivery',
      },
    },
  },
  {
    id: 'vr-bag-02',
    category: 'bags',
    brand: 'Milano',
    price: 575000,
    originalPrice: null,
    discountPercent: 0,
    createdAt: 20261206,
    image: '/images/cutouts/bag-black.webp',
    isCutout: true,
    colors: ['obsidian', 'sand', 'burgundy'],
    sizes: ['M', 'L'],
    attributes: {
      genderType: 'men',
      material: 'genuine-leather',
    },
    name: {
      'ku-sorani': 'جانتای پیاوانی میلانۆ ئێگزێکوتیڤ',
      'ku-badini': 'جانتایا زەلامان یا میلانۆ ئێگزێکوتیڤ',
      ar: 'حقيبة رجالية ميلانو التنفيذية',
      en: 'Milano Executive Briefcase',
    },
    subtitle: {
      'ku-sorani': 'جانتای پیاوان • شوێنی لاپتۆپ ١٦ ئینچ • چەرمی ئەسڵی',
      'ku-badini': 'جانتایا زەلامان • جهێ لاپتۆپێ ١٦ ئینچ • چەرمێ ئەسڵی',
      ar: 'حقيبة رجالية • جيب لابتوب ١٦ بوصة • جلد طبيعي',
      en: "Men's Briefcase • 16\" Laptop Sleeve • Full-Grain",
    },
    description: {
      'ku-sorani':
        'جانتایەکی پیاوانەی فەرمی بۆ کار و کۆبوونەوە، دروستکراو لە چەرمی ئەسڵی ئەستوور بە بەشی پاراستنی لاپتۆپ و دۆکیومێنت.',
      'ku-badini':
        'جانتایەکا زەلامان یا فەرمی بۆ کار و کۆمبوونان، چێکری ژ چەرمێ ئەسڵی ب پشکا پاراستنا لاپتۆپ و دۆکیومێنتان.',
      ar: 'حقيبة عمل رجالية فاخرة من الجلد الطبيعي المتين مزودة بحجرة مبطنة للابتوب وجيوب منظمة للوثائق.',
      en: 'Structured men’s leather briefcase built with padded tech protection, brass YKK Excella zippers, and detachable strap.',
    },
    specs: {
      material: {
        'ku-sorani': 'چەرمی مانگای ئەسڵی ئیتاڵی',
        'ku-badini': 'چەرمێ ئەسڵی یێ ئیتاڵی',
        ar: 'جلد بقري إيطالي كامل الحبيبات',
        en: 'Full-Grain Vegetable Tanned Leather',
      },
      origin: {
        'ku-sorani': 'میلانۆ، ئیتاڵیا',
        'ku-badini': 'میلانۆ، ئیتاڵیا',
        ar: 'ميلانو، إيطاليا',
        en: 'Milan, Italy',
      },
      warranty: {
        'ku-sorani': '٢ ساڵ گەرەنتی زنجیر و چەرم',
        'ku-badini': '٢ سال گەرەنتیا زنجیر و چەرمی',
        ar: 'ضمان سنتين على السحاب والجلد',
        en: '2-Year Hardware & Leather Warranty',
      },
      delivery: {
        'ku-sorani': '٢٤ تا ٤٨ کاتژمێر',
        'ku-badini': '٢٤ تا ٤٨ دەمژمێر',
        ar: '٢٤ إلى ٤٨ ساعة',
        en: '24–48h Express Courier',
      },
    },
  },
  {
    id: 'vr-acc-02',
    category: 'accessories',
    brand: 'VERA Atelier',
    price: 95000,
    originalPrice: 140000,
    discountPercent: 32,
    createdAt: 20261205,
    image:
      'https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=640&q=75',
    colors: ['obsidian', 'sand', 'burgundy'],
    sizes: ['S', 'M', 'L'],
    attributes: {
      accessoryType: 'leather-belt',
      gender: 'men',
    },
    name: {
      'ku-sorani': 'پشتێنی چەرمی دووڕووی ڤێرا',
      'ku-badini': 'پشتێنێ چەرمی یێ دووڕوویێ ڤێرا',
      ar: 'حزام فيرا الجلدي بوجهين',
      en: 'VERA Reversible Calfskin Belt',
    },
    subtitle: {
      'ku-sorani': 'ڕەش و قاوەیی • تۆقەی ستیل و زێڕین • دووڕوو',
      'ku-badini': 'ڕەش و قەهوایی • تۆقەیا ستیل و زێڕین • دووڕوو',
      ar: 'أسود وبني • إبزيم معدني دوار • بوجهين',
      en: 'Reversible Black/Tan • Rotatable Buckle',
    },
    description: {
      'ku-sorani':
        'پشتێنی چەرمی پیاوانە بە دیزاینی دووڕوو کە دەتوانیت بە ئاسانی تۆقەکەی بسووڕێنیت بۆ گونجاندن لەگەڵ جلوبەرگی فەرمی یان کازواڵ.',
      'ku-badini':
        'پشتێنێ چەرمێ زەلامان ب دیزاینێ دووڕوو کو دشێی ب سەناهی تۆقەیا وێ بزڤڕینی بۆ گونجاندنێ دگەل جلوبەرگێن فەرمی.',
      ar: 'حزام جلد طبيعي رجالي قابل للعكس بإبزيم دوار فاخر يمنحك إطلالتين في قطعة واحدة.',
      en: 'Hand-edged reversible men’s leather belt with quick-twist solid brass buckle transitioning from formal black to warm tan.',
    },
    specs: {
      material: {
        'ku-sorani': 'چەرمی ئەسڵی + تۆقەی براس',
        'ku-badini': 'چەرمێ ئەسڵی + تۆقەیا براس',
        ar: 'جلد طبيعي + إبزيم نحاسي',
        en: 'Full-Grain Calfskin + Brass Buckle',
      },
      origin: {
        'ku-sorani': 'فلۆرێنس، ئیتاڵیا',
        'ku-badini': 'فلۆرێنس، ئیتاڵیا',
        ar: 'فلورنسا، إيطاليا',
        en: 'Florence, Italy',
      },
      warranty: {
        'ku-sorani': '١ ساڵ گەرەنتی',
        'ku-badini': '١ سال گەرەنتی',
        ar: 'ضمان سنة واحدة',
        en: '1-Year Craft Warranty',
      },
      delivery: {
        'ku-sorani': 'بۆکسی دیاری تایبەت',
        'ku-badini': 'بۆکسێ دیاریێ تایبەت',
        ar: 'صندوق هدايا خاص',
        en: 'Signature Gift Box Included',
      },
    },
  },
  {
    id: 'vr-perfume-03',
    category: 'perfumes',
    brand: 'VERA Atelier',
    price: 155000,
    originalPrice: null,
    discountPercent: 0,
    createdAt: 20261204,
    image:
      'https://images.unsplash.com/photo-1587017539504-67cfbddac569?auto=format&fit=crop&w=640&q=75',
    colors: ['emerald', 'silver', 'obsidian'],
    sizes: ['50ml', '100ml'],
    attributes: {
      audience: 'men',
      scentFamily: 'fresh',
      bottleSizes: ['50ml', '100ml'],
    },
    name: {
      'ku-sorani': 'عەتری ڤێرا بێرگامۆت بلۆ',
      'ku-badini': 'عەترێ ڤێرا بێرگامۆت بلۆ',
      ar: 'عطر فيرا برغموت بلو المنعش',
      en: 'VERA Bergamot Bleu',
    },
    subtitle: {
      'ku-sorani': 'بێرگامۆتی ئیتاڵی • ئاوی دەریا • داری سیدەر',
      'ku-badini': 'بێرگامۆتێ ئیتاڵی • ئاڤا دەریای • دارێ سیدەر',
      ar: 'برغموت إيطالي • نسيم بحري • خشب الأرز',
      en: 'Calabrian Bergamot • Marine Accord • Cedarwood',
    },
    description: {
      'ku-sorani':
        'بۆنێکی فرێش و پیاوانە کە هەستی پاکژی و وزەی سروشتی پێدەبەخشێت بە گونجاوی بۆ هەموو وەرزەکان.',
      'ku-badini':
        'بێهنەکا فرێش و زەلامان کو هەستێ پاقژی و وزەیێ ددەتە مرۆڤی و بۆ هەمی وەرزان گونجای یە.',
      ar: 'عطر رجالي منعش يفتتح بنفحات البرغموت الإيطالي والنسيم البحري ويستقر على قاعدة خشبية راقية.',
      en: 'Crisp Mediterranean bergamot layered over mineral sea spray, vetiver root, and dry Atlas cedarwood.',
    },
    specs: {
      material: {
        'ku-sorani': 'ئۆ دی پێرفیوم ٢٢٪',
        'ku-badini': 'ئۆ دی پێرفیوم ٢٢٪',
        ar: 'أو دي بارفان ٢٢٪',
        en: 'Eau de Parfum 22%',
      },
      origin: {
        'ku-sorani': 'گراس، فەڕەنسا',
        'ku-badini': 'گراس، فەڕەنسا',
        ar: 'غراس، فرنسا',
        en: 'Grasse, France',
      },
      warranty: {
        'ku-sorani': '١٠٠٪ ئەسڵی',
        'ku-badini': '١٠٠٪ ئەسڵی',
        ar: '١٠٠٪ أصلي',
        en: '100% Certified Authentic',
      },
      delivery: {
        'ku-sorani': '٢٤ کاتژمێر',
        'ku-badini': '٢٤ دەمژمێر',
        ar: '٢٤ ساعة',
        en: '24h Dispatch',
      },
    },
  },
  {
    id: 'vr-watch-03',
    category: 'watches',
    brand: 'VERA Chrono',
    price: 890000,
    originalPrice: 1270000,
    discountPercent: 30,
    createdAt: 20261203,
    image:
      'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=640&q=75',
    colors: ['obsidian', 'gold', 'emerald'],
    sizes: ['42mm', '44mm'],
    attributes: {
      styleType: ['men', 'chronograph'],
      strap: 'leather',
    },
    name: {
      'ku-sorani': 'کاتژمێری ڤێرا کرۆنۆ تیتانیۆم',
      'ku-badini': 'دەمژمێرا ڤێرا کرۆنۆ تیتانیۆم',
      ar: 'ساعة فيرا كرونو تيتانيوم',
      en: 'VERA Chrono Titanium',
    },
    subtitle: {
      'ku-sorani': 'تیتانیۆمی سووک • قایشی چەرمی کرۆکۆ • ئۆتۆماتیک',
      'ku-badini': 'تیتانیۆمێ سڤک • قایشێ چەرمێ کرۆکۆ • ئۆتۆماتیک',
      ar: 'تيتانيوم خفيف • سوار جلد تمساح • أوتوماتيك',
      en: 'Grade-5 Titanium • Alligator-Grain Leather • Automatic',
    },
    description: {
      'ku-sorani':
        'کاتژمێرێکی شاهانەی سنووردار لە تیتانیۆم و چەرمی ئەسڵی، بە پاشبنەمای شەفاف کە جوڵەی میکانیکی ناوەوەی دەبینرێت.',
      'ku-badini':
        'دەمژمێرەکا شاهانە یا سنووردار ژ تیتانیۆم و چەرمێ ئەسڵی ب پشتەکا شەفاف کو لڤینا میکانیکی یا ناڤخۆ دهێتە دیتن.',
      ar: 'ساعة أوتوماتيكية محدودة الإصدار بهيكل من التيتانيوم وسوار جلد فاخر مع خلفية شفافة تكشف آلية الحركة.',
      en: 'Limited-edition automatic chronograph milled from brushed Grade-5 titanium with exhibition sapphire caseback.',
    },
    specs: {
      material: {
        'ku-sorani': 'تیتانیۆم + چەرمی ئەسڵی',
        'ku-badini': 'تیتانیۆم + چەرمێ ئەسڵی',
        ar: 'تيتانيوم + جلد طبيعي',
        en: 'Grade-5 Titanium + Calfskin',
      },
      origin: {
        'ku-sorani': 'سویسرا',
        'ku-badini': 'سویسرا',
        ar: 'سويسرا',
        en: 'Swiss Made',
      },
      warranty: {
        'ku-sorani': '٣ ساڵ گەرەنتی نێودەوڵەتی',
        'ku-badini': '٣ سال گەرەنتیا نیڤدەولەتی',
        ar: 'ضمان دولي لمدة ٣ سنوات',
        en: '3-Year International Warranty',
      },
      delivery: {
        'ku-sorani': 'گەیاندنی تایبەت و بیمەکراو',
        'ku-badini': 'گەهاندنا تایبەت و بیمەکری',
        ar: 'توصيل خاص ومؤمن',
        en: 'Insured VIP Courier',
      },
    },
  },
  {
    id: 'vr-bag-03',
    category: 'bags',
    brand: 'Paris Line',
    price: 395000,
    originalPrice: null,
    discountPercent: 0,
    createdAt: 20261202,
    image: '/images/cutouts/bag-paris.webp',
    isCutout: true,
    colors: ['sand', 'emerald', 'burgundy', 'obsidian'],
    sizes: ['S', 'M'],
    attributes: {
      genderType: 'women',
      material: 'suede',
    },
    name: {
      'ku-sorani': 'جانتای شانی پاریس سووێد',
      'ku-badini': 'جانتایا ملی یا پاریس سووێد',
      ar: 'حقيبة كتف باريس من الشمواه',
      en: 'Paris Line Velvet Suede Crossbody',
    },
    subtitle: {
      'ku-sorani': 'سووێدی فەڕەنسی نەرم • زنجیری زێڕین • ئافرەتان',
      'ku-badini': 'سووێدێ فەڕەنسی یێ نەرم • زنجیرێ زێڕین • ئافرەتان',
      ar: 'شمواه فرنسي ناعم • سلسلة ذهبية • نسائية',
      en: 'French Calf Suede • Gold Chain • Evening Silhouette',
    },
    description: {
      'ku-sorani':
        'جانتایەکی ناسکی سووێد بۆ بۆنە و ئێواران بە زنجیری زێڕینی ڕووپۆشکراو و کێشی سووک.',
      'ku-badini':
        'جانتایەکا نازک یا سووێد بۆ بۆنە و ئێڤاریان ب زنجیرێ زێڕین یێ ڕووپۆشکری و کێشەکا سڤک.',
      ar: 'حقيبة كتف أنيقة من الشمواه الفرنسي الفاخر بسلسلة ذهبية متألقة مثالية للأمسيات والمناسبات.',
      en: 'Compact Parisian evening crossbody crafted from brushed Italian calf suede with diamond-cut gold chain strap.',
    },
    specs: {
      material: {
        'ku-sorani': '١٠٠٪ سووێدی نەرم',
        'ku-badini': '١٠٠٪ سووێدێ نەرم',
        ar: '١٠٠٪ شمواه طبيعي ناعم',
        en: '100% Brushed Calf Suede',
      },
      origin: {
        'ku-sorani': 'پاریس، فەڕەنسا',
        'ku-badini': 'پاریس، فەڕەنسا',
        ar: 'باريس، فرنسا',
        en: 'Paris, France',
      },
      warranty: {
        'ku-sorani': '١ ساڵ گەرەنتی',
        'ku-badini': '١ سال گەرەنتی',
        ar: 'ضمان سنة واحدة',
        en: '1-Year Boutique Warranty',
      },
      delivery: {
        'ku-sorani': '٢٤ تا ٤٨ کاتژمێر',
        'ku-badini': '٢٤ تا ٤٨ دەمژمێر',
        ar: '٢٤ إلى ٤٨ ساعة',
        en: '24–48h Dispatch',
      },
    },
  },
  {
    id: 'vr-acc-03',
    category: 'accessories',
    brand: 'Milano',
    price: 115000,
    originalPrice: null,
    discountPercent: 0,
    createdAt: 20261201,
    image:
      'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=640&q=75',
    colors: ['obsidian', 'burgundy', 'sand'],
    sizes: ['S', 'M'],
    attributes: {
      accessoryType: 'wallet',
      gender: 'men',
    },
    name: {
      'ku-sorani': 'جزدانی باریکی میلانۆ RFID',
      'ku-badini': 'جزدانێ باریک یێ میلانۆ RFID',
      ar: 'محفظة ميلانو الجلدية النحيفة RFID',
      en: 'Milano Slim Bifold Wallet',
    },
    subtitle: {
      'ku-sorani': 'چەرمی ناپا • پاراستنی کارتە بانکییەکان RFID',
      'ku-badini': 'چەرمێ ناپا • پاراستنا کارتێن بانکی RFID',
      ar: 'جلد نابا • حماية البطاقات RFID',
      en: 'Nappa Leather • 8 Card Slots • RFID Shield',
    },
    description: {
      'ku-sorani':
        'جزدانی چەرمی باریک بە تەکنەلۆژیای پاراستنی کارتی بانکی و ٨ خانەی کارت بەبێ ئەستووربوونی گیرفان.',
      'ku-badini':
        'جزدانێ چەرمی یێ باریک ب تەکنەلۆژیا پاراستنا کارتێن بانکی و ٨ جهێن کارتان بێ ستووربوونا بەریکێ.',
      ar: 'محفظة رجالية نحيفة من جلد النابا الفاخر مزودة بتقنية حماية البطاقات RFID وتتسع لـ ٨ بطاقات بأناقة.',
      en: 'Featherweight Italian nappa bifold engineered with integrated RFID shielding and hand-painted edges.',
    },
    specs: {
      material: {
        'ku-sorani': 'چەرمی ناپای ئەسڵی',
        'ku-badini': 'چەرمێ ناپایێ ئەسڵی',
        ar: 'جلد نابا أصلي',
        en: 'Full-Grain Nappa Leather',
      },
      origin: {
        'ku-sorani': 'میلانۆ، ئیتاڵیا',
        'ku-badini': 'میلانۆ، ئیتاڵیا',
        ar: 'ميلانو، إيطاليا',
        en: 'Milan, Italy',
      },
      warranty: {
        'ku-sorani': '١ ساڵ گەرەنتی',
        'ku-badini': '١ سال گەرەنتی',
        ar: 'ضمان سنة واحدة',
        en: '1-Year Warranty',
      },
      delivery: {
        'ku-sorani': 'بۆکسی دیاری تایبەت',
        'ku-badini': 'بۆکسێ دیاریێ تایبەت',
        ar: 'صندوق هدايا فاخر',
        en: 'Gift Box Included',
      },
    },
  },
  {
    id: 'vr-bag-04',
    category: 'bags',
    brand: 'VERA Atelier',
    price: 720000,
    originalPrice: 1050000,
    discountPercent: 31,
    createdAt: 20261128,
    image:
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=640&q=75',
    colors: ['obsidian', 'sand', 'emerald'],
    sizes: ['M', 'L'],
    attributes: {
      genderType: 'travel',
      material: 'genuine-leather',
    },
    name: {
      'ku-sorani': 'جانتای گەشتی ڤێرا ویکێندەر',
      'ku-badini': 'جانتایا گەشتێ یا ڤێرا ویکێندەر',
      ar: 'حقيبة سفر فيرا ويكندر الجلدية',
      en: 'VERA Grand Weekender Duffle',
    },
    subtitle: {
      'ku-sorani': 'جانتای گەشت • قەبارەی کابینی فڕۆکە • چەرمی ئەسڵی',
      'ku-badini': 'جانتایا گەشتێ • قەبارێ کابینا فڕۆکێ • چەرمێ ئەسڵی',
      ar: 'حقيبة سفر • مناسبة لمقصورة الطائرة • جلد طبيعي',
      en: 'Carry-On Travel Bag • Brass Padlock • Calfskin',
    },
    description: {
      'ku-sorani':
        'جانتایەکی گەشتی نایاب بۆ گەشتە کورتەکان و کۆتایی هەفتە، قەبارەی گونجاو بۆ ناو کابینی فڕۆکە.',
      'ku-badini':
        'جانتایەکا گەشتێ یا نایاب بۆ گەشتێن کورت و دووماهیا حەفتیێ، قەبارێ گونجای بۆ ناڤ کابینا فڕۆکێ.',
      ar: 'حقيبة سفر فاخرة من الجلد الطبيعي بحجم معتمد لمقصورة الطائرة مع قفل نحاسي وحزام كتف مبطن.',
      en: 'Cabin-approved travel duffle crafted in pebble-grain leather with padded shoulder strap and engraved brass luggage tag.',
    },
    specs: {
      material: {
        'ku-sorani': 'چەرمی مانگای پێبڵد',
        'ku-badini': 'چەرمێ پێبڵد یێ ئەسڵی',
        ar: 'جلد طبيعي محبب فاخر',
        en: 'Pebble-Grain Calfskin',
      },
      origin: {
        'ku-sorani': 'میلانۆ، ئیتاڵیا',
        'ku-badini': 'میلانۆ، ئیتاڵیا',
        ar: 'ميلانو، إيطاليا',
        en: 'Milan, Italy',
      },
      warranty: {
        'ku-sorani': '٢ ساڵ گەرەنتی',
        'ku-badini': '٢ سال گەرەنتی',
        ar: 'ضمان سنتين',
        en: '2-Year Travel Warranty',
      },
      delivery: {
        'ku-sorani': 'گەیاندنی خۆڕایی بە بۆکسی گەورە',
        'ku-badini': 'گەهاندنا خۆڕایی ب بۆکسێ مەزن',
        ar: 'توصيل آمن بصندوق فاخر',
        en: 'Protected Box Dispatch',
      },
    },
  },
  {
    id: 'vr-perfume-04',
    category: 'perfumes',
    brand: 'VERA Atelier',
    price: 195000,
    originalPrice: null,
    discountPercent: 0,
    createdAt: 20261125,
    image: '/images/cutouts/perfume-noir.webp',
    isCutout: true,
    colors: ['gold', 'sand', 'obsidian'],
    sizes: ['50ml', '100ml'],
    attributes: {
      audience: 'men',
      scentFamily: 'oud-oriental',
      bottleSizes: ['100ml'],
    },
    name: {
      'ku-sorani': 'عەتری ئەنبەر سولتان ڕیزێرڤ',
      'ku-badini': 'عەترێ ئەنبەر سولتان ڕیزێرڤ',
      ar: 'عطر عنبر سلطان ريزيرف',
      en: 'Amber Sultan Reserve',
    },
    subtitle: {
      'ku-sorani': 'ئەنبەری ڕۆژهەڵاتی • دارچینی • بوخوری عومانی',
      'ku-badini': 'ئەنبەرا ڕۆژهەلاتی • دارچینی • بوخورێ عومانی',
      ar: 'عنبر شرقي • قرفة • لبان عماني',
      en: 'Omani Frankincense • Spiced Amber • Labdanum',
    },
    description: {
      'ku-sorani':
        'تێکەڵەیەکی شەرقی دەوڵەمەند بە بوخوری عومانی و ئەنبەری زێڕین کە شکۆمەندییەکی بێوێنەت پێدەبەخشێت.',
      'ku-badini':
        'تێکەلەکێ ڕۆژهەلاتی یێ دەولەمەند ب بوخورێ عومانی و ئەنبەرا زێڕین کو شکۆمەندیەکا بێهەڤتا ددەتە مرۆڤی.',
      ar: 'مزيج شرقي مهيب يجمع بين اللبان العماني والعنبر الذهبي والتوابل الدافئة لحضور لا يُنسى.',
      en: 'Resinous luxury perfume anchored in silver Omani frankincense, smoked labdanum, and spiced amber nectar.',
    },
    specs: {
      material: {
        'ku-sorani': '١٠٠ ملم ڕیزێرڤ ئێکسترەیت',
        'ku-badini': '١٠٠ ملم ڕیزێرڤ ئێکسترەیت',
        ar: '١٠٠ مل إكستريت ريزيرف',
        en: '100ml Reserve Extrait',
      },
      origin: {
        'ku-sorani': 'دوبەی • پاریس',
        'ku-badini': 'دوبەی • پاریس',
        ar: 'دبي • باريس',
        en: 'Dubai & Paris',
      },
      warranty: {
        'ku-sorani': '١٠٠٪ ئەسڵی',
        'ku-badini': '١٠٠٪ ئەسڵی',
        ar: '١٠٠٪ أصلي',
        en: '100% Authentic',
      },
      delivery: {
        'ku-sorani': '٢٤ کاتژمێر',
        'ku-badini': '٢٤ دەمژمێر',
        ar: '٢٤ ساعة',
        en: '24h Courier',
      },
    },
  },
  {
    id: 'vr-watch-04',
    category: 'watches',
    brand: 'Orion Swiss',
    price: 465000,
    originalPrice: 580000,
    discountPercent: 20,
    createdAt: 20261120,
    image:
      'https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&w=640&q=75',
    colors: ['emerald', 'silver', 'gold'],
    sizes: ['38mm', '42mm'],
    attributes: {
      styleType: ['classic', 'men'],
      strap: 'steel',
    },
    name: {
      'ku-sorani': 'کاتژمێری ئۆریۆن ئێمێراڵد دایاڵ',
      'ku-badini': 'دەمژمێرا ئۆریۆن ئێمێراڵد دایاڵ',
      ar: 'ساعة أوريون بميناء زمردي',
      en: 'Orion Emerald Dress Steel',
    },
    subtitle: {
      'ku-sorani': 'مینای سەوزی زومڕوتی • ستیلی سپی • سویسری',
      'ku-badini': 'مینایا کەسکا زومڕوتی • ستیلێ سپی • سویسری',
      ar: 'ميناء زمردي • فولاذ مصقول • حركة سويسرية',
      en: 'Emerald Sunburst Dial • Integrated Steel Bracelet',
    },
    description: {
      'ku-sorani':
        'کاتژمێرێکی کلاسیکی ناوازە بە مینای سەوزی زومڕوتی و دەستەی ستیلی یەکپارچە.',
      'ku-badini':
        'دەمژمێرەکا کلاسیک یا نایاب ب مینایا کەسکا زومڕوتی و دەستێ ستیلێ ئێکپارچە.',
      ar: 'ساعة كلاسيكية فاخرة بميناء أخضر زمردي متوهج وسوار فولاذي مدمج يمنحك حضوراً ملكياً.',
      en: 'Refined integrated-bracelet dress timepiece featuring an emerald sunburst dial and luminous baton hands.',
    },
    specs: {
      material: {
        'ku-sorani': 'ستیلی ٣١٦L + یاقووت',
        'ku-badini': 'ستیلێ ٣١٦L + یاقووت',
        ar: 'فولاذ ٣١٦L + ياقوت',
        en: '316L Steel + Sapphire',
      },
      origin: {
        'ku-sorani': 'سویسرا',
        'ku-badini': 'سویسرا',
        ar: 'سويسرا',
        en: 'Switzerland',
      },
      warranty: {
        'ku-sorani': '٢ ساڵ گەرەنتی',
        'ku-badini': '٢ سال گەرەنتی',
        ar: 'ضمان سنتين',
        en: '2-Year Warranty',
      },
      delivery: {
        'ku-sorani': '٢٤ تا ٤٨ کاتژمێر',
        'ku-badini': '٢٤ تا ٤٨ دەمژمێر',
        ar: '٢٤ إلى ٤٨ ساعة',
        en: '24–48h Dispatch',
      },
    },
  },
  {
    id: 'vr-acc-04',
    category: 'accessories',
    brand: 'VERA Atelier',
    price: 85000,
    originalPrice: null,
    discountPercent: 0,
    createdAt: 20261118,
    image:
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=640&q=75',
    colors: ['gold', 'silver', 'obsidian'],
    sizes: ['S', 'M', 'L'],
    attributes: {
      accessoryType: 'bracelet',
      gender: 'women',
    },
    name: {
      'ku-sorani': 'دەستبەندی ئاڵتوونی تیتانیۆمی ڤێرا',
      'ku-badini': 'دەستبەندێ زێڕین یێ تیتانیۆمێ ڤێرا',
      ar: 'سوار فيرا المعدني المطلي بالذهب',
      en: 'VERA Sculpted Torque Cuff',
    },
    subtitle: {
      'ku-sorani': 'ستیلێ ٣١٦L ڕووپۆشی زێڕ • دژە-ژەنگ و ئاو',
      'ku-badini': 'ستیلێ ٣١٦L ڕووپۆشێ زێڕی • دژە-ژەنگ و ئاڤ',
      ar: 'فولاذ ٣١٦L مطلي بالذهب • مقاوم للماء',
      en: '316L Steel • 18k PVD Gold • Tarnish-Free',
    },
    description: {
      'ku-sorani':
        'دەستبەندێکی مینیمالیست کە بەتەنها یان لە تەنیشت کاتژمێرەکەتەوە دیمەنێکی شاهانە دروست دەکات.',
      'ku-badini':
        'دەستبەندەکێ مینیمالیست کو ب تنێ یان ل تەنشت دەمژمێرا تە دیمەنەکێ شاهانە ددەت.',
      ar: 'سوار معماري بسيط يرتدى بمفرده أو بجانب ساعتك الفاخرة دون أن يتغير لونه مع الماء.',
      en: 'Architectural minimalist wrist cuff forged from surgical steel with lifetime waterproof 18k PVD finish.',
    },
    specs: {
      material: {
        'ku-sorani': 'ستیلی ٣١٦L + زێڕی PVD',
        'ku-badini': 'ستیلێ ٣١٦L + زێڕێ PVD',
        ar: 'فولاذ ٣١٦L + طلاء ذهب PVD',
        en: 'Surgical Steel + 18k PVD',
      },
      origin: {
        'ku-sorani': 'میلانۆ، ئیتاڵیا',
        'ku-badini': 'میلانۆ، ئیتاڵیا',
        ar: 'ميلانو، إيطاليا',
        en: 'Milan, Italy',
      },
      warranty: {
        'ku-sorani': '٢ ساڵ گەرەنتی ڕەنگ',
        'ku-badini': '٢ سال گەرەنتیا ڕەنگی',
        ar: 'ضمان سنتين على ثبات اللون',
        en: '2-Year Finish Warranty',
      },
      delivery: {
        'ku-sorani': 'بۆکسی مەخمەڵی دیاری',
        'ku-badini': 'بۆکسێ مەخمەلێ دیاریێ',
        ar: 'علبة مخملية فاخرة',
        en: 'Velvet Presentation Box',
      },
    },
  },
  {
    id: 'vr-bag-05',
    category: 'bags',
    brand: 'Milano',
    price: 420000,
    originalPrice: null,
    discountPercent: 0,
    createdAt: 20261114,
    image:
      'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=640&q=75',
    colors: ['sand', 'obsidian', 'emerald'],
    sizes: ['S', 'M', 'L'],
    attributes: {
      genderType: 'women',
      material: 'suede',
    },
    name: {
      'ku-sorani': 'جانتای ئافرەتانی میلانۆ بێلا سووێد',
      'ku-badini': 'جانتایا ئافرەتان یا میلانۆ بێلا سووێد',
      ar: 'حقيبة ميلانو بيلا شمواه النسائية',
      en: 'Milano Bella Suede Shoulder Bag',
    },
    subtitle: {
      'ku-sorani': 'سووێدی ئیتاڵی • ئافرەتان • دیزاینی ڕۆژانە و فەرمی',
      'ku-badini': 'سووێدێ ئیتاڵی • ئافرەتان • دیزاینێ ڕۆژانە و فەرمی',
      ar: 'شمواه إيطالي • نسائية • إطلالة يومية ورسمية',
      en: 'Velvet Suede • Brushed Brass • Women’s Shoulder Bag',
    },
    description: {
      'ku-sorani':
        'جانتای ئافرەتانی نەرم بە ڕەنگی سروشتی و قوماشی سووێدی پلە یەک و دەستەی ڕێکخراو.',
      'ku-badini':
        'جانتایا ئافرەتان یا نەرم ب ڕەنگێن سروشتی و سووێدێ پلە ئێک و دەستکێ ڕێکخستی.',
      ar: 'حقيبة كتف نسائية فاخرة من الشمواه الإيطالي الفاخر بتفاصيل معدنية ذهبية ناعمة.',
      en: 'Draped shoulder silhouette cut from plush Tuscan suede with saddle-stitched calfskin trim.',
    },
    specs: {
      material: {
        'ku-sorani': 'سووێدی تۆسکانا + چەرمی ئەسڵی',
        'ku-badini': 'سووێدێ تۆسکانا + چەرمێ ئەسڵی',
        ar: 'شمواه توسكانا + جلد طبيعي',
        en: 'Tuscan Suede + Calfskin Trim',
      },
      origin: {
        'ku-sorani': 'میلانۆ، ئیتاڵیا',
        'ku-badini': 'میلانۆ، ئیتاڵیا',
        ar: 'ميلانو، إيطاليا',
        en: 'Milan, Italy',
      },
      warranty: {
        'ku-sorani': '١ ساڵ گەرەنتی',
        'ku-badini': '١ سال گەرەنتی',
        ar: 'ضمان سنة واحدة',
        en: '1-Year Care Warranty',
      },
      delivery: {
        'ku-sorani': '٢٤ تا ٤٨ کاتژمێر',
        'ku-badini': '٢٤ تا ٤٨ دەمژمێر',
        ar: '٢٤ إلى ٤٨ ساعة',
        en: '24–48h Dispatch',
      },
    },
  },
  {
    id: 'vr-perfume-05',
    category: 'perfumes',
    brand: 'Paris Line',
    price: 135000,
    originalPrice: 205000,
    discountPercent: 34,
    createdAt: 20261110,
    image:
      'https://images.unsplash.com/photo-1563170351-be82bc888aa4?auto=format&fit=crop&w=640&q=75',
    colors: ['silver', 'sand', 'emerald'],
    sizes: ['50ml', '100ml'],
    attributes: {
      audience: 'women',
      scentFamily: 'fresh',
      bottleSizes: ['50ml'],
    },
    name: {
      'ku-sorani': 'عەتری پاریس بڵۆسم نێرۆلی',
      'ku-badini': 'عەترێ پاریس بڵۆسم نێرۆلی',
      ar: 'عطر باريس بلوسوم نيرولي',
      en: 'Paris Blossom Neroli',
    },
    subtitle: {
      'ku-sorani': 'گوڵی پڕتەقاڵ • چای سپی • میسکی پاک',
      'ku-badini': 'گولا پڕتەقالێ • چایا سپی • مسکا پاقژ',
      ar: 'زهر البرتقال • شاي أبيض • مسك نقي',
      en: 'Tunisian Neroli • White Tea • Clean Musk',
    },
    description: {
      'ku-sorani':
        'بۆنێکی فرێش و گوڵداری ئافرەتانە بە گەشاوەیی گوڵی پڕتەقاڵ و هێمنی چای سپی.',
      'ku-badini':
        'بێهنەکا فرێش و گولدار یا ئافرەتان ب گەشبوونا گولا پڕتەقالێ و ئارامیا چایا سپی.',
      ar: 'عطر نسائي مشرق ومنعش بعبير زهر البرتقال والشاي الأبيض مع لمسة مسك ناعمة.',
      en: 'Radiant daytime perfume opening with sunlit neroli blossom, crisp white tea leaf, and skin-soft white musk.',
    },
    specs: {
      material: {
        'ku-sorani': 'ئۆ دی پێرفیوم ٥٠ ملم',
        'ku-badini': 'ئۆ دی پێرفیوم ٥٠ ملم',
        ar: 'أو دي بارفان ٥٠ مل',
        en: 'Eau de Parfum 50ml',
      },
      origin: {
        'ku-sorani': 'پاریس، فەڕەنسا',
        'ku-badini': 'پاریس، فەڕەنسا',
        ar: 'باريس، فرنسا',
        en: 'Paris, France',
      },
      warranty: {
        'ku-sorani': '١٠٠٪ ئەسڵی',
        'ku-badini': '١٠٠٪ ئەسڵی',
        ar: '١٠٠٪ أصلي',
        en: '100% Certified',
      },
      delivery: {
        'ku-sorani': '٢٤ کاتژمێر',
        'ku-badini': '٢٤ دەمژمێر',
        ar: '٢٤ ساعة',
        en: '24h Courier',
      },
    },
  },
  {
    id: 'vr-watch-05',
    category: 'watches',
    brand: 'VERA Chrono',
    price: 750000,
    originalPrice: null,
    discountPercent: 0,
    createdAt: 20261105,
    image: '/images/cutouts/watch-moonphase.webp',
    isCutout: true,
    colors: ['obsidian', 'silver', 'burgundy'],
    sizes: ['38mm', '42mm', '44mm'],
    attributes: {
      styleType: ['classic', 'women'],
      strap: 'leather',
    },
    name: {
      'ku-sorani': 'کاتژمێری ڤێرا مونفەیز نۆیر',
      'ku-badini': 'دەمژمێرا ڤێرا مونفەیز نۆیر',
      ar: 'ساعة فيرا مونفيز نوار',
      en: 'VERA Moonphase Noir',
    },
    subtitle: {
      'ku-sorani': 'نیشاندەری مانگ • قایشی چەرم • سویسری کلاسیک',
      'ku-badini': 'نیشاندەرێ هەیڤێ • قایشێ چەرم • سویسری کلاسیک',
      ar: 'مؤشر أطوار القمر • سوار جلد • كلاسيكية سويسرية',
      en: 'Moonphase Complication • Calfskin • Swiss Classic',
    },
    description: {
      'ku-sorani':
        'کاتژمێرێکی کلاسیکی ناوازە کە قۆناغەکانی مانگ پیشان دەدات لەسەر مینای ڕەشی ئۆبسیدیان.',
      'ku-badini':
        'دەمژمێرەکا کلاسیک یا نایاب کو قۆناغێن هەیڤێ نیشان ددەت ل سەر مینایا ڕەشا ئۆبسیدیان.',
      ar: 'ساعة كلاسيكية راقية تعرض أطوار القمر بدقة على ميناء أسود عميق مع سوار جلد طبيعي.',
      en: 'Poetic moonphase complication set against a midnight obsidian dial with silver Roman numerals.',
    },
    specs: {
      material: {
        'ku-sorani': 'ستیلی ٣١٦L + چەرمی ئەسڵی',
        'ku-badini': 'ستیلێ ٣١٦L + چەرمێ ئەسڵی',
        ar: 'فولاذ ٣١٦L + جلد طبيعي',
        en: '316L Steel + Calfskin',
      },
      origin: {
        'ku-sorani': 'جنێڤ، سویسرا',
        'ku-badini': 'جنێڤ، سویسرا',
        ar: 'جنيف، سويسرا',
        en: 'Geneva, Switzerland',
      },
      warranty: {
        'ku-sorani': '٢ ساڵ گەرەنتی',
        'ku-badini': '٢ سال گەرەنتی',
        ar: 'ضمان سنتين',
        en: '2-Year Warranty',
      },
      delivery: {
        'ku-sorani': '٢٤ تا ٤٨ کاتژمێر',
        'ku-badini': '٢٤ تا ٤٨ دەمژمێر',
        ar: '٢٤ إلى ٤٨ ساعة',
        en: '24–48h Dispatch',
      },
    },
  },
  {
    id: 'vr-acc-05',
    category: 'accessories',
    brand: 'Paris Line',
    price: 165000,
    originalPrice: 210000,
    discountPercent: 21,
    createdAt: 20261101,
    image: '/images/cutouts/acc-sunglasses-classic.webp',
    isCutout: true,
    colors: ['burgundy', 'gold', 'obsidian'],
    sizes: ['M', 'L'],
    attributes: {
      accessoryType: 'sunglasses',
      gender: 'women',
    },
    name: {
      'ku-sorani': 'چاویلکەی خۆری پاریس کات-ئای',
      'ku-badini': 'بەرچاڤکێن ڕۆژێ یێن پاریس کات-ئای',
      ar: 'نظارة شمسية باريس كات-آي النسائية',
      en: 'Paris Cat-Eye Tortoise',
    },
    subtitle: {
      'ku-sorani': 'ئافرەتان • فرەیمی باریک • UV400',
      'ku-badini': 'ئافرەتان • فرەیمێ باریک • UV400',
      ar: 'نسائية • إطار أنيق • حماية UV400',
      en: 'Women’s Silhouette • Gradient Tint • UV400',
    },
    description: {
      'ku-sorani':
        'چاویلکەی خۆری ئافرەتان بە دیزاینی پاریسی و دەستەی زێڕین بۆ پاراستنی تەواو لە تیشکی خۆر.',
      'ku-badini':
        'بەرچاڤکێن ڕۆژێ یێن ئافرەتان ب دیزاینێ پاریسی و دەستکێ زێڕین بۆ پاراستنا تەمام ژ تیشکا ڕۆژێ.',
      ar: 'نظارة شمسية نسائية بتصميم باريسي راقي وأذرع ذهبية خفيفة مع عدسات متدرجة.',
      en: 'Parisian cat-eye eyewear accented with slender gold temples and warm gradient UV400 lenses.',
    },
    specs: {
      material: {
        'ku-sorani': 'ئەسیتەیتی ئیتاڵی + براس',
        'ku-badini': 'ئەسیتەیتێ ئیتاڵی + براس',
        ar: 'أسيتات إيطالي + نحاس مطلي',
        en: 'Acetate + Gold-Plated Temples',
      },
      origin: {
        'ku-sorani': 'پاریس، فەڕەنسا',
        'ku-badini': 'پاریس، فەڕەنسا',
        ar: 'باريس، فرنسا',
        en: 'Paris, France',
      },
      warranty: {
        'ku-sorani': '١ ساڵ گەرەنتی',
        'ku-badini': '١ سال گەرەنتی',
        ar: 'ضمان سنة واحدة',
        en: '1-Year Warranty',
      },
      delivery: {
        'ku-sorani': 'بۆکس و قوماشی پاککەرەوە',
        'ku-badini': 'بۆکس و قوماشێ پاقژکرنێ',
        ar: 'علبة فاخرة + قطعة تنظيف',
        en: 'Hard Case & Cleaning Cloth',
      },
    },
  },
];
