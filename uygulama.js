// Sınava Hazırlık Soruları: sınıf + ders seç → sınav → bölüm bölüm cevap anahtarı. Veri: veri.js (uret.py üretir).
const DERSLER = { ingilizce: 'İngilizce', secmeli: 'Seçmeli İngilizce' };
const SINIFLAR = [5, 6, 7, 8];
const kok = document.getElementById('uygulama');
const harf = i => String.fromCharCode(97 + i);
const dersAdi = s => `${s.sinif}. Sınıf ${DERSLER[s.ders]}`;
const sinavBul = kod => SINAVLAR.find(s => s.kod === kod);
// 🎬 Videolu çözüm: soru soru çözüm videosu (Eray Hocam kanalı, "Yazılıya Hazırlık" listesi; sitede /videolar/yazili-hazirlik/)
// yt: YouTube kimliği · dk: süre · yol: sitedeki izleme sayfası · s: 1-5. soruların videodaki başlangıcı (sn, bolumler.txt)
// Yeni video: buraya ekle + "Ders Videolari\araclar\site_veri.py" yazili-hazirlik serisine ekle (11.12.2026)
const VIDEOLU_COZUM = {
  '5-y2s1': { yt: 'Zklqt9uOgZM', dk: 14, yol: '/videolar/yazili-hazirlik/5-sinif-senaryo-1/', s: [37, 259, 411, 539, 692] },
  '6-y2s1': { yt: 'e2gt-5TvOG8', dk: 14, yol: '/videolar/yazili-hazirlik/6-sinif-senaryo-1/', s: [37, 237, 383, 572, 709] },
};
const videoKutu = v => `<div class="video-kutu"><span class="vk-ikon" aria-hidden="true">🎬</span>
    <div class="vk-metin"><b>Bu sınavın videolu çözümü var (${v.dk} dk).</b><span>Önce kendin çöz, sonra izle: Eray Hoca her soruyu adım adım çözüyor.</span></div>
    <a class="dugme video-dugme" href="${v.yol}"><span class="i" aria-hidden="true"><img src="/calisma/simge/televizyon.webp" alt="" width="24" height="24"></span>Çözümü İzle</a></div>`;
// 📊 "Sonucumu gör"den sonra: videonun kendisi, soru soru atlama düğmeleriyle
const YT_GOM = 'rel=0&hl=tr&cc_lang_pref=tr&cc_load_policy=0&iv_load_policy=3&playsinline=1&enablejsapi=1';
// YouTube altyazısı kapalı başlasın (videoda yazılı altyazı zaten var): erayhocam.com/ingilizce/ingilizce.js ile aynı yöntem
function altyaziKapali(ifr) {
  const komut = f => { try { ifr.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'unloadModule', args: [f] }), '*'); } catch (e) {} };
  const kapat = () => { komut('captions'); komut('cc'); };
  let oynadi = false;
  ifr.addEventListener('load', () => {
    oynadi = false;
    try { ifr.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 'hz-yt', channel: 'widget' }), '*'); } catch (e) {}
    kapat(); setTimeout(kapat, 1200);
  });
  window.addEventListener('message', m => {
    if (m.source !== ifr.contentWindow || typeof m.data !== 'string') return;
    let d; try { d = JSON.parse(m.data); } catch (e) { return; }
    const durum = d.event === 'onStateChange' ? d.info : (d.event === 'infoDelivery' && d.info ? d.info.playerState : null);
    if (d.event === 'onReady') kapat();
    if (durum === 1 && !oynadi) { oynadi = true; kapat(); setTimeout(kapat, 800); }
  });
}
const sonucVideo = v => `<h2>🎬 Şimdi çözümü izle</h2>
    <p class="hz-not">Yanlış ya da emin olmadığın sorunun çözümüne atla:</p>
    <div class="hz-video-atla">${v.s.map((t, i) => `<button class="dugme ikincil" data-t="${t}">${i + 1}. Soru <small>${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}</small></button>`).join('')}</div>
    <div class="hz-video-cerceve"><iframe src="https://www.youtube-nocookie.com/embed/${v.yt}?${YT_GOM}" title="Videolu çözüm" loading="lazy"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
    <p class="hz-not"><a href="${v.yol}">Videonun sayfası: bölümler ve videonun metni →</a></p>`;
