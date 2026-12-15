// Wikimedia Commons originals, converted to WebP for local use.
const photos = {
  "octopus": {
    "file": "Giant_Pacific_octopus_at_Monterey_Bay_Aquarium_2014-1.jpg",
    "author": "Bill Abbott",
    "license": "CC BY-SA 2.0",
    "alt": "A giant Pacific octopus peers over its suckers at Monterey Bay Aquarium."
  },
  "octopusArm": {
    "file": "Обитатели_петербургского_Океанариума_40.jpg",
    "author": "Anastasiya Lvova",
    "license": "CC BY-SA 4.0",
    "alt": "A long octopus arm curls up, exposing the suckers."
  },
  "octopusWide": {
    "file": "Giant_Pacific_Octopus.jpg",
    "author": "Karen from Los Angeles",
    "license": "CC BY 2.0",
    "alt": "A reddish giant Pacific octopus stretches its arms across blue stones."
  },
  "octopusFeet": {
    "file": "Giant_Pacific_Octopus_(Octopus_dofleini)_(7007259144).jpg",
    "author": "Cliff from Arlington, Virginia",
    "license": "CC BY 2.0",
    "alt": "The undersides of a giant Pacific octopus’s arms."
  },
  "cheetah": {
    "file": "Cheetah_portrait_Whipsnade_Zoo.jpg",
    "author": "William Warby",
    "license": "CC BY 2.0",
    "alt": "A cheetah with dark lines running down its cheeks."
  },
  "cheetahWide": {
    "file": "Cheetah,_Masai_Mara_(52448476886).jpg",
    "author": "flowcomm",
    "license": "CC BY 2.0",
    "alt": "A cheetah standing on a log in the Maasai Mara."
  },
  "axolotl": {
    "file": "AxolotlBE.jpg",
    "author": "th1098",
    "license": "CC BY-SA 3.0",
    "alt": "A pale axolotl with pink feathery gills."
  },
  "axolotlWide": {
    "file": "Axolot's_head_(Ambystoma_mexicanum).jpg",
    "author": "Andrea massagli",
    "license": "CC BY-SA 4.0",
    "alt": "A dark axolotl with speckled skin."
  },
  "shark": {
    "file": "White_shark.jpg",
    "author": "Terry Goss",
    "license": "CC BY 2.5",
    "alt": "A great white shark swimming through a school of fish."
  },
  "sharkWide": {
    "file": "Great_White_Shark_(14730744390).jpg",
    "author": "Elias Levy",
    "license": "CC BY 2.0",
    "alt": "The pale belly and gray back of a great white shark."
  },
  "cobra": {
    "file": "12_-_The_Mystical_King_Cobra_and_Coffee_Forests.jpg",
    "author": "Dr. Anand Titus and Geeta N Pereira via Michael Allen Smith",
    "license": "CC BY-SA 2.0",
    "alt": "A king cobra raises its head above its coils."
  },
  "cobraWide": {
    "file": "Ophiophagus_hannah_381373252.jpg",
    "author": "Max Tibby",
    "license": "CC0",
    "alt": "A king cobra under a canopy of trees."
  },
  "frog": {
    "file": "Dendrobates_azureus_qtl1.jpg",
    "author": "Quartl",
    "license": "CC BY-SA 3.0",
    "alt": "A blue poison dart frog with black spots."
  },
  "frogWide": {
    "file": "2009-03-29Dendrobates_tinctorius_azureus106.jpg",
    "author": "Wildfeuer",
    "license": "CC BY-SA 3.0",
    "alt": "A spotted blue poison dart frog on a green leaf."
  },
  "shrimp": {
    "file": "Odontodactylus_scyllarus_Réunion.jpg",
    "author": "Cédric Péneau",
    "license": "CC BY-SA 4.0",
    "alt": "A peacock mantis shrimp with striped eyes on stalks."
  },
  "shrimpWide": {
    "file": "Camarón_mantis_(Odontodactylus_scyllarus),_Anilao,_Filipinas,_2023-08-24,_DD_167.jpg",
    "author": "Diego Delso",
    "license": "CC BY-SA 4.0",
    "alt": "A peacock mantis shrimp peeks out from a reef."
  },
  "dragon": {
    "file": "202306_Varanus_komodoensis.jpg",
    "author": "James Jolokia (james1203)",
    "license": "CC BY 4.0",
    "alt": "A Komodo dragon walking on the ground."
  },
  "dragonWide": {
    "file": "Komodo_Dragon,_Komodo,_2016_(07)_(cropped).jpg",
    "author": "Bahnfrend",
    "license": "CC BY-SA 4.0",
    "alt": "A Komodo dragon in profile with its long tail."
  },
  "croc": {
    "file": "Crocodile_Crocodylus-porosus_amk2.jpg",
    "author": "AngMoKio",
    "license": "CC BY-SA 2.5",
    "alt": "A saltwater crocodile showing its teeth."
  },
  "crocWide": {
    "file": "Saltwater_Crocodile_(Crocodylus_porosus)_(8851850268).jpg",
    "author": "Matt from Melbourne, Australia",
    "license": "CC BY 2.0",
    "alt": "A saltwater crocodile swimming at the surface."
  },
  "squid": {
    "file": "Giant_Squid_NASA.jpg",
    "author": "NASA",
    "license": "Public domain",
    "alt": "A giant squid specimen photographed in New Zealand. Its two long feeding tentacles are missing."
  },
  "fox": {
    "file": "Gray_fox.jpg",
    "author": "VJAnderson",
    "license": "CC BY-SA 4.0",
    "alt": "A gray fox in Nevada. This is a different fox from Duncan."
  },
  "otter": {
    "file": "Rosa_10_28_2023_MBA_keeper_cropped.jpg",
    "author": "Agar2222",
    "license": "CC BY 4.0",
    "alt": "Rosa the sea otter at Monterey Bay Aquarium in October 2023."
  },
  "elephant": {
    "file": "African_bush_elephants_(Loxodonta_africana)_female_with_six-week-old_baby.jpg",
    "author": "Charles J. Sharp / Sharp Photography",
    "license": "CC BY-SA 4.0",
    "alt": "An African elephant with a calf in Zimbabwe. These are different elephants from Yatta’s family."
  },
  "lion": {
    "file": "California_sea_lion_in_La_Jolla_(70568).jpg",
    "author": "Rhododendrites",
    "license": "CC BY-SA 4.0",
    "alt": "California sea lions in La Jolla. They are the same species as Ditto."
  },
  "ranger": {
    "file": "MC_Kleiner_Panda.jpg",
    "author": "Christian Mehlführer (Chmehl), edited by Böhringer",
    "license": "CC BY 2.5",
    "alt": "A red panda at Schönbrunn Zoo."
  },
  "bison": {
    "file": "American_bison_k5680-1.jpg",
    "author": "Jack Dykinga",
    "license": "Public domain",
    "alt": "A shaggy American bison with short curved horns stands in a meadow.",
    "position": "65% 38%"
  },
  "arctic": {
    "file": "Arctic_fox_(6375652473)_(cropped).jpg",
    "author": "Emma",
    "license": "CC BY 2.0",
    "alt": "A white Arctic fox curls up on the snow.",
    "position": "35% 41%"
  },
  "capy": {
    "file": "Capybaracropped.jpg",
    "author": "Giles Laurent",
    "license": "CC BY-SA 4.0",
    "alt": "A capybara sits beside the water.",
    "position": "39% 42%"
  },
  "jaguar": {
    "file": "Standing_jaguar.jpg",
    "author": "USFWS",
    "license": "Public domain",
    "alt": "A spotted jaguar looks toward the camera from a log.",
    "position": "83% 43%"
  },
  "puffin": {
    "file": "Puffin_(Fratercula_arctica).jpg",
    "author": "Charles J. Sharp / Sharp Photography",
    "license": "CC BY-SA 4.0",
    "alt": "An Atlantic puffin stands on a rock with its bright orange feet.",
    "position": "50% 18%"
  },
  "hedgehog": {
    "file": "Erinaceus_europaeus_LC0119.jpg",
    "author": "Jörg Hempel",
    "license": "CC BY-SA 2.0 de",
    "alt": "A European hedgehog noses through fallen leaves.",
    "position": "38% 61%"
  },
  "fennec": {
    "file": "Fennec_Fox_Vulpes_zerda.jpg",
    "author": "Drew Avery",
    "license": "CC BY 2.0",
    "alt": "A sandy-colored fennec fox lifts two enormous ears.",
    "position": "28% 35%"
  },
  "giraffe": {
    "file": "Zoo_de_Vincennes,_Paris,_France_April_2014_(7),_crop.jpg",
    "author": "Rog01",
    "license": "CC BY-SA 2.0",
    "alt": "A giraffe stands tall under leafy branches.",
    "position": "36% 3%"
  },
  "snow": {
    "file": "Irbis4.JPG",
    "author": "Irbis1983",
    "license": "Public domain",
    "alt": "A snow leopard holds its long tail curled beside its body.",
    "position": "36% 12%"
  },
  "platypus": {
    "file": "Duck-billed_platypus_(Ornithorhynchus_anatinus)_Scottsdale.jpg",
    "author": "Charles J. Sharp / Sharp Photography",
    "license": "CC BY-SA 4.0",
    "alt": "A swimming platypus with its wide bill just above the surface.",
    "position": "31% 61%"
  },
  "wombat": {
    "file": "Vombatus_ursinus_-Maria_Island_National_Park.jpg",
    "author": "JJ Harrison",
    "license": "CC BY-SA 3.0",
    "alt": "A round bare-nosed wombat with small ears walks on short legs.",
    "position": "36% 50%"
  },
  "emperor": {
    "file": "Aptenodytes_forsteri_-Snow_Hill_Island,_Antarctica_-adults_and_juvenile-8.jpg",
    "author": "Ian Duffy",
    "license": "CC BY 2.0",
    "alt": "A fluffy gray chick stands between two adult emperor penguins.",
    "position": "50% 18%"
  },
  "weddell": {
    "file": "Curious_Weddel_Seal.jpg",
    "author": "Vassil Tzvetanov",
    "license": "CC BY 2.0",
    "alt": "A Weddell seal looks straight at the camera.",
    "position": "49% 46%"
  }
}
