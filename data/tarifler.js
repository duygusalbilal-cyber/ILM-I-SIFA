/* İLM-İ ŞİFÂ — Kullanım tarifleri
   t: tür (cay | karisim | gida | serbet | haricen | gargara)
   b: başlık · m: malzemeler · y: yapılışı · z: zaman (ac | once | tok | yatmadan | serbest | haricen)
   s: sıklık / süre · f: neye iyi gelir · k: kaynak (klasik eser veya "Geleneksel kullanım") · d: ek dikkat
   Ölçüler yetişkinler içindir. Çocuklar, hamileler, emzirenler, kronik hastalar ve ilaç kullananlar önce hekime danışmalıdır. */

window.ZAMANLAR = {
  ac: { ad: "Aç karnına", ikon: "🌅" },
  once: { ad: "Yemekten önce", ikon: "🍽️" },
  tok: { ad: "Yemekten sonra", ikon: "✅" },
  yatmadan: { ad: "Yatmadan önce", ikon: "🌙" },
  serbest: { ad: "Gün içinde", ikon: "🕰️" },
  haricen: { ad: "Dıştan (cilde/saça)", ikon: "✋" }
};
window.TARIF_TURLERI = {
  cay: "Çay / Demleme", karisim: "Karışım", gida: "Yiyecek", serbet: "Şerbet / Şurup", haricen: "Dıştan kullanım", gargara: "Gargara / Çalkalama"
};

