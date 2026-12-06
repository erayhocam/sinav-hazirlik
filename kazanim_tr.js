/* Kazanımların Türkçe karşılıkları (05.12.2026): deneme sayfasındaki "Bu sınavın kazanımları" tablosunda İngilizce asıl metnin altında görünür.
   veri.js sınav sisteminden gelir, ona dokunulmaz; yeni bir kazanım eklenince karşılığını buraya yazın (yoksa yalnız İngilizcesi görünür).
   Sonra deneme sayfalarını yeniden üretin: node _araclar/sinav_sayfalari.js */
const KAZANIM_TR = {
  // 5. sınıf · School Life — okuldaki kişiler, yerler ve kurallar; okul kulüpleri; ülkeler; millî gün ve bayramlar
  'ENG.5.1.R2': 'Okul hayatı konusundaki (okuldaki kişiler, yerler ve kurallar; okul kulüpleri; ülkeler; millî gün ve bayramlar) bir metne ve görsellere hızlıca göz gezdirerek genel bilgi edinebilir.',
  'ENG.5.1.R3': 'Okul hayatı konusundaki bir metni dikkatle okuyarak anlamını çıkarabilir.',
  'ENG.5.1.V1': 'Okul hayatı konusunun kelimelerini doğru seçip iletişim kurarken yerinde ve doğal biçimde kullanabilir.',
  'ENG.5.1.G1': 'Okul hayatı konusunun dil bilgisi yapılarını doğru seçip iletişim kurarken yerinde ve doğal biçimde kullanabilir.',
  'ENG.5.1.W3': 'Okul hayatı konusunda verilen yazma görevini, gösterilen örnekten yararlanarak düzenleyip yazabilir.',
  // 6. sınıf · School Life — okuldaki görev ve sorumluluklar; okul rutinleri; millî gün ve bayramlar
  'ENG.6.1.R2': 'Okul hayatı konusundaki (okuldaki görev ve sorumluluklar; okul rutinleri; millî gün ve bayramlar) bir metne ve görsellere hızlıca göz gezdirerek genel bilgi edinebilir.',
  'ENG.6.1.R3': 'Okul hayatı konusundaki bir metni dikkatle okuyarak anlamını çıkarabilir.',
  'ENG.6.1.V1': 'Okul hayatı konusunun kelimelerini doğru seçip iletişim kurarken yerinde ve doğal biçimde kullanabilir.',
  'ENG.6.1.G1': 'Okul hayatı konusunun dil bilgisi yapılarını doğru seçip iletişim kurarken yerinde ve doğal biçimde kullanabilir.',
  'ENG.6.1.W3': 'Okul hayatı konusunda verilen yazma görevini, gösterilen örnekten yararlanarak düzenleyip yazabilir.',
  'ENG.6.1.W4': 'Okul hayatı konusunda verilen yazma görevini kendi başına yazabilir.',
  // 7. sınıf (seçmeli)
  'E7.1.R1': 'Dış görünüş, kişilik ve karşılaştırmalarla ilgili, açıklama ve gerekçe içeren basit bir metni anlayabilir.',
  'E7.1.W1': 'İnsanları karşılaştıran basit metinler yazabilir.',
  'E7.2.R1': 'Sporla ilgili kısa ve basit metinleri anlayabilir.',
  'E7.2.W1': 'Sıklık zarflarını (always, usually, sometimes, never…) kullanarak günlük rutinler ve etkinlikler hakkında yazabilir.',
  // 8. sınıf
  'E8.1.R1': 'Arkadaşlıkla ilgili kısa ve basit metinleri anlayabilir.',
  'E8.1.R2': 'Kısa ve basit davet mektuplarını, kartlarını ve e-postalarını anlayabilir.',
  'E8.2.R1': 'Gençlerin düzenli olarak yaptığı etkinliklerle ilgili kısa ve basit metinleri anlayabilir.',
  'E8.2.W1': 'Gençlerin düzenli olarak yaptığı etkinlikler hakkında kısa ve basit bir paragraf yazabilir.',

  // ---- 1. Dönem 2. Ortak Yazılı (06.12.2026) ----
  // 5. sınıf
  'ENG.5.1.W4': 'Okul hayatı konusunda verilen yazma görevini kendi başına yazabilir.',
  'ENG.5.2.R2': 'Sınıf hayatı konusundaki (sınıf kuralları ve sınıf dili; okul dersleri; ders programı; sınıf eşyaları; haftanın günleri; saat) bir metne ve görsellere hızlıca göz gezdirerek genel bilgi edinebilir.',
  'ENG.5.2.R3': 'Sınıf hayatı konusundaki bir metni dikkatle okuyarak anlamını çıkarabilir.',
  'ENG.5.2.V1': 'Sınıf hayatı konusunun kelimelerini doğru seçip iletişim kurarken yerinde ve doğal biçimde kullanabilir.',
  'ENG.5.2.G1': 'Sınıf hayatı konusunun dil bilgisi yapılarını doğru seçip iletişim kurarken yerinde ve doğal biçimde kullanabilir.',
  'ENG.5.2.W3': 'Sınıf hayatı konusunda verilen yazma görevini, gösterilen örnekten yararlanarak düzenleyip yazabilir.',
  'ENG.5.2.W4': 'Sınıf hayatı konusunda verilen yazma görevini kendi başına yazabilir.',
  'ENG.5.3.R2': 'Kişisel hayat konusundaki (vücudun bölümleri ve fiziksel özellikler; kıyafetler; günlük rutinler ve etkinlikler) bir metne ve görsellere hızlıca göz gezdirerek genel bilgi edinebilir.',
  'ENG.5.3.R3': 'Kişisel hayat konusundaki bir metni dikkatle okuyarak anlamını çıkarabilir.',
  'ENG.5.3.V1': 'Kişisel hayat konusunun kelimelerini doğru seçip iletişim kurarken yerinde ve doğal biçimde kullanabilir.',
  'ENG.5.3.G1': 'Kişisel hayat konusunun dil bilgisi yapılarını doğru seçip iletişim kurarken yerinde ve doğal biçimde kullanabilir.',
  'ENG.5.3.W3': 'Kişisel hayat konusunda verilen yazma görevini, gösterilen örnekten yararlanarak düzenleyip yazabilir.',
  // 6. sınıf
  'ENG.6.2.R2': 'Sınıf hayatı konusundaki (günlük ve ders çalışma rutinleri; sınıftaki öğrenme etkinlikleri; 100-500 arası sayılar; 1-50 sıra sayıları) bir metne ve görsellere hızlıca göz gezdirerek genel bilgi edinebilir.',
  'ENG.6.2.R3': 'Sınıf hayatı konusundaki bir metni dikkatle okuyarak anlamını çıkarabilir.',
  'ENG.6.2.V1': 'Sınıf hayatı konusunun kelimelerini doğru seçip iletişim kurarken yerinde ve doğal biçimde kullanabilir.',
  'ENG.6.2.G1': 'Sınıf hayatı konusunun dil bilgisi yapılarını doğru seçip iletişim kurarken yerinde ve doğal biçimde kullanabilir.',
  'ENG.6.2.W3': 'Sınıf hayatı konusunda verilen yazma görevini, gösterilen örnekten yararlanarak düzenleyip yazabilir.',
  'ENG.6.2.W4': 'Sınıf hayatı konusunda verilen yazma görevini kendi başına yazabilir.',
  'ENG.6.3.R2': 'Kişisel hayat konusundaki (vücudun bölümleri, dış görünüş ve kıyafetler; kişilik ve karakter) bir metne ve görsellere hızlıca göz gezdirerek genel bilgi edinebilir.',
  'ENG.6.3.R3': 'Kişisel hayat konusundaki bir metni dikkatle okuyarak anlamını çıkarabilir.',
  'ENG.6.3.V1': 'Kişisel hayat konusunun kelimelerini doğru seçip iletişim kurarken yerinde ve doğal biçimde kullanabilir.',
  'ENG.6.3.G1': 'Kişisel hayat konusunun dil bilgisi yapılarını doğru seçip iletişim kurarken yerinde ve doğal biçimde kullanabilir.',
  'ENG.6.3.W3': 'Kişisel hayat konusunda verilen yazma görevini, gösterilen örnekten yararlanarak düzenleyip yazabilir.',
  'ENG.6.3.W4': 'Kişisel hayat konusunda verilen yazma görevini kendi başına yazabilir.',
  // 7. sınıf
  'E7.3.R1': 'Geçmişteki olaylarla ilgili yazılı metinlerde adlar ve tarihler gibi belirli bilgileri bulabilir.',
  'E7.3.W1': 'Geçmişteki olaylar hakkında kısa ve basit bir rapor yazabilir.',
  'E7.4.R1': 'Açıklama ve gerekçe içeren, geçmiş ve şimdiki olaylarla ilgili basit metinleri anlayabilir.',
  'E7.4.R2': 'Basit metinlerde vahşi hayvanların adlarını bulabilir.',
  'E7.4.W1': 'Vahşi yaşamı anlatan kısa yazılar yazabilir.',
  'E7.5.R1': 'Günlük rutinler ve tercihlerle ilgili basit metinleri anlayabilir.',
  'E7.5.R2': 'Geçmişteki olaylarla ilgili basit metinleri anlayabilir.',
  // 8. sınıf
  'E8.1.W1': 'Bir parti davetine cevap olarak, gelemeyeceğini gerekçesiyle bildiren kısa ve basit bir özür mektubu yazabilir.',
  'E8.3.R1': 'Bir işlemi (yemek tarifi gibi) anlatan kısa metinlerin genel anlamını kavrayabilir.',
  'E8.3.R2': 'Metindeki bilmediği kelimelerin anlamını metinden tahmin edebilir.',
  'E8.3.W1': 'Bağlaçlar (first, then, next, finally…) kullanarak bir işlemi anlatan basit cümleler yazabilir.',
  'E8.4.R1': 'İlgili kelimeleri içeren kısa ve basit metinleri anlayabilir.',
  'E8.4.W1': 'Kısa ve basit konuşmalar (diyaloglar) yazabilir.',
  'E8.5.R1': 'İnternet alışkanlıklarıyla ilgili kısa ve basit metinlerin ana fikrini bulabilir.',
  'E8.5.R2': 'Çeşitli metinlerde internetle ilgili belirli bilgileri bulabilir.',
};
