/* İLM-İ ŞİFÂ — Bitki görselleri
   Görseller, kullanıcının tarayıcısında Wikipedia'nın açık API'sinden (Wikimedia Commons) çekilir.
   Her görselin altında kaynağı ve Wikipedia sayfasına bağlantı gösterilir. */
(function () {
  "use strict";

  // bitki id → İngilizce Wikipedia başlığı
  const WIKI = {
    corekotu: "Nigella sativa", bal: "Honey", zeytin: "Olive", hurma: "Date palm", incir: "Common fig",
    zencefil: "Ginger", kust: "Saussurea costus", sinameki: "Senna alexandrina", kina: "Lawsonia inermis",
    misvak: "Salvadora persica", arpa: "Barley", kabak: "Calabash", nar: "Pomegranate", hardal: "Sinapis alba",
    kafur: "Cinnamomum camphora", reyhan: "Basil", mersin: "Myrtus communis", sidr: "Ziziphus spina-christi",
    karpuz: "Watermelon", turunc: "Citron", ud: "Agarwood", kemenmantar: "Desert truffle",
    safran: "Saffron", lavanta: "Lavandula stoechas", nane: "Spearmint", yarpuz: "Mentha pulegium",
    kekik: "Thymbra spicata", anason: "Anise", rezene: "Fennel", kimyon: "Cumin", tarcin: "Cinnamon",
    karanfil: "Clove", karabiber: "Black pepper", kakule: "Elettaria cardamomum", muskat: "Nutmeg",
    zerdecal: "Turmeric", sarimsak: "Garlic", sogan: "Onion", biberiye: "Rosemary", adacayi: "Salvia officinalis",
    gul: "Rosa damascena", menekse: "Viola odorata", nilufer: "Nymphaea alba", papatya: "Matricaria chamomilla",
    mercankosk: "Marjoram", meyan: "Liquorice", hindiba: "Chicory", ebegumeci: "Malva sylvestris",
    hatmi: "Althaea officinalis", pelin: "Artemisia absinthium", ravent: "Rheum palmatum",
    sinirliot: "Plantago major", kantaron: "Hypericum perforatum", isirgan: "Urtica dioica", tere: "Garden cress",
    maydanoz: "Parsley", kereviz: "Celery", ayva: "Quince", elma: "Apple", uzum: "Grape", hunnap: "Jujube",
    sebestan: "Cordia myxa", demirhindi: "Tamarind", sumak: "Rhus coriaria", mazi: "Quercus infectoria",
    mastaki: "Mastic (plant resin)", kundur: "Frankincense", murr: "Myrrh", sabir: "Aloe vera", badem: "Almond",
    ceviz: "Juglans regia", fistik: "Pistachio", susam: "Sesame", keten: "Flax", mercimek: "Lentil",
    nohut: "Chickpea", bugday: "Wheat", pirinc: "Rice", marul: "Lettuce", hiyar: "Cucumber",
    semizotu: "Portulaca oleracea", havuc: "Carrot", turp: "Radish", pirasa: "Leek", ispanak: "Spinach",
    defne: "Laurus nobilis", ardic: "Juniperus communis", hintyagi: "Ricinus", hashas: "Papaver somniferum"
  };

  const CKEY = "ilmisifa.img.v1";
  let cache = {};
  try { cache = JSON.parse(localStorage.getItem(CKEY) || "{}"); } catch (e) { cache = {}; }
  const save = () => { try { localStorage.setItem(CKEY, JSON.stringify(cache)); } catch (e) { /* yok say */ } };
  const pending = {};

  async function summary(lang, title) {
    const url = `https://${lang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title.replace(/ /g, "_"))}`;
    const r = await fetch(url, { headers: { "Accept": "application/json" } });
    if (!r.ok) return null;
    const j = await r.json();
    const src = (j.thumbnail && j.thumbnail.source) || (j.originalimage && j.originalimage.source);
    if (!src) return null;
    return { t: src, p: j.content_urls && j.content_urls.desktop ? j.content_urls.desktop.page : `https://${lang}.wikipedia.org/wiki/${encodeURIComponent(title)}` };
  }

  function lookup(b) {
    if (cache[b.id] !== undefined) return Promise.resolve(cache[b.id]);
    if (pending[b.id]) return pending[b.id];
    const tries = [];
    if (WIKI[b.id]) tries.push(["en", WIKI[b.id]]);
    const latin = (b.latin || "").split(/[\/(]/)[0].trim();
    if (latin && /^[A-Z][a-z]+ [a-z×]+/.test(latin)) tries.push(["en", latin.split(" ").slice(0, 2).join(" ")]);
    const genus = latin.split(" ")[0];
    if (/^[A-Z][a-z]+$/.test(genus)) tries.push(["en", genus]);
    tries.push(["tr", b.ad.replace(/\s*\(.*\)/, "").split("&")[0].trim()]);
    pending[b.id] = (async () => {
      for (const [lang, title] of tries) {
        try { const res = await summary(lang, title); if (res) { cache[b.id] = res; save(); return res; } } catch (e) { /* ağ hatası */ return null; }
      }
      cache[b.id] = null; save();
      return null;
    })();
    return pending[b.id];
  }

  // Thumbnail adresini istenen genişliğe çevir
  function sized(url, w) {
    return url.replace(/\/(\d+)px-([^/]+)$/, (m, px, rest) => `/${w}px-${rest}`);
  }

  function placeholder(b) {
    const ch = (b.ad || "?").charAt(0);
    return `<div class="ph-empty"><span>${ch}</span></div>`;
  }

  function fill(el, b) {
    const big = el.classList.contains("ph-big");
    lookup(b).then(res => {
      if (!res) { el.innerHTML = placeholder(b); el.classList.add("done"); return; }
      const img = new Image();
      img.alt = b.ad;
      img.decoding = "async";
      img.loading = "lazy";
      img.referrerPolicy = "no-referrer";
      img.onload = () => el.classList.add("done");
      // Önce standart boyut; olmazsa API'nin verdiği orijinal küçük görsel; o da olmazsa yer tutucu
      img.onerror = () => {
        if (img.src !== res.t) { img.src = res.t; return; }
        el.innerHTML = placeholder(b); el.classList.add("done");
      };
      img.src = big ? sized(res.t, 960) : sized(res.t, 500);
      el.innerHTML = "";
      el.appendChild(img);
      if (big) {
        const inLink = !!el.closest("a");
        const c = document.createElement(inLink ? "span" : "a");
        c.className = "ph-credit";
        if (!inLink) { c.href = res.p; c.target = "_blank"; c.rel = "noopener"; }
        c.textContent = inLink ? "Görsel: Wikimedia Commons" : "Görsel: Wikimedia Commons · lisans ve sahibi için dokunun";
        el.appendChild(c);
      }
    });
  }

  let io = null;
  if ("IntersectionObserver" in window) {
    io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) { io.unobserve(en.target); const b = window.__bitkiById[en.target.dataset.img]; if (b) fill(en.target, b); }
      });
    }, { rootMargin: "300px" });
  }

  window.GORSEL = {
    html(b, big) {
      return `<div class="ph ${big ? "ph-big" : ""}" data-img="${b.id}"></div>`;
    },
    scan(root) {
      (root || document).querySelectorAll(".ph[data-img]:not(.seen)").forEach(el => {
        el.classList.add("seen");
        const b = window.__bitkiById[el.dataset.img];
        if (!b) return;
        if (io && !el.classList.contains("ph-big")) io.observe(el); else fill(el, b);
      });
    }
  };
})();
