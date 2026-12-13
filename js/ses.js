/* İLM-İ ŞİFÂ — Sesli anlatım (cihazın kendi Türkçe sesiyle, Web Speech API)
   Erkek sesi varsa onu seçer; yoksa mevcut Türkçe sesi pes (kalın) tonda okur. */
(function () {
  "use strict";
  const synth = window.speechSynthesis;
  const SKEY = "ilmisifa.ses.v3"; // v3: daha da kalın varsayılan ton
  const MALE = /(ahmet|cem\b|tolga|emre|kerem|murat|mehmet|erkek|\bmale)/i;
  const FEMALE = /(yelda|emel|seda|filiz|zeynep|female|kad[ıi]n|filiz)/i;

  let ayar = { voice: "", pitch: 0.3, rate: 0.82 };
  try { Object.assign(ayar, JSON.parse(localStorage.getItem(SKEY) || "{}")); } catch (e) { /* */ }
  const kaydet = () => { try { localStorage.setItem(SKEY, JSON.stringify(ayar)); } catch (e) { /* */ } };

  let voices = [];
  function loadVoices() {
    if (!synth) return [];
    voices = synth.getVoices().filter(v => /^tr(-|_|$)/i.test(v.lang));
    return voices;
  }
  if (synth) { loadVoices(); synth.onvoiceschanged = loadVoices; }

  function pickVoice() {
    loadVoices();
    if (!voices.length) return null;
    if (ayar.voice) { const v = voices.find(x => x.name === ayar.voice); if (v) return v; }
    // Sıralama: doğal (Natural) erkek ses > diğer erkek sesler > doğal sesler > ilk Türkçe ses
    const males = voices.filter(v => MALE.test(v.name) && !FEMALE.test(v.name));
    return males.find(v => /natural|neural|online/i.test(v.name))
      || males[0]
      || voices.find(v => /natural|neural|online/i.test(v.name))
      || voices[0];
  }
  const isMale = v => v && MALE.test(v.name) && !FEMALE.test(v.name);

  /* Okunuşu zor isimler: metin → okunacak hâli */
  const SOZLUK = [
    ["İbn Sînâ", "İbni Sina"], ["İbn Sina", "İbni Sina"], ["Avicenna", "Avisenna"],
    ["Ebû Bekir er-Râzî", "Ebu Bekir er Razi"], ["er-Râzî", "er Razi"], ["Râzî", "Razi"],
    ["el-Bîrûnî", "el Biruni"], ["Bîrûnî", "Biruni"],
    ["İbnü'l-Baytâr", "İbnül Baytar"], ["Ebû Ca'fer el-Gâfikî", "Ebu Cafer el Gafiki"], ["el-Gâfikî", "el Gafiki"], ["Gâfikî", "Gafiki"],
    ["ez-Zehrâvî", "ez Zehravi"], ["Zehrâvî", "Zehravi"], ["Ali b. Sehl Rabben et-Taberî", "Ali bin Sehl Rabben et Taberi"],
    ["el-Kindî", "el Kindi"], ["Ebû Hanîfe ed-Dîneverî", "Ebu Hanife ed Dineveri"], ["ed-Dîneverî", "ed Dineveri"],
    ["İbn Cülcül", "İbni Cülcül"], ["İbn Zühr", "İbni Zühr"], ["İbn Rüşd", "İbni Rüşd"],
    ["Ebu'l-Abbâs en-Nebâtî", "Ebul Abbas en Nebati"], ["en-Nebâtî", "en Nebati"],
    ["İbn Kayyim el-Cevziyye", "İbni Kayyim el Cevziyye"], ["İbn Kayyim", "İbni Kayyim"],
    ["Hekim Hacı Paşa", "Hekim Hacı Paşa"], ["Akşemseddin", "Akşemsettin"], ["Şerefeddin Sabuncuoğlu", "Şerefettin Sabuncuoğlu"],
    ["Dâvûd el-Antâkî", "Davud el Antaki"], ["Antâkî", "Antaki"], ["İbn Cümey", "İbni Cümey"],
    ["Câlînûs", "Calinus"], ["Dioskorides", "Dioskoridis"],
    ["el-Kânûn fi't-Tıb", "el Kanun fit Tıb"], ["el-Kânûn", "el Kanun"], ["Kânûn", "Kanun"],
    ["el-Edviyetü'l-Kalbiyye", "el Edviyetül Kalbiyye"], ["el-Hâvî", "el Havi"], ["Menâfiu'l-Ağdiye", "Menafiul Ağdiye"],
    ["Kitâbü's-Saydana", "Kitabüs Saydana"], ["el-Câmi'", "el Cami"], ["et-Tıbbü'n-Nebevî", "et Tıbbün Nebevi"],
    ["Tıbb-ı Nebevî", "Tıbbı Nebevi"], ["Tezkiretü Ulil-Elbâb", "Tezkiretü Ulil Elbab"], ["Tezkire", "Tezkire"],
    ["Kur'an-ı Kerim", "Kuranı Kerim"], ["Kur'an", "Kuran"], ["Hz. Peygamber", "Hazreti Peygamber"], ["Hz.", "Hazreti"],
    ["Buhârî", "Buhari"], ["Müslim", "Müslim"], ["Tirmizî", "Tirmizi"], ["Ebû Dâvûd", "Ebu Davut"], ["Nesâî", "Nesai"], ["İbn Mâce", "İbni Mace"],
    ["İlm-i Şifâ", "İlmi Şifa"], ["mizacı", "mizacı"]
  ];
  function sozluk(t) {
    let out = t;
    SOZLUK.forEach(([a, b]) => { out = out.split(a).join(b); });
    return out
      .replace(/\bİbn\s/g, "İbni ")                   // diğer "İbn X" adları
      .replace(/\bEbû\b/g, "Ebu")
      .replace(/([A-Za-zÇĞİÖŞÜçğıöşüâîûÂÎÛ])['’]([a-zçğıöşüâîû])/g, "$1$2") // Arapça kesme: fi't → fit
      .replace(/\b(el|er|ez|es|eş|et|ed|en|ed|ü'l|ul)-/g, "$1 ")    // el-Kânûn → el Kânûn
      .replace(/[âÂ]/g, m => m === "â" ? "a" : "A")
      .replace(/[îÎ]/g, m => m === "î" ? "i" : "İ")
      .replace(/[ûÛ]/g, m => m === "û" ? "u" : "U");
  }

  /* Okunuşu iyileştirme */
  function temizle(t) {
    return sozluk(String(t || ""))
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, "")
      .replace(/\bb\. /g, "bin ")
      .replace(/\bö\. /g, "ölümü ")
      .replace(/\bör\. /g, "örneğin ")
      .replace(/\bvb\./g, "ve benzeri")
      .replace(/\by\. (\d)/g, "yaklaşık $1")
      .replace(/(\d+)\.\s*yy\./g, "$1. yüzyıl")
      .replace(/(\d+)\s*–\s*(\d+)/g, "$1 ile $2")
      .replace(/%(\d+)/g, "yüzde $1")
      .replace(/·/g, ", ")
      .replace(/[«»"“”]/g, "")
      .replace(/\s*\/\s*/g, " ya da ")
      .replace(/(\S)-(\S)/g, "$1 $2")
      .replace(/\s+/g, " ")
      .trim();
  }
  function parcala(t) {
    // iOS ve Chrome uzun metinlerde takılabildiği için cümle cümle okunur
    const out = [];
    temizle(t).split(/(?<=[^0-9IVX][.!?;])\s+(?=[A-ZÇĞİÖŞÜÂÎÛ"('])/).forEach(c => {
      if (c.length <= 220) { if (c) out.push(c); return; }
      let buf = "";
      c.split(/,\s*/).forEach(p => { if ((buf + p).length > 200) { if (buf) out.push(buf); buf = p; } else buf = buf ? buf + ", " + p : p; });
      if (buf) out.push(buf);
    });
    // "Bal.", "Nar." gibi tek kelimelik parçalar ses motorunda yutulabiliyor; sonrakiyle birleştir
    const merged = [];
    out.forEach(c => {
      const last = merged[merged.length - 1];
      if (last && last.length < 14) merged[merged.length - 1] = last + " " + c;
      else merged.push(c);
    });
    return merged;
  }

  /* Oynatıcı çubuğu */
  let bar = null, kuyruk = [], idx = 0, aktif = false, durdu = false, keepAlive = null, onEnd = null;
  function ensureBar() {
    if (bar) return bar;
    bar = document.createElement("div");
    bar.className = "ses-bar"; bar.hidden = true;
    bar.innerHTML = `<button class="sb-play" aria-label="Duraklat">⏸</button>
      <div class="sb-txt"><b class="sb-title"></b><span class="sb-line"></span><i class="sb-prog"><i></i></i></div>
      <button class="sb-set" aria-label="Ses ayarları">⚙</button>
      <button class="sb-stop" aria-label="Durdur">✕</button>`;
    document.body.appendChild(bar);
    bar.querySelector(".sb-play").onclick = toggle;
    bar.querySelector(".sb-stop").onclick = stop;
    bar.querySelector(".sb-set").onclick = () => { location.hash = "#/ses"; };
    return bar;
  }
  function ui() {
    if (!bar) return;
    bar.querySelector(".sb-play").textContent = durdu ? "▶" : "⏸";
    bar.querySelector(".sb-line").textContent = kuyruk[idx] || "";
    bar.querySelector(".sb-prog i").style.width = (kuyruk.length ? Math.round((idx / kuyruk.length) * 100) : 0) + "%";
  }

  function konus(i) {
    if (!aktif || i >= kuyruk.length) { bitir(); return; }
    idx = i; ui();
    const u = new SpeechSynthesisUtterance(kuyruk[i]);
    const v = pickVoice();
    if (v) u.voice = v;
    u.lang = v ? v.lang : "tr-TR";
    // Kalın ton: erkek seste ayardaki değer, kadın seste daha da pes
    u.pitch = Math.max(0.1, isMale(v) ? ayar.pitch : ayar.pitch - 0.1);
    u.rate = ayar.rate;
    u.onend = () => { if (aktif && !durdu) konus(i + 1); };
    u.onerror = e => { if (e.error !== "interrupted" && e.error !== "canceled" && aktif) konus(i + 1); };
    synth.speak(u);
  }
  function bitir() {
    aktif = false; durdu = false; clearInterval(keepAlive);
    if (bar) bar.hidden = true;
    document.querySelectorAll(".ses-btn.on").forEach(b => b.classList.remove("on"));
    if (onEnd) { const f = onEnd; onEnd = null; f(); }
  }

  function oku(baslik, metinler, btn) {
    if (!synth) { alert("Bu tarayıcı sesli okumayı desteklemiyor."); return; }
    stop();
    kuyruk = [].concat(...metinler.filter(Boolean).map(parcala));
    if (!kuyruk.length) return;
    aktif = true; durdu = false;
    ensureBar(); bar.hidden = false;
    bar.querySelector(".sb-title").textContent = "🔊 " + baslik;
    if (btn) btn.classList.add("on");
    synth.cancel();
    konus(0);
    // Chrome masaüstünde uzun okumada sessizce durmasını önle
    keepAlive = setInterval(() => { if (aktif && !durdu && synth.speaking && !/iPhone|iPad|Android/.test(navigator.userAgent)) { synth.pause(); synth.resume(); } }, 10000);
  }
  function toggle() {
    if (!aktif) return;
    if (durdu) { durdu = false; synth.cancel(); konus(idx); }
    else { durdu = true; synth.cancel(); }
    ui();
  }
  function stop() {
    if (!synth) return;
    const was = aktif; aktif = false; durdu = false;
    synth.cancel();
    if (was) bitir(); else if (bar) bar.hidden = true;
  }

  /* Bitki anlatım metni */
  function bitkiMetni(b) {
    const A = window.__alimById || {};
    const E = Object.fromEntries((window.ESERLER || []).map(e => [e.id, e]));
    const S = Object.fromEntries((window.SISTEMLER || []).map(s => [s.id, s]));
    const T = (window.TARIFLER || {})[b.id] || [];
    const ZM = window.ZAMANLAR || {};
    const m = b.mizac || {};
    const mz = m.s === "mutedil" && m.n === "mutedil" ? "mutedil, yani dengeli" : `${m.s} ve ${m.n}${m.d ? ", " + m.d + ". derecede" : ""}`;
    const out = [];
    out.push(`${b.ad} hakkında bilgiler.${b.okunus ? " Arapça adı " + b.okunus.split("/")[0].trim() + "." : ""}`);
    out.push(b.ozet);
    out.push(`Klasik İslam tıbbına göre mizacı ${mz}.`);
    const sis = (b.sistemler || []).map(s => S[s] && S[s].ad.replace(/&/g, "ve")).filter(Boolean);
    if (sis.length) out.push(`Faydalı olduğu alanlar: ${sis.join(", ")}.`);
    if (b.nebevi) out.push(`${b.nebevi.tur === "Hadis" ? "Hadis-i şerifte" : "Kur'an-ı Kerim'de"} şöyle geçer: ${b.nebevi.metin}`);
    (b.kaynaklar || []).forEach(k => {
      const a = A[k.a], e = E[k.e];
      out.push(`${a ? a.ad : ""}${e ? ", " + e.ad + " adlı eserinde" : ""} şöyle anlatır: ${k.m}`);
    });
    if (T.length) {
      out.push(T.length > 1 ? `Kullanım tarifleri.` : `Kullanım tarifi.`);
      T.forEach(r => out.push(`${r.b}. Malzemeler: ${r.m}. Hazırlanışı: ${r.y} Zamanı: ${(ZM[r.z] || {}).ad || ""}. ${r.s}. Neye iyi gelir: ${r.f}.${r.d ? " Dikkat: " + r.d : ""}`));
    } else if ((window.TARIF_YOK || {})[b.id]) {
      out.push("Bu bitki için evde kullanım tarifi verilmez. " + window.TARIF_YOK[b.id]);
    }
    if (b.dikkat) out.push("Dikkat. " + b.dikkat);
    out.push("Bu bilgiler tarihî kaynaklardan aktarılmıştır; tıbbi tavsiye değildir.");
    return out;
  }
  function tarifMetni(r, b) {
    const ZM = window.ZAMANLAR || {};
    return [`${b ? b.ad + " tarifi: " : ""}${r.b}.`, `Malzemeler: ${r.m}.`, `Hazırlanışı: ${r.y}`, `Zamanı: ${(ZM[r.z] || {}).ad || ""}.`, `${r.s}.`, `Neye iyi gelir: ${r.f}.`, r.d ? "Dikkat: " + r.d : ""];
  }

  /* Ayarlar sayfası */
  function ayarSayfasi(app) {
    loadVoices();
    const cur = pickVoice();
    const males = voices.filter(isMale);
    app.innerHTML = `<h1>🔊 Sesli Anlatım</h1>
      <section class="block">
        <p>Anlatım, cihazınızın kendi Türkçe sesiyle yapılır. Erkek sesi varsa otomatik seçilir; yoksa mevcut ses kalın tonda okunur.</p>
        ${!synth ? `<div class="disclaimer">Bu tarayıcı sesli okumayı desteklemiyor.</div>` : !voices.length ? `<div class="disclaimer">Cihazınızda Türkçe ses bulunamadı. Telefon ayarlarından Türkçe metin okuma sesi indirin (aşağıdaki ipuçlarına bakın).</div>` : ""}
        <label class="lbl">Ses</label>
        <select id="sVoice" class="sel">
          ${voices.map(v => `<option value="${v.name.replace(/"/g, "&quot;")}" ${cur && cur.name === v.name ? "selected" : ""}>${v.name}${isMale(v) ? " — erkek" : ""}</option>`).join("") || "<option>Türkçe ses yok</option>"}
        </select>
        <label class="lbl">Ton kalınlığı <span id="pv"></span></label>
        <input id="sPitch" type="range" min="0.1" max="1.2" step="0.05" value="${ayar.pitch}">
        <div class="rng-lbl"><span>En kalın</span><span>Normal</span></div>
        <button class="btn alt" id="sReset" style="margin-bottom:12px">↺ Varsayılan kalın sese dön</button>
        <label class="lbl">Okuma hızı <span id="rv"></span></label>
        <input id="sRate" type="range" min="0.6" max="1.3" step="0.05" value="${ayar.rate}">
        <div class="rng-lbl"><span>Yavaş</span><span>Hızlı</span></div>
        <button class="btn big" id="sTest">▶ Sesi dene</button>
        ${males.length ? `<p class="ok-note">✓ Cihazınızda erkek sesi bulundu: <b>${males[0].name}</b></p>` : `<p class="tip-note">Cihazınızda Türkçe erkek sesi bulunamadı; ses kalın tonla okunacak.</p>`}
      </section>
      <section class="block prose">
        <h3>Daha iyi bir erkek sesi için</h3>
        <ul class="clean">
          <li><b>Windows (Edge):</b> Microsoft Edge'de <b>"Microsoft Ahmet Online (Natural)"</b> doğal erkek sesi hazır gelir; en iyi sonuç budur. Chrome'da ise Windows'un <b>"Microsoft Tolga"</b> erkek sesi kullanılır.</li>
          <li><b>Android:</b> Ayarlar → Erişilebilirlik → Metin okuma (TTS) → Google Metin Okuma Motoru → Türkçe ses verilerini yükleyin ve erkek sesi seçin.</li>
          <li><b>iPhone:</b> Ayarlar → Erişilebilirlik → Seslendirilen İçerik → Sesler → Türkçe bölümünden indirilebilir sesler eklenebilir; eklenen sesler bu listede görünür.</li>
        </ul>
      </section>`;
    const pv = app.querySelector("#pv"), rv = app.querySelector("#rv");
    const upd = () => { pv.textContent = "(" + ayar.pitch + ")"; rv.textContent = "(" + ayar.rate + ")"; };
    upd();
    app.querySelector("#sVoice").onchange = e => { ayar.voice = e.target.value; kaydet(); };
    app.querySelector("#sPitch").oninput = e => { ayar.pitch = +e.target.value; kaydet(); upd(); };
    app.querySelector("#sRate").oninput = e => { ayar.rate = +e.target.value; kaydet(); upd(); };
    app.querySelector("#sReset").onclick = () => { ayar = { voice: "", pitch: 0.3, rate: 0.82 }; kaydet(); ayarSayfasi(app); };
    app.querySelector("#sTest").onclick = () => oku("Deneme", ["Esselâmü aleyküm. İlm-i Şifâ'ya hoş geldiniz. İbn Sînâ der ki: Çörek otu balgamı keser ve gazları dağıtır."]);
    if (synth && !voices.length) synth.onvoiceschanged = () => { loadVoices(); if (location.hash === "#/ses") ayarSayfasi(app); };
  }

  window.SES = { oku, stop, bitkiMetni, tarifMetni, ayarSayfasi, destek: !!synth };
  window.addEventListener("hashchange", () => { if (location.hash !== "#/ses") stop(); });
  window.addEventListener("pagehide", stop);
})();
