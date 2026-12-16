// Grade reference ranges from Scholastic's Reading Levels Resource Chart and
// https://hub.lexile.com/lexile-quantile-measures-supporting-student-college-and-career-readiness/
// These guide selection. The passages have no measured Lexile scores.
const readingRanges = ['BR40L–230L','190L–530L','420L–650L','520L–820L','740L–940L',
  '830L–1010L','925L–1070L','970L–1120L','1010L–1185L']
const defaultGrade = 3

// Each entry has a short sentence, a second detail, a comprehension prompt,
// a science explanation, and a reasoning prompt. Keep the original at grade 3.
function passage(original, row, grade=state.readingGrade){
  if(!row || grade===defaultGrade) return original
  const [start,detail,check,science,reason]=row
  switch(grade){
    case 0:return start
    case 1:return start+' '+detail
    case 2:return start+' '+detail+' '+check
    case 4:return original+' '+check
    case 5:return science
    case 6:return science+' '+check
    case 7:return original+' '+reason
    case 8:return science+' '+reason
    default:return original
  }
}

function readingText(a,key){
  const rows=readings[a.id]
  if(key==='hook') return passage(a.hook,rows?.[0])
  if(a.story) return passage(a.story[key],rows?.[key]).trimEnd()
  const pair=[...a.facts,a.lab,a.extra][key]
  return passage(pair[1],rows?.[Number(key)+1])
}

// Update text in place so changing grades doesn't restart a video, lose
// a quiz answer, collapse an open explanation or repeat a badge celebration.
function readingParagraph(a,key){
  return '<p data-reader="'+a.id+'" data-passage="'+key+'">'+readingText(a,key)+'</p>'
}
function refreshReading(){
  for(const node of main.querySelectorAll('[data-reader]')){
    const {reader,passage}=node.dataset
    node.textContent=readingText(byId(reader)||rescues.find(r=>r.id===reader),passage)
  }
}

