# DM Copilot · Kuzgun Hanı

Türkçe, koyu fantezi temalı, desktop-first Dungeon Master kontrol merkezi. İlk çalışan prototip; Kuzgun Hanı’nda kayıp tüccar Arven’i araştıran altı oyunculuk örnek senaryo içerir.

## GitHub Pages

Yayın adresi (Pages etkinleştirildiğinde): **https://ersoykadir.github.io/DMCopilot/**

Uygulama yalnızca statik dosyalarla da çalışır; GitHub Pages üzerinde Node.js sunucusu gerekmez. Göreli varlık yolları `/DMCopilot/` alt dizinini destekler; combat ekranı `#combat` ile açılır. `.nojekyll` dosyası doğrudan statik yayın sağlar.

GitHub deposunda **Settings → Pages → Source: GitHub Actions** seçilir. `.github/workflows/pages.yml`, `main` dalına gönderilen commit’lerde kontrolleri/testleri çalıştırır, `npm run build:pages` ile yalnızca web dosyalarını `dist/` içine hazırlar ve Pages’a yayınlar. Yayın sonucu Actions sekmesinden izlenebilir.

**Yayın kaynağı:** `.github/workflows/pages.yml` içindeki `PAGES_SOURCE_REF`, şu anda `feat/solo-dm-practice-scenarios` dalıdır. İş akışı `main` üzerinde tetiklenir; test ve statik derleme bu kaynak dalın dosyalarında çalışır. Senaryoları `main` ile birleştirmek gerekmez. Manuel **Run workflow** işleminde `source_ref` ile başka dal/etiket/commit seçilebilir; boş bırakılırsa yapılandırılmış kaynak kullanılır. `main` kodunu tekrar yayınlamak için `PAGES_SOURCE_REF: main` yapıp `main` dalına gönderin veya iş akışını `main` üzerinde `source_ref: main` ile başlatın. Her yayın mevcut Pages adresini günceller; ayrı önizleme adresi oluşturmaz. Sunucu, testler ve Git metadata’sı yayın paketine alınmaz.

Oyun verileri GitHub’a gönderilmez; tarayıcının yerel kaydında tutulur. Pages alanındaki kayıt, localhost kaydından ayrıdır.

## Çalıştırma

Node.js 20 veya üstü gerekir. Harici paket, hesap, API anahtarı veya kurulum gerektirmez.

```sh
npm start
```

Tarayıcıda **http://localhost:4173** adresini açın. Başka port için `PORT=4174 npm start` kullanın. Kapatmak için terminalde Ctrl+C. Dosyayı çift tıklamak yerine HTTP sunucusunu kullanın; uygulama JavaScript modülleri kullanır.

```sh
npm run check
npm test
```

`npm test` yerel bir HTTP portu açarak smoke kontrolü de yapar. Kısıtlı ortamlarda localhost erişim izni gerekir.

## İlk deneme

1. **Sonraki replik** ile beş adımlık örnek masa konuşmasını ilerletin. Özet, sahne ve niyet değişir; kuzey yolu ve değirmen ipuçları belirli adımlarda açılır.
2. **Sahneyi elle düzenle** ile konum, zaman, hava, niyet ve özeti değiştirin. Düzenleme manuel moda geçirir. Simülasyona dönüp ilerlemek, bu alanları bir sonraki hazır adımın verileriyle değiştirir.
3. NPC panelinden Mira veya Arven’i seçin. Motivasyon, korku ve canlandırma ipuçlarını inceleyin. Karakter panelinde altı örnek karakterin geçmiş, yetenek ve büyü referansları bulunur.
4. **Açığa çıkar / Gizliye al** ile oyuncu bilgisini değiştirin. **Oyuncu önizlemesi** DM notlarını, sırlarını, sahne bağlarını ve özel hafıza kayıtlarını gizler. Bu yalnızca görünüm filtresidir; ayrı oyuncu hesabı, paylaşım veya güvenlik sınırı değildir. Manuel sahne özetini DM, paylaşılabilir içerikle yazmalıdır.
5. Narrative Assistant’ın dört sekmesinde sabit örnekleri inceleyin; **Nota ekle** ile DM notlarına aktarın. Kurallar panelinde sözcük arayın, sonucu açın.
6. Kampanya hafızasına görünürlüğü seçilerek kayıt ekleyin; karar/sonuçları takibe alın. Hedef ekleyip tamamlayın, serbest not yazın.
7. **Combat tracker** ayrı `#combat` ekranındadır. Initiative değiştirin, katılımcı ekleyin/kaldırın, HP girin veya ±1 kullanın, condition ve concentration seçin. Action/bonus/reaction kutuları **kullanıldı** anlamındadır.
8. **Sonraki katılımcı** initiative sırasını izler; başa dönünce tur artar. Yalnızca sırası başlayan katılımcının action/bonus/reaction kaynakları temizlenir. Concentration ve condition’lar otomatik kalkmaz. **Sırayı seç** yalnızca etkin katılımcıyı değiştirir; kaynakları veya turu sıfırlamaz.
9. **Modüller** menüsünden panelleri gösterip gizleyin. Değişiklikleri görmek için sayfayı yenileyin; yerel veriler korunur.