window.TARIFLER = {
corekotu: [
  { t: "karisim", b: "Ballı çörek otu", m: "1 çay kaşığı çörek otu (hafif ezilmiş) · 1 tatlı kaşığı bal", y: "Çörek otunu havanda hafifçe ezin, balla karıştırıp yiyin; ardından bir bardak ılık su için.", z: "ac", s: "Günde 1 kez, 2–3 hafta; sonra ara verin", f: "Balgam, soğuk algınlığı, gaz ve hazımsızlık", k: "İbn Kayyim, et-Tıbbü'n-Nebevî (balla karıştırılması)" },
  { t: "haricen", b: "Koklama (nezle için)", m: "1 yemek kaşığı çörek otu · temiz bir bez", y: "Tavada 1–2 dakika kokusu çıkana dek kavurun, beze sarın ve ara ara koklayın.", z: "haricen", s: "Gün içinde birkaç kez", f: "Burun tıkanıklığı, soğuk nezle", k: "İbn Sînâ, el-Kânûn" }
],
bal: [
  { t: "serbet", b: "Ballı su (Sünnet şerbeti)", m: "1 tatlı kaşığı bal · 1 su bardağı ılık su", y: "Balı ılık suda eritin. Kaynar suya bal konmaz; ılık olmalı.", z: "ac", s: "Her sabah", f: "Mideyi temizleme, bağırsakları yumuşatma, balgam", k: "İbn Kayyim, et-Tıbbü'n-Nebevî" },
  { t: "karisim", b: "Ballı tarçınlı zencefil", m: "1 tatlı kaşığı bal · 1 tutam toz zencefil · 1 tutam tarçın", y: "Hepsini karıştırıp yavaşça yalayın.", z: "tok", s: "Kışın günde 1 kez", f: "Soğuk algınlığında boğazı yumuşatma, sindirim", k: "Geleneksel kullanım" }
],
zeytin: [
  { t: "gida", b: "Sabah zeytinyağı", m: "1 yemek kaşığı natürel sızma zeytinyağı · birkaç damla limon (isteğe bağlı)", y: "Doğrudan için veya ekmeğe banarak yiyin.", z: "ac", s: "Her sabah", f: "Kabızlık, cilt ve genel kuvvet", k: "İbn Kayyim, et-Tıbbü'n-Nebevî (\"yiyin ve sürünün\" hadisi)" },
  { t: "haricen", b: "Zeytinyağı masajı", m: "Zeytinyağı (az miktar)", y: "Ilıtıp kuru cilde, saç diplerine veya yorgun kaslara masajla sürün.", z: "haricen", s: "Haftada 2–3 kez", f: "Kuru cilt, saç kırılması, kas yorgunluğu", k: "İbn Sînâ, el-Kânûn" }
],
hurma: [
  { t: "gida", b: "Sabah yedi hurma", m: "7 adet hurma (tercihen acve) · 1 bardak su veya süt", y: "Hurmaları sabah ilk yiyecek olarak yiyin.", z: "ac", s: "Her sabah", f: "Kuvvet, enerji, kabızlık", k: "Buhârî ve Müslim'deki hadis; İbn Kayyim" , d: "Şeker hastaları sayıyı azaltmalı." },
  { t: "gida", b: "Hurma ile iftar", m: "1–3 hurma · su", y: "Orucu hurma ve suyla açıp birkaç dakika sonra yemeğe geçin.", z: "once", s: "Oruçlu günlerde", f: "Boş mideyi yormadan kan şekerini toparlar", k: "İbn Kayyim, et-Tıbbü'n-Nebevî" }
],
incir: [
  { t: "gida", b: "Suda bekletilmiş kuru incir", m: "2–3 kuru incir · 1 su bardağı su", y: "Akşam suya koyun; sabah incirleri yiyip suyunu için.", z: "ac", s: "Her sabah, 1–2 hafta", f: "Kabızlık, göğüs yumuşaklığı", k: "İbn Sînâ, el-Kânûn; geleneksel kullanım" },
  { t: "gargara", b: "İncir gargarası", m: "3–4 kuru incir · 2 su bardağı su", y: "10 dakika kaynatın, ılınınca süzüp gargara yapın.", z: "serbest", s: "Günde 2–3 kez", f: "Boğaz şişliği ve pürüzlülüğü", k: "İbnü'l-Baytâr, el-Câmi'" }
],
zencefil: [
  { t: "cay", b: "Zencefil çayı", m: "2–3 ince dilim taze zencefil (veya ½ çay kaşığı toz) · 1 su bardağı sıcak su · 1 tatlı kaşığı bal · birkaç damla limon", y: "Zencefili sıcak suda 5–10 dakika demleyin, ılınınca bal ve limon ekleyin.", z: "tok", s: "Günde 1–2 fincan", f: "Hazımsızlık, bulantı, üşüme, soğuk algınlığı", k: "İbn Sînâ, el-Kânûn; geleneksel kullanım" }
],
misvak: [
  { t: "haricen", b: "Misvak kullanımı", m: "1 misvak çubuğu", y: "Ucundaki kabuğu 1 cm soyun, çiğneyip fırça gibi açın; dişleri ve diş etini nazikçe fırçalayın. Kullandıkça ucunu kesip yenileyin.", z: "serbest", s: "Abdestte, uyanınca ve yemeklerden sonra", f: "Ağız temizliği, ağız kokusu, diş eti", k: "Hadisler; İbn Kayyim, et-Tıbbü'n-Nebevî" }
],
arpa: [
  { t: "gida", b: "Telbîne", m: "2 yemek kaşığı arpa unu (kepekli) · 1 su bardağı süt veya su · 1 tatlı kaşığı bal", y: "Arpa ununu soğuk sütte açın, kısık ateşte sürekli karıştırarak 5–7 dakika muhallebi kıvamına gelene dek pişirin. Ilınınca bal ekleyin.", z: "serbest", s: "Gerektiğinde, günde 1 kase", f: "Hüzün ve sıkıntı, hastalık sonrası hafif gıda, kabızlık", k: "Buhârî ve Müslim'deki hadis; İbn Kayyim" },
  { t: "serbet", b: "Arpa suyu", m: "2 yemek kaşığı kabuğu soyulmuş arpa · 1 litre su", y: "Arpayı yıkayın, suda 30–40 dakika kaynatın, süzün; soğuyunca için.", z: "serbest", s: "Gün boyunca su gibi", f: "Ateşli hastalıkta hararet ve susuzluk", k: "İbn Sînâ, el-Kânûn" }
],
kabak: [
  { t: "gida", b: "Kabak yemeği", m: "Su kabağı veya sakız kabağı · zeytinyağı · az soğan", y: "Zeytinyağında az pişirilmiş sebze yemeği olarak yiyin.", z: "serbest", s: "Haftada birkaç kez", f: "Sıcak mizaçlılarda serinletme, kolay hazım", k: "İbn Kayyim, et-Tıbbü'n-Nebevî" }
],
nar: [
  { t: "gida", b: "Taze nar suyu", m: "1 nar", y: "Taneleri ayırıp sıkın, süzmeden hemen için.", z: "tok", s: "Günde 1 bardak", f: "Mideyi güçlendirme, safranın harareti, kalbe ferahlık", k: "İbn Sînâ, el-Kânûn ve el-Edviyetü'l-Kalbiyye" },
  { t: "gargara", b: "Nar kabuğu çalkalaması", m: "1 yemek kaşığı kuru nar kabuğu · 1 su bardağı su", y: "10 dakika kaynatın, süzün, ılıkken ağızda çalkalayıp tükürün.", z: "serbest", s: "Günde 2 kez, en fazla 1 hafta", f: "Diş eti kanaması, ağız yaraları", k: "İbn Sînâ, el-Kânûn", d: "Yutulmaz. Kök kabuğu kullanılmaz." }
],
hardal: [
  { t: "gida", b: "Yemekte baharat olarak", m: "Az miktarda hardal tohumu veya hazır hardal", y: "Et ve baklagil yemeklerine çeşni olarak ekleyin.", z: "tok", s: "Ölçülü", f: "Hazmı kolaylaştırma", k: "Geleneksel kullanım", d: "Hardal yakısı (cilde koyma) evde yapılmamalı; deriyi yakar." }
],
reyhan: [
  { t: "cay", b: "Reyhan çayı", m: "1 tatlı kaşığı kuru (veya 5–6 taze) reyhan yaprağı · 1 su bardağı sıcak su", y: "5 dakika kapağı kapalı demleyin, süzün.", z: "tok", s: "Günde 1–2 fincan", f: "Gaz, hazımsızlık, ferahlık", k: "Geleneksel kullanım" },
  { t: "serbet", b: "Reyhan şerbeti", m: "1 avuç mor reyhan · 1 litre su · 3–4 yemek kaşığı şeker veya bal · ½ limon", y: "Reyhanı sıcak suda 15 dakika bekletin, süzün, tatlandırıp soğutun.", z: "serbest", s: "Yaz günlerinde", f: "Serinletir, kalbe ferahlık verir", k: "Osmanlı şerbet geleneği" }
],
mersin: [
  { t: "haricen", b: "Mersin yaprağı saç suyu", m: "1 avuç mersin yaprağı · 1 litre su", y: "15 dakika kaynatın, ılınınca süzün; şampuandan sonra son durulama suyu olarak kullanın.", z: "haricen", s: "Haftada 2 kez", f: "Saç dökülmesi, kepek, yağlı saç", k: "İbn Sînâ, el-Kânûn" }
],
sidr: [
  { t: "haricen", b: "Sidr ile saç yıkama", m: "2 yemek kaşığı sidr yaprağı tozu · ılık su", y: "Tozu suyla macun yapıp saça ve saç diplerine sürün, 10 dakika bekletip durulayın.", z: "haricen", s: "Haftada 1–2 kez", f: "Saç temizliği, kepek", k: "İbn Sînâ, el-Kânûn; hadislerde yıkanma" }
],
karpuz: [
  { t: "gida", b: "Hurma ile karpuz", m: "Birkaç dilim karpuz · 2–3 hurma", y: "Birlikte yiyin; biri diğerinin mizacını dengeler.", z: "once", s: "Yaz aylarında", f: "Susuzluk, hararet, idrar söktürme", k: "Ebû Dâvûd, Tirmizî; İbn Kayyim" }
],
turunc: [
  { t: "serbet", b: "Ilık limonlu ballı su", m: "½ limon suyu · 1 tatlı kaşığı bal · 1 su bardağı ılık su", y: "Karıştırıp için.", z: "serbest", s: "Günde 1 kez", f: "Bulantı, susuzluk, ağız tadı", k: "İbnü'l-Baytâr, el-Câmi' (limon); geleneksel kullanım" },
  { t: "cay", b: "Turunç kabuğu çayı", m: "1 tatlı kaşığı kurutulmuş turunç veya portakal kabuğu · 1 su bardağı sıcak su", y: "5–7 dakika demleyin.", z: "tok", s: "Günde 1–2 fincan", f: "Hazımsızlık, ağız kokusu", k: "İbn Sînâ, el-Kânûn" }
],
kemenmantar: [
  { t: "gida", b: "Pişmiş keme", m: "Temizlenmiş keme mantarı", y: "Yıkayıp iyice pişirerek (közde veya tencerede) yemek olarak yiyin.", z: "tok", s: "Mevsiminde, ölçülü", f: "Gıda olarak", k: "Geleneksel kullanım", d: "Suyu göze damlatılmaz. Yabani mantar ancak uzmanca tanınmışsa yenir." }
],
safran: [
  { t: "cay", b: "Safran çayı", m: "3–5 safran teli · 1 su bardağı sıcak su · 1 çay kaşığı bal", y: "Telleri sıcak suda 10 dakika bekletin, balla tatlandırın.", z: "tok", s: "Günde 1 fincan", f: "Ferahlık, iç sıkıntısı, kalbe kuvvet", k: "İbn Sînâ, el-Edviyetü'l-Kalbiyye", d: "Bu miktarın üzerine çıkılmamalı; hamilelikte kullanılmaz." }
],
lavanta: [
  { t: "cay", b: "Karabaş otu çayı", m: "1 çay kaşığı kuru karabaş otu (lavanta) çiçeği · 1 su bardağı sıcak su", y: "5–7 dakika demleyip süzün.", z: "yatmadan", s: "Günde 1 fincan, en fazla 2 hafta", f: "Zihin bulanıklığı, sıkıntı, uykuya dalma güçlüğü", k: "İbn Sînâ, el-Kânûn (\"beynin süpürgesi\")", d: "Sakinleştirici ilaç kullananlar içmemeli." },
  { t: "haricen", b: "Yastık kesesi", m: "1 avuç kuru lavanta çiçeği · küçük bez kese", y: "Keseye doldurup yastığın yanına koyun.", z: "yatmadan", s: "Her gece", f: "Rahatlama, uyku", k: "Geleneksel kullanım" }
],
nane: [
  { t: "cay", b: "Nane çayı", m: "1 tatlı kaşığı kuru nane (veya 8–10 taze yaprak) · 1 su bardağı sıcak su · isteğe göre limon", y: "5 dakika kapağı kapalı demleyin.", z: "tok", s: "Günde 2–3 fincan", f: "Hazımsızlık, gaz, bulantı, hıçkırık", k: "İbn Sînâ, el-Kânûn" },
  { t: "cay", b: "Nane-limon (kış çayı)", m: "1 tatlı kaşığı nane · ½ çay kaşığı ıhlamur veya adaçayı · limon dilimi · bal", y: "Otları 5–7 dakika demleyin, ılınınca bal ve limon ekleyin.", z: "serbest", s: "Günde 2 fincan", f: "Soğuk algınlığı, burun tıkanıklığı", k: "Geleneksel kullanım", d: "Reflüsü olanlar dikkatli olmalı." }
],
kekik: [
  { t: "cay", b: "Kekik çayı", m: "1 çay kaşığı kuru kekik · 1 su bardağı sıcak su · 1 tatlı kaşığı bal", y: "5 dakika demleyin, süzüp bal ekleyin.", z: "tok", s: "Günde 1–2 fincan, en fazla 2 hafta", f: "Öksürük, balgam, gaz, hazımsızlık", k: "Antâkî, Tezkire (balla öksürükte); İbn Sînâ" },
  { t: "gargara", b: "Kekik gargarası", m: "1 tatlı kaşığı kekik · 1 su bardağı su · 1 çay kaşığı sirke", y: "Kekiği 5 dakika kaynatıp sirkeyi ekleyin; ılıkken çalkalayın.", z: "serbest", s: "Günde 2–3 kez", f: "Diş ağrısı, boğaz", k: "İbn Sînâ, el-Kânûn" }
],
anason: [
  { t: "cay", b: "Anason çayı", m: "½ çay kaşığı anason tohumu (hafif ezilmiş) · 1 su bardağı sıcak su", y: "Tohumları ezip 10 dakika demleyin, süzün.", z: "tok", s: "Günde 1–2 fincan", f: "Gaz, karın şişliği, süt artırma", k: "İbn Sînâ, el-Kânûn", d: "Bebeklere vermeden önce çocuk doktoruna danışın." }
],
rezene: [
  { t: "cay", b: "Rezene çayı", m: "1 çay kaşığı rezene tohumu (hafif ezilmiş) · 1 su bardağı sıcak su", y: "10 dakika kapağı kapalı demleyin, süzün.", z: "tok", s: "Günde 1–3 fincan", f: "Gaz, hazımsızlık, süt artırma", k: "İbn Sînâ, el-Kânûn" },
  { t: "karisim", b: "Üçlü gaz çayı", m: "½'şer çay kaşığı rezene, anason ve kimyon", y: "Tohumları ezip 1 su bardağı sıcak suda 10 dakika demleyin.", z: "tok", s: "Ağır yemeklerden sonra", f: "Şişkinlik, gaz sancısı", k: "Geleneksel kullanım (İbn Sînâ'nın gaz dağıtan tohumları)" }
],
kimyon: [
  { t: "cay", b: "Kimyon çayı", m: "½ çay kaşığı kimyon · 1 su bardağı sıcak su · birkaç damla limon", y: "Kimyonu ezip 7–10 dakika demleyin.", z: "tok", s: "Günde 1–2 fincan", f: "Gaz, karın şişliği", k: "İbn Sînâ, el-Kânûn" },
  { t: "gida", b: "Baklagillerde kimyon", m: "Mercimek, nohut, fasulye yemeklerine 1 çay kaşığı kimyon", y: "Pişirirken ekleyin.", z: "tok", s: "Her pişirişte", f: "Baklagillerin gaz yapmasını önler", k: "Râzî, Menâfiu'l-Ağdiye" }
],
tarcin: [
  { t: "cay", b: "Tarçın çayı", m: "1 çubuk tarçın · 1 su bardağı su · isteğe göre karanfil 2 adet", y: "Tarçını suda 5–10 dakika kaynatın.", z: "tok", s: "Günde 1 fincan", f: "Mideyi ısıtma, hazımsızlık, ağız kokusu", k: "İbn Sînâ, el-Kânûn", d: "Toz tarçını (özellikle Çin tarçını) her gün yüksek miktarda kullanmayın." }
],
karanfil: [
  { t: "haricen", b: "Diş ağrısında karanfil", m: "1 tane karanfil", y: "Ağrıyan dişin yanına koyup yavaşça çiğneyin veya bekletin.", z: "haricen", s: "Dişçiye gidene kadar geçici", f: "Diş ağrısını geçici hafifletme", k: "İbnü'l-Baytâr, el-Câmi'", d: "Karanfil yağı diş etini yakabilir; çocuklarda kullanılmaz." },
  { t: "gida", b: "Ağız tazeleyici", m: "1–2 karanfil", y: "Yemekten sonra ağızda tutup çiğneyin.", z: "tok", s: "Gerektiğinde", f: "Ağız kokusu, hazım", k: "İbn Sînâ, el-Kânûn" }
],
karabiber: [
  { t: "gida", b: "Yemekte karabiber", m: "Taze çekilmiş karabiber", y: "Yemeklere çeşni olarak ekleyin.", z: "tok", s: "Ölçülü", f: "İştah açma, hazmı kolaylaştırma", k: "İbn Sînâ, el-Kânûn" },
  { t: "karisim", b: "Ballı karabiber (soğuk öksürük)", m: "1 tatlı kaşığı bal · 1 tutam karabiber", y: "Karıştırıp yavaşça yalayın.", z: "tok", s: "Günde 1–2 kez, birkaç gün", f: "Balgamlı öksürük", k: "Geleneksel kullanım", d: "Mide yarası olanlar kullanmamalı." }
],
kakule: [
  { t: "gida", b: "Kakuleli kahve / çay", m: "1–2 kakule tanesi", y: "Tanesini ezip kahveye veya çaya ekleyin.", z: "tok", s: "Günde 1 kez", f: "Hazım, bulantı, ağız kokusu", k: "İbn Sînâ, el-Kânûn" }
],
muskat: [
  { t: "gida", b: "Çeşni olarak", m: "Bir tutam (bıçak ucu) rendelenmiş muskat", y: "Sütlü tatlılara, beşamel ve çorbalara ekleyin.", z: "tok", s: "Yalnızca çeşni miktarında", f: "Hazım, mide", k: "Geleneksel kullanım", d: "İlaç olarak kaşıkla alınmaz; fazlası zehirlenme yapar." }
],
zerdecal: [
  { t: "karisim", b: "Zerdeçallı süt (altın süt)", m: "1 su bardağı süt · ½ çay kaşığı zerdeçal · 1 tutam karabiber · ½ tatlı kaşığı bal", y: "Sütü zerdeçal ve karabiberle ısıtın (kaynatmayın), ılınınca bal ekleyin.", z: "yatmadan", s: "Günde 1 bardak", f: "Eklem ağrısı, genel kuvvet", k: "Geleneksel kullanım (karabiber emilimi artırır)", d: "Safra taşı ve kan sulandırıcı kullananlar dikkat." }
],
sarimsak: [
  { t: "karisim", b: "Ballı sarımsak", m: "1 diş sarımsak (ince doğranmış) · 1 tatlı kaşığı bal", y: "Sarımsağı doğrayıp 10 dakika bekletin, balla karıştırıp yiyin.", z: "tok", s: "Günde 1 kez, soğuk algınlığı döneminde", f: "Soğuk algınlığı, balgam, bağışıklık", k: "İbn Sînâ, el-Kânûn; geleneksel kullanım", d: "Aç karnına mideyi yakabilir. Kan sulandırıcı kullananlar dikkat." },
  { t: "gida", b: "Yoğurtlu sarımsak", m: "Yoğurt · 1 diş ezilmiş sarımsak", y: "Yemeğin yanında yiyin.", z: "tok", s: "Haftada birkaç kez", f: "Sindirim, genel kuvvet", k: "Geleneksel kullanım" }
],
sogan: [
  { t: "karisim", b: "Soğan şurubu (öksürük)", m: "1 kuru soğan (ince dilimlenmiş) · 2–3 yemek kaşığı bal veya şeker", y: "Soğan dilimlerini kavanozda balla kat kat dizin, 6–8 saat bekletin; çıkan şurubu süzün.", z: "tok", s: "Günde 3 kez 1 tatlı kaşığı, birkaç gün", f: "Öksürük, boğaz", k: "Halk geleneği" },
  { t: "gida", b: "Yolculukta soğan", m: "Çiğ veya pişmiş soğan", y: "Yemeklerle birlikte yiyin.", z: "tok", s: "Yolculuklarda", f: "Farklı suların zararına karşı", k: "İbn Sînâ, el-Kânûn" }
],
biberiye: [
  { t: "cay", b: "Biberiye çayı", m: "½ çay kaşığı kuru biberiye · 1 su bardağı sıcak su", y: "5–7 dakika demleyin.", z: "ac", s: "Sabahları 1 fincan, en fazla 2 hafta", f: "Zihin açıklığı, uyuşukluk, hazım", k: "İbn Sînâ, el-Kânûn; Gâfikî" },
  { t: "haricen", b: "Biberiye saç suyu", m: "2 yemek kaşığı biberiye · 1 litre su", y: "10 dakika kaynatın, ılınınca son durulama suyu olarak kullanın.", z: "haricen", s: "Haftada 2–3 kez", f: "Kepek, saç dipleri", k: "İbnü'l-Baytâr, el-Câmi'" }
],
adacayi: [
  { t: "gargara", b: "Adaçayı gargarası", m: "1 tatlı kaşığı adaçayı · 1 su bardağı sıcak su", y: "10 dakika demleyin, ılıkken gargara yapın.", z: "serbest", s: "Günde 3–4 kez", f: "Boğaz ağrısı, diş eti iltihabı, ağız yarası", k: "Antâkî, Tezkire" },
  { t: "cay", b: "Adaçayı", m: "½ çay kaşığı adaçayı · 1 su bardağı sıcak su · limon", y: "5 dakika demleyin.", z: "tok", s: "Günde 1 fincan, en fazla 1–2 hafta", f: "Hazımsızlık, soğuk algınlığı", k: "Geleneksel kullanım", d: "Uzun süreli ve yoğun içilmez; hamilelikte ve emzirmede kullanılmaz." }
],
gul: [
  { t: "serbet", b: "Gül şerbeti", m: "1 avuç kokulu gül yaprağı (ilaçsız) · 1 litre su · şeker veya bal · ½ limon", y: "Yaprakları sıcak suda 20 dakika bekletin, süzün, tatlandırıp limon ekleyin, soğutun.", z: "serbest", s: "Yaz günlerinde", f: "Serinletir, kalbe ferahlık, mide", k: "İbn Sînâ, el-Edviyetü'l-Kalbiyye" },
  { t: "haricen", b: "Gül suyu kompresi", m: "Gül suyu · temiz pamuk veya bez", y: "Soğutulmuş gül suyunu beze emdirip alına veya kapalı göz kapaklarına koyun.", z: "haricen", s: "Gerektiğinde", f: "Sıcak baş ağrısı, göz yorgunluğu, ferahlık", k: "İbn Sînâ, el-Kânûn" }
],
menekse: [
  { t: "cay", b: "Menekşe çiçeği çayı", m: "1 tatlı kaşığı kuru menekşe çiçeği · 1 su bardağı sıcak su · bal", y: "10 dakika demleyin, ılınınca bal ekleyin.", z: "yatmadan", s: "Günde 1–2 fincan", f: "Kuru öksürük, boğaz, uykusuzluk", k: "İbn Sînâ, el-Kânûn; Râzî", d: "Yalnızca çiçek ve yaprak kullanılır; kökü kusturur." }
],
nilufer: [
  { t: "serbet", b: "Nilüfer şerbeti", m: "Kurutulmuş nilüfer çiçeği · su · şeker", y: "Çiçekleri sıcak suda 15 dakika bekletin, süzün, tatlandırıp soğutun.", z: "serbest", s: "Ara sıra", f: "Hararet, susuzluk", k: "İbn Sînâ, el-Kânûn; Osmanlı şerbet geleneği", d: "Hamilelikte ve sakinleştirici ilaçlarla kullanılmaz." }
],
papatya: [
  { t: "cay", b: "Papatya çayı", m: "1 tatlı kaşığı kuru papatya · 1 su bardağı sıcak su · bal", y: "5–10 dakika kapağı kapalı demleyin.", z: "yatmadan", s: "Günde 1–3 fincan", f: "Sindirim sancısı, gerginlik, uyku", k: "İbn Sînâ, el-Kânûn; geleneksel kullanım" },
  { t: "haricen", b: "Papatya oturma banyosu / kompres", m: "3 yemek kaşığı papatya · 1 litre su", y: "Demleyip ılıtın; kompres yapın veya leğende oturma banyosu olarak kullanın.", z: "haricen", s: "Günde 1 kez", f: "Şişlik, cilt tahrişi, kasık ağrısı", k: "İbn Sînâ, el-Kânûn" }
],
mercankosk: [
  { t: "cay", b: "Mercanköşk çayı", m: "1 çay kaşığı mercanköşk · 1 su bardağı sıcak su", y: "5 dakika demleyin.", z: "tok", s: "Günde 1–2 fincan", f: "Gaz, baş ağrısı, burun tıkanıklığı", k: "İbn Sînâ, el-Kânûn" },
  { t: "haricen", b: "Buhar", m: "1 yemek kaşığı mercanköşk · bir kase sıcak su", y: "Sıcak suya atıp başınızı havluyla örterek buharını soluyun.", z: "haricen", s: "Günde 1–2 kez", f: "Burun tıkanıklığı", k: "İbn Sînâ, el-Kânûn", d: "Kaynar suyla yüz yakılmamasına dikkat; çocuklarda yapılmaz." }
],
meyan: [
  { t: "serbet", b: "Meyan şerbeti", m: "1 yemek kaşığı kıyılmış meyan kökü · 1 litre su", y: "Kökü suda bir gece bekletin, süzüp soğuk için.", z: "serbest", s: "Günde 1 bardak, en fazla 1 hafta", f: "Kuru öksürük, boğaz, mide yanması", k: "İbn Sînâ, el-Kânûn; Anadolu şerbet geleneği", d: "Tansiyon, kalp, böbrek hastaları ve hamileler kesinlikle içmemeli." }
],
hindiba: [
  { t: "gida", b: "Hindiba salatası", m: "Hindiba yaprakları · zeytinyağı · limon", y: "Taze yaprakları salata olarak yiyin.", z: "once", s: "Haftada birkaç kez", f: "Karaciğer, safra, hararet", k: "İbn Sînâ, el-Kânûn" },
  { t: "cay", b: "Hindiba kökü kahvesi", m: "1 tatlı kaşığı kavrulmuş hindiba kökü · 1 su bardağı su", y: "5 dakika kaynatıp süzün.", z: "tok", s: "Günde 1 fincan", f: "Hazım, karaciğer", k: "Geleneksel kullanım" }
],
ebegumeci: [
  { t: "cay", b: "Ebegümeci çayı", m: "1 tatlı kaşığı kuru ebegümeci çiçeği/yaprağı · 1 su bardağı sıcak su · bal", y: "10 dakika demleyin.", z: "serbest", s: "Günde 2–3 fincan", f: "Kuru öksürük, boğaz tahrişi", k: "İbn Sînâ, el-Kânûn" },
  { t: "gida", b: "Ebegümeci yemeği", m: "Taze ebegümeci · soğan · bulgur veya pirinç · zeytinyağı", y: "Ispanak yemeği gibi pişirin.", z: "tok", s: "Mevsiminde", f: "Kabızlık, bağırsak", k: "Râzî, Menâfiu'l-Ağdiye" }
],
hatmi: [
  { t: "cay", b: "Hatmi çiçeği çayı", m: "1 tatlı kaşığı hatmi çiçeği veya kökü · 1 su bardağı ılık su", y: "Kökse ılık suda 1–2 saat bekletin; çiçekse 10 dakika demleyin.", z: "serbest", s: "Günde 2–3 fincan", f: "Kuru öksürük, boğaz, ses kısıklığı", k: "İbn Sînâ, el-Kânûn", d: "Başka ilaçlarla arasına 1–2 saat koyun." }
],
sinirliot: [
  { t: "haricen", b: "Yaprak sargısı", m: "Temiz sinirli ot yaprağı", y: "Yaprağı yıkayıp hafifçe ezin, küçük sıyrık veya böcek ısırığının üstüne koyup sarın.", z: "haricen", s: "Günde 2 kez değiştirin", f: "Küçük yaralar, sıyrıklar", k: "İbn Sînâ, el-Kânûn; İbnü'l-Baytâr", d: "Derin, kirli veya iltihaplı yaralarda hekime başvurun." }
],
isirgan: [
  { t: "cay", b: "Isırgan çayı", m: "1 tatlı kaşığı kuru ısırgan yaprağı · 1 su bardağı sıcak su", y: "10 dakika demleyin.", z: "tok", s: "Günde 1–2 fincan, en fazla 3 hafta", f: "Balgam, idrar söktürme", k: "İbn Sînâ, el-Kânûn" },
  { t: "gida", b: "Isırgan çorbası", m: "Taze ısırgan (eldivenle toplanır) · soğan · un veya pirinç", y: "Haşlayıp çorba olarak pişirin; pişince batıcılığı kaybolur.", z: "serbest", s: "İlkbaharda", f: "Kuvvet", k: "Geleneksel kullanım" }
],
tere: [
  { t: "gida", b: "Taze tere", m: "Bir demet tere", y: "Salata veya ekmek arasında yiyin.", z: "tok", s: "Haftada birkaç kez", f: "Balgam, iştah", k: "İbn Sînâ, el-Kânûn", d: "Tohumu hamilelikte kullanılmaz." }
],
maydanoz: [
  { t: "cay", b: "Maydanoz suyu", m: "1 demet maydanoz · 1 litre su", y: "5 dakika kaynatıp süzün, gün içinde için.", z: "serbest", s: "Birkaç gün", f: "İdrar söktürme", k: "İbn Sînâ, el-Kânûn", d: "Hamilelikte ve böbrek hastalığında içilmez; tohum kullanılmaz." }
],
kereviz: [
  { t: "gida", b: "Zeytinyağlı kereviz", m: "Kereviz kökü · havuç · limon · zeytinyağı", y: "Zeytinyağlı yemek olarak pişirin.", z: "tok", s: "Haftada 1–2 kez", f: "İdrar, gaz, hazım", k: "İbn Sînâ, el-Kânûn" }
],
ayva: [
  { t: "karisim", b: "Ayva çekirdeği jölesi", m: "1 tatlı kaşığı bütün ayva çekirdeği · ½ su bardağı ılık su", y: "Çekirdekleri ezmeden suda 1–2 saat bekletin; oluşan jöleyi süzüp yavaşça yudumlayın.", z: "serbest", s: "Günde 2 kez, birkaç gün", f: "Boğaz pürüzlülüğü, kuru öksürük", k: "İbn Sînâ, el-Kânûn", d: "Çekirdekler asla ezilmez veya yenmez." },
  { t: "gida", b: "Haşlanmış ayva", m: "1 ayva", y: "Kabuğuyla haşlayın veya fırınlayın.", z: "once", s: "Gerektiğinde", f: "İshal, mide zayıflığı", k: "İbn Sînâ, el-Kânûn" }
],
elma: [
  { t: "gida", b: "Rendelenmiş / pişmiş elma", m: "1 elma", y: "Kabuğunu soyup rendeleyin veya fırında pişirin.", z: "serbest", s: "Gerektiğinde", f: "Hafif ishal, mide hassasiyeti", k: "Râzî, Menâfiu'l-Ağdiye" }
],
uzum: [
  { t: "gida", b: "Suda bekletilmiş kuru üzüm", m: "1 avuç çekirdeksiz kuru üzüm · su", y: "Akşamdan suya koyun, sabah üzümleri yiyip suyunu için.", z: "ac", s: "Her sabah", f: "Kuvvet, kabızlık, göğüs", k: "İbn Sînâ, el-Kânûn; İbn Kayyim" }
],
hunnap: [
  { t: "cay", b: "Hünnap çayı", m: "5–6 kuru hünnap · 2 su bardağı su", y: "15 dakika kaynatın, süzüp meyveleri de yiyin.", z: "yatmadan", s: "Günde 1 fincan", f: "Kuru öksürük, boğaz, uyku", k: "İbn Sînâ, el-Kânûn; Antâkî" }
],
demirhindi: [
  { t: "serbet", b: "Demirhindi şerbeti", m: "50 g demirhindi özü · 1 litre su · şeker", y: "Özü ılık suda 2 saat bekletin, ezip süzün, tatlandırıp soğutun.", z: "serbest", s: "Yaz aylarında, ölçülü", f: "Hararet, susuzluk, bulantı", k: "İbn Sînâ, el-Kânûn; Osmanlı şerbet geleneği", d: "Hafif müshildir; fazlası ishal yapar." }
],
sumak: [
  { t: "serbet", b: "Sumak şerbeti", m: "2 yemek kaşığı sumak · 1 litre soğuk su · şeker", y: "Sumağı suda 1 saat bekletin, süzüp tatlandırın.", z: "tok", s: "Yaz aylarında", f: "Mide, iştah, hafif ishal", k: "İbn Sînâ, el-Kânûn; geleneksel kullanım" }
],
mastaki: [
  { t: "gida", b: "Damla sakızı çiğneme", m: "2–3 tane damla sakızı", y: "Ağızda yumuşayınca sakız gibi çiğneyin.", z: "tok", s: "Günde 1–2 kez", f: "Ağız kokusu, diş eti, hazım", k: "İbn Sînâ, el-Kânûn" }
],
kundur: [
  { t: "cay", b: "Günlük suyu", m: "3–4 küçük parça günlük (kündür) · 1 su bardağı su", y: "Bir gece suda bekletin, sabah suyunu için.", z: "ac", s: "Günde 1 kez, en fazla 2 hafta", f: "Hafıza ve zihin açıklığı (geleneksel inanış), mide", k: "İbn Sînâ, el-Kânûn (hafızayı güçlendirir)", d: "Hamilelikte kullanılmaz. Gıda saflığında ürün olmalı." }
],
sabir: [
  { t: "haricen", b: "Aloe vera jeli", m: "Taze aloe vera yaprağının içindeki şeffaf jel", y: "Yaprağı kesip sarı sıvının akmasını bekleyin, yıkayın; şeffaf jeli hafif yanık veya güneş yanığına sürün.", z: "haricen", s: "Günde 2–3 kez", f: "Hafif yanık, güneş yanığı, cilt tahrişi", k: "Geleneksel kullanım", d: "Ağızdan kullanılmaz. Ağır yanıklarda hekime başvurun." }
],
badem: [
  { t: "gida", b: "Suda bekletilmiş badem", m: "7–10 tatlı badem · su", y: "Akşamdan suya koyun, sabah kabuğunu soyup yiyin.", z: "ac", s: "Her sabah", f: "Göğüs, zihin, genel kuvvet", k: "İbn Sînâ, el-Kânûn; geleneksel kullanım" },
  { t: "haricen", b: "Badem yağı", m: "Tatlı badem yağı", y: "Kuru cilde ve saç uçlarına birkaç damla sürün.", z: "haricen", s: "Gerektiğinde", f: "Kuru cilt", k: "İbn Sînâ, el-Kânûn", d: "Acı badem yenmez." }
],
ceviz: [
  { t: "gida", b: "Ceviz ve incir", m: "2–3 ceviz içi · 2 kuru incir", y: "Birlikte yiyin.", z: "ac", s: "Her sabah", f: "Kuvvet, zihin, kabızlık", k: "İbn Sînâ, el-Kânûn (incirle birlikte)" }
],
fistik: [
  { t: "gida", b: "Çiğ fıstık", m: "1 avuç kavrulmamış, tuzsuz Antep fıstığı", y: "Ara öğün olarak yiyin.", z: "serbest", s: "Günde 1 avuç", f: "Kuvvet, kalp", k: "İbn Sînâ, el-Kânûn" }
],
susam: [
  { t: "karisim", b: "Tahin-pekmez", m: "1 yemek kaşığı tahin · 1 yemek kaşığı üzüm veya keçiboynuzu pekmezi", y: "Karıştırıp ekmekle yiyin.", z: "ac", s: "Kışın her sabah", f: "Kuvvet, göğüs, kuru öksürük", k: "Geleneksel kullanım; İbn Sînâ (susam göğsü yumuşatır)" }
],
keten: [
  { t: "karisim", b: "Keten tohumlu yoğurt", m: "1 yemek kaşığı öğütülmüş keten tohumu · 1 kase yoğurt · 1 bardak su", y: "Yoğurda karıştırıp yiyin, ardından mutlaka bir bardak su için.", z: "serbest", s: "Günde 1 kez", f: "Kabızlık", k: "Geleneksel kullanım", d: "Bol su ile alınmalı." },
  { t: "haricen", b: "Keten tohumu lapası", m: "2 yemek kaşığı keten tohumu · su", y: "Kıvamlı lapa olana kadar pişirin, ılıyınca beze yayıp şişliğin üzerine koyun.", z: "haricen", s: "Günde 1–2 kez", f: "Sertleşmiş şişlik ve çıbanları yumuşatma", k: "İbn Sînâ, el-Kânûn", d: "Ciltte yanık yapmayacak sıcaklıkta olmalı." }
],
mercimek: [
  { t: "gida", b: "Kimyonlu mercimek çorbası", m: "Kırmızı mercimek · soğan · havuç · kimyon · limon", y: "Çorba olarak pişirin, kimyon ve limonla sunun.", z: "serbest", s: "Haftada birkaç kez", f: "Hafif mide, kuvvet", k: "Râzî, Menâfiu'l-Ağdiye (zararı kimyon ve sirkeyle giderilir)" }
],
nohut: [
  { t: "gida", b: "Nohut suyu", m: "1 su bardağı nohut · su", y: "Nohutu haşlayın; suyunu çorba gibi için.", z: "serbest", s: "Haftada birkaç kez", f: "İdrar söktürme, kuvvet", k: "Râzî, Menâfiu'l-Ağdiye" }
],
bugday: [
  { t: "cay", b: "Kepek suyu", m: "2 yemek kaşığı buğday kepeği · 2 su bardağı su · bal", y: "10 dakika kaynatıp süzün, ballı için.", z: "serbest", s: "Günde 1–2 fincan", f: "Öksürük, göğüs", k: "İbn Sînâ, el-Kânûn" }
],
pirinc: [
  { t: "gida", b: "Pirinç lapası", m: "½ su bardağı pirinç · bol su", y: "Pirinci lapa kıvamına gelene dek pişirin; az tuzla yiyin.", z: "serbest", s: "İshal süresince", f: "İshal, mide hassasiyeti", k: "İbn Sînâ, el-Kânûn", d: "Bol sıvı alın; ishal 2 günden uzun sürerse hekime başvurun." }
],
marul: [
  { t: "gida", b: "Akşam marul salatası", m: "Marul · zeytinyağı · limon", y: "Akşam yemeğinde salata olarak yiyin.", z: "tok", s: "Akşamları", f: "Hararet, uyku", k: "İbn Sînâ, el-Kânûn" }
],
hiyar: [
  { t: "gida", b: "Hurma ile salatalık", m: "Taze salatalık · birkaç hurma", y: "Birlikte yiyin.", z: "serbest", s: "Yaz aylarında", f: "Serinletme, susuzluk", k: "Buhârî ve Müslim'deki hadis" },
  { t: "haricen", b: "Salatalık dilimleri", m: "Soğuk salatalık dilimleri", y: "Kapalı göz kapaklarının üzerine 10 dakika koyun.", z: "haricen", s: "Gerektiğinde", f: "Göz yorgunluğu, şişlik", k: "Geleneksel kullanım" }
],
semizotu: [
  { t: "gida", b: "Yoğurtlu semizotu", m: "Semizotu · yoğurt · sarımsak", y: "Semizotunu doğrayıp yoğurtla karıştırın.", z: "tok", s: "Yaz aylarında", f: "Hararet, susuzluk", k: "İbn Sînâ, el-Kânûn" }
],
havuc: [
  { t: "gida", b: "Pişmiş havuç", m: "Havuç · zeytinyağı", y: "Haşlayarak veya zeytinyağlı pişirerek yiyin.", z: "tok", s: "Haftada birkaç kez", f: "Kuvvet, idrar", k: "Râzî, Menâfiu'l-Ağdiye (pişmiş yenmesi)" }
],
turp: [
  { t: "karisim", b: "Ballı kara turp", m: "1 kara turp · bal", y: "Turpun ortasını oyup bal doldurun, 6–8 saat bekletin; çıkan sıvıyı içilir.", z: "tok", s: "Günde 2–3 kez 1 tatlı kaşığı, birkaç gün", f: "Balgamlı öksürük", k: "Halk geleneği", d: "Mide hassasiyeti olanlar dikkat." }
],
pirasa: [
  { t: "gida", b: "Zeytinyağlı pırasa", m: "Pırasa · havuç · pirinç · zeytinyağı", y: "Haşlayıp suyunu döktükten sonra pişirin.", z: "tok", s: "Kışın", f: "İdrar, göğüs", k: "Râzî, Menâfiu'l-Ağdiye (haşlanıp suyu dökülür)" }
],
ispanak: [
  { t: "gida", b: "Ispanak yemeği", m: "Ispanak · soğan · zeytinyağı · yoğurt", y: "Pişirip yoğurtla yiyin.", z: "tok", s: "Haftada 1–2 kez", f: "Göğüs, bağırsak", k: "Râzî, Menâfiu'l-Ağdiye" }
],
defne: [
  { t: "gida", b: "Yemekte defne", m: "1–2 kuru defne yaprağı", y: "Kuru baklagil ve et yemeklerine pişirirken atın, servis öncesi çıkarın.", z: "tok", s: "Yemeklerde", f: "Hazım, gaz", k: "İbn Sînâ, el-Kânûn", d: "Yaprak yutulmaz. Zakkumla karıştırılmamalı." }
],
melisa: [
  { t: "cay", b: "Melisa (oğulotu) çayı", m: "1 tatlı kaşığı kuru melisa · 1 su bardağı sıcak su · bal", y: "5–7 dakika kapağı kapalı demleyin.", z: "yatmadan", s: "Günde 1–2 fincan", f: "Hüzün, sıkıntı, çarpıntı hissi, uyku", k: "İbn Sînâ, el-Edviyetü'l-Kalbiyye", d: "Tiroit ilacı kullananlar dikkat." }
],
kahve: [
  { t: "gida", b: "Türk kahvesi", m: "1 tatlı kaşığı kahve · 1 fincan su · isteğe göre kakule", y: "Cezvede pişirip yanında suyla için.", z: "tok", s: "Günde 1–2 fincan", f: "Uyanıklık, rehavet", k: "Antâkî, Tezkire", d: "Akşam içilirse uykusuzluk yapar; çarpıntı ve reflüde azaltın." }
],
erik: [
  { t: "gida", b: "Suda bekletilmiş kuru erik", m: "4–5 kuru erik · su", y: "Akşamdan suya koyun, sabah erikleri yiyip suyunu için.", z: "ac", s: "Her sabah", f: "Kabızlık", k: "İbn Sînâ, el-Kânûn; geleneksel kullanım" }
],
seftali: [
  { t: "gida", b: "Yemekten önce şeftali", m: "1 şeftali", y: "Yemekten önce yiyin; yemekten sonra yenirse midede bozulur.", z: "once", s: "Mevsiminde", f: "Bağırsakları yumuşatma, serinletme", k: "İbn Sînâ, el-Kânûn" }
],
dut: [
  { t: "gargara", b: "Kara dut şurubu ile çalkalama", m: "1 yemek kaşığı kara dut şurubu (pekmezi) · ½ su bardağı ılık su", y: "Karıştırıp ağızda ve boğazda çalkalayın, sonra yutabilirsiniz.", z: "tok", s: "Günde 2–3 kez", f: "Ağız yaraları, boğaz ağrısı", k: "İbn Sînâ, el-Kânûn" }
],
kayisi: [
  { t: "gida", b: "Kuru kayısı", m: "4–5 kuru kayısı (suda bekletilmiş)", y: "Akşamdan suya koyup sabah yiyin.", z: "ac", s: "Her sabah", f: "Kabızlık, kuvvet", k: "İbn Sînâ, el-Kânûn (kurusu daha zararsızdır)", d: "Acı kayısı çekirdeği yenmez." }
],
armut: [
  { t: "gida", b: "Yemekten sonra armut", m: "1 armut", y: "Yemekten sonra yiyin.", z: "tok", s: "Mevsiminde", f: "Mideyi güçlendirme", k: "Râzî, Menâfiu'l-Ağdiye" }
],
muz: [
  { t: "gida", b: "Ballı muz", m: "1 muz · birkaç damla bal veya 1 tutam zencefil", y: "Ezip karıştırarak yiyin.", z: "serbest", s: "Gerektiğinde", f: "Boğaz pürüzlülüğü, kuvvet", k: "İbn Sînâ, el-Kânûn (zararı bal veya zencefille giderilir)" }
],
keciboynuzu: [
  { t: "karisim", b: "Keçiboynuzu pekmezi", m: "1 yemek kaşığı keçiboynuzu pekmezi · isteğe göre tahin", y: "Doğrudan veya tahinle karıştırıp yiyin.", z: "ac", s: "Her sabah", f: "Öksürük, kuvvet", k: "İbn Sînâ, el-Kânûn" }
],
mahlep: [
  { t: "gida", b: "Mahlepli çörek", m: "1 çay kaşığı öğütülmüş mahlep", y: "Hamur işlerine ekleyin.", z: "serbest", s: "Gıda miktarında", f: "Koku, hazım", k: "Antâkî, Tezkire; geleneksel kullanım" }
],
yasemin: [
  { t: "haricen", b: "Koku olarak", m: "Taze yasemin çiçekleri", y: "Odaya koyun veya ara ara koklayın.", z: "haricen", s: "Gerektiğinde", f: "Ferahlık, soğuk baş ağrısı", k: "İbn Sînâ, el-Kânûn" }
],
kapari: [
  { t: "gida", b: "Kapari turşusu", m: "Kapari tomurcukları turşusu", y: "Yemeklerin yanında az miktarda yiyin.", z: "once", s: "Ölçülü", f: "İştah açma", k: "İbn Sînâ, el-Kânûn" }
],
patlican: [
  { t: "gida", b: "Doğru pişirilmiş patlıcan", m: "Patlıcan · tuz · zeytinyağı · sirke veya sarımsaklı yoğurt", y: "Patlıcanı tuzlu suda 20 dakika bekletip acısını alın, sonra iyice pişirin veya közleyin.", z: "tok", s: "Haftada 1–2 kez", f: "Gıda olarak", k: "İbn Sînâ, el-Kânûn; Râzî (iyice pişirilmesi)" }
],
salgam: [
  { t: "gida", b: "Şalgam yemeği", m: "Şalgam · et veya nohut · soğan", y: "İki kez haşlayıp suyunu döktükten sonra yemek olarak pişirin.", z: "tok", s: "Kışın", f: "Kuvvet, idrar", k: "Râzî, Menâfiu'l-Ağdiye" }
],
pancar: [
  { t: "gida", b: "Pazı ve arpa çorbası", m: "Pazı · arpa (veya arpa şehriye) · soğan · zeytinyağı", y: "Arpayı haşlayıp doğranmış pazı ile birlikte çorba olarak pişirin.", z: "serbest", s: "Hastalık sonrası", f: "Nekahat döneminde hafif ve besleyici gıda", k: "Tirmizî ve Ebû Dâvûd'daki hadis" }
],
bakla: [
  { t: "gida", b: "Kimyonlu bakla", m: "Bakla · kimyon · zeytinyağı · dereotu", y: "Kabuğunu soyup kimyonla pişirin.", z: "tok", s: "Ölçülü", f: "Göğüs, gıda", k: "İbn Sînâ, el-Kânûn (kimyonla pişirilir)", d: "G6PD eksikliği (favizm) olanlar asla yememeli." }
],
lahana: [
  { t: "haricen", b: "Lahana yaprağı kompresi", m: "Temiz lahana yaprağı", y: "Yaprağı yıkayıp merdaneyle hafifçe ezin, şiş bölgeye koyup sarın.", z: "haricen", s: "Günde 1–2 kez", f: "Şişlik", k: "İbn Sînâ, el-Kânûn; İbnü'l-Baytâr" }
],
dereotu: [
  { t: "cay", b: "Dereotu tohumu çayı", m: "½ çay kaşığı dereotu tohumu · 1 su bardağı sıcak su", y: "Tohumu ezip 10 dakika demleyin.", z: "tok", s: "Günde 1–2 fincan", f: "Gaz, hıçkırık", k: "İbn Sînâ, el-Kânûn" }
],
kisnis: [
  { t: "cay", b: "Kişniş tohumu çayı", m: "½ çay kaşığı kişniş tohumu · 1 su bardağı sıcak su", y: "Ezip 10 dakika demleyin.", z: "tok", s: "Günde 1 fincan", f: "Bulantı, hazımsızlık", k: "İbn Sînâ, el-Kânûn" }
],
cemen: [
  { t: "cay", b: "Çemen çayı", m: "½ çay kaşığı çemen tohumu · 1 su bardağı su · bal", y: "5 dakika kaynatıp süzün, ballı için.", z: "tok", s: "Günde 1 fincan, en fazla 2 hafta", f: "Balgam, öksürük", k: "İbn Sînâ, el-Kânûn", d: "Hamilelikte kullanılmaz. Şeker ilacı ve kan sulandırıcıyla etkileşebilir." }
],
kuskonmaz: [
  { t: "gida", b: "Kuşkonmaz", m: "Taze kuşkonmaz · zeytinyağı · limon", y: "Haşlayıp veya ızgara yapıp yiyin.", z: "tok", s: "Mevsiminde", f: "İdrar söktürme", k: "İbn Sînâ, el-Kânûn" }
],
enginar: [
  { t: "gida", b: "Zeytinyağlı enginar", m: "Enginar · limon · dereotu · zeytinyağı", y: "Zeytinyağlı yemek olarak pişirin; pişirme suyunu da içebilirsiniz.", z: "tok", s: "Haftada 1–2 kez", f: "Hazım, safra, idrar", k: "İbnü'l-Baytâr, el-Câmi'; geleneksel kullanım" }
]
};

