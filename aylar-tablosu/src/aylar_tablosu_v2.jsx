import { useState } from "react";

const detaylar = {
  "Tevbe 36 - Toplam Sayısı": {
    arapca: "إِنَّ عِدَّةَ الشُّهُورِ عِندَ اللَّهِ اثْنَا عَشَرَ شَهْرًا فِي كِتَابِ اللَّهِ",
    transkript: "inne iddeteş-şühuri indallahi isnaa aşere şehren fii kitabillah",
    kelimeler: [
      { arapca: "عِدَّةَ", transkript: "iddet", kok: "ع-د-د", mana: "Sayı, hesaplanan miktar, dönem" },
      { arapca: "الشُّهُورِ", transkript: "eş-şühur", kok: "ش-ه-ر", mana: "Görünür, bilinen dönemler — şehrlerin çoğulu" },
      { arapca: "اثْنَا عَشَرَ", transkript: "isnaa aşere", kok: "—", mana: "On iki" },
      { arapca: "شَهْرًا", transkript: "şehren", kok: "ش-ه-ر", mana: "Görünür, bilinen dönem" },
      { arapca: "كِتَابِ اللَّهِ", transkript: "kitabillah", kok: "ك-ت-ب", mana: "Yazılmış, sabitlenmiş — Allah'ın kitabı" },
    ],
  },
  "Tevbe 36 - Bağlı Olduğu Yasa": {
    arapca: "يَوْمَ خَلَقَ السَّمَاوَاتِ وَالْأَرْضَ",
    transkript: "yevme halaqas-semavati vel-ard",
    kelimeler: [
      { arapca: "يَوْمَ", transkript: "yevme", kok: "ي-و-م", mana: "Gün, zaman" },
      { arapca: "خَلَقَ", transkript: "halaka", kok: "خ-ل-ق", mana: "Yarattı, var etti" },
      { arapca: "السَّمَاوَاتِ", transkript: "es-semavat", kok: "س-م-و", mana: "Yükselen, yukarı olan — gökler" },
      { arapca: "الْأَرْضَ", transkript: "el-ard", kok: "أ-ر-ض", mana: "Yeryüzü, toprak" },
    ],
  },
  "Tevbe 36 - Dinin Niteliği": {
    arapca: "ذَٰلِكَ الدِّينُ الْقَيِّمُ",
    transkript: "zalikel-diynül-kayyim",
    kelimeler: [
      { arapca: "الدِّينُ", transkript: "ed-din", kok: "د-ي-ن", mana: "Borç, karşılık, yasa, hüküm" },
      { arapca: "الْقَيِّمُ", transkript: "el-kayyim", kok: "ق-و-م", mana: "Ayakta duran, doğru, sağlam, değişmez" },
    ],
  },
  "Tevbe 36 - Kendine Zulüm": {
    arapca: "فَلَا تَظْلِمُوا فِيهِنَّ أَنفُسَكُمْ",
    transkript: "felaa tazlimuu fiihinne enfüseküm",
    kelimeler: [
      { arapca: "تَظْلِمُوا", transkript: "tazlimu", kok: "ظ-ل-م", mana: "Zulmetmek, karanlık, haksızlık, yerinden etmek" },
      { arapca: "فِيهِنَّ", transkript: "fiihinne", kok: "—", mana: "Onlarda — haram aylarda" },
      { arapca: "أَنفُسَكُمْ", transkript: "enfüseküm", kok: "ن-ف-س", mana: "Nefisleriniz, kendiniz, canlarınız" },
    ],
  },
  "Bakara 189 - Ölçüm Aracı": {
    arapca: "يَسْأَلُونَكَ عَنِ الْأَهِلَّةِ قُلْ هِيَ مَوَاقِيتُ لِلنَّاسِ وَالْحَجِّ",
    transkript: "yes'elunek anil-ehilleti qul hiye mevaaqiytü lin-nasi vel-hacc",
    kelimeler: [
      { arapca: "الْأَهِلَّةِ", transkript: "el-ehille", kok: "ه-ل-ل", mana: "Görünmek, parlamak — yeni doğan hilaller. Tekili: hilal" },
      { arapca: "مَوَاقِيتُ", transkript: "mevakit", kok: "و-ق-ت", mana: "Belirlenmiş zaman dilimleri, vakitler. Tekili: mikat" },
      { arapca: "الْحَجِّ", transkript: "el-hacc", kok: "ح-ج-ج", mana: "Delil, kastedilen yer, yönelmek — hac" },
    ],
  },
  "Maide 96 - Kara Saydı": {
    arapca: "وَحُرِّمَ عَلَيْكُمْ صَيْدُ الْبَرِّ مَا دُمْتُمْ حُرُمًا",
    transkript: "ve hurrime aleyküm saydül-berri maa dümtüm hurümen",
    kelimeler: [
      { arapca: "حُرِّمَ", transkript: "hurrime", kok: "ح-ر-م", mana: "Haram kılındı — edilgen. Dışarıdan yasaklandı" },
      { arapca: "صَيْدُ", transkript: "saydu", kok: "ص-ي-د", mana: "Avlamak, tutmak, yakalamak — av, avlanan canlı" },
      { arapca: "الْبَرِّ", transkript: "el-berr", kok: "ب-ر-ر", mana: "Genişlik, açıklık — kara, geniş toprak" },
      { arapca: "مَا دُمْتُمْ", transkript: "maa dümtüm", kok: "د-و-م", mana: "Devam etmek, sürmek — olduğunuz sürece" },
      { arapca: "حُرُمًا", transkript: "hurümen", kok: "ح-ر-م", mana: "Dokunulmaz kılınmış, yasaklanmış halde olanlar" },
    ],
  },
  "Maide 96 - Deniz Saydı": {
    arapca: "أُحِلَّ لَكُمْ صَيْدُ الْبَحْرِ وَطَعَامُهُ مَتَاعًا لَّكُمْ وَلِلسَّيَّارَةِ",
    transkript: "uhille leküm saydül-bahri ve tağamühu metaen leküm ve lis-seyyarati",
    kelimeler: [
      { arapca: "أُحِلَّ", transkript: "uhille", kok: "ح-ل-ل", mana: "Helal kılındı — edilgen. Çözüldü, serbest bırakıldı" },
      { arapca: "صَيْدُ الْبَحْرِ", transkript: "saydül-bahri", kok: "ص-ي-د / ب-ح-ر", mana: "Av — yarmak, açmak, derin su. Deniz avı" },
      { arapca: "مَتَاعًا", transkript: "metaen", kok: "م-ت-ع", mana: "Yararlanmak, faydalanmak — geçimlik, geçici fayda" },
      { arapca: "السَّيَّارَةِ", transkript: "es-seyyare", kok: "س-ي-ر", mana: "Yürümek, gitmek, seyretmek — yolda olanlar" },
    ],
  },
  "Maide 95 - Kasıtlı Av Öldürmek": {
    arapca: "وَمَن قَتَلَهُ مِنكُم مُّتَعَمِّدًا فَجَزَاءٌ مِّثْلُ مَا قَتَلَ مِنَ النَّعَمِ يَحْكُمُ بِهِ ذَوَا عَدْلٍ مِّنكُمْ هَدْيًا بَالِغَ الْكَعْبَةِ",
    transkript: "ve men katelehu minkum müteammiden fe cezaün mislü maa katele minen-nağam yahkümü bihi zevaa adlin minkum hedyen baliğal-kağbe",
    kelimeler: [
      { arapca: "مُّتَعَمِّدًا", transkript: "müteammiden", kok: "ع-م-د", mana: "Direk, sütun, kasıtlı — bilerek, kasıtlı olarak" },
      { arapca: "جَزَاءٌ مِّثْلُ", transkript: "cezaün mislü", kok: "ج-ز-ي / م-ث-ل", mana: "Karşılık / benzer, örnek — öldürdüğünün dengi karşılık" },
      { arapca: "النَّعَمِ", transkript: "en-nağam", kok: "ن-ع-م", mana: "Yumuşaklık, nimet — nimet veren hayvanlar" },
      { arapca: "ذَوَا عَدْلٍ", transkript: "zevaa adlin", kok: "ع-د-ل", mana: "Denge, dik durmak — adl sahipleri, adaletli iki kişi" },
      { arapca: "هَدْيًا بَالِغَ الْكَعْبَةِ", transkript: "hedyen baliğal-kağbe", kok: "ه-د-ي / ب-ل-غ", mana: "Sunmak, yönlendirmek / ulaşmak — Kabeye ulaşan sunulan" },
    ],
  },
  "Maide 95 - Tekrar Eden İhlal": {
    arapca: "وَمَنْ عَادَ فَيَنتَقِمُ اللَّهُ مِنْهُ وَاللَّهُ عَزِيزٌ ذُو انتِقَامٍ",
    transkript: "ve men aade feyenteqimullahu minhu vallahü aziyzün zün-tiqam",
    kelimeler: [
      { arapca: "عَادَ", transkript: "aade", kok: "ع-و-د", mana: "Geri dönmek, tekrarlamak — aynı şeyi yeniden yapmak" },
      { arapca: "فَيَنتَقِمُ", transkript: "feyentekim", kok: "ن-ق-م", mana: "İnkâr etmek, cezalandırmak — hesap sormak, intikam almak" },
      { arapca: "عَزِيزٌ", transkript: "aziyz", kok: "ع-ز-ز", mana: "Güçlü, üstün, yenilmez" },
    ],
  },
  "Maide 1 - Saydı Helal Saymak": {
    arapca: "غَيْرَ مُحِلِّي الصَّيْدِ وَأَنتُمْ حُرُمٌ",
    transkript: "ğayre muhilliy-sayd ve entüm hurumun",
    kelimeler: [
      { arapca: "غَيْرَ مُحِلِّي", transkript: "ğayre muhilli", kok: "ح-ل-ل", mana: "Helal saymayan, çözmeyen — helal kılmaksızın" },
      { arapca: "الصَّيْدِ", transkript: "es-sayd", kok: "ص-ي-د", mana: "Avlamak, yakalamak — av, avlanan canlı" },
      { arapca: "حُرُمٌ", transkript: "hurum", kok: "ح-ر-م", mana: "Dokunulmaz kılınmış haldekiler — hem yasak dönem hem kişinin hali" },
    ],
  },
  "Maide 2 - Şeairi Çiğnemek": {
    arapca: "لَا تُحِلُّوا شَعَائِرَ اللَّهِ وَلَا الشَّهْرَ الْحَرَامَ وَلَا الْهَدْيَ وَلَا الْقَلَائِدَ",
    transkript: "laa tuhilluu şeairal-lahi ve leş-şehral-harame ve lel-hedye ve lel-kalaid",
    kelimeler: [
      { arapca: "شَعَائِرَ", transkript: "şeaire", kok: "ش-ع-ر", mana: "Hissetmek, farkında olmak — farkında olunması gereken işaretler" },
      { arapca: "الشَّهْرَ الْحَرَامَ", transkript: "eş-şehral-haram", kok: "ش-ه-ر / ح-ر-م", mana: "Görünür dönem / dokunulmaz — dokunulmaz bilinen dönem" },
      { arapca: "الْهَدْيَ", transkript: "el-hedy", kok: "ه-د-ي", mana: "Yönlendirmek, sunmak — kutsal eve sunulan" },
      { arapca: "الْقَلَائِدَ", transkript: "el-kalaid", kok: "ق-ل-د", mana: "Boyuna takmak, boyun bağı — boyunluklar" },
    ],
  },
  "Maide 2 - Avlanma Serbestisi": {
    arapca: "وَإِذَا حَلَلْتُمْ فَاصْطَادُوا",
    transkript: "ve izaa haleltüm fastadu",
    kelimeler: [
      { arapca: "حَلَلْتُمْ", transkript: "haleltüm", kok: "ح-ل-ل", mana: "Çözüldünüz, serbest kaldınız, helale çıktınız — özne sizsiniz" },
      { arapca: "فَاصْطَادُوا", transkript: "fastadu", kok: "ص-ي-د", mana: "Avlanın — فَ = hemen ardından. Çözülünce hemen avlanın" },
    ],
  },
  "Tevbe 37 - Nesî Tanımı": {
    arapca: "إِنَّمَا النَّسِيءُ زِيَادَةٌ فِي الْكُفْرِ يُضَلُّ بِهِ الَّذِينَ كَفَرُوا",
    transkript: "inneman-nesiyü ziyadetün fil-küfri yudallü bihil-leziyne keferu",
    kelimeler: [
      { arapca: "النَّسِيءُ", transkript: "en-nesi", kok: "ن-س-أ", mana: "Ertelemek, ötelemek — zamanı ötelemek" },
      { arapca: "زِيَادَةٌ", transkript: "ziyade", kok: "ز-ي-د", mana: "Artmak, fazlalaşmak — artış, eklenen şey" },
      { arapca: "يُضَلُّ", transkript: "yudall", kok: "ض-ل-ل", mana: "Saptırıldı — edilgen. Kendileri değil, saptırıldılar" },
    ],
  },
  "Tevbe 37 - Nesî Mekanizması": {
    arapca: "يُحِلُّونَهُ عَامًا وَيُحَرِّمُونَهُ عَامًا لِّيُوَاطِئُوا عِدَّةَ مَا حَرَّمَ اللَّهُ فَيُحِلُّوا مَا حَرَّمَ اللَّهُ",
    transkript: "yuhillunehu aamen ve yuharrimunehu aamen li yüvaatıü iddete maa harremaallah fe yuhillu maa harremaallah",
    kelimeler: [
      { arapca: "يُحِلُّونَهُ", transkript: "yuhilluneh", kok: "ح-ل-ل", mana: "Onu helal sayarlar — dışarıdan helal kılmak" },
      { arapca: "يُحَرِّمُونَهُ", transkript: "yuharrimuneh", kok: "ح-ر-م", mana: "Onu haram sayarlar — dışarıdan haram kılmak" },
      { arapca: "لِّيُوَاطِئُوا", transkript: "li yüvatıü", kok: "و-ط-أ", mana: "Basmak, denk getirmek — eşleştirmek, uydurmak" },
      { arapca: "عِدَّةَ", transkript: "iddet", kok: "ع-د-د", mana: "Sayı, hesap — Allah'ın belirlediği sayıya denk getirmek" },
    ],
  },
  "Tevbe 5 - Süre Bitişi": {
    arapca: "فَإِذَا انسَلَخَ الْأَشْهُرُ الْحُرُمُ",
    transkript: "feizaa inselehal-eşhürul-hurumu",
    kelimeler: [
      { arapca: "انسَلَخَ", transkript: "inseleha", kok: "س-ل-خ", mana: "Soymak, deriden çıkarmak, geçip gitmek — dönem soyuldu, geçti" },
      { arapca: "الْأَشْهُرُ", transkript: "el-eşhür", kok: "ش-ه-ر", mana: "Görünür, bilinen dönemler — şehrlerin çoğulu" },
      { arapca: "الْحُرُمُ", transkript: "el-hurum", kok: "ح-ر-م", mana: "Dokunulmaz kılınmış — hurum şehrler" },
    ],
  },
  "Bakara 217 - Savaş": {
    arapca: "يَسْأَلُونَكَ عَنِ الشَّهْرِ الْحَرَامِ قِتَالٍ فِيهِ قُلْ قِتَالٌ فِيهِ كَبِيرٌ",
    transkript: "yes'elunek anil-şehril-haram kitalin fiyh qul kitalün fiyhi kebiyr",
    kelimeler: [
      { arapca: "الشَّهْرِ الْحَرَامِ", transkript: "eş-şehril-haram", kok: "ش-ه-ر / ح-ر-م", mana: "Görünür dönem / dokunulmaz — dokunulmaz bilinen dönem" },
      { arapca: "قِتَالٌ", transkript: "kital", kok: "ق-ت-ل", mana: "Öldürmek, savaşmak — karşılıklı savaş" },
      { arapca: "كَبِيرٌ", transkript: "kebir", kok: "ك-ب-ر", mana: "Büyük, ağır, önemli" },
    ],
  },
  "Bakara 217 - Savaş İstisnası": {
    arapca: "وَالْفِتْنَةُ أَكْبَرُ مِنَ الْقَتْلِ",
    transkript: "vel-fitnetu ekberu minel-katl",
    kelimeler: [
      { arapca: "الْفِتْنَةُ", transkript: "el-fitne", kok: "ف-ت-ن", mana: "Ateşte eritmek, sınamak — bozgunculuk, karıştırma" },
      { arapca: "أَكْبَرُ", transkript: "ekber", kok: "ك-ب-ر", mana: "Daha büyük, en büyük" },
      { arapca: "الْقَتْلِ", transkript: "el-katl", kok: "ق-ت-ل", mana: "Öldürmek — öldürmeden de büyük" },
    ],
  },
  "Tevbe 2 - Süre": {
    arapca: "فَسِيحُوا فِي الْأَرْضِ أَرْبَعَةَ أَشْهُرٍ",
    transkript: "fesiyhuu fil-ardi erbeaate eşhürin",
    kelimeler: [
      { arapca: "فَسِيحُوا", transkript: "fesihu", kok: "س-ي-ح", mana: "Akmak, yayılmak, dolaşmak — serbestçe yayılın" },
      { arapca: "أَرْبَعَةَ أَشْهُرٍ", transkript: "erbeaate eşhürin", kok: "ش-ه-ر", mana: "Dört görünür dönem — dört şehr" },
    ],
  },
  "Tevbe 3 - İlan Yeri": {
    arapca: "وَأَذَانٌ مِّنَ اللَّهِ وَرَسُولِهِ إِلَى النَّاسِ يَوْمَ الْحَجِّ الْأَكْبَرِ",
    transkript: "ve ezanün minallahi ve resulihi ilen-nasi yevmel-haccil-ekber",
    kelimeler: [
      { arapca: "أَذَانٌ", transkript: "ezan", kok: "أ-ذ-ن", mana: "Kulak, duyurmak — duyuru, ilan" },
      { arapca: "يَوْمَ الْحَجِّ الْأَكْبَرِ", transkript: "yevmel-haccil-ekber", kok: "ح-ج-ج / ك-ب-ر", mana: "Delil, yönelmek / büyük — büyük hac günü" },
    ],
  },
  "Bakara 185 - Ramazan Şehri": {
    arapca: "شَهْرُ رَمَضَانَ الَّذِي أُنزِلَ فِيهِ الْقُرْآنُ",
    transkript: "şehru ramadaanel-lezi ünzile fihil-quran",
    kelimeler: [
      { arapca: "شَهْرُ رَمَضَانَ", transkript: "şehru ramazan", kok: "ش-ه-ر / ر-م-ض", mana: "Görünür dönem / kor ısısı, kavurucu sıcaklık — Ramazan şehri" },
      { arapca: "أُنزِلَ", transkript: "ünzile", kok: "ن-ز-ل", mana: "İndirildi — edilgen. Yukarıdan aşağıya indirildi" },
      { arapca: "الْقُرْآنُ", transkript: "el-quran", kok: "ق-ر-أ", mana: "Okumak, toplamak — okunan, toplanan" },
    ],
  },
  "Maide 96 - Kişiye Etkisi": {
    arapca: "وَأَنتُمْ حُرُمٌ",
    transkript: "ve entüm hurumun",
    kelimeler: [
      { arapca: "أَنتُمْ", transkript: "entüm", kok: "—", mana: "Siz — çoğul, özne sizsiniz" },
      { arapca: "حُرُمٌ", transkript: "hurum", kok: "ح-ر-م", mana: "Dokunulmaz kılınmış haldekiler — حَرَام'ın çoğulu. Kişi dışarıdan değil, bizzat hurum oluyor" },
    ],
  },
};