## Kapsam ve sınırlar

- HTML, CSS, JavaScript modülleri ve Node.js yerleşik HTTP sunucusu; üretim bağımlılığı yok.
- Bütün oyun verileri aynı tarayıcı ve origin için `localStorage` içinde `dmcopilot.kuzgun.v1` anahtarına kaydedilir. Notlar ve manuel sahne alanları yazarken, diğer kontroller etkileşim sırasında saklanır. Başka cihaz, tarayıcı veya portla eşitlenmez; verileri temizlemek kaydı siler. Kalıcı kayıt engellenirse uyarı çıkar ve uygulama bellekte çalışır.
- Sürüm uyuşmazlığı veya geçersiz kayıt örnek verilere döner. **Örnek verileri sıfırla** onay ister ve mevcut yerel oyunun yerini alır.
- Gerçek AI, mikrofon, canlı transkripsiyon ve otomatik önceliklendirme yok. Öneriler **Sabit örnekler** etiketi taşır; eklenen not da örnek olduğunu korur. Pacing, Narrative Assistant’ın **Tempo** sekmesindedir.
- Kural ipuçları rapordaki örneklerin kısa hatırlatmalarıdır. Tam kurallar, edisyon doğrulaması, otomatik zar/kurtarış, ölüm kurtarışı, büyü çözümleme ve combat otomasyonu içermez. HP 0–azami HP arasında tutulur; geçici HP ve exhaustion seviyesi ayrı modellenmemiştir.
- Modül göster/gizle vardır; sürükle-bırak ve farklı çalışma alanı düzenleri ileri aşamadadır.
- Mobilde tek kolon, tablette iki ve geniş desktop ekranında çok kolon düzeni. Klavye odağı, içerik atlama, form etiketleri, sekmelerde yön tuşları ve hareket azaltma tercihi desteklenir.
- Uygulama görselleri, projeye özel hazırlanmış SVG illüstrasyonlarıdır. Yüklenen JPEG referansları değiştirilmeden dokümanlarda tutulur.
- Ayrı sunucu kaydı, kimlik doğrulama, bulut eşitleme bu sürümde yok. GitHub Pages statik yayını desteklenir. Geliştirme sunucusu yalnızca bu bilgisayarı dinler.

## Dosyalar

- `index.html`, `styles.css`, `app.js`: arayüz, görünüm ve etkileşimler.
- `model.js`: senaryo, hazır içerikler, kayıt yükleme, HP ve tur mantığı.
- `server.mjs`: bağımlılıksız yerel statik sunucu.
- `assets/`: özgün SVG sahne ve stilize portreler.
- `tests/`: Node test runner ile durum ve HTTP kontrolleri.
- [Özgün ürün raporu](docs/Pasted%20text.txt), [tasarım referansları ve hash kayıtları](docs/REFERENCES.md), [doğrulama raporu](docs/VERIFICATION.md).

Depo incelendiğinde `main` üzerinde yalnızca mevcut MIT `LICENSE` vardı; korunmuştur. Prototip ayrı özellik dalında hazırlanmıştır.
