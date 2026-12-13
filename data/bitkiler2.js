/* İLM-İ ŞİFÂ — Bitkiler (2. bölüm: baharatlar, çiçekler ve şifalı otlar) */

window.BITKILER = (window.BITKILER || []).concat([
{
  id: "safran", ad: "Safran", digerAd: "Za'ferân, Kurkum",
  arapca: "الزعفران", okunus: "ez-Za'ferân", latin: "Crocus sativus",
  gruplar: ["baharat", "cicek"], kisim: "Çiçeğin dişi organı (tepecik)",
  mizac: { s: "sıcak", n: "kuru", d: "2" },
  sistemler: ["kalp", "sinir", "goz", "karaciger", "kadin"],
  ozet: "İbn Sînâ'nın kalp ilaçlarının başında gelen baharat. Ferahlık ve neşe verici olarak meşhurdur.",
  kaynaklar: [
    { a: "ibnsina", e: "kalbiyye", m: "Kalbi kuvvetlendirir, ruhu aydınlatır ve neşe verir; bu etkisi o kadar kuvvetlidir ki fazlası ölçüsüz gülme ve kendinden geçmeye, daha fazlası ölüme yol açabilir diye uyarır." },
    { a: "ibnsina", e: "kanun", m: "Göz ilaçlarına katılır ve görmeyi keskinleştirir. Karaciğer ve dalak tıkanıklığını açar, idrar ve adet söktürür. Çok kullanılmasının baş ağrısı ve iştahsızlık yapacağını yazar." },
    { a: "baytar", e: "cami", m: "En iyisinin taze, koyu renkli, kokusu keskin ve az beyaz kısımlı olduğunu; sahtesinin aspir ile karıştırıldığını kaydeder." }
  ],
  modern: "Hafif depresyon üzerine safranla yapılmış klinik çalışmalar bulunmaktadır.",
  dikkat: "Yüksek dozda zehirlidir; hamilelikte gıda miktarını aşan kullanımdan kaçınılmalı. Sahtesi yaygındır."
},
{
  id: "lavanta", ad: "Karabaş Otu (Lavanta)", digerAd: "Üstûhûdûs",
  arapca: "الأسطوخودوس", okunus: "el-Üstûhûdûs", latin: "Lavandula stoechas",
  gruplar: ["cicek", "sifaotu"], kisim: "Çiçekli dallar",
  mizac: { s: "sıcak", n: "kuru", d: "1" },
  sistemler: ["sinir", "uyku", "kalp", "solunum"],
  ozet: "İbn Sînâ'nın 'beynin süpürgesi' (miknesetü'd-dimâğ) dediği bitki. Zihni açan ve sinirleri güçlendiren bir ilaç olarak ünlüdür.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Beyni balgam ve kara safradan temizler; bu yüzden 'beynin süpürgesi' adını alır. Sara, unutkanlık, baş dönmesi ve sinir zayıflığında kullanılır. Kalbi ferahlatır, vesveseyi giderir." },
    { a: "ibnsina", e: "kalbiyye", m: "Kara safradan gelen hüzün ve kuruntuya karşı kalbi kuvvetlendiren ilaçlar arasında sayar." },
    { a: "antaki", e: "tezkire", m: "Göğüs ağrısı ve eski baş ağrılarında kaynatılarak içildiğini kaydeder." }
  ],
  modern: "Lavanta türlerinin uçucu yağları anksiyete ve uyku üzerine araştırılmıştır.",
  dikkat: "Uçucu yağı yutulmaz. Sakinleştirici ilaçlarla birlikte uyuşukluğu artırabilir."
},
{
  id: "nane", ad: "Nane", digerAd: "Na'nâ', Fûdenec",
  arapca: "النعناع", okunus: "en-Na'nâ'", latin: "Mentha spicata",
  gruplar: ["baharat", "sifaotu"], kisim: "Yaprak",
  mizac: { s: "sıcak", n: "kuru", d: "2" },
  sistemler: ["sindirim", "solunum", "sinir"],
  ozet: "Mideyi güçlendiren, hıçkırık ve kusmayı kesen, en yaygın kullanılan ot.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Mideyi güçlendirir ve ısıtır, hıçkırığı ve kusmayı keser, iştah açar. Sütün midede kesilmesini önler. Kokusu baş ağrısını hafifletir." },
    { a: "razi", e: "menafi", m: "Ağır yemeklerle birlikte yenmesinin hazmı kolaylaştırdığını yazar." },
    { a: "baytar", e: "cami", m: "Bahçe nanesi ile yabani naneyi (fûdenec) ayırt eder; yabani olanın daha kuvvetli olduğunu belirtir." }
  ],
  modern: "Nane yağının huzursuz bağırsak sendromunda etkisi klinik olarak çalışılmıştır.",
  dikkat: "Reflü hastalarında şikâyeti artırabilir. Mentol yağı bebeklerin yüzüne sürülmez."
},
{
  id: "yarpuz", ad: "Yarpuz", digerAd: "Fûdenec-i nehrî, Yabani nane",
  arapca: "الفوذنج", okunus: "el-Fûdenec", latin: "Mentha pulegium",
  gruplar: ["sifaotu", "zehirli"], kisim: "Yaprak",
  mizac: { s: "sıcak", n: "kuru", d: "3" },
  sistemler: ["sindirim", "solunum", "kadin"],
  ozet: "Naneden daha keskin, ısıtıcı yabani nane türü.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Gazı dağıtır, balgamı söker, adet söktürür, soğuktan gelen karın ağrısında faydalıdır." },
    { a: "baytar", e: "cami", m: "Kokusunun haşereleri kaçırdığını Dioskorides'ten aktarır." }
  ],
  modern: "Uçucu yağındaki pulegon karaciğere toksiktir.",
  dikkat: "Hamilelikte kesinlikle kullanılmaz. Uçucu yağı ölümcül zehirlenmelere yol açmıştır."
},
{
  id: "kekik", ad: "Kekik", digerAd: "Sa'ter, Hâşâ",
  arapca: "الصعتر / الزعتر", okunus: "es-Sa'ter", latin: "Thymbra spicata / Thymus spp. / Origanum spp.",
  gruplar: ["baharat", "sifaotu"], kisim: "Çiçekli dallar",
  mizac: { s: "sıcak", n: "kuru", d: "3" },
  sistemler: ["sindirim", "solunum", "parazit", "agiz", "idrar"],
  ozet: "Sindirimi kolaylaştıran ve balgam söken keskin kokulu ot. Doğu Akdeniz mutfağının (zahter) temelidir.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Gazı dağıtır, hazmı kolaylaştırır, kurt düşürür, idrar ve adet söktürür. Göğüsteki koyu balgamı inceltir. Sirkeyle kaynatılıp çalkalanırsa diş ağrısına iyi gelir." },
    { a: "razi", e: "menafi", m: "Ağır ve soğuk gıdaların zararını giderdiğini yazar." },
    { a: "antaki", e: "tezkire", m: "Bal ile karıştırılmasının eski öksürük ve nefes darlığında kullanıldığını kaydeder." }
  ],
  modern: "Timol ve karvakrol içerir; antimikrobiyal etkileri bilinir.",
  dikkat: "Kekik yağı yüksek konsantrasyonda deriyi ve ağzı yakar."
},
{
  id: "anason", ad: "Anason", digerAd: "Enîsûn",
  arapca: "الأنيسون", okunus: "el-Enîsûn", latin: "Pimpinella anisum",
  gruplar: ["baharat", "tohum"], kisim: "Tohum",
  mizac: { s: "sıcak", n: "kuru", d: "2" },
  sistemler: ["sindirim", "kadin", "solunum", "idrar", "uyku"],
  ozet: "Gaz giderici ve süt artırıcı olarak bilinen tatlı kokulu tohum.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Gazı dağıtır, karın ağrısını dindirir, idrarı ve sütü artırır. Ağız kokusunu giderir ve susuzluğu hafifletir. Tütsüsünün baş ağrısına iyi geldiğini yazar." },
    { a: "baytar", e: "cami", m: "Girit ve Mısır'dan gelen çeşitlerini över; taze ve kokusu keskin olanı tercih eder." }
  ],
  modern: "Anetol içerir; bebek gaz çaylarında kullanılır.",
  dikkat: "Hamilelikte ve östrojene duyarlı hastalıklarda fazla kullanılmamalı."
},
{
  id: "rezene", ad: "Rezene", digerAd: "Râziyânec",
  arapca: "الرازيانج / الشمر", okunus: "er-Râziyânec", latin: "Foeniculum vulgare",
  gruplar: ["baharat", "tohum", "sebze"], kisim: "Tohum, yaprak, kök",
  mizac: { s: "sıcak", n: "kuru", d: "2" },
  sistemler: ["goz", "sindirim", "kadin", "idrar", "karaciger"],
  ozet: "Göz ilaçlarındaki ünüyle bilinir; gaz giderici ve süt artırıcıdır.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Taze suyu göz ilaçlarına katılır ve görmeyi keskinleştirir. Sütü ve idrarı artırır, adet söktürür. Karaciğer ve böbrek tıkanıklığını açar. Kökünün kaynatılmasının taşa faydalı olduğunu yazar." },
    { a: "baytar", e: "cami", m: "Yılanların göz kabuklarını değiştirdikten sonra rezene otuna sürtündüğüne dair eski anlatıyı aktarır; bunun göz ilacı olarak ününün kaynağı olduğunu belirtir." }
  ],
  modern: "Bebek koliği ve hazımsızlıkta yaygın kullanılır.",
  dikkat: "Bebeklerde ve hamilelikte uzun süreli yoğun kullanımdan kaçınılmalı (estragol)."
},
{
  id: "kimyon", ad: "Kimyon", digerAd: "Kemmûn",
  arapca: "الكمون", okunus: "el-Kemmûn", latin: "Cuminum cyminum",
  gruplar: ["baharat", "tohum"], kisim: "Tohum",
  mizac: { s: "sıcak", n: "kuru", d: "3" },
  sistemler: ["sindirim", "solunum", "idrar"],
  ozet: "Gaz ve kolik ilacı olarak en çok bilinen baharat.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Gazı dağıtır, karın ağrısını ve şişliği giderir. Sirkeyle ıslatılıp kavrulduğunda ishal ve hıçkırıkta faydalı olur. Burun kanamasında koklatıldığını yazar." },
    { a: "razi", e: "menafi", m: "Baklagillerin şişkinlik yapan zararını kimyonla gidermeyi öğütler." },
    { a: "biruni", e: "saydana", m: "Kirmân, Nebatî ve Fars kimyonu gibi çeşitlerini ayırt eder." }
  ],
  modern: "Hazımsızlık ve şişkinlikte geleneksel kullanımı yaygındır.",
  dikkat: "Gıda miktarlarında güvenlidir."
},
{
  id: "tarcin", ad: "Tarçın", digerAd: "Dârçîn",
  arapca: "الدارصيني / القرفة", okunus: "ed-Dârsînî / el-Kırfe", latin: "Cinnamomum verum",
  gruplar: ["baharat", "recine"], kisim: "Ağaç kabuğu",
  mizac: { s: "sıcak", n: "kuru", d: "3" },
  sistemler: ["sindirim", "karaciger", "agiz", "kalp", "kadin"],
  ozet: "Adı Farsça 'Çin ağacı' anlamına gelir. Mideyi ve karaciğeri ısıtan, güzel kokulu kabuk.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Mideyi ve karaciğeri ısıtır, hazmı kolaylaştırır, tıkanıklıkları açar. Ağız kokusunu giderir. Kalbi kuvvetlendirir. Adet ve idrar söktürür." },
    { a: "biruni", e: "saydana", m: "Dârsînî (Çin tarçını) ile kırfe (kabuk tarçın) arasındaki farkları ve yerine kullanılabilecek ilaçları tartışır." },
    { a: "ibnsina", e: "kalbiyye", m: "Soğuk mizaçlılarda kalbi kuvvetlendiren ilaçlar arasında anar." }
  ],
  modern: "Kan şekeri üzerine çalışmalar vardır; sonuçlar kesin değildir.",
  dikkat: "Çin (Cassia) tarçını yüksek kumarin içerir; karaciğer hastaları ve düzenli yüksek miktarda kullananlar dikkat etmeli."
},
{
  id: "karanfil", ad: "Karanfil", digerAd: "Kurunful",
  arapca: "القرنفل", okunus: "el-Karanful", latin: "Syzygium aromaticum",
  gruplar: ["baharat"], kisim: "Kurutulmuş çiçek tomurcuğu",
  mizac: { s: "sıcak", n: "kuru", d: "3" },
  sistemler: ["agiz", "sindirim", "kalp", "sinir"],
  ozet: "Diş ağrısı ilacı olarak asırlardır kullanılan baharat.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Mideyi ve karaciğeri güçlendirir, bulantıyı keser. Ağza konulduğunda ağız kokusunu giderir. Göz ilaçlarına keskinlik için katılır. Kalbi kuvvetlendirir." },
    { a: "baytar", e: "cami", m: "Yağının çürük dişe konulmasının ağrıyı dindirdiğini aktarır." }
  ],
  modern: "Öjenol diş hekimliğinde hâlâ ağrı kesici ve antiseptik olarak kullanılır.",
  dikkat: "Karanfil yağı çocuklarda yutulursa zehirlenme yapar; diş etine fazla sürülürse yakar."
},
{
  id: "karabiber", ad: "Karabiber", digerAd: "Filfil",
  arapca: "الفلفل", okunus: "el-Filfil", latin: "Piper nigrum",
  gruplar: ["baharat"], kisim: "Meyve (tane)",
  mizac: { s: "sıcak", n: "kuru", d: "4" },
  sistemler: ["sindirim", "solunum", "eklem"],
  ozet: "Klasik kaynaklarda 'en sıcak' baharatlardan biri sayılır.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Hazmı kolaylaştırır, iştah açar, balgamı keser. Soğuktan gelen öksürük ve nefes darlığında kullanılır. Yağla karıştırılıp sürülmesi soğuk eklem ağrılarında faydalıdır." },
    { a: "biruni", e: "saydana", m: "Karabiber, beyaz biber ve uzun biberin aynı bitkinin farklı hâlleri olup olmadığını tartışır." }
  ],
  modern: "Piperin, bazı maddelerin emilimini artırır.",
  dikkat: "Mide yarası ve hemoroidi olanlarda şikâyeti artırabilir."
},
{
  id: "kakule", ad: "Kakule", digerAd: "Hâl, Kâkule",
  arapca: "الهال / القاقلة", okunus: "el-Hâl / el-Kâkule", latin: "Elettaria cardamomum",
  gruplar: ["baharat"], kisim: "Tohum kapsülü",
  mizac: { s: "sıcak", n: "kuru", d: "2" },
  sistemler: ["sindirim", "agiz", "kalp"],
  ozet: "Kahve ve tatlılara katılan, mideyi güçlendiren kokulu baharat.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Mideyi güçlendirir, bulantı ve kusmayı keser, ağız kokusunu giderir. Baş dönmesine iyi geldiğini yazar." },
    { a: "baytar", e: "cami", m: "Büyük ve küçük kakuleyi ayırt eder; küçüğünün daha keskin olduğunu belirtir." }
  ],
  modern: "Hazımsızlıkta geleneksel olarak kullanılır.",
  dikkat: "Safra taşı olanlar yüksek miktarda kullanmamalı."
},
{
  id: "muskat", ad: "Muskat Cevizi", digerAd: "Cevzü't-tîb, Cevz-i bevvâ",
  arapca: "جوز الطيب / جوزبوا", okunus: "Cevzü't-Tîb", latin: "Myristica fragrans",
  gruplar: ["baharat", "zehirli"], kisim: "Tohum",
  mizac: { s: "sıcak", n: "kuru", d: "2" },
  sistemler: ["sindirim", "agiz", "kalp"],
  ozet: "Mideyi ve karaciğeri güçlendiren güzel kokulu tohum; yüksek miktarı uyuşturucu etkilidir.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Mideyi ve karaciğeri güçlendirir, ağız kokusunu giderir, gazı dağıtır. Dalak ağrısına faydalı olduğunu yazar." },
    { a: "baytar", e: "cami", m: "Kabuğunun (besbâse — muskat çiçeği) da benzer ama daha kuvvetli etkiler taşıdığını aktarır." }
  ],
  modern: "Miristisin içerir; yüksek miktarda halüsinasyon ve zehirlenme yapar.",
  dikkat: "Sadece baharat miktarında (bir tutam) kullanılır. Hamilelikte ve çocuklarda dikkat."
},
{
  id: "zerdecal", ad: "Zerdeçal", digerAd: "Urûku's-sufr, Hurd",
  arapca: "الكركم / العروق الصفر", okunus: "el-Kurkum / el-Urûku's-Sufr", latin: "Curcuma longa",
  gruplar: ["baharat"], kisim: "Kök (rizom)",
  mizac: { s: "sıcak", n: "kuru", d: "3" },
  sistemler: ["karaciger", "cilt", "yara", "eklem"],
  ozet: "Sarı kök. Klasik kaynaklarda 'kurkum' adı bazen safran için de kullanıldığından ikisi karıştırılmamalıdır.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Sarılıkta ve karaciğer tıkanıklığında kullanılır. Uyuz ve kaşıntıda haricen sürülür. Göz ilaçlarına keskinlik için katıldığını belirtir." },
    { a: "biruni", e: "saydana", m: "Hint dilindeki adlarını vererek zerdeçalın Hindistan'da hem boya hem ilaç olarak kullanıldığını anlatır." }
  ],
  modern: "Kurkumin üzerinde iltihap ve eklem ağrısıyla ilgili çok sayıda çalışma vardır; emilimi düşüktür.",
  dikkat: "Safra yolu tıkanıklığı, safra taşı ve kan sulandırıcı kullanımında dikkat. Yüksek doz takviyelerde karaciğer hasarı bildirilmiştir."
},
{
  id: "sarimsak", ad: "Sarımsak", digerAd: "Sûm, 'köylünün panzehiri'",
  arapca: "الثوم", okunus: "es-Sûm", latin: "Allium sativum",
  gruplar: ["sebze", "baharat"], kisim: "Diş (soğan)",
  mizac: { s: "sıcak", n: "kuru", d: "3" },
  sistemler: ["genel", "parazit", "solunum", "sindirim", "idrar"],
  ozet: "Câlînûs'un 'köylülerin tiryakı (panzehiri)' dediği, klasik tıbbın güçlü ısıtıcı ve zehir giderici ilacı.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Soğuk ve balgamlı mizaca çok faydalıdır; gazı dağıtır, kurt düşürür, idrar söktürür. Zehirli hayvan sokmalarında ve kötü su içme zararlarında tiryak gibi etki eder. Eski öksürükte faydalıdır. Sıcak mizaçlılarda baş ağrısı ve göz zayıflığı yapabilir." },
    { a: "razi", e: "menafi", m: "Kokusunun ve harâretinin zararını, ardından yenen sirkeli yeşillik veya kızarmış ekmekle gidermeyi önerir." },
    { a: "ibnkayyim", e: "tibbinebevi", m: "Hz. Peygamber'in çiğ sarımsak ve soğan yiyenlerin kokusu geçmeden mescide gelmemesini istediğini, pişirilerek kokusunun giderilebileceğini aktarır." }
  ],
  nebevi: { tur: "Hadis", metin: "\"Bu bitkiden (sarımsak/soğan) yiyen mescidimize yaklaşmasın.\" — Hadis, yemeyi yasaklamaz; kokusuyla ibadet edenlere eziyet etmemeyi öğütler.", kaynak: "Buhârî, Ezân; Müslim, Mesâcid" },
  modern: "Allisin içerir; kan basıncı ve kolesterol üzerine çalışmalar vardır.",
  dikkat: "Kan sulandırıcılarla birlikte kanama riskini artırabilir. Ameliyattan önce yüksek miktar kullanılmamalı."
},
{
  id: "sogan", ad: "Soğan", digerAd: "Basal",
  arapca: "البصل", okunus: "el-Basal", latin: "Allium cepa",
  gruplar: ["sebze"], kisim: "Soğan",
  mizac: { s: "sıcak", n: "yaş", d: "3" },
  sistemler: ["sindirim", "solunum", "idrar", "cilt"],
  ozet: "İştah açan, kanı hareketlendiren sebze. Klasik kaynaklar 'su değişikliği' zararlarına karşı yolculukta yenmesini öğütler.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "İştah açar, idrar ve adet söktürür, bağırsakları yumuşatır. Farklı memleketlerin sularının zararını giderir. Suyu burna çekilirse başı temizler. Saçkıran (alopesi) lekesine sürülür." },
    { a: "razi", e: "menafi", m: "Pişmiş soğanın çiğinden daha az zararlı olduğunu, çok yenmesinin baş ağrısı yaptığını yazar." }
  ],
  modern: "Kuersetin gibi flavonoidlerin kaynağıdır.",
  dikkat: "Reflü ve hassas midede şikâyeti artırabilir."
},
{
  id: "biberiye", ad: "Biberiye", digerAd: "İklîlü'l-cebel, Hasalbân",
  arapca: "إكليل الجبل", okunus: "İklîlü'l-Cebel", latin: "Salvia rosmarinus",
  gruplar: ["cicek", "sifaotu"], kisim: "Yaprak",
  mizac: { s: "sıcak", n: "kuru", d: "2" },
  sistemler: ["sinir", "karaciger", "cilt", "sindirim"],
  ozet: "'Dağ tacı' anlamına gelen Arapça adıyla bilinen, hafızayı güçlendirdiğine inanılan kokulu çalı.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Balgamdan gelen tıkanıklıkları açar, sarılığa iyi gelir. Beyni ısıtır ve uyuşukluğu giderir." },
    { a: "gafiki", e: "gafikikitap", m: "Endülüs'te çok yaygın olduğunu, kaynatılan suyunun karaciğer ağrılarında içildiğini kaydeder." },
    { a: "baytar", e: "cami", m: "Saçın yıkandığı suya katılmasının kepeği giderdiğini aktarır." }
  ],
  modern: "Karnosik asit ve rozmarinik asit içerir.",
  dikkat: "Sara hastaları uçucu yağından uzak durmalı. Hamilelikte gıda dışı yüksek miktar önerilmez."
},
{
  id: "adacayi", ad: "Adaçayı", digerAd: "Meryemiye, Salbiye",
  arapca: "المريمية / السالبية", okunus: "el-Meryemiyye", latin: "Salvia officinalis / Salvia fruticosa",
  gruplar: ["sifaotu"], kisim: "Yaprak",
  mizac: { s: "sıcak", n: "kuru", d: "2" },
  sistemler: ["agiz", "solunum", "sindirim", "kadin"],
  ozet: "Boğaz ve ağız iltihaplarında gargara olarak kullanılan Anadolu'nun yaygın şifalı otu.",
  kaynaklar: [
    { a: "baytar", e: "cami", m: "Dioskorides'ten aktararak kaynatılmış suyunun idrar ve adet söktürdüğünü, kanamayı durdurduğunu, yaralar üzerine konduğunda temizlediğini yazar." },
    { a: "antaki", e: "tezkire", m: "Boğaz ve diş eti iltihabında gargara edildiğini, ellerin titremesine iyi geldiğini kaydeder." }
  ],
  modern: "Boğaz ağrısı spreylerinde ve terleme üzerine kullanımı araştırılmıştır.",
  dikkat: "Tuyon içerir; uzun süre ve yüksek miktarda içilmemeli. Hamilelikte ve sara hastalarında kaçınılmalı."
},
{
  id: "gul", ad: "Gül", digerAd: "Verd",
  arapca: "الورد", okunus: "el-Verd", latin: "Rosa damascena",
  gruplar: ["cicek"], kisim: "Taç yaprakları, gül suyu, gül yağı",
  mizac: { s: "soğuk", n: "kuru", d: "1" },
  sistemler: ["kalp", "sinir", "sindirim", "goz", "agiz", "cilt"],
  ozet: "Gül suyu ve gül yağı İslam tıbbının en yaygın serinletici ilaçlarıdır. Damıtma ile gül suyu yapımı İslam dünyasında yaygınlaştı.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Sıcak baş ağrısında gül suyu ve gül yağı başa sürülür. Mideyi güçlendirir, hafif müshil etkisi vardır. Göz iltihabında ve ağız yaralarında kullanılır. Kokusu bayılmaya karşı koklatılır." },
    { a: "ibnsina", e: "kalbiyye", m: "Kalbi kuvvetlendiren ve ruhu ferahlatan serinletici ilaçların başında sayar." },
    { a: "zehravi", e: "tasrif", m: "Gül suyunun damıtılması için kullanılan imbik düzeneğini ayrıntılı olarak anlatır." }
  ],
  modern: "Gül suyu ciltte yatıştırıcı olarak kullanılır; gül yağı aromaterapide yaygındır.",
  dikkat: "Gül yağı saf hâlde cilde sürülmemeli; seyreltilmelidir."
},
{
  id: "menekse", ad: "Menekşe", digerAd: "Benefşec",
  arapca: "البنفسج", okunus: "el-Benefsec", latin: "Viola odorata",
  gruplar: ["cicek"], kisim: "Çiçek, yaprak",
  mizac: { s: "soğuk", n: "yaş", d: "1" },
  sistemler: ["solunum", "uyku", "sinir", "ates", "sindirim"],
  ozet: "Menekşe şurubu, klasik tıpta öksürük ve ateşte en sık verilen tatlı ilaçlardan biridir.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Sıcak baş ağrısını giderir, uyku getirir. Kuru öksürüğe ve göğüs iltihabına iyi gelir. Hafif müshildir. Menekşe yağının başa sürülmesi uykusuzluğa faydalıdır." },
    { a: "razi", e: "havi", m: "Ateşli hastalarda menekşe şurubunu sık kullandığını hasta kayıtlarında belirtir." }
  ],
  modern: "Mukus ve saponin içerir; öksürük şuruplarında geleneksel kullanımı vardır.",
  dikkat: "Kökü ve tohumları kusturucudur, kullanılmamalı."
},
{
  id: "nilufer", ad: "Nilüfer", digerAd: "Nîlûfer",
  arapca: "النيلوفر", okunus: "en-Nîlûfer", latin: "Nymphaea alba / Nymphaea lotus",
  gruplar: ["cicek"], kisim: "Çiçek",
  mizac: { s: "soğuk", n: "yaş", d: "2" },
  sistemler: ["uyku", "ates", "sinir"],
  ozet: "Suda yetişen çiçek; serinletici ve uyku getirici olarak ünlüdür.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Uyku getirir, sıcak baş ağrısını dindirir, ateşlilerde harareti ve susuzluğu giderir. Şurubu göğsü yumuşatır." },
    { a: "baytar", e: "cami", m: "Mısır'da Nil kıyısında yetişen türlerini kendi gözlemiyle tarif eder." }
  ],
  modern: "Bazı nilüfer türleri alkaloit içerir; etkileri yeterince araştırılmamıştır.",
  dikkat: "Hamilelikte ve sakinleştirici ilaçlarla birlikte kullanılmamalı."
},
{
  id: "papatya", ad: "Papatya", digerAd: "Bâbûnec",
  arapca: "البابونج", okunus: "el-Bâbûnec", latin: "Matricaria chamomilla",
  gruplar: ["cicek"], kisim: "Çiçek",
  mizac: { s: "sıcak", n: "kuru", d: "1" },
  sistemler: ["sindirim", "eklem", "uyku", "kadin", "ates", "cilt"],
  ozet: "Ağrı dindiren ve şişliği çözen yumuşak bir ilaç olarak bilinir.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Gevşetici ve çözücüdür; şişlikleri yumuşatır, ağrıları dindirir. Titremeli ateşlerde ter getirir. Kaynatılmış suyunda oturmak rahim ve mesane ağrılarına iyi gelir. Yorgunluğu giderir." },
    { a: "baytar", e: "cami", m: "Papatya yağının sinir ağrılarına ve yorgunluğa sürüldüğünü aktarır." }
  ],
  modern: "Hafif sakinleştirici ve mide yatıştırıcı olarak yaygın kullanılır.",
  dikkat: "Papatyagillere (kasımpatı, ambrosia) alerjisi olanlar kullanmamalı."
},
{
  id: "mercankosk", ad: "Mercanköşk", digerAd: "Merzencûş",
  arapca: "المرزنجوش", okunus: "el-Merzencûş", latin: "Origanum majorana",
  gruplar: ["cicek", "baharat"], kisim: "Yaprak",
  mizac: { s: "sıcak", n: "kuru", d: "2" },
  sistemler: ["sinir", "solunum", "sindirim"],
  ozet: "Burun tıkanıklığı ve soğuk baş ağrısında koklatılan kokulu ot.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Beyindeki balgamlı tıkanıklıkları açar, baş ağrısında ve burun tıkanıklığında koklatılır veya suyu burna çekilir. Gazı dağıtır." },
    { a: "ibnkayyim", e: "tibbinebevi", m: "Hadiste geçen kokulu bitkiler bahsinde anar; kokusunun beyni açtığını belirtir." }
  ],
  modern: "Mutfakta yaygın baharat; uçucu yağı antimikrobiyaldir.",
  dikkat: "Gıda miktarında güvenlidir."
},
{
  id: "meyan", ad: "Meyan Kökü", digerAd: "Sûs, Aslu's-sûs",
  arapca: "عرق السوس", okunus: "Irku's-Sûs", latin: "Glycyrrhiza glabra",
  gruplar: ["sifaotu"], kisim: "Kök",
  mizac: { s: "mutedil", n: "mutedil", d: "" },
  sistemler: ["solunum", "sindirim", "idrar"],
  ozet: "Tatlı kök. Göğsü yumuşatan, öksürüğü dindiren ve mideyi yatıştıran bir ilaç olarak bilinir.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Göğsü ve akciğeri yumuşatır, sesi açar, susuzluğu giderir. Mide ve mesanedeki yanma ve yaralara faydalıdır. Böbrek ağrısında da kullanılır." },
    { a: "baytar", e: "cami", m: "Kökünün suyunun koyulaştırılarak (meyan balı) saklandığını ve öksürükte ağızda tutulduğunu aktarır." }
  ],
  modern: "Glisirizin içerir; mide yarası ilaçlarının geliştirilmesinde rol oynamıştır.",
  dikkat: "Uzun süreli kullanım tansiyonu yükseltir ve potasyumu düşürür. Tansiyon, kalp, böbrek hastaları ve hamileler kullanmamalı."
},
{
  id: "hindiba", ad: "Hindiba", digerAd: "Hindibâ', Tarhşakok",
  arapca: "الهندباء", okunus: "el-Hindibâ'", latin: "Cichorium intybus",
  gruplar: ["sebze", "sifaotu"], kisim: "Yaprak, kök",
  mizac: { s: "soğuk", n: "kuru", d: "1" },
  sistemler: ["karaciger", "ates", "sindirim", "goz"],
  ozet: "İbn Sînâ'nın karaciğer için en çok övdüğü bitkilerden. Acımsı tadıyla safrayı düzenleyen bir sebzedir.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Karaciğer için en faydalı bitkilerdendir: sıcak karaciğeri serinletir, tıkanıklıklarını açar ve sarılığa iyi gelir. Mideyi güçlendirir. Sıcak göz iltihabında lapası konur." },
    { a: "razi", e: "menafi", m: "Sıcak mizaçlıların yaz aylarında hindiba yemesini öğütler." },
    { a: "ibnkayyim", e: "tibbinebevi", m: "Hindiba hakkındaki rivayetin sağlam olmadığını belirtir, ancak tıbbi faydalarını İbn Sînâ'dan aktarır." }
  ],
  modern: "Kökü inülin lifi içerir; kahve yerine kullanılır.",
  dikkat: "Papatyagillere alerjisi olanlar dikkat etmeli. Safra taşı olanlar doktora danışmalı."
},
{
  id: "ebegumeci", ad: "Ebegümeci", digerAd: "Hubbâzâ, Hubbeyze",
  arapca: "الخبازى", okunus: "el-Hubbâzâ", latin: "Malva sylvestris",
  gruplar: ["sebze", "sifaotu"], kisim: "Yaprak, çiçek",
  mizac: { s: "soğuk", n: "yaş", d: "1" },
  sistemler: ["solunum", "sindirim", "idrar", "cilt"],
  ozet: "Yumuşatıcı ve nemlendirici; boğaz, göğüs ve bağırsaklar için 'şefkatli' bir ot.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Göğsü yumuşatır, kuru öksürüğe iyi gelir. Bağırsakları yumuşatır. Mesane yanmasında faydalıdır. Ezilip arı ve akrep sokmalarına konur." },
    { a: "razi", e: "menafi", m: "Pişirilip yenmesinin kabızlığı giderdiğini yazar." }
  ],
  modern: "Mukus içerir; boğaz ve öksürük çaylarında kullanılır.",
  dikkat: "Genelde güvenli; başka ilaçların emilimini yavaşlatabilir, araya zaman koyulmalı."
},
{
  id: "hatmi", ad: "Hatmi", digerAd: "Hıtmî",
  arapca: "الخطمي", okunus: "el-Hıtmî", latin: "Althaea officinalis",
  gruplar: ["cicek", "sifaotu"], kisim: "Kök, çiçek, yaprak",
  mizac: { s: "mutedil", n: "yaş", d: "1" },
  sistemler: ["solunum", "eklem", "cilt", "idrar"],
  ozet: "Ebegümecinin akrabası, daha kuvvetli yumuşatıcı.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Şişlikleri yumuşatır ve olgunlaştırır, ağrıyı dindirir. Göğüs iltihabında ve öksürükte kullanılır. Tohumunun sirkeyle sürülmesi güneş yanığına iyi gelir." },
    { a: "baytar", e: "cami", m: "Kökünün kaynatılmasının böbrek taşı ağrısında ve dizanteride faydalı olduğunu aktarır." }
  ],
  modern: "Kökü bol mukus içerir; boğaz ve kuru öksürükte kullanılır.",
  dikkat: "Diğer ilaçların emilimini azaltabilir."
},
{
  id: "pelin", ad: "Pelin Otu", digerAd: "Efsentîn",
  arapca: "الأفسنتين", okunus: "el-Efsentîn", latin: "Artemisia absinthium",
  gruplar: ["sifaotu", "zehirli"], kisim: "Çiçekli dallar",
  mizac: { s: "sıcak", n: "kuru", d: "1" },
  sistemler: ["karaciger", "sindirim", "parazit"],
  ozet: "Acılığıyla ünlü ot; klasik tıbbın başlıca karaciğer ve mide açıcılarındandır.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Midede ve karaciğerde biriken safrayı temizler, tıkanıklıkları açar, sarılığa iyi gelir. İştah açar. Bağırsak kurtlarını düşürür. Tütsüsü sivrisinekleri kaçırır." },
    { a: "baytar", e: "cami", m: "Rum (Anadolu) pelinini en iyisi olarak niteler." }
  ],
  modern: "Tuyon içerir; uzun kullanımda sinir sistemine zararlıdır.",
  dikkat: "Hamilelikte, emzirmede ve sara hastalarında kesinlikle kullanılmaz. Uzun süre kullanılmamalı."
},
{
  id: "ravent", ad: "Ravent", digerAd: "Râvend",
  arapca: "الراوند", okunus: "er-Râvend", latin: "Rheum palmatum / Rheum ribes",
  gruplar: ["sifaotu"], kisim: "Kök",
  mizac: { s: "sıcak", n: "kuru", d: "2" },
  sistemler: ["karaciger", "sindirim"],
  ozet: "Çin ve Orta Asya'dan gelen kök; karaciğer ilacı ve hafif müshil olarak değerli bir ticaret malıydı. Anadolu'da yetişen ışkın (Rheum ribes) da ravent türüdür.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Karaciğeri güçlendirir ve tıkanıklıklarını açar, sarılık ve istiskada (ödem) kullanılır. Az miktarda büzüştürücü, çok miktarda müshildir." },
    { a: "biruni", e: "saydana", m: "Çin raventi, Horasan raventi ve 'hayvan raventi' gibi çeşitleri ve sahtelerini ayırt eder." }
  ],
  modern: "Antrakinon içerir; müshil etkisi bilinir.",
  dikkat: "Yaprakları oksalat nedeniyle zehirlidir. Böbrek taşı, bağırsak tıkanıklığı ve hamilelikte kullanılmaz."
},
{
  id: "sinirliot", ad: "Sinirli Ot", digerAd: "Lisânü'l-hamel (Kuzu dili)",
  arapca: "لسان الحمل", okunus: "Lisânü'l-Hamel", latin: "Plantago major",
  gruplar: ["sifaotu"], kisim: "Yaprak, tohum",
  mizac: { s: "soğuk", n: "kuru", d: "2" },
  sistemler: ["yara", "sindirim", "agiz", "solunum"],
  ozet: "Yaprağı yaraya konan meşhur 'yara otu'. Arapça adı 'kuzu dili' demektir.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Kanamayı durdurur; yaraları, hatta kötü ve eski yaraları kurutur. İshali ve kanlı ishali keser. Suyu ağızda tutulursa diş eti kanamasına ve ağız yaralarına iyi gelir." },
    { a: "baytar", e: "cami", m: "Câlînûs'tan aktararak bütün yara otlarının en faydalılarından olduğunu yazar." }
  ],
  modern: "Allantoin ve mukus içerir; yara iyileşmesine destek verir.",
  dikkat: "Derin ve kirli yaralarda tıbbi bakım şarttır."
},
{
  id: "kantaron", ad: "Sarı Kantaron", digerAd: "Hûfârîkûn, Binbirdelik otu",
  arapca: "الهيوفاريقون", okunus: "el-Hûfârîkûn", latin: "Hypericum perforatum",
  gruplar: ["sifaotu"], kisim: "Çiçekli dallar, yağı",
  mizac: { s: "sıcak", n: "kuru", d: "3" },
  sistemler: ["yara", "idrar", "eklem", "kadin"],
  ozet: "Kantaron yağı (zeytinyağında bekletilmiş çiçekleri) Anadolu'da yanık ve yara ilacı olarak bilinir.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "İdrar ve adet söktürür. Yanıklara ve yaralara konduğunda iyileştirir. Siyatik ağrısında kullanılır." },
    { a: "baytar", e: "cami", m: "Dioskorides'ten aktararak tohumunun şarapla içilmesinin üç-dört günlük ateşlerde kullanıldığını yazar." }
  ],
  modern: "Hafif-orta depresyon üzerine çalışmalar vardır.",
  dikkat: "ÇOK ÖNEMLİ: Doğum kontrol hapı, antidepresan, kan sulandırıcı, organ nakli ilaçları ve birçok ilacın etkisini bozar. Güneşe karşı hassasiyet yapar. İlaç kullananlar doktorsuz içmemeli."
},
{
  id: "isirgan", ad: "Isırgan Otu", digerAd: "Ancure, Kurrîs",
  arapca: "الأنجرة / القريص", okunus: "el-Ancure", latin: "Urtica dioica",
  gruplar: ["sifaotu", "sebze"], kisim: "Yaprak, tohum, kök",
  mizac: { s: "sıcak", n: "kuru", d: "2" },
  sistemler: ["solunum", "idrar", "yara", "eklem"],
  ozet: "Batıcı tüyleriyle bilinen ama pişince sebze gibi yenen ot.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Göğüsteki koyu balgamı söker, öksürüğe ve nefes darlığına iyi gelir. İdrar söktürür. Yaprağı ezilip konulursa burun kanamasını keser." },
    { a: "baytar", e: "cami", m: "Tohumunun balla karıştırılıp yalanmasının göğüs hastalıklarında kullanıldığını aktarır." }
  ],
  modern: "Kökü prostat büyümesi, yaprağı eklem ağrıları üzerine araştırılmıştır.",
  dikkat: "Taze yaprağı deriyi dağlar. İdrar söktürücü ve tansiyon ilacı kullananlar dikkat etmeli."
},
{
  id: "tere", ad: "Tere", digerAd: "Hurf, Rişâd",
  arapca: "الحرف / الرشاد", okunus: "el-Hurf", latin: "Lepidium sativum",
  gruplar: ["sebze", "tohum"], kisim: "Yaprak, tohum",
  mizac: { s: "sıcak", n: "kuru", d: "3" },
  sistemler: ["solunum", "parazit", "eklem", "kadin", "cilt"],
  ozet: "Hadis kaynaklarında 'sufâ' adıyla da anılan tohum. Balgam söktürücü ve ısıtıcıdır.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Balgamı keser, sesi açar, nefes darlığına iyi gelir. Kurt düşürür. Siyatik ve eklem ağrısında haricen yakı olarak konur. Adet söktürür." },
    { a: "ibnkayyim", e: "tibbinebevi", m: "Tere tohumunun (habbü'r-rişâd) soğuk mizaçlı rahatsızlıklarda kullanıldığını yazar." }
  ],
  modern: "Demir ve C vitamini kaynağı.",
  dikkat: "Tohumu hamilelikte kullanılmamalı (rahim kasılması)."
},
{
  id: "maydanoz", ad: "Maydanoz", digerAd: "Bakdûnis, Ferasâliyûn",
  arapca: "البقدونس", okunus: "el-Bakdûnis", latin: "Petroselinum crispum",
  gruplar: ["sebze"], kisim: "Yaprak, tohum, kök",
  mizac: { s: "sıcak", n: "kuru", d: "2" },
  sistemler: ["idrar", "sindirim", "kadin", "agiz"],
  ozet: "Klasik kaynaklarda 'kaya kerevizi' (Petroselinon — Makedonya maydanozu) olarak geçen, idrar söktürücü ot.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "İdrarı ve adeti söktürür, böbrek ve mesane taşına faydalıdır, gazı dağıtır." },
    { a: "baytar", e: "cami", m: "Dioskorides'ten aktararak tohumunun karın şişkinliğinde kullanıldığını yazar." }
  ],
  modern: "K ve C vitamini bakımından zengindir.",
  dikkat: "Tohum ve yağı hamilelikte kullanılmaz. Kan sulandırıcı (varfarin) kullananlar miktarı sabit tutmalı."
},
{
  id: "kereviz", ad: "Kereviz", digerAd: "Kerefs",
  arapca: "الكرفس", okunus: "el-Kerefs", latin: "Apium graveolens",
  gruplar: ["sebze"], kisim: "Yaprak, kök, tohum",
  mizac: { s: "sıcak", n: "kuru", d: "2" },
  sistemler: ["idrar", "karaciger", "sindirim", "kadin"],
  ozet: "Tıkanıklık açıcı ve idrar söktürücü olarak bilinen sebze.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Karaciğer ve dalak tıkanıklıklarını açar, idrar ve adet söktürür, gazı dağıtır, ağız kokusunu giderir. Sara hastalarına zararlı olabileceğini belirtir." },
    { a: "razi", e: "menafi", m: "Hamile kadınların ve emzirenlerin çok yememesini öğütler." }
  ],
  modern: "Tohumu idrar söktürücü olarak kullanılır.",
  dikkat: "Kereviz alerjisi ciddi olabilir. Tohumu hamilelikte kullanılmaz. Güneşe hassasiyet yapabilir."
}
]);
