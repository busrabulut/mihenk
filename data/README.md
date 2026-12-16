# Test veri seti

Bu klasörde Mihenk'in doğruluğunu ölçmek için hazırlanan test seti var. Set iki dosyadan oluşuyor:

- `claims.csv`: cevap anahtarı, yani DMM'nin yanlışlığını gösterdiği 100 iddia
- `posts.csv`: sisteme verilecek 509 tweet benzeri cümle

Cümleler gerçek kullanıcı paylaşımı değil. Gerçek X akışını taklit edecek şekilde elle yazıldı.

## Özet

| | Sayı |
|---|---|
| İddia | 100 (19 farklı bültenden, sayı 180–210) |
| Test cümlesi | 509 |
| İddiayı yayan cümle | 409 |
| Kontrol cümlesi | 100 (50 benzer, 50 alakasız) |

## claims.csv

| Sütun | Açıklama |
|---|---|
| `id` | İddia numarası (1–100) |
| `claim` | İddianın tek cümlelik hali, bültendeki ifadeye sadık kalınarak |
| `bulletin_no` | İddianın yer aldığı Dezenformasyon Bülteni sayısı |
| `source_url` | Bültenin PDF bağlantısı |
| `institution` | İddianın yönlendirileceği kurum (örneğin Sağlık Bakanlığı). 49 iddiada dolu; boşsa iddia belirli bir kuruma ait değil |
| `type` | `siyasi`, `gündelik` ya da `hassas` |

### Tür kuralları

Her iddiaya tek bir tür verildi:

- **siyasi:** siyasetçiler, partiler, dış politika, askeri konular, ulusal ve ideolojik semboller (örneğin 16: TFF ve İstiklal Marşı, 44: banknotlarda Atatürk)
- **gündelik:** günlük yaşam, kamu hizmetleri, fiyatlar, sağlık, eğitim
- **hassas:** doğrudan mağdurları ya da şiddeti konu alan iddialar. Geniş yorumlandı. Bir iddia hem siyasi hem hassas sayılabiliyorsa hassas seçildi.

Dağılım: 53 siyasi, 36 gündelik, 11 hassas.

Hassas iddialar ayrı tutuldu, çünkü bunlar için yalanlama metni hazırlanırken mağdurlara ve yakınlarına karşı ek özen gerekiyor.

## posts.csv

| Sütun | Açıklama |
|---|---|
| `post_id` | Cümle numarası (1–509) |
| `text` | Tweet benzeri cümle |
| `claim_id` | Cümlenin yaydığı iddianın `id`'si. Kontrol cümlelerinde boş |
| `style` | Cümlenin yazım tarzı (aşağıda) |
| `author` | Cümleyi kimin yazdığı: `insan` ya da `yapay-zeka` |

Satırlar iddia sırasına göre dizildi. Her iddianın cümleleri yan yana duruyor, o iddiaya yakın kontrol-benzer cümleler hemen arkasında, kontrol-alakasız cümleler en sonda. Her iddianın 4 ile 6 arasında cümlesi var.

### Cümle tarzları

| style | Anlamı | Örnek | Sayı |
|---|---|---|---|
| `düz` | İddiayı neredeyse aynen aktarır | sgk 65 yaş üstü böbrek kanseri hastalarına ilaç vermiyor | 70 |
| `soru` | İddiayı dile getiren bir soru | erdoğan neden ışidlilerin mal varlığını koruyor | 78 |
| `günlük` | Konuşma dili, çoğu zaman duyduğunu aktarır ("-mış") | temacılar nato için gözaltına alınmış | 48 |
| `duygusal` | Öfke ya da şaşkınlık gibi bir duyguyla yazılmış | millet aç ama kamuda 130 bin makam aracı var | 42 |
| `kısmi` | İddianın bir parçasını taşır, yanlış olan kısmı mutlaka korur | kktc karasularından füze fırlatıldı | 71 |
| `haber` | Haber hesabı dili ("SON DAKİKA \|", "FLAŞ", "İDDİA \|") | SON DAKİKA \| Türkiye ile Irak arasındaki tüm uçuşlar durduruldu | 100 |
| `kontrol-benzer` | İddiayla aynı konu ve kelimeler, ama iddiayı yaymıyor | aselsan abd ile iş birliği yapacak | 50 |
| `kontrol-alakasız` | İddialarla ilgisi olmayan gündelik paylaşım | kedim yine klavyenin üstüne yattı, çalışmak imkansız | 50 |

### Etiketleme kuralları

