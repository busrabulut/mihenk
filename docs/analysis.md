# İş analizi: Paydaşlar ve mevcut durum

> **Not:** Bu belgedeki görüşme bulguları, **varsayımsal bir paydaş görüşmesine** dayanır. Gerçek bir DMM uzmanına ulaşılamadığı için uzman rolünü bir yapay zekâ asistanı (Claude) üstlendi, soruları iş analisti olarak Büşra Bulut sordu. Bulgular, gerçek bir uzmanla görüşülerek doğrulanmalıdır.

## 1. Sorun ifadesi

Yanlış iddialar sosyal medyada farklı kelimelerle ve hızla yayılıyor. Bugün bu yayılımı fark etmek, uzmanın deneyimine ve anahtar kelimeyle elle yapılan aramalara dayanıyor; ölçülebilir bir referans noktası yok. Daha önce yalanlanmış bir iddia yeniden dolaşıma girdiğinde bu çoğu zaman geç fark ediliyor ve iddia sıfırdan araştırılıyor.

## 2. Paydaşlar

| Paydaş | Türü | Sistemle ilişkisi | Beklentisi ya da kaygısı |
|---|---|---|---|
| DMM uzmanı | Kullanan | Paneli her gün kullanır, iddiaları inceler | Doğru önceliklendirme, zaman kazanmak |
| DMM birim sorumlusu | Kullanan, karar veren | Hassas iddiaları onaylar, genel durumu izler | Yanlış bir yalanlama yayımlanmaması |
| İletişim Başkanlığı, DMM yönetimi | Sahiplenen | Sistemin kullanılmasına karar verir | Kurumun güvenilirliği |
| İlgili kurumlar (bakanlıklar, şirketler) | Veri veren, etkilenen | Doğru bilgiyi sağlar, yönlendirilen talepleri alır | Kısa ve net talepler |
| X | Veri veren, itiraz edebilecek | Paylaşım verisinin kaynağı | Kullanım kurallarına uyulması |
| DMM bülten arşivi | Veri kaynağı | Eski yalanlamaların hafızası (`data/claims.csv`) | Güncel tutulması |
| Haber yapan hesaplar | Etkilenen, itiraz edebilecek | Paylaşımları izlenir | Haksız yere etiketlenmemek |
| İddiayı paylaşan sıradan kullanıcılar | Etkilenen | Paylaşımları izlenir | Kişisel verilerin korunması |
| Vatandaşlar | Etkilenen | Yalanlamaları okur | Doğru bilgiye zamanında ulaşmak |
| İddianın hedef aldığı kurumlar | Etkilenen | İtibarları zarar görebilir | Hızlı müdahale |
| Barolar, sivil toplum, akademi | İtiraz edebilecek | Sistemi dışarıdan değerlendirir | İfade özgürlüğü, kişisel veriler |

## 3. Mevcut durum: görüşme bulguları

### 3.1 Hangi iddialar yalanlanıyor?

- Her iddia yalanlanamıyor; ekip ve zaman yetmiyor.
- Önce eleme yapılıyor: Kişisel görüşler ayıklanıyor. Çok az kişiye ulaşmış iddialara dokunulmuyor, çünkü yalanlamak onları daha çok duyurabilir (ters etki).
- Kalanlar arasından seçimde üç ölçüt var: yayılma hızı, insanların güvenliğine ya da kamu düzenine etkisi, ilgili kurumdan doğru bilginin alınabilmesi.

### 3.2 İddia mı, görüş mü?

- Ölçüt: Cümle bir kaynakla kontrol edilebiliyor mu? İçinde bir sayı, olay, karar ya da birine ait bir söz varsa iddia sayılıyor.
- Zor durumlar: Hem görüş hem iddia içeren cümlelerde iddia kısmına bakılıyor. Geleceğe dair tahminler ("savaş çıkacak") kontrol edilemiyor, ama bir kararın alındığı iddiası kontrol edilebiliyor. İroni ve alay ayırt etmeyi zorlaştırıyor.
- Gri alanlarda iki uzman birlikte karar veriyor.

### 3.3 Yayılma nasıl fark ediliyor?

- Net bir sayı yok, iş deneyime dayanıyor.
- İşaretler: Aynı iddianın birbirinden bağımsız birkaç hesapta görülmesi, büyük haber hesaplarının paylaşması.
- İddia gündem listesine girdiğinde genellikle geç kalınmış oluyor.
- Aynı iddianın farklı cümlelerle dolaşması takip edilemiyor.

### 3.4 Bugünkü araçlar ve eksikleri

| Araç | Ne için kullanılıyor | Eksiği |
|---|---|---|
| X'in gelişmiş araması | Anahtar kelimeyle arama, takip sütunları | Sadece yazılan kelimeyi buluyor |
| Sosyal medya izleme aracı | Bir kelimenin ne sıklıkta geçtiği | Aynı iddiayı söyleyen paylaşımları ayırt edemiyor |
| Excel | İncelenen iddiaların takibi | Diğer araçlardan kopuk |
| PDF bülten arşivi | Eski yalanlamaları bulmak | Farklı kelimeyle arama yapılamıyor |
| E-posta ve telefon | Kurumlarla iletişim | Cevap günler sürebiliyor, takip elle yapılıyor |
| Tersine görsel arama | Görsel ve videoları doğrulamak | Ayrı bir iş akışı |

## 4. İhtiyaçtan özelliğe

