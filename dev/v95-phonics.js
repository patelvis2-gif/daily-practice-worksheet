/* =====================================================================
   V9.5 — phonics ladder rebuilt in small steps (after short-vowel words)
   Model: UFLI Foundations / Wilson Fundations order — one new pattern at a
   time, cumulative review, decodable sentences, no guessing.
   Each step's sheet mixes:
     • picture → word   (3 real words that differ by the new pattern)
     • word → picture   (the word is never spoken)
     • build it         (hear the word, build it with letter tiles)
     • which word fits  (read a short sentence, pick the word that fits)
     • read and answer  (a decodable sentence and a question)
     • review           (items from the step before)
   The word is never read aloud before she answers a reading item, and the
   answer buttons wait a moment so she looks at the word first.
   ===================================================================== */
(function(){
'use strict';
const H = s => esc(String(s == null ? '' : s));

/* word rows: [word, picture or '', [two real words that differ by one sound]] */
const S = {};
S['E-2'] = {skill:'Two letters, one sound: sh and ch', pat:['sh','ch'],
  lesson:['sh and ch', 'Two letters that make one sound', 'sh + i + p → <b>ship</b> &nbsp; ch + i + p → <b>chip</b>',
    ['Look for sh or ch in the word.','Say the one sound: "shh" or "ch".','Then blend the rest of the word.'],
    'Make the sounds with her: sh is "quiet, finger on lips", ch is "a sneeze". When she sees s-h she should say one sound, not two. If she reads "s-h-ip", cover the h and show her sh is a team.'],
  words:[['ship','🚢',['chip','sip']],['shop','🏪',['chop','hop']],['fish','🐟',['fist','fin']],['dish','',['fish','dig']],
    ['shell','🐚',['bell','sell']],['chick','🐤',['check','kick']],['chip','',['ship','hip']],['cash','💵',['cat','mash']],
    ['chin','',['shin','thin']],['chop','',['shop','cop']],['shut','',['hut','shot']],['rich','',['rip','much']],
    ['much','',['mush','mud']],['shed','',['bed','red']],['wish','',['wig','dish']]],
  cloze:[['The fish is in the ___.','dish','dig','dip'],['Mom got chips at the ___.','shop','chop','shot'],
    ['A big ___ is on the sea.','ship','chip','shin'],['Dad can ___ the log.','chop','shop','chap'],
    ['A ___ sat on the rug.','shell','shall','sell'],['Dad ran to the ___ to get chips.','shop','shot','shed']],
  qs:[['The fish is in the dish.','What is in the dish?','the fish','the ship','the chick'],
    ['A chick is on the ship.','Where is the chick?','on the ship','in the shop','on the dish'],
    ['Dad has a red shell.','What does Dad have?','a shell','a chip','a fish'],
    ['The shed is shut.','What is shut?','the shed','the shop','the ship']]};
S['E-2c'] = {skill:'Two letters, one sound: th and wh', pat:['th','wh'],
  lesson:['th and wh', 'Two more letter teams', 'th + i + n → <b>thin</b> &nbsp; wh + e + n → <b>when</b>',
    ['Look for th or wh.','th: tongue peeks out. wh: blow like "w".','Blend the rest of the word.'],
    'th has the tongue between the teeth (bath, thin, this). wh sounds like w for most people (when, whip). Mix in a few sh/ch words so she keeps looking at both letters.'],
  words:[['bath','🛁',['bat','path']],['moth','',['math','mop']],['math','',['mash','mat']],['path','',['pat','bath']],
    ['thin','',['chin','tin']],['thick','',['chick','tick']],['this','',['his','that']],['that','',['hat','this']],
    ['then','',['when','ten']],['them','',['then','hem']],['with','',['wish','wit']],['when','',['then','hen']],
    ['whip','',['ship','hip']],['whiz','',['wig','fizz']]],
  cloze:[['The cat got in the ___.','bath','bat','path'],['Seth can do ___.','math','mash','mat'],
    ['The dog ran up the ___.','path','pat','pass'],['Can Beth come ___ us?','with','wish','wit'],
    ['___ can we go?','When','Then','Hen'],['This log is ___.','thick','chick','tick']],
  qs:[['Beth is in the bath.','Where is Beth?','in the bath','on the path','at the shop'],
    ['The moth is on the chin.','What is on the chin?','the moth','the fish','the chick'],
    ['When can Tim go to math?','Where will Tim go?','to math','to the bath','to the path'],
    ['This dog is thin.','What is thin?','the dog','the cat','the moth']]};
S['E-2b'] = {skill:'Endings: -ck, -ll, -ss, -ff', pat:['ck','ll','ss','ff'],
  lesson:['-ck, -ll, -ss, -ff', 'Two letters at the end, one sound', 'du + ck → <b>duck</b> &nbsp; be + ll → <b>bell</b>',
    ['Look at the end of the word.','ck says /k/. ll, ss, ff say one sound.','Blend the whole word.'],
    'After a short vowel, /k/ at the end is spelled ck (duck, sock), and l, s, f are doubled (bell, kiss, puff). She reads the two letters as one sound.'],
  words:[['duck','🦆',['dock','tuck']],['sock','🧦',['sack','lock']],['rock','🪨',['sock','rack']],['lock','🔒',['luck','sock']],
    ['bell','🔔',['ball','sell']],['doll','🪆',['dull','dot']],['hill','⛰️',['hall','will']],['kiss','💋',['miss','kit']],
    ['back','',['sack','bat']],['kick','',['sick','kit']],['neck','',['deck','net']],['puff','',['huff','pup']],
    ['mess','',['less','met']],['fill','',['fell','fit']],['cuff','',['cup','puff']]],
  cloze:[['The ___ can swim.','duck','deck','dock'],['Put on a red ___.','sock','sack','sick'],
    ['Ring the ___!','bell','ball','belt'],['Jack fell off the ___.','hill','hall','hit'],
    ['The ___ is in the pond.','duck','deck','dock'],['Kim has a pink ___.','doll','dull','dot']],
  qs:[['The duck is on the rock.','Where is the duck?','on the rock','in the sock','by the bell'],
    ['Jack has a doll.','What does Jack have?','a doll','a duck','a bell'],
    ['The bell fell off the hill.','What fell?','the bell','the rock','the sock'],
    ['Nick got a kiss.','What did Nick get?','a kiss','a kick','a lock']]};
S['E-2d'] = {skill:'Glued sounds: -ng and -nk', pat:['ng','nk'],
  lesson:['-ng and -nk', 'Glued sounds: ang, ing, ong, ung, ank, ink, onk, unk', 'r + ing → <b>ring</b> &nbsp; p + ink → <b>pink</b>',
    ['Find the glued part: ing, ang, ink…','Say the glued part as one chunk.','Put the first sound in front.'],
    'In "ring" the n and g are glued to the vowel: "r-ing", not "r-i-n-g". Teach the chunks (ang, ing, ong, ung, ank, ink, unk) and let her read the first sound plus the chunk.'],
  words:[['ring','💍',['rig','wing']],['king','👑',['kin','sing']],['bank','🏦',['band','tank']],['sink','🚰',['sing','pink']],
    ['sing','',['sin','ring']],['long','',['log','song']],['song','',['long','son']],['pink','',['pin','sink']],
    ['wink','',['win','pink']],['tank','',['tan','bank']],['junk','',['jug','bunk']],['hang','',['ham','bang']]],
  cloze:[['The king has a ___.','ring','rig','rink'],['Can you ___ a song?','sing','sink','sin'],
    ['Put the cup in the ___.','sink','sing','sick'],['The cash is in the ___.','bank','bang','bunk'],
    ['Pam has a ___ hat.','pink','pin','ping'],['The fish is in the ___.','tank','tan','tack']],
  qs:[['The king can sing.','Who can sing?','the king','the duck','the fish'],
    ['The ring is in the sink.','Where is the ring?','in the sink','in the bank','on the king'],
    ['Pam has a long pink hat.','What color is the hat?','pink','red','black'],
    ['We sang a song.','What did we sing?','a song','a ring','a bell']]};
S['E-3'] = {skill:'Blends at the start: bl, cl, fl, gl, pl, sl', pat:['bl','cl','fl','gl','pl','sl'],
  lesson:['l-blends', 'Two sounds you hear together, with l', 'f + l + ag → <b>flag</b>',
    ['Say the first two sounds quickly: "f-l".','Both sounds are heard — that is a blend.','Blend with the rest: "fl-ag".'],
    'A blend is two sounds said fast (f-l), not one new sound like sh. If she says "fag" for flag, point to each letter: "f… l… ag". Only l-blends on this step, so she can get them solid.'],
  words:[['flag','🚩',['flap','lag']],['clap','👏',['cap','clip']],['plug','🔌',['pug','slug']],['sled','🛷',['led','slid']],
    ['clock','🕐',['lock','cluck']],['block','',['lock','black']],['flip','',['lip','slip']],['slip','',['sip','flip']],
    ['glad','',['lad','clad']],['plan','',['pan','clan']],['flat','',['fat','slat']],['club','',['cub','clap']],['black','',['back','block']]],
  cloze:[['Wave the red ___!','flag','flap','flat'],['Put the ___ in the wall.','plug','pug','slug'],
    ['The ___ says tick-tock.','clock','lock','click'],['Sit on the ___ and go!','sled','led','slid'],
    ['I am ___ to see you.','glad','lad','clad'],['Stack the ___ up.','block','lock','black']],
  qs:[['The flag is on the clock.','What is on the clock?','the flag','the sled','the plug'],
    ['Glen is glad.','How is Glen?','glad','sad','mad'],
    ['Clap for the black cat!','What do you do?','clap','sleep','jump'],
    ['The sled is flat.','What is flat?','the sled','the flag','the block']]};
S['E-3b'] = {skill:'Blends at the start: br, cr, dr, fr, gr, tr', pat:['br','cr','dr','fr','gr','tr'],
  lesson:['r-blends', 'Two sounds you hear together, with r', 'f + r + og → <b>frog</b>',
    ['Say the first two sounds quickly: "f-r".','You hear both sounds.','Blend with the rest: "fr-og".'],
    'Same idea as the l-blends, now with r: frog, crab, drum, truck. tr and dr can sound like "ch" and "j" to children — say them slowly: "t-r-uck".'],
  words:[['frog','🐸',['fog','from']],['crab','🦀',['cab','grab']],['drum','🥁',['dug','drip']],['dress','👗',['mess','press']],
    ['truck','🚚',['tuck','track']],['brick','🧱',['brink','trick']],['grin','😁',['grim','gran']],['drip','💧',['dip','trip']],
    ['trip','',['tip','drip']],['grab','',['gab','crab']],['crib','',['rib','crab']],['brush','',['bush','crush']],['track','',['tack','truck']]],
  cloze:[['The ___ can hop.','frog','fog','from'],['Bang the ___!','drum','dug','drip'],
    ['The ___ is in the sand.','crab','cab','grab'],['The ___ went fast.','truck','tuck','track'],
    ['Pam has a red ___.','dress','mess','press'],['Drip, ___, drop.','drip','dip','trip']],
  qs:[['The frog is on the drum.','Where is the frog?','on the drum','in the truck','on the crab'],
    ['Fred has a red dress.','What does Fred have?','a dress','a drum','a brick'],
    ['The crab can grab the brick.','What can the crab grab?','the brick','the frog','the drum'],
    ['Brad can brush the dog.','What can Brad brush?','the dog','the drum','the crab']]};
S['E-3c'] = {skill:'Blends at the start: sk, sm, sn, sp, st, sw', pat:['sk','sm','sn','sp','st','sw'],
  lesson:['s-blends', 'Two sounds you hear together, starting with s', 's + t + op → <b>stop</b>',
    ['Hiss the s, then say the next sound: "s-t".','You hear both.','Blend with the rest: "st-op".'],
    'Let her hold the s a little ("ssss-top"), then blend. Mix in l- and r-blends so she keeps checking the second letter.'],
  words:[['stop','🛑',['top','step']],['swim','🏊',['slim','skim']],['snack','',['sack','stack']],['skunk','🦨',['sunk','stunk']],
    ['step','',['pep','stop']],['spin','',['pin','skin']],['skip','',['sip','slip']],['snap','',['nap','slap']],
    ['spot','',['pot','slot']],['smell','',['sell','spell']],['sniff','',['stiff','snip']],['swing','',['sing','sling']],['stick','',['sick','slick']]],
  cloze:[['The red sign says ___.','stop','top','step'],['The fish can ___.','swim','slim','skim'],
    ['I ate a ___.','snack','sack','stack'],['The top can ___.','spin','pin','skin'],
    ['Jump up the ___.','step','pep','stop'],['The dog has a black ___.','spot','pot','slot']],
  qs:[['The skunk can smell the snack.','What can the skunk smell?','the snack','the frog','the flag'],
    ['Stan can swim and skip.','What can Stan do?','swim and skip','drum and clap','spin and stop'],
    ['Stop at the step.','Where do you stop?','at the step','at the swing','at the spot'],
    ['The dog has a spot.','What does the dog have?','a spot','a snack','a stick']]};
S['E-3d'] = {skill:'Blends at the end: -st, -nd, -mp, -nt, -lk, -ft', pat:['st','nd','mp','nt','lk','ft'],
  lesson:['Blends at the end', 'Two sounds together at the end of the word', 'ne + s + t → <b>nest</b>',
    ['Read the start: "ne".','Say both end sounds: "s-t".','Blend: "nest".'],
    'Children often drop one of the end sounds ("net" for nest). Have her touch each letter at the end as she says it.'],
  words:[['nest','',['net','best']],['hand','✋',['had','band']],['tent','⛺',['ten','bent']],['lamp','🪔',['lap','camp']],
    ['milk','🥛',['mill','silk']],['gift','🎁',['lift','sift']],['mask','🎭',['mass','task']],['jump','',['jug','bump']],
    ['best','',['bet','rest']],['pond','',['pod','bond']],['belt','',['bet','melt']],['desk','',['deck','disk']],['sand','',['sad','band']]],
  cloze:[['The hen sat on her ___.','nest','net','best'],['Lift up your ___.','hand','had','band'],
    ['We slept in a ___.','tent','ten','tend'],['Gran gave me a ___.','gift','sift','lift'],
    ['A cup of ___.','milk','mill','silk'],['Can you ___ on the bed?','jump','jug','dump']],
  qs:[['The nest is in the tent.','Where is the nest?','in the tent','in the pond','on the desk'],
    ['Max has a gift in his hand.','What is in his hand?','a gift','a lamp','a mask'],
    ['The frog can jump in the pond.','Where can the frog jump?','in the pond','in the sand','in the nest'],
    ['Put the milk on the desk.','Where does the milk go?','on the desk','in the tent','on the lamp']]};
S['E-3e'] = {skill:'Blends and letter teams, all mixed', pat:[],
  lesson:['All mixed up', 'Blends and letter teams together', 'fr + o + g · sh + e + ll · ne + st',
    ['Look at the start and the end.','Is it a team (one sound) or a blend (two sounds)?','Blend the whole word.'],
    'A review step before silent e: every word has a team (sh, ch, th, ck, ng…) or a blend, or both (crash, shrimp, chest). She should read each one carefully, start to end.'],
  words:[['crash','',['cash','brash']],['chest','',['chess','check']],['shrimp','🦐',['shrink','skimp']],['brush','',['bush','blush']],
    ['trunk','',['truck','tuck']],['thank','',['tank','think']],['stick','',['sick','stack']],['splash','',['slash','flash']],
    ['clock','🕐',['click','block']],['frog','🐸',['from','fog']],['swing','',['sting','wing']],['skunk','🦨',['stunk','sunk']],['print','',['pint','sprint']]],
  cloze:[['The ___ has a black and white back.','skunk','sunk','stunk'],['The truck went ___ into the wall.','crash','cash','brash'],
    ['Stop and ___.','think','thank','thin'],['The ___ is pink.','shrimp','shrink','skimp'],
    ['The frog can ___ in the pond.','splash','slash','flash'],['Put the gift in the ___.','chest','chess','check']],
  qs:[['The shrimp swam past the crab.','What swam past the crab?','the shrimp','the frog','the duck'],
    ['Chad has a chest of gifts.','What does Chad have?','a chest','a trunk','a clock'],
    ['Stop and think!','What do you do?','stop and think','swim and jump','clap and sing'],
    ['The skunk sat on a stump.','What sat on a stump?','the skunk','the frog','the chick']]};
S['E-4a'] = {skill:'Silent e: a_e', pat:['a_e'],
  lesson:['Silent e with a', 'The e at the end makes a say its name', 'cap → <b>cape</b> &nbsp; tap → <b>tape</b>',
    ['Is there an e at the end?','Then the a says its name: "ay".','Blend: c-ay-p → cape.'],
    'Write "cap" and let her add the e to make "cape". The e makes no sound; it makes the a say "ay". This step is only a_e, so she learns one at a time.'],
  words:[['cake','🎂',['cane','came']],['game','🎮',['gum','gate']],['snake','🐍',['snack','shake']],['wave','🌊',['save','wove']],
    ['vase','🏺',['vast','base']],['plate','🍽️',['plan','late']],['skate','⛸️',['skit','state']],['cape','',['cap','tape']],
    ['tape','',['tap','cape']],['made','',['mad','fade']],['name','',['nap','same']],['lake','',['lack','bake']],['gate','',['gap','date']]],
  cloze:[['Mom made a ___ to eat.','cake','cane','came'],['The ___ can hiss.','snake','snack','shake'],
    ['Let us play a ___.','game','gum','gap'],['Put the cake on a ___.','plate','plan','plant'],
    ['What is your ___?','name','nap','nab'],['Shut the ___.','gate','gale','got']],
  qs:[['Jake ate a cake by the lake.','Where was Jake?','by the lake','by the gate','at the game'],
    ['Kate made a cape.','What did Kate make?','a cape','a cake','a game'],
    ['The snake is by the gate.','What is by the gate?','the snake','the cake','the plate'],
    ['Dave gave me a plate.','What did Dave give me?','a plate','a vase','a game']]};
S['E-4'] = {skill:'Silent e: i_e', pat:['i_e'],
  lesson:['Silent e with i', 'The e at the end makes i say its name', 'kit → <b>kite</b> &nbsp; pin → <b>pine</b>',
    ['Is there an e at the end?','Then the i says its name: "eye".','Blend: k-eye-t → kite.'],
    'Same trick as a_e. Contrast pairs out loud: kit/kite, pin/pine, hid/hide, rid/ride. A few a_e words are mixed in for review.'],
  words:[['kite','🪁',['kit','bite']],['bike','🚲',['bake','hike']],['five','5️⃣',['fine','hive']],['nine','9️⃣',['nice','pine']],
    ['pine','🌲',['pin','pane']],['smile','😊',['slime','mile']],['ride','',['rid','hide']],['hide','',['hid','side']],
    ['time','',['tame','tile']],['like','',['lick','lake']],['bite','',['bit','kite']],['wide','',['wade','side']],['cake','🎂',['came','kite']]],
  cloze:[['I like my red ___.','kite','kit','bite'],['I can ride my ___.','bike','bake','bite'],
    ['I am ___.','five','fine','fife'],['I like to ___ my bike.','ride','rid','rod'],
    ['It is ___ for bed.','time','tame','tile'],['The ___ is so big.','pine','pin','pane']],
  qs:[['Mike can ride his bike.','What can Mike ride?','his bike','a kite','a cake'],
    ['I see five kites.','How many kites?','five','nine','six'],
    ['It is time to hide.','What is it time to do?','hide','ride','bake'],
    ['The kite is in the pine.','Where is the kite?','in the pine','on the bike','by the lake']]};
S['E-4b'] = {skill:'Silent e: o_e and u_e', pat:['o_e','u_e'],
  lesson:['Silent e with o and u', 'The e makes o and u say their names', 'hop → <b>hope</b> &nbsp; cub → <b>cube</b>',
    ['Is there an e at the end?','o says "oh", u says "you" or "oo".','Blend: h-oh-p → hope.'],
    'hop/hope, not/note, cub/cube, tub/tube. u_e can say "you" (cube) or "oo" (flute) — both are right.'],
  words:[['bone','🦴',['bun','cone']],['rose','🌹',['rise','nose']],['nose','👃',['nod','rose']],['home','🏠',['hum','hole']],
    ['globe','🌍',['glob','robe']],['cube','🧊',['cub','tube']],['rope','🪢',['rip','hope']],['hope','',['hop','hole']],
    ['note','',['not','vote']],['tube','',['tub','cube']],['cute','',['cut','mute']],['stone','',['stun','stove']],['joke','',['jog','poke']]],
  cloze:[['The dog digs up a ___.','bone','bun','bane'],['Smell the red ___.','rose','rise','robe'],
    ['Let us go ___.','home','hum','hole'],['Pull the ___!','rope','ripe','rap'],
    ['Mike made a ___ and we all had fun.','joke','jog','poke'],['I ___ you can come.','hope','hop','hip']],
  qs:[['The dog has a bone.','What does the dog have?','a bone','a rope','a cube'],
    ['We hope to go home.','Where do we hope to go?','home','to the stone','to the lake'],
    ['Rose has a cute nose.','What is cute?','her nose','her rope','her home'],
    ['The note is on the stone.','Where is the note?','on the stone','on the rope','in the tube']]};
S['E-4c'] = {skill:'Short or long? With and without silent e', pat:[],
  lesson:['Short or long?', 'Look for the silent e before you read', 'cap · cape &nbsp; kit · kite &nbsp; hop · hope',
    ['Look at the end first: is there an e?','No e: short sound (cap). e: long sound (cape).','Read the word.'],
    'This step mixes words with and without silent e so she has to check the end every time. It is the step that stops guessing on silent e.'],
  words:[['cape','',['cap','cope']],['cap','🧢',['cape','cop']],['kite','🪁',['kit','cute']],['kit','',['kite','cat']],
    ['hope','',['hop','hype']],['hop','',['hope','hip']],['cube','🧊',['cub','cab']],['cub','',['cube','cab']],
    ['pine','🌲',['pin','pane']],['pin','📌',['pine','pan']],['tape','',['tap','type']],['tub','',['tube','tab']],['bike','🚲',['bake','back']]],
  cloze:[['Kate made a ___.','kite','kit','cute'],['Mom bear has a little ___.','cub','cube','cab'],
    ['I ___ we can go.','hope','hop','hip'],['The frog can ___.','hop','hope','hip'],
    ['Stick it on with ___.','tape','tap','top'],['Get in the ___ and scrub.','tub','tube','tab']],
  qs:[['Tim has a cap and a cape.','What does Tim have?','a cap and a cape','a kit and a kite','a cub and a cube'],
    ['The cub sat on the cube.','Who sat on the cube?','the cub','the cat','the kite'],
    ['Hop to the pine.','Where do you hop?','to the pine','to the pin','to the tub'],
    ['Pam put tape on the tub.','What did Pam put on the tub?','tape','a tap','a cap']]};

const ORDER = ['E-1','E-2b','E-2','E-2c','E-2d','E-3','E-3b','E-3c','E-3d','E-3e','E-4a','E-4','E-4b','E-4c','E-5'];
window.V95_STEPS = S; window.V95_ORDER = ORDER;

/* ---------------- item makers ---------------- */
const big = w => '<span class="v95word">' + H(w) + '</span>';
function picToWord(r, id){
  const [w, pic, ds] = r, words = shuffle([w].concat(ds));
  return {kind:'choice', v95:1, v95read:1, q:'<div class="v85pic">' + pic + '</div><div>Read every word. Which one is the picture?</div>',
    opts:words.map(big), words, a:words.indexOf(w), key:'v95pw:' + w, readWord:w, pic, say:'Look at the picture. Read every word. Tap the word that matches the picture.', spkLabel:'Hear directions', audioRate:0.85};
}
function wordToPic(r, id, rows){
  const [w, pic] = r;
  const others = rows.filter(x => x[1] && x[0] !== w && x[1] !== pic);
  if(others.length < 2) return picToWord(r, id);
  const d = sample(others, 2), opts = shuffle([pic, d[0][1], d[1][1]]);
  return {kind:'pic', v95:1, v95read:1, q:'Sound it out, then tap the picture. <div class="v95big">' + H(w) + '</div>',
    opts, a:opts.indexOf(pic), key:'v95wp:' + w, readWord:w, pic, mode:'story', say:'Sound out the word. Then tap its picture.', spkLabel:'Hear directions', audioRate:0.85};
}
function build(r){
  const it = v85tilesItem(r[0]);
  /* spare tiles are consonants only, never a vowel or w/y: so no spelling that sounds right can be built (rain/rane, bird/berd) */
  const w = r[0], spare = 'bdfgmpt'.split('').filter(c => !w.includes(c));
  it.bank = shuffle(w.split('').concat(shuffle(spare).slice(0, 3)));
  it.v95 = 1; it.key = 'v95t:' + r[0];
  return it;
}
function cloze(c, id){
  const [s, ans, d1, d2] = c, o = shuffle([ans, d1, d2]);
  return {kind:'choice', v95:1, v95read:1, q:'<div class="v87read">' + H(s).replace('___', '<span class="v95blank">____</span>') + '</div>Which word fits?',
    opts:o.map(big), words:o, a:o.indexOf(ans), key:'v95c:' + id + ':' + s.slice(0, 16), say:'Read the sentence. Then read the words. Tap the word that fits.', spkLabel:'Hear directions', audioRate:0.85};
}
function question(q, id){
  const [s, ask, ans, d1, d2] = q, o = shuffle([ans, d1, d2]);
  return {kind:'choice', v95:1, v95read:1, phs:true, q:'<div class="v87read">' + H(s) + '</div>' + H(ask),
    opts:o.map(H), a:o.indexOf(ans), key:'v95q:' + id + ':' + s.slice(0, 16), say:'Read the sentence. The question is: ' + ask + ' Tap the answer.', spkLabel:'Hear directions', audioRate:0.85};
}
function stepItems(id, n, prev){
  const st = S[id], rows = st.words, pics = rows.filter(r => r[1]);
  const nRev = prev ? (n >= 8 ? 2 : 1) : 0;
  const nBuild = Math.max(1, Math.round((n - nRev - 2) / 3));
  const nRead = Math.max(1, n - nRev - 2 - nBuild);
  const Q = {R:[], B:[], C:[], A:[], V:[]};
  const cz = shuffle(st.cloze.slice()), qs = shuffle(st.qs.slice());
  const deck = shuffle(pics.slice());
  for(let k = 0; k < nRead; k++){
    /* no picture word twice on a sheet: when the pictures run out, read a sentence instead */
    if(deck.length){ const r = deck.pop(); Q.R.push(k % 2 ? wordToPic(r, id, rows) : picToWord(r, id)); }
    else if(cz.length > 2) Q.R.push(cloze(cz.pop(), id));
    else Q.R.push(question(qs.length > 2 ? qs.pop() : pick(st.qs), id));
  }
  const bdeck = shuffle(rows.filter(r => !Q.R.some(o => o.readWord === r[0])));
  for(let k = 0; k < nBuild; k++) Q.B.push(build(bdeck[k % bdeck.length]));
  Q.C.push(cloze(cz[0], id)); Q.A.push(question(qs[0], id));
  if(n >= 12){ Q.C.push(cloze(cz[1], id)); Q.A.push(question(qs[1], id)); }
  if(prev){
    try{
      const have = new Set(Q.R.concat(Q.B).map(i => i.readWord || i.word).filter(Boolean));
      const rv = [];
      for(let t = 0; t < 4 && rv.length < nRev; t++){
        prev.build(8).forEach(i => {
          const w = i.readWord || i.word;
          if(rv.length < nRev && i.kind !== 'passage' && i.kind !== 'tiles' && !(w && have.has(w))){ rv.push(i); if(w) have.add(w); }
        });
      }
      rv.forEach(i => { i.v95rev = 1; i.key = 'v95r:' + i.key; });
      Q.V.push(...rv);
    }catch(e){}
  }
  /* interleaved so that any first part of the sheet has every kind of item */
  const pattern = ['R','R','C','B','A','V','R','B','R','V','R','C','B','A','R','V'];
  const out = [];
  for(const k of pattern){ if(Q[k].length) out.push(Q[k].shift()); }
  ['R','B','C','A','V'].forEach(k => out.push(...Q[k]));
  return out;
}

/* ---------------- ladder ---------------- */
const L = (a) => ({title:a[0], sub:a[1], demo:'<div class="say">' + a[2] + '</div>', steps:a[3], tip:a[4]});
const levelFor = id => ({id, skill:S[id].skill, n:SHEET_N, sct:520, audio:1, v95:1, lesson:L(S[id].lesson),
  build(n){
    const i = ENG.findIndex(l => l.id === id), prev = i > 0 ? ENG[i - 1] : null;
    /* stage tests ask for 1–2 items per level: give exactly that many, no review */
    if(n < 6) return shuffle(stepItems(id, 6, prev).filter(x => !x.v95rev)).slice(0, n);
    return stepItems(id, n, prev);
  }});
function install(){
  if(ENG.some(l => l.id === 'E-3e')) return;
  const at = id => ENG.findIndex(l => l.id === id);
  ['E-2','E-2b','E-3','E-4','E-4b'].forEach(id => { const i = at(id); if(i >= 0) ENG[i] = levelFor(id); });
  const ins = (after, id) => { const i = at(after); if(i >= 0 && at(id) < 0) ENG.splice(i + 1, 0, levelFor(id)); };
  /* E-2 → E-2c → E-2b → E-2d → E-3 → E-3b → E-3c → E-3d → E-3e → E-4a → E-4 → E-4b → E-4c → E-5 */
  /* UFLI order: the double-letter endings (-ck, -ll, -ss, -ff) come before sh and ch */
  const i2b = at('E-2b'), b = ENG.splice(i2b, 1)[0];
  ENG.splice(at('E-2'), 0, b);
  ENG.splice(at('E-2') + 1, 0, levelFor('E-2c'), levelFor('E-2d'));
  ins('E-3', 'E-3b'); ins('E-3b', 'E-3c'); ins('E-3c', 'E-3d'); ins('E-3d', 'E-3e');
  ENG.splice(at('E-4'), 0, levelFor('E-4a'));
  ins('E-4b', 'E-4c');
  /* later vowel-team steps: half the "listen and tap" items become "build it" */
  ENG.filter(l => /^E-(5|5b|5c|6)$/.test(l.id)).forEach(l => {
    const b0 = l.build;
    l.build = n => b0(n).map(it => it.ph ? Object.assign(v85tilesItem(it.ph.w), {v95:1, key:'v95t:' + it.ph.w}) : it);
  });
}
install();
window.v95install = install;
window.V95_levelFor = levelFor;

/* ---------------- Learn-it "watch me" for the new items: sound chunks, not letters ---------------- */
const TEAM = {qu:'[[q]]', sh:'shh', ch:'ch', th:'th', wh:'w', ck:'[[k]]', ll:'[[l]]', ss:'[[s]]', ff:'[[f]]', ng:'ng', nk:'nk',
  ai:'ay', ay:'ay', ee:'ee', ea:'ee', oa:'oh', igh:'eye', ar:'ar', or:'or', er:'er', ir:'er', ur:'er', oi:'oy', oy:'oy', ou:'ow'};
const NAME = {a:'ay', i:'eye', o:'oh', u:'you', e:'ee'};
const OW_SAYS_OW = new Set(['cow','owl','down','crown','how','now','town','brown','clown','gown','howl']);
const RX = /igh|qu|sh|ch|th|wh|ck|ng|nk|ll|ss|ff|ai|ay|ee|ea|oa|ow|ar|or|er|ir|ur|oi|oy|ou|[a-z]/g;
function chunks(w){
  const m = /^(.*)([aeiou])([^aeiour])e$/.exec(w);          /* silent e: one consonant (not r) between */
  if(m && !/[aeiou]$/.test(m[1])){
    return {parts: (m[1].match(RX) || []).concat([m[2] + '_e']).concat(m[3].match(RX) || []), vce: m[2]};
  }
  if(/[^aeiou]e$/.test(w) && w.length > 3 && !/(ee|ie)$/.test(w)){   /* horse, house, nurse: final e is silent */
    return {parts: w.slice(0, -1).match(RX) || [w], vce: null, silentE: true};
  }
  return {parts: w.match(RX) || [w], vce: null};
}
const sayPart = (p, w) => /_e$/.test(p) ? NAME[p[0]] : p === 'ow' ? (OW_SAYS_OW.has(w) ? 'ow' : 'oh') : (TEAM[p] || '[[' + p + ']]');
const chunkHTML = (w, c) => '<div class="say">' + c.parts.map(p => /_e$/.test(p) ? '<b class="ph">' + p[0] + '</b>' : (p.length > 1 ? '<b class="ph">' + H(p) + '</b>' : H(p))).join(' · ') +
  ((c.vce || c.silentE) ? ' · <span style="opacity:.45">e</span>' : '') + '</div>';
const explain15 = window.V87 && window.V87.explain;
if(window.V87) window.V87.explain = function(it, Lv, sub){
  try{
    if(it && it.v95 && it.readWord && (it.kind === 'choice' || it.kind === 'pic')){
      const w = it.readWord, c = chunks(w);
      const sounds = c.parts.map(p => sayPart(p, w)).join(', ') + '. ' + w + '.';
      const note = c.vce ? ' The e at the end is silent. It makes the ' + c.vce + ' say its name, ' + NAME[c.vce] + '.' : c.silentE ? ' The e at the end is silent.' : '';
      const top = it.words ? '<div class="v85pic">' + it.pic + '</div><div class="ln-words">' + it.words.map(x => '<span>' + H(x) + '</span>').join('') + '</div>'
                           : '<div class="v95big">' + H(w) + '</div>';
      return [
        {html: top, say: it.words ? 'Look at the picture. Then read every word.' : 'Here is a word. Let’s sound it out.'},
        {html: chunkHTML(w, c), say: sounds + note},
        {html: (it.pic ? '<div class="v85pic">' + it.pic + '</div>' : '') + '<div class="v95big"><b class="ok">' + H(w) + '</b></div>', say: w + '.'}];
    }
  }catch(e){}
  return explain15 ? explain15(it, Lv, sub) : null;
};
})();
