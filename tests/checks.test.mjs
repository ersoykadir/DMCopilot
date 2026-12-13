import test from 'node:test';
import assert from 'node:assert/strict';
import {checkSituations,getCheckAdvice,checkHelperContent} from '../checks.js';
import {preparationContent,npcAnswers,clueContext} from '../preparation.js';
import {getScenario,initialState,advanceScene,parseState} from '../model.js';

test('Helper distinguishes reading intentions, influencing someone and making an NPC decision',()=>{
 const npc=getScenario('tuz').npcs[0];
 assert.equal(getCheckAdvice({intent:'read-person'}).roll,'Wisdom (Insight)');
 assert.equal(getCheckAdvice({intent:'persuade'}).roll,'Charisma (Persuasion)');
 const decision=getCheckAdvice({actor:'npc',intent:'decide',npc});
 assert.equal(decision.kind,'decision');assert.match(decision.roll,/Zar gerekmez/);assert.match(decision.when,/Selin/);
 const html=checkHelperContent({actor:'npc',intent:'decide',npc});
 assert.ok(html.includes(npc.motivation));assert.ok(html.includes(npc.fear));
 assert.match(html,/NPC’nin ahlaki tercihini|iç çatışma|otomatik Wisdom/);
});
test('Certain or impossible tasks do not produce checks; prescribed saves keep their own rule',()=>{
 for(const situation of checkSituations.filter(s=>!['decide','resist'].includes(s.id))){
  for(const actor of ['player','npc']){
   assert.equal(getCheckAdvice({actor,intent:situation.id,stakes:'certain'}).kind,'no-roll');
   assert.equal(getCheckAdvice({actor,intent:situation.id,stakes:'impossible'}).kind,'no-roll');
   assert.equal(getCheckAdvice({actor,intent:situation.id,stakes:'uncertain'}).kind,'check');
  }
 }
 assert.equal(getCheckAdvice({intent:'resist',stakes:'certain'}).kind,'save');
 assert.equal(getCheckAdvice({actor:'player',intent:'decide'}).kind,'decision');
 assert.match(getCheckAdvice({actor:'player',intent:'decide'}).when,/oyuncu belirler/);
});
test('DM helper and preparation never render in player preview; authored strings are escaped',()=>{
 const scenario=getScenario('tuz');
 assert.equal(checkHelperContent({publicView:true,npc:scenario.npcs[0]}),'');
 assert.equal(preparationContent(scenario,{publicView:true}),'');
 assert.equal(npcAnswers(scenario.npcs[0],{publicView:true}),'');
 for(const clue of scenario.secrets)assert.equal(clueContext(clue,{publicView:true}),'');
 const malicious={name:'<img src=x onerror=alert(1)>',motivation:'<script>bad</script>',fear:'"<bad>'};
 const html=checkHelperContent({actor:'npc',intent:'decide',npc:malicious});
 assert.ok(!html.includes('<script>'));assert.ok(!html.includes('<img'));assert.match(html,/&lt;script&gt;/);
 assert.equal(preparationContent(getScenario('kuzgun')),'');
 assert.equal(npcAnswers(getScenario('kuzgun').npcs[0]),'');
});
test('Tuz reference connects physical documents and discoverable leads without forcing the letter',()=>{
 const scenario=getScenario('tuz');
 const html=preparationContent(scenario,{open:new Set(['evidence-notice'])});
 assert.match(html,/evidence-notice" open/);assert.match(html,/Belediye geçiş tarifesi/);assert.match(html,/Selin’in ceketinin iç cebindeki/);
 assert.ok(scenario.preparation.leads.length>=3);
 assert.ok(scenario.npcs.every(n=>n.answers?.length));
 assert.ok(scenario.secrets.every(c=>c.source&&c.trigger&&c.followUp));
 const state=initialState('tuz');while(advanceScene(state));
 assert.ok(state.revealed.includes('arrears'));assert.ok(!state.revealed.includes('orders'));
 assert.match(scenario.preparation.exit,/Mektup zorunlu hedef değildir/);
});
test('Existing Tuz progress and user notes survive new references and the added arrears clue',()=>{
 const state=initialState('tuz');
 Object.assign(state,{step:3,mode:'manual',notes:'Kullanıcının fiyat yorumu ve notları',summary:'Kullanıcının oynadığı farklı sahne',revealed:['receipt','medicine','orders'],testChecks:[1,4]});
 state.memory=[{id:'custom',text:'Kullanıcının hafızası',public:false}];state.combat.actors[0].hp=3;
 assert.deepEqual(parseState(JSON.stringify(state),'tuz'),state);
});
