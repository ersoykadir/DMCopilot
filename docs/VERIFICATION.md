# Doğrulama · 12 Aralık 2026

## Otomatik kontroller

- `npm run check`: uygulama, durum modeli ve sunucunun JavaScript sözdizimi geçti.
- `npm test`: **8/8 geçti**, başarısız test yok.
- Simülasyon: sahne/niyet/özet güncellemesi, yalnızca planlanmış ipuçlarının açılması, akış sonunda durma.
- HP: alt/üst sınır, tam sayı, geçersiz sayı koruması.
- Combat: initiative sırası, aktif katılımcının kimliği, tur dönüşü, incoming kaynaklarının yenilenmesi; concentration ve condition korunması.
- Persistence: not, hedef, panel görünürlüğü ve combat durumu seri hale getirme/yükleme; bozuk veya eski kayıt için başlangıç durumu; bağımsız yeni oturumlar.
- HTTP smoke: giriş sayfası, JS/CSS, sahne/portre SVG’leri, rapor 200; kayıp dosya 404; gizli Git yolu 403; JS içerik türü doğru.

Testler Node.js v26.11.1 üzerinde çalıştırıldı. İlk HTTP denemesi ortamın yerel port izni nedeniyle çalışmadı; localhost izniyle yeniden çalıştırıldı ve geçti. Çalıştırma için Node.js 20+ hedeflenir; Node 20 üzerinde ayrı matris testi yapılmadı.

## Tarayıcı smoke kontrolü

Codex yerel tarayıcısında gerçek sayfa ve etkileşimlerle kontrol edildi:

- Masaüstü 1280×720: panel görünümü, sahne illüstrasyonu, ayrı combat ekranı.
- Mobil 390×844: kontrol merkezi ve combat; belge genişliği 390, içerik genişliği 390; yatay taşma yok.
- Sonraki replik: 1/5 → 2/5, kuzey yolu ipucu açık.
- Narrative → Rastgele olay → Nota ekle: etiketli örnek not; yenilemede korundu.
- Hedef işaretleme: tamamlanma sayacı yenilemede korundu.
- Oyuncu önizlemesi: açıklanmış ipucu göründü; kardeş sırrı ve not alanı DOM’da yer almadı.
- HP 24 → 23, action, concentration ve Prone seçimi; sıra Borak’a geçti; yenilemede durum korundu.
- Modül gizle → menüden geri göster: kural paneli geri geldi.
- “sezgi” araması yalnızca Insight sonucunu gösterdi.
- Manuel konum ve niyet yazımı: yazarken kayıt alacak şekilde düzeltildi; yenilemede “Eski Değirmen”, niyet ve manuel mod korundu.
- Yeni hafıza ve sonuç kaydı eklendi; yenilemede korundu.
- Değirmen bekçisi karşılaşmaya eklendi ve initiative sırasında göründü.
- Kontrol sırasında konsolda error/warn kaydı görülmedi.
- Sonunda yalnızca testte üretilmiş yerel veriler uygulamanın onaylı sıfırlama akışıyla temizlendi; önizleme başlangıç senaryosuna döndürüldü.

Bu bir smoke kontroldür; bütün tarayıcı/cihaz matrisi ve tam erişilebilirlik denetimi yapılmadı. Mikrofon, AI, çok cihazlı eşitleme ve otomatik kural çözümleme yoktur.

## Referans bütünlüğü

Ürün raporu ve iki JPEG, önceki konuşmadan getirilen özgün eklerle bayt bazında karşılaştırıldı: **3/3 birebir eşleşti**. SHA-256 ve dosya boyutları [REFERENCES.md](REFERENCES.md) içinde kaydedildi. Mevcut LICENSE değiştirilmedi.
