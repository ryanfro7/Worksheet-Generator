/* LEVEL 1 - "Starters", ages 5-6. SAMPLE CONTENT.
 *
 * The first full year: one structure per unit, single clauses throughout,
 * and a phonics strand that moves from the long-vowel digraphs into the
 * r-controlled vowels and the common word endings.
 */

defineLevel({
  level: 1,
  code: "1",
  label: "Level 1",
  name: "Starters",
  ages: "5-6",
  defaults: { count: 6, lineStyle: "hand", lineSize: "xl", textSize: "lg", maxDifficulty: 2 },

  units: [
    { id: "L1u1",  number: 1,  title: "All About Me",   bigQuestion: "Who are you?",                 icon: "\u{1F9D2}" },
    { id: "L1u2",  number: 2,  title: "My Classroom",   bigQuestion: "What is in our room?",         icon: "\u{1F4DA}" },
    { id: "L1u3",  number: 3,  title: "Toys and Games", bigQuestion: "What can you do?",             icon: "\u{1F3AE}" },
    { id: "L1u4",  number: 4,  title: "Pets",           bigQuestion: "How do we look after pets?",   icon: "\u{1F436}" },
    { id: "L1u5",  number: 5,  title: "My Town",        bigQuestion: "What is near your home?",      icon: "\u{1F3D8}️" },
    { id: "L1u6",  number: 6,  title: "Fruit and Veg",  bigQuestion: "What is good to eat?",         icon: "\u{1F34C}" },
    { id: "L1u7",  number: 7,  title: "Getting Dressed", bigQuestion: "What do we put on?",          icon: "\u{1F457}" },
    { id: "L1u8",  number: 8,  title: "Seasons",        bigQuestion: "How does the year change?",    icon: "\u{1F342}" },
    { id: "L1u9",  number: 9,  title: "In the Garden",  bigQuestion: "Who lives in the garden?",     icon: "\u{1F41D}" },
    { id: "L1u10", number: 10, title: "Transport",      bigQuestion: "How do people travel?",        icon: "\u{1F686}" },
    { id: "L1u11", number: 11, title: "At the Beach",   bigQuestion: "What do we find by the sea?",  icon: "\u{1F3D6}️" },
    { id: "L1u12", number: 12, title: "Jobs",           bigQuestion: "What do people do at work?",   icon: "\u{1F469}‍⚕️" },
    { id: "L1u13", number: 13, title: "Birthdays",      bigQuestion: "How do we celebrate?",         icon: "\u{1F382}" },
    { id: "L1u14", number: 14, title: "The Zoo",        bigQuestion: "Which animals are wild?",      icon: "\u{1F981}" },
    { id: "L1u15", number: 15, title: "Sports",         bigQuestion: "How do we play together?",     icon: "\u{26BD}" },
    { id: "L1u16", number: 16, title: "Bedtime",        bigQuestion: "How does the day end?",        icon: "\u{1F319}" },
    { id: "L1u17", number: 17, title: "Helping at Home", bigQuestion: "How can you help?",           icon: "\u{1F9F9}" },
    { id: "L1u18", number: 18, title: "Our World",      bigQuestion: "What is beyond our town?",     icon: "\u{1F30D}" }
  ],

  vocab: [
    { word: "boy",     pos: "n",   unit: 1, cat: "a person word", definition: "a young male child",        example: "That boy is my cousin." },
    { word: "girl",    pos: "n",   unit: 1, cat: "a person word", definition: "a young female child",      example: "The girl waved at us." },
    { word: "child",   pos: "n",   unit: 1, cat: "a person word", definition: "a young person",            example: "Every child has a locker." },
    { word: "name",    pos: "n",   unit: 1, cat: "about you", definition: "what people call you",          example: "Please write your name." },
    { word: "age",     pos: "n",   unit: 1, cat: "about you", definition: "how many years old you are",    example: "What is your age?" },
    { word: "eye",     pos: "n",   unit: 1, cat: "a body word", definition: "the part you see with",       example: "She closed one eye." },
    { word: "hair",    pos: "n",   unit: 1, cat: "a body word", definition: "the soft strands on your head", example: "My hair is very curly." },
    { word: "tall",    pos: "adj", unit: 1, cat: "a describing word", definition: "high from top to bottom", example: "My cousin is very tall." },

    { word: "board",   pos: "n",   unit: 2, cat: "a school thing", definition: "the big flat surface the teacher writes on", example: "The board is full of sums." },
    { word: "ruler",   pos: "n",   unit: 2, cat: "a school thing", definition: "a flat stick for drawing straight lines",    example: "Use a ruler for that line." },
    { word: "rubber",  pos: "n",   unit: 2, cat: "a school thing", definition: "the thing that takes pencil marks away",     example: "My rubber is pink." },
    { word: "scissors", pos: "n",  unit: 2, cat: "a school thing", definition: "the tool with two blades for cutting",       example: "These scissors are sharp." },
    { word: "paper",   pos: "n",   unit: 2, cat: "a school thing", definition: "thin sheets you write or draw on",           example: "I need one more paper." },
    { word: "shelf",   pos: "n",   unit: 2, cat: "a classroom thing", definition: "a flat board on a wall for keeping things", example: "The books sit on a shelf." },
    { word: "clock",   pos: "n",   unit: 2, cat: "a classroom thing", definition: "the round thing that shows the time",     example: "Our clock is very loud." },
    { word: "point",   pos: "v",   unit: 2, cat: "an action", definition: "to show something with your finger",              example: "Please point to the map." },

    { word: "puzzle",  pos: "n",   unit: 3, cat: "a toy", definition: "pieces you fit together to make a picture", example: "This puzzle has fifty pieces." },
    { word: "blocks",  pos: "n",   unit: 3, cat: "a toy", definition: "wooden bricks for building",                example: "We built a tower with blocks." },
    { word: "game",    pos: "n",   unit: 3, cat: "a toy", definition: "something you play with rules",             example: "That game is my favourite." },
    { word: "robot",   pos: "n",   unit: 3, cat: "a toy", definition: "a toy machine that can move",               example: "My robot walks and beeps." },
    { word: "bike",    pos: "n",   unit: 3, cat: "a toy", definition: "a machine with two wheels that you ride",   example: "Her bike is bright red." },
    { word: "skate",   pos: "v",   unit: 3, cat: "an action", definition: "to move on wheels or ice",              example: "We skate in the park." },
    { word: "win",     pos: "v",   unit: 3, cat: "an action", definition: "to come first in a game",               example: "I hope we win today." },
    { word: "lose",    pos: "v",   unit: 3, cat: "an action", definition: "to not come first in a game",           example: "Nobody likes to lose." },

    { word: "puppy",   pos: "n",   unit: 4, cat: "a pet", definition: "a baby dog",                       example: "The puppy chewed my shoe." },
    { word: "kitten",  pos: "n",   unit: 4, cat: "a pet", definition: "a baby cat",                       example: "A kitten sat on my lap." },
    { word: "hamster", pos: "n",   unit: 4, cat: "a pet", definition: "a small furry pet with fat cheeks", example: "Our hamster runs at night." },
    { word: "parrot",  pos: "n",   unit: 4, cat: "a pet", definition: "a bright bird that can copy words", example: "The parrot said my name." },
    { word: "cage",    pos: "n",   unit: 4, cat: "a pet thing", definition: "a box of bars for keeping an animal", example: "We clean the cage on Sunday." },
    { word: "bowl",    pos: "n",   unit: 4, cat: "a pet thing", definition: "a round dish for food or water",      example: "Fill the bowl with water." },
    { word: "lead",    pos: "n",   unit: 4, cat: "a pet thing", definition: "a strap for walking a dog",           example: "Hold the lead tightly." },
    { word: "gentle",  pos: "adj", unit: 4, cat: "a describing word", definition: "soft and careful, not rough",   example: "Be gentle with the rabbit." },

    { word: "shop",    pos: "n",   unit: 5, cat: "a place in town", definition: "a building where you buy things",  example: "The shop opens at nine." },
    { word: "street",  pos: "n",   unit: 5, cat: "a place in town", definition: "a road with houses along it",      example: "We live on a quiet street." },
    { word: "station", pos: "n",   unit: 5, cat: "a place in town", definition: "the place where trains stop",      example: "The station is very big." },
    { word: "cafe",    pos: "n",   unit: 5, cat: "a place in town", definition: "a small place to eat and drink",   example: "We had juice at the cafe." },
    { word: "library", pos: "n",   unit: 5, cat: "a place in town", definition: "a place where you borrow books",   example: "The library is warm inside." },
    { word: "corner",  pos: "n",   unit: 5, cat: "a place word", definition: "the point where two roads meet",      example: "Turn left at the corner." },
    { word: "near",    pos: "adj", unit: 5, cat: "a describing word", definition: "not far away",                   example: "The park is very near." },
    { word: "busy",    pos: "adj", unit: 5, cat: "a describing word", definition: "full of people doing things",    example: "The market is busy today." },

    { word: "banana",  pos: "n",   unit: 6, cat: "a fruit or vegetable", definition: "a long yellow fruit with a thick skin", example: "I ate a whole banana." },
    { word: "orange",  pos: "n",   unit: 6, cat: "a fruit or vegetable", definition: "a round fruit full of juice",  example: "Peel the orange for me." },
    { word: "carrot",  pos: "n",   unit: 6, cat: "a fruit or vegetable", definition: "a long thin vegetable that grows underground", example: "The rabbit ate a carrot." },
    { word: "potato",  pos: "n",   unit: 6, cat: "a fruit or vegetable", definition: "a round vegetable that grows in soil",  example: "Dad baked one potato." },
    { word: "grape",   pos: "n",   unit: 6, cat: "a fruit or vegetable", definition: "a small round fruit that grows in bunches", example: "She ate a green grape." },
    { word: "peel",    pos: "v",   unit: 6, cat: "a cooking action", definition: "to take the skin off food",        example: "Please peel the fruit." },
    { word: "slice",   pos: "v",   unit: 6, cat: "a cooking action", definition: "to cut into thin flat pieces",     example: "We slice the bread thinly." },
    { word: "juicy",   pos: "adj", unit: 6, cat: "a describing word", definition: "full of liquid and nice to eat",  example: "That melon is very juicy." },

    { word: "shirt",   pos: "n",   unit: 7, cat: "clothes", definition: "a top with sleeves and buttons", example: "His shirt is bright white." },
    { word: "skirt",   pos: "n",   unit: 7, cat: "clothes", definition: "clothing that hangs from the waist", example: "Her skirt has blue spots." },
    { word: "trousers", pos: "n",  unit: 7, cat: "clothes", definition: "clothing with two legs",         example: "My trousers are too long." },
    { word: "jumper",  pos: "n",   unit: 7, cat: "clothes", definition: "a warm woolly top",              example: "Wear a jumper today." },
    { word: "boot",    pos: "n",   unit: 7, cat: "clothes", definition: "a strong shoe that covers your ankle", example: "One boot is muddy." },
    { word: "zip",     pos: "n",   unit: 7, cat: "a part of clothes", definition: "the fastener with little metal teeth", example: "The zip is stuck." },
    { word: "button",  pos: "n",   unit: 7, cat: "a part of clothes", definition: "the small round fastener on a shirt", example: "A button fell off." },
    { word: "smart",   pos: "adj", unit: 7, cat: "a describing word", definition: "neat and tidy looking", example: "You look very smart." },

    { word: "spring",  pos: "n",   unit: 8, cat: "a time of year", definition: "the season when plants start to grow", example: "Lambs are born in spring." },
    { word: "summer",  pos: "n",   unit: 8, cat: "a time of year", definition: "the hottest season",       example: "We swim every summer." },
    { word: "autumn",  pos: "n",   unit: 8, cat: "a time of year", definition: "the season when leaves fall", example: "The wind blows in autumn." },
    { word: "winter",  pos: "n",   unit: 8, cat: "a time of year", definition: "the coldest season",       example: "It snows in winter." },
    { word: "season",  pos: "n",   unit: 8, cat: "a time of year", definition: "one of the four parts of the year", example: "My best season is summer." },
    { word: "freeze",  pos: "v",   unit: 8, cat: "a weather action", definition: "to turn into ice",       example: "Ponds freeze when it is cold." },
    { word: "melt",    pos: "v",   unit: 8, cat: "a weather action", definition: "to turn from ice into water", example: "The snow will melt today." },
    { word: "chilly",  pos: "adj", unit: 8, cat: "a describing word", definition: "cold enough to need a coat", example: "It feels chilly outside." },

    { word: "flower",  pos: "n",   unit: 9, cat: "a garden thing", definition: "the coloured part of a plant", example: "She picked one flower." },
    { word: "seed",    pos: "n",   unit: 9, cat: "a garden thing", definition: "the small thing a plant grows from", example: "Put one seed in each pot." },
    { word: "pot",     pos: "n",   unit: 9, cat: "a garden thing", definition: "a container for growing plants in", example: "The pot is full of soil." },
    { word: "worm",    pos: "n",   unit: 9, cat: "a small creature", definition: "a long thin animal with no legs", example: "A worm wriggled away." },
    { word: "bee",     pos: "n",   unit: 9, cat: "a small creature", definition: "a striped insect that makes honey", example: "A bee landed on my hand." },
    { word: "snail",   pos: "n",   unit: 9, cat: "a small creature", definition: "a slow animal with a shell on its back", example: "The snail left a trail." },
    { word: "dig",     pos: "v",   unit: 9, cat: "an action", definition: "to make a hole in the ground",  example: "We dig before we plant." },
    { word: "grow",    pos: "v",   unit: 9, cat: "an action", definition: "to get bigger and taller",      example: "Sunflowers grow very fast." },

    { word: "car",     pos: "n",   unit: 10, cat: "a vehicle", definition: "a machine with four wheels for a few people", example: "Our car is quite old." },
    { word: "train",   pos: "n",   unit: 10, cat: "a vehicle", definition: "carriages that run along rails", example: "The train left on time." },
    { word: "plane",   pos: "n",   unit: 10, cat: "a vehicle", definition: "a machine with wings that flies", example: "A plane flew overhead." },
    { word: "boat",    pos: "n",   unit: 10, cat: "a vehicle", definition: "something that carries people on water", example: "The boat rocked gently." },
    { word: "lorry",   pos: "n",   unit: 10, cat: "a vehicle", definition: "a big vehicle that carries heavy loads", example: "A lorry blocked the road." },
    { word: "ticket",  pos: "n",   unit: 10, cat: "a travel thing", definition: "the paper that lets you travel", example: "Keep your ticket safe." },
    { word: "journey", pos: "n",   unit: 10, cat: "a travel thing", definition: "a trip from one place to another", example: "The journey took two hours." },
    { word: "driver",  pos: "n",   unit: 10, cat: "a person", definition: "the person who makes a vehicle go", example: "The driver waved at us." },

    { word: "sand",    pos: "n",   unit: 11, cat: "a beach thing", definition: "tiny grains of rock on a shore", example: "The sand is warm today." },
    { word: "wave",    pos: "n",   unit: 11, cat: "a beach thing", definition: "a line of water moving on the sea", example: "One wave soaked my legs." },
    { word: "shell",   pos: "n",   unit: 11, cat: "a beach thing", definition: "the hard cover a sea creature leaves behind", example: "I found a pink shell." },
    { word: "bucket",  pos: "n",   unit: 11, cat: "a beach toy", definition: "a round container with a handle", example: "Fill the bucket with water." },
    { word: "spade",   pos: "n",   unit: 11, cat: "a beach toy", definition: "a tool for digging",          example: "He dug with a spade." },
    { word: "swim",    pos: "v",   unit: 11, cat: "an action", definition: "to move through water",         example: "We swim before lunch." },
    { word: "float",   pos: "v",   unit: 11, cat: "an action", definition: "to stay on top of water",       example: "Wood can float easily." },
    { word: "salty",   pos: "adj", unit: 11, cat: "a describing word", definition: "tasting of salt",       example: "The sea is very salty." },

    { word: "doctor",  pos: "n",   unit: 12, cat: "a job", definition: "a person who helps you when you are ill", example: "The doctor listened carefully." },
    { word: "nurse",   pos: "n",   unit: 12, cat: "a job", definition: "a person who looks after sick people", example: "A nurse checked my arm." },
    { word: "farmer",  pos: "n",   unit: 12, cat: "a job", definition: "a person who grows crops and keeps animals", example: "The farmer woke early." },
    { word: "baker",   pos: "n",   unit: 12, cat: "a job", definition: "a person who makes bread and cakes", example: "The baker opened at six." },
    { word: "pilot",   pos: "n",   unit: 12, cat: "a job", definition: "a person who flies a plane",        example: "The pilot spoke to us." },
    { word: "chef",    pos: "n",   unit: 12, cat: "a job", definition: "a person who cooks in a restaurant", example: "The chef made soup." },
    { word: "uniform", pos: "n",   unit: 12, cat: "a work thing", definition: "special clothes worn for a job", example: "Her uniform is dark blue." },
    { word: "mend",    pos: "v",   unit: 12, cat: "an action", definition: "to fix something that is broken", example: "He can mend the gate." },

    { word: "guest",   pos: "n",   unit: 13, cat: "a party word", definition: "a person you invite to your home", example: "Every guest brought a gift." },
    { word: "card",    pos: "n",   unit: 13, cat: "a party word", definition: "folded paper with a message inside", example: "I made a card for her." },
    { word: "surprise", pos: "n",  unit: 13, cat: "a party word", definition: "something you did not expect", example: "The cake was a surprise." },
    { word: "clown",   pos: "n",   unit: 13, cat: "a party word", definition: "a funny performer with a painted face", example: "The clown made us laugh." },
    { word: "invite",  pos: "v",   unit: 13, cat: "an action", definition: "to ask someone to come",        example: "We invite the whole class." },
    { word: "wrap",    pos: "v",   unit: 13, cat: "an action", definition: "to cover something in paper",   example: "Please wrap the gift." },
    { word: "wish",    pos: "v",   unit: 13, cat: "an action", definition: "to hope for something",         example: "Close your eyes and wish." },
    { word: "special", pos: "adj", unit: 13, cat: "a describing word", definition: "better or different from usual", example: "Today is a special day." },

    { word: "lion",    pos: "n",   unit: 14, cat: "a zoo animal", definition: "a big cat with a golden mane", example: "The lion slept in the shade." },
    { word: "tiger",   pos: "n",   unit: 14, cat: "a zoo animal", definition: "a big striped cat",          example: "A tiger paced slowly." },
    { word: "monkey",  pos: "n",   unit: 14, cat: "a zoo animal", definition: "an animal with long arms that climbs", example: "The monkey grabbed a leaf." },
    { word: "elephant", pos: "n",  unit: 14, cat: "a zoo animal", definition: "the huge grey animal with a trunk", example: "An elephant drank slowly." },
    { word: "giraffe", pos: "n",   unit: 14, cat: "a zoo animal", definition: "the tallest animal, with a very long neck", example: "The giraffe reached the leaves." },
    { word: "zebra",   pos: "n",   unit: 14, cat: "a zoo animal", definition: "a horse-like animal with black and white lines", example: "A zebra stood alone." },
    { word: "roar",    pos: "n",   unit: 14, cat: "an animal sound", definition: "the deep loud noise a big cat makes", example: "We heard a loud roar." },
    { word: "stripe",  pos: "n",   unit: 14, cat: "an animal part", definition: "a long band of colour",    example: "Each stripe is jet black." },

    { word: "football", pos: "n",  unit: 15, cat: "a sport", definition: "a game where two teams kick a ball", example: "We play football on Fridays." },
    { word: "tennis",  pos: "n",   unit: 15, cat: "a sport", definition: "a game hit over a net with rackets", example: "Tennis is played in pairs." },
    { word: "race",    pos: "n",   unit: 15, cat: "a sport", definition: "a contest to see who is fastest", example: "She won the race easily." },
    { word: "team",    pos: "n",   unit: 15, cat: "a sport word", definition: "a group who play on the same side", example: "Our team wore red." },
    { word: "goal",    pos: "n",   unit: 15, cat: "a sport word", definition: "a point scored by getting the ball in the net", example: "He scored one goal." },
    { word: "score",   pos: "n",   unit: 15, cat: "a sport word", definition: "the number of points each side has", example: "The score was very close." },
    { word: "throw",   pos: "v",   unit: 15, cat: "an action", definition: "to send something through the air with your hand", example: "Throw the ball to me." },
    { word: "catch",   pos: "v",   unit: 15, cat: "an action", definition: "to take hold of something moving through the air", example: "Try to catch it." },

    { word: "pyjamas", pos: "n",   unit: 16, cat: "a bedtime thing", definition: "soft clothes you sleep in", example: "My pyjamas have stars." },
    { word: "blanket", pos: "n",   unit: 16, cat: "a bedtime thing", definition: "a thick cover that keeps you warm", example: "Pull the blanket up." },
    { word: "pillow",  pos: "n",   unit: 16, cat: "a bedtime thing", definition: "the soft bag you rest your head on", example: "My pillow is very flat." },
    { word: "brush",   pos: "v",   unit: 16, cat: "an action", definition: "to clean with a small tool of stiff hairs", example: "Please brush your teeth." },
    { word: "dream",   pos: "v",   unit: 16, cat: "an action", definition: "to see pictures in your mind while asleep", example: "I dream about flying." },
    { word: "yawn",    pos: "v",   unit: 16, cat: "an action", definition: "to open your mouth wide when tired", example: "He began to yawn." },
    { word: "sleepy",  pos: "adj", unit: 16, cat: "a describing word", definition: "ready to fall asleep",  example: "The baby looks sleepy." },
    { word: "dark",    pos: "adj", unit: 16, cat: "a describing word", definition: "with no light",         example: "The room went dark." },

    { word: "wash",    pos: "v",   unit: 17, cat: "a job at home", definition: "to clean with water",       example: "We wash the plates." },
    { word: "sweep",   pos: "v",   unit: 17, cat: "a job at home", definition: "to clean a floor with a brush", example: "Please sweep the path." },
    { word: "cook",    pos: "v",   unit: 17, cat: "a job at home", definition: "to make food ready with heat", example: "I can cook simple meals." },
    { word: "mop",     pos: "v",   unit: 17, cat: "a job at home", definition: "to wipe a wet floor",       example: "Mop the floor carefully." },
    { word: "dust",    pos: "v",   unit: 17, cat: "a job at home", definition: "to wipe dry dirt off a surface", example: "Please dust the shelves." },
    { word: "chore",   pos: "n",   unit: 17, cat: "a home word", definition: "a small job you do at home",  example: "Each chore takes ten minutes." },
    { word: "mess",    pos: "n",   unit: 17, cat: "a home word", definition: "things left untidy",          example: "What a mess this is!" },
    { word: "helpful", pos: "adj", unit: 17, cat: "a describing word", definition: "doing useful things for others", example: "You are very helpful." },

    { word: "country", pos: "n",   unit: 18, cat: "a place word", definition: "a land with its own government", example: "Which country is that?" },
    { word: "city",    pos: "n",   unit: 18, cat: "a place word", definition: "a very large town",          example: "The city never sleeps." },
    { word: "world",   pos: "n",   unit: 18, cat: "a place word", definition: "the whole earth and everyone on it", example: "The world is very old." },
    { word: "map",     pos: "n",   unit: 18, cat: "a map thing", definition: "a drawing that shows where places are", example: "Look at the map." },
    { word: "flag",    pos: "n",   unit: 18, cat: "a map thing", definition: "a coloured cloth that stands for a country", example: "That flag is green." },
    { word: "language", pos: "n",  unit: 18, cat: "a communication word", definition: "the words a group of people speak", example: "She speaks one language." },
    { word: "far",     pos: "adj", unit: 18, cat: "a describing word", definition: "a long way away",       example: "The mountains are far." },
    { word: "huge",    pos: "adj", unit: 18, cat: "a describing word", definition: "extremely big",         example: "The ocean is huge." }
  ],

  grammarPoints: [
    {
      id: "l1-have-got", name: "have got", unit: 1,
      structure: "I / we / you / they have got + he / she / it has got",
      clozeTarget: CLOZE.haveGot,
      errorRules: rules(RULE.haveHas, RULE.plural),
      sentences: [
        { text: "I have got two brown eyes.",       difficulty: 1 },
        { text: "She has got two long plaits.",     difficulty: 1 },
        { text: "We have got new school bags.",     difficulty: 2 },
        { text: "He has got three toy cars.",       difficulty: 2 },
        { text: "They have got tall cousins.",      difficulty: 2 },
        { text: "My sister has got green eyes.",    difficulty: 3 }
      ]
    },
    {
      id: "l1-there-is-are", name: "There is / There are", unit: 2,
      structure: "There is + one thing / There are + more than one",
      clozeTarget: CLOZE.be,
      errorRules: rules(RULE.isAre, RULE.aAn, RULE.plural),
      sentences: [
        { text: "There are five books on the shelf.", difficulty: 1 },
        { text: "There is a clock on the wall.",      difficulty: 1 },
        { text: "There are two rulers in my bag.",    difficulty: 2 },
        { text: "There is a board at the front.",     difficulty: 2 },
        { text: "There are sharp scissors on the desk.", difficulty: 2 },
        { text: "There is a shelf near the window.",  difficulty: 3 }
      ]
    },
    {
      id: "l1-can", name: "can and cannot", unit: 3,
      structure: "subject + can / cannot + base verb",
      clozeTarget: CLOZE.modal,
      errorRules: rules(RULE.modal, RULE.plural),
      sentences: [
        { text: "We can play two new games.",       difficulty: 1 },
        { text: "She can win the races.",           difficulty: 1 },
        { text: "He can build tall blocks.",        difficulty: 2 },
        { text: "They can solve hard puzzles.",     difficulty: 2 },
        { text: "I cannot find my robots.",         difficulty: 2 },
        { text: "You can lose the small pieces.",   difficulty: 3 }
      ]
    },
    {
      id: "l1-plurals", name: "Plural nouns", unit: 4,
      structure: "one puppy / two puppies - more than one takes -s or -es",
      clozeTarget: CLOZE.plural,
      errorRules: rules(RULE.plural, RULE.isAre),
      sentences: [
        { text: "Two puppies are in the cage.",     difficulty: 1 },
        { text: "Three kittens sleep in the bowls.", difficulty: 1 },
        { text: "Four hamsters run very fast.",     difficulty: 2 },
        { text: "Five parrots sit on the branches.", difficulty: 2 },
        { text: "Many cages are on the shelves.",   difficulty: 2 },
        { text: "Six leads hang by the doors.",     difficulty: 3 }
      ]
    },
    {
      id: "l1-prepositions", name: "in, on, under and at", unit: 5,
      structure: "thing + is + in / on / under / at + place",
      clozeTarget: CLOZE.preposition,
      errorRules: rules(RULE.prepositionPlace, RULE.isAre, RULE.plural),
      sentences: [
        { text: "The shops are on our street.",     difficulty: 1 },
        { text: "My books are in the library.",     difficulty: 1 },
        { text: "The buses wait at the station.",   difficulty: 2 },
        { text: "The cafe is on the busy corner.",  difficulty: 2 },
        { text: "Two cats sit under the chairs.",   difficulty: 2 },
        { text: "The clocks are on the wall.",      difficulty: 3 }
      ]
    },
    {
      id: "l1-likes", name: "like and likes", unit: 6,
      structure: "he / she / it likes + I / we / they like",
      clozeTarget: CLOZE.thirdPerson,
      errorRules: rules(RULE.thirdPerson, RULE.plural),
      sentences: [
        { text: "She likes sweet oranges.",         difficulty: 1 },
        { text: "He likes crunchy carrots.",        difficulty: 1 },
        { text: "My brother likes green grapes.",   difficulty: 2 },
        { text: "The baby likes soft bananas.",     difficulty: 2 },
        { text: "Dad likes new potatoes.",          difficulty: 2 },
        { text: "Our teacher likes juicy plums.",   difficulty: 3 }
      ]
    },
    {
      id: "l1-imperatives", name: "Giving instructions", unit: 7,
      structure: "verb + the thing (no subject)",
      clozeTarget: CLOZE.preposition,
      errorRules: rules(RULE.prepositionPlace, RULE.aAn, RULE.plural),
      sentences: [
        { text: "Put on your warm boots.",          difficulty: 1 },
        { text: "Hang the shirts on the door.",     difficulty: 1 },
        { text: "Do up the buttons on your coat.",  difficulty: 2 },
        { text: "Fold the trousers in the drawer.", difficulty: 2 },
        { text: "Find a clean jumper in your room.", difficulty: 2 },
        { text: "Put the skirts on the bed.",       difficulty: 3 }
      ]
    },
    {
      id: "l1-present-simple", name: "Present simple with I, you and we", unit: 8,
      structure: "I / you / we / they + base verb (no -s)",
      clozeTarget: CLOZE.subjectVerb,
      errorRules: rules(RULE.noSFirstPerson, RULE.plural),
      sentences: [
        { text: "We wear coats in the winter.",     difficulty: 1 },
        { text: "I like the warm summer days.",     difficulty: 1 },
        { text: "They play outside in the spring.", difficulty: 2 },
        { text: "We melt the ice in our hands.",    difficulty: 2 },
        { text: "You count the chilly autumn nights.", difficulty: 2 },
        { text: "I love the four seasons.",         difficulty: 3 }
      ]
    },
    {
      id: "l1-present-continuous", name: "What is happening now", unit: 9,
      structure: "subject + am / is / are + verb-ing",
      clozeTarget: CLOZE.beIng,
      errorRules: rules(RULE.ingForm, RULE.isAre, RULE.plural),
      sentences: [
        { text: "The bees are flying near the flowers.", difficulty: 1 },
        { text: "I am digging in the pots.",        difficulty: 1 },
        { text: "She is growing three new seeds.",  difficulty: 2 },
        { text: "The worms are moving under the leaves.", difficulty: 2 },
        { text: "We are planting the seeds today.", difficulty: 2 },
        { text: "A snail is climbing up the stems.", difficulty: 3 }
      ]
    },
    {
      id: "l1-articles", name: "a, an and the", unit: 10,
      structure: "a + consonant sound / an + vowel sound / the for one we know",
      clozeTarget: CLOZE.article,
      errorRules: rules(RULE.aAn, RULE.thirdPerson, RULE.isAre, RULE.plural),
      sentences: [
        { text: "A train is faster than a car.",    difficulty: 1 },
        { text: "An old boat sails to the island.", difficulty: 1 },
        { text: "A lorry carries heavy boxes.",     difficulty: 2 },
        { text: "An aeroplane flies above the clouds.", difficulty: 2 },
        { text: "The driver buys a ticket.",        difficulty: 2 },
        { text: "A journey by plane is very fast.", difficulty: 3 }
      ]
    },
    {
      id: "l1-adjectives", name: "Adjectives before nouns", unit: 11,
      structure: "a + describing word + thing",
      clozeTarget: CLOZE.thirdPerson,
      errorRules: rules(RULE.aAn, RULE.isAre, RULE.thirdPerson, RULE.plural),
      sentences: [
        { text: "The salty waves are very cold.",   difficulty: 1 },
        { text: "She builds a tall sandcastle.",    difficulty: 1 },
        { text: "Two small buckets are on the sand.", difficulty: 2 },
        { text: "He finds a smooth white shell.",   difficulty: 2 },
        { text: "The wet sand feels very soft.",    difficulty: 2 },
        { text: "My red spades are in the buckets.", difficulty: 3 }
      ]
    },
    {
      id: "l1-possessive", name: "Showing belonging with 's", unit: 12,
      structure: "the person + 's + their thing",
      clozeTarget: CLOZE.possessive,
      errorRules: rules(RULE.possessive, RULE.isAre, RULE.plural),
      sentences: [
        { text: "The doctor's coat is very white.", difficulty: 1 },
        { text: "The farmer's fields are very big.", difficulty: 1 },
        { text: "My uncle's job is hard work.",     difficulty: 2 },
        { text: "The baker's bread smells lovely.", difficulty: 2 },
        { text: "The pilot's uniform is dark blue.", difficulty: 2 },
        { text: "The chef's knives are very sharp.", difficulty: 3 }
      ]
    },
    {
      id: "l1-how-many", name: "How many", unit: 13,
      structure: "How many + plural thing + are there?",
      clozeTarget: CLOZE.quantity,
      errorRules: rules(RULE.muchMany, RULE.isAre, RULE.plural),
      sentences: [
        { text: "How many guests are at the party?", difficulty: 1 },
        { text: "How many cards are on the table?",  difficulty: 1 },
        { text: "How many candles are on the cake?", difficulty: 2 },
        { text: "There are many special surprises.", difficulty: 2 },
        { text: "How many clowns are in the show?",  difficulty: 2 },
        { text: "There are many presents for the guests.", difficulty: 3 }
      ]
    },
    {
      id: "l1-comparatives", name: "Comparing two things", unit: 14,
      structure: "A is + adjective-er + than B",
      clozeTarget: CLOZE.comparative,
      errorRules: rules(RULE.comparative, RULE.isAre, RULE.plural),
      sentences: [
        { text: "A lion is bigger than a monkey.",  difficulty: 1 },
        { text: "Giraffes are taller than zebras.", difficulty: 1 },
        { text: "An elephant is heavier than a tiger.", difficulty: 2 },
        { text: "Monkeys are noisier than snakes.", difficulty: 2 },
        { text: "The stripes are darker than sand.", difficulty: 2 },
        { text: "A zebra is faster than an elephant.", difficulty: 3 }
      ]
    },
    {
      id: "l1-third-person", name: "Present simple: he, she and it", unit: 15,
      structure: "he / she / it + verb + -s",
      clozeTarget: CLOZE.thirdPerson,
      errorRules: rules(RULE.thirdPerson, RULE.plural),
      sentences: [
        { text: "He kicks the football very hard.", difficulty: 1 },
        { text: "She throws the ball to me.",       difficulty: 1 },
        { text: "Our team scores three goals.",     difficulty: 2 },
        { text: "He catches the high balls.",       difficulty: 2 },
        { text: "She wins every tennis race.",      difficulty: 2 },
        { text: "The player scores many points.",   difficulty: 3 }
      ]
    },
    {
      id: "l1-must", name: "must for rules", unit: 16,
      structure: "subject + must + base verb",
      clozeTarget: CLOZE.modal,
      errorRules: rules(RULE.modal, RULE.plural),
      sentences: [
        { text: "You must brush your teeth.",       difficulty: 1 },
        { text: "We must wear our pyjamas.",        difficulty: 1 },
        { text: "She must sleep before nine.",      difficulty: 2 },
        { text: "You must close the dark curtains.", difficulty: 2 },
        { text: "They must fold their blankets.",   difficulty: 2 },
        { text: "He must find his pillows.",        difficulty: 3 }
      ]
    },
    {
      id: "l1-was-were", name: "was and were", unit: 17,
      structure: "I / he / she / it was + we / you / they were",
      clozeTarget: CLOZE.bePast,
      errorRules: rules(RULE.wasWere, RULE.plural),
      sentences: [
        { text: "The kitchens were very messy.",    difficulty: 1 },
        { text: "The dishes were in the sink.",     difficulty: 1 },
        { text: "My chores were quite hard.",       difficulty: 2 },
        { text: "The floors were wet after the mop.", difficulty: 2 },
        { text: "The helpers were busy all morning.", difficulty: 2 },
        { text: "The rooms were tidy last night.",  difficulty: 3 }
      ]
    },
    {
      id: "l1-question-words", name: "Who and which", unit: 18,
      structure: "Who for people / Which for things",
      clozeTarget: CLOZE.relative,
      errorRules: rules(RULE.whoWhich, RULE.thirdPerson, RULE.isAre, RULE.superlative),
      sentences: [
        { text: "Which country has the biggest flag?", difficulty: 1 },
        { text: "Who lives in that far city?",      difficulty: 1 },
        { text: "Which language sounds the softest?", difficulty: 2 },
        { text: "Who draws the maps of the world?", difficulty: 2 },
        { text: "Which city is the busiest?",       difficulty: 2 },
        { text: "Who wants the huge world map?",    difficulty: 3 }
      ]
    }
  ],

  phonicsPatterns: [
    { id: "L1p1",  unit: 1,  focus: "Long a spelled ai and ay",
      columns: [{ label: "ai", words: ["rain", "tail", "snail", "train", "paint"] },
                { label: "ay", words: ["day", "play", "stay", "tray", "clay"] }] },
    { id: "L1p2",  unit: 2,  focus: "Long e spelled ee and ea",
      columns: [{ label: "ee", words: ["deep", "green", "sleep", "wheel", "keep"] },
                { label: "ea", words: ["sea", "beach", "leave", "reach", "east"] }] },
    { id: "L1p3",  unit: 3,  focus: "Long i spelled igh and ie",
      columns: [{ label: "igh", words: ["high", "light", "night", "right", "bright"] },
                { label: "ie", words: ["pie", "tie", "lie", "die", "flies"] }] },
    { id: "L1p4",  unit: 4,  focus: "Long o spelled oa and ow",
      columns: [{ label: "oa", words: ["boat", "coat", "goat", "road", "soap"] },
                { label: "ow", words: ["snow", "slow", "grow", "yellow", "window"] }] },
    { id: "L1p5",  unit: 5,  focus: "Long u spelled oo and ue",
      columns: [{ label: "oo", words: ["moon", "soon", "food", "room", "spoon"] },
                { label: "ue", words: ["blue", "glue", "true", "clue", "value"] }] },
    { id: "L1p6",  unit: 6,  focus: "The r sounds: ar and or",
      columns: [{ label: "ar", words: ["car", "star", "farm", "park", "sharp"] },
                { label: "or", words: ["corn", "fork", "born", "short", "storm"] }] },
    { id: "L1p7",  unit: 7,  focus: "The r sounds: er and ir",
      columns: [{ label: "er", words: ["her", "term", "herd", "person", "winter"] },
                { label: "ir", words: ["bird", "girl", "shirt", "third", "first"] }] },
    { id: "L1p8",  unit: 8,  focus: "The r sounds: ur and aw",
      columns: [{ label: "ur", words: ["turn", "burn", "hurt", "curl", "purse"] },
                { label: "aw", words: ["saw", "paw", "draw", "lawn", "crawl"] }] },
    { id: "L1p9",  unit: 9,  focus: "The ow sound: ow and ou",
      columns: [{ label: "ow", words: ["cow", "how", "now", "town", "brown"] },
                { label: "ou", words: ["out", "loud", "cloud", "round", "found"] }] },
    { id: "L1p10", unit: 10, focus: "The oy sound: oi and oy",
      columns: [{ label: "oi", words: ["coin", "join", "boil", "soil", "point"] },
                { label: "oy", words: ["boy", "toy", "joy", "enjoy", "royal"] }] },
    { id: "L1p11", unit: 11, focus: "Longer vowels: air and ear",
      columns: [{ label: "air", words: ["hair", "fair", "chair", "stairs", "repair"] },
                { label: "ear", words: ["near", "hear", "year", "clear", "spear"] }] },
    { id: "L1p12", unit: 12, focus: "Letters that hide a sound: ph and wh",
      columns: [{ label: "ph", words: ["phone", "graph", "photo", "dolphin", "alphabet"] },
                { label: "wh", words: ["when", "what", "wheel", "white", "whisper"] }] },
    { id: "L1p13", unit: 13, focus: "Silent letters: kn and wr",
      columns: [{ label: "kn", words: ["knee", "knot", "know", "knife", "knock"] },
                { label: "wr", words: ["wrap", "wrist", "write", "wrong", "wreck"] }] },
    { id: "L1p14", unit: 14, focus: "Soft sounds: ce and ge",
      columns: [{ label: "ce", words: ["face", "race", "ice", "place", "dance"] },
                { label: "ge", words: ["cage", "page", "large", "change", "orange"] }] },
    { id: "L1p15", unit: 15, focus: "Word endings: le and el",
      columns: [{ label: "le", words: ["table", "apple", "little", "middle", "purple"] },
                { label: "el", words: ["camel", "towel", "tunnel", "level", "travel"] }] },
    { id: "L1p16", unit: 16, focus: "Beginning blends: st and sp",
      columns: [{ label: "st", words: ["stop", "star", "stand", "stone", "story"] },
                { label: "sp", words: ["spin", "spot", "spoon", "sport", "spend"] }] },
    { id: "L1p17", unit: 17, focus: "Beginning blends: tr and cl",
      columns: [{ label: "tr", words: ["tree", "trip", "truck", "trust", "trade"] },
                { label: "cl", words: ["clap", "clean", "climb", "cloth", "clever"] }] },
    { id: "L1p18", unit: 18, focus: "Word endings: ing and ed",
      columns: [{ label: "ing", words: ["going", "asking", "singing", "reading", "helping"] },
                { label: "ed", words: ["asked", "jumped", "landed", "wanted", "painted"] }] }
  ]
});
