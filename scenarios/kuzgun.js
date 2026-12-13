import {characters} from './party.js';
export const npcs = [
 {id:'mira',name:'Mira',role:'Kuzgun Hanı’nın sahibi',tags:['Yardımsever','Endişeli'],fact:'Arven’i son gören kişi. Hanın itibarını ve konuklarını korumak istiyor.',motivation:'Kardeşini güvende tutmak.',fear:'Kardeşinin kaçakçılarla ilişkisinin açığa çıkması.',voice:'Kısa cümleler kur. Kardeşi sorulduğunda göz temasını kes; elindeki bardağı silmeye devam et.',quote:'“Arven iyi biriydi… Ama bazı yolların adı anılmaz.”'},
 {id:'arven',name:'Arven',role:'Kayıp tüccar',tags:['Girişimci','Tedbirli'],fact:'Üç gündür kayıp. Kuzey ticaret yoluna gitmek üzere handan ayrıldı.',motivation:'Son teslimatı tamamlayıp borçlarını kapatmak.',fear:'Yükünün yanlış ellere geçmesi.',voice:'Bir anı veya geri dönüşte: ölçülü konuş, önce karşı tarafı dinle.',quote:'“Şafaktan önce dönerim. Bu son sefer.”'}
];
export const steps = [
 {speaker:'DM',line:'Yağmur pencerelere vuruyor. Mira, tezgâhın arkasında boş bir bardağı siliyor.',scene:'Keşif / sosyal',intent:'Kayıp tüccar Arven hakkında bilgi toplamak.',summary:'Grup, Arven’in kayboluşunu araştırmak için Kuzgun Hanı’nda Mira ile konuşuyor.',reveal:null},
 {speaker:'Lyra',line:'Mira, Arven’i en son ne zaman gördün? Nereye gidiyordu?',scene:'Sorgulama',intent:'Arven’in son rotasını öğrenmek.',summary:'Mira, Arven’in kuzey yoluna çıktığını anlatıyor. Grup son görüldüğü yeri soruyor.',reveal:'route'},
 {speaker:'Eren',line:'Kardeşinin adını duyduk. Bu işle bir ilgisi var mı?',scene:'Hassas konuşma',intent:'Mira’nın sakladığı bilgiyi anlamak.',summary:'Kardeşinin adı geçince Mira gözlerini kaçırıyor. Henüz sırrını açıklamadı.',reveal:null},
 {speaker:'Sena',line:'Onu korumak istiyorsun. Yardım edebiliriz, bize güvenebilirsin.',scene:'Güven kurma',intent:'Mira’nın güvenini kazanmak.',summary:'Mira, Arven’in eski değirmene gittiğini paylaşıyor. Grup yeni bir iz buldu.',reveal:'mill'},
 {speaker:'DM',line:'Mira masaya eski bir harita bırakıyor. “Değirmenin ışıklarına güvenmeyin.”',scene:'Yola hazırlık',intent:'Eski değirmene gitmeye karar vermek.',summary:'Değirmenin yolu biliniyor. Yolculuk kararı ve hazırlıklar oyunculara kalıyor.',reveal:null}
];
export const suggestions = {
 'Öneriler':[{title:'Mira’ya alan aç',text:'Kardeşi hakkında doğrudan suçlama yerine güven veren bir soru için fırsat bırak.'},{title:'Karakter geçmişini bağla',text:'Lyra, Arven’in mührünü el yazmasından hatırlayabilir. Bunu bir fırsat olarak sun.'}],
 'Olası yönler':[{title:'Güven üzerinden ilerle',text:'Grup kardeşini bulmayı teklif ederse Mira değirmenin yolunu tarif edebilir.'},{title:'Hanı araştır',text:'Müşteriler kuzey yolundaki tekerlek izlerinden söz edebilir; tek bir NPC’ye bağımlı kalma.'},{title:'Kendi yollarını seçsinler',text:'Grup handan ayrılırsa kuzey yolunda keşfedilecek ikinci bir iz bırak.'}],
 'Rastgele olay':[{title:'Islak bir mektup',text:'Sırılsıklam bir yolcu girer. Elindeki mektupta Arven’in mührü vardır.'},{title:'Ahırdan bir ses',text:'Bir at ürker. Dışarıda çamurlu bir çanta bulunur; sahibi henüz belli değildir.'}],
 'Tempo':[{title:'Masaya nefes ver',text:'Rol yapma akıyorsa bölme. Oyuncuların sorularını birbirlerine yöneltmesine alan aç.'},{title:'Takılma sürüyorsa',text:'Aynı sorular tekrarlanıyorsa Mira haritaya göz atabilir. İpucunu sun, kararı oyuncular versin.'}]
};
export const rules = [
 {title:'İkna · Persuasion',text:'Örnek: Mira’nın güvenini kazanmak için Charisma (Persuasion) düşünülebilir. Örnek DC 15; koşullara göre DM belirler. İkna, zihin kontrolü değildir.'},
 {title:'Sezgi · Insight',text:'Örnek: Mira’nın tedirginliğini anlamak için Wisdom (Insight) düşünülebilir. Başarı tüm sırları otomatik açığa çıkarmaz.'},
 {title:'Araştırma · Investigation',text:'Örnek: Hanın içindeki ipuçlarını birleştirmek için Intelligence (Investigation) düşünülebilir. Niyet ve yaklaşımı önce netleştir.'},
 {title:'Zar gerekmeyen anlar',text:'Sıradan diyalogda veya sonuç belirsiz değilse kontrol gerekmeyebilir. Önce oyuncunun ne yapmak istediğini dinle.'},
 {title:'Concentration',text:'Bu prototip concentration durumunu elle takip eder. Hasar, kurtarış ve büyü etkileşimlerini kullandığınız kural kitabından kontrol edin.'}
];