const data = [
  {
    id: 1,
    baslik: "Ayların Temel Yapısı",
    renk: "#1a472a",
    vurgu: "#2d6a4f",
    icon: "🌙",
    satirlar: [
      { ozellik: "Toplam Sayısı", detay: "12 şehr", ayet: "Tevbe 36", detayKey: "Tevbe 36 - Toplam Sayısı" },
      { ozellik: "Kaynağı", detay: "Allah'ın kitabında — yaratılıştan beri", ayet: "Tevbe 36", detayKey: null },
      { ozellik: "Bağlı Olduğu Yasa", detay: "Göklerin ve yerin yaratıldığı gün konuldu", ayet: "Tevbe 36", detayKey: "Tevbe 36 - Bağlı Olduğu Yasa" },
      { ozellik: "Ölçüsü", detay: "Allah katında — beşeri değil ilahi ölçü", ayet: "Tevbe 36", detayKey: null },
      { ozellik: "Dinin Niteliği", detay: "Kayyım din — ayakta duran, değişmez", ayet: "Tevbe 36", detayKey: "Tevbe 36 - Dinin Niteliği" },
      { ozellik: "Ölçüm Birimi", detay: "Şehr — görünür, bilinen dönem", ayet: "Bakara 189", detayKey: null },
      { ozellik: "Görünürlük", detay: "Ehille — hilaller ile belirlenir", ayet: "Bakara 189", detayKey: "Bakara 189 - Ölçüm Aracı" },
    ],
  },
  {
    id: 2,
    baslik: "Haram Ayların Özellikleri",
    renk: "#7b2d00",
    vurgu: "#a84300",
    icon: "🔒",
    satirlar: [
      { ozellik: "Sayısı", detay: "4", ayet: "Tevbe 36", detayKey: null },
      { ozellik: "Kaynağı", detay: "Yaratılıştan beri sabit", ayet: "Tevbe 36", detayKey: "Tevbe 36 - Bağlı Olduğu Yasa" },
      { ozellik: "Kişiye Etkisi", detay: "İnsan hurum haline girer", ayet: "Maide 1, 95, 96", detayKey: "Maide 96 - Kişiye Etkisi" },
      { ozellik: "Süresi", detay: "Belirli bir süre — مَا دُمْتُمْ", ayet: "Maide 96", detayKey: "Maide 96 - Kara Saydı" },
      { ozellik: "Dönemi Bitişi", detay: "انسَلَخَ = soyuldu, geçip gitti", ayet: "Tevbe 5", detayKey: "Tevbe 5 - Süre Bitişi" },
      { ozellik: "Kendine Zulüm", detay: "Haram aylarda kendinize zulmetmeyin", ayet: "Tevbe 36", detayKey: "Tevbe 36 - Kendine Zulüm" },
      { ozellik: "Savaş", detay: "Haram şehrde savaş büyük günahtır", ayet: "Bakara 217", detayKey: "Bakara 217 - Savaş" },
      { ozellik: "Savaş İstisnası", detay: "Onlar savaşırsa karşılık verilebilir", ayet: "Bakara 217", detayKey: "Bakara 217 - Savaş İstisnası" },
    ],
  },
  {
    id: 3,
    baslik: "Hurum Halinin Etkileri",
    renk: "#0d3b6e",
    vurgu: "#1a5fa8",
    icon: "⚖️",
    satirlar: [
      { ozellik: "Kara Saydı", detay: "Hurum halde kara avı haram", ayet: "Maide 96", detayKey: "Maide 96 - Kara Saydı" },
      { ozellik: "Deniz Saydı", detay: "Hurum halde deniz avı serbest", ayet: "Maide 96", detayKey: "Maide 96 - Deniz Saydı" },
      { ozellik: "Saydı Öldürmek", detay: "Hurum halde av öldürmek yasak", ayet: "Maide 95", detayKey: "Maide 95 - Kasıtlı Av Öldürmek" },
      { ozellik: "Saydı Helal Saymak", detay: "Hurum halde avı helal saymak yasak", ayet: "Maide 1", detayKey: "Maide 1 - Saydı Helal Saymak" },
      { ozellik: "Şeairi Çiğnemek", detay: "Haram şehri, hedyi, kalaidleri helal saymak yasak", ayet: "Maide 2", detayKey: "Maide 2 - Şeairi Çiğnemek" },
      { ozellik: "Avlanma Serbestisi", detay: "Çözüldüğünüzde — حَلَلْتُمْ — avlanın", ayet: "Maide 2", detayKey: "Maide 2 - Avlanma Serbestisi" },
    ],
  },
  {
    id: 4,
    baslik: "Hurum Halin İhlali — Cezalar",
    renk: "#4a1040",
    vurgu: "#7b1d6f",
    icon: "⚡",
    satirlar: [
      { ozellik: "Kasıtlı Av — Hedy", detay: "Öldürdüğünün en'amdan dengi — Kabeye ulaşan hedy", ayet: "Maide 95", detayKey: "Maide 95 - Kasıtlı Av Öldürmek" },
      { ozellik: "Kasıtlı Av — Keffaret", detay: "Ya da miskenleri doyurmak", ayet: "Maide 95", detayKey: "Maide 95 - Kasıtlı Av Öldürmek" },
      { ozellik: "Kasıtlı Av — Siyam", detay: "Ya da bunun dengi siyam", ayet: "Maide 95", detayKey: "Maide 95 - Kasıtlı Av Öldürmek" },
      { ozellik: "Tekrar Eden İhlal", detay: "Allah intikam alır", ayet: "Maide 95", detayKey: "Maide 95 - Tekrar Eden İhlal" },
      { ozellik: "Geçmiş İhlaller", detay: "Allah affetti", ayet: "Maide 95", detayKey: null },
    ],
  },
  {
    id: 5,
    baslik: "Nesî — Aylarla Oynamak",
    renk: "#3d2b00",
    vurgu: "#6b4c00",
    icon: "⚠️",
    satirlar: [
      { ozellik: "Tanımı", detay: "Küfür içinde ziyade", ayet: "Tevbe 37", detayKey: "Tevbe 37 - Nesî Tanımı" },
      { ozellik: "Mekanizması", detay: "Bir yıl helal, bir yıl haram sayarlar", ayet: "Tevbe 37", detayKey: "Tevbe 37 - Nesî Mekanizması" },
      { ozellik: "Amacı", detay: "Allah'ın haram kıldığının iddetine denk getirmek", ayet: "Tevbe 37", detayKey: "Tevbe 37 - Nesî Mekanizması" },
      { ozellik: "Sonucu", detay: "Allah'ın haram kıldığını helal saymak", ayet: "Tevbe 37", detayKey: "Tevbe 37 - Nesî Mekanizması" },
      { ozellik: "Etkisi", detay: "Küfredenler bununla saptırılır", ayet: "Tevbe 37", detayKey: "Tevbe 37 - Nesî Tanımı" },
    ],
  },
  {
    id: 6,
    baslik: "Ayların Mevakit Olması",
    renk: "#003d4a",
    vurgu: "#006b80",
    icon: "📅",
    satirlar: [
      { ozellik: "Ölçüm Aracı", detay: "Ehille — hilaller", ayet: "Bakara 189", detayKey: "Bakara 189 - Ölçüm Aracı" },
      { ozellik: "Kime Mevakit", detay: "İnsanlar için", ayet: "Bakara 189", detayKey: "Bakara 189 - Ölçüm Aracı" },
      { ozellik: "Ne İçin Mevakit", detay: "Hac için", ayet: "Bakara 189", detayKey: "Bakara 189 - Ölçüm Aracı" },
      { ozellik: "Ramazan Şehri", detay: "Kuranın indirildiği şehr", ayet: "Bakara 185", detayKey: "Bakara 185 - Ramazan Şehri" },
      { ozellik: "Ramazan ve Siyam", detay: "Şehri şahit olan siyam etsin", ayet: "Bakara 185", detayKey: "Bakara 185 - Ramazan Şehri" },
      { ozellik: "Hasta veya Seferde", detay: "Başka günlerden iddet tamamlanır", ayet: "Bakara 185", detayKey: null },
      { ozellik: "Allah'ın İradesi", detay: "Kolaylık ister, zorluk istemez", ayet: "Bakara 185", detayKey: null },
    ],
  },
  {
    id: 7,
    baslik: "Dört Aylık Süreç — Tevbe Bağlamı",
    renk: "#1a3a1a",
    vurgu: "#2d5a2d",
    icon: "🕌",
    satirlar: [
      { ozellik: "Süre", detay: "Dört şehr", ayet: "Tevbe 2", detayKey: "Tevbe 2 - Süre" },
      { ozellik: "Eylem", detay: "Yeryüzünde dolaşın", ayet: "Tevbe 2", detayKey: "Tevbe 2 - Süre" },
      { ozellik: "İlan Yeri", detay: "Haccı ekber günü", ayet: "Tevbe 3", detayKey: "Tevbe 3 - İlan Yeri" },
      { ozellik: "İlan Eden", detay: "Allah ve Rasulü", ayet: "Tevbe 3", detayKey: "Tevbe 3 - İlan Yeri" },
      { ozellik: "Süre Bitişi", detay: "Hurum şehrler soyulduğunda", ayet: "Tevbe 5", detayKey: "Tevbe 5 - Süre Bitişi" },
    ],
  },
];

