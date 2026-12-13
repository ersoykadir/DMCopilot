const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const disclosure=(id,title,body,open)=>`<details data-reference="${esc(id)}" ${open.has(id)?'open':''}><summary>${esc(title)}</summary>${body}</details>`;
export function preparationContent(scenario,{publicView=false,open=new Set()}={}){
 const p=scenario.preparation;if(publicView||!p)return '';
 return `<div class="panel-body"><p class="muted">DM’e özel · Oyunculara yalnızca keşfettikleri kısmı aktar.</p><p class="prep-truth">${esc(p.truth)}</p><h3>Başlangıçta anlat</h3><blockquote>${esc(p.opening)}</blockquote><div class="prep-columns"><div><h3>Belgeler ve nesneler · nerede, ne yazıyor?</h3>${p.evidence.map(e=>disclosure(`evidence-${e.id}`,e.title,`<p><b>Yeri:</b> ${esc(e.location)}</p><blockquote>${esc(e.text)}</blockquote><p><b>Dayanak:</b> ${esc(e.status)}</p><p><b>Nasıl bulunur:</b> ${esc(e.discovery)}</p>`,open)).join('')}</div><div><h3>Konuşma hangi izden ilerler?</h3><ol class="prep-leads">${p.leads.map(l=>`<li><b>${esc(l.cue)}</b><p>${esc(l.question)}</p><p>${esc(l.response)}</p></li>`).join('')}</ol><p class="prep-exit">${esc(p.exit)}</p></div></div></div>`;
}
export function npcAnswers(npc,{publicView=false,open=new Set()}={}){
 if(publicView||!npc.answers)return '';
 return `<div class="npc-answers"><h3>Masada sorulursa · DM’e özel</h3>${npc.answers.map((a,i)=>disclosure(`answer-${npc.id}-${i}`,a.question,`<p><b>Ne zaman:</b> ${esc(a.when)}</p><blockquote>${esc(a.answer)}</blockquote><p>${esc(a.limit)}</p>`,open)).join('')}</div>`;
}
export function clueContext(clue,{publicView=false}={}){
 if(publicView||!clue.source)return '';
 return `<dl class="clue-context"><dt>Kaynak / konum</dt><dd>${esc(clue.source)}</dd><dt>Ne zaman paylaş?</dt><dd>${esc(clue.trigger)}</dd><dt>Sonraki doğal soru</dt><dd>${esc(clue.followUp)}</dd></dl>`;
}
