// Each mission has three discoveries, an observation, a science question and a quiz.
// The correct choice is stored first here and moved into a different slot on screen.
const zoo = 'https://animals.sandiegozoo.org/animals/'
const aquarium = 'https://aqua.org/explore/animals/'
const animals = [
{
  id:'octopus', name:'Giant Pacific Octopus', group:'Ocean', kind:'Mollusk', place:'North Pacific Ocean',
  hook:'Three hearts, blue blood, and eight amazing arms!',
  clue:'I taste with my arms and have more than one heart.',
  facts:[
    ['Three beating hearts','Two hearts send blood to the gills to pick up oxygen. The third pumps it around the body.'],
    ['A taste for adventure','Each of the eight arms has rows of suckers. They can taste as they touch. Imagine tasting a peach with your fingers!'],
    ['Now you see me…','An octopus can change its color and make its skin bumpy. That helps it look like a rock on the sea floor.']
  ],
  watch:'Watch one arm curl up. Can you spot two rows of round suckers?',
  scene:'A giant Pacific octopus lifts a long, reddish arm and turns its pale suckers toward the camera.',
  lab:['Why is its blood blue?','Oxygen travels through blood on tiny carriers called proteins. Ours use iron. An octopus uses copper instead. When its protein picks up oxygen, it turns blue!'],
  quiz:['Where can an octopus taste its food?','On its suckers','On its eyelids','Inside its hearts','Think about what touches the food first.','The suckers can taste and hold food at the same time.'],
  extra:['How can it squeeze through a crack?','Its body has no bones. If the hard beak fits through a gap, the rest of the octopus can usually squeeze through too.'],
  try:'Find three things that match the color of your shirt. Where would you be hardest to see?',
  sources:[['Monterey Bay Aquarium','https://www.montereybayaquarium.org/animals-the-ocean/animals-a-to-z/giant-pacific-octopus'],['Natural History Museum','https://www.nhm.ac.uk/discover/octopuses-keep-surprising-us-here-are-eight-examples-how.html']],
  clip:['B-Roll: Octopuses on the West Coast','NOAA Fisheries','Public domain','https://videos.fisheries.noaa.gov/detail/videos/b-roll-packages---all/video/4768156052001/b-roll%3A-octopuses-on-the-west-coast']
},
{
  id:'cheetah', name:'Cheetah', group:'Land', kind:'Mammal', place:'Africa and Iran',
  hook:'The fastest sprinter on land has a built-in steering wheel!',
  clue:'I have spotted fur, black tear marks and a tail that helps me turn at top speed.',
  facts:[
    ['Ready, set, sprint!','A cheetah is the fastest land animal. It can race as fast as a car on a highway, but only for a short burst.'],
    ['Running shoes built in','Its claws stick out a little, even at rest. They grip the ground like the spikes on a runner’s shoes.'],
    ['A tail that steers','Its long tail swings to help it balance during a sharp turn. Picture a tightrope walker holding out a pole.']
  ],
  watch:'Watch Rozi run at the Cincinnati Zoo. Can you find a moment when all four feet leave the ground?',
  scene:'Rozi sprints across the grass. Her legs stretch out, then tuck underneath her body.',
  lab:['How does a cheetah take such big steps?','Its backbone bends like a spring. When it curls, the back feet swing forward. When it stretches out, the front feet reach far ahead. That makes each stride extra long.'],
  quiz:['What helps a cheetah balance on a sharp turn?','Its long tail','Its black spots','Its whiskers','Look for something that swings behind it.','That swinging tail helps the cheetah change direction.'],
  extra:['Can a cheetah roar?','It can purr and make a high chirp like a bird. A mother can use chirps to call her cubs.'],
  try:'Stand on one foot with your arms at your sides. Try again with them spread wide. Which feels steadier?',
  sources:[['San Diego Zoo',zoo+'cheetah']],
  clip:['Rozi the cheetah running at the Cincinnati Zoo.webm','HAV0Xunderscore','CC0']
},
{
  id:'axolotl', name:'Axolotl', group:'Freshwater', kind:'Amphibian', place:'Xochimilco, Mexico',
  hook:'A forever-young salamander with feathery gills!',
  clue:'I have frilly gills and can grow back a whole leg.',
  facts:[
    ['A real-life regrower','An axolotl can grow a whole new leg, all the way down to the toes. Scientists call this regeneration.'],
    ['Forever in the water','Many salamanders lose their fluffy gills as they grow up. An axolotl usually keeps them for life.'],
    ['Pink is a surprise','Many pet axolotls are pale pink. Wild ones are usually dark and speckled, which helps them hide at the bottom of a canal.']
  ],
  watch:'Look just behind the eyes. Can you count three fluffy gill branches on each side?',
  scene:'A pale axolotl moves along the bottom of a tank. Its red gill branches wave in the water.',
  lab:['Why do the gills look like feathers?','Each branch has lots of tiny threads. Together they give the water a big area to touch. Oxygen moves from the water into the blood through those threads.'],
  quiz:['What do an axolotl’s fluffy gills help it do?','Breathe underwater','Hear music','Catch flies','Its gills take oxygen from the water.','Gills let oxygen move from the water into its blood.'],
  extra:['How do you say axolotl?','Try “ACK-suh-LOT-uhl.” Its name comes from Nahuatl, a language spoken in Mexico.'],
  try:'Hold your fingers together, then spread them apart. Imagine water flowing between them like it does through gills.',
  sources:[['San Diego Zoo',zoo+'axolotl']],
  clip:['Axolote leucisitico juvenil Ambystoma Mexicanum con branquias rojas y carnosas.webm','Brandon Antonio Segura Torres & Priscilla Vieto Bonilla','CC BY-SA 4.0']
},
{
  id:'cobra', name:'King Cobra', group:'Land', kind:'Reptile', place:'South and Southeast Asia',
  hook:'A hood that opens like a fan and a nest made of leaves!',
  clue:'I have no legs, but I can lift my head high and spread a hood.',
  facts:[
    ['Taller than a grown-up?','A king cobra can grow longer than three grown-ups lying head to toe. It is the longest venomous snake.'],
    ['A leafy nursery','A mother king cobra gathers leaves into a pile for her eggs. She can push the leaves together using just her body.'],
    ['Snakes for supper','A king cobra eats mostly other snakes. Its menu can even include other cobras.']
  ],
  watch:'This is a different kind of cobra. Look for the wide, flat area just behind its head.',
  scene:'A cobra in India raises its head near some leaves. Its neck spreads out on both sides.',
  lab:['What opens a cobra’s hood?','Long ribs in the neck swing outward. Muscles lift the ribs and pull the skin wide, like a fan opening. That makes the snake look bigger when it feels threatened.'],
  quiz:['What holds a cobra’s hood open?','Long neck ribs','A row of teeth','Two ears','The answer is a set of bones that move out to the sides.','The neck ribs lift and spread to stretch out the hood.'],
  extra:['How do the eggs stay warm?','As the leaves in the nest break down, they give off heat. It is a bit like a warm compost pile.'],
  try:'Fold paper back and forth in narrow strips. Pinch one end and open the other. What changes as your fan gets wider?',
  sources:[['Smithsonian’s National Zoo','https://nationalzoo.si.edu/animals/king-cobra'],['San Diego Zoo',zoo+'cobra']],
  clip:['Cobra video 2017.webm','Ganesh Subramaniam','CC BY 2.0']
},
{
  id:'shark', name:'Great White Shark', group:'Ocean', kind:'Fish', place:'Coastal and open oceans',
  hook:'A giant fish that can hide in plain sight!',
  clue:'My back is dark, my belly is white and I have rows of triangle-shaped teeth.',
  facts:[
    ['A bendy skeleton','Shark skeletons are made of cartilage. That is the bendy stuff you can feel at the end of your nose.'],
    ['Teeth in waiting','A great white has rows of teeth. When one falls out, another can move forward to take its place.'],
    ['A two-tone coat','Even though it is called a white shark, only its underside is pale. Look at the gray on its back!']
  ],
  watch:'Follow the shark as it swims closer. Can you see the line between its dark back and white belly?',
  scene:'A white shark glides through bright blue water, showing its pale belly and darker back.',
  lab:['How can two colors hide a shark?','From above, a dark back blends into deep water. From below, a pale belly blends into the bright surface. Scientists call this trick countershading.'],
  quiz:['Which side blends in with the bright surface?','The white belly','The dark back','The tip of the nose','Imagine looking up toward the sun from underwater.','From below, a white belly is hard to spot against sunlight.'],
  extra:['Is a shark a fish?','Yes! A shark breathes through gills. Look behind its head for five narrow openings on each side.'],
  try:'Draw a fish on paper. Color the top dark and leave the bottom white. Try hiding each half against light and dark paper.',
  sources:[['Florida Museum','https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/white-shark/'],['Monterey Bay Aquarium','https://www.montereybayaquarium.org/animals-the-ocean/ecosystems/open-ocean']],
  clip:['Cage diving with great white sharks.webm','Michael Pritchett','CC BY 3.0']
},
{
  id:'frog', name:'Blue Poison Dart Frog', group:'Land', kind:'Amphibian', place:'Suriname, South America',
  hook:'A tiny rainforest frog with a bright blue warning!',
  clue:'I start out as a tadpole, then turn bright blue with black spots.',
  facts:[
    ['A tiny jewel','An adult can fit on a grown-up’s thumb. Its blue skin has dark spots and patches.'],
    ['A ride to the pool','After the eggs hatch, a parent carries the tadpoles to little pools of water where they can grow.'],
    ['A frog on foot','These frogs spend much of their time among fallen leaves. Their toes have no webbing and they are poor swimmers.']
  ],
  watch:'Look for two frogs on the leaves. How are their patterns of dark spots different?',
  scene:'Small blue frogs with black markings sit on broad leaves. One hops away.',
  lab:['Why wear such bright colors?','Bright skin can warn a hungry animal that a frog tastes bad or is poisonous. A predator that learns the color signal might leave the next blue frog alone.'],
  quiz:['What message can that blue skin send?','Stay away!','Follow me!','Time for bed!','Think about a predator looking for a snack.','Bright colors can warn predators to leave the frog alone.'],
  extra:['What is for lunch?','Blue poison dart frogs hunt tiny animals among the leaves, including mites, termites and little beetles.'],
  try:'Draw a tiny frog with the brightest colors you can find. Can someone spot it from across the room?',
  sources:[['National Aquarium',aquarium+'blue-poison-dart-frog']],
  clip:['Blue-poison-frog-720p.webm','Andrew Lih (Fuzheado)','CC BY-SA 3.0']
},
{
  id:'shrimp', name:'Peacock Mantis Shrimp', group:'Ocean', kind:'Crustacean', place:'Indian and Pacific Oceans',
  hook:'Rainbow colors and two eyes that look different ways!',
  clue:'I live on a reef and can point my two eyes in different directions.',
  facts:[
    ['Two views at once','A peacock mantis shrimp can move one eye without moving the other. Both eyes sit on little stalks.'],
    ['Faster than a blink','Its folded front limbs spring out so quickly that they can crack the shell of a snail.'],
    ['Rainbow armor','Its hard outer shell has patches of red, blue, green and orange. Look for spots on the forearms.']
  ],
  watch:'Keep your eyes on the two stalks. Do the eyes always turn together?',
  scene:'A brightly colored mantis shrimp peers out from a rocky crevice, turning its eyes independently.',
  lab:['What is inside those eyes?','Light hits tiny sensors called photoreceptors. Humans usually have three types for color. A mantis shrimp has many more kinds of light sensors. Some even pick up ultraviolet light that we cannot see.'],
  quiz:['How can the shrimp look two ways at once?','Its eyes move separately','Its tail has a mirror','It has four heads','Watch those eye stalks.','Each eye can turn on its own stalk.'],
  extra:['How big is this little animal?','Many are about as long as a crayon. A large one can be nearly as long as a new pencil.'],
  try:'Point your index fingers in two different directions. Pretend each fingertip is an eye. What would each one see?',
  sources:[['National Aquarium',aquarium+'peacock-mantis-shrimp']],
  clip:['Peacock mantis shrimp (Odontodactylus scyllarus).webm','jeff~','CC BY 2.0']
},
{
  id:'croc', name:'Saltwater Crocodile', group:'Freshwater', kind:'Reptile', place:'Asia and northern Australia',
  hook:'The biggest living reptile can float like a log!',
  clue:'I have scaly armor and a long snout. I swim in rivers and the sea.',
  facts:[
    ['A giant in the river','The saltwater crocodile is the largest living reptile. A big male can be longer than a car.'],
    ['Two kinds of water','Despite its name, this crocodile can live in fresh water too. It can travel along the coast from one river to another.'],
    ['A toothy grin','Look at a crocodile with its mouth closed. A big tooth from the lower jaw sticks up on each side.']
  ],
  watch:'Look at the closed jaws. Can you spot a bottom tooth pointing up?',
  scene:'A saltwater crocodile rests beside a tree. Several teeth show even with its mouth shut.',
  lab:['How does a crocodile hide in water?','Its eyes and nostrils sit high on its head. With just the top of its head above water, it can see and breathe while most of its body stays hidden.'],
  quiz:['Where are its eyes and nostrils?','High on its head','Under its chin','Beside its front feet','Which part would peek out above the water?','They sit on top so it can watch and breathe while floating.'],
  extra:['What pushes it through water?','Its strong tail sweeps from side to side. The crocodile can tuck its legs in close as it swims.'],
  try:'Draw a crocodile. Slide blue paper up from below until just the eyes and nostrils peek out. How much can you hide?',
  sources:[['San Diego Zoo',zoo+'crocodilian']],
  clip:['Feeding a saltwater crocodile (Crocodylus porosus).webm','Fernanda','CC BY 3.0']
},
{
  id:'dragon', name:'Komodo Dragon', group:'Land', kind:'Reptile', place:'Indonesia',
  hook:'A real dragon that sniffs with its tongue!',
  clue:'I am the largest living lizard. My name sounds like a creature from a fairy tale.',
  facts:[
    ['A real giant','The Komodo dragon is the biggest lizard alive. A large one can stretch about as long as a small car.'],
    ['Up in the trees','Young dragons can climb trees. The branches help them stay out of reach of much bigger dragons.'],
    ['A fork in the air','The long yellow tongue splits into two tips. A dragon flicks it out to collect tiny scent particles.']
  ],
  watch:'Watch the dragon turn. How does its long tail move as its feet step forward?',
  scene:'A Komodo dragon walks and turns. Its feet push out to the sides and its tail bends behind it.',
  lab:['How can a tongue help it smell?','The tongue picks up tiny bits of scent. When it slides back in, it carries them to a special scent detector in the roof of the mouth. The two tips help it tell which way to go.'],
  quiz:['What collects scent particles in the air?','Its forked tongue','Its long tail','Its claws','Look for something yellow with two tips.','The tongue carries the particles to a scent detector in its mouth.'],
  extra:['Where do baby dragons come from?','They hatch from eggs about the size of a grapefruit. A baby can be about as long as a school ruler.'],
  try:'Draw a trail of dots with more dots at one end. Imagine each dot is a scent particle. Which way would a hungry dragon go?',
  sources:[['San Diego Zoo',zoo+'komodo-dragon']],
  clip:['Komodo Dragon.webm','Joseolgon','CC BY-SA 3.0']
},
{
  id:'squid', name:'Giant Squid', group:'Ocean', kind:'Mollusk', place:'Deep ocean',
  hook:'Dinner-plate eyes in the dark depths of the sea!',
  clue:'I live in the deep and have eight arms plus two long feeding tentacles.',
  facts:[
    ['Eyes like dinner plates','A giant squid’s eyes can grow as wide as dinner plates. They help it see in the dark ocean.'],
    ['Eight plus two','It has eight arms and two extra-long feeding tentacles. The tentacles grab food and the arms bring it to the mouth.'],
    ['Jet power','A squid can take in water and shoot it out through a tube called a funnel. The water pushes the squid the other way.']
  ],
  watch:'Meet a smaller relative, the bigfin reef squid. Can you spot its eye near the base of the arms?',
  scene:'Pale bigfin reef squid glide through the water. The camera shows a large round eye beside the arms.',
  lab:['Why have such giant eyes?','Big eyes can gather more light. Deep in the ocean, some animals make their own faint glow. Even a tiny flash might give away a moving animal.'],
  quiz:['How many extra-long feeding tentacles does it have?','Two','Eight','Twelve','It has eight arms and ten limbs in all.','Two feeding tentacles reach far beyond its eight arms.'],
  extra:['What shape is its brain?','Part of its brain forms a ring like a doughnut. The tube that carries food to the stomach passes right through the hole.'],
  try:'Spread out all ten fingers. Wiggle just your two thumbs as the feeding tentacles. How many fingers are left for arms?',
  sources:[['Smithsonian Ocean','https://ocean.si.edu/ocean-life/invertebrates/giant-squid']],
  clip:['Sepioteuthis lessoniana 2010.ogv','Nesnad','CC BY-SA 3.0']
}
]
