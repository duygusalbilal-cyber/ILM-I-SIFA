# İLM-İ ŞİFÂ — علم الشفاء

İbn Sînâ, Ebû Bekir er-Râzî, el-Bîrûnî, İbnü'l-Baytâr, el-Gâfikî, İbn Kayyim el-Cevziyye, Dâvûd el-Antâkî ve diğer İslam âlimlerinin eserlerine göre **bitkiler ve neye iyi geldikleri**.

🌐 **Uygulama:** https://duygusalbilal-cyber.github.io/ILM-I-SIFA/

## İçerik
- **118 bitki ve gıda** — Türkçe, Arapça ve Latince adları, mizacı (sıcak/soğuk, kuru/yaş, derece), âlimlerin görüşleri, günümüz bilgisi ve güvenlik uyarıları
- **18 âlim** — temsilî görselleri, hayatları, katkıları, eserleri (IX.–XVI. yüzyıl)
- **24 klasik eser** — el-Kânûn, el-Câmi', el-Hâvî, Kitâbü's-Saydana, et-Tıbbü'n-Nebevî, Tezkire…
- **Tıbb-ı Nebevî** — Kur'an ve hadiste geçen bitkiler
- **🥣 126 kullanım tarifi** — neyle karıştırılır, aç mı tok mu alınır, ne sıklıkla, neye iyi gelir; tehlikeli bitkiler için ev tarifi verilmez
- **🔊 Sesli anlatım** — bitkiyi, âlimlerin sözlerini, faydalarını ve tarifleri kalın erkek sesiyle okur (cihazın Türkçe sesi; ton ve hız ayarlanabilir)
- **Mizaç ilmi** — klasik İslam tıbbının bitki değerlendirme sistemi
- **📷 Fotoğrafla bitki tanıma** — Pl@ntNet yapay zekâsıyla; tanınan bitki veritabanında varsa âlimlerin görüşleri açılır (ücretsiz Pl@ntNet API anahtarı gerekir)
- **Bitki fotoğrafları** (Wikimedia Commons, kaynak bağlantılı)
- Şikâyete, âlime, mizaca ve gruba göre filtreleme; arama; kaydetme (★); çevrimdışı çalışan PWA

## Yapı
```
index.html          Uygulama kabuğu
css/style.css       Tasarım
js/app.js           Arama, filtre, sayfalar
data/alimler.js     Âlimler ve eserler
data/sistemler.js   Şikâyet kategorileri ve gruplar
data/bitkiler1-4.js Bitki veritabanı
js/gorseller.js     Bitki ve âlim görselleri (Wikimedia Commons)
js/tani.js          Fotoğrafla bitki tanıma (Pl@ntNet)
sw.js               Çevrimdışı önbellek
```

## Yeni bitki eklemek
`data/bitkiler*.js` dosyalarındaki şablonu kopyalayıp yeni kayıt ekleyin. `kaynaklar` içinde `a` = âlim id, `e` = eser id.

## ⚠ Uyarı
Bu uygulama tarihî ve kültürel bilgi sunar; tıbbi tavsiye değildir. Aktarımlar eserlerin içeriğinden sadeleştirilmiş özetlerdir, birebir tercüme değildir. Hastalık durumunda hekime başvurun.