// 🔗 her denemenin kendi adresi var: /sinav/<kod>/ (Google ayrı sayfa olarak bulsun; _araclar/sinav_sayfalari.js sayfaları üretir).
// Eski adresler (#/sinav/<kod>) yeni adrese yönlenir. Sayfa başlığı insanların aradığı ifadeyle: "6. Sınıf İngilizce 1. Dönem 1. Yazılı Soruları — Deneme 1"
const yoldakiSinav = () => { const m = /\/sinav\/([a-z0-9-]+)\/?$/i.exec(location.pathname); return m && sinavBul(m[1]) ? m[1] : null; };
// 1. yazılıda aynı senaryonun 3 denemesi var; 2. yazılıda her senaryoya bir sınav (06.12.2026)
const sinavAdi = s => s.yazili === 2 ? `Senaryo ${s.senaryo}` : `Deneme ${s.deneme}`;
const sinavBaslik = s => s.yazili === 2
  ? `${dersAdi(s)} ${s.donem.replace(' Ortak Yazılı', ' Yazılı')} Soruları — Senaryo ${s.senaryo}`
  : `${dersAdi(s)} ${s.donem.replace(' Ortak Yazılı', ' Yazılı')} Soruları (Senaryo ${s.senaryo}) — Deneme ${s.deneme}`;

// 🎯 "Yazılıda neler çıkar?" sayfası (erayhocam-site araclar/seo_sayfalar.py yazili_govde): aynı kural, İngilizce ve her senaryoya bir sınav (20.12.2026)
function yaziliYol(s) {
  if (s.ders !== 'ingilizce') return null;
  const g = SINAVLAR.filter(x => x.ders === 'ingilizce' && x.sinif === s.sinif && x.donem === s.donem && (x.yazili || 1) === (s.yazili || 1));
  if (g.length < 2 || new Set(g.map(x => x.senaryo)).size !== g.length) return null;
  return `/yazili/${s.sinif}-sinif-${s.donem[0]}-donem-${s.yazili || 1}-yazili/`;
}
const yaziliTanit = (yol, baslik, metin, git, sinif) => `<a class="yz-tanit${sinif ? ' ' + sinif : ''}" href="${yol}"><span class="yt-ikon" aria-hidden="true">🎯</span>` +
  `<span class="yt-metin"><b>${baslik}</b><span>${metin}</span></span><span class="yt-git">${git} <span aria-hidden="true">→</span></span></a>`;

function kaydir() { window.scrollTo({ top: 0 }); }

// 🔑 erayhocam.com ortak girişi ('eh-cl-oturum', /ortak/oturum.js): giriş yapmış öğrenci yalnız kendi sınıfının listesini görür,
// sınıf seçimi gösterilmez (kullanıcı kararı 03.12.2026). Deneme sayfalarının kendi adresleri herkese açık kalır (Google).
function benimSinif() {
  try {
    const o = JSON.parse(localStorage.getItem('eh-cl-oturum') || 'null');
    const n = o && o.tur === 'ogrenci' && o.token ? parseInt(o.sinif, 10) : 0;
    return SINIFLAR.includes(n) ? n : 0;
  } catch (e) { return 0; }
}
if (benimSinif() && !window.EHOturum) {   // ad düğmesi + görünüm şeridi (22 sayfayı yeniden üretmemek için buradan yüklenir)
  const sc = document.createElement('script'); sc.src = '/ortak/oturum.js?v=3'; document.head.appendChild(sc);
}