const ozet = [
  "Aylar fiziksel bir yasaya bağlıdır — yaratılıştan beri, göklerin ve yerin yaratıldığı günden. Hilallerle ölçülür. 12 şehr — görünür, bilinen dönemler.",
  "4 haram ay bu fiziksel yasanın parçasıdır — insan bu aylarda hurum haline girer. Kara avı yasak, deniz avı serbest. Savaş büyük günah.",
  "Nesî bu fiziksel yasayla oynar — iddetle oynayarak Allah'ın haram kıldığını helal saymak küfür içinde ziyadedir.",
];

function DetayPanel({ detayKey, vurgu }) {
  const detay = detaylar[detayKey];
  if (!detay) return null;
  return (
    <div style={{
      background: "rgba(0,0,0,0.5)",
      border: `1px solid ${vurgu}50`,
      borderTop: `2px solid ${vurgu}`,
      padding: "20px 24px",
      margin: "0",
    }}>
      {/* Arapça */}
      <div style={{
        textAlign: "right",
        fontSize: "22px",
        lineHeight: "2",
        color: "#e8d48b",
        fontFamily: "'Times New Roman', serif",
        marginBottom: "12px",
        padding: "12px 16px",
        background: "rgba(255,255,255,0.03)",
        borderRadius: "4px",
        direction: "rtl",
      }}>
        {detay.arapca}
      </div>

      {/* Transkript */}
      <div style={{
        fontSize: "12px",
        color: "#8a9a7a",
        fontStyle: "italic",
        letterSpacing: "1px",
        marginBottom: "20px",
        paddingLeft: "4px",
      }}>
        {detay.transkript}
      </div>

      {/* Kelime Tablosu */}
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12px" }}>
        <thead>
          <tr style={{ borderBottom: `1px solid ${vurgu}40` }}>
            {["ARAPÇA", "TRANSKRİPT", "KÖK", "MANA"].map((h, i) => (
              <th key={i} style={{
                padding: "8px 12px",
                textAlign: "left",
                color: "#6a7a6a",
                fontWeight: "600",
                fontSize: "10px",
                letterSpacing: "1.5px",
              }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {detay.kelimeler.map((k, i) => (
            <tr key={i} style={{
              borderBottom: "1px solid rgba(255,255,255,0.04)",
              background: i % 2 === 0 ? "rgba(255,255,255,0.02)" : "transparent",
            }}>
              <td style={{
                padding: "10px 12px",
                color: "#e8d48b",
                fontSize: "16px",
                fontFamily: "'Times New Roman', serif",
                direction: "rtl",
                textAlign: "right",
              }}>{k.arapca}</td>
              <td style={{ padding: "10px 12px", color: "#8a9a7a", fontStyle: "italic", fontSize: "12px" }}>{k.transkript}</td>
              <td style={{
                padding: "10px 12px",
                color: `${vurgu}`,
                fontFamily: "monospace",
                fontSize: "13px",
                fontWeight: "bold",
                letterSpacing: "2px",
              }}>{k.kok}</td>
              <td style={{ padding: "10px 12px", color: "#c8bca0", fontSize: "12px", lineHeight: "1.5" }}>{k.mana}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function AylarTablosu() {
  const [acikBolum, setAcikBolum] = useState(null);
  const [acikSatir, setAcikSatir] = useState(null);

  const satirTikla = (key) => {
    if (!key) return;
    setAcikSatir(acikSatir === key ? null : key);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0a0a0f 0%, #0d1117 50%, #0a0f0a 100%)",
      fontFamily: "'Georgia', serif",
      padding: "40px 20px",
      color: "#e8dcc8",
    }}>
      {/* Başlık */}
      <div style={{ textAlign: "center", marginBottom: "60px" }}>
        <div style={{
          fontSize: "42px",
          letterSpacing: "12px",
          color: "#c9a84c",
          marginBottom: "8px",
          fontFamily: "'Times New Roman', serif",
        }}>
          ﴾ الشُّهُور ﴿
        </div>
        <h1 style={{
          fontSize: "26px",
          fontWeight: "300",
          letterSpacing: "6px",
          color: "#d4c5a0",
          margin: "0 0 12px 0",
          textTransform: "uppercase",
        }}>
          AYLAR ANALİZ TABLOSU
        </h1>
        <div style={{
          width: "120px", height: "1px",
          background: "linear-gradient(90deg, transparent, #c9a84c, transparent)",
          margin: "0 auto 16px",
        }} />
        <p style={{ color: "#8a7d6a", fontSize: "12px", letterSpacing: "2px" }}>
          KURAN AYETLERİNDEN · KELIME KELİME ANALİZ · SATIRLARA TIKLA → DELİL GÖR
        </p>
      </div>

      {/* Özet */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "16px",
        maxWidth: "1100px",
        margin: "0 auto 60px",
      }}>
        {ozet.map((o, i) => (
          <div key={i} style={{
            background: "linear-gradient(135deg, rgba(201,168,76,0.08), rgba(201,168,76,0.03))",
            border: "1px solid rgba(201,168,76,0.25)",
            borderRadius: "4px",
            padding: "20px 24px",
            position: "relative",
          }}>
            <div style={{
              position: "absolute", top: 0, left: 0,
              width: "3px", height: "100%",
              background: "linear-gradient(180deg, #c9a84c, transparent)",
            }} />
            <p style={{ margin: 0, fontSize: "13px", lineHeight: "1.8", color: "#c8b99a", paddingLeft: "8px" }}>
              {o}
            </p>
          </div>
        ))}
      </div>

      {/* Tablolar */}
      <div style={{ maxWidth: "1100px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "24px" }}>
        {data.map((bolum) => (
          <div key={bolum.id} style={{
            border: `1px solid ${bolum.vurgu}40`,
            borderRadius: "6px",
            overflow: "hidden",
            boxShadow: acikBolum === bolum.id ? `0 0 30px ${bolum.vurgu}30` : "none",
            transition: "box-shadow 0.3s",
          }}>
            {/* Bölüm Başlığı */}
            <div
              onClick={() => setAcikBolum(acikBolum === bolum.id ? null : bolum.id)}
              style={{
                background: `linear-gradient(135deg, ${bolum.renk}, ${bolum.vurgu}80)`,
                padding: "18px 28px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                userSelect: "none",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <span style={{ fontSize: "22px" }}>{bolum.icon}</span>
                <div>
                  <div style={{ fontSize: "10px", letterSpacing: "3px", color: "rgba(255,255,255,0.5)", textTransform: "uppercase", marginBottom: "3px" }}>
                    BÖLÜM {bolum.id}
                  </div>
                  <div style={{ fontSize: "17px", fontWeight: "600", letterSpacing: "1px", color: "#fff" }}>
                    {bolum.baslik}
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <span style={{
                  background: "rgba(255,255,255,0.15)", borderRadius: "20px",
                  padding: "3px 12px", fontSize: "12px", color: "rgba(255,255,255,0.8)",
                }}>
                  {bolum.satirlar.length} satır
                </span>
                <span style={{
                  color: "rgba(255,255,255,0.7)", fontSize: "18px",
                  transform: acikBolum === bolum.id ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 0.3s", display: "inline-block",
                }}>▾</span>
              </div>
            </div>

            {/* Tablo */}
            {(acikBolum === bolum.id || acikBolum === null) && (
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
                  <thead>
                    <tr style={{ background: `${bolum.renk}60`, borderBottom: `1px solid ${bolum.vurgu}40` }}>
                      <th style={{ padding: "12px 20px", textAlign: "left", fontSize: "10px", letterSpacing: "2px", color: "#a89070", fontWeight: "600", width: "24px" }}></th>
                      {["ÖZELLİK", "DETAY", "AYET DELİLİ"].map((h, i) => (
                        <th key={i} style={{ padding: "12px 20px", textAlign: "left", fontSize: "10px", letterSpacing: "2px", color: "#a89070", fontWeight: "600", whiteSpace: "nowrap" }}>
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {bolum.satirlar.map((satir, i) => {
                      const satirKey = `${bolum.id}-${i}`;
                      const acik = acikSatir === satirKey;
                      const tiklanabilir = !!satir.detayKey;
                      return (
                        <>
                          <tr
                            key={satirKey}
                            onClick={() => satirTikla(satirKey)}
                            style={{
                              background: acik
                                ? `${bolum.vurgu}25`
                                : i % 2 === 0 ? "rgba(255,255,255,0.02)" : "rgba(0,0,0,0.2)",
                              borderBottom: acik ? "none" : "1px solid rgba(255,255,255,0.04)",
                              cursor: tiklanabilir ? "pointer" : "default",
                              transition: "background 0.2s",
                            }}
                            onMouseEnter={e => { if (!acik) e.currentTarget.style.background = `${bolum.vurgu}15` }}
                            onMouseLeave={e => { if (!acik) e.currentTarget.style.background = i % 2 === 0 ? "rgba(255,255,255,0.02)" : "rgba(0,0,0,0.2)" }}
                          >
                            <td style={{ padding: "14px 8px 14px 16px", textAlign: "center", color: tiklanabilir ? bolum.vurgu : "transparent", fontSize: "10px" }}>
                              {tiklanabilir ? (acik ? "▾" : "▸") : ""}
                            </td>
                            <td style={{
                              padding: "14px 20px",
                              color: "#c9a84c",
                              fontWeight: "600",
                              fontSize: "13px",
                              whiteSpace: "nowrap",
                              borderLeft: `3px solid ${bolum.vurgu}60`,
                            }}>
                              {satir.ozellik}
                            </td>
                            <td style={{ padding: "14px 20px", color: "#d4c5a0", lineHeight: "1.6", fontSize: "13px" }}>
                              {satir.detay}
                            </td>
                            <td style={{ padding: "14px 20px", whiteSpace: "nowrap" }}>
                              <span style={{
                                background: `${bolum.vurgu}30`,
                                border: `1px solid ${bolum.vurgu}60`,
                                borderRadius: "3px",
                                padding: "3px 10px",
                                fontSize: "12px",
                                color: "#c9a84c",
                                fontFamily: "monospace",
                                letterSpacing: "0.5px",
                              }}>
                                {satir.ayet}
                              </span>
                            </td>
                          </tr>
                          {acik && satir.detayKey && (
                            <tr key={`${satirKey}-detay`}>
                              <td colSpan={4} style={{ padding: 0 }}>
                                <DetayPanel detayKey={satir.detayKey} vurgu={bolum.vurgu} />
                              </td>
                            </tr>
                          )}
                        </>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Alt */}
      <div style={{ textAlign: "center", marginTop: "60px", paddingTop: "30px", borderTop: "1px solid rgba(201,168,76,0.15)" }}>
        <p style={{ color: "#5a5040", fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase" }}>
          Sadece Kuran metni · Kök analizi · Ekleme yok
        </p>
      </div>
    </div>
  );
}
export default AylarTablosu;