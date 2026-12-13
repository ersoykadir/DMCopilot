import {partyWithHooks} from './party.js';

export const actor = (id,name,hp,ac,initiative) => ({id,name,hp,maxHp:hp,ac,initiative,conditions:[],action:false,bonus:false,reaction:false,concentration:false});
// Hazır örneklerdir. Sonuçları, zarları ve dalları DM elle yönetir.
export function defineScenario(data){
 const characters=partyWithHooks(data.hooks);
 return {...data,characters,theme:data.id,initial:{
  version:1,mode:'simulation',step:0,scene:data.steps[0].scene,intent:data.steps[0].intent,summary:data.steps[0].summary,
  location:data.location,time:data.time,weather:data.weather,selectedNpc:data.npcs[0].id,selectedCharacter:characters[0].id,
  revealed:[],notes:'',goals:data.goals.map((text,i)=>({id:`g${i+1}`,text,done:false})),
  memory:data.memory.map((m,i)=>({id:`m${i+1}`,...m})),
  consequences:data.consequences.map((text,i)=>({id:`c${i+1}`,text,resolved:false})),hidden:[],
  combat:{round:1,activeId:'lyra',actors:[...characters.map(c=>actor(c.id,c.name,c.hp,c.ac,c.init)),...data.enemies]}
 }};
}
export const rules = [
 {title:'Niyet ve belirsizlik',text:'Önce hedefi ve yöntemi sor. Temel ilerleme ipucunu tek bir kontrole kilitleme; risk varsa başarısızlığın zaman, güven veya konum maliyetini önceden belirle.'},
 {title:'Sosyal yaklaşım',text:'İkna veya sezgi sonucu NPC’nin neyi neden istediğine göre yorumlanır. Başarılı bir konuşma bütün sırları veya rızayı otomatik sağlamaz.'},
 {title:'Keşif ve zaman',text:'Görünür ipucunu doğrudan ver. Tehlikeli incelemede süre ve olası sonucu anlat; saat, hava ve konumu manuel güncelle. Prototip bunları hesaplamaz.'},
 {title:'Combat · örnek değerler',text:'Hazır HP, AC ve initiative yalnızca arayüz denemesi içindir; dengelenmiş karşılaşma veya tam yaratık profili değildir. Saldırı, hasar, kurtarış ve özel yetenekleri seçtiğiniz kurallarla DM çözer.'},
 {title:'Concentration ve conditions',text:'Takip kutuları elle yönetilir. Hasar, koşul veya sahne değişince otomatik çözüm bekleme; kullandığınız edisyonun kurallarını kontrol et.'}
];
