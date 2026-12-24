/* ---------- راديو: إذاعات القرآن الكريم والقرّاء والبث الديني ----------
   كل الروابط اتفحصت واحد واحد قبل النشر: https + بترجّع صوت فعلي.
   مفيش أي تشغيل تلقائي: الصوت بيبدأ بضغطة من المستخدم بس. */
(function () {
  'use strict';
  var DATA = {"official": [{"n": "إذاعة القرآن الكريم من القاهرة", "c": "مصر", "u": "https://radio.xecod.com/station/quran-cairo"}, {"n": "إذاعة القرآن الكريم — الكويت", "c": "الكويت", "u": "https://radio.mp3islam.com/listen/quran_radio/radio.mp3"}, {"n": "إذاعة القرآن الكريم — الشارقة", "c": "الإمارات", "u": "https://l3.itworkscdn.net/smcquranlive/quranradiolive/icecast.audio"}, {"n": "إذاعة ترتيل", "c": "السعودية", "u": "https://radio.trtel.vip/"}, {"n": "قرآن راديو ٩٣.٣", "c": "لبنان", "u": "https://audio.osina.cloud:7987/stream"}, {"n": "آيات القرآن", "c": "لبنان", "u": "https://stream.zeno.fm/1fatuk10fkhvv"}, {"n": "إذاعة طريق الارتقاء", "c": "لبنان", "u": "https://streams.radio.co/s8c9468a81/listen"}, {"n": "إذاعة المنير ٩٤.٥ — طرابلس", "c": "ليبيا", "u": "https://live.munir.ly/proxy/almunirtip/stream"}, {"n": "إذاعة المنير — بنغازي", "c": "ليبيا", "u": "https://live.munir.ly/proxy/almunir/stream"}, {"n": "الحسنى قرآن راديو", "c": "جنوب أفريقيا", "u": "https://stream.zeno.fm/pyc8kax6f2zuv"}, {"n": "نور القرآن", "c": "نيوزيلندا", "u": "https://nooralquran.org.nz/noor.aac"}, {"n": "تعليم القرآن", "c": "أفغانستان", "u": "https://radio.hewadict.com/proxy/quranradio?mp=/stream"}, {"n": "تعليم الإسلام", "c": "أفغانستان", "u": "https://radio.hewadict.com/proxy/tislamradio?mp=/stream"}, {"n": "Quran for the Soul", "c": "أمريكا", "u": "https://islamicbulletin.site:8102/stream"}, {"n": "Radio Dawn 107.6", "c": "بريطانيا", "u": "https://radiodawn.radioca.st/stream"}, {"n": "Inspire FM", "c": "بريطانيا", "u": "https://listen-inspirefm.sharp-stream.com/inspirefm.mp3"}, {"n": "Radio Imaan", "c": "بريطانيا", "u": "https://streaming.radio.co/sdc1941ff2/low"}, {"n": "Taiyabah Masjid", "c": "بريطانيا", "u": "https://taiyabahmbolton.radioca.st/stream"}, {"n": "Radio Al Ansaar", "c": "جنوب أفريقيا", "u": "https://edge.iono.fm/xice/467_high.aac"}, {"n": "Salaam Media", "c": "جنوب أفريقيا", "u": "https://iceant.antfarm.co.za/Salaam"}, {"n": "Radio Islam Malawi", "c": "مالاوي", "u": "https://s5.radio.co/s7b138c0fa/listen"}, {"n": "إذاعة البيان", "c": "ساحل العاج", "u": "https://stream.zeno.fm/0t1c5kna90duv"}, {"n": "Pendimi", "c": "ألبانيا", "u": "https://www.rtvpendimi.com:8020/stream"}, {"n": "Turath Mazloum", "c": "أستراليا", "u": "https://stream.tafaseer.net/english.mp3"}, {"n": "دامو لوماجانج", "c": "إندونيسيا", "u": "https://stream.radiodakwahmustofa.com:8724/damu"}, {"n": "Mekke FM", "c": "تركيا", "u": "https://radyodinle.cansuyufm.com/17175/stream;"}, {"n": "İhya FM", "c": "تركيا", "u": "https://radyo.yayin.com.tr:2727/stream"}], "reciters": [{"n": "إبراهيم الأخضر", "c": "", "u": "https://backup.qurango.net/radio/ibrahim_alakdar"}, {"n": "شيخ أبو بكر الشاطري", "c": "", "u": "https://backup.qurango.net/radio/shaik_abu_bakr_al_shatri"}, {"n": "أحمد العجمي", "c": "", "u": "https://backup.qurango.net/radio/ahmad_alajmy"}, {"n": "أحمد الحواشي", "c": "", "u": "https://backup.qurango.net/radio/ahmad_alhawashi"}, {"n": "أحمد صابر", "c": "", "u": "https://backup.qurango.net/radio/ahmad_saber"}, {"n": "أحمد نعينع", "c": "", "u": "https://backup.qurango.net/radio/ahmad_nauina"}, {"n": "أكرم العلاقمي", "c": "", "u": "https://backup.qurango.net/radio/akram_alalaqmi"}, {"n": "إدريس أبكر", "c": "", "u": "https://backup.qurango.net/radio/idrees_abkr"}, {"n": "الزين محمد أحمد", "c": "", "u": "https://backup.qurango.net/radio/alzain_mohammad_ahmad"}, {"n": "القارئ ياسين", "c": "", "u": "https://backup.qurango.net/radio/alqaria_yassen"}, {"n": "العيون الكوشي", "c": "", "u": "https://backup.qurango.net/radio/aloyoon_alkoshi"}, {"n": "توفيق الصايغ", "c": "", "u": "https://backup.qurango.net/radio/tawfeeq_assayegh"}, {"n": "جمال شاكر عبدالله", "c": "", "u": "https://backup.qurango.net/radio/jamal_shaker_abdullah"}, {"n": "خالد القحطاني", "c": "", "u": "https://backup.qurango.net/radio/khaled_alqahtani"}, {"n": "خالد عبدالكافي", "c": "", "u": "https://backup.qurango.net/radio/khalid_abdulkafi"}, {"n": "خليفة الطنيجي", "c": "", "u": "https://backup.qurango.net/radio/khalifa_altunaiji"}, {"n": "سعد الغامدي", "c": "", "u": "https://backup.qurango.net/radio/saad_alghamdi"}, {"n": "سعود الشريم", "c": "", "u": "https://backup.qurango.net/radio/saud_alshuraim"}, {"n": "سهل ياسين", "c": "", "u": "https://backup.qurango.net/radio/sahl_yassin"}, {"n": "زكي داغستاني", "c": "", "u": "https://backup.qurango.net/radio/zaki_daghistani"}, {"n": "سيد رمضان", "c": "", "u": "https://backup.qurango.net/radio/sayeed_ramadan"}, {"n": "شيرزاد عبدالرحمن طاهر", "c": "", "u": "https://backup.qurango.net/radio/shirazad_taher"}, {"n": "صابر عبدالحكم", "c": "", "u": "https://backup.qurango.net/radio/saber_abdulhakm"}, {"n": "صلاح البدير", "c": "", "u": "https://backup.qurango.net/radio/salah_albudair"}, {"n": "صلاح الهاشم", "c": "", "u": "https://backup.qurango.net/radio/salah_alhashim"}, {"n": "صلاح بو خاطر", "c": "", "u": "https://backup.qurango.net/radio/slaah_bukhatir"}, {"n": "عادل ريان", "c": "", "u": "https://backup.qurango.net/radio/adel_ryyan"}, {"n": "عبدالبارئ الثبيتي", "c": "", "u": "https://backup.qurango.net/radio/abdelbari_altoubayti"}, {"n": "عبدالبارئ محمد", "c": "", "u": "https://backup.qurango.net/radio/abdulbari_mohammad"}, {"n": "عبدالباسط عبدالصمد", "c": "", "u": "https://backup.qurango.net/radio/abdulbasit_abdulsamad_mojawwad"}, {"n": "عبدالرحمن السديس", "c": "", "u": "https://backup.qurango.net/radio/abdulrahman_alsudaes"}, {"n": "عبدالعزيز الأحمد", "c": "", "u": "https://backup.qurango.net/radio/abdul_aziz_alahmad"}, {"n": "عبدالله المطرود", "c": "", "u": "https://backup.qurango.net/radio/abdullah_almattrod"}, {"n": "عبدالله بصفر", "c": "", "u": "https://backup.qurango.net/radio/abdullah_basfer"}, {"n": "عبدالله خياط", "c": "", "u": "https://backup.qurango.net/radio/abdullah_khayyat"}, {"n": "عبدالله عواد الجهني", "c": "", "u": "https://backup.qurango.net/radio/abdullah_aljohany"}, {"n": "عبدالرشيد صوفي", "c": "", "u": "https://backup.qurango.net/radio/abdulrasheed_soufi_khalaf"}, {"n": "عبدالمحسن الحارثي", "c": "", "u": "https://backup.qurango.net/radio/abdulmohsin_alharthy"}, {"n": "عبدالمحسن القاسم", "c": "", "u": "https://backup.qurango.net/radio/abdulmohsen_alqasim"}, {"n": "عبدالمحسن العبيكان", "c": "", "u": "https://backup.qurango.net/radio/abdulmohsin_alobaikan"}, {"n": "عبدالهادي أحمد كناكري", "c": "", "u": "https://backup.qurango.net/radio/abdulhadi_kanakeri"}, {"n": "عبدالودود حنيف", "c": "", "u": "https://backup.qurango.net/radio/abdulwadood_haneef"}, {"n": "علي بن عبدالرحمن الحذيفي", "c": "", "u": "https://backup.qurango.net/radio/ali_alhuthaifi"}, {"n": "علي الحذيفي", "c": "", "u": "https://backup.qurango.net/radio/ali_alhuthaifi_qalon"}, {"n": "علي جابر", "c": "", "u": "https://backup.qurango.net/radio/ali_jaber"}, {"n": "علي حجاج السويسي", "c": "", "u": "https://backup.qurango.net/radio/ali_hajjaj_alsouasi"}, {"n": "عماد زهير حافظ", "c": "", "u": "https://backup.qurango.net/radio/emad_hafez"}, {"n": "عمر القزابري", "c": "", "u": "https://backup.qurango.net/radio/omar_alqazabri"}, {"n": "فارس عباد", "c": "", "u": "https://backup.qurango.net/radio/fares_abbad"}, {"n": "ناصر القطامي", "c": "", "u": "https://backup.qurango.net/radio/nasser_alqatami"}, {"n": "نبيل الرفاعي", "c": "", "u": "https://backup.qurango.net/radio/nabil_al_rifay"}, {"n": "نعمة الحسان", "c": "", "u": "https://backup.qurango.net/radio/neamah_alhassan"}, {"n": "هاني الرفاعي", "c": "", "u": "https://backup.qurango.net/radio/hani_arrifai"}, {"n": "وليد النائحي", "c": "", "u": "https://backup.qurango.net/radio/waleed_alnaehi"}, {"n": "ياسر الدوسري", "c": "", "u": "https://backup.qurango.net/radio/yasser_aldosari"}, {"n": "ياسر القرشي", "c": "", "u": "https://backup.qurango.net/radio/yasser_alqurashi"}, {"n": "ياسر المزروعي", "c": "", "u": "https://backup.qurango.net/radio/yasser_almazroyee"}, {"n": "يحيى حوا", "c": "", "u": "https://backup.qurango.net/radio/yahya_hawwa"}, {"n": "يوسف الشويعي", "c": "", "u": "https://backup.qurango.net/radio/yousef_alshoaey"}, {"n": "ماهر المعيقلي", "c": "", "u": "https://backup.qurango.net/radio/maher"}, {"n": "محمد الطبلاوي", "c": "", "u": "https://backup.qurango.net/radio/mohammad_altablaway"}, {"n": "محمد اللحيدان", "c": "", "u": "https://backup.qurango.net/radio/mohammed_allohaidan"}, {"n": "محمد أيوب", "c": "", "u": "https://backup.qurango.net/radio/mohammed_ayyub"}, {"n": "محمد صالح عالم شاه", "c": "", "u": "https://backup.qurango.net/radio/mohammad_saleh_alim_shah"}, {"n": "محمد جبريل", "c": "", "u": "https://backup.qurango.net/radio/mohammed_jibreel"}, {"n": "محمد صديق المنشاوي", "c": "", "u": "https://backup.qurango.net/radio/mohammed_siddiq_alminshawi"}, {"n": "محمد عبدالكريم", "c": "", "u": "https://backup.qurango.net/radio/mohammad_abdullkarem"}, {"n": "محمد عبدالحكيم سعيد العبدالله", "c": "", "u": "https://backup.qurango.net/radio/mohammad_alabdullah_albizi"}, {"n": "محمود خليل الحصري", "c": "", "u": "https://backup.qurango.net/radio/mahmoud_khalil_alhussary"}, {"n": "محمود علي البنا", "c": "", "u": "https://backup.qurango.net/radio/mahmoud_ali__albanna"}, {"n": "مشاري العفاسي", "c": "", "u": "https://backup.qurango.net/radio/mishary_alafasi"}, {"n": "مصطفى إسماعيل", "c": "", "u": "https://backup.qurango.net/radio/mustafa_ismail"}, {"n": "مصطفى اللاهوني", "c": "", "u": "https://backup.qurango.net/radio/mustafa_allahoni"}, {"n": "مصطفى رعد العزاوي", "c": "", "u": "https://backup.qurango.net/radio/mustafa_raad_alazawy"}, {"n": "مفتاح السلطني", "c": "", "u": "https://backup.qurango.net/radio/muftah_alsaltany_aldori_an_abi_amr"}, {"n": "ماهر شخاشيرو", "c": "", "u": "https://backup.qurango.net/radio/maher_shakhashero"}, {"n": "محمود الشيمي", "c": "", "u": "https://backup.qurango.net/radio/mahmood_alsheimy"}, {"n": "خالد المهنا", "c": "", "u": "https://backup.qurango.net/radio/khalid_almohana"}, {"n": "عادل الكلباني", "c": "", "u": "https://backup.qurango.net/radio/adel_alkhalbany"}, {"n": "موسى بلال", "c": "", "u": "https://backup.qurango.net/radio/mousa_bilal"}, {"n": "حاتم فريد الواعر", "c": "", "u": "https://backup.qurango.net/radio/hatem_fareed_alwaer"}, {"n": "محمود الرفاعي", "c": "", "u": "https://backup.qurango.net/radio/mahmood_al_rifai"}, {"n": "ابراهيم الدوسري", "c": "", "u": "https://backup.qurango.net/radio/ibrahim_aldosari"}, {"n": "جمعان العصيمي", "c": "", "u": "https://backup.qurango.net/radio/jamaan_alosaimi"}, {"n": "يوسف بن نوح أحمد", "c": "", "u": "https://backup.qurango.net/radio/yousef_bin_noah_ahmad"}, {"n": "معيض الحارثي", "c": "", "u": "https://backup.qurango.net/radio/moeedh_alharthi"}, {"n": "محمد رشاد الشريف", "c": "", "u": "https://backup.qurango.net/radio/mohammad_rashad_alshareef"}, {"n": "أحمد خضر الطرابلسي", "c": "", "u": "https://backup.qurango.net/radio/ahmad_khader_altarabulsi"}, {"n": "أحمد الطرابلسي", "c": "", "u": "https://backup.qurango.net/radio/ahmed_altrabulsi"}, {"n": "عبدالله الكندري", "c": "", "u": "https://backup.qurango.net/radio/abdullah_alkandari"}, {"n": "أحمد عامر", "c": "", "u": "https://backup.qurango.net/radio/ahmed_amer"}, {"n": "محمد عثمان خان", "c": "", "u": "https://backup.qurango.net/radio/mohammed_osman_khan"}, {"n": "الدوكالي محمد العالم", "c": "", "u": "https://backup.qurango.net/radio/addokali_mohammad_alalim"}, {"n": "الفاتح محمد الزبير", "c": "", "u": "https://backup.qurango.net/radio/alfateh_alzubair"}, {"n": "طارق عبدالغني دعوب", "c": "", "u": "https://backup.qurango.net/radio/tareq_abdulgani_daawob"}, {"n": "العامة - متنوعة لمختلف القراء", "c": "", "u": "https://backup.qurango.net/radio/mix"}, {"n": "تلاوات خاشعة-", "c": "", "u": "https://backup.qurango.net/radio/salma"}, {"n": "تكبيرات العيد", "c": "", "u": "https://backup.qurango.net/radio/eid"}, {"n": "عبدالرحمن الماجد", "c": "", "u": "https://backup.qurango.net/radio/abdulrahman_almajed"}, {"n": "الفتاوى العامة", "c": "", "u": "https://backup.qurango.net/radio/fatwa"}, {"n": "الرقية الشرعية", "c": "", "u": "https://backup.qurango.net/radio/roqiah"}, {"n": "سورة البقرة - لعدد من القراء---", "c": "", "u": "https://backup.qurango.net/radio/albaqarah"}, {"n": "تفسير القران الكريم--", "c": "", "u": "https://backup.qurango.net/radio/tafseer"}, {"n": "خالد الجليل", "c": "", "u": "https://backup.qurango.net/radio/khalid_aljileel"}, {"n": "ناصر الماجد", "c": "", "u": "https://backup.qurango.net/radio/nasser_almajed"}, {"n": "هيثم الجدعاني", "c": "", "u": "https://backup.qurango.net/radio/hitham_aljadani"}, {"n": "أحمد خليل شاهين", "c": "", "u": "https://backup.qurango.net/radio/ahmad_shaheen"}, {"n": "عبدالله الموسى", "c": "", "u": "https://backup.qurango.net/radio/abdullah_almousa"}, {"n": "عبدالله الخلف", "c": "", "u": "https://backup.qurango.net/radio/abdullah_alkhalaf"}, {"n": "تراتيل قصيرة متميزة-", "c": "", "u": "https://backup.qurango.net/radio/tarateel"}, {"n": "ماجد الزامل", "c": "", "u": "https://backup.qurango.net/radio/majed_alzamel"}, {"n": "بندر بليلة", "c": "", "u": "https://backup.qurango.net/radio/bandar_balilah"}, {"n": "ناصر العصفور", "c": "", "u": "https://backup.qurango.net/radio/nasser_alosfor"}, {"n": "محمد أيوب - قراءة مميزة-", "c": "", "u": "https://backup.qurango.net/radio/ayyoub2"}, {"n": "أحمد ديبان", "c": "", "u": "https://backup.qurango.net/radio/ahmad_deban"}, {"n": "أذاعة محمد أبوسنينة", "c": "", "u": "https://backup.qurango.net/radio/sneineh"}, {"n": "محمد الأمين قنيوة", "c": "", "u": "https://backup.qurango.net/radio/qeniwa"}, {"n": "عبدالرحمن الشحات", "c": "", "u": "https://backup.qurango.net/radio/a_alshahhat"}, {"n": "عبدالعزيز سحيم", "c": "", "u": "https://backup.qurango.net/radio/a_sheim"}, {"n": "آيات السكينة", "c": "", "u": "https://backup.qurango.net/radio/sakeenah"}, {"n": "صور من حياة الصحابة والتابعين رضوان الله عليهم---", "c": "", "u": "https://backup.qurango.net/radio/sahabah"}, {"n": "المختصر في تفسير القرآن الكريم", "c": "", "u": "https://backup.qurango.net/radio/mukhtasartafsir"}, {"n": "أذكار الصباح", "c": "", "u": "https://backup.qurango.net/radio/athkar_sabah"}, {"n": "أذكار المساء", "c": "", "u": "https://backup.qurango.net/radio/athkar_masa"}, {"n": "في ظلال السيرة النبوية - 400 حلقة عن سيرة نبينا محمد صلى الله عليه وسلم", "c": "", "u": "https://backup.qurango.net/radio/fi_zilal_alsiyra"}, {"n": "المختصر في السيرة النبوية", "c": "", "u": "https://backup.qurango.net/radio/almukhtasar_fi_alsiyra"}, {"n": "كتاب الاختيارات الفقهية في مسائل العبادات والمعاملات", "c": "", "u": "https://backup.qurango.net/radio/alaikhtiarat_alfiqhayh_bin_baz"}, {"n": "تفسير القران الكريم-الخلاصة من تفسير الطبري", "c": "", "u": "https://backup.qurango.net/radio/tabri"}, {"n": "صالح الهبدان", "c": "", "u": "https://backup.qurango.net/radio/saleh_alhabdan"}, {"n": "ترجمة معاني القرآن باللغة الأوردية - عبدالباسط عبدالصمد", "c": "", "u": "https://backup.qurango.net/radio/translation_quran_urdu_basit"}, {"n": "ترجمة معاني القرآن باللغة الأسبانية", "c": "", "u": "https://backup.qurango.net/radio/translation_quran_spanish_afs"}, {"n": "ترجمة معاني القرآن باللغة الألبانية", "c": "", "u": "https://backup.qurango.net/radio/translation_quran_albanian"}, {"n": "ترجمة معاني القرآن باللغة الألمانية", "c": "", "u": "https://backup.qurango.net/radio/translation_quran_german"}, {"n": "ترجمة معاني القرآن باللغة الأمازيغية", "c": "", "u": "https://backup.qurango.net/radio/translation_quran_tamazight"}, {"n": "ترجمة معاني القرآن باللغة الأوردية", "c": "", "u": "https://backup.qurango.net/radio/translation_quran_urdu_sds_shur"}, {"n": "ترجمة معاني القرآن باللغة الإنجليزية", "c": "", "u": "https://backup.qurango.net/radio/translation_quran_english_basit"}, {"n": "ترجمة معاني القرآن باللغة الإنجليزية -ترجمة والك-", "c": "", "u": "https://backup.qurango.net/radio/translation_quran_english_walk_basit"}, {"n": "ترجمة معاني القرآن باللغة البرتغالية", "c": "", "u": "https://backup.qurango.net/radio/translation_quran_portuguese"}, {"n": "ترجمة معاني القرآن باللغة البوسنية", "c": "", "u": "https://backup.qurango.net/radio/translation_quran_bosnia"}, {"n": "ترجمة معاني القرآن باللغة التركية", "c": "", "u": "https://backup.qurango.net/radio/translation_quran_turkish"}, {"n": "ترجمة معاني القرآن باللغة الروسية", "c": "", "u": "https://backup.qurango.net/radio/translation_quran_Russia"}, {"n": "ترجمة معاني القرآن باللغة الصينية", "c": "", "u": "https://backup.qurango.net/radio/translation_quran_chinese"}, {"n": "ترجمة معاني القرآن باللغة الفارسية", "c": "", "u": "https://backup.qurango.net/radio/translation_quran_farsi"}, {"n": "ترجمة معاني القرآن باللغة الفرنسية", "c": "", "u": "https://backup.qurango.net/radio/translation_quran_french"}, {"n": "ترجمة معاني القرآن باللغة الكردية", "c": "", "u": "https://backup.qurango.net/radio/translation_quran_kurdish"}, {"n": "ترجمة معاني القرآن باللغة المجرية", "c": "", "u": "https://backup.qurango.net/radio/translation_quran_hungarian"}, {"n": "ترجمة معاني القرآن باللغة اليونانية", "c": "", "u": "https://backup.qurango.net/radio/translation_quran_greek"}, {"n": "سورة الملك", "c": "", "u": "https://backup.qurango.net/radio/Surah_Al-Mulk"}, {"n": "فضل شهر رمضان", "c": "", "u": "https://backup.qurango.net/radio/ramadan"}, {"n": "ترجمة معاني القرآن باللغة الهوسا", "c": "", "u": "https://backup.qurango.net/radio/Translation_Quran_Hausa"}, {"n": "صحيح مسلم", "c": "", "u": "https://backup.qurango.net/radio/saheh-muslim"}, {"n": "صحيح البخاري", "c": "", "u": "https://backup.qurango.net/radio/saheh-bokharee"}, {"n": "***قصص الأنبياء***", "c": "", "u": "https://backup.qurango.net/radio/alanbiya"}, {"n": "رياض الصالحين", "c": "", "u": "https://backup.qurango.net/radio/riyad"}, {"n": "عبدالله البعيجان", "c": "", "u": "https://backup.qurango.net/radio/buajan"}, {"n": "أحمد طالب بن حميد", "c": "", "u": "https://backup.qurango.net/radio/a_binhameed"}, {"n": "تفسير غريب القرآن", "c": "", "u": "https://backup.qurango.net/radio/gareeb-quran"}, {"n": "بدر التركي", "c": "", "u": "https://backup.qurango.net/radio/bader"}, {"n": "هزاع البلوشي", "c": "", "u": "https://backup.qurango.net/radio/hazza"}, {"n": "الشمائل المحمدية", "c": "", "u": "https://backup.qurango.net/radio/shmaeel"}, {"n": "نورين محمد صديق", "c": "", "u": "https://backup.qurango.net/radio/nourin_siddig"}, {"n": "المختصر في تفسير القرآن الكريم باللغة الفلبينية", "c": "", "u": "https://backup.qurango.net/radio/mokhtasr-filipino"}], "more": [{"n": "الأربعون النووية", "c": "الكويت", "u": "https://serverkw.quran-uni.com:8302/;"}, {"n": "الأدب المفرد", "c": "الكويت", "u": "https://serverkw.quran-uni.com:8366/;"}, {"n": "المصحف المعلّم — المنشاوي", "c": "الكويت", "u": "https://serverkw.quran-uni.com:8242/;"}, {"n": "المصحف المعلّم بالإنجليزية", "c": "الكويت", "u": "https://serverkw.quran-uni.com:8092/;"}, {"n": "المصحف المعلّم بالفرنسية", "c": "الكويت", "u": "https://serverkw.quran-uni.com:8094/;"}, {"n": "المصحف المعلّم بالإسبانية", "c": "الكويت", "u": "https://serverkw.quran-uni.com:8098/;"}, {"n": "الرقية الشرعية", "c": "مصر", "u": "https://radio.xecod.com/station/roqya"}]};

  var audio = null;
  var current = null;   /* {n, c, u, el} */
  var bar = null;

  function el2(tag, cls, txt) {
    var d = document.createElement(tag);
    if (cls) d.className = cls;
    if (txt !== undefined) d.textContent = txt;
    return d;
  }
  function norm(s) {
    return String(s || '')
      .replace(/[\u064B-\u0652\u0670]/g, '')
      .replace(/[\u0622\u0623\u0625\u0627]/g, 'ا')
      .replace(/\u0649/g, 'ي').replace(/\u0629/g, 'ه')
      .toLowerCase();
  }

  var ICON_PLAY = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5-11-6.5Z"/></svg>';
  var ICON_PAUSE = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="7" y="5" width="3.6" height="14" rx="1.2"/><rect x="13.4" y="5" width="3.6" height="14" rx="1.2"/></svg>';
  var ICON_STOP = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6.5" y="6.5" width="11" height="11" rx="2"/></svg>';
  var ICON_CLOSE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';

  function ensureAudio() {
    if (audio) return audio;
    audio = document.createElement('audio');
    audio.id = 'radio-audio';
    audio.preload = 'none';
    audio.setAttribute('playsinline', '');
    audio.addEventListener('playing', function () {
      setState('playing');
      if ('mediaSession' in navigator && current) {
        try {
          navigator.mediaSession.metadata = new window.MediaMetadata({
            title: current.n,
            artist: 'مشكاة · راديو',
            album: current.c || 'بث مباشر'
          });
          navigator.mediaSession.playbackState = 'playing';
        } catch (e) {}
      }
    });
    audio.addEventListener('pause', function () { setState('paused'); });
    audio.addEventListener('waiting', function () { setState('loading'); });
    audio.addEventListener('error', function () { setState('error'); });
    document.body.appendChild(audio);
    return audio;
  }

  function stopOthers() {
    document.querySelectorAll('audio').forEach(function (a) {
      if (a !== audio && !a.paused) { try { a.pause(); } catch (e) {} }
    });
    var pb = document.getElementById('p-toggle');
    if (pb && pb.getAttribute('aria-label') === 'إيقاف') { try { pb.click(); } catch (e) {} }
  }

  function setState(state) {
    if (!bar) return;
    bar.classList.toggle('is-playing', state === 'playing');
    bar.classList.toggle('is-loading', state === 'loading');
    bar.classList.toggle('is-error', state === 'error');
    var btn = bar.querySelector('.rd-bar-btn');
    if (btn) btn.innerHTML = state === 'playing' ? ICON_PAUSE : ICON_PLAY;
    var st = bar.querySelector('.rd-bar-state');
    if (st) st.textContent = state === 'playing' ? 'شغّال' : (state === 'loading' ? 'بيحمّل' : (state === 'error' ? 'مش شغّال' : 'موقوف'));
    document.querySelectorAll('.rd-card').forEach(function (c) {
      c.classList.toggle('is-on', state === 'playing' && current && c.getAttribute('data-u') === current.u);
    });
  }

  function showBar(st) {
    if (!bar) {
      bar = el2('div', 'rd-bar');
      bar.id = 'radio-bar';
      var btn = el2('button', 'rd-bar-btn');
      btn.type = 'button';
      btn.setAttribute('aria-label', 'تشغيل / إيقاف');
      btn.innerHTML = ICON_PLAY;
      btn.addEventListener('click', toggle);
      var mid = el2('div', 'rd-bar-mid');
      var nm = el2('span', 'rd-bar-name');
      var stt = el2('span', 'rd-bar-state', 'موقوف');
      mid.append(nm, stt);
      var live = el2('span', 'rd-bar-live', 'بث مباشر');
      var close = el2('button', 'rd-bar-close');
      close.type = 'button';
      close.setAttribute('aria-label', 'إغلاق الراديو');
      close.innerHTML = ICON_CLOSE;
      close.addEventListener('click', closeRadio);
      bar.append(btn, mid, live, close);
      document.body.appendChild(bar);
    }
    bar.querySelector('.rd-bar-name').textContent = st.n + (st.c ? ' · ' + st.c : '');
    bar.hidden = false;
    document.body.classList.add('has-radio');
  }

  function toggle() {
    if (!audio || !current) return;
    if (audio.paused) { audio.play().catch(function () { setState('error'); }); setState('loading'); }
    else audio.pause();
  }

  function closeRadio() {
    if (audio) { try { audio.pause(); audio.removeAttribute('src'); audio.load(); } catch (e) {} }
    current = null;
    if (bar) bar.hidden = true;
    document.body.classList.remove('has-radio');
    document.querySelectorAll('.rd-card.is-on').forEach(function (c) { c.classList.remove('is-on'); });
    if ('mediaSession' in navigator) { try { navigator.mediaSession.playbackState = 'none'; } catch (e) {} }
  }

  function play(st, cardEl) {
    ensureAudio();
    if (current && current.u === st.u && audio && !audio.paused) { audio.pause(); return; }
    if (current && current.u === st.u && audio && audio.paused && audio.src) { toggle(); return; }
    current = { n: st.n, c: st.c, u: st.u, el: cardEl };
    stopOthers();
    audio.src = st.u;
    audio.load();
    setState('loading');
    showBar(st);
    audio.play().then(function () { setState('playing'); }).catch(function () { setState('error'); });
  }

  function card(st) {
    var b = el2('button', 'rd-card');
    b.type = 'button';
    b.setAttribute('data-u', st.u);
    var ic = el2('span', 'rd-card-ic');
    ic.innerHTML = ICON_PLAY;
    var nm = el2('span', 'rd-card-name', st.n);
    var sub = el2('span', 'rd-card-sub', st.c || 'بث مباشر');
    b.append(ic, nm, sub);
    b.addEventListener('click', function () { play(st, b); });
    return b;
  }

  function group(title, list, host) {
    if (!list || !list.length) return;
    var box = el2('section', 'rd-group');
    var h = el2('h2', 'rd-h', title);
    var n = el2('span', 'rd-count', String(list.length));
    h.appendChild(n);
    box.appendChild(h);
    var g = el2('div', 'rd-grid');
    list.forEach(function (st) { g.appendChild(card(st)); });
    box.appendChild(g);
    host.appendChild(box);
  }

  function renderRadio() {
    var app = document.getElementById('app');
    var page = el2('div', 'page radio-page');
    var back = el2('a', 'back', '→ الرئيسية');
    back.href = '#/';
    page.appendChild(back);

    var head = el2('div', 'rd-head');
    head.appendChild(el2('h1', null, 'راديو'));
    var total = (DATA.official || []).length + (DATA.reciters || []).length + (DATA.more || []).length;
    head.appendChild(el2('p', 'sec-sub', 'إذاعات القرآن الكريم والقرّاء والبث الديني — ' + total + ' إذاعة'));
    page.appendChild(head);

    var search = el2('div', 'rd-search');
    var inp = el2('input', 'rd-input');
    inp.type = 'search';
    inp.placeholder = 'دوّر على إذاعة أو قارئ…';
    inp.setAttribute('aria-label', 'بحث في الإذاعات');
    search.appendChild(inp);
    page.appendChild(search);

    var host = el2('div', 'rd-groups');
    page.appendChild(host);

    var all = [].concat(DATA.official || [], DATA.reciters || [], DATA.more || []);
    function draw(q) {
      host.replaceChildren();
      var nq = norm(q);
      var f = function (arr) {
        if (!nq) return arr;
        return (arr || []).filter(function (s) { return norm(s.n).indexOf(nq) > -1 || norm(s.c).indexOf(nq) > -1; });
      };
      var o = f(DATA.official), r = f(DATA.reciters), m = f(DATA.more);
      group('إذاعات قرآنية من العالم', o, host);
      group('إذاعات القرّاء', r, host);
      group('متون وبرامج دينية', m, host);
      if (!o.length && !r.length && !m.length) host.appendChild(el2('p', 'notice', 'مفيش إذاعة بالاسم ده. جرّب اسم تاني.'));
    }
    inp.addEventListener('input', function () { draw(inp.value); });
    draw('');

    if (current) showBar(current);
    app.replaceChildren(page);
    window.scrollTo({ top: 0 });
  }

  window.renderRadio = renderRadio;
})();