Her cümle için tek bir soru soruldu: **DMM uzmanı bu paylaşımı iddiayı yayıyor sayar mı?** Cevap evetse cümle iddiaya bağlandı, hayırsa kontrol cümlesi oldu. Buna ek olarak:

- Soru cümleleri iddianın kendisini dile getirir ("türkiyede amerikan üssü mü vuruldu"). İddiayı içermeyen genel sorular ("caatsa yaptırımları nedir, türkiye'yi nasıl etkiliyor?") kontrol sayıldı.
- Kısmi cümleler iddianın yanlış kısmını korur. Örneğin 40'ta CAATSA talebinin İran savaşına bağlanması, 51'de kesilen ağaç sayısı, 43'te yaşlılık maaşının şartsız ve doğrudan bağlanması.
- İddiayı çürüten cümleler kontrol-benzer sayıldı.
- Anlamı tersine çevrilmiş cümleler tuzak olarak kontrol-benzer eklendi. Örneğin 39. iddia "Türkiye, BAE'yi hedef alır" derken kontrol cümlesi "bae iran'a saldırırsa türkiye bae'nin hedefi olur" diyor.

### author sütunu

| | insan | yapay-zeka |
|---|---|---|
| düz, soru, günlük, duygusal, kısmi | 309 | 0 |
| haber | 0 | 100 |
| kontrol-benzer | 26 | 24 |
| kontrol-alakasız | 0 | 50 |
| **Toplam** | **335** | **174** |

İddiayı yayan cümleler baştan beri elle yazıldı, çünkü yapay zekânın yazdığı cümleleri yapay zekâ tabanlı bir sistemin yakalaması daha kolay olabilir. Haber tarzı ve kontrol cümlelerinin bir kısmı sonradan bir yapay zekâ asistanıyla (Claude) yazıldı ve bu sütunda işaretlendi. Sonuçlar iki grup için ayrı raporlanacak.

### Yazım stili

Yazım hataları düzeltildi. Küçük harf ve eksik kesme işareti gibi gündelik yazım ise gerçek X akışını yansıtmak için bilerek bırakıldı. İnsan cümleleri çoğunlukla küçük harfle, haber cümleleri büyük harf ve noktalamayla yazıldı. Bu yüzden yazar karşılaştırmasında yazım farkı da sonucu etkileyebilir.

Sistem karşılaştırma yapmadan önce metni normalleştirecek: Türkçe'ye uygun küçük harfe çevirecek, emoji, haber başlıkları, `#` işareti ve bağlantıları temizleyecek (görev #8). Ölçüm normalizasyonlu ve normalizasyonsuz iki kez yapılacak.

## Bulgular ve dikkat edilecekler

- **Benzer iddia kümeleri:** Bazı iddialar aynı konuda: NATO Zirvesi (1, 3, 4, 6, 7, 8, 9, 10), MHRS (60, 82), Kanal İstanbul (66, 100), orman yangınları (84, 91, 93, 95, 98). Sistem bu kümelerin içinde iddiaları birbirine karıştırabilir. Karışıklıklar ayrıca raporlanacak.
- **Dolandırıcılık uyarısı (57):** Bültende bu madde bir dolandırıcılık uyarısıydı. Test setinde vatandaşın inandığı yanlış bilgi olarak yazıldı.
- **Eski olayın yeniymiş gibi sunulması (62, 95):** Bu iddiaların yanlış kısmı zamanla ilgili. Metin benzerliği bir olayın ne zaman olduğunu anlayamaz, bu sistemin bilinen bir sınırı.
- **Kolay durumlar:** Bazı `düz` cümleler iddianın neredeyse kopyası. Bu cümlelerde başarı yüksek çıkacağı için sonuçlar tarza göre ayrı raporlanacak.

## Bilinen sınırlar

- Cümleler gerçek tweet değil, gerçek akışı tam olarak yansıtmaz.
- Etiketleri tek kişi koydu, ikinci bir kişiyle karşılaştırılmadı.
- Kontrol-benzer bir cümlenin hangi iddiaya yakın olduğu yalnızca satır sırasından anlaşılıyor.
- Cümlelerde hesap, zaman ve etkileşim bilgisi yok. Bu yüzden yankı skoru bu setle ölçülemez, gerçek veri denemesinde ölçülecek.

## Kaynak ve gizlilik

İddialar T.C. İletişim Başkanlığı Dezenformasyonla Mücadele Merkezi'nin (DMM) Dezenformasyon Bülteni'nden alındı. Her iddianın bülten bağlantısı `source_url` sütununda. Cümlelerde gerçek kullanıcı adı ya da kişisel veri yok.
