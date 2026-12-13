# Senaryo seti doğrulaması · 13 Aralık 2026

## Başlangıç ve kapsam

GitHub `main` dalı API üzerinden incelendi; başı `276e4624f61b68a1c3ebe8a87cb384112430ef7d94ed267a41e7fcb38473cdcd` idi. Yerel temiz `main` aynı commit’teydi. Çalışma `feat/solo-dm-practice-scenarios` dalında yapıldı. Önceki Kuzgun tasarımı, altı karakter ve statik copilot kapsamı esas alındı.

Kuzgun Hanı yanında beş yeni senaryo eklendi. Her yeni seçenek beş replik, senaryoya özgü NPC/ipuçları/öneriler/hafıza/hedefler/combat verileri, üç karar dalı, beklenmedik hamleye devam ve test listesi içerir. Dallar ve süreler elle oynanır. Dinamik AI, otomatik kural veya olay motoru eklenmedi.

## Otomatik kontroller

- `npm run check`: geçti.
- `npm test`: **15/15 geçti**, başarısız veya atlanan test yok.
- `git diff --check`: geçti.
- Pages derlemesi gerçek dosyalarla test edildi: `app.js` içinden ulaşılan tüm yerel modüller takip edildi, yayın dosyaları kaynaklarla karşılaştırıldı; altı senaryo ve ortak dosyalar mevcut. Sunucu, package ve Git metadata’sı pakette yok.
- Senaryo sözleşmeleri: benzersiz kimlikler, NPC alanları, altı karakter ve sahne bağları, repliklerin geçerli sır referansları, dört öneri sekmesi, rehber ve test listeleri kontrol edildi.
- Her senaryonun replikleri sona kadar yürütüldü; doğru sahne/konum/zaman güncellemeleri, yalnızca planlanan ipuçları ve akış sonu kontrol edildi. Balo kopya sırrı hazır akışta açılmıyor.
- Kayıt: eski Kuzgun v1 kaydının not/hafıza/combat kaybı olmadan taşınması; başka senaryo kaydının reddi; bozuk seçim/durum için doğru varsayılan; geçiş/yenileme ve yalnızca seçili senaryoyu sıfırlama test edildi.
- Yerel kayıt engelli/dolu olduğunda senaryoların ayrı oturum belleğinde çalışması test edildi.
- Özgün HP sınırları, tur sırası, etkin katılımcı kimliği, kaynak temizleme, concentration/condition korunması testleri geçti.
- HTTP smoke testinde yeni tüm senaryo modülleri 200; gizli Git yolu 403, kayıp yol 404 ve JavaScript içerik türü doğrulandı.

Node.js v26.11.1 kullanıldı. İlk kısıtlı HTTP denemesi yerel port açamadı; gerekli localhost erişimiyle tüm testler geçti. Node 20+ hedefi korunur; Node 20 üzerinde ayrı test yapılmadı.

## Gerçek tarayıcı kontrolü

Yerel uygulamada UI üzerinden doğrulandı:

- Altı senaryonun tamamı menüden açıldı; başlık, NPC adları, başlangıç repliği ve sır sayıları doğru değişti.
- Tuz Köprüsü’nde not yazıldı, test sorusu işaretlendi, ikinci repliğe geçildi. Başka beş seçeneğe gidip dönüldüğünde ve yenilemede not, 2/5 adım, bir açık ipucu ve işaret korundu.
- Oyuncu önizlemesinde yalnızca açıklanan makbuz ipucu göründü. Rehber/seçici, DM notları, NPC motivasyon/korku/ses ve özel hafıza DOM’da bulunmadı.
- Kervan combat ekranında iki gözcü ve Veys, initiative sırasıyla geldi. Lyra için −1 HP (24 → 23), action ve concentration seçimi, sonraki katılımcı (Yamaç gözcüsü A) denendi. Başka senaryoya gidip dönme ve yenilemede HP, etkin katılımcı ve concentration korundu. Tuz’un HP’si 24 kaldı.
- Kervan sıfırlama onayıyla yalnızca Kervan başlangıca döndü; Tuz’un notu ve adımı korundu. Sonra yalnızca testte oluşturulan Tuz verileri de uygulama içinden sıfırlandı. Önizleme Kuzgun başlangıcına döndürüldü.
- Dar ve geniş ekranlarda seçici ve açık rehber incelendi. Tarayıcının raporladığı etkili genişliklerde (278 ve 1286 CSS px) belge genişliği viewport ile eşleşti; yatay taşma görülmedi. Genişte dallar yan yana, darda tek sütun geldi. Geçici ekran boyutu ayarı sonunda kaldırıldı.
- Tarayıcı konsolunda error/warn görülmedi.

Bu bir smoke kontroldür; tam cihaz/erişilebilirlik matrisi veya her maceranın bütün dallarında uçtan uca oyun testi değildir. Sayı alanına doğrudan yazma bu turda ayrıca doğrulanmadı; tarayıcı HP denemesi −1 düğmesiyle yapıldı. Karar dalları, oyuncu yaratıcı çözümleri ve denge için gerçek DM denemesi gerekir. Tam yaratık profilleri ve kural çözümleme mevcut prototip kapsamı dışındadır.

## Depo durumu

Commit ve GitHub gönderiminin gerçek sonucu çalışma sonunda chat yanıtında bildirilir. Bu rapor başarılı yayın veya `main` birleşmesi iddiası taşımaz. Pages yayını yalnızca mevcut `main` iş akışıyla gerçekleşir.
