/* İLM-İ ŞİFÂ — Bitkiler (1. bölüm: Kur'an ve hadiste geçenler, baharatlar)
   mizac: s = sıcaklık (sıcak/soğuk/mutedil), n = nem (kuru/yaş/mutedil), d = derece (1–4; klasik kaynaklar arasında farklılık gösterebilir)
   kaynaklar: a = âlim id, e = eser id, m = özetlenmiş görüş (birebir çeviri değildir) */

window.BITKILER = (window.BITKILER || []).concat([
{
  id: "corekotu", ad: "Çörek Otu", digerAd: "Siyah tohum, Şûnîz",
  arapca: "الحبة السوداء / الشونيز", okunus: "el-Habbetü's-Sevdâ / eş-Şûnîz", latin: "Nigella sativa",
  gruplar: ["nebevi", "baharat", "tohum"], kisim: "Tohum ve yağı",
  mizac: { s: "sıcak", n: "kuru", d: "3" },
  sistemler: ["solunum", "sindirim", "parazit", "kadin", "idrar", "genel", "cilt"],
  ozet: "İslam tıbbında en çok övülen tohumlardan biri. Balgamı kesen, gazı dağıtan ve soğuktan kaynaklanan rahatsızlıklara iyi gelen kuvvetli bir ilaç sayılmıştır.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Balgamı keser ve inceltir, gazları dağıtır. Kavrulup bir beze sarılarak koklanması soğuk nezleye iyi gelir. Bağırsak kurtlarını düşürür, idrar ve adet söktürür. Sirkeyle karıştırılıp sürülmesi siğil ve bazı cilt lekelerine faydalıdır. Ruhu bezginlikten kurtarıp canlandırdığını da kaydeder." },
    { a: "baytar", e: "cami", m: "Dioskorides ve Câlînûs'tan aktararak, ezilip suyla içilmesinin nefes darlığına iyi geldiğini; yağının baş ağrısında alına sürüldüğünü yazar." },
    { a: "ibnkayyim", e: "tibbinebevi", m: "Hadisi naklettikten sonra, 'her derde şifa' ifadesinin soğuk ve rutubetten doğan hastalıklar için olduğunu, sıcak hastalıklarda başka ilaçlarla birlikte kullanıldığında da etkisini artıran bir yardımcı olduğunu açıklar." },
    { a: "antaki", e: "tezkire", m: "Mide ve bağırsaktaki gazları gidermede, soğuk algınlığında ve hafızayı güçlendirmede kullanıldığını kaydeder." }
  ],
  nebevi: { tur: "Hadis", metin: "\"Bu çörek otunda ölümden başka her derde şifa vardır.\"", kaynak: "Buhârî, Tıb; Müslim, Selâm" },
  modern: "Etken maddesi timokinon üzerinde antioksidan ve iltihap giderici etkiler araştırılmaktadır.",
  dikkat: "Hamilelikte yüksek miktarda kullanılmamalı. Kan sulandırıcı veya şeker ilacı kullananlar doktora danışmalı."
},
{
  id: "bal", ad: "Bal", digerAd: "Asel",
  arapca: "العسل", okunus: "el-Asel", latin: "Mel (arı ürünü)",
  gruplar: ["nebevi"], kisim: "Bal (bitki nektarından)",
  mizac: { s: "sıcak", n: "kuru", d: "2" },
  sistemler: ["sindirim", "solunum", "yara", "genel", "goz"],
  ozet: "Bitki değil, çiçek nektarından arıların ürettiği bir gıda; ancak bütün klasik ilaç kitaplarında başlı başına bir ilaç ve diğer ilaçların taşıyıcısı olarak yer alır.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Balgamı temizler, iştah açar, tıkanıklıkları açar. Yaralara sürüldüğünde temizler ve iyileşmeyi hızlandırır. Gözde perde ve bulanıklık için sürme olarak kullanılır. Yaşlılar ve soğuk mizaçlılar için uygun bir gıdadır." },
    { a: "razi", e: "menafi", m: "Sıcak mizaçlılarda safrayı artırabileceğini, bu zararın ekşi nar veya sirkeyle giderileceğini yazar." },
    { a: "ibnkayyim", e: "tibbinebevi", m: "Sabah aç karnına suyla içilmesinin mideyi temizlediğini, balgamı söktüğünü ve bağırsakları yumuşattığını belirtir; balı hem gıda hem ilaç hem içecek olarak över." }
  ],
  nebevi: { tur: "Âyet ve Hadis", metin: "\"…Onların karınlarından renkleri çeşitli bir içecek çıkar; onda insanlar için şifa vardır.\" Ayrıca ishalden şikâyet eden birine Hz. Peygamber'in bal içirilmesini tavsiye ettiği rivayet edilir.", kaynak: "Nahl Sûresi 16:69; Buhârî, Tıb" },
  modern: "Antibakteriyel özellikleri bilinir; tıbbi ballar yara pansumanında kullanılmaktadır.",
  dikkat: "1 yaşından küçük bebeklere asla verilmez (botulizm riski). Şeker hastaları dikkatli olmalı."
},
{
  id: "zeytin", ad: "Zeytin & Zeytinyağı", digerAd: "Zeyt",
  arapca: "الزيتون / زيت الزيتون", okunus: "ez-Zeytûn / Zeyt", latin: "Olea europaea",
  gruplar: ["nebevi", "meyve"], kisim: "Meyve, yağ, yaprak",
  mizac: { s: "sıcak", n: "yaş", d: "1" },
  sistemler: ["cilt", "sindirim", "eklem", "agiz", "yara"],
  ozet: "Kur'an'da 'mübarek ağaç' olarak anılır. Yağı hem yenir hem bedene sürülür; yaprakları büzüştürücü olarak kullanılmıştır.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Olgun zeytinin yağı mutedil ve yumuşatıcıdır; bedeni ve sinirleri güçlendirir, deriye sürüldüğünde onu korur ve yaşlanmayı geciktirir. Ham (olgunlaşmamış) zeytin yağı ise soğuk ve büzüştürücüdür; diş etini sıkılaştırır." },
    { a: "baytar", e: "cami", m: "Yapraklarının çiğnenmesinin ağız yaralarına, dövülüp konulmasının kanamaya iyi geldiğini aktarır." },
    { a: "ibnkayyim", e: "tibbinebevi", m: "Yağın sürülmesinin deriyi ve saçı güçlendirdiğini, zehirlere karşı yardımcı olduğunu ve bağırsakları yumuşattığını yazar." }
  ],
  nebevi: { tur: "Âyet ve Hadis", metin: "\"Zeytinyağını yiyin ve onunla yağlanın; çünkü o mübarek bir ağaçtandır.\" Kur'an'da Tîn Sûresi'nde zeytine yemin edilir, Nûr Sûresi'nde mübarek ağaç olarak geçer.", kaynak: "Tirmizî, Et'ime; Nûr 24:35; Tîn 95:1" },
  modern: "Natürel sızma zeytinyağı Akdeniz diyetinin temelidir; kalp-damar sağlığıyla ilişkisi çok araştırılmıştır.",
  dikkat: "Yağlı ve kalorili bir gıdadır; ölçülü tüketilmelidir."
},
{
  id: "hurma", ad: "Hurma (Acve)", digerAd: "Temr, Rutab",
  arapca: "التمر / العجوة", okunus: "et-Temr / el-Acve", latin: "Phoenix dactylifera",
  gruplar: ["nebevi", "meyve"], kisim: "Meyve",
  mizac: { s: "sıcak", n: "yaş", d: "2" },
  sistemler: ["genel", "kadin", "sindirim"],
  ozet: "Arap yarımadasının temel gıdası. Hz. Meryem'e doğum sırasında taze hurma yemesinin söylenmesi, hurmanın doğum ve lohusalık ile birlikte anılmasına yol açmıştır.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Bedeni çok besler, kanı artırır. Fazla yenmesi baş ağrısı ve diş sorunlarına yol açabilir; bunun zararını ekşi şeyler ve badem giderir." },
    { a: "razi", e: "menafi", m: "Sıcak mizaçlıların fazla yememesini, soğuk mizaçlılar ve kış mevsimi için daha uygun olduğunu yazar." },
    { a: "ibnkayyim", e: "tibbinebevi", m: "Aç karnına hurma yemenin bağırsaktaki kurtlara karşı faydalı olduğunu, orucu hurmayla açmanın boş mideye tatlı bir gıdayla başlamak olduğu için bedene uygun düştüğünü açıklar." }
  ],
  nebevi: { tur: "Âyet ve Hadis", metin: "\"Kim her sabah yedi acve hurması yerse o gün ona ne zehir ne de büyü zarar verir.\" Meryem Sûresi'nde Hz. Meryem'e hurma ağacını silkelemesi ve taze hurma yemesi söylenir.", kaynak: "Buhârî, Et'ime; Müslim, Eşribe; Meryem 19:25-26" },
  modern: "Lif, potasyum ve doğal şeker bakımından zengindir.",
  dikkat: "Şeker oranı yüksektir; diyabet hastaları miktara dikkat etmeli."
},
{
  id: "incir", ad: "İncir", digerAd: "Tîn",
  arapca: "التين", okunus: "et-Tîn", latin: "Ficus carica",
  gruplar: ["nebevi", "meyve"], kisim: "Meyve, sütü, yaprak",
  mizac: { s: "sıcak", n: "yaş", d: "1" },
  sistemler: ["sindirim", "solunum", "idrar", "cilt"],
  ozet: "Kur'an'da adına bir sûre verilen meyve. Kuru incir öksürük ve kabızlıkta, ağacının sütü siğillerde kullanılmıştır.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Meyvelerin en besleyicilerindendir. Bağırsakları yumuşatır, göğsü ve akciğeri temizler, eski öksürüğe iyi gelir. Böbrek ve mesaneden kumu temizlemeye yardım eder. Ağacın sütü siğilleri giderir." },
    { a: "baytar", e: "cami", m: "Kuru incirin suda kaynatılıp gargara edilmesinin boğaz şişliğine iyi geldiğini aktarır." },
    { a: "ibnkayyim", e: "tibbinebevi", m: "Kur'an'da yemin edilmesini zikreder; aç karnına yenmesinin sindirim yollarını açtığını yazar." }
  ],
  nebevi: { tur: "Âyet", metin: "\"Andolsun incire ve zeytine…\"", kaynak: "Tîn 95:1" },
  modern: "Lif oranı yüksek; hafif müshil etkisi bilinir.",
  dikkat: "İncir sütü bazı kişilerde ciltte yanık ve tahriş yapar, güneşe karşı hassasiyet doğurur."
},
{
  id: "zencefil", ad: "Zencefil", digerAd: "Zencebîl",
  arapca: "الزنجبيل", okunus: "ez-Zencebîl", latin: "Zingiber officinale",
  gruplar: ["nebevi", "baharat"], kisim: "Kök (rizom)",
  mizac: { s: "sıcak", n: "yaş", d: "3" },
  sistemler: ["sindirim", "sinir", "genel", "solunum"],
  ozet: "Kur'an'da cennet içeceğinin katkısı olarak geçer. Sindirimi güçlendiren, soğuk mizaçlı mideyi ısıtan bir kök olarak bilinir.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Mideyi ve karaciğeri ısıtır, hazmı kolaylaştırır, gazı dağıtır. Hafızayı güçlendirdiğini ve balgamdan kaynaklanan unutkanlığa faydalı olduğunu yazar. Kuru zencefilin taze olandan daha kuvvetli olduğunu belirtir." },
    { a: "baytar", e: "cami", m: "Hindistan ve Çin'den getirildiğini, en iyisinin kurtlanmamış ve kesildiğinde içi sarımsı olan olduğunu kaydeder." },
    { a: "ibnkayyim", e: "tibbinebevi", m: "Bizans hükümdarının Hz. Peygamber'e bir küp zencefil hediye ettiğine dair rivayeti aktarır." }
  ],
  nebevi: { tur: "Âyet", metin: "\"Orada onlara katkısı zencefil olan bir kadehten içirilir.\"", kaynak: "İnsan 76:17" },
  modern: "Bulantı (özellikle hareket ve hamilelik bulantısı) üzerine klinik çalışmalar vardır.",
  dikkat: "Kan sulandırıcı kullananlar ve safra taşı olanlar doktora danışmalı."
},
{
  id: "kust", ad: "Kust-ı Hindî", digerAd: "Kust, Kost kökü",
  arapca: "القسط الهندي", okunus: "el-Kustu'l-Hindî", latin: "Saussurea costus",
  gruplar: ["nebevi", "sifaotu"], kisim: "Kök",
  mizac: { s: "sıcak", n: "kuru", d: "3" },
  sistemler: ["solunum", "sindirim", "kadin", "parazit", "cilt"],
  ozet: "Hadiste 'yedi şifası' olduğu bildirilen Hint kökenli güzel kokulu kök. Hem tütsü hem de ilaç olarak kullanılmıştır.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Isıtıcı ve kurutucudur. Soğuktan kaynaklanan felç ve sinir zayıflığında bedene sürülür. Adet söktürür, kurt düşürür. Sirkeyle sürülmesi çil ve lekelere iyi gelir." },
    { a: "baytar", e: "cami", m: "Tatlı (beyaz) ve acı (koyu) iki türünü ayırt eder; en makbulünün Hint kustu olduğunu aktarır." },
    { a: "ibnkayyim", e: "tibbinebevi", m: "Hadiste geçen 'boğaz iltihabında burna damlatılması' ve 'akciğer zarı iltihabında ağız kenarından verilmesi' yöntemlerini açıklar." }
  ],
  nebevi: { tur: "Hadis", metin: "\"Bu Hint ödünü (kustu) kullanın; çünkü onda yedi şifa vardır. Boğaz iltihabında burna damlatılır, zatülcenpte ağzın kenarından verilir.\"", kaynak: "Buhârî, Tıb; Müslim, Selâm" },
  modern: "Geleneksel Hint ve Tibet tıbbında da kullanılır; doğadaki türü koruma altındadır (CITES).",
  dikkat: "Sahte ve karışık ürünler yaygındır; bazı ithal ürünlerde aristolokik asitli bitkilerle karışma görülmüştür. Güvenilir kaynaktan alınmalı."
},
{
  id: "sinameki", ad: "Sinameki", digerAd: "Senâ-yı Mekkî",
  arapca: "السنا المكي", okunus: "es-Senâ el-Mekkî", latin: "Senna alexandrina (Cassia angustifolia)",
  gruplar: ["nebevi", "sifaotu"], kisim: "Yaprak ve kabuk (bakla)",
  mizac: { s: "sıcak", n: "kuru", d: "1" },
  sistemler: ["sindirim", "sinir", "cilt"],
  ozet: "Mekke çevresinde yetişen müshil bitki. Bağırsakları boşaltmak ve 'kara safra'yı temizlemek için kullanılmıştır.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Kara safrayı ve yanık safrayı bedenden çıkarır; bu yüzden melankoli, baş ağrısı ve bazı cilt hastalıklarında faydalı sayılır. Mekke'den gelenini en iyisi olarak niteler." },
    { a: "ibnkayyim", e: "tibbinebevi", m: "Sinamekinin bağırsakları rahatlatan güvenli müshillerden olduğunu, sadece içildiğinde bağırsakta kıvrandırabileceği için gül veya kuru üzümle birlikte alındığını yazar." },
    { a: "antaki", e: "tezkire", m: "Uzun süre kullanılmamasını, zararının ılık su ve ekşi gıdalarla giderildiğini kaydeder." }
  ],
  nebevi: { tur: "Hadis", metin: "Hz. Peygamber'in müshil olarak sinameki ile sennûtu tavsiye ettiği ve 'Ölümden bir şifa olsaydı sinamekide olurdu' buyurduğu rivayet edilir.", kaynak: "Tirmizî, Tıb; İbn Mâce, Tıb" },
  modern: "Etken maddeleri (senozitler) kabızlık ilaçlarında kullanılır.",
  dikkat: "Bir haftadan uzun kullanılmamalı; bağırsak tembelliği ve potasyum kaybı yapar. Hamilelikte, emzirmede ve çocuklarda doktorsuz kullanılmaz."
},
{
  id: "kina", ad: "Kına", digerAd: "Hınnâ",
  arapca: "الحناء", okunus: "el-Hınnâ", latin: "Lawsonia inermis",
  gruplar: ["nebevi", "sifaotu"], kisim: "Yaprak, çiçek",
  mizac: { s: "soğuk", n: "kuru", d: "1" },
  sistemler: ["cilt", "yara", "eklem", "agiz"],
  ozet: "Saç, el ve ayak boyası olarak bilinen bitki; klasik tıpta yara, yanık ve şişliklerde soğutucu ve kurutucu bir ilaç sayılmıştır.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Ağız yaralarında çiğnenir veya suyuyla çalkalanır. Sıcak şişlik ve yanıklarda lapa yapılır. Saçı güçlendirir ve boyar. Çiçeğinin kokusunun baş ağrısına iyi geldiğini yazar." },
    { a: "baytar", e: "cami", m: "Yaprağının suyla ezilip ayaklara konmasının yanma hissine ve çatlaklara faydalı olduğunu aktarır." },
    { a: "ibnkayyim", e: "tibbinebevi", m: "Hz. Peygamber'in bir yara veya diken batmasına kına koyduğuna dair rivayetleri aktarır." }
  ],
  nebevi: { tur: "Hadis", metin: "Hz. Peygamber'in hizmetçisi Selmâ, O'nun bir yara veya diken batması olduğunda üzerine kına koymasını emrettiğini anlatır.", kaynak: "Tirmizî, Tıb; Ebû Dâvûd, Tıb" },
  modern: "Doğal kına (Lawsonia) genelde güvenlidir.",
  dikkat: "'Siyah kına' olarak satılan ürünlere eklenen PPD boyası ağır alerji yapar. G6PD eksikliği olan bebeklerde kına kullanılmamalı."
},
{
  id: "misvak", ad: "Misvak (Erak Ağacı)", digerAd: "Erâk",
  arapca: "الأراك / السواك", okunus: "el-Erâk / es-Siwâk", latin: "Salvadora persica",
  gruplar: ["nebevi", "sifaotu"], kisim: "Kök ve dal",
  mizac: { s: "sıcak", n: "kuru", d: "1" },
  sistemler: ["agiz", "sindirim"],
  ozet: "Dalları ve kökü diş fırçası olarak kullanılan ağaç. Ağız temizliğinin sünnet olarak öğütlenmesiyle İslam dünyasının her yerine yayılmıştır.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Diş etini sıkılaştırır, ağız kokusunu giderir, dişleri parlatır ve iştah açar." },
    { a: "ibnkayyim", e: "tibbinebevi", m: "Misvakın ağzı temizlediğini, dili açtığını, sesi açtığını ve diş çürümesini önlediğini; en iyisinin erak ağacından olduğunu yazar." }
  ],
  nebevi: { tur: "Hadis", metin: "\"Misvak ağzı temizler ve Rabbin rızasına vesiledir.\" \"Ümmetime zor gelmeseydi her namazda misvak kullanmalarını emrederdim.\"", kaynak: "Buhârî, Savm (ta'lîkan); Nesâî, Tahâret; Buhârî, Cum'a" },
  modern: "Dünya Sağlık Örgütü misvakın ağız hijyeninde kullanımını tanır; antibakteriyel bileşenler ve doğal flor içerir.",
  dikkat: "Ucu düzenli kesilerek temiz tutulmalı."
},
{
  id: "arpa", ad: "Arpa & Telbîne", digerAd: "Şa'îr",
  arapca: "الشعير / التلبينة", okunus: "eş-Şa'îr / et-Telbîne", latin: "Hordeum vulgare",
  gruplar: ["nebevi", "tahil"], kisim: "Tane, unu, suyu",
  mizac: { s: "soğuk", n: "kuru", d: "1" },
  sistemler: ["ates", "kalp", "sindirim", "solunum"],
  ozet: "Arpa suyu (mâü'ş-şa'îr) klasik tıbbın en önemli hasta gıdasıdır. Telbîne, arpa ununun süt veya suyla pişirilip bal katılmasıyla yapılan yumuşak bir çorbadır.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Arpa suyu ateşli hastalıklarda harareti söndürür, susuzluğu giderir, göğsü yumuşatır ve besler. Hipokrat'tan beri hastalar için ilk gıda olduğunu belirtir." },
    { a: "razi", e: "menafi", m: "Arpa suyunu buğday ekmeğinden daha hafif ve ateşliler için daha uygun bulur." },
    { a: "ibnkayyim", e: "tibbinebevi", m: "Telbînenin hüzünlü kişinin kalbini rahatlattığını; Hz. Âişe'nin ailesinden biri vefat ettiğinde telbîne pişirttiğini aktarır." }
  ],
  nebevi: { tur: "Hadis", metin: "\"Telbîne hastanın kalbini rahatlatır ve hüznün bir kısmını giderir.\"", kaynak: "Buhârî, Et'ime ve Tıb; Müslim, Selâm" },
  modern: "Arpadaki beta-glukan lifi kolesterol ve kan şekeri üzerine çalışılmıştır.",
  dikkat: "Gluten içerir; çölyak hastaları kullanamaz."
},
{
  id: "kabak", ad: "Su Kabağı", digerAd: "Dübbâ, Kar'",
  arapca: "الدباء / القرع", okunus: "ed-Dübbâ / el-Kar'", latin: "Lagenaria siceraria",
  gruplar: ["nebevi", "sebze"], kisim: "Meyve (sebze olarak)",
  mizac: { s: "soğuk", n: "yaş", d: "2" },
  sistemler: ["ates", "sindirim", "idrar"],
  ozet: "Hz. Peygamber'in sevdiği bilinen sebze. Klasik tıpta serinletici, kolay hazmedilen bir gıda sayılmıştır.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Susuzluğu ve harareti giderir, ateşlilere uygundur, bağırsakları yumuşatır. Soğuk mizaçlılar için zararı kekik veya hardalla giderilir." },
    { a: "ibnkayyim", e: "tibbinebevi", m: "Enes'in, Hz. Peygamber'in yemekte kabak parçalarını aradığını görmesinden sonra kendisinin de kabağı sevdiğini anlatan rivayeti aktarır." }
  ],
  nebevi: { tur: "Hadis", metin: "Enes b. Mâlik: \"Hz. Peygamber'in tabağın kenarlarından kabağı aradığını gördüm; o günden beri kabağı severim.\"", kaynak: "Buhârî, Et'ime; Müslim, Eşribe" },
  modern: "Düşük kalorili, su oranı yüksek bir sebzedir.",
  dikkat: "Acı tadı olan su kabağı yenmemeli; toksik bileşik (kukurbitasin) içerebilir."
},
{
  id: "nar", ad: "Nar", digerAd: "Rummân",
  arapca: "الرمان", okunus: "er-Rummân", latin: "Punica granatum",
  gruplar: ["nebevi", "meyve"], kisim: "Meyve, kabuk, çiçek",
  mizac: { s: "soğuk", n: "yaş", d: "1" },
  sistemler: ["sindirim", "solunum", "kalp", "parazit", "agiz", "karaciger"],
  ozet: "Kur'an'da cennet meyveleri arasında anılır. Tatlısı göğse, ekşisi mideye ve safraya; kabuğu ve çiçeği ise ishale ve diş etine iyi gelir.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Tatlı nar göğse ve öksürüğe iyi gelir; ekşi nar mideyi güçlendirir, safranın şiddetini kırar ve kusmayı keser. Kabuğu ve çiçeği (cülnâr) büzüştürücüdür; ishali durdurur, diş etini sıkılaştırır. Kökünün kaynatılması bağırsaktaki yassı kurdu düşürür." },
    { a: "razi", e: "menafi", m: "Yemekten sonra yenen narın mideye ağırlık vermediğini, safra mizaçlılar için faydalı olduğunu yazar." },
    { a: "ibnsina", e: "kalbiyye", m: "Ekşi-tatlı narın kalbi ferahlattığını ve çarpıntıya iyi geldiğini kaydeder." }
  ],
  nebevi: { tur: "Âyet", metin: "\"İkisinde de meyveler, hurmalar ve narlar vardır.\"", kaynak: "Rahmân 55:68" },
  modern: "Polifenoller (punikalajin) bakımından zengindir.",
  dikkat: "Kök kabuğu zehirli alkaloit içerir; evde kurt düşürücü olarak kullanılmamalı."
},
{
  id: "hardal", ad: "Hardal", digerAd: "Hardal tohumu",
  arapca: "الخردل", okunus: "el-Hardal", latin: "Sinapis alba / Brassica nigra",
  gruplar: ["nebevi", "baharat", "tohum"], kisim: "Tohum",
  mizac: { s: "sıcak", n: "kuru", d: "4" },
  sistemler: ["solunum", "eklem", "sinir", "agiz"],
  ozet: "Kur'an'da küçüklüğün ölçüsü olarak anılan tohum. Çok kuvvetli ısıtıcıdır; klasik tıpta dışarıdan yakı olarak kullanılmıştır.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Balgamı keser, sesi açar. Ağızda gargara yapılması dil ağırlığında faydalıdır. Siyatik ve eklem ağrılarında dışarıdan yakı olarak konur; deriyi kızartır. Koklanmasının uyuşukluğu gidermede kullanıldığını yazar." },
    { a: "baytar", e: "cami", m: "Ezilip sirkeyle karıştırılmasının uyuz ve kaşıntılarda sürüldüğünü aktarır." }
  ],
  nebevi: { tur: "Âyet", metin: "\"…Bir hardal tanesi ağırlığınca da olsa onu getiririz.\"", kaynak: "Enbiyâ 21:47; Lokmân 31:16" },
  modern: "Hardal yakısı eskiden göğüs soğukluğunda kullanılırdı; deride yanık yapabildiği bilinir.",
  dikkat: "Deriye uzun süre konulursa yakar ve kabartır. Göz ve hassas ciltten uzak tutulmalı."
},
{
  id: "kafur", ad: "Kâfur", digerAd: "Kâfûr",
  arapca: "الكافور", okunus: "el-Kâfûr", latin: "Cinnamomum camphora",
  gruplar: ["nebevi", "recine", "zehirli"], kisim: "Ağaç özü (kristal)",
  mizac: { s: "soğuk", n: "kuru", d: "3" },
  sistemler: ["ates", "sinir", "eklem"],
  ozet: "Kur'an'da cennet içeceğine katılan koku olarak geçer. Klasik tıpta güçlü serinletici ve sıcak baş ağrısı ilacıdır.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Sıcak baş ağrısında gül suyuyla koklanır. Harareti söndürür; sıcak şişliklerde dışarıdan sürülür. Fazlasının uykusuzluk yapabileceğini ve şehveti söndürdüğünü yazar." },
    { a: "biruni", e: "saydana", m: "Kâfurun çeşitlerini, geldikleri ülkelere göre (Fansur vb.) ve saflıklarına göre sıralar." },
    { a: "ibnsina", e: "kalbiyye", m: "Sıcak mizaçlı kalp çarpıntısında serinletici olarak kullanıldığını belirtir." }
  ],
  nebevi: { tur: "Âyet", metin: "\"İyiler ise katkısı kâfur olan bir kadehten içerler.\"", kaynak: "İnsan 76:5" },
  modern: "Haricen kas ağrısı merhemlerinde kullanılır.",
  dikkat: "AĞIZDAN ALINMAZ — yutulması özellikle çocuklarda nöbet ve zehirlenme yapar. Yalnızca haricen, düşük oranda."
},
{
  id: "reyhan", ad: "Reyhan (Fesleğen)", digerAd: "Bâdrûc, Habak",
  arapca: "الريحان / الباذروج", okunus: "er-Reyhân / el-Bâdrûc", latin: "Ocimum basilicum",
  gruplar: ["nebevi", "cicek"], kisim: "Yaprak, tohum",
  mizac: { s: "sıcak", n: "kuru", d: "2" },
  sistemler: ["kalp", "sinir", "sindirim", "solunum"],
  ozet: "Hadiste geri çevrilmemesi öğütlenen güzel kokulu bitki. Klasik tıpta kalbi ferahlatan bir koku olarak anılır.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Kokusu kalbi ferahlatır ve beyni açar; ancak çok koklanması sıcak mizaçlılarda baş ağrısı yapabilir. Tohumu suyla içildiğinde göğüs yumuşaklığı verir ve ishali hafifletir." },
    { a: "ibnkayyim", e: "tibbinebevi", m: "Reyhanın kokusunun sinirleri güçlendirdiğini ve havayı temizlediğini anlatır." }
  ],
  nebevi: { tur: "Hadis ve Âyet", metin: "\"Kime reyhan ikram edilirse geri çevirmesin; çünkü o, taşıması hafif, kokusu güzeldir.\" Rahmân Sûresi'nde 'kokulu bitkiler (reyhân)' nimetler arasında sayılır.", kaynak: "Müslim, Elfâz; Rahmân 55:12" },
  modern: "Uçucu yağında öjenol ve linalol bulunur.",
  dikkat: "Uçucu yağı konsantre hâlde içilmemeli."
},
{
  id: "mersin", ad: "Mersin", digerAd: "Âs, Murt",
  arapca: "الآس / الريحان الشامي", okunus: "el-Âs", latin: "Myrtus communis",
  gruplar: ["cicek", "sifaotu"], kisim: "Yaprak, meyve",
  mizac: { s: "soğuk", n: "kuru", d: "2" },
  sistemler: ["sindirim", "cilt", "yara", "kalp"],
  ozet: "Akdeniz'in kokulu, büzüştürücü çalısı. Saçı güçlendirmek, ishali ve kanamayı durdurmak için kullanılmıştır.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Büzüştürücüdür; ishali, kanamayı ve aşırı terlemeyi keser. Yapraklarının suyuyla saç yıkanırsa saçı güçlendirir, dökülmesini azaltır, kepeği giderir. Kokusu kalbi ferahlatır." },
    { a: "baytar", e: "cami", m: "Kurutulmuş yaprak tozunun koltuk altı terine ve kokusuna karşı serpildiğini aktarır." }
  ],
  modern: "Yapraklarında antimikrobiyal fenolik bileşikler bulunur.",
  dikkat: "Uçucu yağı çocuklarda yüze sürülmemeli."
},
{
  id: "sidr", ad: "Sidr (Arabistan Hünnabı)", digerAd: "Nebk, Sedir",
  arapca: "السدر / النبق", okunus: "es-Sidr / en-Nebk", latin: "Ziziphus spina-christi",
  gruplar: ["nebevi", "sifaotu"], kisim: "Yaprak, meyve",
  mizac: { s: "soğuk", n: "kuru", d: "1" },
  sistemler: ["cilt", "sindirim", "yara"],
  ozet: "Kur'an'da cennetteki 'Sidretü'l-Müntehâ' ile anılan ağaç. Yaprak tozu yıkanmada (özellikle cenaze yıkamada) sabun gibi kullanılmıştır.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Yaprağının ezilip suyla saça sürülmesi saçı temizler ve güçlendirir. Meyvesi mideyi güçlendirir ve ishali keser." },
    { a: "baytar", e: "cami", m: "Yaprak tozunun deri yaralarında kurutucu olarak serpildiğini aktarır." },
    { a: "ibnkayyim", e: "tibbinebevi", m: "Hadislerde cenazenin su ve sidr ile yıkanmasının emredildiğini, yaprağın temizleyici olduğunu belirtir." }
  ],
  nebevi: { tur: "Âyet ve Hadis", metin: "\"Sidretü'l-Müntehâ'nın yanında…\" Cenaze yıkamada 'onu su ve sidr ile yıkayın' buyrulmuştur.", kaynak: "Necm 53:14; Buhârî, Cenâiz" },
  modern: "Yapraklarındaki saponinler köpürme ve temizleme sağlar.",
  dikkat: "Genelde güvenli; göze kaçırılmamalı."
},
{
  id: "karpuz", ad: "Karpuz", digerAd: "Bıttîh",
  arapca: "البطيخ", okunus: "el-Bıttîh", latin: "Citrullus lanatus",
  gruplar: ["nebevi", "meyve"], kisim: "Meyve, çekirdek",
  mizac: { s: "soğuk", n: "yaş", d: "2" },
  sistemler: ["idrar", "ates", "cilt"],
  ozet: "Hz. Peygamber'in hurmayla birlikte yediği rivayet edilen meyve: birinin sıcaklığı diğerinin soğukluğuyla dengelenir.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "İdrar söktürür, mesaneyi temizler, susuzluğu ve harareti giderir. Yemekten önce yenmesini, zira midede çabuk bozulabileceğini yazar." },
    { a: "razi", e: "menafi", m: "Soğuk mizaçlılarda karın ağrısı yapabileceğini, zararının bal veya zencefille giderileceğini belirtir." },
    { a: "ibnkayyim", e: "tibbinebevi", m: "Hurma ile karpuzun birlikte yenmesini mizaçların dengelenmesine örnek olarak verir." }
  ],
  nebevi: { tur: "Hadis", metin: "Hz. Peygamber karpuzu taze hurmayla yer ve 'Bunun sıcaklığını şunun soğukluğuyla, bunun soğukluğunu şunun sıcaklığıyla kırarız' buyururdu.", kaynak: "Ebû Dâvûd, Et'ime; Tirmizî, Et'ime" },
  modern: "Su ve likopen bakımından zengindir.",
  dikkat: "Böbrek yetmezliğinde potasyum nedeniyle ölçülü tüketilmeli."
},
{
  id: "turunc", ad: "Turunç & Limon", digerAd: "Utrucc, Leymûn",
  arapca: "الأترج / الليمون", okunus: "el-Utrucc / el-Leymûn", latin: "Citrus medica / Citrus limon",
  gruplar: ["nebevi", "meyve"], kisim: "Kabuk, meyve suyu, çekirdek",
  mizac: { s: "soğuk", n: "kuru", d: "2" },
  sistemler: ["sindirim", "kalp", "karaciger", "genel", "agiz"],
  ozet: "Hadiste Kur'an okuyan mümine benzetilen meyve. Kabuğu ısıtıcı, suyu serinleticidir; zehirlere karşı kullanılmıştır.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Kabuğu sindirimi kolaylaştırır ve ağız kokusunu giderir. Ekşi suyu safranın harareti kırar, iştahı açar, kusmayı keser. Çekirdeğinin zehirlere karşı faydalı olduğunu yazar." },
    { a: "ibnsina", e: "kalbiyye", m: "Turunç kabuğu ve suyunun kalbi kuvvetlendirip ferahlık verdiğini kaydeder." },
    { a: "baytar", e: "cami", m: "Limon hakkında İbn Cümey'in müstakil risalesinden geniş aktarımlar yapar; limon suyunun zehirlenmelerde ve bulantıda kullanıldığını anlatır." }
  ],
  nebevi: { tur: "Hadis", metin: "\"Kur'an okuyan müminin misali turunç gibidir: kokusu güzel, tadı güzel.\"", kaynak: "Buhârî, Fezâilü'l-Kur'ân; Müslim, Salâtü'l-Müsâfirîn" },
  modern: "C vitamini ve flavonoid kaynağı.",
  dikkat: "Diş minesine asit etkisi vardır; reflü hastaları dikkat etmeli."
},
{
  id: "ud", ad: "Öd Ağacı", digerAd: "Ûd, Ûd-ı Hindî, Aloeswood",
  arapca: "العود", okunus: "el-Ûd", latin: "Aquilaria agallocha",
  gruplar: ["nebevi", "recine"], kisim: "Reçineli odun",
  mizac: { s: "sıcak", n: "kuru", d: "2" },
  sistemler: ["kalp", "sindirim", "sinir"],
  ozet: "Dünyanın en değerli tütsüsü. Hz. Peygamber'in buhurdanında yaktığı rivayet edilir; klasik tıpta kalbi ve mideyi güçlendiren bir koku ve ilaçtır.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Mideyi ve karaciğeri güçlendirir, gazı dağıtır, ağız kokusunu giderir. Duyuları açar ve beyni kuvvetlendirir." },
    { a: "ibnsina", e: "kalbiyye", m: "Kalbi ferahlatan ve sevinç veren ilaçlar arasında sayar." },
    { a: "biruni", e: "saydana", m: "Hindistan ve Güneydoğu Asya'dan gelen çeşitlerini kalitelerine göre ayırt eder." }
  ],
  nebevi: { tur: "Hadis", metin: "İbn Ömer, Hz. Peygamber'in katkısız öd ağacıyla ve kâfur katılmış öd ağacıyla tütsülendiğini anlatır.", kaynak: "Müslim, Elfâz" },
  modern: "Doğal öd ağacı nadir ve koruma altındadır; çoğu ticari ürün sentetiktir.",
  dikkat: "Tütsü dumanı kapalı ortamda astımlıları rahatsız edebilir."
},
{
  id: "kemenmantar", ad: "Keme (Çöl Mantarı)", digerAd: "Kem'e, Domalan",
  arapca: "الكمأة", okunus: "el-Kem'e", latin: "Terfezia / Tirmania spp.",
  gruplar: ["nebevi"], kisim: "Mantarın gövdesi ve suyu",
  mizac: { s: "soğuk", n: "yaş", d: "2" },
  sistemler: ["goz"],
  ozet: "Bitki değil, toprak altında yetişen bir mantardır; hadiste suyunun göze şifa olduğu bildirildiği için bütün Tıbb-ı Nebevî kitaplarında yer alır.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Ağır hazmedilen, mideyi yoran bir gıdadır; çok yenmesi sindirim güçlüğü yapabilir. Suyunun göz ilaçlarında kullanıldığını yazar." },
    { a: "ibnkayyim", e: "tibbinebevi", m: "Hadisi aktararak keme suyunun ya tek başına ya da başka ilaçlarla karıştırılarak göz ilaçlarına katıldığını açıklar." }
  ],
  nebevi: { tur: "Hadis", metin: "\"Keme, kudret helvası (men) türündendir; suyu göze şifadır.\"", kaynak: "Buhârî, Tefsîr ve Tıb; Müslim, Eşribe" },
  modern: "Çöl mantarlarının suyunda antimikrobiyal etkiler araştırılmıştır.",
  dikkat: "Göze hiçbir mantar suyu doğrudan damlatılmamalı — ciddi enfeksiyon riski vardır. Yabani mantar tanımlaması uzman işidir."
}
]);
