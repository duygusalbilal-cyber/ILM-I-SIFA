/* İLM-İ ŞİFÂ — uygulama */
(function () {
  "use strict";

  const B = window.BITKILER || [];
  const A = window.ALIMLER || [];
  const E = window.ESERLER || [];
  const S = window.SISTEMLER || [];
  const G = window.GRUPLAR || [];
  const T = window.TARIFLER || {};
  const TY = window.TARIF_YOK || {};
  const ZM = window.ZAMANLAR || {};
  const TT = window.TARIF_TURLERI || {};
  const app = document.getElementById("app");

  const alimById = Object.fromEntries(A.map(x => [x.id, x]));
  const eserById = Object.fromEntries(E.map(x => [x.id, x]));
  const sysById = Object.fromEntries(S.map(x => [x.id, x]));
  const grupById = Object.fromEntries(G.map(x => [x.id, x]));
  const bitkiById = Object.fromEntries(B.map(x => [x.id, x]));
  window.__bitkiById = bitkiById;
  window.__alimById = alimById;
  const aimg = (a, cls) => window.GORSEL ? window.GORSEL.alim(a, cls) : "";
  const img = (b, big) => window.GORSEL ? window.GORSEL.html(b, big) : "";
  const scan = () => window.GORSEL && window.GORSEL.scan(app);

  /* ---------- yardımcılar ---------- */
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = s => String(s || "").toLocaleLowerCase("tr")
    .replace(/[âà]/g, "a").replace(/[îı]/g, "i").replace(/[ûü]/g, "u").replace(/ö/g, "o").replace(/ç/g, "c").replace(/ş/g, "s").replace(/ğ/g, "g")
    .replace(/['’`]/g, "");

  function mizacText(m) {
    if (!m) return "";
    if (m.s === "mutedil" && m.n === "mutedil") return "Mutedil (dengeli)";
    const d = m.d ? ` · ${m.d}. derece` : "";
    return `${cap(m.s)} ve ${m.n}${d}`;
  }
  function mizacColor(m) {
    if (!m) return "#999";
    if (m.s === "sıcak" && m.n === "kuru") return "#c8742c";
    if (m.s === "sıcak" && m.n === "yaş") return "#c2453a";
    if (m.s === "soğuk" && m.n === "kuru") return "#5a6a7a";
    if (m.s === "soğuk" && m.n === "yaş") return "#3a78b0";
    return "#5a8a6a";
  }
  const cap = s => s ? s.charAt(0).toLocaleUpperCase("tr") + s.slice(1) : "";

  // Arama dizini
  const index = B.map(b => ({
    b,
    text: norm([b.ad, b.digerAd, b.okunus, b.latin, b.ozet, b.kisim,
      (b.sistemler || []).map(s => sysById[s] && (sysById[s].ad + " " + sysById[s].aciklama)).join(" "),
      (b.kaynaklar || []).map(k => k.m).join(" "),
      b.nebevi ? b.nebevi.metin : "", b.modern].join(" ")),
    name: norm([b.ad, b.digerAd, b.okunus, b.latin].join(" ")),
    arapca: b.arapca || ""
  }));

  function search(q) {
    const nq = norm(q).trim();
    if (!nq) return B.slice();
    const words = nq.split(/\s+/);
    return index
      .map(r => {
        let score = 0;
        for (const w of words) {
          if (r.name.includes(w)) score += 10;
          else if (r.text.includes(w)) score += 2;
          else if (r.arapca.includes(q.trim())) score += 10;
          else return null;
        }
        return { b: r.b, score };
      })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score)
      .map(r => r.b);
  }

  /* ---------- kayıtlı (favori) ---------- */
  const FKEY = "ilmisifa.fav";
  let favs = [];
  try { favs = JSON.parse(localStorage.getItem(FKEY) || "[]"); } catch (e) { favs = []; }
  const isFav = id => favs.includes(id);
  function toggleFav(id) {
    favs = isFav(id) ? favs.filter(x => x !== id) : favs.concat(id);
    try { localStorage.setItem(FKEY, JSON.stringify(favs)); } catch (e) { /* depolama kapalı */ }
  }

  /* ---------- parçalar ---------- */
  function plantCard(b) {
    const tags = [];
    tags.push(`<span class="tag mz">${esc(mizacText(b.mizac))}</span>`);
    if (b.nebevi) tags.push(`<span class="tag nb">Kur'an/Hadis</span>`);
    if ((b.gruplar || []).includes("zehirli")) tags.push(`<span class="tag zh">Dikkat</span>`);
    return `<a class="card pcard" href="#/bitki/${b.id}">
      ${img(b)}
      <div class="pbody"><h3>${esc(b.ad)}</h3>
      <span class="ar">${esc(b.arapca)}</span>
      <div class="latin">${esc(b.latin)}</div>
      <div class="tags">${tags.join("")}</div></div>
    </a>`;
  }

  function plantGrid(list) {
    if (!list.length) return `<div class="empty"><b>Sonuç bulunamadı</b>Farklı bir kelime ya da filtre deneyin.</div>`;
    return `<div class="grid">${list.map(plantCard).join("")}</div>`;
  }

  function tarifCard(r, b, key) {
    const zm = ZM[r.z] || { ad: r.z, ikon: "" };
    return `<article class="tarif">
      <div class="tarif-top">
        <span class="tarif-tur">${esc(TT[r.t] || r.t)}</span>
        <span class="tarif-zaman z-${r.z}">${zm.ikon} ${esc(zm.ad)}</span>
        ${key && window.SES && window.SES.destek ? `<button class="ses-btn mini" data-tarif="${key}" aria-label="Tarifi dinle">🔊</button>` : ""}
      </div>
      <h3>${esc(r.b)}${b ? ` <a class="tarif-bitki" href="#/bitki/${b.id}">· ${esc(b.ad)}</a>` : ""}</h3>
      <dl>
        <dt>🧺 Malzemeler</dt><dd>${esc(r.m)}</dd>
        <dt>🥄 Hazırlanışı</dt><dd>${esc(r.y)}</dd>
        <dt>⏱ Ne sıklıkla</dt><dd>${esc(r.s)}</dd>
        <dt>✨ Neye iyi gelir</dt><dd>${esc(r.f)}</dd>
      </dl>
      ${r.d ? `<p class="tarif-d">⚠ ${esc(r.d)}</p>` : ""}
      <small class="tarif-k">Kaynak: ${esc(r.k)}</small>
    </article>`;
  }
  const tarifUyari = `<div class="disclaimer"><b>Tarifler hakkında:</b> Ölçüler sağlıklı yetişkinler içindir. Çocuklar, hamileler, emzirenler, kronik hastalığı olanlar ve düzenli ilaç kullananlar önce hekime veya eczacıya danışmalıdır. Şikâyet 1–2 haftada geçmezse ya da ağırlaşırsa hekime başvurun. Bitkileri güvenilir yerden, ilaçsız ve temiz alın.</div>`;

  function years(a) {
    const d = a.dogum ? a.dogum : "?";
    return `${d} – ${a.olum}`;
  }

  const disclaimer = `<div class="disclaimer"><b>Önemli:</b> Bu uygulama İslam tıp tarihinin bilgisini aktarır; tıbbi tavsiye değildir. Bir rahatsızlığınız varsa hekime başvurun. Bitkiler ilaçlarla etkileşebilir; hamilelik, emzirme, çocuklar ve kronik hastalıklarda özellikle dikkat edin.</div>`;

  /* ---------- sayfalar ---------- */
  function home() {
    const nebeviCount = B.filter(b => b.nebevi).length;
    const day = Math.floor(Date.now() / 86400000);
    const gun = B[day % B.length];
    const sysCounts = S.map(s => ({ s, n: B.filter(b => (b.sistemler || []).includes(s.id)).length }));
    app.innerHTML = `
      <section class="hero">
        <span class="ar">عِلْمُ الشِّفَاء</span>
        <h1>Şifanın İlmi</h1>
        <p>İbn Sînâ'dan İbnü'l-Baytâr'a, Râzî'den Akşemseddin'e — İslam âlimlerinin eserlerinde bitkiler ve neye iyi geldikleri.</p>
        <div class="search"><input id="homeSearch" type="search" enterkeyhint="search" placeholder="Bitki, şikâyet ya da âlim ara… (ör. öksürük)" autocomplete="off"></div>
        <div class="stats" style="margin-top:14px">
          <div class="stat"><b>${B.length}</b><span>bitki & gıda</span></div>
          <div class="stat"><b>${A.length}</b><span>âlim</span></div>
          <div class="stat"><b>${E.length}</b><span>eser</span></div>
          <div class="stat"><b>${nebeviCount}</b><span>Nebevî</span></div>
        </div>
      </section>

      <div class="section-title"><h2>Günün Bitkisi</h2></div>
      <div class="featured">
        <a class="card pcard" href="#/bitki/${gun.id}">
          ${img(gun, true)}<div class="pbody"><h3>${esc(gun.ad)} <span class="ar" style="display:inline;margin-left:6px">${esc(gun.arapca)}</span></h3>
          <div class="latin">${esc(gun.latin)}</div>
          <p>${esc(gun.ozet)}</p></div>
        </a>
      </div>

      <div class="section-title"><h2>Neye İyi Gelir?</h2><a href="#/sikayetler">Tümü →</a></div>
      <div class="grid">${sysCounts.slice(0, 8).map(({ s, n }) => sysCard(s, n)).join("")}</div>

      <div class="section-title"><h2>Âlimler</h2><a href="#/alimler">Tümü →</a></div>
      <div class="chips alim-row">${A.map(a => `<a class="alim-mini" href="#/alim/${a.id}">${aimg(a)}<span>${esc(a.ad)}</span></a>`).join("")}</div>

      <div class="section-title"><h2>Gruplar</h2><a href="#/bitkiler">Tüm bitkiler →</a></div>
      <div class="chips">${G.map(g => `<a class="chip ${g.id === "zehirli" ? "warn" : ""}" href="#/bitkiler?grup=${g.id}">${esc(g.ad)}</a>`).join("")}</div>

      <a class="card tani-cta" href="#/tani"><span class="ico">📷</span><div><h3>Fotoğrafla Bitki Tanı</h3><p>Bir bitkinin fotoğrafını çekin; hangi bitki olduğunu ve âlimlerin onun hakkında ne dediğini görün.</p></div></a>
      <div class="grid wide" style="margin-top:22px">
        <a class="card" href="#/tarifler"><h3>🥣 Kullanım Tarifleri</h3><p>Çaylar, şerbetler, karışımlar: neyle karıştırılır, aç mı tok mu alınır, neye iyi gelir.</p></a>
        <a class="card" href="#/ilac"><h3>💊 İlaç ve Bitki</h3><p>Kullandığın ilaçla etkileştiği bildirilen bitkileri gör.</p></a>
        <a class="card" href="#/karsilastir"><h3>⚖ Karşılaştır</h3><p>İki bitkinin mizacı, kullanımı ve uyarıları yan yana.</p></a>
        <a class="card" href="#/yarisma"><h3>🏆 Bilgi Yarışması</h3><p>Bitkiler, âlimler ve eserlerden on soru.</p></a>
        <a class="card" href="#/nebevi"><h3>☪ Tıbb-ı Nebevî</h3><p>Kur'an âyetlerinde ve hadislerde geçen bitkiler, âlimlerin açıklamalarıyla.</p></a>
        <a class="card" href="#/mizac"><h3>⚖ Mizaç İlmi</h3><p>Sıcak-soğuk, kuru-yaş: klasik İslam tıbbının bitkileri değerlendirme yöntemi.</p></a>
        <a class="card" href="#/eserler"><h3>📜 Eserler</h3><p>el-Kânûn'dan el-Câmi'e: bilginin kaynağı olan kitaplar.</p></a>
      </div>
      ${disclaimer}
      <footer class="foot">İLM-İ ŞİFÂ · İslam tıp mirası</footer>`;
    const inp = document.getElementById("homeSearch");
    inp.addEventListener("keydown", e => {
      if (e.key === "Enter") location.hash = "#/bitkiler?q=" + encodeURIComponent(inp.value);
    });
  }

  function sysCard(s, n) {
    return `<a class="card sys-card" href="#/bitkiler?sistem=${s.id}">
      <span class="count">${n}</span><span class="ico">${s.ikon}</span>
      <b>${esc(s.ad)}</b><small>${esc(s.aciklama)}</small></a>`;
  }

  function list(params) {
    const q = params.get("q") || "";
    const sistem = params.get("sistem") || "";
    const alim = params.get("alim") || "";
    const grup = params.get("grup") || "";
    const mz = params.get("mizac") || "";

    let res = search(q);
    if (sistem) res = res.filter(b => (b.sistemler || []).includes(sistem));
    if (grup) res = res.filter(b => (b.gruplar || []).includes(grup));
    if (alim) res = res.filter(b => (b.kaynaklar || []).some(k => k.a === alim));
    if (mz) res = res.filter(b => b.mizac && (b.mizac.s + "-" + b.mizac.n) === mz);
    if (!q) res.sort((a, b) => a.ad.localeCompare(b.ad, "tr"));

    const link = (k, v) => {
      const p = new URLSearchParams(params);
      if (p.get(k) === v || !v) p.delete(k); else p.set(k, v);
      const s = p.toString();
      return "#/bitkiler" + (s ? "?" + s : "");
    };
    const mizaclar = [["sıcak-kuru", "Sıcak-Kuru"], ["sıcak-yaş", "Sıcak-Yaş"], ["soğuk-kuru", "Soğuk-Kuru"], ["soğuk-yaş", "Soğuk-Yaş"], ["mutedil-mutedil", "Mutedil"]];
    const alimlerWith = A.filter(a => B.some(b => (b.kaynaklar || []).some(k => k.a === a.id)));

    const title = sistem && sysById[sistem] ? sysById[sistem].ikon + " " + sysById[sistem].ad
      : grup && grupById[grup] ? grupById[grup].ad
      : alim && alimById[alim] ? alimById[alim].ad + "'e göre"
      : "Bitkiler";

    app.innerHTML = `
      <h1>${esc(title)}</h1>
      <div class="search"><input id="q" type="search" enterkeyhint="search" value="${esc(q)}" placeholder="İsim, Latince, Arapça veya şikâyet…" autocomplete="off"></div>
      <details class="filter-box" id="fbox" ${(sistem || alim || grup || mz || window.innerWidth >= 720) ? "open" : ""}>
      <summary>⚙ Filtreler ${[sistem, alim, grup, mz].filter(Boolean).length ? `<span class="tag mz">${[sistem, alim, grup, mz].filter(Boolean).length} aktif</span>` : ""}</summary>
      <div class="filters">
        <label>Şikâyet</label>
        <div class="chips">${S.map(s => `<a class="chip ${sistem === s.id ? "on" : ""}" href="${link("sistem", s.id)}">${s.ikon} ${esc(s.ad)}</a>`).join("")}</div>
        <label>Âlim</label>
        <div class="chips">${alimlerWith.map(a => `<a class="chip ${alim === a.id ? "on" : ""}" href="${link("alim", a.id)}">${esc(a.ad)}</a>`).join("")}</div>
        <label>Mizaç</label>
        <div class="chips">${mizaclar.map(([k, v]) => `<a class="chip ${mz === k ? "on" : ""}" href="${link("mizac", k)}">${v}</a>`).join("")}</div>
        <label>Grup</label>
        <div class="chips">${G.map(g => `<a class="chip ${grup === g.id ? "on" : ""} ${g.id === "zehirli" ? "warn" : ""}" href="${link("grup", g.id)}">${esc(g.ad)}</a>`).join("")}</div>
      </div></details>
      <div class="result-count">${res.length} sonuç ${(q || sistem || alim || grup || mz) ? `· <a href="#/bitkiler">filtreleri temizle</a>` : ""}</div>
      <div id="results">${plantGrid(res)}</div>`;

    const inp = document.getElementById("q");
    let t;
    inp.addEventListener("input", () => {
      clearTimeout(t);
      t = setTimeout(() => {
        const p = new URLSearchParams(params);
        if (inp.value) p.set("q", inp.value); else p.delete("q");
        history.replaceState(null, "", "#/bitkiler" + (p.toString() ? "?" + p.toString() : ""));
        let r = search(inp.value);
        if (sistem) r = r.filter(b => (b.sistemler || []).includes(sistem));
        if (grup) r = r.filter(b => (b.gruplar || []).includes(grup));
        if (alim) r = r.filter(b => (b.kaynaklar || []).some(k => k.a === alim));
        if (mz) r = r.filter(b => b.mizac && (b.mizac.s + "-" + b.mizac.n) === mz);
        if (!inp.value) r.sort((a, b) => a.ad.localeCompare(b.ad, "tr"));
        document.getElementById("results").innerHTML = plantGrid(r);
        scan();
        document.querySelector(".result-count").firstChild.textContent = r.length + " sonuç ";
      }, 150);
    });
    if (q && window.innerWidth >= 720) { inp.focus(); inp.setSelectionRange(q.length, q.length); }
    inp.addEventListener("keydown", e => { if (e.key === "Enter") inp.blur(); });
  }

  function plant(id) {
    const b = bitkiById[id];
    if (!b) return notFound();
    const zehirli = (b.gruplar || []).includes("zehirli");
    app.innerHTML = `
      <button class="back" onclick="history.length>1?history.back():location.hash='#/bitkiler'">← Geri</button>
      ${img(b, true)}
      <section class="detail-head">
        <button class="fav ${isFav(b.id) ? "on" : ""}" id="favBtn" aria-label="Kaydet">★</button>
        <span class="ar">${esc(b.arapca)}</span>
        <h1>${esc(b.ad)}</h1>
        ${window.SES && window.SES.destek ? `<button class="ses-btn" id="dinleBtn">🔊 Dinle <small>bitkiyi, faydalarını ve kullanımını</small></button>` : ""}
        <div class="meta"><i>${esc(b.latin)}</i>${b.digerAd ? " · " + esc(b.digerAd) : ""}</div>
        <dl class="kv">
          <dt>Okunuşu</dt><dd>${esc(b.okunus)}</dd>
          <dt>Kullanılan kısım</dt><dd>${esc(b.kisim)}</dd>
          <dt>Grup</dt><dd>${(b.gruplar || []).map(g => `<a href="#/bitkiler?grup=${g}">${esc(grupById[g] ? grupById[g].ad : g)}</a>`).join(", ")}</dd>
        </dl>
        <a class="mizac-badge" href="#/mizac" style="text-decoration:none"><i style="background:${mizacColor(b.mizac)}"></i>Mizaç: ${esc(mizacText(b.mizac))}</a>
        ${T[b.id] ? `<a class="mizac-badge tarif-jump" href="#/bitki/${b.id}" onclick="event.preventDefault();document.getElementById('tarif').scrollIntoView({behavior:'smooth'})">🥣 ${T[b.id].length} tarif</a>` : ""}
      </section>

      ${zehirli ? `<section class="block warn-box"><h2>⚠ Dikkat</h2><p>${esc(b.dikkat)}</p></section>` : ""}

      <section class="block">
        <h2>Özet</h2>
        <p>${esc(b.ozet)}</p>
        <div class="sys-links">${(b.sistemler || []).map(s => sysById[s] ? `<a class="chip" href="#/bitkiler?sistem=${s}">${sysById[s].ikon} ${esc(sysById[s].ad)}</a>` : "").join("")}</div>
      </section>

      <section class="block tarif-box" id="tarif">
        <h2>🥣 Nasıl Kullanılır?</h2>
        ${T[b.id] ? T[b.id].map((r, i) => tarifCard(r, null, b.id + ":" + i)).join("") : `<div class="warn-box block" style="margin:0"><b>Evde kullanım tarifi verilmez.</b><p style="margin:.3em 0 0">${esc(TY[b.id] || "Bu bitki için güvenli bir ev tarifi bulunmamaktadır.")}</p></div>`}
        ${T[b.id] ? tarifUyari : ""}
      </section>

      ${b.nebevi ? `<section class="block nebevi-box"><h2>☪ ${esc(b.nebevi.tur)}</h2><p>${esc(b.nebevi.metin)}</p><small>${esc(b.nebevi.kaynak)}</small></section>` : ""}

      <section class="block">
        <h2>📜 Âlimler Ne Demiş?</h2>
        ${(b.kaynaklar || []).map(k => {
          const a = alimById[k.a] || { ad: k.a, renk: "#999" };
          const e = eserById[k.e];
          return `<div class="quote">
            <div class="who"><span class="dot" style="background:${a.renk}"></span><a href="#/alim/${k.a}">${esc(a.ad)}</a>${e ? `<em>— <a href="#/eser/${e.id}">${esc(e.ad)}</a></em>` : ""}</div>
            <p>${esc(k.m)}</p></div>`;
        }).join("")}
        <small style="color:var(--muted)">Aktarımlar eserlerin içeriğinden sadeleştirilerek özetlenmiştir; birebir tercüme değildir.</small>
      </section>

      ${b.modern ? `<section class="block modern-box"><h2>🔬 Günümüz Bilgisi</h2><p>${esc(b.modern)}</p></section>` : ""}
      ${!zehirli && b.dikkat ? `<section class="block warn-box"><h2>⚠ Dikkat</h2><p>${esc(b.dikkat)}</p></section>` : ""}
      ${window.EK ? window.EK.blok(b.id) : ""}
      <p><a class="btn" href="#/karsilastir?a=${b.id}">⚖ Başka bitkiyle karşılaştır</a></p>
      ${disclaimer}
      ${related(b)}`;
    const db = document.getElementById("dinleBtn");
    if (db) db.addEventListener("click", () => {
      if (db.classList.contains("on")) { window.SES.stop(); return; }
      window.SES.oku(b.ad, window.SES.bitkiMetni(b), db);
    });
    document.getElementById("favBtn").addEventListener("click", e => {
      toggleFav(b.id);
      e.currentTarget.classList.toggle("on", isFav(b.id));
    });
  }

  function related(b) {
    const set = new Set(b.sistemler || []);
    const r = B.filter(x => x.id !== b.id)
      .map(x => ({ x, n: (x.sistemler || []).filter(s => set.has(s)).length }))
      .filter(o => o.n > 1).sort((a, c) => c.n - a.n).slice(0, 6).map(o => o.x);
    if (!r.length) return "";
    return `<div class="section-title"><h2>Benzer Etkili Bitkiler</h2></div>${plantGrid(r)}`;
  }

  function sikayetler() {
    app.innerHTML = `<h1>Neye İyi Gelir?</h1>
      <p style="color:var(--ink-soft)">Bir şikâyet seçin; klasik kaynaklarda o rahatsızlık için anılan bitkileri görün.</p>
      <div class="grid">${S.map(s => sysCard(s, B.filter(b => (b.sistemler || []).includes(s.id)).length)).join("")}</div>
      ${disclaimer}`;
  }

  function alimler() {
    const sorted = A.slice().sort((a, b) => (a.olum || 0) - (b.olum || 0));
    app.innerHTML = `<h1>Âlimler</h1>
      <p style="color:var(--ink-soft)">IX. yüzyıldan XVI. yüzyıla, Bağdat'tan Endülüs'e ve Anadolu'ya bitki ilminin büyük isimleri.</p>
      <div class="timeline">${sorted.map(a => `
        <div class="tl-item" style="--c:${a.renk}">
          <a class="card alim-card" href="#/alim/${a.id}">
            ${aimg(a)}
            <div>
            <div class="years">${years(a)}</div>
            <h3>${esc(a.ad)} <span class="ar" style="display:inline;font-size:1rem;color:var(--gold)">${esc(a.arapca)}</span></h3>
            <small style="color:var(--muted)">${esc(a.yer)}</small>
            <p>${esc(a.ozet)}</p></div>
          </a></div>`).join("")}</div>
      <p style="color:var(--muted);font-size:.85rem">Not: Bu âlimlerin hayattayken yapılmış portreleri yoktur; görseller sonraki dönemlerde yapılmış temsilî minyatür, gravür, heykel veya pullardır.</p>`;
  }

  function alim(id) {
    const a = alimById[id];
    if (!a) return notFound();
    const plants = B.filter(b => (b.kaynaklar || []).some(k => k.a === id));
    app.innerHTML = `
      <button class="back" onclick="history.length>1?history.back():location.hash='#/alimler'">← Geri</button>
      ${aimg(a, "ph-big ph-portrait")}
      <section class="detail-head" style="border-top:5px solid ${a.renk}">
        <span class="ar">${esc(a.arapca)}</span>
        <h1>${esc(a.ad)}</h1>
        <div class="meta">${esc(a.tamAd)}${a.lakap ? " · " + esc(a.lakap) : ""}</div>
        <dl class="kv"><dt>Yaşadığı</dt><dd>${years(a)}</dd><dt>Yer</dt><dd>${esc(a.yer)}</dd></dl>
      </section>
      <section class="block"><h2>Hayatı</h2><p>${esc(a.ozet)}</p></section>
      <section class="block"><h2>Bitki ve İlaç İlmine Katkıları</h2><ul class="clean">${a.katkilar.map(k => `<li>${esc(k)}</li>`).join("")}</ul></section>
      <section class="block"><h2>Eserleri</h2>${(a.eserler || []).map(eid => {
        const e = eserById[eid]; if (!e) return "";
        return `<a class="card" href="#/eser/${e.id}" style="margin-top:8px"><h3>${esc(e.ad)}</h3><span class="ar">${esc(e.arapca)}</span><p>${esc(e.tur)} · ${esc(e.tarih)}</p></a>`;
      }).join("")}</section>
      ${plants.length ? `<div class="section-title"><h2>Aktarılan Bitkiler (${plants.length})</h2></div>${plantGrid(plants)}` : ""}`;
  }

  function eserler() {
    app.innerHTML = `<h1>Eserler</h1>
      <p style="color:var(--ink-soft)">Uygulamadaki bilgilerin dayandığı klasik kitaplar.</p>
      <div class="grid wide">${E.map(e => {
        const a = alimById[e.yazar];
        const n = B.filter(b => (b.kaynaklar || []).some(k => k.e === e.id)).length;
        return `<a class="card" href="#/eser/${e.id}" style="border-left:4px solid ${a ? a.renk : "#999"}">
          <h3>${esc(e.ad)}</h3><span class="ar">${esc(e.arapca)}</span>
          <p><b>${esc(a ? a.ad : "")}</b> · ${esc(e.tarih)}</p>
          <div class="tags"><span class="tag">${esc(e.tur)}</span>${n ? `<span class="tag mz">${n} bitki</span>` : ""}</div></a>`;
      }).join("")}</div>`;
  }

  function eser(id) {
    const e = eserById[id];
    if (!e) return notFound();
    const a = alimById[e.yazar];
    const plants = B.filter(b => (b.kaynaklar || []).some(k => k.e === id));
    app.innerHTML = `
      <button class="back" onclick="history.length>1?history.back():location.hash='#/eserler'">← Geri</button>
      <section class="detail-head">
        <span class="ar">${esc(e.arapca)}</span>
        <h1>${esc(e.ad)}</h1>
        <div class="meta">${a ? `<a href="#/alim/${a.id}">${esc(a.ad)}</a>` : ""} · ${esc(e.tarih)} · ${esc(e.tur)}</div>
      </section>
      <section class="block"><h2>İçeriği</h2><p>${esc(e.icerik)}</p></section>
      <section class="block"><h2>Önemi</h2><p>${esc(e.onem)}</p></section>
      ${plants.length ? `<div class="section-title"><h2>Bu Eserden Aktarılan Bitkiler (${plants.length})</h2></div>${plantGrid(plants)}` : ""}`;
  }

  function nebevi() {
    const list = B.filter(b => b.nebevi);
    app.innerHTML = `<h1>Tıbb-ı Nebevî</h1>
      <p style="color:var(--ink-soft)">Kur'an-ı Kerim'de ve hadislerde geçen bitkiler ile gıdalar. Açıklamalar başta İbn Kayyim el-Cevziyye'nin et-Tıbbü'n-Nebevî'si olmak üzere klasik kaynaklardan özetlenmiştir.</p>
      ${list.map(b => `<a class="card block nebevi-box" href="#/bitki/${b.id}" style="text-decoration:none">
        <h3>${esc(b.ad)} <span class="ar" style="display:inline;color:var(--gold)">${esc(b.arapca)}</span></h3>
        <p>${esc(b.nebevi.metin)}</p><small>${esc(b.nebevi.kaynak)}</small></a>`).join("")}
      <div class="disclaimer">Hadis âlimleri, tedaviyle ilgili hadislerin bir kısmının o dönemin ve bölgenin şartlarına göre söylendiğini, bazı rivayetlerin ise zayıf olduğunu belirtmişlerdir. Hastalık durumunda hekime başvurmak da sünnettir: "Ey Allah'ın kulları, tedavi olunuz." (Ebû Dâvûd, Tıb; Tirmizî, Tıb)</div>`;
  }

  function mizac() {
    const groups = [["sıcak", "kuru"], ["sıcak", "yaş"], ["soğuk", "kuru"], ["soğuk", "yaş"]];
    app.innerHTML = `<h1>Mizaç İlmi</h1>
      <div class="block prose">
        <p>Klasik İslam tıbbı, Hipokrat ve Câlînûs'tan devralınıp İbn Sînâ ile sistemleşen <b>ahlât (dört sıvı)</b> ve <b>mizaç</b> anlayışına dayanır. Her insanın, her gıdanın ve her bitkinin bir mizacı vardır: <b>sıcak–soğuk</b> ve <b>kuru–yaş</b> niteliklerinin birleşimi.</p>
        <p>Hastalık, bedenin mizacının dengeden sapması olarak görülür; tedavi ise <b>zıddıyla</b> yapılır. Sıcaktan doğan bir rahatsızlık soğuk bir ilaçla, rutubetten doğan bir rahatsızlık kurutucu bir ilaçla tedavi edilir.</p>
        <table class="mizac-table">
          <tr><th>Sıvı (hılt)</th><th>Mizacı</th><th>Mevsim</th></tr>
          <tr><td>Kan (dem)</td><td>Sıcak ve yaş</td><td>İlkbahar</td></tr>
          <tr><td>Sarı safra (safrâ)</td><td>Sıcak ve kuru</td><td>Yaz</td></tr>
          <tr><td>Kara safra (sevdâ)</td><td>Soğuk ve kuru</td><td>Sonbahar</td></tr>
          <tr><td>Balgam (balgam)</td><td>Soğuk ve yaş</td><td>Kış</td></tr>
        </table>
        <h3>Dereceler</h3>
        <p>İbn Sînâ ve öncülleri ilaçların gücünü dört dereceyle ölçer:</p>
        <ul class="clean">
          <li><b>1. derece:</b> Etkisi bedende hissedilmeyecek kadar hafif; ancak tekrarlandığında belli olur.</li>
          <li><b>2. derece:</b> Etkisi hissedilir ama zarar vermez.</li>
          <li><b>3. derece:</b> Etkisi güçlüdür, ölçüsüz kullanılırsa zarar verir.</li>
          <li><b>4. derece:</b> Öldürücü veya yakıcı derecede kuvvetli (afyon, karabiber, hardal gibi).</li>
        </ul>
        <p style="color:var(--muted);font-size:.9rem">Not: Aynı bitkinin derecesi farklı kaynaklarda farklı verilebilir. Uygulamadaki dereceler yaygın görüşü yansıtır. Mizaç teorisi tarihî bir sistemdir; modern tıbbın açıklama biçimi değildir.</p>
      </div>
      ${groups.map(([s, n]) => {
        const l = B.filter(b => b.mizac && b.mizac.s === s && b.mizac.n === n);
        return `<div class="section-title"><h2><span style="color:${mizacColor({ s, n })}">●</span> ${cap(s)} ve ${n} (${l.length})</h2><a href="#/bitkiler?mizac=${encodeURIComponent(s + "-" + n)}">Liste →</a></div>
        <div class="chips">${l.map(b => `<a class="chip" href="#/bitki/${b.id}">${esc(b.ad)}${b.mizac.d ? " · " + b.mizac.d : ""}</a>`).join("")}</div>`;
      }).join("")}`;
  }

  function tarifler(params) {
    const z = params.get("zaman") || "", t = params.get("tur") || "", sis = params.get("sistem") || "";
    const all = [];
    B.forEach(b => (T[b.id] || []).forEach(r => all.push({ r, b })));
    let list = all;
    if (z) list = list.filter(x => x.r.z === z);
    if (t) list = list.filter(x => x.r.t === t);
    if (sis) list = list.filter(x => (x.b.sistemler || []).includes(sis));
    list.sort((a, c) => a.b.ad.localeCompare(c.b.ad, "tr"));
    const link = (k, v) => { const p = new URLSearchParams(params); if (p.get(k) === v) p.delete(k); else p.set(k, v); const q = p.toString(); return "#/tarifler" + (q ? "?" + q : ""); };
    app.innerHTML = `<h1>Kullanım Tarifleri</h1>
      <p style="color:var(--ink-soft)">Klasik kaynaklardan ve geleneksel kullanımdan derlenen ${all.length} tarif: neyle karıştırılır, aç mı tok mu alınır, neye iyi gelir.</p>
      <details class="filter-box" ${(z || t || sis || window.innerWidth >= 720) ? "open" : ""}>
        <summary>⚙ Filtreler ${[z, t, sis].filter(Boolean).length ? `<span class="tag mz">${[z, t, sis].filter(Boolean).length} aktif</span>` : ""}</summary>
        <div class="filters">
          <label>Ne zaman?</label>
          <div class="chips">${Object.entries(ZM).map(([k, v]) => `<a class="chip ${z === k ? "on" : ""}" href="${link("zaman", k)}">${v.ikon} ${esc(v.ad)}</a>`).join("")}</div>
          <label>Türü</label>
          <div class="chips">${Object.entries(TT).map(([k, v]) => `<a class="chip ${t === k ? "on" : ""}" href="${link("tur", k)}">${esc(v)}</a>`).join("")}</div>
          <label>Şikâyet</label>
          <div class="chips">${S.map(x => `<a class="chip ${sis === x.id ? "on" : ""}" href="${link("sistem", x.id)}">${x.ikon} ${esc(x.ad)}</a>`).join("")}</div>
        </div>
      </details>
      <div class="result-count">${list.length} tarif ${(z || t || sis) ? `· <a href="#/tarifler">filtreleri temizle</a>` : ""}</div>
      ${tarifUyari}
      <div class="tarif-grid">${list.map(x => tarifCard(x.r, x.b, x.b.id + ":" + T[x.b.id].indexOf(x.r))).join("") || `<div class="empty"><b>Tarif bulunamadı</b>Filtreleri değiştirin.</div>`}</div>`;
  }

  function kayitli() {
    const list = favs.map(id => bitkiById[id]).filter(Boolean);
    app.innerHTML = `<h1>Kaydettiklerim</h1>
      ${list.length ? plantGrid(list) : `<div class="empty"><b>Henüz kayıt yok</b>Bir bitkinin sayfasındaki ★ düğmesiyle kaydedebilirsiniz.</div>`}`;
  }

  function hakkinda() {
    app.innerHTML = `<h1>Hakkında</h1>
      <div class="block prose">
        <p><b>İLM-İ ŞİFÂ</b>, İslam medeniyetinin bitki ve ilaç ilmine dair birikimini sade Türkçeyle bir araya getirmeyi amaçlar. Uygulamada ${B.length} bitki ve gıda, ${A.length} âlim ve ${E.length} eser yer alır.</p>
        <h3>Yöntem</h3>
        <p>Her bitki için klasik eserlerde (başta İbn Sînâ'nın el-Kânûn'u, İbnü'l-Baytâr'ın el-Câmi'i, Râzî'nin el-Hâvî ve Menâfiu'l-Ağdiye'si, Bîrûnî'nin Kitâbü's-Saydana'sı, İbn Kayyim'in et-Tıbbü'n-Nebevî'si ve Dâvûd el-Antâkî'nin Tezkire'si) yer alan bilgiler sadeleştirilerek özetlenmiştir. Bu metinler birebir tercüme değildir. Mizaç dereceleri kaynaklar arasında farklılık gösterebilir.</p>
        <p>Her bitkinin sayfasına ayrıca günümüz bilimsel bilgisinden kısa bir not ve güvenlik uyarıları eklenmiştir.</p>
        <h3>Görseller</h3>
        <p>Bitki fotoğrafları Wikipedia'nın açık arayüzü üzerinden Wikimedia Commons'tan gösterilir. Her fotoğrafın sahibi ve lisansı, bitki sayfasındaki görselin altındaki bağlantıdan görülebilir.</p>
        <h3>⚠ Sağlık Uyarısı</h3>
        <p>Bu uygulama <b>tarihî ve kültürel bilgi</b> sunar; tanı ve tedavi amacı taşımaz. Asırlar önce yazılmış tavsiyelerin bir kısmı bugün geçersiz ya da tehlikeli olabilir. Bitkisel ürünler ilaçlarla etkileşir; hamilelik, emzirme, çocukluk, kronik hastalık ve ilaç kullanımı durumlarında mutlaka hekime veya eczacıya danışın. Zehirli bitkiler yalnızca tarihî bilgi amacıyla listelenmiştir.</p>
        <h3>Genişletme</h3>
        <p>Yeni bitki eklemek için <code>data/</code> klasöründeki dosyalara aynı şablonla yeni kayıt eklenebilir.</p>
      </div>`;
  }

  function notFound() {
    app.innerHTML = `<div class="empty"><b>Sayfa bulunamadı</b><a href="#/">Ana sayfaya dön</a></div>`;
  }

  /* ---------- yönlendirme ---------- */
  const EKY = { sysById, alimById, mizacText, disclaimer };
  function route() {
    const h = location.hash.replace(/^#/, "") || "/";
    const [path, qs] = h.split("?");
    const params = new URLSearchParams(qs || "");
    const parts = path.split("/").filter(Boolean);
    const r = parts[0] || "";
    let tab = "";
    switch (r) {
      case "": home(); tab = "home"; break;
      case "bitkiler": list(params); tab = "bitkiler"; break;
      case "bitki": plant(decodeURIComponent(parts[1] || "")); tab = "bitkiler"; break;
      case "sikayetler": sikayetler(); tab = "sikayetler"; break;
      case "alimler": alimler(); tab = "alimler"; break;
      case "alim": alim(parts[1]); tab = "alimler"; break;
      case "eserler": eserler(); break;
      case "eser": eser(parts[1]); break;
      case "nebevi": nebevi(); break;
      case "mizac": mizac(); break;
      case "kayitli": kayitli(); tab = "kayitli"; break;
      case "tarifler": tarifler(params); break;
      case "ses": if (window.SES) window.SES.ayarSayfasi(app); break;
      case "ilac": window.EK.ilac(app); break;
      case "karsilastir": window.EK.karsilastir(app, params, EKY); break;
      case "yarisma": window.EK.yarisma(app, EKY); break;
      case "hakkinda": hakkinda(); break;
      case "tani": if (window.TANI) window.TANI.render(app); tab = "tani"; break;
      default: notFound();
    }
    document.querySelectorAll(".tabbar a").forEach(a => a.classList.toggle("active", a.dataset.tab === tab));
    closeDrawer();
    scan();
    if (!(r === "bitkiler" && params.get("q"))) window.scrollTo(0, 0);
  }

  /* ---------- menü ---------- */
  const drawer = document.getElementById("drawer");
  const scrim = document.getElementById("scrim");
  const menuBtn = document.getElementById("menuBtn");
  function openDrawer() { drawer.classList.add("open"); scrim.classList.add("show"); menuBtn.setAttribute("aria-expanded", "true"); drawer.setAttribute("aria-hidden", "false"); }
  function closeDrawer() { drawer.classList.remove("open"); scrim.classList.remove("show"); menuBtn.setAttribute("aria-expanded", "false"); drawer.setAttribute("aria-hidden", "true"); }
  menuBtn.addEventListener("click", () => drawer.classList.contains("open") ? closeDrawer() : openDrawer());
  scrim.addEventListener("click", closeDrawer);

  app.addEventListener("click", e => {
    const t = e.target.closest("[data-tarif]");
    if (!t || !window.SES) return;
    const [bid, i] = t.dataset.tarif.split(":");
    const b = bitkiById[bid], r = (T[bid] || [])[+i];
    if (b && r) window.SES.oku(b.ad + " — " + r.b, window.SES.tarifMetni(r, b), t);
  });

  window.addEventListener("hashchange", route);
  route();

  /* ---------- ana ekrana ekleme (Android & iPhone) ---------- */
  (function install() {
    const bar = document.getElementById("installBar");
    const standalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
    let dismissed = false;
    try { dismissed = localStorage.getItem("ilmisifa.install") === "no"; } catch (e) { /* */ }
    if (standalone || dismissed || !bar) return;
    const close = () => { bar.hidden = true; try { localStorage.setItem("ilmisifa.install", "no"); } catch (e) { /* */ } };
    const ua = navigator.userAgent;
    const isIOS = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const show = html => { bar.innerHTML = html + `<button class="ib-x" aria-label="Kapat">✕</button>`; bar.hidden = false; bar.querySelector(".ib-x").onclick = close; };
    if (isIOS) {
      setTimeout(() => show(`<img src="icons/icon-192.png" alt=""><div><b>Uygulama gibi kullanın</b><span>Safari'de alttaki <b>Paylaş</b> <span class="ios-share">⎙</span> düğmesine, sonra <b>Ana Ekrana Ekle</b>'ye dokunun.</span></div>`), 4500);
    } else {
      window.addEventListener("beforeinstallprompt", e => {
        e.preventDefault();
        show(`<img src="icons/icon-192.png" alt=""><div><b>İlm-i Şifâ'yı yükle</b><span>Ana ekranınıza ekleyin, internetsiz de açılsın.</span></div><button class="btn ib-go">Yükle</button>`);
        bar.querySelector(".ib-go").onclick = async () => { e.prompt(); try { await e.userChoice; } catch (er) { /* */ } bar.hidden = true; };
      });
    }
  })();

  if ("serviceWorker" in navigator && location.protocol === "https:") {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
})();