// Animal rows follow the order intro, facts 1–3, science lab, extra.
const readings = {
  octopus:[
    ['I have eight arms!','I can taste with them.','Can you count the arms?','An octopus can taste food with the suckers on its eight arms.','How could a sense of taste help an arm search a dark crack?'],
    ['I have three hearts.','Two send blood to my gills.','Where do two hearts send blood?','Two hearts pump blood through the gills, where it picks up oxygen. A third heart sends that oxygen-rich blood through the rest of the body.','Trace the path of oxygen from the water to the tip of an arm. Which hearts help at each stage?'],
    ['My suckers can taste food.','They are little cups on my arms.','Where are the suckers?','Rows of suckers line each arm. As a sucker grips an object, it can also detect chemicals on the surface, giving the octopus a taste of what it touches.','Imagine two objects that feel alike but taste different. How could you tell which sense the octopus used?'],
    ['I can look like a rock.','I can make my skin bumpy.','What would help you hide?','By changing both the color and the texture of its skin, an octopus can camouflage itself against the rough rocks on the sea floor.','If the color matched perfectly, how might shadows still reveal a smooth body on a bumpy rock?'],
    ['Copper helps turn my blood blue.','My blood carries oxygen.','What color is your blood?','A protein in octopus blood contains copper and turns blue when it binds oxygen. In our blood, an iron-containing protein transports oxygen.','Which two features would you compare to explain why these proteins do the same job but look different?'],
    ['I have no bones.','My hard beak must fit first.','Could I fit in a small gap?','A flexible body lets an octopus squeeze through narrow openings. Its rigid beak usually sets the limit on how small an opening it can use.','Which measurement would help you predict whether an octopus could slip through a particular opening?']
  ],
  cheetah:[
    ['I run fast!','My tail helps me turn.','Can you spot my tail?','A cheetah swings its tail to balance during a high-speed turn.','How might a sharp bend change a sprint?'],
    ['I am the fastest on land.','I run fast for a short time.','Would I win a short race?','The cheetah reaches the highest running speed of any land animal, but it can sustain that pace only in brief sprints.','Why might a short race and a long race produce different winners?'],
    ['My claws grip the ground.','They stick out a bit.','What helps your shoes grip?','Even at rest, the tips of a cheetah’s claws protrude slightly. Like spikes on running shoes, they give the cat traction as it accelerates.','How would you compare traction on two surfaces while keeping the shape of the claws the same?'],
    ['My tail helps me turn.','I swing it to keep my balance.','What do you use to balance?','A cheetah shifts its long tail as it changes direction. This counterbalance helps it stay upright while its feet push against the ground.','Compare the tail with the outstretched arms of someone walking on a narrow beam. What do both movements accomplish?'],
    ['My back can bend.','It helps me take big steps.','Can you bend like a cat?','A flexible spine lengthens each stride. As the back curves, the hind feet swing forward. As it straightens, the front legs extend farther ahead.','How would two runners cover different distances in ten strides if each took the same number of seconds?'],
    ['I chirp and purr.','A mom can call her cubs.','What else can chirp?','A cheetah can purr and also produce a high, birdlike chirp that a mother uses to call her cubs.','How could observations of the cubs help you figure out what a particular call means?']
  ],
  axolotl:[
    ['Look at my gills!','They look like soft pink fans.','Can you find them?','This salamander usually keeps its feathery gills into adulthood.','What can the shape of a gill tell us about its job?'],
    ['I can grow a new leg.','I can grow new toes, too.','What grows back on you?','An axolotl can replace a lost limb, rebuilding the leg all the way to the toes. Scientists call this process regeneration.','How would you distinguish regeneration from a wound that simply closed over?'],
    ['I keep my gills.','They help me breathe in water.','Where are my gills?','Unlike many salamanders that lose their external gills as they mature, an axolotl usually retains these structures throughout its adult life.','What evidence besides gills would you need to decide whether a salamander is an adult?'],
    ['I can be dark.','Spots help me hide in the mud.','Which color is hard to see in mud?','While many pet axolotls appear pale pink, the dark, speckled skin of most wild axolotls provides camouflage against the canal bottom.','How could you test camouflage with paper models while controlling for the shape of each model?'],
    ['My gills help me breathe.','They take in oxygen from water.','What touches the gills?','Fine threads branching from the gills increase the surface area in contact with water. Oxygen moves across those surfaces into the blood.','Two gills are equally long, but one has twice as many threads. How might their ability to exchange oxygen differ?'],
    ['Say my name!','Try “ACK-suh-LOT-uhl.”','Can you clap each part?','The word axolotl comes from Nahuatl, a language spoken in Mexico. Try dividing the pronunciation into four syllables, ACK-suh-LOT-uhl.','How could you show a reader which syllable to emphasize?']
  ],
  cobra:[
    ['My hood opens wide.','It looks like a fan.','Can you see it?','A king cobra spreads its neck ribs to open a hood of skin.','How could a snake change its outline without growing?'],
    ['I am a very long snake.','I can be longer than three grown-ups in a row.','How would you measure me?','A king cobra can exceed the combined height of three adults. It is the longest of the venomous snakes.','Why would measurements in meters give a more consistent comparison than counting people?'],
    ['Mom makes a nest.','She pushes leaves into a pile for her eggs.','What goes in the nest?','A female king cobra gathers leaves into a nest for her eggs by pushing the material together with her long body.','How might the shape of a snake’s body help it gather leaves without limbs?'],
    ['I eat snakes.','I may eat other cobras, too.','What is on my menu?','Other snakes account for most of a king cobra’s diet, and its prey can include other species of cobra.','How might the number of other snakes in a forest affect a king cobra’s food supply?'],
    ['Ribs hold my hood up.','They spread out in my neck.','What opens like a fan?','When the cobra feels threatened, muscles lift the elongated ribs in its neck. As the ribs spread, the skin stretches into a hood that makes the snake appear larger.','How could you model the role of ribs and skin with a folding fan?'],
    ['Old leaves get warm.','They help warm the eggs.','What keeps the eggs warm?','As the leaves in a cobra’s nest decompose, they release heat that can warm the eggs, much like the material in a compost pile.','How could you compare a pile of fresh leaves with a decomposing pile of the same size?']
  ],
  shark:[
    ['My belly is white.','My back is dark.','Can you see both colors?','A great white shark’s coloring helps it blend in from two directions.','Why would your view of a shark depend on your depth?'],
    ['My insides have bendy parts.','They bend like the tip of your nose.','Can your nose bend a bit?','Cartilage, the flexible tissue at the tip of your nose, forms a shark’s skeleton in place of bone.','How could you compare flexibility in two materials while keeping their thickness the same?'],
    ['I have rows of teeth.','If one falls out, a new one moves up.','What fills the gap?','Several rows of teeth line a great white’s jaws. When a front tooth falls out, a replacement from a row behind it can move forward.','How does the arrangement of the rows help the shark keep a working set of teeth?'],
    ['My back is gray.','My belly is white.','Which side is dark?','Despite its name, a great white shark has a gray upper surface. Its pale coloring is concentrated on the underside.','Which view of the shark would make its common name seem most accurate?'],
    ['My white belly blends in.','It looks like the light above me.','Which side faces the light above?','Countershading conceals a shark from two viewpoints. Its back blends with deep water when seen from above, while its belly matches the bright surface when seen from below.','Predict what would happen to visibility from each direction if the colors were reversed.'],
    ['I am a fish with gills.','I have five gill slits on each side.','How many gill slits are on one side?','A great white is a fish that uses gills to obtain oxygen from water. Five narrow gill openings appear behind the head on each side of the body.','How many openings would a complete diagram show, and why might a side view show fewer?']
  ],
  frog:[
    ['I am bright blue.','My color says “Stay away!”','Can you see my spots?','A vivid blue pattern warns predators to keep their distance.','Why might standing out be safer than hiding?'],
    ['I am small.','I can fit on a big thumb.','Can you see my spots?','An adult can fit on a person’s thumb, yet its vivid blue skin and dark markings make it easy to recognize.','What object could you put beside a photo to show the frog’s actual size?'],
    ['A parent carries the tadpoles.','They go to a pool to grow.','Where does the ride end?','After the eggs hatch, a parent transfers the tadpoles to small pools of water where they can develop.','What might happen if a pool dried up before the tadpoles finished growing?'],
    ['I walk on leaves.','I do not swim well.','Where would you look?','These frogs spend much of their time in leaf litter. Their toes lack webbing, and they are poor swimmers.','How might webbed toes change the amount of water a foot could push?'],
    ['Blue can mean “Stay back!”','A frog may taste bad.','What does blue tell a hungry animal?','A bright color can signal that an animal tastes unpleasant or contains poison. A predator that learns this association may avoid other frogs with similar colors.','How could one unpleasant meal protect several other blue frogs?'],
    ['I eat tiny bugs.','I find them in leaves.','Where is my food?','Among fallen leaves, a blue poison dart frog finds small prey such as mites, termites and beetles.','How might removing fallen leaves change the frog’s food supply?']
  ],
  shrimp:[
    ['My eyes can turn.','Each one can look a different way.','Can your eyes do that?','A mantis shrimp can rotate its two eyes independently.','How much of its surroundings could it watch at once?'],
    ['Each eye can turn on its own.','My eyes sit on stalks.','Can you find both stalks?','Each eye sits on a movable stalk, allowing one eye to track an object while the other faces a different direction.','How would you demonstrate independent eye movement in a video?'],
    ['I can crack a shell.','My front limbs move fast.','What has a shell?','Folded front limbs extend rapidly enough to crack a snail’s protective shell.','Why might a slow-motion recording reveal more than a series of still photos?'],
    ['My shell has many colors.','Look for red and green.','What other colors can you see?','A hard outer covering displays patches of red, blue, green and orange, with spots along the forearms.','How would you describe the pattern to someone who could only see shades of gray?'],
    ['My eyes see light.','I see light you cannot see.','What do you use to see?','Light-sensitive cells called photoreceptors respond to different kinds of light. Mantis shrimp have more types than humans, including receptors for ultraviolet light.','Why might a photograph made for human eyes leave out part of what a shrimp detects?'],
    ['I can be as long as a crayon.','Some grow as long as a pencil.','Which is longer?','Many individuals reach the length of a crayon, while a large one can approach the length of a new pencil.','Why would a ruler be more useful than a used pencil for tracking growth?']
  ],
  croc:[
    ['I can look like a log.','My eyes peek out.','Can you spot them?','A floating crocodile can keep most of its enormous body underwater.','What must stay above the surface when it takes a breath?'],
    ['I can be huge.','I can grow longer than a car.','What else is that long?','The saltwater crocodile is the largest living reptile. An exceptionally large male can exceed the length of a car.','Why would an unusually large male be a poor guide to the size of a typical crocodile?'],
    ['I swim in the sea.','I swim in rivers, too.','Where can I swim?','Saltwater crocodiles tolerate both salt water and fresh water, so a stretch of coastline can connect two river habitats.','How could a map of the coast help you predict a route between rivers?'],
    ['My teeth peek out.','A big one sticks up on each side.','Can you find one?','Even when the jaws close, a large lower tooth remains visible on each side of the crocodile’s mouth.','Which camera angle would best reveal whether both sides look alike?'],
    ['My eyes and nose sit up high.','I can hide and still breathe.','What sticks out of the water?','The eyes and nostrils sit near the top of the skull. This arrangement lets the crocodile observe its surroundings and breathe while nearly submerged.','How much more of the animal would be visible if its nostrils were under its chin?'],
    ['My tail helps me swim.','It moves from side to side.','Which way does it move?','A strong tail sweeps from side to side to propel the crocodile while it holds its legs close to its body.','How could you use a video to distinguish the role of the legs from that of the tail?']
  ],
  dragon:[
    ['I am a big lizard.','My tongue helps me smell.','Can you see two tips?','A Komodo dragon samples scents with a forked tongue.','Why might two tips be better than one for following a scent?'],
    ['I am the biggest lizard.','I can be as long as a small car.','How big is that?','The Komodo dragon is the largest living lizard, with some adults reaching the length of a small car.','How would you measure a curved animal fairly against a straight object?'],
    ['Young dragons climb trees.','They can hide from big dragons.','Where could a young one hide?','Climbing lets young dragons reach branches that keep them beyond the reach of much larger dragons.','How could the loss of trees affect young dragons differently from adults?'],
    ['My tongue has two tips.','They pick up smells.','How many tips do you see?','A forked yellow tongue flicks outward to collect tiny scent particles from the surroundings.','How could the positions of the tips help the animal compare two locations?'],
    ['My tongue picks up smells.','It brings them into my mouth.','What picks up the smell?','The tongue delivers scent particles to a detector in the roof of the mouth. Comparing the samples from its two tips helps the dragon locate the source.','What would similar samples from both tips tell you about the direction of the source?'],
    ['I hatch from an egg.','A baby can be as long as a ruler.','How long is your ruler?','A hatchling can measure about the length of a school ruler, even though the egg is only about the size of a grapefruit.','How might a long animal fit into a much shorter egg?']
  ],
  squid:[
    ['I have big eyes.','They help me see in the dark sea.','What can you see at night?','Enormous eyes collect scarce light deep in the ocean.','How could a faint flash reveal a moving animal?'],
    ['My eyes can be huge.','They can be as wide as plates.','How wide is your plate?','Eyes as wide as dinner plates help a giant squid detect light in the dim ocean depths.','How would you compare the area of two eyes if one were twice as wide?'],
    ['I have two long tentacles.','I have eight arms, too.','How many long tentacles do I have?','Two elongated feeding tentacles capture prey, while eight shorter arms transfer it to the mouth.','How could you identify an arm and a tentacle by watching their different roles?'],
    ['I push water out.','I go the other way.','Which way do I go?','A squid draws in water and forces it out through a tube called a funnel. This jet propels the squid in the opposite direction.','How could changing the direction of the funnel change the path of the squid?'],
    ['Big eyes catch more light.','Some sea animals glow.','What can glow in the dark?','Large eyes collect more light, making it easier to detect the faint glow that some deep-sea organisms produce.','Why might detecting a brief flash matter even if the squid cannot see the animal clearly?'],
    ['Food goes through a ring.','The ring is part of my brain!','What passes through the ring?','Part of the brain forms a ring around the tube that carries food toward the stomach.','How would you draw this arrangement so the path of the food stays clear?']
  ],
  arctic:[
    ['I have warm paws.','Fur grows under them.','Can you see my furry feet?','An Arctic fox grows insulating fur even on its paw pads.','What clues might its tracks leave in snow?'],
    ['Fur grows under my paws.','It keeps my feet warm.','What keeps your feet warm?','In winter, thick fur insulates the soles of the fox’s paws and can blur the edges of its tracks in snow.','How could you tell whether fuzzy tracks came from furry paws or from melting snow?'],
    ['My coat can turn white.','In summer it may be brown.','Which color matches snow?','Many Arctic foxes replace a brown or gray summer coat with a white winter coat as the seasons change.','What could happen to camouflage if snow arrived later than the white coat?'],
    ['I hide food.','I can eat it later.','Why save a snack?','Storing surplus food gives a fox a reserve for times when fresh prey is scarce.','What factors would make one hiding place better than another?'],
    ['White fur hides me in snow.','It helps me get near food.','Where is white hard to see?','A white coat provides camouflage against snow, making it harder for prey to detect an approaching fox.','How could a dark patch of ground change which fox is easiest to see?'],
    ['Some foxes stay dark.','We call them blue foxes.','Are all foxes white in winter?','Some Arctic foxes retain dark fur throughout the winter. These individuals are known as blue foxes.','Why would a single winter photograph be insufficient to describe the whole species?']
  ],
  bison:[
    ['I can jump high!','I can jump about six feet.','How high can you jump?','A bison can clear a height of about six feet in a leap.','How would you estimate that height from a photo?'],
    ['I can jump about six feet up.','That is as tall as a tall adult.','What else is that tall?','Despite its massive build, an American bison can leap about six feet vertically, roughly the height of a tall adult.','Why would the highest point of its head give a misleading estimate of the height it cleared?'],
    ['I eat grass.','I graze for hours.','What do I eat?','Bison are grazers that spend hours cropping grasses and other low-growing plants.','How might a deep layer of snow affect the time needed to find food?'],
    ['I swing my head.','I push snow off the grass.','What is under the snow?','A bison sweeps its heavy head from side to side, clearing snow and exposing the vegetation underneath.','How might the depth of the snow change the effort needed for each meal?'],
    ['Strong muscles move my head.','They pull on bones in my back.','What helps move a heavy head?','Tall projections from the backbone provide attachment points for powerful muscles that support and move the head.','How does the shape of the backbone help explain the hump above the shoulders?'],
    ['I grow horns.','Moms and dads have them.','Who has horns?','Both male and female bison develop horns, so the presence of horns alone cannot distinguish the two.','What additional observations would you need before making a prediction?']
  ],
  capy:[
    ['I can hide in water.','I can stay under for up to five minutes.','Where would you look?','The largest rodent can disappear underwater for up to five minutes.','What helps it stay hidden when it comes up for air?'],
    ['I am a big rodent.','Mice are rodents, too.','Which is bigger?','Capybaras are the largest living rodents, a group that also includes mice and squirrels.','Why is size alone a poor way to decide whether an animal is a rodent?'],
    ['Skin joins my toes.','It helps me swim.','What joins my toes?','Partial webbing between the toes increases the surface that pushes against water during each paddle stroke.','How could you compare two model feet to isolate the effect of webbing?'],
    ['I can dive to hide.','I can stay down for up to five minutes.','How long can I hide underwater?','A capybara can avoid detection by remaining submerged for as long as five minutes.','Why might the longest recorded dive differ from the length of a typical dive?'],
    ['My nose is up high.','I can breathe while my body hides.','What stays above water?','The eyes, ears and nostrils sit near the top of the head, allowing a nearly submerged capybara to see, hear and breathe.','Which senses could still work above water if only the upper part of the head emerged?'],
    ['I live with friends.','I can bark to warn them.','What sound warns the group?','Capybaras often live in groups. A warning bark from one individual can send the others running for water.','How could a warning call benefit an animal facing away from danger?']
  ],
  jaguar:[
    ['I have spots.','Some spots have dots inside!','Can you find one?','A jaguar’s coat can have spots inside dark rings called rosettes.','How could a bold pattern help a cat disappear?'],
    ['A rosette is a dark ring.','It can have a dot inside.','Can you find a dot inside?','A rosette is a ring of dark markings on the coat. Many jaguar rosettes contain a smaller black spot.','How would you distinguish a rosette from a single solid spot in a photograph?'],
    ['I can swim.','I can catch fish, too.','What can I catch in a river?','Jaguars are powerful swimmers capable of crossing rivers and capturing fish.','How could swimming change the amount of habitat a jaguar can reach?'],
    ['My spots help me hide.','They look like patches of shade.','Where could I hide?','Sunlight filtering through rainforest leaves creates a patchwork of light and shadow that resembles the markings on a jaguar.','How would a change in the amount of overhead foliage affect this camouflage?'],
    ['Spots hide my shape.','Dark spots look like shadows.','Can you trace my edge?','When the dark edges of a rosette align with nearby shadows, the boundary between the jaguar and its surroundings becomes difficult to detect.','What would happen if the jaguar moved while the shadows stayed still?'],
    ['Dark cats have spots, too.','The rings can be hard to see.','Where would you look for spots?','Even a black jaguar has rosettes, although extra pigment reduces the contrast between the pattern and the surrounding coat.','Why might the same pattern appear more clearly under different lighting?']
  ],
  puffin:[
    ['I fly and swim.','I use my wings for both.','Can you flap like me?','A diving puffin beats its wings to chase fish underwater.','How can one pair of wings work in air and water?'],
    ['I swim with my wings.','I flap them to chase fish.','What helps me swim?','An Atlantic puffin generates movement by beating its short wings against air in flight and against water during a dive.','How could you compare the wingbeats in flight and underwater using two recordings?'],
    ['I dive deep.','I can dive about 200 feet.','How deep can I go?','An Atlantic puffin can descend about 200 feet, a distance comparable to five school buses lined up end to end.','Using that comparison, how long would you estimate each bus to be?'],
    ['I dig a nest.','We lay one egg most of the time.','Where is the egg?','A puffin pair often excavates a burrow in a grassy slope near the sea and usually lays a single egg there.','What might a tunnel provide that an exposed nest would lack?'],
    ['My feet help me turn.','My wings push me along.','What helps me steer?','While the wings provide propulsion underwater, the puffin adjusts its webbed feet like a rudder to change direction.','How might the path of a diving puffin change if it kept both feet fixed?'],
    ['I bring fish home.','I can hold many in my bill.','What is in my bill?','A puffin can carry several small fish crosswise in its bill during a single return trip to the nest.','How would carrying multiple fish affect the number of trips needed to deliver a meal?']
  ],
  hedgehog:[
    ['I roll up tight.','My back is full of spikes.','What shape do I make?','A hedgehog curls into a ball with its spines facing outward.','Which parts need the most protection?'],
    ['My back is prickly.','My belly has soft fur.','Which side is soft?','Thousands of stiff spines cover a hedgehog’s back, while softer fur covers its underside.','Why would the direction a hedgehog faces matter when it encounters danger?'],
    ['I wake up at dusk.','I look for food at night.','When do I eat?','Hedgehogs often become active around sunset and spend the night searching for food.','Why might a daytime survey underestimate the number of hedgehogs in a garden?'],
    ['I eat bugs and worms.','I find them under leaves.','Where is my food?','Leaf litter shelters beetles, caterpillars and worms, making it a useful hunting ground for a hedgehog.','What change might you predict if every fallen leaf were cleared away?'],
    ['I roll into a ball.','My soft belly stays inside.','What points out?','Curling tightly draws the head, feet and soft underside inward, leaving a protective layer of spines pointing outward in every direction.','Why is a ball a useful shape when a threat could come from any direction?'],
    ['I rest in a nest of leaves.','I slow down to save energy.','What makes a cozy nest?','During hibernation, a hedgehog slows its body processes to conserve energy, often sheltering in a nest of dry leaves.','How might saving energy help when winter food is scarce?']
  ],
  fennec:[
    ['My ears are big.','They help me stay cool.','How big are your ears?','Large ears help a desert fox detect prey and release heat.','How can one structure serve two functions?'],
    ['I hear tiny sounds.','I hear things move under sand.','What could I hear?','A fennec can detect the faint sounds of prey moving beneath the sand, even when the prey is hidden from view.','Which observation could show that the fox detected movement before it saw the animal?'],
    ['My feet have fur.','It helps on hot sand.','What protects your feet?','Fur covering the soles of the paws provides a barrier between the fox’s feet and hot desert sand.','How might similar fur help a fox that lives on snow?'],
    ['I dig a den.','I rest there on hot days.','Where is my den?','A fennec excavates a shelter in the sand and retreats underground during the hottest hours of the day.','What temperatures would you measure to test how well a den shelters the fox from heat?'],
    ['My ears hear and let heat out.','They help me stay cool.','How do ears help on a hot day?','Blood circulates through small vessels in the broad ears. When the surrounding air is cooler than the blood, heat escapes across the ear surface.','How would the rate of cooling change as the air temperature approached the temperature of the blood?'],
    ['I go out at night.','The air cools after dark.','When do I go out?','A fennec is mainly nocturnal, becoming active after the heat of the desert day subsides.','How do the timing of activity and the use of a den work together?']
  ],
  giraffe:[
    ['My neck is long.','It has seven bones.','How many do you have?','Giraffes and humans both have seven bones in the neck.','How can the same number of bones produce such different necks?'],
    ['I have seven neck bones.','You do, too!','Can you count to seven?','Like a human, a giraffe has seven neck vertebrae. Each individual vertebra is much longer in the giraffe.','If both necks have seven vertebrae, what measurement would explain their difference in length?'],
    ['I eat leaves.','My tongue wraps around twigs.','What helps me pull leaves off?','A giraffe curls its long tongue around leafy twigs and draws the foliage into its mouth.','How might a flexible tongue help the giraffe select leaves on a crowded branch?'],
    ['My spots are my own.','No two coats look quite the same.','Can you find two shapes?','Each giraffe has a distinctive arrangement of patches that researchers can use to identify individuals.','How could researchers avoid counting the same animal twice in a photo survey?'],
    ['I spread my legs to drink.','That brings my head down.','Where is the water?','Spreading or bending the front legs lowers the shoulders, reducing the distance the giraffe’s mouth needs to reach to touch water.','Why can the same proportions that help a giraffe reach high leaves make drinking difficult?'],
    ['I have bumps made of bone.','Skin covers them.','Can you spot them?','The projections on a giraffe’s head are called ossicones. A layer of skin covers the bone inside each one.','Which parts could you identify from a photograph, and which would require other evidence?']
  ],
  ranger:[
    ['I climb trees.','My tail helps me balance.','Can you see the stripes?','A red panda balances on branches with a long, striped tail.','How could shifting a tail help on a narrow branch?'],
    ['My tail helps me balance.','I hold it out behind me.','What helps you balance?','A red panda extends its striped tail behind its body to maintain balance while moving along branches.','How might the position of the tail change when the panda turns?'],
    ['I eat leaves.','I like bamboo best.','What plant do I eat most?','Bamboo leaves make up most of the red panda’s diet, and gathering and eating them occupies much of its day.','What might happen to the time spent searching if bamboo plants grew farther apart?'],
    ['I climb down head first.','My back feet can turn.','Which way is my head?','Flexible ankles let the red panda rotate its hind feet and descend a tree headfirst.','How could rotating the hind feet help the panda keep its grip during a descent?'],
    ['My wrist helps me hold food.','A bone works like a thumb.','What do you use to hold food?','A projecting wrist bone functions like a thumb. The red panda presses bamboo against it to keep a stem steady while eating.','How could you model this grip with a pencil and a small block?'],
    ['My tail keeps me warm.','I tuck my nose under it.','What covers my nose?','A resting red panda can curl up and cover its nose with its thick tail to conserve warmth.','How does the function of the tail change when the animal stops climbing?']
  ],
  snow:[
    ['My tail keeps me warm.','It is like a thick scarf.','What keeps you warm?','A snow leopard can wrap its thick tail around its face for insulation.','What else might a long tail do on a mountain ledge?'],
    ['I curl up tight.','I wrap my tail around my face.','What keeps my face warm?','When a snow leopard rests in the cold, it curls up and uses its thick tail as an insulating layer around its face.','How might curling up and covering its face work together to reduce heat loss?'],
    ['My wide paws are like snowshoes.','They help me stay on top of snow.','What works like a snowshoe?','Broad, fur-covered paws distribute the cat’s weight across a larger area of snow, much like snowshoes.','How would the tracks differ if the cat had narrower paws but weighed the same?'],
    ['My fur is gray.','Dark spots help me hide on rocks.','Where can I hide?','Gray fur broken up by dark markings provides camouflage among the rocks of a mountain slope.','Which background would make this pattern stand out most, and why?'],
    ['Wide paws help me sink less.','They spread my weight out.','Would a small foot sink more?','Pressure decreases when the same weight acts over a larger area. A broad paw applies less pressure to each patch of snow, so it sinks less.','How could you demonstrate this relationship with a block and a tray of soft sand?'],
    ['My tail helps me balance.','I walk on thin ledges.','What helps me stay steady?','The snow leopard uses its long tail to maintain balance as it crosses narrow mountain ledges.','Why might losing balance on a steep slope be riskier than on level ground?']
  ],
  platypus:[
    ['I hatch from an egg.','I drink milk, too!','What do I drink?','This egg-laying mammal feeds milk to its young.','Which traits would help you classify a platypus?'],
    ['I hatch from an egg.','Mom makes milk for me.','Who makes my milk?','Although a baby platypus emerges from an egg, its mother produces milk to feed it, a characteristic of mammals.','Why would knowing only how this animal is born lead to an incomplete classification?'],
    ['I paddle with my front feet.','My back feet help me turn.','Which feet help me steer?','The webbed front feet propel the platypus through water, while the rear feet help control its direction.','Which movements would you compare in a video of straight swimming and turning?'],
    ['I shut my eyes to dive.','I move my bill from side to side.','What do I move?','A hunting platypus closes its eyes, ears and nostrils underwater, then sweeps its bill across the river bottom.','Which familiar ways of finding food are unavailable during this dive?'],
    ['My bill can feel a bug move.','It feels tiny electric signals as a bug moves.','What helps me find food?','Sensors in the bill detect faint electrical signals produced when the muscles of aquatic prey contract. This allows the platypus to hunt with its eyes closed.','Would you expect a moving insect or a motionless one to be easier to detect this way? Explain your prediction.'],
    ['I rest in a hole.','It is in the riverbank.','Where do I sleep?','A platypus shelters in a burrow excavated in the bank of a river.','How could a change in water level affect the entrance to a burrow?']
  ],
  wombat:[
    ['My poop has corners!','It looks like little blocks.','How many corners can you see?','Wombats leave cube-shaped droppings as scent signals.','How can a cube form inside a soft tube?'],
    ['My poop is like a box.','Its smell tells other wombats I was here.','What shape is it?','Bare-nosed wombats deposit cube-shaped droppings on logs and rocks, leaving scent signals that other wombats can detect.','How might the shape of a dropping affect whether it stays on top of a log?'],
    ['I dig a hole.','I rest in it by day.','When do I rest?','Strong paws and claws allow a wombat to excavate a burrow that provides shelter during daylight hours.','What traces might a digging wombat leave near the entrance?'],
    ['My pouch opens at the back.','It keeps dirt off my baby.','Which way does it open?','A female wombat’s pouch opens toward her hind feet, reducing the amount of loose soil that reaches the young animal as she digs.','How might a forward-facing pouch change the effect of digging?'],
    ['My gut makes the corners.','It squeezes more in some spots.','What makes the corners?','Different sections of the intestinal wall stretch by different amounts. As the contents dry, uneven compression helps form flat sides and corners.','What shape might you expect if every part of the wall stretched equally?'],
    ['I eat grass.','My teeth keep growing.','What do I chew?','Chewing tough vegetation gradually wears down the teeth. Continuous growth compensates for this wear.','What might happen if growth consistently exceeded the rate of wear?']
  ],
  emperor:[
    ['Dad holds an egg.','He keeps it warm on his feet.','Where is the egg?','An emperor penguin incubates an egg on his feet above the ice.','How does the egg stay warm in Antarctic winds?'],
    ['Dad keeps the egg on his feet.','Warm skin covers it.','What is under the egg?','A male emperor penguin balances an egg on his feet and covers it with a warm fold of skin during incubation.','How do the feet and the fold of skin protect the egg from different sources of heat loss?'],
    ['We stand close.','We take tiny steps together.','How do we stay warm?','Penguins form a dense huddle in cold weather. Small steps can travel through the group in a wave of movement.','How could a time-lapse recording help you track the effect of a single step?'],
    ['I swim to catch fish.','I flap my flippers like wings.','What helps me swim?','Although it cannot fly in air, an emperor penguin beats its stiff flippers like wings to propel itself underwater in pursuit of fish.','What similarities would you look for in videos of swimming penguins and flying birds?'],
    ['We block the wind.','The middle stays warm.','Where is it less windy?','Wind increases heat loss by carrying warm air away. Neighbors shelter a penguin at the center of a huddle from wind on all sides.','How would the position of a penguin in the group affect its exposure to wind?'],
    ['Mom gets food.','She brings it to the chick.','Who gets food at sea?','While the male incubates the egg, the female forages at sea and returns with food for the chick.','How does sharing these jobs allow the parents to meet two needs at once?']
  ],
  weddell:[
    ['I need air.','I keep a hole in the ice.','How can I get a breath?','This seal maintains a breathing hole by scraping ice with its teeth.','Why might an opening in the ice need constant attention?'],
    ['My teeth scrape ice.','That keeps my air hole open.','What keeps the hole open?','A Weddell seal wears away ice along the edge of a breathing hole with its teeth, preventing the opening from freezing shut.','What might happen if ice formed faster than the seal could remove it?'],
    ['Fat keeps me warm.','It is called blubber.','What keeps me warm?','A thick layer of fat beneath the skin, known as blubber, insulates the seal and slows the loss of body heat.','How could two model seals help you test the effect of insulation?'],
    ['I dive for fish.','I eat squid, too.','What do I eat?','A Weddell seal can spend many minutes beneath the ice while searching for fish and squid.','What must a seal account for when deciding how far to travel from an air hole?'],
    ['I breathe air.','I must come up for more.','Where can I get air?','The seal breathes air through its lungs and relies on oxygen stored in its blood and muscles while submerged. It must surface to replenish that supply.','Why can a large oxygen reserve extend a dive without eliminating the need to surface?'],
    ['I am born on ice.','Mom stays near a crack in the ice.','Where is the pup born?','Female Weddell seals give birth on sea ice, often near cracks that provide access to the water.','Why might the location of a crack matter to a mother with a young pup?']
  ],
  // Rescue stories keep their dated follow-ups separate. Prompts come at the end.
  duncan:[
    ['Duncan hurt his neck.','The little fox could not move.','','A neck injury left Duncan, a young gray fox, unable to move when he arrived at Wild Heart Ranch.',''],
    ['People helped him.','After months he could move in a pen.','','After months of care, Duncan regained enough movement to explore an outdoor enclosure where his carers could observe him.',''],
    ['He needed more practice to live alone.','He still had to get stronger.','Where did he practice?','Moving around the enclosure marked an important stage in his recovery, but the ranch said he still needed better mobility to survive independently.','What evidence would you need before concluding that Duncan could find food and escape danger on his own?']
  ],
  rosa:[
    ['Rosa was a tiny pup.','She was four weeks old when help came.','','Rescuers found Rosa in 1999 when she was just four weeks old and weighed about as much as a small bag of flour.',''],
    ['She grew up at an aquarium.','She became a foster mom.','','At Monterey Bay Aquarium, Rosa eventually became a foster mother to 15 young sea otters that arrived without their mothers.',''],
    ['She helped raise 15 pups.','Rosa lived to be 24.','How many pups did she help?','Over Rosa’s 24 years, her caretakers watched a rescued pup become an experienced caregiver for a new generation.','How did the impact of rescuing one animal extend to others in this story?']
  ],
  yatta:[
    ['Yatta lost her mom.','People heard the baby elephant call.','','In 1999, workers in Kenya heard a young elephant calling after losing her mother. They helped her cross a river to reach people who could care for her.',''],
    ['Yatta grew up and lived in the wild.','She took longer trips as she grew.','','Her keepers named her Yatta. As her excursions with other elephants grew longer, she became increasingly independent and was living in the wild by 2010.',''],
    ['She came back to visit.','She brought her baby, Yetu!','Who came with Yatta?','On a later visit to her former keepers, Yatta introduced a new member of her family, her own calf Yetu.','Which details show that Yatta could live independently even though she still visited her keepers?']
  ],
  ditto:[
    ['Ditto got help in June.','She was a sick pup.','','When Ditto arrived at The Marine Mammal Center on June 3, 2026, the young California sea lion weighed 16 kilograms, or about 35 pounds.',''],
    ['She needed food.','People cared for her all summer.','','The pup had been ill and had received too little food. Her rehabilitation continued throughout the summer.',''],
    ['She went back to sea in September.','Her team let her go at the shore.','What month did she go home?','On September 4, the team released Ditto into the Pacific Ocean at Chimney Rock in Point Reyes.','Which details establish the length of her stay, and what would you still need to know to describe her recovery afterward?']
  ]
}
