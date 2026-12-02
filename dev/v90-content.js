/* ===== V9.0 content: sentence-writing banks, words to know, more stories ===== */

/* ---- 1. Sentence or not? [text, type]  type: 's' whole sentence, 'who' needs a who, 'did' needs a did-what ---- */
window.V90_FRAG = [
 ['The dog barked.','s'],['Ran to the park.','who'],['The big red ball.','did'],['My sister laughed.','s'],
 ['Jumped over the log.','who'],['The little bird.','did'],['We ate pizza.','s'],['Ate all the cookies.','who'],
 ['A tall giraffe.','did'],['The baby slept.','s'],['Swam in the pond.','who'],['My best friend.','did'],
 ['The bus stopped.','s'],['Sang a happy song.','who'],['The green frog.','did'],['Dad cooked dinner.','s'],
 ['Flew over the trees.','who'],['The shiny new bike.','did'],['The cat hid.','s'],['Kicked the ball hard.','who']
];

/* ---- 3. Who + did what: [sentence with ___, right, wrong, wrong, part] part: 'who' or 'did' ---- */
window.V90_KERNEL = [
 ['___ barked at the mail truck.','The dog','Under the bed','Very loud','who'],
 ['The baby ___.','laughed','the blanket','in the crib','did'],
 ['___ flew to the nest.','The bird','Up high','Very fast','who'],
 ['My mom ___.','drove to work','a red car','at the store','did'],
 ['___ swam in the lake.','The fish','Wet and cold','Under the dock','who'],
 ['The children ___.','played tag','the playground','after school','did'],
 ['___ rang loudly.','The bell','At noon','Very high','who'],
 ['The puppy ___.','chewed a shoe','a soft bed','very little','did'],
 ['___ fell from the tree.','An apple','Very red','In the fall','who'],
 ['Grandpa ___.','told a story','his old chair','by the fire','did'],
 ['___ melted in the sun.','The snowman','Hot and bright','On the porch','who'],
 ['The frog ___.','hopped away','a lily pad','green and wet','did'],
 ['___ honked its horn.','The truck','On the road','Big and loud','who'],
 ['My brother ___.','built a tower','the blocks','in his room','did'],
 ['___ buzzed around the flowers.','A bee','Very busy','In the garden','who'],
 ['The teacher ___.','read a book','the classroom','every morning','did']
];

/* ---- 4. Make it bigger: kernel + when / where / why ---- */
window.V90_EXPAND = [
 {k:'The dog ran', when:'after breakfast', where:'to the park', why:'because it saw a squirrel'},
 {k:'We ate lunch', when:'at noon', where:'under a big tree', why:'because we were hungry'},
 {k:'The baby cried', when:'in the middle of the night', where:'in her crib', why:'because she was hungry'},
 {k:'I wore my boots', when:'this morning', where:'to school', why:'because it was raining'},
 {k:'The bird sang', when:'at sunrise', where:'on the fence', why:'because it was happy'},
 {k:'My dad cooked pancakes', when:'on Saturday', where:'in the kitchen', why:'because it was my birthday'},
 {k:'The kids played', when:'after school', where:'in the backyard', why:'because it was sunny'},
 {k:'The cat slept', when:'all afternoon', where:'on my bed', why:'because it was tired'},
 {k:'We went swimming', when:'last summer', where:'at the beach', why:'because it was hot'},
 {k:'The frog jumped', when:'just then', where:'into the pond', why:'because a duck came close'},
 {k:'My sister read a book', when:'before bed', where:'on the couch', why:'because she loves stories'},
 {k:'The bus stopped', when:'at eight o’clock', where:'in front of my house', why:'because kids were waiting'},
 {k:'I hugged my grandma', when:'yesterday', where:'at the airport', why:'because I missed her'},
 {k:'The snow melted', when:'in the spring', where:'on the roof', why:'because the sun was warm'}
];

