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
};
