# Solo DM deneme seti

Kuzgun Hanı korunur; beş yeni, birbirinden bağımsız Türkçe kısa macera eklenmiştir. Aynı altı örnek 4. seviye karakteri tek başına sırayla canlandır. Gerçek oyuncu, mikrofon veya AI gerekmez. Yeni karakterlerin sahne bağları senaryoya özeldir.

| Seçenek | Süre | Asıl deneme | Ek baskı |
| --- | --- | --- | --- |
| Kuzgun Hanı (mevcut) | 15–20 dk | Mira’nın güveni ve kardeş sırrı | Suçlama / handan ayrılma |
| Tuz Köprüsü | 20–25 dk | İki haklı talep, farklı NPC sesleri, gizli yük | Zorla geçiş / köprü hasarı |
| Fısıldayan Sarnıç | 20–30 dk | Konumlar, alternatif ipuçları, kurtarma | Su saati / ekip bölünmesi |
| Kül Geçidi Kervanı | 25–35 dk | Combat, tahliye, kaynaklar, conditions | Siviller / ateşkes / defter |
| Cam Maskeler Balosu | 25–30 dk | Kanıt ve yorum, üç NPC’nin bilgi sınırları | Yanlış suçlama / ayrı kopya sırrı |
| Son Fenerin Pazarlığı | 25–35 dk | Süre baskısı, pazarlık, eşzamanlı görevler | Sözün bedeli / yaratıcı alternatif |

## Başlama ve geçiş

1. `npm start` sonrası `http://localhost:4173` adresini aç.
2. Kontrol merkezi veya combat ekranındaki **Senaryo seç** menüsünden bir seçenek seç. Geçiş hemen olur; mevcut not ve ilerleme önce kaydedilir. Aynı origin içinde son seçilen senaryo yenilemede açılır.
3. **Deneme rehberi ve kontrol listesi** bölümünü aç. Kurulum, karar dalları, beklenmedik hamle, combat koşulu/bitişi ve senaryoya özgü test soruları burada bulunur; oyuncu önizlemesinde gösterilmez.
4. İlk turda **Sonraki replik** ile beş adımlık örneği oyna. Bu, tek bir olası konuşmadır; oyuncu seçimini veya çatışmayı otomatik çözmez. Örnekteki özel görüşme/arama gerçekleşmediyse o adımı kullanma.
5. İkinci turda **Bu senaryoyu sıfırla** ile yalnızca seçili senaryoyu başlangıca döndür; sonra farklı bir dalı manuel modda oyna. Sıfırlama onay ister ve seçili senaryonun not, hedef, hafıza, sonuç, combat ve test işaretlerini temizler.
6. Bir adımı test ettikten sonra rehberdeki soruyu işaretle. Bunlar oyun hedeflerinden ayrıdır; otomatik başarı puanı değildir. Bulduğun açığı DM notlarına şu düzenle yaz: **Eylem / Beklenen / Gözlenen**.

Her yeni maceranın başlangıcı, ilerleme yolu, en az üç karar dalı ve sonuçları, alternatif ipucu kaynakları, beklenmedik hamleye devamı ve isteğe bağlı combat bitiş koşulu vardır. Zorla tek bir sona yönlendirme gerekmez; görüşme veya araştırma başarısız olunca süre/güven/konum bedeliyle devam edilebilir.

## Bilgi ve simülasyon sınırı

- NPC’nin genel tanıtımı oyuncuya gösterilebilir; motivasyon, korku, ses, DM sahne bağları, özel hafıza, sonuçlar, notlar ve rehber DM’de kalır. Hazırlanmış sırrı yalnızca ilgili olay oynandıktan sonra **Açığa çıkar** ile paylaş.
- Hazır replikler bazı sırları açar; bütün sırları açmak zorunda değildir. Balodaki `replica` bilgisi özellikle manuel keşfe bırakılmıştır. Açılmış ipucunu tekrar gizlemek mümkündür.
- Konum ve zaman bazı hazır adımlarda değişir. Dallar, zarlar, su/fırtına saatleri, eşzamanlı işler, tur olayları ve bitişler **DM tarafından elle** uygulanır; otomatik dallanma veya olay motoru yoktur.
- Oyuncu önizlemesi aynı cihazdaki görünüm filtresidir. Tüm statik senaryo dosyaları tarayıcıya gelir; ayrı hesap/paylaşım veya güvenlik sınırı değildir. Manuel özeti ve oyuncuya açık hafızayı paylaşılabilir içerikle yaz.
- HP, AC ve initiative değerleri arayüz denemesi içindir. Tam yaratık saldırıları, büyü çözümleme veya dengelenmiş karşılaşma iddiası yoktur. Çatışmayı mevcut kural kitabınla çöz; bu set özellikle takip ve sahne yönetimini sınar.

## Özellikle aranacak eksikler

Mevcut panellerle bunları elle deneyip neyin zor geldiğini kaydet:

- Sarnıç ve Fener: süre saati, paralel konum/ekip ve görev takibi için notlar yeterli mi?
- Balo: NPC bazında “ne biliyor?” ve ipucunun kaynağı/açılma koşulu için ayrı alan gerekiyor mu?
- Kervan: tur olayları, sivil tahliyesi ve şiddetsiz combat bitişini izlemek ne kadar kolay?
- Tuz Köprüsü: aynı kararın farklı NPC ilişkilerine etkisini sonuç takibinde ayırt edebiliyor musun?

Bu eksikleri görünür kılmak testin amacıdır; bu aşamada dinamik AI, otomatik özetleme veya yeni oyun motoru eklenmez.

## Veri düzeni ve kayıt uyumluluğu

- `scenarios.js`: altı seçeneğin kayıt listesi ve güvenli varsayılan Kuzgun seçimi.
- `scenarios/kuzgun.js`: özgün NPC, replik, öneri, kural ve başlangıç verileri; rehber eklenmiştir.
- `scenarios/{tuz,sarnic,kervan,maske,fener}.js`: yeni senaryolar. Mevcut karakter/NPC/replik/öneri/kural/hafıza/hedef/combat alanlarını kullanır.
- `scenarios/party.js` ve `shared.js`: ortak altı karakter, senaryoya özgü sahne bağları ve başlangıç nesnesi oluşturucu.
- Ek katalog alanları: `id`, `title`, `subtitle`, `heading`, `theme`, `secrets`, `practice`. `practice` içinde `duration`, `focus`, `setup`, `branches[{trigger,response,outcome}]`, `unexpected{trigger,response}`, `combat`, `checklist[]` bulunur.
- Durumun ek alanları: `scenarioId` ve `testChecks` (işaretli test sorularının indeksleri). Veri sürümü `1` kalır. `initialState(id)` her defasında bağımsız kopya üretir; `advanceScene(state)` seçili senaryonun repliklerini kullanır.
- Kuzgun için özgün `dmcopilot.kuzgun.v1` anahtarı değişmez. `scenarioId`/`testChecks` bulunmayan geçerli eski Kuzgun v1 kayıtları taşınır. Yeni anahtarlar `dmcopilot.<id>.v1`; son seçim `dmcopilot.active-scenario.v1` anahtarındadır.
- Geçersiz veya başka senaryoya ait kayıt yalnızca istenen senaryonun varsayılanına döner. Bilinmeyen katalog seçimi Kuzgun’a döner. Kayıt engelli/doluysa uyarı görünür ve sekme açıkken senaryoların ayrı belleği korunur; yenilemede bu geçici değişiklikler kaybolabilir.
- Statik Pages derlemesi yeni kayıt listesi ve tüm `scenarios/` klasörünü içerir; harici bağımlılık yoktur.
