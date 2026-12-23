/* 🔗 Denemelerin kendi sayfaları: /sinav/<kod>/index.html (Google her denemeyi ayrı sayfa olarak bulsun).
     node _araclar/sinav_sayfalari.js

   Her deneme yerel Chrome'da (başsız) bir kez açılır; uygulamanın çizdiği içerik (<main id="uygulama">) sayfanın içine yazılır.
   Böylece Google soruları, metinleri ve kazanımları JavaScript çalıştırmadan okur; ziyaretçide uygulama aynı içeriği yeniden çizer.
   Başlık, açıklama, canonical ve sayfa yolu (JSON-LD) her denemeye özel. Şablon: index.html (o anki hâli).
   veri.js ya da index.html değişince (soru, deneme, sürüm numarası) yeniden çalıştırın; sonra erayhocam-site'ta
   araclar/seo_sayfalar.py site haritasını yeniler (bu klasörlerden okur).
   Eski adresler (#/sinav/<kod>) uygulama içinde yeni adrese yönlenir (uygulama.js). */
const fs = require('fs'), path = require('path'), http = require('http'), { execFile } = require('child_process');
const calistir = (k, a, o) => new Promise((ok, red) => execFile(k, a, o, (e, out) => e ? red(e) : ok(out)));   // eşzamansız: yerel sunucu bu arada cevap verebilsin

const KOK = path.resolve(__dirname, '..');
const ORTAK = 'D:/Projelerim/erayhocam-site/ortak';   // /ortak/tema.css, logolar (canlıda ana siteden gelir)
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const PROFIL = 'D:/DevCache/chrome-sinav-sayfalari';
const SITE = 'https://erayhocam.com';
const DERSLER = { ingilizce: 'İngilizce', secmeli: 'Seçmeli İngilizce' };