// ---------------- ana sayfa ----------------
function anaSayfa(sinif, ders) {
  document.title = 'Sınava Hazırlık Soruları — İngilizce';
  const hap = (etiket, yol, secili) =>
    `<button class="hap" aria-pressed="${secili}" onclick="location.hash='${yol}'">${etiket}</button>`;
  // yalnız sınavı olan sınıf/ders seçenekleri gösterilir
  const dersler = n => Object.keys(DERSLER).filter(k => SINAVLAR.some(s => s.sinif === n && s.ders === k));
  if (sinif && !dersler(sinif).includes(ders)) ders = dersler(sinif)[0];
  // sınıf seçimi: büyük, tıklanır kartlar (erayhocam.com ortak görünümü)
  const RENK = { 5: '#d39a55', 6: '#3d8aa6', 7: '#5a63b0', 8: '#1c3563' };
  const sinifKartlari = SINIFLAR.map(n => {
    const sayi = SINAVLAR.filter(s => s.sinif === n).length;
    return `<button class="sinif-kart" style="--renk:${RENK[n] || '#3d8aa6'}" aria-pressed="${sinif === n}" onclick="location.hash='#/${n}/${dersler(n).includes(ders) ? ders : dersler(n)[0]}'">` +
      `<b>${n}</b><span>${n}. Sınıf</span><small>${sinif === n ? 'Seçili ✓' : sayi + ' sınav →'}</small></button>`;
  }).join('');
  const dersBolumu = sinif && dersler(sinif).length > 1
    ? `<h2>Ders</h2><div class="grup">${dersler(sinif).map(k => hap(DERSLER[k], `#/${sinif}/${k}`, ders === k)).join('')}</div>` : '';

  let sonuc = '<div class="yakinda">Önce sınıfını seç; ardından sınavlara ulaşabilirsin.</div>';
  if (sinif) {
    const liste = SINAVLAR.filter(s => s.sinif === sinif && s.ders === ders);
    // en yeni yazılı üstte; her yazılı kendi başlığı altında
    const yazililar = [...new Set(liste.map(s => s.yazili || 1))].sort((a, b) => b - a);
    sonuc = yazililar.map(y => {
      const grup = liste.filter(s => (s.yazili || 1) === y).sort((a, b) => a.senaryo - b.senaryo || a.deneme - b.deneme);
      const videolu = grup.some(s => VIDEOLU_COZUM[s.kod]);
      const serit = videolu ? `<a class="video-serit" href="/videolar/yazili-hazirlik/"><span aria-hidden="true">🎬</span><span><b>Videolu çözümler:</b> senaryonu seç, önce çöz, sonra izle.</span><span class="vs-git">Bütün videolar →</span></a>` : '';
      const not = y === 2 ? `<p class="yazili-not">İngilizce yazılısı 11 Ocak 2027 Pazartesi. Her okul bu ${grup.length} senaryodan birini seçecek: şimdiden hepsine çalışabilirsin; okulunun senaryosu belli olunca yalnız onu çöz.</p>` : '';
      const yz = yaziliYol(grup[0]);
      const tanit = yz ? yaziliTanit(yz, `${esc(grup[0].donem.replace(' Ortak Yazılı', ' Yazılı'))}da neler çıkar?`,
        'Senaryonu seç: hangi kazanımdan kaç soru gelecek, kazanım ne demek, hangi konu anlatımı ve kâğıtla çalışmalısın, hepsi tek sayfada.', 'Senaryoları incele') : '';
      return `<h2 class="yazili-baslik">${esc(grup[0].donem)}</h2>${tanit}${serit}${not}<div class="kartlar-liste">${grup.map(kartHtml).join('')}</div>`;
    }).join('');
  }
  if (sinif && sinif === benimSinif()) {   // girişli öğrenci: sınıf kartları yok, doğrudan kendi listesi
    document.title = `${sinif}. Sınıf Sınava Hazırlık Soruları — İngilizce`;
    kok.innerHTML = `<h1>${sinif}. Sınıf Sınava Hazırlık Soruları</h1>
    <p class="alt-baslik">Yazılı sınav formatındaki hazırlık sorularını çöz, ardından cevap anahtarından kendini kontrol et.</p>
    ${dersBolumu ? `<section class="secim">${dersBolumu}</section>` : ''}${sonuc}`;
    return;
  }
  kok.innerHTML = `<h1>Sınava Hazırlık Soruları</h1>
    <p class="alt-baslik">Sınıfını seç; yazılı sınav formatındaki hazırlık sorularını çöz, ardından cevap anahtarından kendini kontrol et.</p>
    <section class="secim"><h2>Sınıfını seç</h2><div class="sinif-izgara">${sinifKartlari}</div>${dersBolumu}</section>${sonuc}`;
}

