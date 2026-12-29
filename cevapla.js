// ✍️ Ekranda cevaplama (06.12.2026): her alt sorunun kâğıttaki cevap yerine bir kutu gelir; "Kontrol et" cevabı anahtarla
// (doğru cevap + kabul listesi) karşılaştırır. Serbest yazmada (W kazanımları, cümle kurma) eşleşmezse öğrenci kendini değerlendirir.
// Cevaplar yalnız bu cihazda saklanır (localStorage 'hz-cevap-<kod>'). Yazdırılan kâğıt değişmez.
// Giriş yapmış öğrencide yalnız SONUÇ (alt soru başına doğru/yanlış/boş) öğretmene kaydedilir (23.12.2026; erayhocam-site araclar/hazirlik_sema.sql).
// durum.ilk: ilk kontroldeki sonuç; doğrusunu gördükten sonra düzeltmek onu değiştirmez. durum.bak: cevabına önceden bakılan sorular.
// Neden: öğrenciler sayfayı ekranda çözülen test sandı, "yazılmıyor" dedi (6F, 06.12.2026).
const Cevapla = (() => {
  let kod = '', durum = { v: {}, oz: {}, k: {} };
  const anahtar = () => 'hz-cevap-' + kod;
  function yukle(k) {
    kod = k;
    try { durum = JSON.parse(localStorage.getItem(anahtar()) || 'null') || {}; } catch (e) { durum = {}; }
    durum.v = durum.v || {}; durum.oz = durum.oz || {}; durum.k = durum.k || {};
    if (durum.sonuc && !durum.ilk) durum.eski = 1;   // kayıt başlamadan önce bitmiş: doğruları görmüş, "Baştan çöz"e kadar gönderilmez
    durum.ilk = durum.ilk || {}; durum.bak = durum.bak || {}; durum.gor = durum.gor || {};
  }
  function kaydet() { try { localStorage.setItem(anahtar(), JSON.stringify(durum)); } catch (e) { /* kayıt yoksa da çalışır */ } }
  function sifirla() { yolla(); durum = { v: {}, oz: {}, k: {}, ilk: {}, bak: {}, gor: {} }; try { localStorage.removeItem(anahtar()); } catch (e) {} }

  // ---------------- karşılaştırma ----------------
  const ACIK = [[/\bcan'?t\b|\bcannot\b/g, 'can not'], [/\bwon't\b/g, 'will not'], [/n't\b/g, ' not'], [/'m\b/g, ' am'], [/'re\b/g, ' are'],
    [/'ve\b/g, ' have'], [/'ll\b/g, ' will'], [/\b(it|he|she|that|there|what|where|who|here|how|when|this)'s\b/g, '$1 is']];
  function norm(t) {
    let x = String(t || '').replace(/[ıİ]/g, 'i').toLowerCase().normalize('NFC').replace(/[’‘`´]/g, "'");
    ACIK.forEach(([r, y]) => { x = x.replace(r, y); });
    return x.replace(/[.,!?;:"“”()\[\]…–—\-_/]+/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function mesafe(a, b) {   // Levenshtein (kısa metinler)
    if (Math.abs(a.length - b.length) > 2) return 9;
    let on = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const s = [i];
      for (let j = 1; j <= b.length; j++) s[j] = Math.min(on[j] + 1, s[j - 1] + 1, on[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      on = s;
    }
    return on[b.length];
  }
  const serbest = q => /W\d$/.test(q.kazanim || '') || /cümle kurma|genişletme/.test(q.soru_tipi || '');
  const okuma = q => /R\d$/.test(q.kazanim || '');   // okumada yazım hatası kırılmaz (puanlama notları)
  function adaylar(a) {
    const c = [a.cevap, ...(a.kabul || [])].filter(Boolean).map(norm);
    const on = [a.soru, a.baslangic].filter(Boolean).map(norm).filter(p => p && p.length < 60);
    return { c, on };
  }
  // sonuç: 'dogru' | 'yazim' | 'farkli' | 'bos'
  function karsilastir(q, a, yazi) {
    const x = norm(yazi);
    if (!x) return 'bos';
    const { c, on } = adaylar(a);
    const bicimler = [x, ...on.map(p => p + ' ' + x)];
    for (const k of c) {
      if (bicimler.includes(k) || on.some(p => x === p + ' ' + k)) return 'dogru';
    }
    if (okuma(q)) {
      for (const k of c) for (const b of bicimler) {
        const izin = k.length >= 20 ? 2 : k.length >= 5 ? 1 : 0;
        if (izin && mesafe(b, k) <= izin) return 'yazim';
      }
    }
    return 'farkli';
  }

  // ---------------- kutular ----------------
  // kâğıttaki cevap yerleri (kagit.js soruHtml): ol.alt > li (.cizgi ya da bosluklu li.bl), tablo td.bos, diyalog .dsat / .ib,
  // resim sırası .alt-cizgi. Numaralı yerler (.bn) kendi alt sorusuna, ötekiler sırayla.
  function yerler(akis) {
    const y = []; let sira = 0;
    akis.querySelectorAll('ol.alt > li, td.bos, .dsat, .ib, .sira .so').forEach(el => {
      if (el.matches('.sira .so') && !el.querySelector('.alt-cizgi')) return;
      let j, hedef = el;
      if (el.matches('td.bos, .ib')) j = parseInt((el.querySelector('.bn') || {}).textContent, 10) - 1;
      else if (el.matches('.dsat')) j = parseInt((el.closest('td').querySelector('.bn') || {}).textContent, 10) - 1;
      else { j = sira++; hedef = el.querySelector('.cizgi, .alt-cizgi') || el; }
      if (j >= 0) y.push({ j, hedef });
    });
    return y;
  }
  const esc2 = t => esc(t);
  function kutuHtml(i, j, q, a) {
    const deger = durum.v[i + '-' + j] || '';
    const uzun = serbest(q) && (a.cevap || '').length > 40;
    const ort = `class="hz-giris${(a.cevap || "").length <= 3 ? " hz-kisa" : ""}" data-i="${i}" data-j="${j}" lang="en" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="next" aria-label="Cevap ${i + 1}${String.fromCharCode(97 + j)}"`;
    return `<div class="hz-yer">${uzun ? `<textarea ${ort} rows="2" cols="1">${esc2(deger)}</textarea>` : `<input type="text" size="1" ${ort} value="${esc2(deger)}">`}<div class="hz-sonuc" hidden></div></div>`;
  }

  function sonucHtml(q, a, i, j, s) {
    const cevap = `<b>${esc(a.cevap)}</b>`;
    if (s === 'dogru') return { sinif: 'iyi', html: '✅ Doğru' };
    if (s === 'yazim') return { sinif: 'iyi', html: `✅ Doğru <span class="hz-not">(yazımı: ${cevap})</span>` };
    // boş kutuda cevap yalnız sonuç açıldıktan sonra görünür (önce denesin; 13.12.2026). Hemen bakmak isteyen "Cevabı göster"i kullanır.
    if (s === 'bos') return { sinif: 'bos', html: durum.sonuc ? `⬜ Boş · Cevap: ${cevap}` : '⬜ Boş · önce cevabını yaz' };
    if (!serbest(q)) return { sinif: 'kotu', html: `✗ Anahtardaki cevaptan farklı · Cevap: ${cevap}${a.aciklama ? `<div class="hz-not">${esc(a.aciklama)}</div>` : ''}` };
    const oz = durum.oz[i + '-' + j];
    const dugmeler = `<div class="hz-oz"><button type="button" data-oz="1" aria-pressed="${oz === 1}">✓ Doğru say</button><button type="button" data-oz="0" aria-pressed="${oz === 0}">✗ Yanlış</button></div>`;
    return { sinif: oz === 1 ? 'iyi' : oz === 0 ? 'kotu' : 'oz',
      html: `✍️ Örnek cevap: ${cevap}<div class="hz-not">Yazma sorusunda başka doğru cevaplar da olabilir. Seninkini örnekle karşılaştır: anlamı ve dilbilgisi doğru mu?</div>${dugmeler}` };
  }

  // bir alt sorunun durumu (puan için): 'dogru' | 'yanlis' | 'bos' | 'bekliyor'
  function altDurum(q, a, i, j) {
    const s = karsilastir(q, a, durum.v[i + '-' + j]);
    if (s === 'dogru' || s === 'yazim') return 'dogru';
    if (s === 'bos') return 'bos';
    if (!serbest(q)) return 'yanlis';
    const oz = durum.oz[i + '-' + j];
    return oz === 1 ? 'dogru' : oz === 0 ? 'yanlis' : 'bekliyor';
  }

  function sonuclariGoster(kart, q, i) {
    kart.querySelectorAll('.hz-yer').forEach(yer => {
      const j = +yer.querySelector('.hz-giris').dataset.j, a = q.alt_sorular[j];
      const r = sonucHtml(q, a, i, j, karsilastir(q, a, durum.v[i + '-' + j]));
      const kutu = yer.querySelector('.hz-sonuc');
      kutu.innerHTML = r.html; kutu.hidden = false;
      yer.className = 'hz-yer ' + r.sinif;
      kutu.querySelectorAll('[data-oz]').forEach(b => {
        b.onclick = () => { durum.oz[i + '-' + j] = +b.dataset.oz; kaydet(); sonuclariGoster(kart, q, i); if (kart._degisti) kart._degisti(); };
      });
    });
    const d = q.alt_sorular.map((a, j) => altDurum(q, a, i, j));
    const ozet = kart.querySelector('.hz-soru-ozet');
    if (ozet) ozet.textContent = `${d.filter(x => x === 'dogru').length} / ${d.length} doğru` + (d.includes('bekliyor') ? ' · kendini değerlendir' : '');
  }
  function sonuclariGizle(kart) {
    kart.querySelectorAll('.hz-yer').forEach(yer => { yer.className = 'hz-yer'; yer.querySelector('.hz-sonuc').hidden = true; });
    const ozet = kart.querySelector('.hz-soru-ozet'); if (ozet) ozet.textContent = '';
  }

  // kart: .soru-kart; akış her yeniden çizildikten sonra çağrılır (Cevabı göster / gizle akışı yeniden çizer)
  function kur(kart, q, i, degisti) {
    kart._degisti = degisti;
    const akis = kart.querySelector('.akis');
    yerler(akis).forEach(({ j, hedef }) => {
      hedef.insertAdjacentHTML('beforeend', kutuHtml(i, j, q, q.alt_sorular[j]));
      hedef.classList.add('hz-var');
    });
    akis.querySelectorAll('.hz-giris').forEach(g => {
      g.addEventListener('input', () => {
        durum.v[g.dataset.i + '-' + g.dataset.j] = g.value;
        delete durum.oz[g.dataset.i + '-' + g.dataset.j];
        if (durum.k[i]) { delete durum.k[i]; sonuclariGizle(kart); if (degisti) degisti(); }
        kaydet();
        if (g.tagName === 'TEXTAREA') { g.style.height = 'auto'; g.style.height = g.scrollHeight + 'px'; }
      });
      g.addEventListener('keydown', e => {
        if (e.key !== 'Enter' || e.shiftKey) return;
        e.preventDefault();
        const hepsi = [...document.querySelectorAll('.hz-giris')], n = hepsi.indexOf(g);
        if (hepsi[n + 1]) hepsi[n + 1].focus(); else g.blur();
      });
    });
    const dugme = kart.querySelector('.kontrol-dugme');
    dugme.onclick = () => { kontrol(kart, q, i); if (degisti) degisti(); };
    if (durum.k[i]) sonuclariGoster(kart, q, i);
  }
  function kontrol(kart, q, i) { durum.k[i] = 1; kilitle(q, i); kaydet(); sonuclariGoster(kart, q, i); }

  // ---------------- öğretmene giden sonuç (yalnız girişli öğrenci) ----------------
  function oturum() { try { const o = JSON.parse(localStorage.getItem('eh-cl-oturum') || 'null'); return o && o.tur === 'ogrenci' && o.token ? o : null; } catch (e) { return null; } }
  const kimlik = o => o ? (o.ad || '') + '|' + (o.sinif || '') : '';
  // Bu cihazdaki sonuç şu an girişli öğrencinin mi? Kardeşin ya da girişsiz çözenin sonucu başkasının adına gitmez.
  const gider = () => !durum.eski && (durum.kim === undefined || durum.kim === kimlik(oturum()));
  function kilitle(q, i) {   // ilk cevap kalır; boş bırakılan, doğrusu henüz gösterilmediyse sonradan doldurulabilir
    if (durum.kim === undefined) durum.kim = kimlik(oturum());
    q.alt_sorular.forEach((a, j) => {
      const n = i + '-' + j, onceki = durum.ilk[n];
      if (onceki && !(onceki === 'b' && !durum.acildi && !durum.gor[i])) return;
      const s = karsilastir(q, a, durum.v[n]);
      durum.ilk[n] = s === 'dogru' || s === 'yazim' ? 'd' : s === 'bos' ? 'b' : serbest(q) ? 'k' : 'y';
    });
  }
  function bakildi(i) { durum.gor[i] = 1; if (!durum.k[i]) durum.bak[i] = 1; kaydet(); }
  function ilkSonuc(s, puanlar) {
    let puan = 0;
    const cevap = s.sorular.map((q, i) => q.alt_sorular.map((a, j) => {
      const n = i + '-' + j; let h = durum.ilk[n] || '.';
      if (h === 'k') h = durum.oz[n] === 1 ? 'd' : durum.oz[n] === 0 ? 'y' : 'k';
      if (h === 'd') puan += puanlar[i] / q.alt_sorular.length;
      return h;
    }).join('')).join('|');
    return { puan: Math.round(puan), cevap, bakilan: Object.keys(durum.bak).map(i => +i + 1) };
  }
  const API = '/veli/rest/v1/rpc/hazirlik_kaydet';
  const ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyb2xlIjoiYW5vbiIsImlzcyI6ImVyYXlob2NhbSIsImlhdCI6MTc5NjA2NjU2MH0.zo8FpRf7swAfQ19V5SXvr9QWpNpVpmifSR4d9TmI5tM';   // herkese açık anahtar (ortak/oturum.js ile aynı)
  let bekle = 0, sira = null, sonGiden = '';
  function gonder(s, puanlar) { sira = [s, puanlar]; clearTimeout(bekle); bekle = setTimeout(yolla, 1200); }
  function yolla() {
    clearTimeout(bekle);
    if (!sira) return;
    const [s, puanlar] = sira; sira = null;
    const o = oturum();
    if (!o || o.gozlem || s.kod !== kod || !gider()) return;
    const r = ilkSonuc(s, puanlar);
    if (!/[dyk]/.test(r.cevap)) return;
    if (!durum.d) { durum.d = [...crypto.getRandomValues(new Uint8Array(8))].map(x => x.toString(16).padStart(2, '0')).join(''); kaydet(); }
    const govde = JSON.stringify({ p_token: o.token, p_kod: s.kod, p_deneme: durum.d, p_puan: r.puan, p_cevap: r.cevap, p_bakilan: r.bakilan, p_gorunum: o.gorunum === 'veli' ? 'veli' : 'ogrenci' });
    if (govde === sonGiden) return;
    sonGiden = govde;
    fetch(API, { method: 'POST', keepalive: true, headers: { apikey: ANON, Authorization: 'Bearer ' + ANON, 'Content-Type': 'application/json' }, body: govde })
      .then(x => { if (!x.ok) throw 0; }).catch(() => { sonGiden = ''; });   // bağlantı yoksa: sonraki kontrolde ya da sayfa yeniden açılınca
  }
  addEventListener('pagehide', yolla);
  document.addEventListener('visibilitychange', () => { if (document.hidden) yolla(); });
  const yazildi = (q, i) => q.alt_sorular.some((a, j) => norm(durum.v[i + '-' + j]));

  // bütün sınav: puan = her alt soru eşit pay (puanlar[i] / alt soru sayısı)
  function hesapla(s, puanlar) {
    const t = { dogru: 0, yanlis: 0, bos: 0, bekliyor: 0, puan: 0, kontrol: 0 };
    s.sorular.forEach((q, i) => {
      if (!durum.k[i]) return;
      t.kontrol++;
      q.alt_sorular.forEach((a, j) => {
        const d = altDurum(q, a, i, j); t[d]++;
        if (d === 'dogru') t.puan += puanlar[i] / q.alt_sorular.length;
      });
    });
    t.puan = Math.round(t.puan);
    return t;
  }
  const kontrolEdildi = i => !!durum.k[i];
  return { yukle, kur, kontrol, hesapla, sifirla, yazildi, kontrolEdildi, sonucAcik: () => !!durum.sonuc, sonucAc: v => { durum.sonuc = v ? 1 : 0; kaydet(); }, acildi: () => { durum.acildi = 1; kaydet(); }, bakildi, gonder, gider,
    _test: { norm, karsilastir, yerler, serbest, ilkSonuc } };
})();