| Bugünkü eksik | Mihenk'in cevabı | Durum |
|---|---|---|
| Arama sadece aynı kelimeyi buluyor | Anlama göre gruplama | Planlandı |
| Arşivde farklı kelimeyle arama yapılamıyor | Eski yalanlamalarla eşleştirme | İlk denemede %89 doğru eşleşme (`notebooks/01_first_matching.ipynb`) |
| Yayılma hızı ölçülemiyor | Yankı eşiği ve hız alarmı | Planlandı |
| Araçlar birbirinden kopuk | Tek panel | Taslak hazır, sadeleştiriliyor |
| Görsel ve video doğrulama | Kapsam dışı | Bilerek bırakıldı |

## 5. Paydaş kaygıları ve tasarım kararları

| Kaygı | Kimin kaygısı | Tasarım kararı |
|---|---|---|
| Haksız etiketlenme, kişisel verilerin ifşası | Haber hesapları, sıradan kullanıcılar | Panelde hesap adları gösterilmez ve hesap listesi tutulmaz. Uzman gerekirse paylaşımın orijinalini bağlantıdan X'te açabilir |
| Yanlış bir yalanlamanın yayımlanması | DMM yönetimi, vatandaşlar, sivil toplum | Doğruluk kararını uzman verir. Yapay zekâ yalnızca taslak hazırlar, uzman onayı olmadan hiçbir şey yayımlanmaz |
| Hassas konularda hata | DMM birim sorumlusu | Hassas iddialarda ikinci bir uzmanın onayı istenir |
| Yeni bir iddianın doğruluğunun henüz bilinmemesi | DMM uzmanı | Sistem yeni iddialar için "yanlıştır" taslağı yazmaz; iddia önce ilgili kuruma iletilir |
| Verinin kurallara uygun kullanılması | X | X'in kullanım şartlarına uyulur (Görev 4'te incelenecek) |

## 6. Açık sorular

- Bulgular gerçek bir DMM uzmanıyla doğrulanabilir mi?
- Sistem, iddia ile görüşü ayırmaya yardım etmeli mi, yoksa bu tamamen uzmana mı kalmalı?
- İddiaların kurumlara iletilme süreci nasıl işliyor? (Görüşmede sorulmadı.)
- "Çok az kişiye ulaşmış" sayılmanın alt sınırı ne olmalı? (Yankı eşiğinin başlangıç değeri 10 hesap.)

## 7. Kararlar

| Tarih | Konu | Karar |
|---|---|---|
| 25.12.2026 | Bülten arşivinin güncel tutulması | Teslim sürümünde, DMM'nin yeni bültenlerindeki iddialar arşive elle eklenir. Uzmanın panelde onayladığı yalanlamaların arşive kendiliğinden eklenmesi sonraki aşama için önerilir. |
| 25.12.2026 | Paylaşan hesapların gösterilmesi | Hesap adları panelde gösterilmez. Her örnek paylaşımın yanında orijinalini X'te açan bir bağlantı bulunur. "Büyük hesap sayısı" gibi bir özet şimdilik eklenmez, çünkü hesapların etkisi sıralamada kullanılan yankı skoruna zaten yansıyor; uzman geri bildirimine göre eklenebilir. Kişisel verilerin işlenmesinin hukuki dayanağı kurumun hukuk birimiyle doğrulanmalıdır. |
| 25.12.2026 | Metin normalizasyonu | Sistem "hafif" normalizasyon kullanır: Türkçe'ye uygun küçük harf, haber başlıklarının ("SON DAKİKA \|" gibi), linklerin ve `#` işaretinin temizlenmesi. Kesme işareti ve noktalama korunur, çünkü silinmeleri doğruluğu %89,2'den %88,0'a düşürdü. Normalizasyonsuz doğruluk %84,4'tü. Emoji temizliği gerçek veri denemesinde değerlendirilecek. |
| 29.12.2026 | Benzerlik eşiği | Başlangıç eşiği 0.5. Bu eşikte iddiayı yayan cümlelerin %85'i yakalanıyor; alakasız kontrol cümlelerinde yanlış alarm %2, benzer kontrol cümlelerinde %62. Gerçek bir iddiayı kaçırmak yanlış alarmdan daha pahalı, ama gerçek akışta paylaşımların çoğu alakasız olduğu için alakasız yanlış alarmların düşük tutulması öncelikli. Benzer cümlelerdeki yüksek yanlış alarm eşikle çözülemiyor; daha güçlü bir model denenecek. (Ölçüm küçük harf normalizasyonuyla yapıldı.) |
| 29.12.2026 | Panel teknolojisi | Panel React ile yapılır. Gerekçe: JavaScript geçmişi var, tasarım üzerinde tam kontrol sağlar ve panel taslağındaki ekranlar birebir uygulanabilir. Bedeli: Python eşleştirme kodu ile React panel iki ayrı program olur ve aralarında bir köprü kurulması gerekir; React'i öğrenmek ek süre ister. Değerlendirilen alternatif Streamlit'ti (tek dil, hızlı kurulum), tasarım kısıtlı olduğu için seçilmedi. Python tarafındaki köprünün teknolojisi panel kurulurken belirlenecek. |
| 29.12.2026 | Panel renk kullanımı | Panel sade ve nötr renklerde tutulur. Renk yalnızca anlam taşıdığı yerde kullanılır: daha önce yalanlanmış iddialarda mavi "Yalanlandı", yeni iddialarda turuncu "Yeni" etiketi. Gerekçe: Kurumsal bir araçta fazla renk dikkati dağıtır ve önemli uyarıları sıradanlaştırır. İddia listesi ekranının tasarımı bu ilkeyle onaylandı. |
