/* İLM-İ ŞİFÂ — ilaç etkileşimi, bitki karşılaştırma, bilgi yarışması */
(function () {
  "use strict";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const B = window.BITKILER || [], byId = Object.fromEntries(B.map(b => [b.id, b]));

  /* ---------- İlaç etkileşimleri: yalnızca aşağıdaki kaynaklarda açıkça geçenler ---------- */
  const KAY = {
    nccih: ["NCCIH, ilaç–bitki etkileşimleri", "https://www.nccih.nih.gov/health/providers/digest/herb-drug-interactions-science"],
    mayo: ["Mayo Clinic, bitkisel ürünler ve kalp ilaçları", "https://www.mayoclinic.org/drugs-supplements/herbal-supplements/art-20046488"],
    warf: ["MedlinePlus, varfarin", "https://medlineplus.gov/druginfo/meds/a682277.html"],
    corek: ["MedlinePlus, çörek otu", "https://medlineplus.gov/druginfo/natural/901.html"],
    sina: ["MedlinePlus, sinameki", "https://medlineplus.gov/druginfo/natural/652.html"]
  };
  const n = (yol, ad) => ["NCCIH, " + ad, "https://www.nccih.nih.gov/health/" + yol];
  const ILAC = {
    varfarin: "Kan sulandırıcı (varfarin / Coumadin)", pihti: "Aspirin, klopidogrel", seker: "Şeker ilacı veya insülin", tansiyon: "Tansiyon ilacı", idrar: "İdrar söktürücü",
    digoksin: "Digoksin (kalp ilacı)", kolesterol: "Kolesterol ilacı (statin)", depresyon: "Antidepresan", sakin: "Uyku ilacı veya sakinleştirici", epilepsi: "Epilepsi ilacı (fenitoin)",
    dogum: "Doğum kontrol hapı", ostrojen: "Östrojen tedavisi", nakil: "Bağışıklık baskılayıcı (siklosporin)", kortizon: "Kortizon", kanser: "Kanser ilacı"
  };
  const DURUM = { hamile: "Hamilelik", emzirme: "Emzirme", ameliyat: "Yakında ameliyat", hormon: "Hormona duyarlı kanser öyküsü", karaciger: "Karaciğer hastalığı", kalp: "Kalp, böbrek hastalığı veya yüksek tansiyon" };
  const yesil = { varfarin: "K vitamini varfarinin etkisini değiştirir. Çok miktarda yeşil yapraklı sebzeden kaçın; haftadan haftaya benzer miktarda ye.", kay: [KAY.warf] };
  const ET = {
    corekotu: { varfarin: "Varfarinin etkisini ve kanama riskini artırabilir.", pihti: "Kanama ve morarma riskini artırabilir.", seker: "Kan şekerini fazla düşürebilir.", tansiyon: "Tansiyonu fazla düşürebilir.", idrar: "Potasyumu fazla düşürebilir.", sakin: "Uyku hâlini ve solunum sorunlarını artırabilir.", nakil: "İlacın etkisini azaltabilir.", depresyon: "Serotonini artıran ilaçlarla birlikte serotonini fazla yükseltebilir.", epilepsi: "Fenitoin düzeyini değiştirebilir.", hamile: "Yemekteki miktarın üstü büyük olasılıkla güvenli değildir; rahim kasılmalarını etkileyebilir.", ameliyat: "En az iki hafta önce bırakılması önerilir.", kay: [KAY.corek] },
    kantaron: { varfarin: "Varfarinin etkisini azaltabilir; kan sulandırıcıyla kullanılması önerilmez.", dogum: "Etkileşimi belgelenmiştir; hapın korumasına güvenmeden hekime sor.", depresyon: "Serotonine bağlı, ciddi olabilen yan etkileri artırabilir.", digoksin: "Digoksinin etkisini azaltabilir.", nakil: "Siklosporinin etkisini azaltabilir.", kolesterol: "Statinlerin etkisini azaltabilir.", tansiyon: "Kalsiyum kanal blokerlerinin etkisini azaltabilir.", sakin: "Benzodiazepinlerle etkileşimi belgelenmiştir.", kay: [KAY.nccih, KAY.mayo] },
    sarimsak: { varfarin: "Kanama riskini artırabilir.", pihti: "Kanama riskini artırabilir.", ameliyat: "Takviye olarak kullanıyorsan hekimine önceden söyle; kanama riski vardır.", hamile: "Yemekteki miktarın üstü güvenli olmayabilir.", emzirme: "Yemekteki miktarın üstü güvenli olmayabilir.", kay: [n("garlic", "sarımsak"), KAY.mayo] },
    meyan: { varfarin: "Varfarinin etkisini değiştirip kanama riskini artırabilir.", digoksin: "Potasyumu düşürerek digoksinin yan etki riskini artırabilir.", kortizon: "Kortizonla etkileşim bildirilmiştir.", kalp: "Az miktarı bile ciddi etkilerle ilişkilendirilmiştir; kalp ritmini bozabilir.", hamile: "Çok miktarı güvenli değildir; erken doğum riskini artırabilir.", kay: [n("licorice-root", "meyan kökü"), KAY.mayo] },
    sinameki: { varfarin: "Yaptığı ishal varfarinin etkisini ve kanama riskini artırabilir.", digoksin: "Potasyumu düşürerek yan etki riskini artırabilir.", idrar: "İkisi birlikte potasyumu fazla düşürebilir.", ostrojen: "Östrojenin emilimini azaltabilir.", kay: [KAY.sina] },
    papatya: { varfarin: "Etkileşim bildirilmiştir.", dogum: "Ön çalışmalara göre hapın etkisini azaltabilir.", sakin: "Kuramsal olarak etkileşebilir.", hormon: "Meme veya rahim kanseri gibi hastalıkları kötüleştirebilir.", hamile: "Güvenliği iyi bilinmiyor.", emzirme: "Güvenliği iyi bilinmiyor.", kay: [n("chamomile", "papatya")] },
    cemen: { seker: "Yüksek miktarı kan şekerini tehlikeli biçimde düşürebilir.", hamile: "Yemekteki miktarın üstü güvenli değildir; doğumsal kusur riskiyle ilişkilendirilmiştir.", emzirme: "Yemekteki miktarın üstü hakkında az şey biliniyor.", kay: [n("fenugreek", "çemen otu")] },
    tarcin: { kanser: "Bazı bileşenleri kuramsal olarak etkileşebilir.", karaciger: "Kasya tarçınındaki kumarin uzun kullanımda sorun olabilir. Seylan tarçınında eser miktardadır.", hamile: "Yemekteki miktar güvenli görünür; çok miktarda Seylan tarçını güvenli sayılmaz.", kay: [n("cinnamon", "tarçın")] },
    sabir: { digoksin: "Sarı özsuyunun aşırı kullanımı digoksinin yan etki riskini artırabilir.", hamile: "Ağızdan alınması güvenli olmayabilir.", emzirme: "Ağızdan alınması güvenli olmayabilir.", karaciger: "Ağızdan alınan yaprak özü akut hepatit vakalarıyla ilişkilendirilmiştir.", kay: [n("aloe-vera", "aloe vera")] },
    keten: { varfarin: "Kuramsal olarak etkileşebilir.", pihti: "Kuramsal olarak etkileşebilir.", hamile: "Güvenli olmayabilir; kanıt kesin değildir.", kay: [n("flaxseed-and-flaxseed-oil", "keten tohumu")] },
    zerdecal: { karaciger: "Emilimi artırılmış kurkumin ürünleri karaciğer hasarıyla ilişkilendirilmiştir.", hamile: "Takviye olarak kullanımı güvenli olmayabilir.", kay: [n("turmeric", "zerdeçal")] },
    hayit: { hormon: "Meme, rahim veya yumurtalık kanseri olanlarda güvenli olmayabilir.", hamile: "Güvenli olmayabilir.", emzirme: "Güvenli olmayabilir.", kay: [n("chasteberry", "hayıt")] },
    ispanak: yesil, lahana: yesil, marul: yesil, maydanoz: yesil, pancar: yesil
  };
  const AD = { ...ILAC, ...DURUM };
  const kaynak = e => `<small class="ek-k">Kaynak: ${e.kay.map(k => `<a href="${k[1]}" target="_blank" rel="noopener">${esc(k[0])}</a>`).join(" · ")}</small>`;
  const uyari = `<div class="disclaimer"><b>Bir bitkinin burada çıkmaması güvenli olduğu anlamına gelmez.</b> Liste yalnızca kaynaklarda açıkça bildirilenleri içerir ve ilaçların tümünü kapsamaz. Düzenli ilaç kullanıyorsan yeni bir bitkiye başlamadan önce eczacına veya hekimine sor; ilacını kendi başına bırakma.</div>`;

  function blok(id) {
    const e = ET[id]; if (!e) return "";
    return `<section class="block warn-box"><h2>💊 İlaçlarla Etkileşim</h2><ul class="clean">${Object.keys(AD).filter(k => e[k]).map(k => `<li><b>${esc(AD[k])}:</b> ${esc(e[k])}</li>`).join("")}</ul>${kaynak(e)}<p style="margin:.6em 0 0"><a href="#/ilac">Kullandığın ilaçlara göre bak →</a></p></section>`;
  }

  let sec = []; try { sec = JSON.parse(localStorage.getItem("ilmisifa.ilac") || "[]"); } catch (e) { /* */ }
  function ilac(app) {
    const chip = ([k, v]) => `<button class="chip ${sec.includes(k) ? "on" : ""}" data-k="${k}" aria-pressed="${sec.includes(k)}">${esc(v)}</button>`;
    app.innerHTML = `<h1>İlaç ve Bitki</h1><p style="color:var(--ink-soft)">Kullandığın ilaçları ve durumunu seç; dikkat etmen gereken bitkiler listelensin. Seçimin yalnızca bu cihazda saklanır.</p>
      <section class="block"><h2>İlaçlarım</h2><div class="chips">${Object.entries(ILAC).map(chip).join("")}</div><h2 style="margin-top:16px">Durumum</h2><div class="chips">${Object.entries(DURUM).map(chip).join("")}</div></section><div id="ilS"></div>${uyari}`;
    const ciz = () => {
      const r = Object.keys(ET).map(id => ({ id, e: ET[id], k: sec.filter(k => ET[id][k]) })).filter(x => x.k.length && byId[x.id]).sort((a, b) => b.k.length - a.k.length);
      document.getElementById("ilS").innerHTML = !sec.length ? `<div class="empty"><b>Henüz seçim yok</b>Yukarıdan en az birini seç.</div>` : r.length ? `<div class="section-title"><h2>${r.length} bitkiye dikkat</h2></div>` + r.map(x => `<section class="block warn-box"><h2><a href="#/bitki/${x.id}">${esc(byId[x.id].ad)}</a></h2><ul class="clean">${x.k.map(k => `<li><b>${esc(AD[k])}:</b> ${esc(x.e[k])}</li>`).join("")}</ul>${kaynak(x.e)}</section>`).join("") : `<div class="empty"><b>Listede eşleşme yok</b>Bu, güvenli demek değildir; eczacına sor.</div>`;
    };
    app.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { const k = b.dataset.k; sec = sec.includes(k) ? sec.filter(x => x !== k) : sec.concat(k); b.classList.toggle("on"); b.setAttribute("aria-pressed", sec.includes(k)); try { localStorage.setItem("ilmisifa.ilac", JSON.stringify(sec)); } catch (e) { /* */ } ciz(); });
    ciz();
  }

  /* ---------- Karşılaştırma ---------- */
  function karsilastir(app, p, Y) {
    const op = s => `<option value="">Bitki seç</option>` + B.slice().sort((a, b) => a.ad.localeCompare(b.ad, "tr")).map(b => `<option value="${b.id}" ${b.id === s ? "selected" : ""}>${esc(b.ad)}</option>`).join("");
    const a = byId[p.get("a")], b = byId[p.get("b")], S = Y.sysById, al = Y.alimById, T = window.TARIFLER || {};
    const git = () => { const x = document.getElementById("kA").value, y = document.getElementById("kB").value; location.hash = `#/karsilastir?a=${x}&b=${y}`; };
    const sat = (ad, f) => `<tr><th colspan="2">${ad}</th></tr><tr><td>${f(a) || "—"}</td><td>${f(b) || "—"}</td></tr>`;
    let h = "";
    if (a && b && a !== b) {
      const or = (a.sistemler || []).filter(s => (b.sistemler || []).includes(s));
      const chips = x => (x.sistemler || []).map(s => S[s] ? `<span class="tag ${or.includes(s) ? "mz" : ""}">${S[s].ikon} ${esc(S[s].ad)}</span>` : "").join(" ");
      h = `<div class="ks-g">${[a, b].map(x => `<a class="card pcard" href="#/bitki/${x.id}">${window.GORSEL ? window.GORSEL.html(x) : ""}<div class="pbody"><h3>${esc(x.ad)}</h3><div class="latin">${esc(x.latin)}</div></div></a>`).join("")}</div>
        <p class="ks-o">${or.length ? `<b>Ortak kullanım:</b> ${or.map(s => esc(S[s].ad)).join(", ")}` : "Klasik kaynaklarda ortak bir kullanım alanları geçmiyor."}</p>
        <table class="ks">${sat("Mizaç", x => esc(Y.mizacText(x.mizac)))}${sat("Kullanılan kısım", x => esc(x.kisim))}${sat("Neye iyi gelir", chips)}${sat("Özet", x => esc(x.ozet))}${sat("Kaynaklar", x => [...new Set((x.kaynaklar || []).map(k => al[k.a] ? al[k.a].ad : k.a))].map(esc).join(", "))}${sat("Kur'an / hadis", x => x.nebevi ? esc(x.nebevi.kaynak) : "")}${sat("Ev tarifi", x => T[x.id] ? T[x.id].length + " tarif" : "Verilmez")}${sat("Dikkat", x => esc(x.dikkat))}${sat("İlaç etkileşimi", x => ET[x.id] ? Object.keys(ILAC).filter(k => ET[x.id][k]).map(k => esc(ILAC[k])).join(", ") || "Durumlar için sayfasına bak" : "Listemizde kayıt yok")}</table>`;
    } else h = `<div class="empty"><b>İki farklı bitki seç</b>Mizacı, kullanım alanı ve uyarıları yan yana gelsin.</div>`;
    app.innerHTML = `<h1>Bitki Karşılaştırma</h1><div class="ks-s"><select id="kA" aria-label="Birinci bitki">${op(p.get("a"))}</select><select id="kB" aria-label="İkinci bitki">${op(p.get("b"))}</select></div>${h}${Y.disclaimer}`;
    document.getElementById("kA").onchange = document.getElementById("kB").onchange = git;
  }

  /* ---------- Bilgi yarışması ---------- */
  function yarisma(app, Y) {
    const kar = x => { x = x.slice(); for (let i = x.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[x[i], x[j]] = [x[j], x[i]]; } return x; };
    const A = window.ALIMLER || [], E = window.ESERLER || [], al = Y.alimById;
    const yan = (dogru, hepsi) => kar([...new Set(hepsi)].filter(x => x && x !== dogru)).slice(0, 3);
    const mk = (q, d, h, r, l) => ({ q, d, a: kar([d, ...yan(d, h)]), r, l });
    const tum = [
      ...kar(B).slice(0, 14).flatMap((b, i) => [
        i % 3 === 0 && mk(`Latince adı “${b.latin}” olan hangisidir?`, b.ad, B.map(x => x.ad), b.ozet, "#/bitki/" + b.id),
        i % 3 === 1 && b.arapca && mk(`“${b.arapca}” hangi bitkinin Arapça adıdır?`, b.ad, B.map(x => x.ad), "Okunuşu: " + b.okunus, "#/bitki/" + b.id),
        i % 3 === 2 && b.mizac && mk(`${b.ad} klasik kaynaklarda hangi mizaçta sayılır?`, Y.mizacText({ s: b.mizac.s, n: b.mizac.n }), ["Sıcak ve kuru", "Sıcak ve yaş", "Soğuk ve kuru", "Soğuk ve yaş", "Mutedil (dengeli)"], "Tam mizacı: " + Y.mizacText(b.mizac), "#/bitki/" + b.id)]),
      ...kar(E).slice(0, 4).map(e => al[e.yazar] && mk(`“${e.ad}” kimin eseridir?`, al[e.yazar].ad, A.map(x => x.ad), e.tur + " · " + e.tarih, "#/eser/" + e.id)),
      ...kar(B.filter(b => b.nebevi && /Kur|Âyet|Ayet/i.test(b.nebevi.tur))).slice(0, 2).map(b => mk("Hangisi Kur'an'da adı geçen bitki ve gıdalar arasındadır?", b.ad, B.filter(x => !x.nebevi).map(x => x.ad), b.nebevi.kaynak, "#/bitki/" + b.id)),
      ...kar([["sarimsak"], ["kantaron"], ["corekotu"]]).slice(0, 1).map(([id]) => mk("Hangisinin kan sulandırıcı ilaçla etkileştiği bildirilmiştir?", byId[id].ad, ["Elma", "Armut", "Pirinç", "Arpa"], ET[id].varfarin, "#/ilac"))
    ].filter(q => q && q.a.length === 4);
    const qs = kar(tum).slice(0, 10); let i = 0, p = 0, en = 0; try { en = +localStorage.getItem("ilmisifa.yarisma") || 0; } catch (e) { /* */ }
    const ciz = () => {
      if (i >= qs.length) {
        if (p > en) try { localStorage.setItem("ilmisifa.yarisma", p); } catch (e) { /* */ }
        app.innerHTML = `<h1>${p}/${qs.length} doğru</h1><p style="color:var(--ink-soft)">${p > en ? "Yeni rekorun bu." : "Rekorun: " + en + "/10."} Her oyunda sorular değişir.</p><button class="btn" id="yT">Yeniden oyna</button>`;
        document.getElementById("yT").onclick = () => yarisma(app, Y); return;
      }
      const s = qs[i];
      app.innerHTML = `<div class="yr-h"><span>Soru ${i + 1}/${qs.length}</span><span>${p} doğru</span></div><section class="block"><h2>${esc(s.q)}</h2><div class="yr">${s.a.map(a => `<button>${esc(a)}</button>`).join("")}</div><div id="yR"></div></section>`;
      app.querySelectorAll(".yr button").forEach((b, k) => b.onclick = () => {
        const ok = s.a[k] === s.d; if (ok) p++;
        app.querySelectorAll(".yr button").forEach((x, j) => { x.disabled = true; if (s.a[j] === s.d) x.classList.add("ok"); else if (x === b) x.classList.add("no"); });
        document.getElementById("yR").innerHTML = `<p>${ok ? "<b>Doğru.</b>" : `<b>Doğrusu: ${esc(s.d)}.</b>`} ${esc(s.r)}</p><button class="btn" id="yN">${i + 1 < qs.length ? "Sonraki soru" : "Sonucu gör"}</button>`;
        document.getElementById("yN").onclick = () => { i++; ciz(); };
      });
    };
    ciz();
  }
  window.EK = { blok, ilac, karsilastir, yarisma };
})();
