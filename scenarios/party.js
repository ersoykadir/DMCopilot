export const characters = [
 {id:'lyra',name:'Lyra',type:'Elf · Büyücü',hp:24,ac:13,init:18,background:'Bilge',goal:'Kayıp el yazmasının izini bulmak.',trait:'Meraklı, temkinli ve kararlı.',ability:'Arcana +5 · Investigation +5',spells:'Mage Hand, Shield, Magic Missile',hook:'Arven’in taşıdığı mühür, aradığı el yazmasında da var.'},
 {id:'borak',name:'Borak',type:'Cüce · Savaşçı',hp:38,ac:16,init:16,background:'Asker',goal:'Eski birliğine verdiği sözü tutmak.',trait:'Açık sözlü, korumacı.',ability:'Athletics +5 · Intimidation +2',spells:'Second Wind · Action Surge',hook:'Mira’nın kardeşi, Borak’ın eski birliğini tanıyor.'},
 {id:'eren',name:'Eren',type:'İnsan · Haydut',hp:28,ac:14,init:14,background:'Sokak çocuğu',goal:'Kuzey yolundaki borcunu kapatmak.',trait:'Şüpheci, hızlı düşünen.',ability:'Stealth +6 · Sleight of Hand +6',spells:'Sneak Attack · Cunning Action',hook:'Kaçakçıların kullandığı işaretleri tanıyor.'},
 {id:'sena',name:'Sena',type:'İnsan · Rahip',hp:30,ac:16,init:11,background:'Mabet görevlisi',goal:'Kayıpları ailelerine kavuşturmak.',trait:'Sabırlı ve şefkatli.',ability:'Insight +5 · Medicine +5',spells:'Guidance, Healing Word, Bless',hook:'Mira’nın endişesini anlayabilir.'},
 {id:'doran',name:'Doran',type:'Yarı elf · Ozan',hp:27,ac:13,init:13,background:'Eğlendirici',goal:'Unutulmuş bir baladı tamamlamak.',trait:'Konuşkan ve uzlaşmacı.',ability:'Persuasion +6 · Performance +6',spells:'Bardic Inspiration · Dissonant Whispers',hook:'Han müşterileri onun şarkılarını biliyor.'},
 {id:'nehir',name:'Nehir',type:'Elf · Kolcu',hp:32,ac:15,init:15,background:'Gezgin',goal:'Ormandaki kaybolmaların nedenini öğrenmek.',trait:'Dikkatli ve az konuşan.',ability:'Survival +5 · Perception +5',spells:'Hunter’s Mark · Goodberry',hook:'Değirmene uzanan eski patikayı biliyor.'}
];

// Aynı örnek grubu koru; yalnızca bu maceraya ait DM sahne bağlarını değiştir.
export function partyWithHooks(hooks){return characters.map((c,i)=>({...c,hook:hooks[i]}));}