/* Evde tarif verilmeyen bitkiler ve nedeni */
window.TARIF_YOK = {
  kust: "Piyasada sahte ve zararlı bitkilerle karışık ürünler yaygın olduğu için ev tarifi verilmez.",
  sinameki: "Güçlü bir müshildir; yalnızca hekim önerisiyle ve eczaneden alınan dozu belli ürünlerle kullanılmalıdır.",
  kafur: "Ağızdan alınması zehirlidir; ev tarifi verilmez.",
  ud: "Yalnızca tütsü olarak kullanılır; ağızdan alınmaz.",
  yarpuz: "Karaciğere zararlı madde (pulegon) içerdiği için ev tarifi verilmez.",
  pelin: "Sinir sistemine zararlı tuyon içerdiği için ev tarifi verilmez.",
  ravent: "Güçlü müshildir ve yaprakları zehirlidir; ev tarifi verilmez.",
  kantaron: "Birçok ilacın (doğum kontrol hapı, antidepresan, kan sulandırıcı) etkisini bozduğu için ev tarifi verilmez. Kullanmadan önce mutlaka hekime danışın.",
  hintyagi: "Tohumu ölümcül zehirlidir; yağı da hekim önerisi olmadan kullanılmamalıdır.",
  hashas: "Uyuşturucu ve yasal olarak kontrol altındadır; kesinlikle kullanılmaz.",
  hanzal: "Zehirlidir; kesinlikle kullanılmaz.",
  nergis: "Soğanı zehirlidir; ağızdan kullanılmaz.",
  susen: "Taze kökü tahriş edicidir; ev tarifi verilmez.",
  hiyarsenbe: "Müshildir; hekim önerisi olmadan kullanılmamalıdır.",
  ardic: "Böbreğe zarar verebileceği için ev tarifi verilmez.",
  mazi: "Çok güçlü büzüştürücüdür; ağızdan kullanım önerilmez.",
  murr: "Ağızdan kullanım hekim gözetiminde olmalıdır.",
  sandal: "Uçucu yağı ağızdan alınmaz; ev tarifi verilmez.",
  hayit: "Hormonları etkilediği için yalnızca hekim önerisiyle kullanılmalıdır.",
  ilgin: "Ev kullanımı için yeterli güvenlik bilgisi yoktur.",
  sebestan: "Ev kullanımı için yeterli güvenlik bilgisi yoktur.",
  kina: "Yalnızca dıştan, doğal (Lawsonia) kına olarak saça ve cilde uygulanır; \"siyah kına\" kullanılmaz."
};
