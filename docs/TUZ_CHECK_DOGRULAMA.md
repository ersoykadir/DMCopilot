# Tuz Köprüsü ve check yardımcısı · 13 Aralık 2026

## Tuz Köprüsü

Kullanıcı denemesinde ücretin dayanağı ve mektuba giden nedenler eksik kaldı. Hazırlık bu geri bildirime göre düzeltildi:

- Beş belge/nesne için fiziksel konum, tam metin, gerçek/yetki durumu ve keşif yolu eklendi.
- 2 gümüş resmî tarife ile Selin’in kendi imzalı 8 gümüş ek nöbet payı ayrıldı. Selin sahte belediye belgesi sunmuyor; kendi imzasını ve nöbet ihtiyacını savunuyor, üst makam onayı olmadığını kabul ediyor.
- İaşe sıkıntısı → paranın kullanımı → maaş açığı → merkez ödeme kaydı → yazılı emir sorusu zinciri eklendi. Mektubun yeri iç cep olarak açıkça tanımlandı; defterle karıştırılmıyor.
- Selin ve Rıza için koşullu soru/cevaplar, bildikleri şeylerin sınırı ve belgeyi gösterme koşulları eklendi.
- Mektup hazır akıştan çıkarıldı; isteğe bağlı elle keşfedilir. Mektupsuz geçiş/ödeme/alternatif rota geçerli bitişlerdir.

## Check yardımcısı

Bütün senaryolara oyuncu/NPC, niyet ve belirsizlik seçimleriyle on iki genel başvuru kartı eklendi. Zar gereken eylem, doğrudan sonuç, imkânsız yöntem, kişisel tercih ve etkinin istediği saving throw ayrılır. NPC kararında mevcut motivasyon ve korku kullanılır; otomatik Wisdom kontrolü veya NPC bonusu üretilmez. NPC zarı oyuncunun karakteri üzerindeki karar hakkını devralmaz.

Başvurular 2014 ve 2024 resmî ücretsiz kaynaklar üzerinden kontrol edildi; kaynak bağlantıları panelde bulunur. Genel DC tablosu ile 2024 Influence’ın özel eşiği ayrılır. Koşullu taviz ve yeni yol önerileri açıkça prototipin DM tavsiyesi olarak etiketlenmiştir. Dinamik AI veya eylem metni analizi yoktur.

## Otomatik kontroller

- `npm run check` ve `git diff --check`: geçti.
- `npm test`: **20/20 geçti**; durum, kayıt, HTTP ve gerçek Pages dosya grafiği kontrolleri dahil.
- Yeni kontroller: niyet okuma/ikna/karar ayrımı; kesin veya imkânsız işlerde zar istememe; saving throw’un kendi kuralını koruması; DM içeriğinin oyuncu önizlemesinde boş dönmesi; metinlerin HTML olarak kaçırılması.
- Tuz hazır akışı maaş açığını açıyor, `orders` mektubunu açmıyor.
- Eski `receipt/medicine/orders` kimlikleriyle kayıtlı Tuz ilerlemesi, manuel özet, kullanıcı notu/hafızası, test işaretleri ve HP kayıpsız yükleniyor. Replik sayısı ve test sorularının sırası korundu. Eklenen `arrears` ipucu yeni bir alandır; mevcut kayıtlar topluca sıfırlanmaz.
- Statik derleme `checks.js` ve `preparation.js` dahil tüm yerel modülleri içeriyor; sunucu ve Git verisi dışarıda kalıyor.

## Tarayıcı kontrolleri

Kullanıcının kayıtlarından ayrı `localhost:4175` adresinde:

- Tuz seçildiğinde beş belge ve üç soru bağlantısı, Selin’in dört hazır cevabı görüldü; ilan açılıp gerçek konum/metin/yetki ayrımı okundu.
- NPC kısayolu Selin’in amacı/korkusuyla karar rehberini açtı. Rıza seçilince bağlam Rıza’ya geçti.
- Deception → Charisma (Deception); Persuasion → Charisma (Persuasion); kesin sonuç → zar gerekmez görüldü. Kısayol yeni eylem için belirsizlik seçimini sıfırladı.
- Yardımcı gizlendi, kısayolla geri açıldı. Açık belge, panel yeniden çizildiğinde açık kaldı.
- Oyuncu önizlemesinde sahne hazırlığı, check yardımcısı, NPC cevapları, ipucu kaynakları ve özel mektup metni DOM’da yoktu.
- Dört replik ilerletilip 5/5’e gelindiğinde fiyat, yük ve maaş açığı açık; mektup gizli kaldı.
- 390 CSS px dar ekranda belge genişliği 390, check paneli 366, seçim alanı 336 px; yatay taşma yok. Ekran boyutu ayarı sonunda kaldırıldı.
- Konsolda error/warn görülmedi.

Bu kontroller tam erişilebilirlik veya bütün senaryo dalları için uçtan uca oyun testi değildir. Yeni hazırlık ve yardımcı sayfa yenilenince görünür; kullanıcının kayıtlı sahne özeti kendiliğinden yeniden yazılmaz. Her check için gerçek zar, bonus ve sonuç DM tarafından seçilen edisyona göre yönetilir.

## Yayın

Senaryo değişiklikleri mevcut özellik dalında tutulur. Pages güncellemesi mevcut `main` yayın akışının bu dalı kaynak almasıyla yapılır; uygulama kodunun `main` ile birleştirilmesi gerekmez. Gerçek commit/gönderim/yayın durumu çalışma sonunda chat yanıtında bildirilir.
