// These activities stay available for self-paced play, even after the week.
const weekTopics = ['Be a detective','Watch like a scientist','Try an experiment','Think like an engineer','Make a map','Sketch from memory','Teach someone']
const weekTasks = {
  octopus:[
    'Find a sucker smaller than the octopus’s eye. Now look for the tiniest sucker you can spot. Where on the arm did you find it?',
    'Play the clip twice. First follow one arm. Then watch the others. Do they all move together?',
    'Put a patterned sock on a plain surface, then on a pattern. Step back. Where is it easier to find? You just tested camouflage!',
    'Give your octopus a den. Build a tiny cave from blocks and see how many different shapes of soft fabric can fit through the door.',
    'Draw a rocky seabed with a den and a crab. Use a dotted line to show a route that keeps your octopus hidden.',
    'Draw an octopus without looking. Count the arms, then add three hearts. Point to two that pump blood to the gills.',
    'Introduce a toy octopus or your drawing. Explain how it could taste a snack before it reaches its mouth.'
  ],
  cheetah:[
    'Follow the dark marks from the corners of the eyes down to the mouth. What shape do they make?',
    'Pause Rozi at two points in her sprint. How does the gap between her front feet and back feet change?',
    'Try sliding a sock across a smooth table and then a towel. Which surface grips better? Think of the cheetah’s claws.',
    'Make a bendy paper strip for a backbone. Curve it, then flatten it. How far apart can you make the ends?',
    'Draw a sprint course with a long straight stretch and a sharp bend. Mark the place where a balancing tail would help most.',
    'Draw spots, tear marks and a long tail. Compare your drawing with the cheetah. Which detail did you remember best?',
    'Pretend you are announcing a race. Tell your audience how claws, a bendy back and a long tail help a cheetah run.'
  ],
  axolotl:[
    'Find the pink frills on each side of the head. Count the main branches. Are both sides alike?',
    'Watch the gills, then replay the clip and watch the feet. Can one part move while the other stays still?',
    'Trace your closed hand on paper. Then trace it with your fingers spread. Which outline gives your pencil a longer trip? Think about all the edges on a gill.',
    'Fold paper into a fan. How much paper can you fit into a small space? Now imagine packing lots of gill threads close together.',
    'Draw a canal for a wild axolotl. Give it dark mud and plants. Where could a speckled axolotl blend in?',
    'Draw an axolotl. Cover one leg with a scrap of paper, then draw a new one on the scrap. What do scientists call regrowing a leg?',
    'Teach someone to say “axolotl.” Then explain which feathery body parts it keeps even when it grows up.'
  ],
  cobra:[
    'Compare the width of the neck with the width of the head. Where does the hood start to get narrow again?',
    'Watch this other cobra near the leaves. How much of its body stays on the ground when its head is raised?',
    'Hold a sheet of paper facing you. Turn it sideways. Which view looks larger? Now picture a cobra opening its hood.',
    'Make a nest from strips of scrap paper. Can you build up the sides using only the backs of your hands?',
    'Draw a forest floor with a pile of leaves. Mark where eggs could stay hidden and warm.',
    'Sketch a long, curled snake with an open hood. Add curved lines inside the hood for the neck ribs.',
    'Put on a finger puppet show. Tell the audience how the cobra uses its body to gather leaves for a nest.'
  ],
  shark:[
    'Trace the edge of the pale belly with your finger on the picture. Does the line run straight or curve?',
    'Play the clip again. In which direction is the tail swinging? Compare that with the fins near the head.',
    'Put dark and white paper shapes on a dark shirt. Switch to a white towel. Which shape is harder to spot each time?',
    'Lay out two rows of paper triangles. Take a tooth from the front row. How could the next row help fill the gap?',
    'Draw the sea with sunlight at the top and dark water below. Add a shark in the middle. Which side should be white?',
    'Draw a shark from the side. Add five little gill openings behind the head, then check your drawing against the video.',
    'Use a toy to show a friend the view from above and below a shark. Teach them the word “countershading.”'
  ],
  frog:[
    'Look for the darkest spots on the frog’s back. Are they all the same shape?',
    'Pause when two frogs are together. Find one marking that might help you tell the frogs apart next time.',
    'Draw a tiny blue dot and a green dot on a green leaf made of paper. Which one do you see first from across the room?',
    'Build a leaf boat from paper. Can it carry a pretend tadpole on its back as you move it across the table?',
    'Draw a forest floor with two tiny pools. Connect each pool to a patch of leaves where a parent might find insects.',
    'Draw three stages in order. Start with eggs, then a tadpole with a tail, then a frog with legs.',
    'Tell a toy bird why a bright blue frog might be a bad choice for lunch. How could the bird remember next time?'
  ],
  shrimp:[
    'Find three colors on the shrimp. Do both of its eyes point the same way in the picture?',
    'Focus on just the left eye in the clip. Now watch the other one. Can you spot a turn that only one eye makes?',
    'Look at a toy and cover one eye, then the other. Does the view change? Now imagine having eyes on moving stalks.',
    'Make a paper shrimp with two folded strips for eye stalks. Can you make one look up and the other look sideways?',
    'Draw a coral reef with a little rocky opening. Place your shrimp so only its eyes peek out.',
    'Sketch a rainbow shrimp. Mark where its front limbs fold up and add a spot pattern of your own.',
    'Teach someone about the light sensors in a mantis shrimp’s eyes. Name one kind of light our eyes cannot see.'
  ],
  croc:[
    'Look for the eyes and nostrils on the crocodile. Imagine a waterline just below them. How much of its head would show?',
    'Pause the clip. Find a tooth pointing up and another pointing down. Which jaw does each one belong to?',
    'Move a flat hand through a bowl of water, first palm forward and then edge first. Which makes a bigger wave?',
    'Build a crocodile from blocks. Make a long tail and put the eyes where they can see over a pretend waterline.',
    'Draw a river meeting the sea. Trace a journey a saltwater crocodile might take between two rivers.',
    'Sketch a closed crocodile mouth. Can you remember which teeth stick up outside the lips?',
    'Explain why “saltwater” is only part of this crocodile’s story. Show someone both kinds of water on your map.'
  ],
  dragon:[
    'Look at the very end of the tongue. How many tips can you see? Compare it with the shape of your own tongue.',
    'Watch the dragon turn. Which reaches the new direction first, the head or the end of the tail?',
    'Make two trails of dots. Put more dots on one side. Pretend two fingers are tongue tips. Which trail has more scent clues?',
    'Build a paper tree for a tiny pretend dragon. How can you make a branch strong enough to hold a folded paper lizard?',
    'Draw an island with trees, rocks and a patch of open ground. Mark a place where a very young dragon could hide.',
    'Draw the biggest lizard you can fit on a page. Add a long tail, four feet and a yellow forked tongue.',
    'Tell a friend why a real Komodo dragon flicks its tongue. Where do the tiny scent particles go next?'
  ],
  squid:[
    'Find the eye and the pointed end of the body. Which is closer to the arms?',
    'Watch the smaller reef squid. Focus on its broad fins. Can you see a ripple travel along the edge?',
    'Look through a rolled sheet of paper. Make the opening wider. How much more of the room comes into view?',
    'Make eight short paper strips and two long ones. Arrange them on a paper squid. Which ones could reach a snack far away?',
    'Draw the ocean getting darker as it gets deeper. Add dots of light from glowing animals. Where might big eyes help most?',
    'Sketch a giant squid next to an octopus. Give each eight arms. Which one also gets two long feeding tentacles?',
    'Use both hands to explain jet movement. Point one hand the way water shoots out and the other the way the squid travels.'
  ]
}
