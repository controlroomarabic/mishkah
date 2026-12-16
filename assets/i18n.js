/* مشكاة — تبديل اللغة عربي/إنجليزي.
   النص القرآني والأحاديث والأذكار بتفضل عربي زي ما هي، اللي بيتحوّل هو واجهة الموقع. */
(function () {
  const KEY = 'quran.lang';
  let lang = 'ar';
  try { if (localStorage.getItem(KEY) === '"en"') lang = 'en'; } catch (e) { /* مفيش */ }

  const AR_D = '٠١٢٣٤٥٦٧٨٩';
  function n2e(s) {
    return String(s).replace(/[٠-٩]/g, (d) => String(AR_D.indexOf(d)));
  }

  const EN = {
    /* العلامة والشريط */
    'مشكاة': 'Mishkah',
    'مشكاة — القرآن الكريم': 'Mishkah — The Quran',
    'بحث': 'Search',
    'بحث في القرآن': 'Search the Quran',
    'الرئيسية': 'Home',
    'المزيد': 'More',
    'القرآن': 'Quran',
    'القرآن الكريم': 'The Quran',
    'الصلاة': 'Prayer',
    'الأحاديث': 'Hadith',
    'الأذكار': 'Dhikr',
    'الأدعية': 'Duas',
    'أدعية': 'Duas',
    'القبلة': 'Qibla',
    'التفسير': 'Tafsir',
    'تفسير': 'Tafsir',
    'السيرة النبوية': 'The Prophet’s Life',
    'قصص الأنبياء': 'Stories of the Prophets',
    'المسبحة': 'Tasbih',
    'خطب ودروس': 'Sermons & Lessons',
    'أناشيد وابتهالات': 'Chants & Supplications',
    'ختمة الصلاة': 'Prayer Khatma',
    'السنن': 'Sunnah',
    'الأذان': 'Adhan',
    'فهرس السور': 'Surah Index',
    'السور': 'Surahs',
    'رجوع': 'Back',
    '→ رجوع': '← Back',
    'تحميل': 'Download',
    'استماع': 'Listen',
    'استماع للنص': 'Listen to the text',
    'استماع للنص كامل': 'Listen to the full text',
    'إيقاف': 'Stop',
    'تشغيل': 'On',
    'قراءة': 'Read',
    'إغلاق': 'Close',
    'حذف': 'Delete',
    'إظهار': 'Show',
    'إخفاء': 'Hide',
    'افتح': 'Open',
    'اختياري': 'Optional',
    'تم': 'Done',
    '✓ تم': '✓ Done',
    'محفوظ': 'Saved',
    'فشل': 'Failed',
    'دقيقة': 'min',
    'حلقة': 'episode',
    'درس': 'lesson',
    'تسجيل': 'recording',
    'نشيد': 'chant',
    'سورة': 'surah',
    'آية': 'verse',
    'من': 'from',
    'مفيش متاح': 'Not available',
    '٠:٠٠': '0:00',
    'مفيش تسجيلات متاحة حاليًا.': 'No recordings available right now.',
    'مفيش تسجيلات متاحة دلوقتي.': 'No recordings right now.',
    'مفيش تلاوات متاحة حاليًا.': 'No recitations available right now.',

    /* الرئيسية */
    'مواقيت اليوم': 'Today’s prayer times',
    'اعرف موقعك': 'Set your location',
    'تغيير الموقع': 'Change location',
    'موقعك الحالي': 'Your location',
    'استخدم موقعي': 'Use my location',
    'تحديث موقعي': 'Update location',
    'بنقرأ موقعك…': 'Reading your location…',
    'اسمح بالموقع من المتصفح وجرّب تاني': 'Allow location in your browser and try again',
    'الإمساك': 'Imsak',
    'الإفطار': 'Iftar',
    'امساكية رمضان': 'Ramadan Imsakiya',
    'الأذان · سنن الصلوات · أدعية قبل الصلاة وبعدها': 'Adhan · Sunnah prayers · Duas before and after',
    'قراءة · استماع · PDF': 'Read · Listen · PDF',
    '١١٤ سورة بالرسم العثماني': '114 surahs in the Uthmani script',
    'أناشيد إسلامية · استماع وتحميل': 'Islamic chants · listen and download',
    'قصص من القرآن والسيرة': 'Stories from the Quran and the Seerah',
    'استماع وتحميل الأذكار': 'Listen and download dhikr',
    'النص الكامل مع رقم كل حديث': 'Full text with each hadith’s number',
    'من حصن المسلم': 'From Hisn al-Muslim',
    'لوحة مشكاة': 'Mishkah panel',
    'دخول': 'Sign in',
    'الدروس': 'Lessons',

    /* الصلاة */
    'المواقيت': 'Times',
    'الأذان': 'Adhan',
    'مواقيت الصلاة': 'Prayer times',
    'الصلاة القادمة': 'Next prayer',
    'الفجر': 'Fajr',
    'الشروق': 'Sunrise',
    'الظهر': 'Dhuhr',
    'العصر': 'Asr',
    'المغرب': 'Maghrib',
    'العشاء': 'Isha',
    'المؤذن': 'Muezzin',
    'تنبيهات الصلاة': 'Prayer alerts',
    'استعد للصلاة': 'Get ready',
    'تقبل الله': 'May Allah accept',
    'بعد الأذان': 'After the adhan',
    'بعد السلام': 'After the greeting',
    'طريقة الحساب: الهيئة المصرية العامة للمساحة · مذهب الشافعي': 'Method: Egyptian General Authority of Survey · Shafi’i',
    'الإحداثيات': 'Coordinates',
    'المنطقة الزمنية': 'Time zone',
    'معاينة': 'Preview',
    'التنبيهات مقفولة من إعدادات المتصفح.': 'Notifications are blocked in your browser settings.',
    'تغيير القارئ — الحالي': 'Change reciter — current',
    'السورة — اختيار السورة، الحالية سورة': 'Surah — pick a surah, current',

    /* التفسير */
    'تفسير القرآن الكريم': 'Tafsir of the Quran',
    'تفسير القرآن صوتًا': 'The Quran explained in audio',
    'تفسير قصار السور': 'Tafsir of the short surahs',
    'الشيخ محمد متولي الشعراوي': 'Sheikh Muhammad Metwalli al-Sha‘rawi',
    'الشيخ محمد بن صالح العثيمين': 'Sheikh Muhammad ibn Salih al-‘Uthaymeen',
    'د. محمد بن عبد العزيز الخضيري': 'Dr. Muhammad ibn Abdulaziz al-Khudairi',
    'المقطع': 'Part',
    'خواطر إيمانية': 'Faith reflections',

    /* السيرة */
    'السيرة المكتوبة': 'Written seerah',
    'مواقف ودروس من الحياة اليومية': 'Situations and lessons',
    'من السيرة ·': 'From the seerah ·',
    'من القرآن ·': 'From the Quran ·',
    'قصة': 'Story',

    /* المسبحة */
    'عدّ تسبيحة': 'Count a tasbih',
    'تسبيحة': 'Tasbih',

    /* القبلة */
    'اتجاه القبلة من مكانك': 'Qibla direction from where you are',
    'محتاجين مكانك نحسب اتجاه القبلة.': 'We need your location to work out the qibla.',
    'جرّب الإذن تاني': 'Try permission again',
    'بنجهّز القبلة…': 'Starting the compass…',
    'شغّل البوصلة': 'Start the compass',
    'دوس «شغّل البوصلة» مرة واحدة بس، وبعد كده هتشتغل لوحدها من غير ما نسألك تاني.':
      'Tap "Start the compass" once. After that it runs on its own and we never ask again.',
    'المتصفح رفض إذن الاتجاه، ومش هنسأل تاني لوحدنا. اسمح بالوصول للحركة والاتجاه من إعدادات الجهاز، وبعدها دوس «شغّل البوصلة».':
      'The browser refused motion access, and we will not ask again on our own. Allow Motion & Orientation in your device settings, then tap "Start the compass".',
    'العقرب بيتحرك مع الموبايل — لفّ الموبايل والسهم يفضل على الكعبة.':
      'The needle follows your phone — turn the phone and the arrow stays on the Kaaba.',
    'الموبايل ده مش بيدّي اتجاه بوصلة، فالسهم متثبت على زاوية القبلة من الشمال.':
      'This phone does not report a compass heading, so the arrow is fixed at the qibla angle from north.',

    /* الأذكار */
    'أذكار المساء': 'Evening dhikr',
    'الأذكار الصباحية': 'Morning dhikr',
    'ورد يومي يُقال صباحًا': 'A daily wird for the morning',
    'ورد يومي يُقال ليلًا': 'A daily wird for the night',
    'تعذّر تحميل الأذكار.': 'Could not load the dhikr.',

    /* أقسام القرآن */
    'المصحف كاملًا — قراءة واستماع وتحميل': 'The full mushaf — read, listen, download',
    'سورة بسورة': 'Surah by surah',
    '١١٤ سورة · ٦٢٣٦ آية': '114 surahs · 6236 verses',
    '→ الرئيسية': '← Home',
    'تخطَّ إلى المحتوى': 'Skip to content',

    /* الأذكار */
    'الأذكار اليومية': 'Daily dhikr',
    'الورد اليومي': 'Daily wird',
    'أذكار الصباح': 'Morning dhikr',
    'أذكار المساء': 'Evening dhikr',

    /* السيرة والدروس */
    'السيرة': 'Seerah',
    'الاستماع': 'Listen',
    'دروس ومقتطفات ومواعظ — تعلم': 'Lessons, excerpts and reminders',
    'قصص وعبر': 'Stories and lessons',
    'الأناشيد': 'Chants',
    'تواشيح': 'Tawasheeh',

    /* الإمساكية */
    'امساكية رمضان': 'Ramadan Imsakiya',
    'الإمساك': 'Imsak',
    'الإفطار': 'Iftar',
    'رمضان': 'Ramadan',


    /* صفحات الصلاة الداخلية */
    'المواقيت · الأذان · السنن · الأدعية · ختمة الصلاة': 'Times · Adhan · Sunnah · Duas · Prayer Khatma',
    'محتاجين مكانك نحسب المواقيت.': 'We need your location to work out the prayer times.',
    'سنن الصلوات': 'Sunnah prayers',
    'ركعتان قبلها': 'Two rak‘ahs before',
    'ركعتان': 'Two rak‘ahs',
    'أربع قبلها وأربع بعدها': 'Four before and four after',
    'أربع': 'Four',
    'أربع قبلها (غير مؤكدة)': 'Four before (not emphasised)',
    'ركعتان بعدها': 'Two rak‘ahs after',
    'ثلاث': 'Three',
    'ركعتان بعدها ثم الوتر': 'Two after, then Witr',
    'أدعية قبل الصلاة وبعدها': 'Duas before and after the prayer',
    'عند الشروع في الصلاة': 'When starting the prayer',
    'تسبيح بعد الصلاة': 'Dhikr after the prayer',
    'آية الكرسي': 'Ayat al-Kursi',
    'اتقالت بعد السلام من الصلاة المفروضة، بالترتيب.': 'Said after the salaam of the obligatory prayer, in order.',
    'مرة واحدة': 'Once',
    'تُقال ثلاث مرات استغفارًا ثم: اللهم أنت السلام': 'Said three times as istighfar, then: Allahumma anta as-salam',
    'التسبيح والتحميد والتهليل ثلاثًا ثم تمام الذكر': 'Tasbih, tahmid and tahlil three times, then the rest of the dhikr',
    'آية الكرسي — تُقرأ بعد كل صلاة': 'Ayat al-Kursi — recited after every prayer',
    'المعوذتان: الإخلاص والفلق والناس': 'The protectors: al-Ikhlas, al-Falaq and an-Nas',
    'سبحان الله ٣٣، الحمد لله ٣٣، الله أكبر ٣٣، ثم التهليل': 'Subhan Allah 33, alhamdulillah 33, Allahu akbar 33, then the tahlil',
    'عشر مرات بعد المغرب والفجر': 'Ten times after Maghrib and Fajr',
    'بعد السلام من صلاة الفجر': 'After the salaam of the Fajr prayer',
    'بعض الصور من ويكيميديا كومنز برخصة CC BY أو CC BY-SA': 'Some images from Wikimedia Commons under CC BY or CC BY-SA',

    /* الأذكار */
    'حصن المسلم · بالنص كما ورد': 'Hisn al-Muslim · as narrated',
    'إعادة الضبط': 'Reset',
    'تصفير': 'Reset',

    /* الحديث */
    'عشرة كتب بالنص العربي': 'Ten books with the Arabic text',
    'استماع وتحميل': 'Listen and download',
    'تسجيلات الكتب': 'Book recordings',

    /* السيرة */
    'قراءة · استماع · قصص وعبر': 'Read · Listen · Stories and lessons',
    'الحلقات': 'Episodes',

    /* الإمساكية */
    'الامساكية بتتحسب لمكانك.': 'The imsakiya is calculated for your location.',

    /* الدروس والأناشيد */
    'التفسير والدروس': 'Tafsir and lessons',

    /* القراء والتحميل والبحث */
    'القرآن الكريم بالصوت': 'The Quran in audio',
    'اختار القارئ واستمع على طول': 'Pick a reciter and listen',
    'تغيير القارئ': 'Change reciter',
    'السورة': 'Surah',
    'تحميل صوت': 'Download audio',
    'صوت': 'Audio',
    'اكتب كلمة أو جزءًا من آية، وستظهر الآيات التي وردت فيها.': 'Type a word or part of a verse and the verses containing it will show.',


    /* أسماء الشيوخ والقراء والمنشدين */
    'الشيخ حمزة الحلبية': 'Sheikh Hamza al-Halabiyya',
    'الشيخ عبد الباسط عبد الصمد': 'Sheikh Abdulbasit Abdussamad',
    'الحرم المكي — الشيخ محمد رمل': 'Makkah Haram — Sheikh Muhammad Raml',
    'الشيخ البهلول أبوعرقوب': 'Sheikh al-Bahlul Abu Arqoub',
    'أذان الفجر — الشيخ مشاري العفاسي': 'Fajr adhan — Sheikh Mishary al-Afasy',
    'المسجد الأقصى — ناجي قزاز': 'Al-Aqsa Mosque — Naji Qazzaz',
    'الشيخ محمد صديق المنشاوي': 'Sheikh Muhammad Siddiq al-Minshawi',
    'الشيخ مصطفى إسماعيل': 'Sheikh Mustafa Ismail',
    'الحرم المدني': 'Madinah Haram',
    'جامع الراجحي بالرياض': 'Al-Rajhi Mosque, Riyadh',
    'الشيخ ناصر القطامي': 'Sheikh Nasir al-Qatami',
    'الشيخ عثمان الخميس': 'Sheikh Othman al-Khamees',
    'الشيخ سمير مصطفى': 'Sheikh Samir Mustafa',
    'الحبيب علي الجفري': 'Al-Habib Ali al-Jifri',
    'عبد الرؤوف أميرة': 'Abdulrauf Amira',
    'الشيخ بدر المشاري': 'Sheikh Badr al-Mishari',
    'د. عبد الرحمن الحرمي': 'Dr. Abdulrahman al-Harmi',
    'الشيخ سيد النقشبندي': 'Sheikh Sayyid al-Naqshabandi',
    'الشيخ نصر الدين طوبار': 'Sheikh Nasr al-Din Tobar',
    'الشيخ ياسين التهامي': 'Sheikh Yassin al-Tuhami',
    'الشيخ طه الفشني': 'Sheikh Taha al-Fashni',
    'الشيخ محمد عمران': 'Sheikh Muhammad Omran',
    'الشيخ محمد الهلباوي': 'Sheikh Muhammad al-Helbawy',
    'الشيخ كامل يوسف البهتيمي': 'Sheikh Kamel Yusuf al-Bahtimi',
    'الشيخ محمد الطوخي': 'Sheikh Muhammad al-Tukhi',
    'الشيخ إسماعيل السمكري': 'Sheikh Ismail al-Samakri',
    'الشيخ سعيد حافظ': 'Sheikh Said Hafez',
    'الشيخ حسن قاسم': 'Sheikh Hassan Qasim',
    'الشيخ عبد الرازق الجندالي': 'Sheikh Abdulrazzaq al-Jindali',
    'الشيخ إبراهيم الإسكندراني': 'Sheikh Ibrahim al-Iskandarani',
    'الشيخ مشاري راشد العفاسي': 'Sheikh Mishary Rashid al-Afasy',
    'ماهر زين': 'Maher Zain',
    'سامي يوسف': 'Sami Yusuf',
    'منصور السالمي': 'Mansur al-Salimi',
    'الشيخ هيثم الدخين': 'Sheikh Haitham al-Dakhin',
    'هيثم الدخين': 'Haitham al-Dakhin',
    'أ−': 'A−',
    'أ+': 'A+',
    /* أزرار وحالات */
    'سماع الكتاب كاملًا': 'Listen to the whole book',
    'مش قادر أعرض الملف هنا — استخدم زر التحميل.': 'Can’t show this file here — use the download button.',
    'تم التحميل': 'Downloaded',
    'بيتحمّل…': 'Downloading…'
  };

  /* أسماء السور بالإنجليزي */
  const SURAHS = {
    'الفاتحة': 'Al-Fatihah',
    'البقرة': 'Al-Baqarah',
    'آل عمران': 'Aal-Imran',
    'النساء': 'An-Nisa',
    'المائدة': 'Al-Ma\u2019idah',
    'الأنعام': 'Al-An\u2019am',
    'الأعراف': 'Al-A\u2019raf',
    'الأنفال': 'Al-Anfal',
    'التوبة': 'At-Tawbah',
    'يونس': 'Yunus',
    'هود': 'Hud',
    'يوسف': 'Yusuf',
    'الرعد': 'Ar-Ra\u2019d',
    'ابراهيم': 'Ibrahim',
    'الحجر': 'Al-Hijr',
    'النحل': 'An-Nahl',
    'الإسراء': 'Al-Isra',
    'الكهف': 'Al-Kahf',
    'مريم': 'Maryam',
    'طه': 'Ta-Ha',
    'الأنبياء': 'Al-Anbiya',
    'الحج': 'Al-Hajj',
    'المؤمنون': 'Al-Mu\u2019minun',
    'النور': 'An-Nur',
    'الفرقان': 'Al-Furqan',
    'الشعراء': 'Ash-Shu\u2019ara',
    'النمل': 'An-Naml',
    'القصص': 'Al-Qasas',
    'العنكبوت': 'Al-Ankabut',
    'الروم': 'Ar-Rum',
    'لقمان': 'Luqman',
    'السجدة': 'As-Sajdah',
    'الأحزاب': 'Al-Ahzab',
    'سبإ': 'Saba',
    'فاطر': 'Fatir',
    'يس': 'Ya-Sin',
    'الصافات': 'As-Saffat',
    'ص': 'Sad',
    'الزمر': 'Az-Zumar',
    'غافر': 'Ghafir',
    'فصلت': 'Fussilat',
    'الشورى': 'Ash-Shura',
    'الزخرف': 'Az-Zukhruf',
    'الدخان': 'Ad-Dukhan',
    'الجاثية': 'Al-Jathiyah',
    'الأحقاف': 'Al-Ahqaf',
    'محمد': 'Muhammad',
    'الفتح': 'Al-Fath',
    'الحجرات': 'Al-Hujurat',
    'ق': 'Qaf',
    'الذاريات': 'Adh-Dhariyat',
    'الطور': 'At-Tur',
    'النجم': 'An-Najm',
    'القمر': 'Al-Qamar',
    'الرحمن': 'Ar-Rahman',
    'الواقعة': 'Al-Waqi\u2019ah',
    'الحديد': 'Al-Hadid',
    'المجادلة': 'Al-Mujadila',
    'الحشر': 'Al-Hashr',
    'الممتحنة': 'Al-Mumtahanah',
    'الصف': 'As-Saff',
    'الجمعة': 'Al-Jumu\u2019ah',
    'المنافقون': 'Al-Munafiqun',
    'التغابن': 'At-Taghabun',
    'الطلاق': 'At-Talaq',
    'التحريم': 'At-Tahrim',
    'الملك': 'Al-Mulk',
    'القلم': 'Al-Qalam',
    'الحاقة': 'Al-Haqqah',
    'المعارج': 'Al-Ma\u2019arij',
    'نوح': 'Nuh',
    'الجن': 'Al-Jinn',
    'المزمل': 'Al-Muzzammil',
    'المدثر': 'Al-Muddaththir',
    'القيامة': 'Al-Qiyamah',
    'الانسان': 'Al-Insan',
    'المرسلات': 'Al-Mursalat',
    'النبإ': 'An-Naba',
    'النازعات': 'An-Nazi\u2019at',
    'عبس': 'Abasa',
    'التكوير': 'At-Takwir',
    'الإنفطار': 'Al-Infitar',
    'المطففين': 'Al-Mutaffifin',
    'الإنشقاق': 'Al-Inshiqaq',
    'البروج': 'Al-Buruj',
    'الطارق': 'At-Tariq',
    'الأعلى': 'Al-A\u2019la',
    'الغاشية': 'Al-Ghashiyah',
    'الفجر': 'Al-Fajr',
    'البلد': 'Al-Balad',
    'الشمس': 'Ash-Shams',
    'الليل': 'Al-Layl',
    'الضحى': 'Ad-Duha',
    'الشرح': 'Ash-Sharh',
    'التين': 'At-Tin',
    'العلق': 'Al-Alaq',
    'القدر': 'Al-Qadr',
    'البينة': 'Al-Bayyinah',
    'الزلزلة': 'Az-Zalzalah',
    'العاديات': 'Al-Adiyat',
    'القارعة': 'Al-Qari\u2019ah',
    'التكاثر': 'At-Takathur',
    'العصر': 'Al-Asr',
    'الهمزة': 'Al-Humazah',
    'الفيل': 'Al-Fil',
    'قريش': 'Quraysh',
    'الماعون': 'Al-Ma\u2019un',
    'الكوثر': 'Al-Kawthar',
    'الكافرون': 'Al-Kafirun',
    'النصر': 'An-Nasr',
    'المسد': 'Al-Masad',
    'الإخلاص': 'Al-Ikhlas',
    'الفلق': 'Al-Falaq',
    'الناس': 'An-Nas',
  };
  Object.keys(SURAHS).forEach((k) => { if (!EN[k]) EN[k] = SURAHS[k]; });

  /* نصوص الواجهة اللي كانت ناقصة في الوضع الإنجليزي */
  Object.assign(EN, {
    'كل القراء': 'All reciters',
    'للتفسير اضغط على رقم الآية': 'Tap the verse number for tafsir',
    'أميري قرآن': 'Amiri Quran',
    'شهرزاد': 'Scheherazade',
    'نسخ': 'Naskh',
    'أميري': 'Amiri',
    'لطيف': 'Lateef',
    'السورة التالية': 'Next surah',
    'السورة السابقة': 'Previous surah',
    'قراءة · استماع': 'Read · Listen',
    'صباح ومساء': 'Morning & evening',
    'اتجاه القبلة · المسافة لمكة': 'Qibla direction · distance to Makkah',
    'مقتطفات إيمانية': 'Faithful clips',
    'من حصن المسلم — قراءة واستماع وتحميل': 'From Hisn al-Muslim — read, listen, download',
    'بالصوت': 'Audio',
    'صوت كل دعاء على جهازك': 'Every dua as audio on your device',
    'الجزء': 'Juz',
    'الحزب': 'Hizb',
    'صفحة': 'Page',
    'تحميل': 'Download',
    'استماع': 'Listen',
    'قراءة': 'Read',
    'كل القراء — اختيار القارئ والسورة والاستماع': 'All reciters — pick a reciter, a surah and listen',
    'بحث في القرآن': 'Search the Quran',
    'فهرس السور': 'Surah index',
    'خطب ودروس': 'Sermons & lessons',
    'أناشيد وابتهالات': 'Chants & supplications',
    'ملفات PDF': 'PDF files',
    'معاينة جوه الموقع وتحميل لكل ملف لوحده': 'Preview inside the site and download each file',
    'القرآن الكريم — الجزء ١': 'The Quran — Part 1',
    'القرآن الكريم — الجزء ٢': 'The Quran — Part 2',
    'القرآن الكريم — الجزء ٣': 'The Quran — Part 3',
    'القرآن الكريم — الجزء ٤': 'The Quran — Part 4',
    'القرآن الكريم — الجزء ٥': 'The Quran — Part 5',
    'القرآن الكريم — الجزء ٦': 'The Quran — Part 6',
    'القرآن الكريم — المصحف كاملًا': 'The Quran — complete mushaf',
    'الفيديوهات والمقاطع': 'Videos & clips',
    'تفسير القرآن الكريم صوتًا': 'Tafsir — audio',
    'محتاجين موقعك نحسب اتجاه القبلة.': 'We need your location to work out the qibla direction.',
    'استماع القصة كاملة': 'Listen to the full story',
    'الفاتحة إلى الأعراف': 'Al-Fatihah to Al-A‘raf',
    'الأنفال إلى الإسراء': 'Al-Anfal to Al-Isra',
    'الكهف إلى الشعراء': 'Al-Kahf to Ash-Shu‘ara',
    'النمل إلى غافر': 'An-Naml to Ghafir',
    'فصلت إلى المنافقون': 'Fussilat to Al-Munafiqun',
    'التغابن إلى الناس': 'At-Taghabun to An-Nas',
    'من الفاتحة إلى الناس في ملف واحد': 'Al-Fatihah to An-Nas in one file',
    'النص القرآني من مشروع تنزيل (tanzil.net)، والأحاديث من صحيح البخاري ومسلم.': 'Quran text from the Tanzil project (tanzil.net); hadith from Sahih al-Bukhari and Muslim.'
  });


  /* قواعد للنصوص اللي بتتغيّر (أرقام وأسماء) */
  const RULES = [
    [/^بعد (\S+) ساعة و(\S+) دقيقة$/, (m) => 'in ' + n2e(m[1]) + 'h ' + n2e(m[2]) + 'm'],
    [/^بعد (\S+) دقيقة$/, (m) => 'in ' + n2e(m[1]) + ' min'],
    [/^(\S+) ساعة و(\S+) دقيقة$/, (m) => n2e(m[1]) + 'h ' + n2e(m[2]) + 'm'],
    [/^تفسير سورة (.+)$/, (m) => 'Tafsir — ' + m[1]],
    [/^(\S+) (سورة|درس|تسجيل|نشيد|حلقة)$/, (m) => {
      const w = { 'سورة': 'surahs', 'درس': 'lessons', 'تسجيل': 'recordings', 'نشيد': 'chants', 'حلقة': 'episodes' }[m[2]];
      return n2e(m[1]) + ' ' + w;
    }],
    [/^المقطع (\S+)$/, (m) => 'Part ' + n2e(m[1])],
    [/^الآيات (\S+)–(\S+)$/, (m) => 'Verses ' + n2e(m[1]) + '–' + n2e(m[2])],
    [/^(\S+) دقيقة$/, (m) => n2e(m[1]) + ' min'],
    [/^(\S+) ثانية$/, (m) => n2e(m[1]) + ' sec'],
    [/^أذان - (.+)$/, (m) => 'Adhan — ' + m[1]],
    [/^(مكية|مدنية) · (\S+) (آية|آيات)$/, (m) => (m[1] === 'مكية' ? 'Meccan' : 'Medinan') + ' · ' + n2e(m[2]) + ' verses'],
    [/^→ (.+)$/, (m) => '← ' + (EN[m[1]] || m[1])],
    [/^سورة (.+)$/, (m) => 'Surah ' + (SURAHS[m[1]] || m[1])],
    [/^(\S+) مرات$/, (m) => n2e(m[1]) + ' times'],
    [/^(\S+) مرة$/, (m) => n2e(m[1]) + ' times'],
    [/^(\S+) من (\S+)$/, (m) => n2e(m[1]) + ' of ' + n2e(m[2])],
    [/^(\S+) درسًا$/, (m) => n2e(m[1]) + ' lessons'],
    [/^(\S+) دروس$/, (m) => n2e(m[1]) + ' lessons'],
    [/^(\S+) فصلًا بالتواريخ$/, (m) => n2e(m[1]) + ' chapters with dates'],
    [/^(\S+) سلاسل · استماع وتحميل$/, (m) => n2e(m[1]) + ' series · listen and download'],
    [/^(\S+) قصص وعبرها$/, (m) => n2e(m[1]) + ' stories and lessons'],
    [/^(\S+) ألف حديث$/, (m) => n2e(m[1]) + ',000 hadiths'],
    [/^رمضان (\S+) هـ — الإمساك والإفطار وطول الصيام$/, (m) => 'Ramadan ' + n2e(m[1]) + ' AH — imsak, iftar and fasting length'],
    [/^الصلاة القادمة —\s*$/, () => 'Next prayer — '],
    [/^(الفجر|الشروق|الظهر|العصر|المغرب|العشاء) · (.+)$/, (m) => (EN[m[1]] || m[1]) + ' · ' + m[2]],
    [/^الإحداثيات: (.+)$/, (m) => 'Coordinates: ' + m[1]],
    [/^المنطقة الزمنية: (.+)$/, (m) => 'Time zone: ' + m[1]],
    [/^طريقة الحساب: (.+)$/, (m) => 'Method: ' + m[1]],

    /* العدّادات والإحصاءات */
    [/^(\S+) سورة · (\S+) آية$/, (m) => n2e(m[1]) + ' surahs · ' + n2e(m[2]) + ' verses'],
    [/^(\S+) قصة · صوت وPDF$/, (m) => n2e(m[1]) + ' stories · audio and PDF'],
    [/^(\S+) قارئًا? · استماع وتحميل$/, (m) => n2e(m[1]) + ' reciters · listen and download'],
    [/^(\S+) (ذكرًا|أذكار)$/, (m) => n2e(m[1]) + ' dhikr'],
    [/^(\S+) حديث$/, (m) => n2e(m[1]) + ' hadiths'],
    [/^(\S+) كتب$/, (m) => n2e(m[1]) + ' books'],
    [/^(\S+) قصة$/, (m) => n2e(m[1]) + ' stories'],
    [/^(\S+) دعاء$/, (m) => n2e(m[1]) + ' duas'],
    [/^([0-9\u0660-\u0669]+) \/ ([0-9\u0660-\u0669]+)$/, (m) => n2e(m[1]) + ' / ' + n2e(m[2])],

    /* المدد وحجم الملفات */
    [/^ملف واحد$/, () => 'single file'],
    [/^(\S+) دقيقة · ملف واحد$/, (m) => n2e(m[1]) + ' min · single file'],
    [/^(\S+) دقيقة · (\S+) م\.ب$/, (m) => n2e(m[1]) + ' min · ' + n2e(m[2]).replace('\u066b', '.') + ' MB'],
    [/^(\S+) س (\S+) د · ملف واحد$/, (m) => n2e(m[1]) + 'h ' + n2e(m[2]) + 'm · single file'],
    [/^(\S+) س (\S+) د · (\S+) م\.ب$/, (m) => n2e(m[1]) + 'h ' + n2e(m[2]) + 'm · ' + n2e(m[3]).replace('\u066b', '.') + ' MB'],
    [/^(\S+) س (\S+) د$/, (m) => n2e(m[1]) + 'h ' + n2e(m[2]) + 'm'],
    [/^(\S+) آية$/, (m) => n2e(m[1]) + ' verses'],
    [/^الجزء (\S+)$/, (m) => 'Juz ' + n2e(m[1])],
    [/^الحزب (\S+)$/, (m) => 'Hizb ' + n2e(m[1])],
    [/^صفحة (\S+)$/, (m) => 'Page ' + n2e(m[1])],
    [/^(\S+) قارئ — قراءة متواصلة$/, (m) => n2e(m[1]) + ' reciters — continuous playback'],
    [/^(\S+) قارئ$/, (m) => n2e(m[1]) + ' reciters'],
    [/^(\S+) قارئًا$/, (m) => n2e(m[1]) + ' reciters'],
    [/^(\S+) جزءًا$/, (m) => n2e(m[1]) + ' juz'],
    [/^(\S+) حزبًا$/, (m) => n2e(m[1]) + ' hizb'],
    [/^(\S+) بابًا من الأدعية$/, (m) => n2e(m[1]) + ' chapters of duas'],
    [/^الجزء (\S+) · الحزب (\S+) · صفحة (\S+)$/, (m) => 'Juz ' + n2e(m[1]) + ' · Hizb ' + n2e(m[2]) + ' · Page ' + n2e(m[3])],
  ];

  /* تواريخ السيرة: شهور هجرية وميلادية + هـ/م */
  const MONTHS_MAP = { 'محرم': 'Muharram', 'صفر': 'Safar', 'ربيع الأول': 'Rabi\u02BB I', 'ربيع الآخر': 'Rabi\u02BB II',
    'جمادى الأولى': 'Jumada I', 'جمادى الآخرة': 'Jumada II', 'رجب': 'Rajab', 'شعبان': 'Shaban',
    'رمضان': 'Ramadan', 'شوال': 'Shawwal', 'ذو القعدة': 'Dhul Qa\u02BBdah', 'ذو الحجة': 'Dhul Hijjah',
    'يناير': 'January', 'فبراير': 'February', 'مارس': 'March', 'أبريل': 'April', 'مايو': 'May', 'يونيو': 'June',
    'يوليو': 'July', 'أغسطس': 'August', 'سبتمبر': 'September', 'أكتوبر': 'October', 'نوفمبر': 'November', 'ديسمبر': 'December' };
  const ORD = { 'الأول': 1, 'الأولى': 1, 'الثاني': 2, 'الثانية': 2, 'الثالث': 3, 'الثالثة': 3,
    'الرابع': 4, 'الرابعة': 4, 'الخامس': 5, 'الخامسة': 5, 'السادس': 6, 'السادسة': 6,
    'السابع': 7, 'السابعة': 7, 'الثامن': 8, 'الثامنة': 8, 'التاسع': 9, 'التاسعة': 9,
    'العاشر': 10, 'العاشرة': 10 };
  function dateEn(s) {
    let out = s;
    Object.keys(MONTHS_MAP).forEach((k) => { out = out.split(k).join(MONTHS_MAP[k]); });
    out = out.replace(/السنة (\S+) للهجرة/g, (m, w) => 'Year ' + (ORD[w] || w) + ' AH');
    out = out.replace(/([0-9\u0660-\u0669]+)هـ/g, (m, d) => n2e(d) + ' AH');
    out = out.replace(/([0-9\u0660-\u0669]+)م(?!\S)/g, (m, d) => n2e(d) + ' CE');
    out = out.replace(/،\s*وتوفي/g, ', and died');
    out = out.replace(/[\u0660-\u0669]/g, (d) => String(AR_D.indexOf(d)));
    return out;
  }

  function t(s) {
    if (lang !== 'en' || typeof s !== 'string') return s;
    const k = s.trim();
    if (!k) return s;
    if (Object.prototype.hasOwnProperty.call(EN, k)) return s.replace(k, EN[k]);
    /* عناوين الصفحات المركّبة: «كذا — قسم — مشكاة» */
    if (k.indexOf(' — ') > -1 && /مشكاة$/.test(k)) {
      const parts = k.split(' — ').map((x) => {
        if (x === 'مشكاة') return 'Mishkah';
        if (Object.prototype.hasOwnProperty.call(EN, x)) return EN[x];
        for (let i = 0; i < RULES.length; i++) {
          const mm = x.match(RULES[i][0]);
          if (mm) return RULES[i][1](mm);
        }
        return x;
      });
      return s.replace(k, parts.join(' — '));
    }
    for (let i = 0; i < RULES.length; i++) {
      const m = k.match(RULES[i][0]);
      if (m) return s.replace(k, RULES[i][1](m));
    }
    if (/هـ|للهجرة/.test(k) && /—/.test(k)) return s.replace(k, dateEn(k));
    return s;
  }

  /* ---------- تحويل نصوص الصفحة بعد كل رسم، والرجوع للأصل عند العربي ---------- */
  const origText = new WeakMap();      /* عقدة نص → النص العربي الأصلي */
  const origAttr = new WeakMap();      /* عنصر → { 'aria-label': الأصل } */
  let queued = false;

  function walk(node, toEn) {
    if (node.nodeType === 3) {
      if (toEn) {
        const v = node.nodeValue;
        const nv = t(v);
        if (nv !== v) { origText.set(node, v); node.nodeValue = nv; }
      } else {
        const o = origText.get(node);
        if (o != null && node.nodeValue !== o) node.nodeValue = o;
      }
      return;
    }
    if (node.nodeType !== 1) return;
    const tag = node.tagName;
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT') return;
    if (node.hasAttribute && node.hasAttribute('data-no-i18n')) return;
    for (let c = node.firstChild; c; c = c.nextSibling) walk(c, toEn);
  }

  function sweep() {
    queued = false;
    const toEn = lang === 'en';
    try { walk(document.body, toEn); } catch (e) { window.__i18nErr = String(e && e.message || e); }

    const ti = document.querySelector('title');
    if (ti) {
      if (toEn) {
        const v = ti.textContent;
        const nv = t(v);
        if (nv !== v) { origText.set(ti, v); ti.textContent = nv; }
      } else {
        const o = origText.get(ti);
        if (o != null && ti.textContent !== o) ti.textContent = o;
      }
    }

    document.querySelectorAll('[aria-label]').forEach((e) => {
      const v = e.getAttribute('aria-label');
      if (toEn) {
        const nv = t(v);
        if (nv !== v) {
          const m = origAttr.get(e) || {};
          if (m['aria-label'] == null) m['aria-label'] = v;
          origAttr.set(e, m);
          e.setAttribute('aria-label', nv);
        }
      } else {
        const m = origAttr.get(e);
        if (m && m['aria-label'] != null && e.getAttribute('aria-label') !== m['aria-label']) {
          e.setAttribute('aria-label', m['aria-label']);
        }
      }
    });
  }

  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(sweep);
  }

  function applyDom() {
    const html = document.documentElement;
    html.setAttribute('lang', lang === 'en' ? 'en' : 'ar');
    html.setAttribute('dir', lang === 'en' ? 'ltr' : 'rtl');
    html.setAttribute('data-lang', lang);
    const btn = document.getElementById('lang-toggle');
    if (btn) {
      btn.textContent = lang === 'en' ? 'ع' : 'EN';
      btn.setAttribute('aria-label', lang === 'en' ? 'التبديل للعربية' : 'Switch to English');
    }
    const tc = document.querySelector('meta[name="theme-color"]');
    if (tc) tc.setAttribute('content', document.documentElement.getAttribute('data-theme') === 'dark' ? '#0b1220' : '#d9c7a2');
  }

  function set(next) {
    lang = next === 'en' ? 'en' : 'ar';
    try { localStorage.setItem(KEY, JSON.stringify(lang)); } catch (e) { /* مفيش */ }
    applyDom();
    schedule();
    /* نعيد رسم الصفحة الحالية باللغة الجديدة */
    try { window.dispatchEvent(new HashChangeEvent('hashchange')); } catch (e) { location.reload(); }
    if (typeof window.paintDatesNow === 'function') window.paintDatesNow();
    setTimeout(schedule, 60);
    setTimeout(schedule, 400);
  }

  window.LANG = {
    refresh: () => { try { sweep(); } catch (e) { window.__i18nErr = String(e && e.message || e); } },
    get: () => lang,
    isEn: () => lang === 'en',
    set,
    toggle: () => set(lang === 'en' ? 'ar' : 'en'),
    t,
    n2e
  };
  window.t = t;

  document.addEventListener('DOMContentLoaded', () => {
    applyDom();
    const btn = document.getElementById('lang-toggle');
    if (btn) btn.addEventListener('click', () => window.LANG.toggle());
    new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true, characterData: true });
    if (lang === 'en') schedule();
  });
})();
