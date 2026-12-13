import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {scenarios,getScenario,initialState,advanceScene,parseState,createScenarioSession,storageKey,STORAGE_KEY,ACTIVE_SCENARIO_KEY} from '../model.js';

const memoryStorage=()=>{const data=new Map();return {data,getItem:key=>data.get(key)??null,setItem:(key,value)=>data.set(key,value)};};
test('Catalog retains Kuzgun plus exactly five distinct complete practice scenarios',()=>{
 assert.equal(scenarios.length,6);assert.equal(new Set(scenarios.map(s=>s.id)).size,6);
 assert.equal(getScenario('unknown').id,'kuzgun');assert.equal(storageKey('kuzgun'),STORAGE_KEY);
 for(const scenario of scenarios){
  const state=initialState(scenario.id);
  assert.equal(state.scenarioId,scenario.id);assert.equal(scenario.characters.length,6);
  for(const c of scenario.characters)assert.ok(c.hook.length>15);
  assert.ok(scenario.npcs.length>=2);
  assert.equal(new Set(scenario.npcs.map(n=>n.id)).size,scenario.npcs.length);
  for(const npc of scenario.npcs)for(const key of ['fact','motivation','fear','voice','quote'])assert.ok(npc[key]?.length>15,`${scenario.id}/${npc.id}/${key}`);
  assert.ok(scenario.steps.length>=5);assert.ok(scenario.secrets.length>=3);
  assert.equal(new Set(scenario.secrets.map(s=>s.id)).size,scenario.secrets.length);
  for(const step of scenario.steps){for(const key of ['speaker','line','scene','intent','summary'])assert.equal(typeof step[key],'string');if(step.reveal)assert.ok(scenario.secrets.some(s=>s.id===step.reveal));}
  assert.deepEqual(Object.keys(scenario.suggestions),['Öneriler','Olası yönler','Rastgele olay','Tempo']);
  for(const entries of Object.values(scenario.suggestions))assert.ok(entries.length&&entries.every(e=>e.title&&e.text));
  const p=scenario.practice;assert.ok(p.setup&&p.focus&&p.duration&&p.combat&&p.unexpected.trigger&&p.unexpected.response);
  assert.ok(p.branches.length>=(scenario.id==='kuzgun'?2:3));
  assert.ok(p.branches.every(b=>b.trigger&&b.response&&b.outcome));assert.ok(p.checklist.length>=4);
  assert.ok(state.memory.some(m=>m.public)&&state.memory.some(m=>!m.public));
  assert.deepEqual(parseState(JSON.stringify(state),scenario.id),state);
 }
});
test('Every script ends, reveals only its own planned clues and keeps templates immutable',()=>{
 for(const scenario of scenarios){
  const state=initialState(scenario.id),template=JSON.stringify(scenario.initial);
  for(let i=1;i<scenario.steps.length;i++){
   assert.equal(advanceScene(state),true);assert.equal(state.step,i);
   assert.equal(state.summary,scenario.steps[i].summary);
   if(scenario.steps[i].location)assert.equal(state.location,scenario.steps[i].location);
   if(scenario.steps[i].time)assert.equal(state.time,scenario.steps[i].time);
  }
  assert.equal(advanceScene(state),false);
  assert.deepEqual(state.revealed,[...new Set(scenario.steps.map(s=>s.reveal).filter(Boolean))]);
  assert.equal(JSON.stringify(scenario.initial),template);
  assert.deepEqual(parseState(JSON.stringify(state),scenario.id),state);
 }
 const maske=initialState('maske');while(advanceScene(maske));assert.ok(!maske.revealed.includes('replica'));
});
test('Scenario switching, reload and scoped reset preserve independent notes, clues and combat',()=>{
 const storage=memoryStorage(),session=createScenarioSession(storage);
 let s=session.start();s.notes='Kuzgun notu';s.selectedNpc='arven';s.hidden=['rules'];s.goals[0].done=true;s.testChecks=[0];advanceScene(s);s.combat.actors[0].hp=7;
 const savedKuzgun=structuredClone(s);
 s=session.switchTo(s,'kervan');assert.equal(s.step,0);assert.equal(s.notes,'');assert.equal(s.combat.actors[0].hp,24);
 s.notes='Kervan notu';s.combat.round=3;s.combat.actors[0].conditions=['Prone'];s.testChecks=[1];session.save(s);
 const savedKervan=structuredClone(s);
 assert.equal(storage.getItem(ACTIVE_SCENARIO_KEY),'kervan');
 assert.deepEqual(createScenarioSession(storage).start(),savedKervan);
 s=session.switchTo(s,'kuzgun');assert.deepEqual(s,savedKuzgun);
 s=session.reset('kuzgun');assert.deepEqual(s,initialState('kuzgun'));
 s=session.switchTo(s,'kervan');assert.deepEqual(s,savedKervan);
});
test('Legacy v1 Kuzgun state migrates without losing user edits or changing its storage key',()=>{
 const storage=memoryStorage(),legacy=initialState();delete legacy.scenarioId;delete legacy.testChecks;
 legacy.notes='Eski gerçek notlar';legacy.memory.push({id:'legacy',text:'Eski hafıza',public:false});legacy.combat.actors[0].hp=5;legacy.step=3;legacy.revealed=['route','mill'];
 storage.setItem(STORAGE_KEY,JSON.stringify(legacy));
 const migrated=createScenarioSession(storage).start();
 assert.deepEqual(migrated,{...legacy,scenarioId:'kuzgun',testChecks:[]});
 assert.deepEqual(parseState(JSON.stringify(legacy),'tuz'),initialState('tuz'));
});
test('Corrupt selection and cross-scenario or invalid states recover only the requested defaults',()=>{
 const storage=memoryStorage();storage.setItem(ACTIVE_SCENARIO_KEY,'removed-scenario');assert.equal(createScenarioSession(storage).start().scenarioId,'kuzgun');
 for(const scenario of scenarios){
  const id=scenario.id,base=initialState(id);
  const invalid=[null,'{bad',JSON.stringify({...base,scenarioId:'wrong'}),JSON.stringify({...base,step:999}),JSON.stringify({...base,revealed:['foreign-secret']}),JSON.stringify({...base,selectedNpc:'foreign-npc'}),JSON.stringify({...base,testChecks:[999]}),JSON.stringify({...base,combat:{...base.combat,activeId:'missing'}})];
  for(const raw of invalid)assert.deepEqual(parseState(raw,id),base);
 }
});
test('Denied or full local storage keeps each scenario usable in session memory',()=>{
 let errors=0;const session=createScenarioSession({getItem(){throw Error('denied');},setItem(){throw Error('full');}},()=>errors++);
 let s=session.start();s.notes='Bellekte Kuzgun';s=session.switchTo(s,'fener');s.notes='Bellekte Fener';s=session.switchTo(s,'kuzgun');assert.equal(s.notes,'Bellekte Kuzgun');
 s=session.switchTo(s,'fener');assert.equal(s.notes,'Bellekte Fener');assert.ok(errors>0);
 s=session.reset('fener');assert.equal(s.notes,'');s=session.switchTo(s,'kuzgun');assert.equal(s.notes,'Bellekte Kuzgun');
});
test('Pages build contains the entire working scenario module graph and excludes server files',async()=>{
 const root=new URL('../',import.meta.url),dist=new URL('dist/',root);
 await promisify(execFile)(process.execPath,['scripts/build-pages.mjs'],{cwd:root});
 const visited=new Set();
 async function checkModule(relative){
  if(visited.has(relative))return;visited.add(relative);
  const builtUrl=new URL(relative,dist),sourceUrl=new URL(relative,root);
  const built=await readFile(builtUrl,'utf8');assert.equal(built,await readFile(sourceUrl,'utf8'),relative);
  for(const match of built.matchAll(/(?:from\s*|import\s*)['"](\.[^'"]+)['"]/g)){
   const dependency=new URL(match[1],builtUrl);
   await checkModule(dependency.href.slice(dist.href.length));
  }
 }
 await checkModule('app.js');
 for(const path of ['model.js','scenarios.js','scenarios/kuzgun.js','scenarios/tuz.js','scenarios/sarnic.js','scenarios/kervan.js','scenarios/maske.js','scenarios/fener.js','scenarios/shared.js','scenarios/party.js'])assert.ok(visited.has(path),path);
 for(const path of ['index.html','styles.css','assets/sigil.svg','docs/SENARYOLAR.md'])await access(new URL(path,dist));
 for(const path of ['server.mjs','package.json','.git/config'])await assert.rejects(access(new URL(path,dist)));
});