function kartHtml(s) {
  const adet = s.sorular.length;
  const kaz = s.kazanimlar.map(k => `<span class="etiket">${esc(k.kod.replace(/^ENG\./, ''))}${k.adet > 1 ? ' ×' + k.adet : ''}</span>`).join('');
  return `<a class="sinav-kart" href="/sinav/${s.kod}/">
    <div class="k-baslik">${sinavAdi(s)}</div>
    <div class="k-alt"><b>${esc(dersAdi(s))}</b><br>${esc(s.donem)}${s.yazili === 2 ? '' : ` · Senaryo ${s.senaryo}`}</div>
    <div class="k-alt">${adet} soru · 100 puan</div>
    <div class="etiketler">${kaz}</div>
    ${VIDEOLU_COZUM[s.kod] ? '<div class="k-video">🎬 Videolu çözüm</div>' : ''}
    <div class="k-git">Soruları aç →</div></a>`;
}

// ---------------- sınav sayfası ----------------
function cevapHtml(a, tablo, j) {
  const kabul = (a.kabul || []).filter(k => k && k !== a.cevap);
  const et = tablo ? `${j + 1}.` : `${harf(j)})`;
  return `<div class="a-satir"><div class="a-et">${et}</div><div>
    <div class="a-cevap"><span class="a-etiket">Cevap:</span> ${esc(a.cevap)}</div>
    ${kabul.length ? `<div class="a-kabul">Kabul edilen diğer cevaplar: ${kabul.map(esc).join(' · ')}</div>` : ''}
    ${a.aciklama ? `<div class="a-acik"><b>Nasıl bulunur?</b> ${esc(a.aciklama)}</div>` : ''}</div></div>`;
}

function anahtarKutu(s) {
  const tablo = s.cevap_bicimi === 'tablo';
  return `${s.alt_sorular.map((a, j) => cevapHtml(a, tablo, j)).join('')}
    ${s.puanlama ? `<div class="a-puan"><b>Puanlama ve çözüm yolu:</b> ${esc(s.puanlama)}</div>` : ''}`;
}

// soruyu cevapları yerinde (kırmızı) gösteren kopya: kabul listesi satıra dökülmez
function cevapliHtml(no, q, puan) {
  const kopya = Object.assign({}, q, { alt_sorular: q.alt_sorular.map(a => Object.assign({}, a, { kabul: [] })) });
  return Kagit.soruHtml(no, kopya, puan, 'cevapli');
}

