<picture>
  <source media="(prefers-color-scheme: dark)" srcset="panel/public/mihenk-logo-dark.svg">
  <img src="panel/public/mihenk-logo.svg" alt="Mihenk" height="56">
</picture>

Detects fast-spreading claims on social media early and matches them with earlier fact-checks.

## Proje hakkında

### Amaç
Sosyal medyada yanlış iddialar çok hızlı yayılıyor ve doğrulama ekipleri hepsine aynı anda yetişemiyor. Üstelik daha önce yalanlanmış iddialar bile farklı cümlelerle yeniden dolaşıma giriyor.

Mihenk, kısa sürede geniş kitleye ulaşan iddiaları erken yakalar. Aynı iddiayı farklı kelimelerle anlatan paylaşımları tek başlık altında toplar, iddianın daha önce yalanlanıp yalanlanmadığını kontrol eder ve yeni iddiaları yayılma hızına ve erişimine göre sıralayarak uzmanın önüne koyar.

Böylece dezenformasyonla mücadele eden ekiplerin ve kurumların iletişim birimlerinin en önemli iddialara en hızlı şekilde odaklanması sağlanır. Bir iddianın doğru ya da yanlış olduğuna yapay zekâ değil, uzman karar verir.


### Kapsam
**İçinde:**
- Kısa sürede geniş kitleye ulaşan iddiaları yakalama (ayarlanabilir yankı eşiği; başlangıç değeri 10 hesap, doğru değer gerçek veriyle belirlenecek)
- Aynı iddiayı farklı kelimelerle anlatan paylaşımları gruplama
- İddiaları DMM'nin daha önceki yalanlamalarıyla eşleştirme
- Yankı skoruna göre sıralama ve hız alarmı - skorun bileşenleri: hesap sayısı, yayılma hızı, etkileşim (beğeni, yeniden paylaşım, yanıt) ve görüntülenme
- İddianın ilgili olduğu kurumu belirleme
- Uzman onayıyla yalanlama taslağı hazırlama
- Bunların hepsini gösteren panel
  
**Dışında (gelecek plan):**
- Koordineli yayılım işaretlerini tespit etme
- Eski fotoğraf ve videoların yeniden dolaşıma girmesini yakalama
- Yalanlamanın yayılmayı ne kadar yavaşlattığını ölçme
- X dışındaki platformları destekleme

### Başarı ölçütü
Sistem, kendi hazırladığım test setinde ölçülür:
- **Doğru gruplama:** Aynı iddiayı anlatan cümlelerin ne kadarı aynı başlık altında toplanıyor?
- **Doğru eşleşme:** Tweet benzeri cümlelerin ne kadarında, DMM'nin ilgili yalanlaması ilk sırada bulunuyor?
- **Yanlış alarm:** Hiçbir yalanlamayla ilgisi olmayan cümlelerin ne kadarı yanlışlıkla bir yalanlamayla eşleştiriliyor? Bu oran düşük olmalı, çünkü her yanlış alarm uzmanın zamanını boşa harcar.
- **Uzmanın iş yükü:** Gerçek veriyle yapılan denemede, farklı eşik değerleri günde kaç uyarı üretiyor?

İlk ölçüm 29.12.2026'da, 509 cümlelik test setinde, 0.5 eşiğiyle yapıldı:

| Ölçüt | İlk ölçüm | Hedef |
|---|---|---|
| Doğru eşleşme | %89 | >= %89 |
| Yakalama (0.5 eşiğinde) | %85 | >= %85 |
| Yanlış alarm, alakasız cümleler | %2 | <= %2 |
| Yanlış alarm, benzer cümleler | %62 | Düşürülecek |
| Doğru gruplama | Ölçülmedi | İlk ölçümden sonra |
| Uzmanın iş yükü | Gerçek veriyle ölçülecek | Uzmanla belirlenecek |

Sayısal hedefler, daha güçlü bir modelin denenmesinden ve uzmanın günde kaç uyarıya bakabileceği öğrenildikten sonra konacak.


### Teslimatlar
- Çalışan bir panel (React)
- Gruplama ve eşleştirme kodu (Python)
- Test seti: DMM'nin yalanladığı 100 iddia, her biri için tweet benzeri cümleler ve hiçbir yalanlamayla ilgisi olmayan kontrol cümleleri
- Ölçüm raporu: sonuçlar, hata analizi ve eşik denemesi
- 2 dakikalık demo videosu
