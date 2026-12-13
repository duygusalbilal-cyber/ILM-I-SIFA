/* İLM-İ ŞİFÂ — Fotoğrafla bitki tanıma (Pl@ntNet API)
   Fotoğraf, kullanıcının kendi Pl@ntNet API anahtarıyla doğrudan Pl@ntNet'e gönderilir.
   Gelen bilimsel ad, uygulamadaki bitkilerin Latince adlarıyla eşleştirilir. */
(function () {
  "use strict";

  const KEY = "ilmisifa.plantnet.key";
  const API = "https://my-api.plantnet.org/v2/identify/all";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function getKey() { try { return localStorage.getItem(KEY) || ""; } catch (e) { return ""; } }
  function setKey(v) { try { v ? localStorage.setItem(KEY, v) : localStorage.removeItem(KEY); } catch (e) { /* yok say */ } }

  /* ---- Latince ad dizini: "cins tür" ve "cins" → bitkiler ---- */
  let speciesIdx = null, genusIdx = null;
  function buildIndex() {
    speciesIdx = {}; genusIdx = {};
    (window.BITKILER || []).forEach(b => {
      String(b.latin || "").split(/[\/;]/).forEach(part => {
        const clean = part.replace(/\(.*?\)/g, " ").replace(/×/g, " ").replace(/\s+/g, " ").trim();
        const m = clean.match(/^([A-Z][a-z]+)(?:\s+([a-z][a-z-]+))?/);
        if (!m) return;
        const g = m[1].toLowerCase();
        (genusIdx[g] = genusIdx[g] || new Set()).add(b);
        if (m[2] && m[2] !== "spp" && m[2] !== "var") {
          const sp = g + " " + m[2];
          (speciesIdx[sp] = speciesIdx[sp] || new Set()).add(b);
        }
      });
      // "Cassia angustifolia" gibi parantez içindeki eş adlar
      (String(b.latin).match(/\(([A-Z][a-z]+ [a-z-]+)\)/g) || []).forEach(x => {
        const sp = x.replace(/[()]/g, "").toLowerCase();
        (speciesIdx[sp] = speciesIdx[sp] || new Set()).add(b);
      });
    });
  }

  function match(sciName, genusName) {
    if (!speciesIdx) buildIndex();
    const parts = String(sciName || "").replace(/×/g, " ").replace(/\s+/g, " ").trim().split(" ");
    const g = (genusName || parts[0] || "").toLowerCase();
    const sp = parts.length > 1 ? g + " " + parts[1].toLowerCase() : "";
    const exact = sp && speciesIdx[sp] ? [...speciesIdx[sp]] : [];
    const same = genusIdx[g] ? [...genusIdx[g]].filter(b => !exact.includes(b)) : [];
    return { exact, same };
  }

  /* ---- Görseli küçült (yükleme hızı ve kota için) ---- */
  function shrink(file, max) {
    return new Promise((resolve) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        const r = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement("canvas");
        c.width = Math.round(img.width * r); c.height = Math.round(img.height * r);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        c.toBlob(b => { URL.revokeObjectURL(url); resolve({ blob: b || file, preview: c.toDataURL("image/jpeg", 0.7) }); }, "image/jpeg", 0.85);
      };
      img.onerror = () => { URL.revokeObjectURL(url); resolve({ blob: file, preview: "" }); };
      img.src = url;
    });
  }

  async function identify(blob, organ) {
    const fd = new FormData();
    fd.append("images", blob, "bitki.jpg");
    fd.append("organs", organ || "auto");
    const url = `${API}?api-key=${encodeURIComponent(getKey())}&lang=tr&nb-results=5&include-related-images=false`;
    let r;
    try { r = await fetch(url, { method: "POST", body: fd }); }
    catch (e) { throw new Error("baglanti"); }
    if (r.status === 404) return { results: [] };
    if (r.status === 401) throw new Error("anahtar");
    if (r.status === 403) throw new Error("alan");
    if (r.status === 429) throw new Error("kota");
    if (!r.ok) throw new Error("http" + r.status);
    return r.json();
  }

  const HATA = {
    anahtar: "API anahtarı geçersiz görünüyor. Anahtarı kontrol edip yeniden kaydedin.",
    alan: "Pl@ntNet bu siteden gelen isteğe izin vermedi. my.plantnet.org → API anahtarı ayarlarında \"Expose API key\" bölümüne bu sitenin adresini (duygusalbilal-cyber.github.io) ekleyin.",
    baglanti: "Pl@ntNet'e bağlanılamadı. İnternet bağlantınızı kontrol edin. Sorun sürerse API anahtarı ayarlarında bu sitenin adresine (duygusalbilal-cyber.github.io) izin verildiğinden emin olun.",
    kota: "Günlük tanıma hakkı doldu. Yarın tekrar deneyin."
  };

  function setupHtml(hasKey) {
    return `
      <details class="block" ${hasKey ? "" : "open"} id="keyBox">
        <summary><b>⚙ Pl@ntNet bağlantısı</b> ${hasKey ? `<span class="tag mz">bağlı</span>` : `<span class="tag zh">kurulum gerekli</span>`}</summary>
        <p style="margin-top:10px">Tanıma, bitki bilimcilerin geliştirdiği <b>Pl@ntNet</b> yapay zekâsıyla yapılır. Ücretsiz bir anahtar bir kez alınır, sonra bu cihazda saklanır.</p>
        <ol class="clean">
          <li><a href="https://my.plantnet.org/" target="_blank" rel="noopener">my.plantnet.org</a> adresinde ücretsiz hesap açın.</li>
          <li>Hesap ayarlarında <b>API key</b> sayfasından anahtarınızı oluşturun.</li>
          <li>Aynı sayfada <b>Expose API key</b> (alan adlarına izin ver) bölümüne şunu ekleyin: <code>duygusalbilal-cyber.github.io</code></li>
          <li>Anahtarı aşağıya yapıştırıp kaydedin.</li>
        </ol>
        <div class="key-row">
          <input id="pnKey" type="password" autocapitalize="off" spellcheck="false" placeholder="Pl@ntNet API anahtarı" value="${esc(getKey())}" autocomplete="off">
          <button class="btn" id="pnSave">Kaydet</button>
        </div>
        <small style="color:var(--muted)">Anahtar yalnızca bu cihazda saklanır. Ücretsiz plan günde sınırlı sayıda tanıma hakkı verir.</small>
      </details>`;
  }

  function render(app) {
    const hasKey = !!getKey();
    app.innerHTML = `
      <h1>Fotoğrafla Bitki Tanı</h1>
      <p style="color:var(--ink-soft)">Bitkinin yaprağını, çiçeğini veya meyvesini net bir şekilde çekin. Uygulama bitkiyi tanır ve İlm-i Şifâ'da kaydı varsa âlimlerin onun hakkında söylediklerini açar.</p>
      ${setupHtml(hasKey)}
      <section class="block">
        <label class="lbl">Fotoğraftaki kısım</label>
        <div class="chips" id="organs">
          ${[["auto", "Otomatik"], ["leaf", "Yaprak"], ["flower", "Çiçek"], ["fruit", "Meyve"], ["bark", "Gövde/Kabuk"]]
            .map(([k, v], i) => `<button class="chip ${i === 0 ? "on" : ""}" data-o="${k}">${v}</button>`).join("")}
        </div>
        <div class="tani-btns">
          <label class="btn big"><input type="file" accept="image/*" capture="environment" id="camIn" hidden>📷 Fotoğraf çek</label>
          <label class="btn big alt"><input type="file" accept="image/*" id="galIn" hidden>🖼 Galeriden seç</label>
        </div>
      </section>
      <div id="taniOut"></div>
      <div class="disclaimer"><b>Dikkat:</b> Yapay zekâ tanıması yanılabilir. Bir bitkiyi yalnızca bu sonuca dayanarak <b>asla</b> toplayıp yemeyin veya ilaç olarak kullanmayın; birçok zehirli bitki yenebilen bitkilere çok benzer.</div>`;

    let organ = "auto";
    app.querySelectorAll("#organs .chip").forEach(b => b.addEventListener("click", () => {
      organ = b.dataset.o;
      app.querySelectorAll("#organs .chip").forEach(x => x.classList.toggle("on", x === b));
    }));
    app.querySelector("#pnSave").addEventListener("click", () => {
      setKey(app.querySelector("#pnKey").value.trim());
      render(app);
    });
    const onFile = e => { const f = e.target.files && e.target.files[0]; if (f) run(f, organ, app); e.target.value = ""; };
    app.querySelector("#camIn").addEventListener("change", onFile);
    app.querySelector("#galIn").addEventListener("change", onFile);
  }

  async function run(file, organ, app) {
    const out = app.querySelector("#taniOut");
    if (!getKey()) {
      out.innerHTML = `<div class="disclaimer">Önce yukarıdaki adımlarla Pl@ntNet anahtarınızı kaydedin.</div>`;
      app.querySelector("#keyBox").open = true;
      return;
    }
    const { blob, preview } = await shrink(file, 1280);
    out.innerHTML = `<section class="block tani-res">
      ${preview ? `<img class="tani-prev" src="${preview}" alt="Seçilen fotoğraf">` : ""}
      <p class="loading">🔍 Bitki tanınıyor…</p></section>`;
    let data;
    try { data = await identify(blob, organ); }
    catch (e) {
      const msg = HATA[e.message] || "Beklenmeyen bir hata oluştu (" + esc(e.message) + "). Biraz sonra tekrar deneyin.";
      out.querySelector(".loading").outerHTML = `<div class="disclaimer">${msg}</div>`;
      return;
    }
    const results = (data.results || []).slice(0, 5);
    if (!results.length) {
      out.querySelector(".loading").outerHTML = `<div class="disclaimer">Bu fotoğrafta bitki tanınamadı. Yaprağa veya çiçeğe daha yakından, net ve tek bitki olacak şekilde yeniden çekin.</div>`;
      return;
    }
    const html = results.map((r, i) => {
      const sp = r.species || {};
      const sci = sp.scientificNameWithoutAuthor || sp.scientificName || "";
      const gen = sp.genus && sp.genus.scientificNameWithoutAuthor;
      const fam = sp.family && sp.family.scientificNameWithoutAuthor;
      const common = (sp.commonNames || []).slice(0, 3).join(", ");
      const pct = Math.round((r.score || 0) * 100);
      const { exact, same } = match(sci, gen);
      const links = exact.length
        ? exact.map(b => `<a class="btn" href="#/bitki/${b.id}">📜 ${esc(b.ad)} — âlimler ne demiş?</a>`).join("")
        : same.length
          ? `<small>Uygulamada aynı cinsten:</small> ${same.map(b => `<a class="chip" href="#/bitki/${b.id}">${esc(b.ad)}</a>`).join(" ")}`
          : `<small style="color:var(--muted)">Bu bitki henüz İlm-i Şifâ'da yok.</small>`;
      return `<div class="cand ${i === 0 ? "top" : ""}">
        <div class="cand-head"><b><i>${esc(sci)}</i></b><span class="pct">%${pct}</span></div>
        <div class="bar"><i style="width:${Math.max(3, pct)}%"></i></div>
        <small>${common ? esc(common) + " · " : ""}${esc(fam || "")}</small>
        <div class="cand-links">${links}</div></div>`;
    }).join("");
    const low = results[0].score < 0.3;
    out.querySelector(".loading").outerHTML = `
      <h2 style="margin-top:12px">Olası bitkiler</h2>
      ${low ? `<div class="disclaimer">Tanıma güveni düşük. Daha net bir fotoğrafla tekrar deneyin veya farklı bir kısmı (çiçek, yaprak) seçin.</div>` : ""}
      ${html}
      <small style="color:var(--muted)">Tanıma: Pl@ntNet${data.remainingIdentificationRequests != null ? ` · bugün kalan hak: ${data.remainingIdentificationRequests}` : ""}</small>`;
  }

  window.TANI = { render, _match: match };
})();