function sinavSayfasi(s) {
  document.title = sinavBaslik(s) + ' | Eray Hocam';
  s.sorular.forEach(q => { q._dizin = 'img'; });
  const puanlar = Kagit.puanDagit(s.sorular);
  Cevapla.yukle(s.kod);   // ✍️ ekranda cevaplama (cevapla.js)
  const sorular = s.sorular.map((q, i) => `<section class="soru-kart" id="s${i + 1}">
      <div class="akis">${Kagit.soruHtml(i + 1, q, puanlar[i], 'ogrenci')}</div>
      <div class="kart-dugmeler"><button class="kontrol-dugme" data-i="${i}">✍️ Kontrol Et</button>
        <button class="cevap-dugme" data-i="${i}">✔ Cevabı Göster</button><span class="hz-soru-ozet" aria-live="polite"></span></div>
      <div class="anahtar" hidden>${anahtarKutu(q)}</div></section>`).join('');
  const tr = typeof KAZANIM_TR === 'object' ? KAZANIM_TR : {};   // Türkçe karşılık: kazanim_tr.js
  const kaz = s.kazanimlar.map(k => `<tr><td class="n">${esc(k.kod)}</td><td>${esc(k.metin)}${tr[k.kod] ? `<span class="kaz-tr" lang="tr">${esc(tr[k.kod])}</span>` : ''}</td><td class="n">${k.adet} soru</td></tr>`).join('');
  kok.innerHTML = `<h1>Sınava Hazırlık Soruları</h1>
    <p class="alt-baslik"><b>${esc(dersAdi(s))}</b> · ${esc(s.donem)} · ${s.yazili === 2 ? '' : `Deneme ${s.deneme} · `}Senaryo ${s.senaryo} · ${s.sorular.length} soru · 100 puan</p>
    ${yaziliYol(s) ? yaziliTanit(yaziliYol(s) + '#senaryo-' + s.senaryo, 'Bu senaryoda neler çıkar?',
      'Bu senaryonun kazanımları Türkçe açıklamalarıyla: hangi kazanımdan kaç soru gelecek, hangi konu anlatımı ve kâğıtla çalışmalısın.', 'Kazanımlara Bak', 'kucuk') : ''}
    ${VIDEOLU_COZUM[s.kod] ? videoKutu(VIDEOLU_COZUM[s.kod]) : ''}
    <div class="arac-cubugu">
      <button class="dugme d-mavi" id="b-yazdir"><span class="i" aria-hidden="true"><img src="/ortak/simge/yazdir.svg" alt="" width="24" height="24"></span>Sınavı Yazdır / PDF</button>
      <button class="dugme d-mavi" id="b-yazdir2" title="Yazı boyutunu gerekirse küçülterek sınavı en fazla 2 sayfaya sığdırır"><span class="i" aria-hidden="true"><img src="/ortak/simge/yazdir.svg" alt="" width="24" height="24"></span>2 Sayfaya Sığdır</button>
      <button class="dugme d-bronz" id="b-anahtar"><span class="i" aria-hidden="true"><img src="/teacher/ikon/cevap-anahtari.webp" alt="" width="24" height="24"></span>Cevap Anahtarını Yazdır</button>
      <button class="dugme d-yesil" id="b-hepsi"><span class="i" aria-hidden="true">👀</span><span>Tüm Cevapları Göster</span></button>
    </div>
    <details class="kazanim-kutu"><summary>Bu Sınavın Kazanımları</summary>
      <table>${kaz}</table></details>
    <p class="hz-bilgi">✍️ <b>Cevaplarını kutulara yaz</b>, sonra her sorunun altındaki <b>Kontrol Et</b>’e bas. En altta toplam puanını görebilirsin. İstersen sınavı yazdırıp kâğıtta da çözebilirsin.</p>
    ${sorular}
    <section class="hz-sonuc-kutu">
      <div class="hz-sonuc-dugmeler"><button class="dugme" id="b-sonuc">📊 Sonucumu Gör</button>
        <button class="dugme ikincil" id="b-bastan">↺ Baştan Çöz</button></div>
      <div id="hz-ozet" aria-live="polite" hidden></div>
      <div id="hz-video" class="hz-video" hidden></div>
      <p class="hz-dipnot">${benimSinif() ? (Cevapla.gider() ? 'Yazdığın cevaplar bu cihazda saklanır. Hangi soruyu doğru, hangisini yanlış yaptığını öğretmenin de görür; ilk cevapların sayılır.'
        : 'Bu cihazda daha önce çözülmüş bir sınav var, sonucu öğretmenine gitmiyor. “Baştan Çöz” deyip kendin çözersen öğretmenin sonucunu görür.') : 'Cevapların yalnız bu cihazda saklanır; sayfayı kapatsan da kaybolmaz.'}</p>
    </section>`;
  document.getElementById('b-yazdir').onclick = () => yazdir(s, false);
  document.getElementById('b-yazdir2').onclick = () => yazdir(s, false, 2);
  document.getElementById('b-anahtar').onclick = () => { s.sorular.forEach((q, i) => Cevapla.bakildi(i)); yazdir(s, true); };
  // 📊 toplam: yalnız kontrol edilen sorular sayılır
  const ozetKutu = document.getElementById('hz-ozet');
  const videoYer = document.getElementById('hz-video');
  const video = VIDEOLU_COZUM[s.kod];
  const ozetCiz = () => {
    Cevapla.gonder(s, puanlar);   // girişli öğrencide sonuç öğretmene kaydedilir
    const acik = Cevapla.sonucAcik();
    if (video) {   // bir kez kurulur: puan yeniden çizilince video baştan başlamasın
      videoYer.hidden = !acik;
      if (acik && !videoYer.firstChild) {
        videoYer.innerHTML = sonucVideo(video);
        const ifr = videoYer.querySelector('iframe');
        altyaziKapali(ifr);
        videoYer.querySelectorAll('[data-t]').forEach(b => { b.onclick = () => {
          ifr.src = `https://www.youtube-nocookie.com/embed/${video.yt}?${YT_GOM}&start=${b.dataset.t}&autoplay=1`;
          ifr.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }; });
      }
    }
    if (!acik) { ozetKutu.hidden = true; return; }
    const t = Cevapla.hesapla(s, puanlar);
    ozetKutu.hidden = false;
    ozetKutu.innerHTML = `<div class="hz-puan"><b>${t.puan}</b><span>/ 100 puan</span></div>
      <div class="hz-sayilar"><span class="iyi">✅ ${t.dogru} doğru</span><span class="kotu">✗ ${t.yanlis} farklı / yanlış</span><span>⬜ ${t.bos} boş</span>${t.bekliyor ? `<span class="oz">✍️ ${t.bekliyor} kendin değerlendir</span>` : ''}</div>
      ${t.bekliyor ? '<p class="hz-not">Yazma sorularında örnek cevabın altındaki “Doğru say / Yanlış” düğmeleriyle kendini değerlendir; puanın güncellenir.</p>' : ''}
      <p class="hz-not">Bu puan yaklaşıktır: kısmi puan verilmez, anahtarda olmayan doğru bir cevap “farklı” görünebilir. Emin olamadığın cevabı öğretmenine sor.</p>`;
  };
  const ayarla = (kart, ac) => {
    const i = +kart.querySelector('.cevap-dugme').dataset.i;
    if (ac) Cevapla.bakildi(i);
    kart.querySelector('.akis').innerHTML = ac ? cevapliHtml(i + 1, s.sorular[i], puanlar[i])
      : Kagit.soruHtml(i + 1, s.sorular[i], puanlar[i], 'ogrenci');
    Cevapla.kur(kart, s.sorular[i], i, ozetCiz);   // yeniden çizilen akışa kutular ve yazılan cevaplar geri gelir
    kart.querySelector('.anahtar').hidden = !ac;
    kart.querySelector('.cevap-dugme').textContent = ac ? '✔ Cevabı Gizle' : '✔ Cevabı Göster';
    kart.classList.toggle('acik', ac);
  };
  kok.querySelectorAll('.soru-kart').forEach((k, i) => {
    Cevapla.kur(k, s.sorular[i], i, ozetCiz);
    k.querySelector('.cevap-dugme').onclick = () => ayarla(k, !k.classList.contains('acik'));
  });
  document.getElementById('b-sonuc').onclick = () => {
    Cevapla.sonucAc(true);   // önce: sonuç açıkken boş kutularda da doğru cevap yazar
    kok.querySelectorAll('.soru-kart').forEach((k, i) => Cevapla.kontrol(k, s.sorular[i], i));
    Cevapla.acildi();   // boşların cevabı artık göründü: sonradan yazılan sayılmaz
    ozetCiz();
    ozetKutu.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };
  document.getElementById('b-bastan').onclick = () => {
    if (!confirm('Bu sınavdaki bütün cevapların silinsin mi?')) return;
    Cevapla.sifirla(); sinavSayfasi(s); kaydir();
  };
  ozetCiz();
  const hepsi = document.getElementById('b-hepsi');
  hepsi.onclick = () => {
    const ac = hepsi.dataset.ac !== '1';
    kok.querySelectorAll('.soru-kart').forEach(k => ayarla(k, ac));
    hepsi.dataset.ac = ac ? '1' : '0';
    hepsi.lastElementChild.textContent = ac ? 'Tüm Cevapları Gizle' : 'Tüm Cevapları Göster';
  };
}

