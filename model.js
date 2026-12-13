import {getScenario,DEFAULT_SCENARIO_ID} from './scenarios.js';
export {getScenario,scenarios,DEFAULT_SCENARIO_ID} from './scenarios.js';
// Eski Kuzgun kaydı aynı anahtarda korunur.
export const STORAGE_KEY='dmcopilot.kuzgun.v1';
export const ACTIVE_SCENARIO_KEY='dmcopilot.active-scenario.v1';
export const storageKey=id=>`dmcopilot.${getScenario(id).id}.v1`;
// İlk prototipin veri dışa aktarımlarını koru.
export const {characters,npcs,steps,suggestions,rules}=getScenario(DEFAULT_SCENARIO_ID);
export function initialState(id=DEFAULT_SCENARIO_ID){
 const scenario=getScenario(id);
 return {...structuredClone(scenario.initial),scenarioId:scenario.id,testChecks:[]};
}
export function advanceScene(state){
 const {steps}=getScenario(state.scenarioId);
 if(state.step>=steps.length-1)return false;
 state.step++;const next=steps[state.step];
 for(const key of ['scene','intent','summary','location','time','weather'])if(next[key]!==undefined)state[key]=next[key];
 if(next.reveal&&!state.revealed.includes(next.reveal))state.revealed.push(next.reveal);
 return true;
}
export const orderActors = combat => [...combat.actors].sort((a,b)=>b.initiative-a.initiative || a.name.localeCompare(b.name,'tr'));
export function nextTurn(combat){const ordered=orderActors(combat);if(!ordered.length)return;const current=ordered.findIndex(a=>a.id===combat.activeId);const next=(current+1)%ordered.length;if(next===0&&current>=0)combat.round++;combat.activeId=ordered[next].id;Object.assign(combat.actors.find(a=>a.id===combat.activeId),{action:false,bonus:false,reaction:false});}
export function setHp(actor,value){const n=Number(value);if(Number.isFinite(n))actor.hp=Math.max(0,Math.min(actor.maxHp,Math.trunc(n)));}

export function parseState(raw,id=DEFAULT_SCENARIO_ID){
 const d=initialState(id),scenario=getScenario(id);
 try{
  const s=JSON.parse(raw);
  // scenarioId olmayan v1 kayıt yalnızca özgün Kuzgun senaryosuna taşınır.
  if(!s||s.version!==1||(s.scenarioId??DEFAULT_SCENARIO_ID)!==scenario.id)return d;
  if(!['goals','memory','consequences','revealed','hidden'].every(k=>Array.isArray(s[k])))return d;
  if(!Number.isInteger(s.step)||s.step<0||s.step>=scenario.steps.length||!['manual','simulation'].includes(s.mode))return d;
  if(['location','scene','intent','summary','time','weather','notes'].some(k=>typeof s[k]!=='string'))return d;
  if(!s.goals.every(g=>g&&typeof g.id==='string'&&typeof g.text==='string'&&typeof g.done==='boolean')||
     !s.memory.every(m=>m&&typeof m.id==='string'&&typeof m.text==='string'&&typeof m.public==='boolean')||
     !s.consequences.every(c=>c&&typeof c.id==='string'&&typeof c.text==='string'&&typeof c.resolved==='boolean'))return d;
  const secretIds=scenario.secrets.map(v=>v.id);
  if(!s.revealed.every(v=>secretIds.includes(v))||!s.hidden.every(v=>typeof v==='string'))return d;
  if(!scenario.npcs.some(n=>n.id===s.selectedNpc)||!scenario.characters.some(c=>c.id===s.selectedCharacter))return d;
  const combat=s.combat;
  if(!Number.isInteger(combat?.round)||combat.round<1||!Array.isArray(combat.actors)||!combat.actors.length)return d;
  if(!combat.actors.every(a=>a&&typeof a.id==='string'&&typeof a.name==='string'&&Number.isFinite(a.hp)&&Number.isFinite(a.maxHp)&&a.maxHp>0&&a.hp>=0&&a.hp<=a.maxHp&&Number.isFinite(a.initiative)&&Number.isFinite(a.ac)&&Array.isArray(a.conditions)&&a.conditions.every(c=>typeof c==='string')))return d;
  if(new Set(combat.actors.map(a=>a.id)).size!==combat.actors.length||!combat.actors.some(a=>a.id===combat.activeId))return d;
  const testChecks=s.testChecks??[];
  if(!Array.isArray(testChecks)||!testChecks.every(i=>Number.isInteger(i)&&i>=0&&i<scenario.practice.checklist.length))return d;
  return {...d,...s,scenarioId:scenario.id,testChecks:[...new Set(testChecks)]};
 }catch{return d;}
}
// Senaryolar birbirinin notlarını değiştirmez; kayıt engelliyken de oturum belleği korunur.
export function createScenarioSession(storage,onError=()=>{}){
 const cache=new Map();
 const read=key=>{try{return storage.getItem(key);}catch{onError();return null;}};
 const write=(key,value)=>{try{storage.setItem(key,value);}catch{onError();}};
 const load=id=>{const key=getScenario(id).id;if(!cache.has(key))cache.set(key,parseState(read(storageKey(key)),key));return cache.get(key);};
 return {
  start(){return load(getScenario(read(ACTIVE_SCENARIO_KEY)).id);},
  save(state){cache.set(state.scenarioId,state);write(storageKey(state.scenarioId),JSON.stringify(state));write(ACTIVE_SCENARIO_KEY,state.scenarioId);},
  switchTo(state,id){this.save(state);const next=load(id);this.save(next);return next;},
  reset(id){const fresh=initialState(id);this.save(fresh);return fresh;}
 };
}
