/* =====================================================================
   V9.7 — phonics after silent e, in the same small-step format as V9.5
   E-5 ai/ay → E-5b ee/ea → E-5c oa/ow/igh → E-6 ar/or → E-6b er/ir/ur → E-7 oi/oy, ou/ow
   Same sheet mix: picture→word, word→picture, build it, which word fits,
   read and answer, review. The word is never read aloud before she answers.
   ===================================================================== */
(function(){
'use strict';
const S = window.V95_STEPS, levelFor = window.V95_levelFor;
if(!S || !levelFor) return;
S['E-5'] = {skill:'Vowel teams: ai and ay', pat:['ai','ay'],
  lesson:['ai and ay', 'Two vowels together say the long a', 'r + ai + n → <b>rain</b> &nbsp; pl + ay → <b>play</b>',
    ['Find ai or ay.','Both say "ay", like the letter A.','Blend the whole word.'],
    'ai is usually in the middle of a word (rain, snail) and ay at the end (play, day). When two vowels go walking, the first one does the talking.'],
  words:[['rain','🌧️',['ran','ruin']],['train','🚂',['tan','drain']],['snail','🐌',['sail','snap']],['pail','🪣',['pal','sail']],
    ['mail','📬',['mall','nail']],['nail','',['mail','nap']],['paint','🎨',['pant','point']],['chain','⛓️',['chin','cane']],
    ['tray','',['try','trap']],['hay','',['hat','say']],['play','',['plan','pay']],['day','',['dad','dry']],['stay','',['stag','say']]],
  cloze:[['The ___ is on the track.','train','tray','tan'],['The ___ is not fast.','snail','sail','snap'],
    ['I got a lot of ___ today.','mail','mall','nail'],['Can we ___ in the rain?','play','plan','clay'],
    ['Dad will ___ the wall red.','paint','pant','point'],['Tap the ___ in.','nail','mail','nap']],
  qs:[['The snail is on the pail.','Where is the snail?','on the pail','on the train','in the rain'],
    ['Jay will paint the gate.','What will Jay paint?','the gate','the train','the tray'],
    ['We play in the rain all day.','When do we play?','all day','at lunch','on Sunday'],
    ['The train has a long chain.','What does the train have?','a chain','a tail','a nail']]};
S['E-5b'] = {skill:'Vowel teams: ee and ea', pat:['ee','ea'],
  lesson:['ee and ea', 'Both say the long e', 'tr + ee → <b>tree</b> &nbsp; s + ea + l → <b>seal</b>',
    ['Find ee or ea.','Both say "ee", like the letter E.','Blend the whole word.'],
    'ee and ea sound the same, so reading them is the goal here; spelling which one comes with time. A few ai/ay words are mixed in for review.'],
  words:[['tree','🌳',['three','try']],['bee','🐝',['be','bed']],['sheep','🐑',['ship','shape']],['feet','🦶',['fat','fit']],
    ['seal','🦭',['sell','sail']],['leaf','🍃',['loaf','left']],['teeth','🦷',['three','tenth']],['peach','🍑',['pitch','patch']],
    ['beach','🏖️',['bench','bead']],['queen','',['quiz','quit']],['sleep','',['slip','slap']],['seat','',['set','sat']],['seed','',['sad','said']]],
  cloze:[['A ___ can buzz.','bee','bed','beg'],['The ___ can swim in the sea.','seal','sell','sail'],
    ['I brush my ___.','teeth','three','tenth'],['A green ___ fell off the tree.','leaf','loaf','left'],
    ['It is time to go to ___.','sleep','slip','slap'],['We had fun at the ___.','beach','beak','bead']],
  qs:[['The sheep sleep by the tree.','Where do the sheep sleep?','by the tree','on the beach','in the sea'],
    ['Three bees sat on a leaf.','How many bees?','three','two','five'],
    ['The queen has green feet.','What is green?','her feet','her teeth','her seat'],
    ['We eat a peach at the beach.','What do we eat?','a peach','a leaf','a seal']]};
S['E-5c'] = {skill:'Vowel teams: oa, ow and igh', pat:['oa','ow','igh'],
  lesson:['oa, ow and igh', 'Long o and long i teams', 'b + oa + t → <b>boat</b> &nbsp; l + igh + t → <b>light</b>',
    ['oa and ow (at the end) say "oh".','igh says "eye" — the g and h are silent.','Blend the whole word.'],
    'oa is usually in the middle (boat), ow at the end (snow). igh is a three-letter team: "light", "night". ow can also say "ow" as in cow — that comes on a later step.'],
  words:[['boat','⛵',['bat','boot']],['goat','🐐',['got','gate']],['coat','🧥',['cot','cat']],['soap','🧼',['sap','soup']],
    ['toast','🍞',['toss','test']],['road','🛣️',['rod','read']],['snow','❄️',['slow','snap']],['bow','🎀',['bay','bog']],
    ['light','💡',['lit','lot']],['night','🌙',['nut','nine']],['high','',['hip','hay']],['bright','',['brag','bring']],['slow','',['slot','snow']]],
  cloze:[['The ___ is on the lake.','boat','bat','boot'],['Put on your ___. It is snowing!','coat','cot','cat'],
    ['Wash your hands with ___.','soap','sap','soup'],['Switch on the ___.','light','lit','lot'],
    ['The ___ is white and cold.','snow','slow','snap'],['I had ___ and jam.','toast','toss','test']],
  qs:[['The goat is in the boat.','Where is the goat?','in the boat','on the road','in the snow'],
    ['Snow fell all night.','What fell?','snow','rain','a light'],
    ['The light is bright.','What is bright?','the light','the boat','the road'],
    ['Joan has a red coat and a bow.','What does Joan have?','a coat and a bow','a goat and a boat','soap and toast']]};
S['E-6'] = {skill:'Bossy r: ar and or', pat:['ar','or'],
  lesson:['ar and or', 'The r changes the vowel', 'c + ar → <b>car</b> &nbsp; c + or + n → <b>corn</b>',
    ['Find the vowel with r after it.','ar says "ar" (car). or says "or" (corn).','Blend the whole word.'],
    'The r is bossy: it changes the vowel sound. ar like a pirate ("arr!"), or like "or" in "this or that".'],
  words:[['car','🚗',['cat','core']],['star','⭐',['stir','stare']],['jar','',['jam','jaw']],['shark','🦈',['shake','sharp']],
    ['corn','🌽',['cone','core']],['fork','🍴',['fox','fort']],['horse','🐴',['hose','house']],['arm','💪',['am','aim']],
    ['barn','',['born','burn']],['park','',['pork','pack']],['farm','',['firm','form']],['storm','',['stem','stork']],['short','',['shirt','shot']]],
  cloze:[['I eat with a ___.','fork','fox','fort'],['The pig is in the ___.','barn','born','burn'],
    ['A ___ can swim fast.','shark','share','sharp'],['The ___ is up at night.','star','stir','stare'],
    ['We play in the ___.','park','pork','pack'],['The ___ can run and jump.','horse','hose','house']],
  qs:[['The horse ate the corn.','What did the horse eat?','the corn','the fork','the star'],
    ['The car is in the barn.','Where is the car?','in the barn','in the park','on the farm'],
    ['A shark swam in the storm.','What swam?','a shark','a horse','a car'],
    ['Mark has a jar of jam.','What does Mark have?','a jar of jam','a fork','a car']]};
S['E-6b'] = {skill:'Bossy r: er, ir and ur', pat:['er','ir','ur'],
  lesson:['er, ir and ur', 'Three spellings, one sound: "er"', 'b + ir + d → <b>bird</b> &nbsp; n + ur + se → <b>nurse</b>',
    ['Find er, ir or ur.','All three say "er".','Blend the whole word.'],
    'er, ir and ur all sound the same, so the sheets never ask her to choose between them by sound alone — only by reading. Spelling which one comes with practice.'],
  words:[['bird','🐦',['bad','bid']],['girl','👧',['grill','gal']],['shirt','👕',['short','shut']],['nurse','🧑‍⚕️',['nose','purse']],
    ['fern','🌿',['fan','firm']],['purse','👛',['nurse','pass']],['skirt','',['skit','short']],['curl','',['car','curb']],
    ['first','',['fist','fast']],['herd','',['hard','head']],['turn','',['torn','tan']],['her','',['hen','hear']]],
  cloze:[['The ___ sang in the tree.','bird','bad','bid'],['The ___ helps the sick kid.','nurse','nose','purse'],
    ['Put the cash in your ___.','purse','nurse','pass'],['Take a left ___ at the park.','turn','torn','tan'],
    ['Sam was ___ in line, not last.','first','fist','fast'],['The ___ has a red bow.','girl','grill','gal']],
  qs:[['The girl has a red skirt.','What does the girl have?','a red skirt','a red bird','a red purse'],
    ['A bird sat on the fern.','Where did the bird sit?','on the fern','on the girl','on the shirt'],
    ['The nurse was first in line.','Who was first?','the nurse','the girl','the bird'],
    ['Her shirt is red.','What is red?','her shirt','her skirt','her purse']]};
S['E-7'] = {skill:'oi and oy, ou and ow', pat:['oi','oy','ou','ow'],
  lesson:['oi, oy, ou, ow', 'Sounds that slide: "oy" and "ow"', 'c + oi + n → <b>coin</b> &nbsp; c + ow → <b>cow</b>',
    ['oi and oy say "oy" (coin, boy).','ou and ow can say "ow" (house, cow).','oy comes at the end; oi and ou in the middle; ow at the end or before l or n.'],
    'These vowels slide from one sound to another: "oy" like a toy, "ow" like when you bump your knee. ow can also say "oh" (snow) — if one does not make sense, try the other.'],
  words:[['coin','🪙',['corn','cone']],['boy','👦',['bay','bow']],['oil','',['all','owl']],['house','🏠',['horse','hose']],
    ['mouse','🐭',['moose','mouth']],['cow','🐄',['cot','crow']],['owl','🦉',['oil','all']],['cloud','☁️',['clod','cold']],
    ['mouth','👄',['moth','month']],['toy','🧸',['toe','tray']],['soil','',['sail','sell']],['down','',['dawn','drown']],['out','',['oat','hot']]],
  cloze:[['Put the ___ in the bank.','coin','corn','cone'],['The ___ has a red toy.','boy','bay','buy'],
    ['The ___ is in the barn.','cow','cot','crow'],['A ___ ran into the house.','mouse','moss','mouth'],
    ['The sun is under a ___.','cloud','clod','cold'],['Plant the seed in the ___.','soil','sail','sell']],
  qs:[['The boy has a toy cow.','What does the boy have?','a toy cow','a coin','a crown'],
    ['The owl sat on the house.','Where did the owl sit?','on the house','on the cloud','in the soil'],
    ['A mouse found a coin.','What did the mouse find?','a coin','a toy','a crown'],
    ['The cow is out in the rain.','Where is the cow?','out in the rain','in the house','on the cloud']]};

function install(){
  if(ENG.some(l => l.id === 'E-7')) return;
  const at = id => ENG.findIndex(l => l.id === id);
  ['E-5','E-5b','E-5c','E-6'].forEach(id => { const i = at(id); if(i >= 0) ENG[i] = levelFor(id); });
  const i6 = at('E-6'); if(i6 >= 0) ENG.splice(i6 + 1, 0, levelFor('E-6b'), levelFor('E-7'));
}
install();

/* one time: passes from the old spelling-only E-5 to E-6 sheets don't count toward the new steps */
const OLD = ['E-5','E-5b','E-5c','E-6'];
const migrate17 = migrate;
window.migrate = migrate = function(){
  migrate17();
  if(DB.v97) return;
  DB.v97 = dayKey();
  (DB.students || []).forEach(s => {
    try{
      if(s.v97) return; s.v97 = dayKey();
      (s.history || []).forEach(h => { if(h.subject === 'english' && OLD.includes(h.level)) h.v94old = true; });
      s.seen = (s.seen || []).filter(x => !OLD.some(id => x === 'e:' + id));
      s.misses = (s.misses || []).filter(m => !(m.subject === 'english' && OLD.includes(m.level || '')));
      s.reviewQueue = (s.reviewQueue || []).filter(r => !(r.subject === 'english' && OLD.includes(r.level || '')));
    }catch(e){}
  });
};
})();