// ---------------- yazdırma (A4 sayfalar, Sınav Sistemi kâğıdıyla aynı çizici) ----------------
function baslikHtml(s) {
  return `<div class="kb"><div class="kb-ust"><div class="kb-yazi">
      <div class="kb-yil">${esc(s.donem.toLocaleUpperCase('tr-TR'))} · SENARYO ${s.senaryo}${s.yazili === 2 ? '' : ` · DENEME ${s.deneme}`}</div>
      <div class="kb-okul">SINAVA HAZIRLIK SORULARI</div>
      <div class="kb-sinav">${esc(dersAdi(s).toLocaleUpperCase('tr-TR'))}</div></div>
      <div class="kb-puan">PUAN</div></div>
    <div class="kb-ogrenci"><div><b>Adı Soyadı:</b></div><div><b>Sınıf:</b></div><div><b>No:</b></div></div></div>`;
}

function anahtarBaskiBloklari(s, puanlar) {
  return [`<div class="ak-baslik">Sınava Hazırlık Soruları — ${esc(dersAdi(s))} · ${esc(s.donem)} · ${sinavAdi(s)} — Cevap Anahtarı</div>`,
    ...s.sorular.map((q, i) => {
      const tablo = q.cevap_bicimi === 'tablo';
      const satir = q.alt_sorular.map((a, j) => {
        const kabul = (a.kabul || []).filter(k => k && k !== a.cevap);
        return `<div class="ak-satir"><b>${tablo ? (j + 1) + '.' : harf(j) + ')'}</b> ${a.soru ? `<span class="kbl">${esc(a.soru)} →</span> ` : ''}<b>${esc(a.cevap)}</b>` +
          (kabul.length ? ` <span class="kbl">/ ${kabul.map(esc).join(' / ')}</span>` : '') +
          (a.aciklama ? `<div class="ak-not">${esc(a.aciklama)}</div>` : '') + '</div>';
      }).join('');
      return `<div class="ak-blok"><div class="ak-ust"><b>Question ${i + 1}</b><span class="kazanim">${esc(q.kazanim)}</span></div>${satir}` +
        (q.puanlama ? `<div class="ak-not"><b>Puanlama:</b> ${esc(q.puanlama)}</div>` : '') + '</div>';
    })];
}