const SINAVLAR = new Function(fs.readFileSync(path.join(KOK, 'veri.js'), 'utf8') + '; return SINAVLAR;')();
const dersAdi = s => `${s.sinif}. Sınıf ${DERSLER[s.ders]}`;
const sinavBaslik = s => s.yazili === 2   // uygulama.js ile aynı
  ? `${dersAdi(s)} ${s.donem.replace(' Ortak Yazılı', ' Yazılı')} Soruları — Senaryo ${s.senaryo}`
  : `${dersAdi(s)} ${s.donem.replace(' Ortak Yazılı', ' Yazılı')} Soruları (Senaryo ${s.senaryo}) — Deneme ${s.deneme}`;
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const TIP = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.json': 'application/json',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.ico': 'image/x-icon', '.webp': 'image/webp' };
const sunucu = http.createServer((q, r) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  let f = null;
  if (u.startsWith('/ortak/')) f = path.join(ORTAK, u.slice(7));
  else if (u.startsWith('/sinav/')) {
    f = path.join(KOK, u.slice(7));
    if (u.endsWith('/')) f = /^\/sinav\/[a-z0-9-]+\/$/i.test(u) ? path.join(KOK, 'index.html') : path.join(f, 'index.html');   // /sinav/<kod>/ → uygulama
  }
  if (!f || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  let d = fs.readFileSync(f);
  if (f.endsWith('index.html')) d = String(d).replace(/<script src="\/ortak\/sayac\.js[^>]*><\/script>/, '');   // sayaç çalışmasın
  r.writeHead(200, { 'Content-Type': TIP[path.extname(f)] || 'application/octet-stream' }); r.end(d);
});

function aciklama(s) {
  // Google başlığın altında ~155 karakter gösterir: cümleler sığdığı kadar eklenir, yarım cümle kalmaz.
  // Kazanım kodları (E7.1.R1 …) burada yok; sayfanın kendisinde duruyorlar (05.12.2026).
  const temalar = [...new Set(s.sorular.map(q => q.tema_adi).filter(Boolean))];
  const cumleler = [
    s.yazili === 2
      ? `${dersAdi(s)} ${s.donem.replace(' Ortak Yazılı', ' yazılı')} Senaryo ${s.senaryo} hazırlık soruları: ${s.sorular.length} soru, 100 puan.`
      : `${dersAdi(s)} ${s.donem.replace(' Ortak Yazılı', ' yazılı')} hazırlık soruları (Deneme ${s.deneme}): ${s.sorular.length} soru, 100 puan.`,
    temalar.length ? `${temalar.length > 1 ? 'Temalar' : 'Tema'}: ${temalar.join(', ')}.` : '',
    'Cevap anahtarı var; yazdırılabilir.',
  ].filter(Boolean);
  let ac = cumleler[0];
  for (const c of cumleler.slice(1)) if ((ac + ' ' + c).length <= 155) ac += ' ' + c;
  return ac;
}

function sayfa(sablon, s, main) {
  const url = `${SITE}/sinav/${s.kod}/`, baslik = sinavBaslik(s) + ' | Eray Hocam', ac = aciklama(s);
  const ld = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Ana sayfa', item: SITE + '/' },
    { '@type': 'ListItem', position: 2, name: 'Sınava Hazırlık', item: SITE + '/sinav/' },
    { '@type': 'ListItem', position: 3, name: sinavBaslik(s), item: url }] };
  let h = sablon;
  const degis = (re, yeni) => { if (!re.test(h)) throw new Error('şablonda bulunamadı: ' + re); h = h.replace(re, yeni); };
  degis(/<title>[^<]*<\/title>/, `<title>${esc(baslik)}</title>`);
  degis(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(ac)}">`);
  degis(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${url}">`);
  degis(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(baslik)}">`);
  degis(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(ac)}">`);
  degis(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${url}">`);
  degis(/<script type="application\/ld\+json">.*?<\/script>/s, `<script type="application/ld+json">${JSON.stringify(ld)}</script>`);
  degis(/<body>/, '<body class="sinav-ici">');
  degis(/<main id="uygulama">[\s\S]*?<\/main>/, `<main id="uygulama">${main}</main>`);
  return `<!-- Otomatik üretildi: _araclar/sinav_sayfalari.js (elle düzenlemeyin; index.html / veri.js değişince yeniden üretin) -->\n` + h;
}

// 🔗 Bütün sınavlara düz bağlantı (23.12.2026): liste JavaScript ile ve yalnız seçili sınıf için çizildiğinden Google /sinav/ sayfasında
// sınavlara bağlantı göremiyordu. index.html'e yazılır, şablondan deneme sayfalarına da geçer; girişli öğrencide uygulama.js gizler.
function tumSinavlar() {
  const kart = n => {
    const l = SINAVLAR.filter(s => s.sinif === n), gruplar = [...new Set(l.map(s => s.donem + '|' + s.ders))].sort((a, b) => (/2\. Ortak/.test(b) - /2\. Ortak/.test(a)) || (/ingilizce$/.test(b) - /ingilizce$/.test(a)));
    const yol = `/yazili/${n}-sinif-1-donem-2-yazili/`;
    return `<div class="ts-kart"><h3>${n}. Sınıf</h3>` + gruplar.map(g => {
      const [donem, ders] = g.split('|');
      const li = l.filter(s => s.donem === donem && s.ders === ders).sort((a, b) => a.senaryo - b.senaryo || a.deneme - b.deneme)
        .map(s => `<a href="/sinav/${s.kod}/">${s.yazili === 2 ? 'Senaryo ' + s.senaryo : 'Deneme ' + s.deneme}</a>`).join(' ');
      return `<p><b>${ders === 'ingilizce' ? '' : DERSLER[ders] + ' '}${donem.replace(' Ortak Yazılı', ' Yazılı')}</b><br>${li}</p>`;
    }).join('') + `<p><a href="${yol}">2. Yazılıda neler çıkar?</a></p></div>`;
  };
  return `<nav class="tum-sinavlar" aria-labelledby="ts-baslik"><h2 id="ts-baslik">Bütün hazırlık sınavları</h2><div class="ts-izgara">${[5, 6, 7, 8].map(kart).join('')}</div>` +
    '<p class="ts-alt"><a href="/yazili/">İngilizce yazılıda neler çıkar?</a> · <a href="/yazili/meb-hazirlik-1-donem-2/">MEB hazırlık soruları ve cevapları</a> · <a href="/videolar/yazili-hazirlik/">Videolu çözümler</a></p></nav>';
}
{
  const f = path.join(KOK, 'index.html'), h = fs.readFileSync(f, 'utf8'), re = /(<!-- TUM-SINAVLAR:[^>]*-->)[\s\S]*?(<!-- \/TUM-SINAVLAR -->)/;
  if (!re.test(h)) throw new Error('index.html içinde TUM-SINAVLAR işareti yok');
  fs.writeFileSync(f, h.replace(re, (_, a, b) => a + tumSinavlar() + b), 'utf8');
}

sunucu.listen(0, '127.0.0.1', async () => {
  const port = sunucu.address().port, sablon = fs.readFileSync(path.join(KOK, 'index.html'), 'utf8');
  let n = 0; const hatalar = [];
  for (const s of SINAVLAR) {
    let dom = '';
    try {
      dom = await calistir(CHROME, ['--headless=new', '--disable-gpu', '--no-first-run', `--user-data-dir=${PROFIL}`, '--virtual-time-budget=6000',
        '--dump-dom', `http://127.0.0.1:${port}/sinav/${s.kod}/`], { encoding: 'utf8', timeout: 90000, maxBuffer: 64 * 1024 * 1024 });
    } catch (e) { hatalar.push(s.kod + ' (chrome)'); continue; }
    const m = /<main id="uygulama"[^>]*>([\s\S]*?)<\/main>/.exec(dom);
    if (!m || !m[1].includes('soru-kart') || !m[1].includes('cevap-dugme')) { hatalar.push(s.kod + ' (içerik yok)'); continue; }
    const klasor = path.join(KOK, s.kod);
    fs.mkdirSync(klasor, { recursive: true });
    fs.writeFileSync(path.join(klasor, 'index.html'), sayfa(sablon, s, m[1].trim()), 'utf8');
    n++;
  }
  // artık olmayan denemelerin klasörleri silinir (yalnız bu betiğin ürettikleri)
  for (const d of fs.readdirSync(KOK)) {
    const f = path.join(KOK, d, 'index.html');
    if (!SINAVLAR.some(s => s.kod === d) && fs.existsSync(f) && fs.readFileSync(f, 'utf8').startsWith('<!-- Otomatik üretildi: _araclar/sinav_sayfalari.js')) {
      fs.rmSync(path.join(KOK, d), { recursive: true }); console.log('silindi:', d);
    }
  }
  // öğretmen panelindeki "Hazırlık sınavları" ekranı için küçük özet (erayhocam-site ogretmen.js hz*)
  fs.writeFileSync(path.join(KOK, 'panel.json'), JSON.stringify(SINAVLAR.map(s => ({ kod: s.kod, sinif: s.sinif, ders: s.ders, yazili: s.yazili || 1, donem: s.donem, senaryo: s.senaryo, deneme: s.deneme,
    s: s.sorular.map(q => ({ k: q.kazanim, t: q.tema_adi, y: q.yonerge, a: q.alt_sorular.map(a => [a.soru, a.cevap]) })) }))), 'utf8');
  sunucu.close();
  console.log(`${n} deneme sayfası üretildi${hatalar.length ? '; HATA: ' + hatalar.join(', ') : ''}`);
  if (hatalar.length) process.exitCode = 1;
});
