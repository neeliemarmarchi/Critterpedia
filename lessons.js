// Extend the same objects used by the tier list, map, missions and passport.
const fieldLessons = {
  arctic:{
    clue:'I wear a fur coat all the way down to the bottoms of my paws.',
    facts:[
      ['Built-in boots','Even the bottoms of my paws grow thick fur in winter. My footprints in snow can look a little fuzzy.'],
      ['A change of coat','Many Arctic foxes grow a white coat for winter. In summer, their new fur is brown or gray.'],
      ['Snack stash','When there’s plenty to eat, a fox can hide food for a day when dinner is hard to find.']
    ],
    watch:'Watch the fox step into the snow. Which part of its face stays easy to spot?',
    scene:'A white Arctic fox turns beside rocks and walks through snow toward the camera.',
    lab:['Where did the fox go?','White fur blends in with the snowy ground. This trick, called camouflage, can help a fox sneak up on a meal.'],
    quiz:['What grows under an Arctic fox’s paws in winter?','Thick fur','Feathers','Scales','Think of fuzzy boots.','Fur helps keep those feet warm on the snow.'],
    extra:['Do all of them turn white?','Some have a dark coat even in winter. People call these blue foxes.'],
    try:'Put a white sock on a white towel. Move it to a dark towel. Where is it harder to spot?',
    design:'Design boots for snow. Where would you add a layer of fuzz?'
  },
  bison:{
    clue:'I can use my head like a snowplow to uncover breakfast.',
    facts:[
      ['A giant leap','A bison can jump about six feet high. Imagine a huge, shaggy animal sailing over a tall fence!'],
      ['Grass for dinner','Bison are grazers. They spend hours cropping grass and other plants close to the ground.'],
      ['A furry snowplow','In winter a bison swings its big head from side to side. That sweeps snow away from the grass.']
    ],
    watch:'Look at the snowy patch under the bison. Which way does its head move?',
    scene:'A shaggy bison lowers its head into snow and pushes from side to side as it grazes.',
    lab:['What’s inside that hump?','Long parts of the backbone give strong muscles a place to attach. Those muscles help move the heavy head.'],
    quiz:['How does a bison uncover grass in snow?','Swings its head','Fans its tail','Blows hot air','Think of a snowplow.','Powerful muscles help its head sweep the snow aside.'],
    extra:['Do girl bison have horns?','Yes! Both males and females grow horns.'],
    try:'Hide a green pencil under bits of paper. Sweep the paper aside with the edge of your hand.',
    design:'Draw a machine that clears snow from grass. Where would you put its biggest muscle?',
    reference:['Yellowstone National Park','https://www.nps.gov/yell/learn/nature/bison.htm']
  },
  capy:{
    clue:'I’m a cousin of the guinea pig with swim fins between my toes.',
    facts:[
      ['Giant guinea pig cousin','Capybaras are the biggest rodents on Earth. They belong to the same animal group as mice and squirrels.'],
      ['Paddle paws','Skin stretches partway between their toes. Those partly webbed feet help them push water backward.'],
      ['Hide and seek','A capybara can stay underwater for up to five minutes when it needs to hide.']
    ],
    watch:'Find the ears, eyes and nose on a resting capybara. Are they high or low on its head?',
    scene:'Two capybaras sit side by side. One lowers its chin and settles next to the other.',
    lab:['How can it peek out of a river?','Eyes, ears and nostrils sit high on the head. The capybara can see, hear and breathe while most of it hides in the water.'],
    quiz:['What helps a capybara paddle?','Webbing between its toes','A long tail','Big floppy ears','Look at its feet.','The skin between its toes gives each foot a bigger surface to push water.'],
    extra:['Does a capybara live alone?','Capybaras often live in groups. One can give a warning bark that sends others running for water.'],
    try:'Wave your hand near your cheek with your fingers spread, then together. Which makes more wind?',
    design:'Sketch a pair of swimming gloves that work like capybara feet.'
  },
  jaguar:{
    clue:'I’m a big cat that swims and can have spots inside my spots.',
    facts:[
      ['Spots inside spots','The dark rings on a jaguar are called rosettes. Many have a little black dot inside.'],
      ['Splash!','Jaguars are strong swimmers. They can cross rivers and catch fish.'],
      ['A coat like a puzzle','Patches of light shine between rainforest leaves. A spotted cat blends in with those bright and dark shapes.']
    ],
    watch:'Look at the coat below the cat’s head. Can you find a dark ring with a dot inside?',
    scene:'A spotted jaguar opens its mouth wide and then looks around from under a tree.',
    lab:['How can spots hide a cat?','Your eyes look for edges. When a dark mark on the cat lines up with a shadow, it’s harder to see where the cat ends.'],
    quiz:['What is a rosette on a jaguar?','A ring of dark markings','A sharp tooth','A pink paw pad','Look at the coat.','A rosette can even have a spot in its middle.'],
    extra:['Do black jaguars have spots?','Yes. Extra dark color can make their rosettes tricky to see.'],
    try:'Draw a spotted cat on spotted paper. Ask someone to find its tail.',
    design:'Design a hideout for a spotted cat using only light and dark shapes.'
  },
  puffin:{
    kind:'Bird',clue:'I can flap my wings through both the air and the ocean.',
    facts:[
      ['Two kinds of flight','A puffin flaps its short wings in the air. Underwater, it beats the same wings to chase fish.'],
      ['Deep dive','An Atlantic puffin can dive about 200 feet. That’s roughly the length of five school buses lined up!'],
      ['A cliffside nursery','Puffins often dig tunnels in grassy slopes near the sea. A pair usually lays just one egg.']
    ],
    watch:'Look where the puffins stand. What two places can they reach from the cliff edge?',
    scene:'A group of black and white puffins stands on a grassy cliff above the blue ocean.',
    lab:['How does it steer underwater?','Its wings push against the water. The puffin can turn its webbed feet like the rudder that steers a boat.'],
    quiz:['What propels a diving puffin through the water?','Beating wings','A spinning bill','A wagging tail','It uses the same part to fly.','Its wings push water so it can chase fish.'],
    extra:['What’s in that bill?','A parent can carry several little fish crosswise in its bill on one trip back to the nest.'],
    try:'Move your arms like short wings. Now try the same motion with your arms stretched out. Which is quicker?',
    design:'Sketch a tunnel that keeps an egg safe near the top of a cliff.'
  },
  hedgehog:{
    clue:'I snuffle around gardens after dark and curl up into a prickly ball.',
    facts:[
      ['A prickly coat','Thousands of stiff spines cover a hedgehog’s back. Its tummy has much softer fur.'],
      ['Night shift','Hedgehogs often wake up around dusk and go looking for dinner while we sleep.'],
      ['Garden buffet','Beetles, worms and caterpillars are all on the menu. A pile of leaves can be a great place to find them.']
    ],
    watch:'Follow the little pointed nose. What does it poke into in this night video?',
    scene:'In a black and white night recording, a hedgehog noses through leaves and turns around.',
    lab:['Why roll into a ball?','When a hedgehog tucks in its head and feet, the soft parts disappear inside. The spines point out in all directions.'],
    quiz:['How does a hedgehog protect its soft belly?','Curls into a ball','Climbs a tall tree','Throws its spines','Imagine a prickly ball.','Curling up puts the spines outside and the belly inside.'],
    extra:['Where does it spend winter?','A nest of dry leaves can be a cozy spot to hibernate. Its body slows down to save energy.'],
    try:'Draw dots on one side of a sheet of paper. Can you roll it so every dot faces out?',
    design:'Make a model garden with a gap in the fence for a hedgehog to walk through.'
  },
  fennec:{
    clue:'I have enormous ears but I’m the smallest fox in the world.',
    facts:[
      ['Super ears','A fennec fox can listen for the tiny movements of a snack hiding under the sand.'],
      ['Desert slippers','Fur on the bottoms of its feet helps protect them from hot sand.'],
      ['A cool bedroom','A fennec digs a den in the sand. It can rest underground during the hottest part of the day.']
    ],
    watch:'The fox moves fast behind the mesh. Pause when it turns. Can you spot its tall ears?',
    scene:'A sandy-colored fennec fox darts across a zoo enclosure several times behind a mesh screen.',
    lab:['Can ears cool a fox?','Warm blood flows through tiny tubes in the ears. When the air is cooler, heat can escape through all that ear surface.'],
    quiz:['What two jobs do a fennec’s ears do?','Listen and let heat out','Dig and scoop sand','Swim and steer','Think about sound and heat.','Big ears pick up tiny sounds and help the fox cool off.'],
    extra:['When is it busiest?','The fox comes out mostly at night, when the desert is cooler.'],
    try:'Listen to someone whisper. Now cup your hands behind your ears. Does the sound change?',
    design:'Draw a shady underground bedroom with a tunnel to the surface.'
  },
  giraffe:{
    clue:'I reach the treetops with the same number of neck bones you have.',
    facts:[
      ['Seven big bones','Count to seven. That’s how many bones are in a giraffe’s neck, just like yours. Each one is much longer!'],
      ['A twisty tongue','A giraffe can wrap its long tongue around leafy twigs and pull leaves into its mouth.'],
      ['One of a kind','Each giraffe wears a different patch pattern. Researchers can use the pattern to tell two giraffes apart.']
    ],
    watch:'Watch the young giraffe walk. Which legs move forward together?',
    scene:'A young giraffe walks through tall dry grass in front of leafy trees.',
    lab:['Why spread those legs to drink?','Even with that long neck, reaching the ground is tricky. Spreading or bending the front legs lowers the shoulders and brings the mouth closer to water.'],
    quiz:['How many neck bones does a giraffe have?','Seven','Seventy','Just one','You have the same number.','Seven extra-long bones make that towering neck.'],
    extra:['What are the bumps on top?','Those knobs are called ossicones. They are made of bone covered in skin.'],
    try:'Stack seven books, then stack seven sheets of paper. Same number, very different heights!',
    design:'Design a grabber that can pick a leaf from a tall branch.'
  },
  ranger:{
    clue:'I use a striped tail to balance and a pretend thumb to hold bamboo.',
    facts:[
      ['A balancing act','A red panda stretches its long striped tail out behind it to balance on branches.'],
      ['Leafy lunch','Bamboo leaves make up most of a red panda’s diet. It spends a big part of the day finding and eating them.'],
      ['Tree acrobat','Flexible ankles help a red panda turn its back feet around and climb down a tree headfirst.']
    ],
    watch:'Look just below the panda’s nose. How does it bring the leaves close enough to bite?',
    scene:'A red panda crouches among branches and pulls green bamboo leaves toward its mouth.',
    lab:['Is that an extra thumb?','A little wrist bone sticks out like a thumb. A red panda presses bamboo against it to hold a snack steady.'],
    quiz:['What helps the panda balance on branches?','Its long striped tail','Its little nose','Its white eyebrows','Look behind the panda.','The panda shifts its tail to help keep its balance.'],
    extra:['What happens when it gets chilly?','A red panda can curl up and tuck its nose under its fluffy tail.'],
    try:'Walk heel to toe along a line on the floor. Try with your arms out, then with them tucked in.',
    design:'Draw a perch with a wide spot for a red panda to nap.'
  },
  snow:{
    clue:'I can wrap a fluffy scarf around my face without taking my tail off.',
    facts:[
      ['A scarf that follows you','When a snow leopard curls up, it can wrap its thick tail around its face to keep warm.'],
      ['Paws like snowshoes','Wide, furry paws spread the cat’s weight over a bigger patch of snow.'],
      ['Mountain camouflage','A gray coat with dark marks helps a resting snow leopard disappear among rocks.']
    ],
    watch:'Find the cat before it moves. Which colors do the rocks and the cat share?',
    scene:'A spotted snow leopard moves across a rocky mountain slope, its thick tail trailing behind.',
    lab:['Why do wide paws help?','Imagine standing on soft snow. If your weight presses on a larger area, each tiny patch feels less pressure. You sink less!'],
    quiz:['What works like snowshoes for this cat?','Wide paws','Pointed teeth','Small ears','Think about what touches the snow.','Big paws spread the cat’s weight across the snow.'],
    extra:['What else can that tail do?','It helps the cat balance on narrow mountain ledges.'],
    try:'Gently press a fingertip into a pillow, then a flat hand. Which leaves a deeper dent?',
    design:'Sketch a pair of shoes that spread your weight over soft snow.'
  },
  platypus:{
    clue:'I hatch from an egg, drink milk and find food with a bill.',
    facts:[
      ['An egg-laying mammal','A baby platypus hatches from an egg. Its mother makes milk for it, just like other mammal mothers.'],
      ['Front-wheel drive','A platypus swims by paddling its webbed front feet. Its back feet help it steer.'],
      ['Eyes shut!','When it dives to hunt, a platypus closes its eyes, ears and nostrils. It sweeps its bill over the bottom.']
    ],
    watch:'Look for the wide front feet. How does the platypus move when it turns?',
    scene:'A platypus paddles beside underwater branches, dives down and turns back toward the surface.',
    lab:['Can a bill feel electricity?','A tiny muscle twitch in a water bug makes a faint electric signal. Special sensors in the bill can pick up that signal.'],
    quiz:['How can a platypus find prey with its eyes shut?','Sensors in its bill','Lights on its feet','A glowing tail','What sweeps across the bottom?','Its bill can sense tiny electric signals from moving prey.'],
    extra:['Where does it sleep?','A platypus rests in a burrow dug into a riverbank.'],
    try:'Close your eyes and feel two familiar toys. What clues helped you tell them apart?',
    design:'Draw a boat with paddles in front and a steering fin at the back.'
  },
  wombat:{
    clue:'My front paws are shovels and my droppings look like dice.',
    facts:[
      ['Square surprises','Bare-nosed wombats leave little cubes of poop on rocks and logs. Their scent sends a message to other wombats.'],
      ['Underground builder','Strong paws and claws help a wombat dig a burrow where it can rest during the day.'],
      ['A backward pocket','A baby wombat grows in a pouch that opens toward the back. That helps keep dirt out as its mother digs.']
    ],
    watch:'Watch the wombat’s head as it eats on the log. Can you see its rounded ears?',
    scene:'A gray wombat on a fallen log bends its head down to chew.',
    lab:['Where do the corners come from?','Some parts of the wall of a wombat’s intestine stretch more than others. As the poop dries, uneven squeezes help shape the corners.'],
    quiz:['Which way does a wombat’s pouch open?','Toward its back feet','Toward its nose','Straight up','Which way keeps flying dirt out?','A backward opening helps keep the baby clean when its mother digs.'],
    extra:['What’s for dinner?','Wombats eat plants, including tough grasses. Their teeth keep growing as all that chewing wears them down.'],
    try:'Gently tip a book with a toy block and ball on it. Which shape is more likely to roll away?',
    design:'Draw a pocket that can stay clean when you dig in the dirt.',
    reference:['Australian Museum','https://australian.museum/learn/animals/mammals/bare-nosed-wombat/']
  },
  emperor:{
    kind:'Bird',clue:'Dad balances my egg on his feet through an Antarctic winter.',
    facts:[
      ['Dad’s warm slippers','An emperor penguin dad balances the egg on top of his feet. A warm fold of skin covers the egg.'],
      ['A moving blanket','Penguins huddle close together in the cold. Little steps can ripple through the whole crowd.'],
      ['Wings for water','An emperor penguin can’t fly in the air. Its stiff flippers beat like wings underwater to chase fish.']
    ],
    watch:'Spot the fluffy gray chick. How does its coat look different from an adult’s?',
    scene:'A small gray chick stands among much taller black and white emperor penguins on the snow.',
    lab:['Why stand so close?','Cold wind carries heat away. Penguins on the inside of a huddle have neighbors blocking the wind on every side.'],
    quiz:['Where does Dad keep the egg?','On his feet','On a pile of sticks','Under his wing','Look down by the ice.','His feet lift the egg off the ice and a fold of skin keeps it warm.'],
    extra:['Who gets dinner?','While Dad warms the egg, Mom goes to sea to feed. She brings food back for the chick.'],
    try:'Huddle nine toy animals together. How many have a neighbor on every side?',
    design:'Design a cozy egg holder that keeps an egg off the ice.',
    reference:['Penguin huddles','https://www.antarctica.gov.au/news/2011/penguin-huddle-makes-waves/']
  },
  weddell:{
    clue:'I dive under Antarctic ice and use my teeth to keep a doorway open.',
    facts:[
      ['An icy doorway','A Weddell seal scrapes the edge of a breathing hole with its teeth so the ice doesn’t seal it shut.'],
      ['A built-in wetsuit','A thick layer of fat called blubber sits just under the skin. It helps the seal hold on to body heat.'],
      ['Dinner below the ice','Weddell seals dive under the ice to catch fish and squid. They can stay down for many minutes.']
    ],
    watch:'Find the pup next to the adult. Which one has a more spotted coat?',
    scene:'A little Weddell seal pup wriggles next to a large spotted adult on white ice.',
    lab:['Why come back to the hole?','Seals breathe air with lungs. They store oxygen in their blood and muscles during a dive, then return for a fresh breath.'],
    quiz:['What keeps a seal’s breathing hole open?','Scraping with its teeth','Waving its flippers','Blowing bubbles','Think of the hard parts in its mouth.','The seal wears away ice with its teeth to keep a path to the air.'],
    extra:['Where are pups born?','Mothers give birth on the sea ice, often close to a crack where they can get into the water.'],
    try:'Draw a sheet of ice with three breathing holes. Trace a path from one hole to the next with your finger.',
    design:'Make a map for a diving seal with a clear route back to air.',
    reference:['Antarctic adaptations','https://www.antarctica.gov.au/about-antarctica/animals/adapting-to-the-cold/']
  }
}