async function yazdir(s, anahtar, sayfa) {   // sayfa: verilirse o sayfa sayısına sığdırır (yazı küçülür)
  const baski = document.getElementById('baski');
  baski.hidden = false;
  const puanlar = Kagit.puanDagit(s.sorular);
  const bloklar = anahtar ? anahtarBaskiBloklari(s, puanlar)
    : [baslikHtml(s), ...s.sorular.map((q, i) => Kagit.soruHtml(i + 1, q, puanlar[i], 'ogrenci'))];
  await Kagit.diz(baski, bloklar, { sayfa: sayfa || 'oto', yay: false, altBilgi: `Sınava Hazırlık Soruları · ${dersAdi(s)} · ${s.yazili === 2 ? '2. Yazılı · ' : ''}${sinavAdi(s)} · erayhocam.com` });
  document.body.classList.add('yazdiriyor');
  const bitir = () => { document.body.classList.remove('yazdiriyor'); baski.hidden = true; baski.innerHTML = ''; };
  window.addEventListener('afterprint', bitir, { once: true });
  window.print();
}

// ---------------- yönlendirme ----------------
function geriAyarla(hedef) {   // sol üstteki GERİ düğmesi: sınav → sınıf listesi → ana sayfa
  const d = document.getElementById('geri-dugme');
  d.hidden = !hedef;
  d.onclick = () => { if (yoldakiSinav()) location.href = '/sinav/' + hedef; else location.hash = hedef; };
}

