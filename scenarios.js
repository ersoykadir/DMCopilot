import kuzgun from './scenarios/kuzgun.js';
import tuz from './scenarios/tuz.js';
import sarnic from './scenarios/sarnic.js';
import kervan from './scenarios/kervan.js';
import maske from './scenarios/maske.js';
import fener from './scenarios/fener.js';
export const scenarios=[kuzgun,tuz,sarnic,kervan,maske,fener];
export const DEFAULT_SCENARIO_ID='kuzgun';
export const getScenario=id=>scenarios.find(s=>s.id===id)||kuzgun;