/* ---- 5. Describing words: [sentence with ___, describing word, wrong, wrong] ---- */
window.V90_ADJ = [
 ['The ___ kitten slept.','tiny','quickly','jump'],
 ['I saw a ___ rainbow.','bright','softly','run'],
 ['We ate ___ soup.','hot','slowly','swim'],
 ['A ___ dog barked.','fluffy','loudly','sing'],
 ['She wore a ___ hat.','purple','happily','walk'],
 ['The ___ lion roared.','huge','quietly','eat'],
 ['He found a ___ shell.','smooth','gently','dig'],
 ['The ___ cookie smelled good.','warm','neatly','bake'],
 ['We climbed a ___ hill.','steep','sadly','climb'],
 ['A ___ owl hooted.','sleepy','quickly','fly'],
 ['I have a ___ blanket.','soft','often','sleep'],
 ['The ___ car zoomed past.','shiny','very','drive'],
 ['My ___ boots are wet.','muddy','always','splash'],
 ['The ___ apple was crunchy.','red','tomorrow','bite']
];

/* ---- 6. because / but / so: [sentence with ___, right] ---- */
window.V90_CONJ = [
 ['I put on my coat ___ it was cold.','because'],['It was cold, ___ I put on my coat.','so'],['I put on my coat, ___ I was still cold.','but'],
 ['The dog barked ___ it heard a noise.','because'],['The dog heard a noise, ___ it barked.','so'],['The dog heard a noise, ___ it did not bark.','but'],
 ['We stayed inside ___ it was raining.','because'],['It was raining, ___ we stayed inside.','so'],['It was raining, ___ we played outside anyway.','but'],
 ['Sam ate a snack ___ his tummy was rumbling.','because'],['Sam was hungry, ___ he ate a snack.','so'],['Sam was hungry, ___ there was no food.','but'],
 ['The plant grew ___ we watered it.','because'],['We watered the plant, ___ it grew.','so'],['We watered the plant, ___ it did not grow.','but'],
 ['Mia yawned all morning ___ she stayed up late.','because'],['Mia stayed up late, ___ she was tired.','so'],['Mia stayed up late, ___ she was not tired.','but'],
 ['I wore sunscreen ___ it was sunny.','because'],['It was sunny, ___ I wore sunscreen.','so'],['It was sunny, ___ it was not hot.','but']
];

/* ---- 7. Join two sentences: [s1, s2, best, wrong, wrong] ---- */
window.V90_COMBINE = [
 ['The cat is black.','The cat is soft.','The cat is black and soft.','The cat black soft.','The cat is black the cat is soft.'],
 ['I like apples.','I like pears.','I like apples and pears.','I like apples I like pears.','Apples pears I like.'],
 ['Sam ran fast.','Sam did not win.','Sam ran fast, but he did not win.','Sam ran fast he did not win.','Sam fast did not win.'],
 ['It was hot.','We went swimming.','It was hot, so we went swimming.','It was hot we went swimming.','Hot swimming we went.'],
 ['The dog is big.','The dog is friendly.','The dog is big and friendly.','The dog big friendly.','The dog is big the dog is friendly.'],
 ['Mom made soup.','Mom made bread.','Mom made soup and bread.','Mom made soup Mom made bread.','Soup bread Mom made.'],
 ['I was tired.','I went to bed.','I was tired, so I went to bed.','I was tired I went to bed.','Tired went to bed I.'],
 ['The sun was out.','It was cold.','The sun was out, but it was cold.','The sun was out it was cold.','Sun out cold it was.'],
 ['Birds can fly.','Birds can sing.','Birds can fly and sing.','Birds can fly birds can sing.','Birds fly sing can.'],
 ['I studied hard.','I did well on my test.','I studied hard, so I did well on my test.','I studied hard I did well on my test.','Studied hard test well I.'],
 ['The box was heavy.','Dad lifted it.','The box was heavy, but Dad lifted it.','The box was heavy Dad lifted it.','Heavy box Dad lifted.'],
 ['Lily has a bike.','Lily has a scooter.','Lily has a bike and a scooter.','Lily has a bike Lily has a scooter.','Bike scooter Lily has.']
];