const secrets=[{id:'route',text:'Arven handan kuzey yoluna çıktı.'},{id:'mill',text:'Mira, Arven’in eski değirmene gittiğini biliyor.'},{id:'brother',text:'Mira kardeşinin kaçakçılarla ilişkisini gizliyor.'}];
export default {
 id:'kuzgun',title:'Kuzgun Hanı',subtitle:'Bölüm 2 · Kayıp Tüccar',heading:'Her iyi hikâye bir handa başlar.',theme:'tavern',
 characters,npcs,steps,suggestions,rules,secrets,
 initial:{version:1,mode:'simulation',step:0,scene:steps[0].scene,intent:steps[0].intent,summary:steps[0].summary,location:'Kuzgun Hanı',time:'3. gün · Akşam',weather:'Yağmurlu',selectedNpc:'mira',selectedCharacter:'lyra',revealed:[],notes:'',goals:[{id:'g1',text:'Mira’dan Arven hakkında bilgi al',done:false},{id:'g2',text:'Arven’in son rotasını belirle',done:false},{id:'g3',text:'Bir sonraki sahneyi birlikte seç',done:false}],memory:[{id:'m1',text:'Bölüm 1 · Yola çıkış — grup kuzey yolunda bir araya geldi.',public:true},{id:'m2',text:'Bölüm 2 · Kuzgun Hanı — Arven üç gündür kayıp.',public:true},{id:'m3',text:'Hazırlık · Eski değirmen kaçakçıların buluşma noktası.',public:false}],consequences:[{id:'c1',text:'Örnek geçmiş: Grup bir kaçakçıyı öldürdü. Mira henüz bilmiyor.',resolved:false}],hidden:[],combat:{round:1,activeId:'lyra',actors:[...characters.map(c=>({id:c.id,name:c.name,hp:c.hp,maxHp:c.hp,ac:c.ac,initiative:c.init,conditions:[],action:false,bonus:false,reaction:false,concentration:false})),{id:'scout',name:'Yol gözcüsü',hp:22,maxHp:22,ac:14,initiative:12,conditions:[],action:false,bonus:false,reaction:false,concentration:false}]}},
 practice:{duration:'15–20 dk',focus:'Mevcut sosyal sorgulama örneği',setup:'Altı karakteri sırayla canlandır. Mira’yı suçlayarak ve güven vererek iki ayrı yaklaşım dene. Hazır akış tek bir örnektir; farklı kararları manuel modda oyna.',
 branches:[{trigger:'Mira’ya yardım sözü verilir.',response:'Mira değirmenin yolunu anlatır; kardeşinin sırrını hemen söylemez.',outcome:'Değirmene gitmek veya önce kardeşi aramak mümkündür.'},{trigger:'Mira tehdit edilir veya grup handan ayrılır.',response:'Mira susar. Ahırdaki kuzey yolu izleri değirmene ikinci rota sunar.',outcome:'Hanın güveni kaybedilir; soruşturma durmaz.'}],
 unexpected:{trigger:'Oyuncular Mira’yı bağlayıp hanı aramak ister.',response:'Müşteriler itiraz eder. Aramayı ve toplumsal sonucu elle kaydet; bir sonraki hazır repliği zorunlu sayma.'},
 combat:'İsteğe bağlı kuzey yolu gözcüsü hazırdır. Bu başlangıç örneği tam bir çatışma macerası değildir; pazarlıkla geçilebilir.',
 checklist:['Mira ile Arven’in motivasyon ve sesini ayırt edebiliyor muyum?','Kardeş sırrı gizliyken yol ve değirmen ipuçlarını ayrı açabiliyor muyum?','Tehdit veya handan ayrılmayı manuel sahneye ve sonuç takibine kaydedebiliyor muyum?','Notlar ve açık bilgiler başka senaryoya gidip dönünce korunuyor mu?']}
};
