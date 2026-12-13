/* İLM-İ ŞİFÂ — Bitkiler (3. bölüm: meyveler, sebzeler, tahıllar, tohumlar, reçineler) */

window.BITKILER = (window.BITKILER || []).concat([
{
  id: "ayva", ad: "Ayva", digerAd: "Sefercel",
  arapca: "السفرجل", okunus: "es-Sefercel", latin: "Cydonia oblonga",
  gruplar: ["meyve"], kisim: "Meyve, çekirdek",
  mizac: { s: "soğuk", n: "kuru", d: "1" },
  sistemler: ["sindirim", "kalp", "solunum"],
  ozet: "Mideyi güçlendiren, ishali kesen meyve. Çekirdeğinin jölesi öksürükte kullanılır.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Mideyi güçlendirir, kusmayı ve ishali keser, iştah açar. Yemekten sonra yenirse bağırsakları yumuşatabilir. Çekirdeğinin suda bekletilmesiyle çıkan jöle boğaz pürüzlülüğüne ve öksürüğe iyi gelir." },
    { a: "ibnsina", e: "kalbiyye", m: "Kalbi kuvvetlendirir ve ferahlık verir; kokusu baygınlığı giderir." },
    { a: "ibnkayyim", e: "tibbinebevi", m: "Ayvanın kalbi ferahlattığına dair rivayetlerin zayıf olduğunu, ancak tıbbi faydalarının bilinen gerçekler olduğunu belirtir." }
  ],
  modern: "Pektin bakımından zengindir.",
  dikkat: "Çekirdekleri ezilip yenmemeli (siyanojenik glikozit); sadece bütün hâlde jöle için bekletilir."
},
{
  id: "elma", ad: "Elma", digerAd: "Tüffâh",
  arapca: "التفاح", okunus: "et-Tüffâh", latin: "Malus domestica",
  gruplar: ["meyve"], kisim: "Meyve",
  mizac: { s: "soğuk", n: "yaş", d: "1" },
  sistemler: ["kalp", "sindirim", "sinir"],
  ozet: "Kokusuyla kalbi ferahlatan, mideyi güçlendiren meyve.",
  kaynaklar: [
    { a: "ibnsina", e: "kalbiyye", m: "Kalbi kuvvetlendirir; özellikle kokusu ruhu canlandırır ve sıkıntıyı giderir." },
    { a: "ibnsina", e: "kanun", m: "Ekşi elma mideyi güçlendirir, tatlı elma daha besleyicidir. Ham elma gaz yapar." },
    { a: "razi", e: "menafi", m: "Pişmiş elmanın ishalde ve hastalar için uygun olduğunu yazar." }
  ],
  modern: "Lif (pektin) ve polifenol kaynağı.",
  dikkat: "Çekirdekleri ezilerek yenmemeli."
},
{
  id: "uzum", ad: "Üzüm & Kuru Üzüm", digerAd: "İneb, Zebîb",
  arapca: "العنب / الزبيب", okunus: "el-İneb / ez-Zebîb", latin: "Vitis vinifera",
  gruplar: ["nebevi", "meyve"], kisim: "Meyve, kuru meyve, yaprak",
  mizac: { s: "sıcak", n: "yaş", d: "1" },
  sistemler: ["genel", "karaciger", "solunum", "sindirim"],
  ozet: "Kur'an'da sıkça anılan meyve. Kuru üzüm (zebîb) bedeni kuvvetlendirir, karaciğeri destekler.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Taze üzüm hızla besler, kanı artırır. Kuru üzüm karaciğeri ve mideyi kuvvetlendirir, göğsü yumuşatır, öksürüğe iyi gelir. Çekirdeği çıkarılmış olanı daha yumuşaktır." },
    { a: "razi", e: "menafi", m: "Taze üzümün kabuğu ve çekirdeğiyle birlikte çok yenmesinin şişkinlik yapacağını yazar." },
    { a: "ibnkayyim", e: "tibbinebevi", m: "Kuru üzümün meyvelerin en faydalılarından olduğunu, hafızayı güçlendirdiğini aktarır." }
  ],
  nebevi: { tur: "Âyet", metin: "\"Onunla sizin için ekin, zeytin, hurma, üzüm ve her türlü meyveyi bitirir.\"", kaynak: "Nahl 16:11" },
  modern: "Resveratrol (kabukta) ve antioksidanlar içerir.",
  dikkat: "Kuru üzümün şeker oranı yüksektir. Köpekler için zehirlidir."
},
{
  id: "hunnap", ad: "Hünnap", digerAd: "Unnâb",
  arapca: "العناب", okunus: "el-Unnâb", latin: "Ziziphus jujuba",
  gruplar: ["meyve"], kisim: "Meyve",
  mizac: { s: "mutedil", n: "mutedil", d: "" },
  sistemler: ["solunum", "ates", "uyku"],
  ozet: "Kanı yumuşatan ve göğse iyi gelen kırmızı küçük meyve; şuruplarda sık kullanılmıştır.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Kanın keskinliğini giderir, göğsü ve akciğeri yumuşatır, öksürüğe iyi gelir. Az besler ve geç hazmedilir." },
    { a: "antaki", e: "tezkire", m: "Hünnap şurubunun boğaz pürüzlülüğünde ve kızamık gibi ateşli hastalıklarda verildiğini kaydeder." }
  ],
  modern: "Geleneksel Çin tıbbında da uyku ve sakinleşme için kullanılır.",
  dikkat: "Genelde güvenlidir."
},
{
  id: "sebestan", ad: "Sebestan", digerAd: "Sebistân, Mühâyit",
  arapca: "السبستان", okunus: "es-Sebistân", latin: "Cordia myxa",
  gruplar: ["meyve"], kisim: "Meyve",
  mizac: { s: "soğuk", n: "yaş", d: "1" },
  sistemler: ["solunum", "sindirim", "ates"],
  ozet: "Yapışkan meyveli bir ağaç; kuru öksürük ve boğaz için kullanılmıştır.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Göğsü ve boğazı yumuşatır, keskin balgamı inceltir, kuru öksürüğe iyi gelir. Safranın keskinliğini kırar ve bağırsakları yumuşatır." }
  ],
  modern: "Mukus içerir.",
  dikkat: "Yeterli güvenlik verisi yoktur; ölçülü kullanılmalı."
},
{
  id: "demirhindi", ad: "Demirhindi", digerAd: "Temr-i Hindî",
  arapca: "التمر الهندي", okunus: "et-Temru'l-Hindî", latin: "Tamarindus indica",
  gruplar: ["meyve"], kisim: "Meyve özü",
  mizac: { s: "soğuk", n: "kuru", d: "2" },
  sistemler: ["ates", "sindirim", "karaciger"],
  ozet: "Adı 'Hint hurması' demektir. Ekşi özü yaz şerbetlerinde ve safrayı yatıştırmakta kullanılmıştır.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Safranın harâretini söndürür, susuzluğu giderir, bulantı ve kusmayı keser; hafif müshildir." },
    { a: "biruni", e: "saydana", m: "Hindistan'dan gelişini ve yerel adlarını kaydeder." }
  ],
  modern: "Hafif müshil etkisi bilinir.",
  dikkat: "Kan şekeri ve kan sulandırıcı ilaçlarla etkileşebilir."
},
{
  id: "sumak", ad: "Sumak", digerAd: "Summâk",
  arapca: "السماق", okunus: "es-Summâk", latin: "Rhus coriaria",
  gruplar: ["baharat", "meyve"], kisim: "Meyve",
  mizac: { s: "soğuk", n: "kuru", d: "2" },
  sistemler: ["sindirim", "agiz", "yara"],
  ozet: "Ekşi ve büzüştürücü baharat; Anadolu mutfağının vazgeçilmezi.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Mideyi güçlendirir, iştah açar, ishali ve kusmayı keser. Diş eti kanamasında ve ağız yaralarında kullanılır. Yaraların kanamasını durdurur." },
    { a: "razi", e: "menafi", m: "Yağlı yemeklerin ağırlığını giderdiğini yazar." }
  ],
  modern: "Polifenol bakımından zengindir.",
  dikkat: "Yalnızca yenebilir sumak (Rhus coriaria) kullanılmalı; bazı yabani sumak türleri zehirlidir."
},
{
  id: "mazi", ad: "Mazı", digerAd: "Afs",
  arapca: "العفص", okunus: "el-Afs", latin: "Quercus infectoria (mazı meşesi urları)",
  gruplar: ["recine", "sifaotu"], kisim: "Ağaç üzerindeki urlar",
  mizac: { s: "soğuk", n: "kuru", d: "3" },
  sistemler: ["agiz", "yara", "sindirim", "cilt"],
  ozet: "Meşe ağacında böceklerin oluşturduğu urlar. Çok güçlü büzüştürücüdür; mürekkep yapımında da kullanılmıştır.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Diş etini sıkılaştırır ve ağız yaralarını kurutur. Kanamayı ve ishali durdurur. Saçı siyaha boyar." },
    { a: "baytar", e: "cami", m: "Delinmemiş, ağır ve yeşilimsi olanını en iyisi olarak niteler." }
  ],
  modern: "Yüksek oranda tanen içerir.",
  dikkat: "Ağızdan uzun süre kullanılmamalı; tanenler sindirimi bozabilir."
},
{
  id: "mastaki", ad: "Damla Sakızı", digerAd: "Mastakâ, Ilk-ı Rûmî",
  arapca: "المصطكى", okunus: "el-Mastakâ", latin: "Pistacia lentiscus var. chia",
  gruplar: ["recine"], kisim: "Reçine",
  mizac: { s: "sıcak", n: "kuru", d: "2" },
  sistemler: ["sindirim", "agiz", "karaciger"],
  ozet: "Sakız adasındaki ağaçlardan akan reçine. Mideyi ve karaciğeri güçlendiren, ağız kokusunu gideren bir ilaç.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Mideyi ve karaciğeri güçlendirir, iştah açar, gazı dağıtır. Çiğnenmesi diş etini sıkılaştırır, ağız kokusunu giderir ve beyindeki balgamı çeker." },
    { a: "baytar", e: "cami", m: "Rum (Sakız adası) sakızını beyaz ve parlak olduğu için en iyisi sayar." }
  ],
  modern: "Mide şikâyetleri ve H. pylori üzerine çalışmalar vardır.",
  dikkat: "Ağaç reçinelerine alerjisi olanlar dikkat etmeli."
},
{
  id: "kundur", ad: "Günlük (Kündür)", digerAd: "Lübân, Kündür",
  arapca: "الكندر / اللبان", okunus: "el-Kündür / el-Lübân", latin: "Boswellia sacra",
  gruplar: ["recine"], kisim: "Reçine",
  mizac: { s: "sıcak", n: "kuru", d: "2" },
  sistemler: ["sinir", "yara", "solunum", "sindirim"],
  ozet: "Hafızayı güçlendirdiğine dair ünüyle bilinen kokulu reçine; tütsü olarak da yakılır.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Hafızayı güçlendirir ve zihni açar. Yaraları kapatır, kanamayı durdurur. Mideyi güçlendirir. Göğüs ve ses kısıklığında faydalıdır." },
    { a: "razi", e: "havi", m: "Unutkanlık tedavisinde kullanılan ilaçlar arasında kaydeder." },
    { a: "baytar", e: "cami", m: "Yemen ve Hint kündürünü ayırt eder; beyaz, şeffaf ve kolay kırılanını tercih eder." }
  ],
  modern: "Boswellik asitlerin eklem iltihabı üzerine etkileri araştırılmaktadır.",
  dikkat: "Kapalı ortamda yoğun tütsü dumanı solunum yollarını tahriş eder."
},
{
  id: "murr", ad: "Mür (Mürrüsafi)", digerAd: "Murr",
  arapca: "المر", okunus: "el-Murr", latin: "Commiphora myrrha",
  gruplar: ["recine"], kisim: "Reçine",
  mizac: { s: "sıcak", n: "kuru", d: "2" },
  sistemler: ["agiz", "yara", "solunum", "parazit"],
  ozet: "Acı tadlı reçine. Ağız yaraları, diş eti ve yara temizliğinde kullanılmıştır.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Yaraları temizler ve kurutur, çürümeyi önler. Diş etini sıkılaştırır. Öksürük ve göğüs darlığında kullanılır. Kurt düşürür." },
    { a: "baytar", e: "cami", m: "Taze, hafif ve içi parlak olanın en iyisi olduğunu Dioskorides'ten aktarır." }
  ],
  modern: "Ağız gargaralarında antiseptik olarak kullanılır.",
  dikkat: "Hamilelikte ağızdan kullanılmamalı."
},
{
  id: "sabir", ad: "Sarı Sabır (Aloe)", digerAd: "Sabır",
  arapca: "الصبر", okunus: "es-Sabr", latin: "Aloe vera / Aloe socotrina",
  gruplar: ["sifaotu"], kisim: "Yaprak özü (kurutulmuş) ve jeli",
  mizac: { s: "sıcak", n: "kuru", d: "2" },
  sistemler: ["sindirim", "yara", "goz", "cilt"],
  ozet: "En iyisi Sokotra adasından gelen kurutulmuş aloe özü. Klasik tıpta müshil ve yara ilacıdır.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Mideyi zararsızca temizler, safrayı çıkarır. Yaraları, özellikle zor kapanan yaraları kurutur. Göz ilaçlarına katılır." },
    { a: "biruni", e: "saydana", m: "Sokotra sabrının en iyisi olduğunu, Arap ve Hint sabırlarıyla farklarını anlatır." }
  ],
  modern: "Aloe jeli hafif yanık ve cilt tahrişinde kullanılır; sarı özü (lateks) güçlü müshildir.",
  dikkat: "Sarı lateksi ağızdan kullanılmamalı (bağırsak ve böbreğe zararlı). Hamilelikte kesinlikle kullanılmaz."
},
{
  id: "badem", ad: "Badem", digerAd: "Levz",
  arapca: "اللوز", okunus: "el-Levz", latin: "Prunus dulcis",
  gruplar: ["tohum"], kisim: "Tohum, yağı",
  mizac: { s: "sıcak", n: "yaş", d: "1" },
  sistemler: ["solunum", "sinir", "genel", "cilt"],
  ozet: "Tatlı badem besleyici ve yumuşatıcı; acı badem ise ilaç olarak ayrı tutulur.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Tatlı badem besleyicidir, göğsü yumuşatır, öksürüğe iyi gelir, beyni besler. Badem yağı kulağa damlatılır ve deriyi yumuşatır. Acı badem tıkanıklıkları açar ama zararlıdır." },
    { a: "razi", e: "menafi", m: "Bademin çok yenmesinin mideyi gevşettiğini, şekerle yenmesini önerir." }
  ],
  modern: "Sağlıklı yağ, E vitamini ve protein kaynağı.",
  dikkat: "Acı badem siyanür açığa çıkarır — yenmez. Kuruyemiş alerjisine dikkat."
},
{
  id: "ceviz", ad: "Ceviz", digerAd: "Cevz",
  arapca: "الجوز", okunus: "el-Cevz", latin: "Juglans regia",
  gruplar: ["tohum"], kisim: "Tohum, yaprak, yeşil kabuk",
  mizac: { s: "sıcak", n: "kuru", d: "2" },
  sistemler: ["sinir", "parazit", "cilt", "agiz"],
  ozet: "Beyne benzeyen şekliyle bilinen kuruyemiş; yaprağı ve yeşil kabuğu büzüştürücüdür.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Besleyicidir; ancak çok yenmesi baş ağrısı ve ağızda yara yapabilir. İncir ve sedef otu ile birlikte yenmesinin zehirlere karşı faydalı olduğunu yazar. Yeşil kabuğu saçı boyar ve diş etini sıkılaştırır." },
    { a: "razi", e: "menafi", m: "Eski (bayat) cevizin mide için zararlı olduğunu, taze cevizin daha uygun olduğunu belirtir." }
  ],
  modern: "Omega-3 (ALA) yağ asidi kaynağıdır.",
  dikkat: "Kuruyemiş alerjisine dikkat. Küflü ceviz yenmemeli."
},
{
  id: "fistik", ad: "Antep Fıstığı", digerAd: "Fustuk",
  arapca: "الفستق", okunus: "el-Fustuk", latin: "Pistacia vera",
  gruplar: ["tohum"], kisim: "Tohum",
  mizac: { s: "sıcak", n: "yaş", d: "2" },
  sistemler: ["karaciger", "kalp", "sindirim"],
  ozet: "Karaciğer ve kalp için övülen kuruyemiş.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Karaciğer tıkanıklıklarını açar ve onu kuvvetlendirir. Mideyi güçlendirir, kalbi kuvvetlendirir. Bulantıyı keser." },
    { a: "ibnsina", e: "kalbiyye", m: "Kalbi ferahlattığını ve kuvvetlendirdiğini kaydeder." }
  ],
  modern: "Lif, protein ve sağlıklı yağ kaynağı.",
  dikkat: "Aflatoksinli (küflü) fıstıklar tehlikelidir."
},
{
  id: "susam", ad: "Susam", digerAd: "Simsim",
  arapca: "السمسم", okunus: "es-Simsim", latin: "Sesamum indicum",
  gruplar: ["tohum"], kisim: "Tohum, yağı (şîrûgan)",
  mizac: { s: "sıcak", n: "yaş", d: "1" },
  sistemler: ["solunum", "cilt", "genel"],
  ozet: "Yağı ve tahin/helvası ile bilinen tohum; göğsü yumuşatır.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Göğsü ve akciğeri yumuşatır, kuru öksürüğe iyi gelir. Susam yağı deriyi yumuşatır ve saçı güçlendirir. Çok yenmesi mideyi gevşetir ve iştahı keser." },
    { a: "razi", e: "menafi", m: "Zararının bal veya sirkeyle giderildiğini yazar." }
  ],
  modern: "Kalsiyum ve lignan içerir.",
  dikkat: "Önemli bir gıda alerjenidir."
},
{
  id: "keten", ad: "Keten Tohumu", digerAd: "Bezrü'l-kettân",
  arapca: "بزر الكتان", okunus: "Bezrü'l-Kettân", latin: "Linum usitatissimum",
  gruplar: ["tohum"], kisim: "Tohum",
  mizac: { s: "sıcak", n: "yaş", d: "1" },
  sistemler: ["solunum", "sindirim", "eklem", "cilt"],
  ozet: "Lapası şişlikleri yumuşatmak için konulan, göğsü yumuşatan tohum.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Şişlikleri yumuşatır ve olgunlaştırır; lapası iç ve dış şişliklere konur. Öksürüğü yumuşatır. Balla karıştırılması göğsü temizler." },
    { a: "baytar", e: "cami", m: "Kavrularak yenmesinin ishali kestiğini, çiğ hâlinin ise bağırsakları yumuşattığını aktarır." }
  ],
  modern: "Lif ve omega-3 kaynağı; kabızlıkta kullanılır.",
  dikkat: "Bol suyla alınmalı; bağırsak tıkanıklığında kullanılmaz. Çiğ, öğütülmemiş ve büyük miktarlarda tüketilmemeli."
},
{
  id: "mercimek", ad: "Mercimek", digerAd: "Adas",
  arapca: "العدس", okunus: "el-Adas", latin: "Lens culinaris",
  gruplar: ["tahil", "nebevi"], kisim: "Tane",
  mizac: { s: "soğuk", n: "kuru", d: "2" },
  sistemler: ["sindirim", "cilt"],
  ozet: "Kur'an'da İsrailoğullarının istediği gıdalar arasında anılan baklagil.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Kabuğu soyulmuş mercimek ishali keser. Fazla yenmesi göz zayıflığı ve kara safra yapabilir; pancar ve yağlı gıdalarla dengelenir. Lapası ciltteki sıcak şişliklere konur." },
    { a: "razi", e: "menafi", m: "Zararını ıspanak, pancar ve sirkeyle gidermeyi önerir." }
  ],
  nebevi: { tur: "Âyet", metin: "\"…Bize yerin bitirdiği sebzeden, acurundan, sarımsağından, mercimeğinden ve soğanından çıkarsın.\"", kaynak: "Bakara 2:61" },
  modern: "Bitkisel protein, demir ve lif kaynağı.",
  dikkat: "Şişkinlik yapabilir; kimyon ile pişirilmesi geleneksel çözümdür."
},
{
  id: "nohut", ad: "Nohut", digerAd: "Hımmas",
  arapca: "الحمص", okunus: "el-Hımmas", latin: "Cicer arietinum",
  gruplar: ["tahil"], kisim: "Tane",
  mizac: { s: "sıcak", n: "yaş", d: "1" },
  sistemler: ["idrar", "genel", "kadin"],
  ozet: "Besleyici ve idrar söktürücü baklagil.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "İdrarı söktürür, böbrek taşını kırmaya yardım eder. Bedeni besler, rengi açar. Siyah nohudun daha kuvvetli olduğunu yazar. Şişkinlik yapar." },
    { a: "razi", e: "menafi", m: "Nohut suyunun böbrek ve mesane için faydalı olduğunu belirtir." }
  ],
  modern: "Protein ve lif kaynağı.",
  dikkat: "G6PD eksikliğinde bakla ile karıştırılmamalı (bakla tehlikelidir, nohut değil)."
},
{
  id: "bugday", ad: "Buğday & Kepek", digerAd: "Hınta, Nühâle",
  arapca: "الحنطة / النخالة", okunus: "el-Hınta", latin: "Triticum aestivum",
  gruplar: ["tahil"], kisim: "Tane, un, kepek",
  mizac: { s: "sıcak", n: "mutedil", d: "1" },
  sistemler: ["genel", "solunum", "cilt"],
  ozet: "Klasik tıpta insan mizacına en uygun tahıl kabul edilir.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Tahılların insan mizacına en uygun olanıdır. Kepeğin kaynatılmış suyu öksürüğe iyi gelir ve göğsü yumuşatır. Çiğnenmiş buğday lapası çıbanları olgunlaştırır." },
    { a: "razi", e: "menafi", m: "En iyi ekmeğin iyi mayalanmış, iyi pişmiş ve kepeği tamamen ayrılmamış ekmek olduğunu yazar." }
  ],
  modern: "Tam buğday lif ve B vitamini kaynağıdır.",
  dikkat: "Çölyak ve buğday alerjisinde tüketilmez."
},
{
  id: "pirinc", ad: "Pirinç", digerAd: "Eruz",
  arapca: "الأرز", okunus: "el-Eruz", latin: "Oryza sativa",
  gruplar: ["tahil"], kisim: "Tane",
  mizac: { s: "sıcak", n: "kuru", d: "1" },
  sistemler: ["sindirim"],
  ozet: "Sütle pişirildiğinde besleyici; ishali kesen tahıl.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Kabız yapar, ishali keser; süt ve yağla pişirildiğinde daha besleyici ve yumuşak olur. Midenin yaralarına faydalıdır." },
    { a: "razi", e: "menafi", m: "Sütle pişirilmesinin kabızlık yapıcı etkisini dengelediğini yazar." }
  ],
  modern: "Pirinç suyu ve haşlanmış pirinç ishalde geleneksel olarak kullanılır.",
  dikkat: "Tam tahıl seçenekleri kan şekeri için daha uygundur."
},
{
  id: "marul", ad: "Marul", digerAd: "Hass",
  arapca: "الخس", okunus: "el-Hass", latin: "Lactuca sativa",
  gruplar: ["sebze"], kisim: "Yaprak, tohum",
  mizac: { s: "soğuk", n: "yaş", d: "2" },
  sistemler: ["uyku", "ates", "sindirim", "karaciger"],
  ozet: "Uyku getirici ve serinletici olarak bilinen sebze.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Uyku getirir, harâreti söndürür, susuzluğu giderir, sütü artırır. Sıcak mizaçlı mideye uygundur. Çok yenmesi görmeyi zayıflatabilir ve şehveti azaltır." },
    { a: "razi", e: "menafi", m: "Yaz mevsiminde ve sıcak mizaçlılar için en uygun sebzelerden saydığını belirtir." }
  ],
  modern: "Yabani marul (Lactuca virosa) sütü hafif yatıştırıcı olarak bilinir; yemeklik marulda etkisi çok azdır.",
  dikkat: "Yabani marul sütü zehirli olabilir; kullanılmamalı."
},
{
  id: "hiyar", ad: "Salatalık (Hıyar)", digerAd: "Kıssâ, Hıyâr",
  arapca: "القثاء / الخيار", okunus: "el-Kıssâ'", latin: "Cucumis sativus",
  gruplar: ["nebevi", "sebze"], kisim: "Meyve",
  mizac: { s: "soğuk", n: "yaş", d: "2" },
  sistemler: ["ates", "idrar", "cilt"],
  ozet: "Hz. Peygamber'in hurma ile birlikte yediği rivayet edilen serinletici sebze.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Harâreti ve susuzluğu giderir, idrar söktürür. Kokusu baygınlığa iyi gelir. Soğuk mideye ağırlık verebilir." },
    { a: "ibnkayyim", e: "tibbinebevi", m: "Hurma ile birlikte yenmesinin ikisinin mizacını dengelediğini açıklar." }
  ],
  nebevi: { tur: "Hadis", metin: "Abdullah b. Ca'fer: \"Hz. Peygamber'i taze hurmayı salatalıkla birlikte yerken gördüm.\"", kaynak: "Buhârî, Et'ime; Müslim, Eşribe" },
  modern: "Su oranı çok yüksek, kalorisi düşüktür.",
  dikkat: "Genelde güvenlidir."
},
{
  id: "semizotu", ad: "Semizotu", digerAd: "Ricle, Bakletü'l-hamkâ",
  arapca: "الرجلة / البقلة الحمقاء", okunus: "er-Ricle", latin: "Portulaca oleracea",
  gruplar: ["sebze"], kisim: "Yaprak ve gövde",
  mizac: { s: "soğuk", n: "yaş", d: "3" },
  sistemler: ["ates", "agiz", "sindirim", "karaciger"],
  ozet: "Klasik tıbbın en güçlü serinletici sebzelerinden.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Harâreti söndürür, susuzluğu ve safranın keskinliğini giderir. Diş kamaşmasını (ekşi yedikten sonraki) giderir. Sıcak baş ağrısında alına konur." },
    { a: "razi", e: "menafi", m: "Sıcak mizaçlılar ve yaz için uygun olduğunu yazar." }
  ],
  modern: "Bitkiler arasında omega-3 bakımından en zengin olanlardandır.",
  dikkat: "Oksalat içerir; böbrek taşı olanlar ölçülü tüketmeli."
},
{
  id: "havuc", ad: "Havuç", digerAd: "Cezer",
  arapca: "الجزر", okunus: "el-Cezer", latin: "Daucus carota",
  gruplar: ["sebze"], kisim: "Kök, tohum",
  mizac: { s: "sıcak", n: "yaş", d: "2" },
  sistemler: ["idrar", "kadin", "sindirim"],
  ozet: "Klasik kaynaklarda idrar söktürücü ve kuvvet verici olarak geçer.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "İdrar ve adet söktürür. Bedene kuvvet verir. Tohumu gazı dağıtır. Geç hazmolur." },
    { a: "razi", e: "menafi", m: "Pişirilerek yenmesini, çiğinin şişkinlik yaptığını yazar." }
  ],
  modern: "Beta-karoten (A vitamini öncüsü) kaynağı.",
  dikkat: "Yabani havuç, zehirli baldıran ile karıştırılabilir — yabani toplanmamalı."
},
{
  id: "turp", ad: "Turp", digerAd: "Fücl",
  arapca: "الفجل", okunus: "el-Fücl", latin: "Raphanus sativus",
  gruplar: ["sebze"], kisim: "Kök, tohum, yaprak",
  mizac: { s: "sıcak", n: "kuru", d: "2" },
  sistemler: ["idrar", "sindirim", "solunum", "karaciger"],
  ozet: "İdrar söktürücü ve balgam kesici sebze.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "İdrar söktürür ve taşı kırmaya yardım eder. Koyu balgamı inceltir. Yemekten sonra yenirse hazmı kolaylaştırır; önce yenirse mideyi bulandırabilir." },
    { a: "razi", e: "menafi", m: "Geğirme ve koku yapan zararını belirtir." }
  ],
  modern: "Kara turp safra akışını artırıcı olarak geleneksel kullanılır.",
  dikkat: "Tiroit hastalarında çok miktarda çiğ yenmemeli."
},
{
  id: "pirasa", ad: "Pırasa", digerAd: "Kurrâs",
  arapca: "الكراث", okunus: "el-Kurrâs", latin: "Allium porrum",
  gruplar: ["sebze"], kisim: "Gövde ve yaprak",
  mizac: { s: "sıcak", n: "kuru", d: "2" },
  sistemler: ["idrar", "solunum", "kadin"],
  ozet: "Sarımsak ve soğanın hafif akrabası.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "İdrar ve adet söktürür, sesi açar, göğsü temizler. Hemoroide faydalı olduğunu, çok yenmesinin göz ve baş için zararlı olduğunu yazar." },
    { a: "razi", e: "menafi", m: "Haşlanıp suyu döküldükten sonra pişirilmesinin zararını azalttığını belirtir." }
  ],
  modern: "Prebiyotik lif içerir.",
  dikkat: "Genelde güvenlidir."
},
{
  id: "ispanak", ad: "Ispanak", digerAd: "İsfânâh",
  arapca: "السبانخ", okunus: "es-Sabânıh", latin: "Spinacia oleracea",
  gruplar: ["sebze"], kisim: "Yaprak",
  mizac: { s: "soğuk", n: "yaş", d: "1" },
  sistemler: ["sindirim", "solunum", "ates"],
  ozet: "İran kökenli sebze; Endülüs'te 'sebzelerin reisi' olarak anılmıştır.",
  kaynaklar: [
    { a: "razi", e: "menafi", m: "Mutedil mizaçlı, göğse ve boğaza faydalı, bağırsakları yumuşatan bir sebze olarak niteler." },
    { a: "baytar", e: "cami", m: "Kendinden önceki Endülüslü yazarlardan aktararak sıcak öksürük ve göğüs ağrısında yenmesinin faydalı olduğunu kaydeder." }
  ],
  modern: "Folat, K vitamini ve magnezyum kaynağı.",
  dikkat: "Oksalat içerir; böbrek taşı olanlar ve varfarin kullananlar dikkat etmeli."
},
{
  id: "defne", ad: "Defne", digerAd: "Gâr",
  arapca: "الغار", okunus: "el-Gâr", latin: "Laurus nobilis",
  gruplar: ["baharat", "sifaotu"], kisim: "Yaprak, meyve, yağı",
  mizac: { s: "sıcak", n: "kuru", d: "2" },
  sistemler: ["eklem", "cilt", "sinir", "sindirim"],
  ozet: "Yaprağı baharat, meyvesinin yağı Antakya'nın meşhur defne sabununun temelidir.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Meyvesi ve yağı sinir ağrılarında, felçte ve soğuk eklem ağrılarında haricen sürülür. Yaprağı mideyi ısıtır. Saçkıran ve kepekte kullanılır." },
    { a: "baytar", e: "cami", m: "Defne yağının kulak ağrısında damlatıldığını aktarır." }
  ],
  modern: "Defne sabunu ciltte geleneksel olarak kullanılır.",
  dikkat: "Zakkum (Nerium oleander) ile karıştırılmamalı — zakkum çok zehirlidir. Defne yaprağı bütün hâlde yutulmamalı."
},
{
  id: "ardic", ad: "Ardıç", digerAd: "Ar'ar, Abhal",
  arapca: "العرعر / الأبهل", okunus: "el-Ar'ar", latin: "Juniperus communis",
  gruplar: ["recine", "sifaotu"], kisim: "Meyve (kozalak), katranı",
  mizac: { s: "sıcak", n: "kuru", d: "3" },
  sistemler: ["idrar", "cilt", "eklem"],
  ozet: "Meyveleri idrar söktürücü, katranı (ardıç katranı) cilt hastalıklarında kullanılmıştır.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "İdrar ve adet söktürür. Katranı uyuz ve kaşıntıda sürülür. Tütsüsü havayı temizler." },
    { a: "baytar", e: "cami", m: "Anadolu dağlarında yaygın olduğunu, katranının hayvan hastalıklarında da kullanıldığını kaydeder." }
  ],
  modern: "Meyvesi idrar söktürücü olarak bilinir.",
  dikkat: "Böbrek hastalarında ve hamilelikte kullanılmaz. Ardıç katranı (ardıç yağı) ağızdan alınmaz."
},
{
  id: "hintyagi", ad: "Hint Yağı Bitkisi", digerAd: "Hırva', Kene otu",
  arapca: "الخروع", okunus: "el-Hırva'", latin: "Ricinus communis",
  gruplar: ["zehirli"], kisim: "Tohum yağı",
  mizac: { s: "sıcak", n: "kuru", d: "2" },
  sistemler: ["sindirim", "cilt", "eklem"],
  ozet: "Tohumunun yağı tarih boyunca müshil olarak kullanılmıştır; tohumun kendisi ise ölümcül zehirlidir.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Yağı bağırsakları boşaltır ve gazı dağıtır. Haricen eklem ağrılarına ve kaşıntıya sürülür. Tohumunun kendisinin çok kuvvetli ve tehlikeli olduğunu belirtir." },
    { a: "baytar", e: "cami", m: "Tohumun yutulmasının şiddetli kusma ve ishale yol açtığını Dioskorides'ten aktarır." }
  ],
  modern: "Tohumdaki risin çok güçlü bir zehirdir; arıtılmış yağda bulunmaz.",
  dikkat: "TOHUMLARI ÖLÜMCÜLDÜR — çocukların ulaşamayacağı yerde tutulmalı. Yağ, doktor önerisi olmadan müshil olarak kullanılmamalı; hamilelikte kesinlikle kullanılmaz."
},
{
  id: "hashas", ad: "Haşhaş (Afyon)", digerAd: "Hışhâş, Efyûn",
  arapca: "الخشخاش / الأفيون", okunus: "el-Hışhâş / el-Efyûn", latin: "Papaver somniferum",
  gruplar: ["zehirli"], kisim: "Kapsül sütü (afyon), tohum",
  mizac: { s: "soğuk", n: "kuru", d: "4" },
  sistemler: ["uyku", "eklem"],
  ozet: "Klasik tıbbın en güçlü uyuşturucu ve ağrı kesicisi. İbn Sînâ dahil bütün hekimler onun ölümcül tehlikesi konusunda uyarmıştır. Tohumu (haşhaş tohumu) ise gıda olarak zararsızdır.",
  kaynaklar: [
    { a: "ibnsina", e: "kanun", m: "Afyonu 4. derecede soğuk sayar; duyuları uyuşturur, ağrıyı keser ve uyutur. Fazlasının öldürdüğünü, solunumu durdurduğunu açıkça yazar. Zararının panzehirlerle giderilmeye çalışıldığını anlatır." },
    { a: "razi", e: "havi", m: "Afyonun ancak zorunlu durumlarda ve hekim gözetiminde kullanılmasını öğütler." },
    { a: "antaki", e: "tezkire", m: "Afyona alışanların bırakmakta zorlandığını, yoksunluk hâllerini kaydeder; bu, bağımlılığın erken tasvirlerindendir." }
  ],
  modern: "Morfin ve kodein gibi tıbbi ilaçların kaynağıdır; üretimi yasal denetim altındadır.",
  dikkat: "KESİNLİKLE KULLANILMAZ. Haşhaş kapsülü ve sütü bağımlılık yapar, solunumu durdurarak öldürebilir; yasal olarak kontrollüdür. Bu sayfa yalnızca tarihî bilgi içindir."
}
]);