// Silent excerpts from Wikimedia Commons. The files keep their source licenses.
const fieldClips = {
  arctic:['Arctic_fox_(Vulpes_lagopus).webm','Emma','CC BY-SA 2.0'],
  bison:['Bison_bison_grazing_in_snow_(Yellowstone).ogv','Yathin S Krishnappa','CC BY-SA 3.0'],
  capy:['Capybara_Ueno_Zoo_2009.ogv','Nesnad','CC BY-SA 3.0'],
  emperor:['Life_in_the_Colony.ogv','Christopher Michel','CC BY 2.0'],
  fennec:['Fennec_fox.webm','Altes','CC BY-SA 4.0'],
  giraffe:['Juvenile_Giraffe_-_walking_-_Malawi_-_2018_Aug.webm','Nesnad','CC BY-SA 4.0'],
  hedgehog:['European_hedgehog_23_Oct_2020_60_fps.webm','PsamatheM','CC BY-SA 4.0'],
  jaguar:['Pantanal_Jaguar_(Panthera_onca).webm','Gregory “Slobirdr” Smith','CC BY-SA 2.0'],
  platypus:['Ornithorhynchus_anatinus_-Sydney_Aquarium,_Sydney,_Australia_-swimming-6a.ogv','TheNickster','CC BY-SA 2.0'],
  puffin:['Fratercula_arctica_-Skellig_Michael,_County_Kerry,_Ireland-8.ogv','IrishFireside','CC BY 2.0'],
  ranger:['Red_panda_eating_bamboo_at_Symbio_Wildlife_Park.webm','Grendelkhan','CC BY 4.0'],
  snow:['Snow_leopard_in_Ladakh.webm','Sanjay Khurana','CC BY 3.0'],
  weddell:['Phoque_weddell_et_petit.ogv','Matthieu Weber','Public domain'],
  wombat:['Common_wombat_(Vombatus_ursinus)_eating.webm','Travis Reitter','CC BY-SA 2.0']
}
for (const a of mapAnimals) {
  const lesson=fieldLessons[a.id]
  Object.assign(a,{kind:'Mammal',hook:a.fact,clip:fieldClips[a.id],sources:[a.source]},lesson)
  if(lesson.reference)a.sources.push(lesson.reference)
  weekTasks[a.id]=[
    'Study the photo. What clues would you give a friend to help them guess “'+a.name+'”?',
    a.watch, a.try, lesson.design,
    'Draw a map of this home in '+a.region+'. Mark a place to eat and a place to rest.',
    'Look at the photo for ten seconds. Hide it and sketch the animal. What detail did you remember first?',
    'Ask someone “'+a.quiz[0]+'” Then explain how it works in your own words.'
  ]
}