function yonlendir() {
  const p = location.hash.replace(/^#\/?/, '').split('/');
  const yoldaki = yoldakiSinav();
  if (p[0] === 'sinav' && sinavBul(p[1])) { location.replace('/sinav/' + p[1] + '/'); return; }   // eski adres → yeni adres
  if (yoldaki && p[0]) { location.href = '/sinav/' + location.hash; return; }                      // sınav sayfasında liste adresi istendi
  const sinav = yoldaki ? sinavBul(yoldaki) : null;
  document.body.classList.toggle('sinav-ici', !!sinav);   // deneme açıkken büyük "ÖNEMLİ BİLGİ" kutusu gizlenir (soruyu aşağı itmesin); liste sayfalarında görünür
  const ben = benimSinif();
  const tum = document.querySelector('.tum-sinavlar');   // bütün sınavların listesi: girişli öğrenci yalnız kendi sınıfını görür
  if (tum) tum.hidden = !!ben;
  geriAyarla(sinav ? `#/${sinav.sinif}/${sinav.ders}` : !ben && SINIFLAR.includes(+p[0]) ? '#/' : '');
  if (sinav) sinavSayfasi(sinav);
  else if (ben) anaSayfa(ben, +p[0] === ben && p[1] ? p[1] : 'ingilizce');   // başka sınıf / sınıf seçimi istense de kendi sınıfı
  else if (SINIFLAR.includes(+p[0])) anaSayfa(+p[0], p[1] || 'ingilizce');
  else anaSayfa(null, null);
  kaydir();
  sayac();
}

// Ziyaret sayacı artık erayhocam.com ortak sayacı (/ortak/sayac.js, sayfa geçişlerini kendisi sayar)
function sayac() {}
// renk teması (varsayılan Frost); seçim bu cihazda hatırlanır
function tonAyarla(ton) {
  if (ton === 'frost') document.documentElement.removeAttribute('data-ton'); else document.documentElement.setAttribute('data-ton', ton);
  document.querySelectorAll('.ton').forEach(b => b.setAttribute('aria-pressed', b.dataset.ton === ton ? 'true' : 'false'));
  try { localStorage.setItem('hazirlik-ton', ton); } catch (e) { /* kayıt yoksa da çalışır */ }
}
(function () {
  let ton = 'frost';
  try { ton = localStorage.getItem('hazirlik-ton') || 'frost'; } catch (e) {}
  if (!['frost', 'aurora', 'ocean', 'sunset'].includes(ton)) ton = 'frost';
  tonAyarla(ton);
  document.querySelectorAll('.ton').forEach(b => { b.onclick = () => tonAyarla(b.dataset.ton); });
})();
window.addEventListener('hashchange', yonlendir);
try {
  yonlendir();
  kok.setAttribute('data-hazir', '1');
} catch (e) {
  kok.innerHTML = '<p class="yukleme-hata"><b>Sayfa açılırken bir sorun oluştu.</b><br>Sayfayı yenileyin ya da tarayıcınızı güncelleyin.</p>';
}
