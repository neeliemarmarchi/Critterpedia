// Reviewed snapshots, not live patient records. The picture identifies the
// individual only when the source specifically verifies that identity.
const rescues = [
  {
    id:'duncan', name:'Duncan', species:'Gray fox', photo:'fox', individual:false,
    organization:'Wild Heart Ranch', place:'Oklahoma, USA',
    url:'https://www.4thewild.org/blank',
    followUp:{
      checked:'2026-12-15',
      text:'Duncan could move around his outdoor pen. His carers hoped he would get stronger as he grew. The ranch hasn’t said on his page whether he returned to the wild.'
    },
    title:'A big step outdoors',
    story:[
      'When Duncan arrived at Wild Heart Ranch, a neck injury had left this little gray fox unable to move.',
      'After months of care, Duncan could move around well enough to explore an outdoor enclosure. That is a space outside where a fox can practice moving while people keep watch.',
      'The ranch said he still needed to move better before he could live on his own. Moving outdoors was a big step along the way.'
    ],
    question:'Why did Duncan need more practice?',
    answer:'A fox in the wild needs to find food and move away from danger all by itself. A few steps in a safe space are just the start.'
  },
  {
    id:'rosa', name:'Rosa', species:'Sea otter', photo:'otter', individual:true,
    organization:'Monterey Bay Aquarium', place:'California, USA',
    url:'https://www.montereybayaquarium.org/about-us/stories/rosa-as-she-ages',
    followUp:{
      checked:'2026-12-15',
      text:'Rosa died peacefully on June 5, 2024, with her caretakers beside her. The aquarium remembers her as one of its most experienced foster moms.'
    },
    title:'The pup who helped 15 pups',
    story:[
      'When rescuers found Rosa in 1999, she was only four weeks old. She weighed about as much as a small bag of flour.',
      'Rosa grew up at Monterey Bay Aquarium. When other pups arrived without their moms, Rosa became a foster mom. She helped raise 15 little sea otters!',
      'Rosa lived to be 24 years old. The keepers who once cared for a tiny pup got to see her care for a whole new generation.'
    ],
    question:'How many front paws did those 15 pups have altogether?',
    answer:'Each pup had two front paws and two flipper-like back feet. Count just the front paws in pairs, all the way to 30!'
  },
  {
    id:'yatta', name:'Yatta', species:'African elephant', photo:'elephant', individual:false,
    organization:'Sheldrick Wildlife Trust', place:'Tsavo, Kenya',
    url:'https://www.sheldrickwildlifetrust.org/news/fieldnotes/december-2022',
    followUp:{
      checked:'2026-12-15',
      text:'Yatta is a grandmother! Her daughter Yetu introduced baby Yasmin to the keepers in December 2025. In May 2026, Yatta visited again with three of her own calves, Yara, Yoyo and Yogi.',
      url:'https://www.sheldrickwildlifetrust.org/orphans/yatta',
      sources:[
        ['Meet Yasmin','https://www.sheldrickwildlifetrust.org/news/updates/yetu-yasmin'],
        ['May 2026 diary','https://www.sheldrickwildlifetrust.org/keepers-diaries/may-2026/ithumba-unit']
      ]
    },
    title:'An elephant leads the way',
    story:[
      'In 1999, workers in Kenya heard a baby elephant calling. She had lost her mother. They helped her across a river and took her to people who could care for her.',
      'Her keepers named her Yatta. As she grew, Yatta went on longer and longer trips into the bush with other elephants. By 2010 she was living in the wild.',
      'One day, Yatta walked back to see her keepers with a surprise at her side. It was her very own baby, Yetu!'
    ],
    question:'What clue showed that Yatta was growing more independent?',
    answer:'She began spending whole days and nights away from her keepers. The longer trips were practice for living in the wild.'
  },
  {
    id:'ditto', name:'Ditto', species:'California sea lion', photo:'lion', individual:false,
    organization:'The Marine Mammal Center', place:'California, USA',
    url:'https://www.marinemammalcenter.org/patients/csl-17416',
    followUp:{
      checked:'2026-12-15',
      text:'Ditto went back to the ocean on September 4, 2026. Her record ends at Chimney Rock, so we don’t know where she swam next.'
    },
    title:'Back to the Pacific',
    story:[
      'A sea lion pup named Ditto needed help at Pajaro Dunes in California. When she arrived at The Marine Mammal Center on June 3, 2026, she weighed 16 kilograms, about 35 pounds.',
      'Ditto had been sick and had not been getting enough food. The center cared for her through the summer.',
      'On September 4, her team released her at Chimney Rock in Point Reyes. The Pacific Ocean was her home again.'
    ],
    question:'About how long did Ditto stay at the center?',
    answer:'Count from June to July, July to August, then August to September. That makes about three months!'
  }
]