/* ---- 8. Which sentence belongs? [topic, belongs, off-topic, off-topic] ---- */
window.V90_BELONG = [
 ['Dogs make great pets.','They love to play and go on walks.','My shoes are blue.','It rained on Tuesday.'],
 ['I love going to the beach.','I build sand castles by the waves.','My pencil is sharp.','Cats like to nap.'],
 ['Winter is very cold.','We wear coats, hats, and mittens.','I ate a sandwich.','The bus is yellow.'],
 ['My grandma bakes the best cookies.','She makes them with chocolate chips.','The moon is round.','I can hop on one foot.'],
 ['Frogs are amazing jumpers.','Some frogs can jump twenty times their own length.','My room is messy.','I like the color green.'],
 ['Our class planted a garden.','We grew carrots, beans, and sunflowers.','The TV was loud.','My dog has a red collar.'],
 ['Soccer is my favorite sport.','I love to kick the ball into the goal.','Bananas are yellow.','The clock says three.'],
 ['Owls hunt at night.','Their big eyes help them see in the dark.','I lost my mitten.','Pizza is round.'],
 ['My family went camping.','We slept in a tent and roasted marshmallows.','The car needs gas.','I have two pencils.'],
 ['Bees are busy insects.','They fly from flower to flower all day.','My hat is too big.','We have math on Monday.']
];

/* ---- Write together prompts at the sentence levels (handwriting, grown-up checks) ---- */
window.V90_WT_PROMPTS = {
 expand: e => ({q:'Make it bigger. Write: “' + e.k + '” and add WHERE or WHEN.', answer:'e.g. ' + e.k + ' ' + e.where + ' ' + e.when + '. Look for a capital, a period, and a where/when part.'}),
 because: s => ({q:'Finish it in your own words: “' + s + ' because …”', answer:'Any reason that makes sense, with a period at the end.'}),
 but: s => ({q:'Finish it in your own words: “' + s + ', but …”', answer:'Something that is a surprise or a change, with a period.'}),
 stems: ['I like rainy days','My dog is happy','We went to the park','I was a little scared','The cake was yummy','I cleaned my room']
};

/* ---- Words to know for R2 and R3 stories (shown before she reads) ---- */
window.V90_WORDS = {
 'The Ship Trip':[['deck','the flat floor on top of a ship'],['deep','going a long way down']],
 'Frogs':[['tadpole','a baby frog that swims and has a tail'],['pond','a small lake']],
 'Jake Makes a Kite':[['stripe','a long thin line of color'],['grin','a big smile']],
 'Bees':[['hive','the home where honeybees live'],['honey','a sweet, sticky food bees make']],
 'The Lost Mitten':[['mitten','a warm glove with one space for all four fingers'],['carrot','an orange vegetable']],
 'Whales':[['mammal','an animal that breathes air and feeds milk to its babies'],['breathe','take air in and let it out']],
 'Chip Gets Lost':[['chick','a baby chicken'],['peep','the small sound a chick makes']],
 'Seeds':[['root','the part of a plant that grows down into the dirt'],['shoot','the first green stem that pokes up']],
 'The Snail and the Crab':[['steady','not stopping, going on and on'],['ahead','in front']],
 'Owls':[['hunt','look for animals to eat'],['without','not having']],
 'A Cake for Dad':[['flour','white powder used to bake'],['oven','a hot box for baking food']],
 'Rain':[['cloud','a big white or gray puff in the sky made of tiny drops'],['heavy','hard to lift']],
 'Mark and Star':[['chase','run after'],['threw','tossed through the air']],
 'Teeth':[['chew','bite food again and again'],['brush','clean with a small brush']],
 'The Sleepover':[['tent','a small house made of cloth'],['flashlight','a small light you hold in your hand']],
 'Penguins':[['layer','one sheet of something on top of another'],['slide','move smoothly across something slippery']],
 'The Rooftop Garden':[['shade','a dark, cool spot where sun does not reach'],['manager','the person in charge']],
 'The Clever Octopus':[['squeeze','push through a tight space'],['danger','when something could hurt you']],
 'The New Kid':[['recess','play time at school'],['tightly','holding on very hard']],
 'Volcanoes':[['magma','hot melted rock under the ground'],['surface','the top or outside of something']],
 'The Paper Towel Test':[['brand','the name a company puts on what it makes'],['chart','a picture that shows numbers']],
 'Bats Are Helpers':[['nectar','sweet juice inside flowers'],['echo','a sound that bounces back to you']],
 'Grandpa’s Watch':[['repair','fix something that is broken'],['thoughtful','showing you care about someone']],
 'The Moon':[['reflect','bounce light back'],['neighbor','someone or something close by']],
 'The Lemonade Stand':[['shelter','a place that cares for animals without homes'],['customer','someone who buys something']],
 'Sea Turtles':[['hatch','come out of an egg'],['confuse','mix someone up']],
 'The Missing Library Book':[['due','when something has to be given back'],['squished','pressed flat']],
 'Camels':[['desert','a hot, dry place with lots of sand'],['energy','what your body uses to move and grow']],
 'The Puppet Show':[['curtain','cloth that hangs in front of a stage'],['whispered','said very quietly']],
 'Why Recycle?':[['recycle','make old things into new things'],['rinse','wash quickly with water']],
 'Snow Day Surprise':[['elderly','old'],['driveway','the path where a car parks by a house']],
 'Your Heart':[['muscle','a body part that helps you move'],['oxygen','the part of air your body needs']]
};

/* ---- More stories ---- */
window.V90_MORE = {
R1: [
 {t:'The Red Hen and the Bug', s:['A red hen sat in the sun.','A bug was on a log.','The hen ran to the log.','The bug hid in a pit.','The hen did not get the bug.'],
  q:[['Where did the hen sit?','in the sun','in a box','on a bus',0],['Where was the bug?','on a log','on the hen','in a cup',1],['Where did the bug hide?','in a pit','in a hat','on a rug',3],['Did the hen get the bug?','no','yes','it got two',4]]},
 {t:'Jen and the Cab', s:['Jen got in a cab.','The cab was red.','It ran up and up.','Then it got to the top.','Nan was at the top.','She had a big hug for Nan.'],
  q:[['What did Jen get in?','a cab','a bus','a box',0],['What color was the cab?','red','tan','pink',1],['Who was at the top?','Nan','Dad','a dog',4],['Who did Jen hug?','Nan','Dad','the cab man',5]]},
 {t:'Dogs', nf:1, s:['A dog can run and dig.','Dogs can sit and beg.','A dog can get hot in the sun.','A dog can nap on a rug.','Dogs can be a lot of fun.'],
  q:[['What can a dog do?','run and dig','fly a kite','read',0],['What can dogs sit and do?','beg','sing','cut',1],['Where can a dog nap?','on a rug','in a cup','on a bus',3],['What can dogs be?','a lot of fun','a bug','a hat',4]]},
 {t:'Ben Has a Cut', s:['Ben ran and ran.','Then Ben hit a log.','He got a cut on his leg.','It was red.','Mom put a pad on the cut.','Ben was not sad.'],
  q:[['What did Ben hit?','a log','a cat','a box',1],['What did Ben get on his leg?','a cut','a bug','mud',2],['What did Mom put on the cut?','a pad','a hat','a cup',4],['Was Ben sad at the end?','no','yes','he was mad',5]]},
 {t:'Pip and the Cap', s:['Pip is a cat.','Pip got a red cap.','Pip ran and ran with it.','The cap went under the bed.','Mom got it for Pip.'],
  q:[['Who is Pip?','a cat','a dog','a pig',0],['What did Pip get?','a red cap','a bun','a box',1],['Where did the cap go?','under the bed','in the tub','on the bus',3],['Who got the cap for Pip?','Mom','Dad','Pip',4]]},
 {t:'Bugs', nf:1, s:['A bug has six legs.','Lots of bugs can hop.','Some bugs can dig in the mud.','A bug can be as little as a dot.','Bugs are fun to see.'],
  q:[['How many legs does a bug have?','six','ten','two',0],['What can lots of bugs do?','hop','read','bake',1],['Where can some bugs dig?','in the mud','in a box','in a bed',2],['How little can a bug be?','as little as a dot','as little as a cat','as little as a bed',3]]},
 {t:'Dad and the Big Fish', s:['Dad and Tim sat on a big log.','Dad had a rod.','Then the rod went tug, tug, tug!','Dad got a big fish.','Tim and Dad let it go.'],
  q:[['Where did Dad and Tim sit?','on a big log','on a bus','in a van',0],['What did Dad have?','a rod','a bat','a map',1],['What did Dad get?','a big fish','a big hat','a bug',3],['What did they do with the fish?','let it go','had it for lunch','put it in a box',4]]},
 {t:'The Wet Pup', s:['It was hot.','The pup got in a big tub.','The pup got wet.','Then the pup ran to Kim.','It got Kim wet!','Kim did not get mad.'],
  q:[['Why did the pup get in the tub?','it was hot','it was sad','it was dark',0],['Who did the pup run to?','Kim','Dad','a cat',3],['What did the pup do to Kim?','got her wet','bit her','hid',4],['Did Kim get mad?','no','yes','she ran off',5]]}
],
R2: [
 {t:'The Treehouse', w:[['plank','a long flat piece of wood'],['ladder','steps you climb to go up high']], s:['Nate and his dad built a treehouse.','They used planks, nails, and a big hammer.','It took them three weekends.','Nate painted the door bright green.','A rope ladder hangs down to the grass.','Now Nate reads his books up in the tree.'],
  q:[['Who built the treehouse?','Nate and his dad','Nate and his mom','Nate’s friends',0],['How long did it take?','three weekends','one day','a year',2],['What color is the door?','bright green','red','blue',3],['What does Nate do in the treehouse?','reads books','sleeps','eats lunch',5]]},
 {t:'Sharks', nf:1, w:[['fin','a flat part that helps a fish swim'],['thousands','a very big number']], s:['Sharks are fish that live in the sea.','Most sharks have a fin on their back.','A shark can lose a tooth and grow a new one.','Some sharks grow thousands of teeth in their lives.','Sharks can smell food from far away.','Most sharks do not hurt people.'],
  q:[['Where do sharks live?','in the sea','in ponds','in trees',0],['What happens when a shark loses a tooth?','it grows a new one','it can not eat','it gets a fake one',2],['What can sharks smell from far away?','food','flowers','rain',4],['Do most sharks hurt people?','no','yes','only on land',5]]},
 {t:'The Spelling Bee', w:[['nervous','worried and a little scared'],['spell','say or write the letters of a word']], s:['Ella was in the class spelling bee.','Her hands were shaky, and she felt nervous.','Her first word was "train."','She took a deep breath and spelled it right.','She made it to the last round.','Ella came in second, and she was proud of herself.'],
  q:[['How did Ella feel at first?','nervous','sleepy','angry',1],['What was her first word?','train','tree','rain',2],['What did she do before she spelled it?','took a deep breath','cried','ran away',3],['How did Ella feel at the end?','proud','sad','mad',5]]},
 {t:'Butterflies', nf:1, w:[['caterpillar','a small crawling bug that turns into a butterfly'],['chrysalis','the hard case a caterpillar makes before it becomes a butterfly']], s:['A butterfly starts as a tiny egg on a leaf.','A caterpillar hatches out of the egg.','The caterpillar eats and eats and grows fast.','Then it makes a hard case called a chrysalis.','Inside, it changes.','At last, a butterfly crawls out and dries its wings.'],
  q:[['Where is the egg?','on a leaf','in a nest','in the dirt',0],['What hatches out of the egg?','a caterpillar','a butterfly','a bird',1],['What does the caterpillar do a lot?','eat','sleep','swim',2],['What is the hard case called?','a chrysalis','a shell','a nest',3]]},
 {t:'The Rainy Day Fort', w:[['fort','a hideout you build'],['blanket','a big soft cover for a bed']], s:['It rained all day, so Max could not go outside.','He felt bored and grumpy.','Then he had an idea.','He took the cushions off the couch and grabbed a blanket.','He built the best fort ever.','His little sister crawled in, and they told stories.'],
  q:[['Why could Max not go outside?','it rained all day','he was sick','it was dark',0],['How did Max feel at first?','bored and grumpy','happy','scared',1],['What did he build?','a fort','a tower','a boat',4],['Who crawled into the fort?','his little sister','his dog','his dad',5]]},
 {t:'Ladybugs', nf:1, w:[['aphid','a tiny bug that eats plants'],['spots','small round marks']], s:['Ladybugs are small beetles.','Many have red wings with black spots.','Gardeners like ladybugs.','That is because ladybugs eat aphids.','Aphids are tiny bugs that hurt plants.','One ladybug can eat thousands of aphids in its life.'],
  q:[['What are ladybugs?','small beetles','birds','spiders',0],['What color are many ladybugs?','red with black spots','green','blue with white spots',1],['Why do gardeners like ladybugs?','they eat aphids','they are pretty','they make honey',3],['What do aphids do?','hurt plants','help plants','make honey',4]]},
 {t:'Lost Tooth', w:[['wiggle','move a little back and forth'],['pillow','a soft thing for your head in bed']], s:['Zoe’s front tooth was wiggly.','She wiggled it at breakfast and at lunch.','At dinner, she bit into an apple.','Pop! The tooth came out.','Zoe put it under her pillow that night.','In the morning, she found a shiny coin.'],
  q:[['Which tooth was wiggly?','her front tooth','a back tooth','her top tooth on the side',0],['What made the tooth come out?','biting an apple','brushing','a pillow fight',2],['Where did Zoe put the tooth?','under her pillow','in a box','in her pocket',4],['What did she find in the morning?','a shiny coin','a toy','a note',5]]},
 {t:'The Sun', nf:1, w:[['star','a giant ball of hot gas in space'],['heat','the warm feeling from something hot']], s:['The Sun is a star.','It looks small because it is very far away.','It is much bigger than Earth.','The Sun gives us light and heat.','Plants need sunlight to grow.','Earth goes around the Sun once a year.'],
  q:[['What is the Sun?','a star','a planet','a moon',0],['Why does the Sun look small?','it is very far away','it is tiny','it is behind clouds',1],['What does the Sun give us?','light and heat','rain','snow',3],['How long does Earth take to go around the Sun?','a year','a day','a week',5]]}
],
R3: [
 {t:'The Class Pet', w:[['responsible','trusted to take care of something'],['schedule','a plan that says when things happen']], s:['Mr. Lee’s class got a hamster named Peanut.','Everyone wanted to take care of him.','Mr. Lee made a schedule so each student had a turn.','On her week, Ana fed Peanut, filled his water, and cleaned his cage.','She noticed Peanut was hiding more than usual and told Mr. Lee.','Peanut had a sore paw, and the vet helped him feel better.','Mr. Lee said Ana was very responsible.'],
  q:[['Why did Mr. Lee make a schedule?','so each student had a turn','to teach math','because Peanut was sick',2],['What did Ana do on her week?','fed Peanut and cleaned his cage','took Peanut home','taught Peanut tricks',3],['What did Ana notice?','Peanut was hiding more than usual','Peanut was very loud','Peanut had escaped',4],['What does "responsible" mean?','trusted to take care of something','very fast','silly',6]]},
 {t:'Honeybee Dances', nf:1, w:[['waggle','shake from side to side'],['direction','the way something is pointing or going']], s:['Honeybees have a clever way to share news about food.','When a bee finds a field of flowers, it flies back to the hive.','Then it does a special dance called the waggle dance.','The direction of the dance points the way to the flowers.','A longer waggle means the flowers are farther away.','Other bees watch and then fly straight to the food.'],
  q:[['What do honeybees share with the dance?','where to find food','how to make honey','when it will rain',0],['What does the direction of the dance show?','the way to the flowers','how many flowers there are','what color the flowers are',3],['What does a longer waggle mean?','the flowers are farther away','the flowers are close','there is danger',4],['What is this passage mostly about?','how bees tell each other where food is','how to keep bees','why bees sting',-1]]},
 {t:'The Broken Kite', w:[['frustrated','upset because something will not work'],['patient','able to wait calmly']], s:['Eli’s new kite crashed into a bush and tore.','He felt frustrated and wanted to throw it away.','His aunt showed him how to patch the hole with tape and a scrap of paper.','It took a long time, and Eli had to be patient.','The next windy day, the kite flew higher than ever.','Eli was glad he had not given up.'],
  q:[['What happened to the kite?','it crashed and tore','it flew away','it got wet',0],['How did Eli feel when it tore?','frustrated','proud','sleepy',1],['How did his aunt help?','she showed him how to patch it','she bought a new kite','she threw it away',2],['What lesson does Eli learn?','not to give up','never fly kites','bushes are soft',5]]},
 {t:'Arctic Foxes', nf:1, w:[['Arctic','the very cold land near the top of the Earth'],['blend','look so much like something that you are hard to see']], s:['Arctic foxes live in one of the coldest places on Earth.','In winter, their fur is thick and white.','The white fur helps them blend in with the snow.','In summer, their fur turns brown or gray to match the rocks.','Their small ears and short legs help them keep warm.','They can hear animals moving under the snow and pounce on them.'],
  q:[['What color is an Arctic fox in winter?','white','brown','red',1],['Why is white fur helpful?','it helps them blend in with the snow','it is soft','it keeps bugs away',2],['What happens to their fur in summer?','it turns brown or gray','it falls out','it turns white',3],['How do Arctic foxes find animals under the snow?','by hearing them','by smelling flowers','by digging everywhere',5]]},
 {t:'The Bake Sale Mix-Up', w:[['label','a small sign that tells what something is'],['allergy','when a food or thing makes your body sick']], s:['Our class held a bake sale to buy new books.','Jamal’s mom sent peanut butter cookies, but they had no label.','A boy named Theo has a peanut allergy.','Jamal remembered and quickly made a sign that said "Contains peanuts."','Theo chose an oatmeal cookie instead.','Our teacher thanked Jamal for keeping a friend safe.'],
  q:[['Why did the class have a bake sale?','to buy new books','to buy a pet','for a party',0],['What was wrong with the cookies?','they had no label','they were burned','they were too small',1],['Why did Jamal make a sign?','to keep Theo safe from peanuts','to sell more cookies','for fun',[2,3]],['What does "allergy" mean?','when a food makes your body sick','a kind of cookie','a sign',2]]},
 {t:'Hurricanes', nf:1, w:[['hurricane','a huge storm with very strong winds and heavy rain'],['forecast','what scientists think the weather will do']], s:['A hurricane is a giant spinning storm that forms over warm ocean water.','Its winds can blow faster than a car on the highway.','In the very middle is a calm spot called the eye.','Scientists watch hurricanes from space and make forecasts.','The forecasts give families time to get ready or move to a safer place.','Hurricanes get weaker when they move over land.'],
  q:[['Where do hurricanes form?','over warm ocean water','in the desert','on top of mountains',0],['What is the eye of a hurricane?','a calm spot in the middle','the strongest wind','the first rain',2],['Why are forecasts helpful?','they give families time to get ready','they stop the storm','they make it rain less',4],['What happens when a hurricane moves over land?','it gets weaker','it gets stronger','it turns into snow',5]]},
 {t:'The Garden Thief', w:[['clue','something that helps solve a mystery'],['nibbled','took small bites']], s:['Every morning, more of Kai’s lettuce had been nibbled.','He looked for clues around the garden.','He found small round droppings and a hole under the fence.','Kai guessed it was a rabbit, not a deer, because the droppings were small and the hole was under the fence.','He and his mom put chicken wire along the bottom of the fence.','The next week, the lettuce grew back, and the mystery was solved.'],
  q:[['What was happening to the lettuce?','it was being nibbled','it was turning blue','it was growing too fast',0],['What clues did Kai find?','droppings and a hole under the fence','footprints in the snow','a feather',2],['Why did Kai think it was a rabbit?','the droppings were small and the hole was under the fence','he saw a rabbit','rabbits are brown',3],['How did they fix the problem?','put chicken wire at the bottom of the fence','built a taller house','moved the garden',4]]},
 {t:'Bridges', nf:1, w:[['engineer','a person who designs and builds things'],['cable','a thick, strong rope made of wire']], s:['Bridges help people cross rivers, valleys, and busy roads.','Engineers design bridges to hold a lot of weight.','A beam bridge is a simple flat road resting on posts.','An arch bridge uses a curved shape to push the weight out to the sides.','A suspension bridge hangs from strong cables tied to tall towers.','Each kind is chosen to fit the place where it is built.'],
  q:[['What do bridges help people do?','cross rivers, valleys, and roads','climb mountains','swim',0],['What is a beam bridge?','a flat road resting on posts','a bridge hanging from cables','a curved bridge',2],['What holds up a suspension bridge?','cables tied to tall towers','posts in the water','a curved shape',4],['What does "engineer" mean?','a person who designs and builds things','a bridge','a kind of road',1]]}
]
};
