/* LEVEL 4 - "Discoverers", ages 9-10. SAMPLE CONTENT.
 *
 * Subject English: the vocabulary is drawn from science and history
 * rather than daily life, sentences carry two clauses, and the spelling
 * strand is built almost entirely from Greek and Latin word parts - the
 * point being that a child who knows "tele" and "scope" can read a word
 * nobody has taught them.
 */

defineLevel({
  level: 4,
  code: "4",
  label: "Level 4",
  name: "Discoverers",
  ages: "9-10",
  defaults: { count: 10, lineStyle: "solid", lineSize: "sm", textSize: "sm", maxDifficulty: 3 },

  units: [
    { id: "L4u1",  number: 1,  title: "Bright Ideas",      bigQuestion: "Who invents the things we use?", icon: "\u{1F4A1}" },
    { id: "L4u2",  number: 2,  title: "Ocean Life",        bigQuestion: "What lives in the deep sea?",    icon: "\u{1F40B}" },
    { id: "L4u3",  number: 3,  title: "Ancient Rome",      bigQuestion: "How did Rome rule so much?",     icon: "\u{1F3DB}️" },
    { id: "L4u4",  number: 4,  title: "The Water Cycle",   bigQuestion: "Where does rain come from?",     icon: "\u{1F4A7}" },
    { id: "L4u5",  number: 5,  title: "Sound",             bigQuestion: "How does sound reach your ear?", icon: "\u{1F50A}" },
    { id: "L4u6",  number: 6,  title: "Forces",            bigQuestion: "What makes things move?",        icon: "\u{1F9F2}" },
    { id: "L4u7",  number: 7,  title: "The Vikings",       bigQuestion: "Why did the Vikings sail?",      icon: "\u{1F6E1}️" },
    { id: "L4u8",  number: 8,  title: "Healthy Eating",    bigQuestion: "What does a body need?",         icon: "\u{1F957}" },
    { id: "L4u9",  number: 9,  title: "Pollination",       bigQuestion: "How do plants make seeds?",      icon: "\u{1F41D}" },
    { id: "L4u10", number: 10, title: "Electricity",       bigQuestion: "How does a circuit work?",       icon: "\u{26A1}" },
    { id: "L4u11", number: 11, title: "The Solar System",  bigQuestion: "What else orbits the sun?",      icon: "\u{1FA90}" },
    { id: "L4u12", number: 12, title: "Rocks and Fossils", bigQuestion: "How do we read the past in stone?", icon: "\u{1F9B4}" },
    { id: "L4u13", number: 13, title: "Polar Explorers",   bigQuestion: "Why go where nothing grows?",    icon: "\u{1F9CA}" },
    { id: "L4u14", number: 14, title: "Newspapers",        bigQuestion: "How do we know what is true?",   icon: "\u{1F4F0}" },
    { id: "L4u15", number: 15, title: "The Skeleton",      bigQuestion: "What holds you up?",             icon: "\u{1F9B4}" },
    { id: "L4u16", number: 16, title: "Climate Change",    bigQuestion: "Why is the earth warming?",      icon: "\u{1F321}️" },
    { id: "L4u17", number: 17, title: "Ancient Greece",    bigQuestion: "What did Greece give us?",       icon: "\u{1F3DB}️" },
    { id: "L4u18", number: 18, title: "Storytelling",      bigQuestion: "What makes a story last?",       icon: "\u{1F4D6}" }
  ],

  vocab: [
    { word: "invention", pos: "n",  unit: 1, cat: "a made thing", definition: "something new that somebody has created", example: "The invention changed daily life." },
    { word: "prototype", pos: "n",  unit: 1, cat: "a made thing", definition: "the first working model of a new design", example: "The prototype still had faults." },
    { word: "mechanism", pos: "n",  unit: 1, cat: "a made thing", definition: "the moving parts that make something work", example: "The mechanism jammed twice." },
    { word: "patent",   pos: "n",   unit: 1, cat: "a made thing", definition: "a legal right to be the only maker of something", example: "She filed a patent quickly." },
    { word: "engineer", pos: "n",   unit: 1, cat: "a person", definition: "a person who designs and builds machines", example: "The engineer solved the problem." },
    { word: "pioneer",  pos: "n",   unit: 1, cat: "a person", definition: "one of the first people to do something", example: "She was a pioneer of flight." },
    { word: "refine",   pos: "v",   unit: 1, cat: "an action", definition: "to improve something by small changes", example: "They refine the design each year." },
    { word: "ingenious", pos: "adj", unit: 1, cat: "a describing word", definition: "very clever and original", example: "It is an ingenious solution." },

    { word: "reef",     pos: "n",   unit: 2, cat: "a sea place", definition: "a ridge of coral or rock under the sea", example: "The reef shelters young fish." },
    { word: "trench",   pos: "n",   unit: 2, cat: "a sea place", definition: "a deep narrow valley on the sea floor", example: "The trench is utterly dark." },
    { word: "shoal",    pos: "n",   unit: 2, cat: "a sea place", definition: "a large group of fish swimming together", example: "A shoal turned as one." },
    { word: "plankton", pos: "n",   unit: 2, cat: "a sea creature", definition: "tiny drifting organisms at the base of sea food chains", example: "Whales filter plankton daily." },
    { word: "mammal",   pos: "n",   unit: 2, cat: "a sea creature", definition: "an animal that feeds its young on milk", example: "A dolphin is a mammal." },
    { word: "predator", pos: "n",   unit: 2, cat: "a sea creature", definition: "an animal that hunts others for food", example: "The shark is a patient predator." },
    { word: "submerge", pos: "v",   unit: 2, cat: "an action", definition: "to go completely under water", example: "Submarines submerge for hours." },
    { word: "immense",  pos: "adj", unit: 2, cat: "a describing word", definition: "extremely large",       example: "The ocean is immense." },

    { word: "emperor",  pos: "n",   unit: 3, cat: "a person", definition: "the ruler of an empire",         example: "The emperor built new roads." },
    { word: "senator",  pos: "n",   unit: 3, cat: "a person", definition: "a member of the council that advised Rome", example: "One senator argued for peace." },
    { word: "legion",   pos: "n",   unit: 3, cat: "an army word", definition: "a large unit of Roman soldiers", example: "The legion marched at dawn." },
    { word: "soldier",  pos: "n",   unit: 3, cat: "a person", definition: "a member of an army",            example: "Each soldier carried a heavy pack." },
    { word: "fortress", pos: "n",   unit: 3, cat: "a building", definition: "a strongly defended building",  example: "The fortress guarded the pass." },
    { word: "aqueduct", pos: "n",   unit: 3, cat: "a building", definition: "a channel built to carry water a long way", example: "The aqueduct crossed the valley." },
    { word: "conquer",  pos: "v",   unit: 3, cat: "an action", definition: "to take control of a land by force", example: "Armies conquer and then rebuild." },
    { word: "mighty",   pos: "adj", unit: 3, cat: "a describing word", definition: "very powerful and strong", example: "It was a mighty empire." },

    { word: "evaporate", pos: "v",  unit: 4, cat: "a water action", definition: "to change from liquid into vapour", example: "Puddles evaporate in sunshine." },
    { word: "condense", pos: "v",   unit: 4, cat: "a water action", definition: "to change from vapour back into liquid", example: "Steam will condense on cold glass." },
    { word: "precipitate", pos: "v", unit: 4, cat: "a water action", definition: "to fall as rain, hail or snow", example: "Clouds precipitate over the hills." },
    { word: "vapour",   pos: "n",   unit: 4, cat: "a water thing", definition: "water in the form of gas",   example: "Warm air holds more vapour." },
    { word: "reservoir", pos: "n",  unit: 4, cat: "a water thing", definition: "a lake built to store water", example: "The reservoir is nearly full." },
    { word: "moisture", pos: "n",   unit: 4, cat: "a water thing", definition: "small amounts of water in air or soil", example: "The moisture helps seeds sprout." },
    { word: "cycle",    pos: "n",   unit: 4, cat: "a science word", definition: "a set of events that repeats forever", example: "The cycle never truly stops." },
    { word: "constant", pos: "adj", unit: 4, cat: "a describing word", definition: "happening all the time without change", example: "The flow is constant." },

    { word: "vibration", pos: "n",  unit: 5, cat: "a sound word", definition: "a fast shaking movement that makes sound", example: "The vibration shook the table." },
    { word: "pitch",    pos: "n",   unit: 5, cat: "a sound word", definition: "how high or low a sound is",  example: "The pitch rose sharply." },
    { word: "volume",   pos: "n",   unit: 5, cat: "a sound word", definition: "how loud or quiet a sound is", example: "Turn the volume down." },
    { word: "echo",     pos: "n",   unit: 5, cat: "a sound word", definition: "a sound that bounces back to you", example: "The echo came back twice." },
    { word: "eardrum",  pos: "n",   unit: 5, cat: "a body part", definition: "the thin skin inside the ear that shakes", example: "The eardrum picks up waves." },
    { word: "insulate", pos: "v",   unit: 5, cat: "an action", definition: "to block sound or heat from passing", example: "Thick walls insulate the room." },
    { word: "muffled",  pos: "adj", unit: 5, cat: "a describing word", definition: "made quieter and less clear", example: "Their voices sounded muffled." },
    { word: "audible",  pos: "adj", unit: 5, cat: "a describing word", definition: "loud enough to be heard", example: "The alarm was barely audible." },

    { word: "gravity",  pos: "n",   unit: 6, cat: "a force", definition: "the pull that draws things towards the earth", example: "Gravity pulls the apple down." },
    { word: "friction", pos: "n",   unit: 6, cat: "a force", definition: "the force that slows sliding surfaces", example: "Friction wears the tyres out." },
    { word: "magnetism", pos: "n",  unit: 6, cat: "a force", definition: "the force that pulls iron towards a magnet", example: "Magnetism holds the note up." },
    { word: "thrust",   pos: "n",   unit: 6, cat: "a force", definition: "the push that drives something forward", example: "The thrust lifted the rocket." },
    { word: "resistance", pos: "n", unit: 6, cat: "a force", definition: "a force that works against movement", example: "Air resistance slows the fall." },
    { word: "accelerate", pos: "v", unit: 6, cat: "an action", definition: "to go faster and faster",        example: "Cars accelerate down the hill." },
    { word: "balanced", pos: "adj", unit: 6, cat: "a describing word", definition: "with equal forces on each side", example: "The forces are balanced." },
    { word: "rigid",    pos: "adj", unit: 6, cat: "a describing word", definition: "stiff and impossible to bend", example: "The frame is rigid." },

    { word: "longship", pos: "n",   unit: 7, cat: "a viking thing", definition: "a narrow fast ship with a single sail", example: "The longship slid onto the sand." },
    { word: "raid",     pos: "n",   unit: 7, cat: "a viking thing", definition: "a sudden attack to take goods", example: "The raid lasted one morning." },
    { word: "settlement", pos: "n", unit: 7, cat: "a viking thing", definition: "a place where people build homes and stay", example: "The settlement grew quickly." },
    { word: "saga",     pos: "n",   unit: 7, cat: "a viking thing", definition: "a long story of heroes told aloud", example: "The saga names forty warriors." },
    { word: "trader",   pos: "n",   unit: 7, cat: "a person", definition: "a person who buys and sells across countries", example: "A trader carried amber south." },
    { word: "warrior",  pos: "n",   unit: 7, cat: "a person", definition: "a person trained to fight",       example: "Each warrior carried an axe." },
    { word: "navigate", pos: "v",   unit: 7, cat: "an action", definition: "to find the way on a long journey", example: "They navigate by the stars." },
    { word: "fearless", pos: "adj", unit: 7, cat: "a describing word", definition: "showing no fear at all",  example: "The crew seemed fearless." },

    { word: "protein",  pos: "n",   unit: 8, cat: "a nutrient", definition: "the part of food that builds and repairs you", example: "Beans contain useful protein." },
    { word: "vitamin",  pos: "n",   unit: 8, cat: "a nutrient", definition: "a substance in food you need in small amounts", example: "Oranges supply vitamin C." },
    { word: "mineral",  pos: "n",   unit: 8, cat: "a nutrient", definition: "a simple substance the body needs, such as iron", example: "Milk provides one useful mineral." },
    { word: "fibre",    pos: "n",   unit: 8, cat: "a nutrient", definition: "the rough part of plants that helps digestion", example: "Wholemeal bread has fibre." },
    { word: "portion",  pos: "n",   unit: 8, cat: "a food word", definition: "the amount of food served at one time", example: "That portion is too large." },
    { word: "balance",  pos: "n",   unit: 8, cat: "a food word", definition: "having the right amount of each thing", example: "A good balance matters most." },
    { word: "digest",   pos: "v",   unit: 8, cat: "an action", definition: "to break food down inside the body", example: "We digest fruit quite fast." },
    { word: "nutritious", pos: "adj", unit: 8, cat: "a describing word", definition: "full of the things a body needs", example: "Lentils are very nutritious." },

    { word: "pollen",   pos: "n",   unit: 9, cat: "a flower part", definition: "the fine dust a flower makes to fertilise others", example: "Pollen sticks to the bee." },
    { word: "nectar",   pos: "n",   unit: 9, cat: "a flower part", definition: "the sweet liquid that attracts insects", example: "The nectar draws insects in." },
    { word: "stamen",   pos: "n",   unit: 9, cat: "a flower part", definition: "the part of a flower that makes pollen", example: "Each stamen carries gold dust." },
    { word: "petal",    pos: "n",   unit: 9, cat: "a flower part", definition: "one coloured leaf of a flower head", example: "A petal drifted to the ground." },
    { word: "insect",   pos: "n",   unit: 9, cat: "a creature", definition: "a small animal with six legs",   example: "One insect visited each bloom." },
    { word: "pollinate", pos: "v",  unit: 9, cat: "an action", definition: "to carry pollen from one flower to another", example: "Bees pollinate the orchard." },
    { word: "fertilise", pos: "v",  unit: 9, cat: "an action", definition: "to join pollen with a seed cell so a seed forms", example: "The grains fertilise the flower." },
    { word: "abundant", pos: "adj", unit: 9, cat: "a describing word", definition: "present in very large amounts", example: "Blossom is abundant in May." },

    { word: "circuit",  pos: "n",   unit: 10, cat: "an electrical thing", definition: "a complete loop that electricity can flow round", example: "The circuit was not complete." },
    { word: "current",  pos: "n",   unit: 10, cat: "an electrical thing", definition: "the flow of electricity through a wire", example: "The current melted the wire." },
    { word: "voltage",  pos: "n",   unit: 10, cat: "an electrical thing", definition: "the force that pushes electricity along", example: "Higher voltage means more danger." },
    { word: "conductor", pos: "n",  unit: 10, cat: "an electrical thing", definition: "a material that lets electricity pass", example: "Copper is a good conductor." },
    { word: "insulator", pos: "n",  unit: 10, cat: "an electrical thing", definition: "a material that stops electricity passing", example: "Rubber is a useful insulator." },
    { word: "generate", pos: "v",   unit: 10, cat: "an action", definition: "to produce power or energy",     example: "Turbines generate clean power." },
    { word: "connect",  pos: "v",   unit: 10, cat: "an action", definition: "to join two things so something can pass", example: "Connect the wires carefully." },
    { word: "faulty",   pos: "adj", unit: 10, cat: "a describing word", definition: "not working as it should", example: "The switch is faulty." },

    { word: "orbit",    pos: "n",   unit: 11, cat: "a space word", definition: "the curved path one object takes around another", example: "Its orbit takes two years." },
    { word: "asteroid", pos: "n",   unit: 11, cat: "a space word", definition: "a rocky object that circles the sun", example: "The asteroid passed harmlessly." },
    { word: "comet",    pos: "n",   unit: 11, cat: "a space word", definition: "an icy body that grows a bright tail", example: "The comet returns every century." },
    { word: "galaxy",   pos: "n",   unit: 11, cat: "a space word", definition: "an enormous group of stars held together", example: "Our galaxy is a spiral." },
    { word: "satellite", pos: "n",  unit: 11, cat: "a space word", definition: "an object that circles a planet",  example: "The satellite sends pictures back." },
    { word: "revolve",  pos: "v",   unit: 11, cat: "an action", definition: "to travel in a circle around something", example: "Planets revolve around the sun." },
    { word: "explore",  pos: "v",   unit: 11, cat: "an action", definition: "to travel somewhere to learn about it", example: "Probes explore the outer planets." },
    { word: "remote",   pos: "adj", unit: 11, cat: "a describing word", definition: "very far away and hard to reach", example: "That moon is remote." },

    { word: "fossil",   pos: "n",   unit: 12, cat: "a rock word", definition: "the shape of an ancient living thing kept in stone", example: "The fossil shows a fern." },
    { word: "sediment", pos: "n",   unit: 12, cat: "a rock word", definition: "material that settles in layers at the bottom", example: "Sediment built up slowly." },
    { word: "quartz",   pos: "n",   unit: 12, cat: "a rock word", definition: "a hard glassy substance found in many rocks", example: "A vein of quartz ran through it." },
    { word: "crystal",  pos: "n",   unit: 12, cat: "a rock word", definition: "a solid with flat faces and a regular shape", example: "One crystal caught the light." },
    { word: "layer",    pos: "n",   unit: 12, cat: "a rock word", definition: "a sheet of material lying over another", example: "Each layer took centuries." },
    { word: "erode",    pos: "v",   unit: 12, cat: "an action", definition: "to wear away slowly by water or wind", example: "Rivers erode soft stone." },
    { word: "compress", pos: "v",   unit: 12, cat: "an action", definition: "to press into a smaller space",   example: "Great weight can compress the mud." },
    { word: "ancient",  pos: "adj", unit: 12, cat: "a describing word", definition: "from an extremely long time ago", example: "These rocks are ancient." },

    { word: "expedition", pos: "n", unit: 13, cat: "a journey word", definition: "an organised journey with a purpose", example: "The expedition left in March." },
    { word: "supplies", pos: "n",   unit: 13, cat: "a journey word", definition: "the food and equipment taken along", example: "Their supplies ran low." },
    { word: "shelter",  pos: "n",   unit: 13, cat: "a journey word", definition: "somewhere that protects you from weather", example: "They dug a snow shelter." },
    { word: "sledge",   pos: "n",   unit: 13, cat: "a journey word", definition: "a vehicle on runners pulled over snow", example: "The sledge carried the tents." },
    { word: "frostbite", pos: "n",  unit: 13, cat: "a danger", definition: "damage to skin caused by extreme cold", example: "Frostbite threatened his fingers." },
    { word: "crevasse", pos: "n",   unit: 13, cat: "a danger", definition: "a deep crack in a sheet of ice",  example: "A crevasse blocked the route." },
    { word: "endure",   pos: "v",   unit: 13, cat: "an action", definition: "to keep going through great hardship", example: "They endure months of dark." },
    { word: "relentless", pos: "adj", unit: 13, cat: "a describing word", definition: "never stopping or softening", example: "The wind was relentless." },

    { word: "headline", pos: "n",   unit: 14, cat: "a newspaper part", definition: "the large title at the top of a report", example: "The headline was misleading." },
    { word: "article",  pos: "n",   unit: 14, cat: "a newspaper part", definition: "a piece of writing about one story", example: "Her article filled two pages." },
    { word: "caption",  pos: "n",   unit: 14, cat: "a newspaper part", definition: "the words printed under a picture", example: "The caption named everybody." },
    { word: "quotation", pos: "n",  unit: 14, cat: "a newspaper part", definition: "the exact words somebody said",  example: "One quotation changed the story." },
    { word: "journalist", pos: "n", unit: 14, cat: "a person", definition: "a person who writes news reports", example: "The journalist checked her facts." },
    { word: "witness",  pos: "n",   unit: 14, cat: "a person", definition: "a person who saw something happen", example: "A witness came forward." },
    { word: "verify",   pos: "v",   unit: 14, cat: "an action", definition: "to check that something is true", example: "Reporters verify every claim." },
    { word: "biased",   pos: "adj", unit: 14, cat: "a describing word", definition: "unfairly favouring one side", example: "That report seems biased." },

    { word: "skull",    pos: "n",   unit: 15, cat: "a bone", definition: "the bone case that protects the brain", example: "The skull is surprisingly thin." },
    { word: "spine",    pos: "n",   unit: 15, cat: "a bone", definition: "the line of small bones down your back", example: "The spine bends easily." },
    { word: "rib",      pos: "n",   unit: 15, cat: "a bone", definition: "one of the curved bones round your chest", example: "He cracked one rib." },
    { word: "joint",    pos: "n",   unit: 15, cat: "a bone", definition: "the place where two bones meet",    example: "That joint aches in winter." },
    { word: "tendon",   pos: "n",   unit: 15, cat: "a body part", definition: "the strong cord that ties muscle to bone", example: "The tendon was inflamed." },
    { word: "cartilage", pos: "n",  unit: 15, cat: "a body part", definition: "the smooth firm tissue that cushions joints", example: "Cartilage stops bones grinding." },
    { word: "support",  pos: "v",   unit: 15, cat: "an action", definition: "to hold the weight of something", example: "Strong legs support the body." },
    { word: "fragile",  pos: "adj", unit: 15, cat: "a describing word", definition: "easily broken or damaged", example: "Older bones are fragile." },

    { word: "emission", pos: "n",   unit: 16, cat: "a climate word", definition: "gas released into the air by burning", example: "Every emission adds up." },
    { word: "greenhouse", pos: "n", unit: 16, cat: "a climate word", definition: "a glass building that traps warmth", example: "The greenhouse stays warm." },
    { word: "atmosphere", pos: "n", unit: 16, cat: "a climate word", definition: "the layer of gases around the earth", example: "The atmosphere is warming." },
    { word: "fuel",     pos: "n",   unit: 16, cat: "a climate word", definition: "material burned to release energy", example: "That fuel produces smoke." },
    { word: "renewable", pos: "adj", unit: 16, cat: "a describing word", definition: "able to be replaced naturally forever", example: "Wind is a renewable source." },
    { word: "drastic",  pos: "adj", unit: 16, cat: "a describing word", definition: "extreme and sudden",     example: "A drastic change is needed." },
    { word: "reduce",   pos: "v",   unit: 16, cat: "an action", definition: "to make smaller in amount",      example: "We must reduce our waste." },
    { word: "conserve", pos: "v",   unit: 16, cat: "an action", definition: "to use carefully so it lasts",   example: "Farmers conserve their water." },

    { word: "democracy", pos: "n",  unit: 17, cat: "an idea", definition: "a system where the people choose their rulers", example: "Athens invented an early democracy." },
    { word: "philosophy", pos: "n", unit: 17, cat: "an idea", definition: "the study of how to think and live", example: "Greek philosophy still matters." },
    { word: "myth",     pos: "n",   unit: 17, cat: "an idea", definition: "an old story explaining the world", example: "Every myth carried a warning." },
    { word: "column",   pos: "n",   unit: 17, cat: "a building part", definition: "a tall stone post holding up a roof", example: "One column still stands." },
    { word: "theatre",  pos: "n",   unit: 17, cat: "a building part", definition: "a place built for watching plays", example: "The theatre seated thousands." },
    { word: "citizen",  pos: "n",   unit: 17, cat: "a person", definition: "a person who belongs to a city or country", example: "Each citizen could vote." },
    { word: "debate",   pos: "v",   unit: 17, cat: "an action", definition: "to argue a question in an organised way", example: "They debate the new law." },
    { word: "influential", pos: "adj", unit: 17, cat: "a describing word", definition: "having a strong effect on others", example: "The idea was influential." },

    { word: "narrator", pos: "n",   unit: 18, cat: "a story word", definition: "the voice that tells the story", example: "The narrator knows everything." },
    { word: "plot",     pos: "n",   unit: 18, cat: "a story word", definition: "the events that make up a story", example: "The plot twists at the end." },
    { word: "setting",  pos: "n",   unit: 18, cat: "a story word", definition: "where and when a story takes place", example: "The setting is a cold island." },
    { word: "conflict", pos: "n",   unit: 18, cat: "a story word", definition: "the problem the characters struggle with", example: "The conflict drives the plot." },
    { word: "resolution", pos: "n", unit: 18, cat: "a story word", definition: "the part where the problem is settled", example: "The resolution felt rushed." },
    { word: "describe", pos: "v",   unit: 18, cat: "an action", definition: "to say what something is like",  example: "Good writers describe with care." },
    { word: "suspense", pos: "n",   unit: 18, cat: "a feeling", definition: "the tense feeling of not knowing what happens", example: "The suspense held us." },
    { word: "vivid",    pos: "adj", unit: 18, cat: "a describing word", definition: "producing very clear pictures in the mind", example: "Her writing is vivid." }
  ],

  grammarPoints: [
    {
      id: "l4-present-perfect", name: "Present perfect", unit: 1,
      structure: "subject + have / has + past participle",
      clozeTarget: CLOZE.presentPerfect,
      errorRules: rules(RULE.presentPerfect, RULE.haveHas, RULE.plural),
      sentences: [
        { text: "Engineers have refined the early prototypes.", difficulty: 1 },
        { text: "She has designed two new mechanisms.",  difficulty: 1 },
        { text: "They have filed several patents already.", difficulty: 2 },
        { text: "He has improved the folding mechanisms.", difficulty: 2 },
        { text: "We have studied the pioneers of flight.", difficulty: 2 },
        { text: "The team has completed its ingenious plans.", difficulty: 3 }
      ]
    },
    {
      id: "l4-adverbs", name: "Adverbs of manner", unit: 2,
      structure: "verb + adverb (usually adjective + -ly)",
      clozeTarget: CLOZE.adverb,
      errorRules: rules(RULE.adverbLy, RULE.plural),
      sentences: [
        { text: "The dolphins swim quickly past the reefs.", difficulty: 1 },
        { text: "Shoals turn suddenly in the current.", difficulty: 1 },
        { text: "Divers descend slowly towards the trenches.", difficulty: 2 },
        { text: "Sharks hunt silently among the rocks.", difficulty: 2 },
        { text: "Whales feed steadily on drifting plankton.", difficulty: 2 },
        { text: "Immense mammals surface gracefully for air.", difficulty: 3 }
      ]
    },
    {
      id: "l4-past-continuous", name: "Past continuous", unit: 3,
      structure: "subject + was / were + verb-ing",
      clozeTarget: CLOZE.beIng,
      errorRules: rules(RULE.ingForm, RULE.wasWere, RULE.plural),
      sentences: [
        { text: "The legions were marching towards the fortress.", difficulty: 1 },
        { text: "A senator was arguing against the war.", difficulty: 1 },
        { text: "Engineers were building a long aqueduct.", difficulty: 2 },
        { text: "The legions were carrying heavy shields.", difficulty: 2 },
        { text: "The emperor was watching from the walls.", difficulty: 2 },
        { text: "Traders were crossing the mighty empire.", difficulty: 3 }
      ]
    },
    {
      id: "l4-passive", name: "The passive", unit: 4,
      structure: "the thing + is / are + past participle",
      clozeTarget: CLOZE.be,
      errorRules: rules(RULE.isAre, RULE.pastParticiple, RULE.plural),
      sentences: [
        { text: "The puddles are warmed by the sun.", difficulty: 1 },
        { text: "Water vapour is carried upwards by air.", difficulty: 1 },
        { text: "The clouds are formed from tiny droplets.", difficulty: 2 },
        { text: "Reservoirs are filled by winter rains.", difficulty: 2 },
        { text: "Moisture is trapped inside the soil.", difficulty: 2 },
        { text: "The cycle is repeated without end.", difficulty: 3 }
      ]
    },
    {
      id: "l4-superlatives", name: "Superlative adjectives", unit: 5,
      structure: "the + adjective-est / the most + adjective",
      clozeTarget: CLOZE.superlative,
      errorRules: rules(RULE.superlative, RULE.isAre, RULE.plural),
      sentences: [
        { text: "This is the loudest sound in the hall.", difficulty: 1 },
        { text: "Thick curtains give the quietest rooms.", difficulty: 1 },
        { text: "That note has the highest pitch of all.", difficulty: 2 },
        { text: "Caves produce the clearest echoes.",   difficulty: 2 },
        { text: "This wall is the thickest of the three.", difficulty: 2 },
        { text: "Soft tiles make the deadest sounds.",  difficulty: 3 }
      ]
    },
    {
      id: "l4-conditionals", name: "If this happens, that will follow", unit: 6,
      structure: "If + present simple, + will + base verb",
      clozeTarget: CLOZE.modal,
      errorRules: rules(RULE.modal, RULE.thirdPerson, RULE.plural),
      sentences: [
        { text: "If you push harder, the box will move.", difficulty: 1 },
        { text: "If friction increases, the wheels will slow.", difficulty: 1 },
        { text: "If the forces balance, nothing will change.", difficulty: 2 },
        { text: "If gravity pulls, the objects will fall.", difficulty: 2 },
        { text: "If the thrust rises, the rocket will climb.", difficulty: 2 },
        { text: "If the frame bends, the joints will fail.", difficulty: 3 }
      ]
    },
    {
      id: "l4-past-irregular", name: "Past simple: irregular verbs", unit: 7,
      structure: "many common verbs do not take -ed",
      clozeTarget: CLOZE.thirdPerson,
      errorRules: rules(RULE.wasWere, RULE.isAre, RULE.prepositionPlace, RULE.plural),
      sentences: [
        { text: "The Vikings built fast wooden longships.", difficulty: 1,
          wrong: ["The Vikings builded fast wooden longships.", "The Vikings build fast wooden longships."] },
        { text: "Traders brought amber to distant markets.", difficulty: 1,
          wrong: ["Traders bringed amber to distant markets.", "Traders bring amber to distant markets."] },
        { text: "The warriors were far from their homes.", difficulty: 2 },
        { text: "They found new lands beyond the sea.",  difficulty: 2,
          wrong: ["They finded new lands beyond the sea.", "They find new lands beyond the sea."] },
        { text: "The settlements were beside the fjords.", difficulty: 2 },
        { text: "Storytellers kept the sagas in their heads.", difficulty: 3,
          wrong: ["Storytellers keeped the sagas in their heads.", "Storytellers keep the sagas in their heads."] }
      ]
    },
    {
      id: "l4-quantifiers", name: "Quantifiers", unit: 8,
      structure: "many / a few + countable, much / a little + uncountable",
      clozeTarget: CLOZE.quantity,
      errorRules: rules(RULE.muchMany, RULE.someAny, RULE.isAre, RULE.plural),
      sentences: [
        { text: "Many vegetables contain useful minerals.", difficulty: 1 },
        { text: "Some portions are far too large.",     difficulty: 1 },
        { text: "Many children need more fibre.",       difficulty: 2 },
        { text: "Some meals lack enough protein.",      difficulty: 2 },
        { text: "Many drinks are full of sugars.",      difficulty: 2 },
        { text: "Few snacks are truly nutritious.",     difficulty: 3 }
      ]
    },
    {
      id: "l4-relative", name: "Relative clauses", unit: 9,
      structure: "the thing + which / who + more information",
      clozeTarget: CLOZE.relative,
      errorRules: rules(RULE.whoWhich, RULE.thirdPerson, RULE.plural),
      sentences: [
        { text: "The insects which visit flowers carry pollen.", difficulty: 1 },
        { text: "Farmers who keep bees protect their orchards.", difficulty: 1 },
        { text: "The flowers which produce nectar attract insects.", difficulty: 2 },
        { text: "Scientists who study petals count the stamens.", difficulty: 2 },
        { text: "The plants which flower early need warmth.", difficulty: 2 },
        { text: "Growers who plant hedges help abundant wildlife.", difficulty: 3 }
      ]
    },
    {
      id: "l4-might-could", name: "might and could", unit: 10,
      structure: "subject + might / could + base verb",
      clozeTarget: CLOZE.modal,
      errorRules: rules(RULE.modal, RULE.plural),
      sentences: [
        { text: "A faulty switch might break the circuits.", difficulty: 1 },
        { text: "Copper wires could carry the current.", difficulty: 1 },
        { text: "The voltage might damage the components.", difficulty: 2 },
        { text: "Rubber gloves could prevent bad shocks.", difficulty: 2 },
        { text: "Loose connections might stop the motors.", difficulty: 2 },
        { text: "Better insulators could reduce the losses.", difficulty: 3 }
      ]
    },
    {
      id: "l4-infinitive", name: "Saying why with to", unit: 11,
      structure: "verb + to + base verb, to give the reason",
      clozeTarget: CLOZE.infinitive,
      errorRules: rules(RULE.infinitive, RULE.plural),
      sentences: [
        { text: "Astronomers use telescopes to study comets.", difficulty: 1 },
        { text: "Probes travel far to photograph the planets.", difficulty: 1 },
        { text: "Engineers launch satellites to send signals.", difficulty: 2 },
        { text: "Scientists watch asteroids to predict their paths.", difficulty: 2 },
        { text: "We build stations to explore remote orbits.", difficulty: 2 },
        { text: "Astronomers map galaxies to measure the distances.", difficulty: 3 }
      ]
    },
    {
      id: "l4-past-simple", name: "Past simple with -ed", unit: 12,
      structure: "subject + verb + -ed",
      clozeTarget: CLOZE.pastEd,
      errorRules: rules(RULE.pastEd, RULE.plural),
      sentences: [
        { text: "Rivers eroded the softest layers first.", difficulty: 1 },
        { text: "Sediment covered the ancient shells.", difficulty: 1 },
        { text: "Great weight compressed the buried mud.", difficulty: 2 },
        { text: "Collectors polished the small crystals.", difficulty: 2 },
        { text: "Scientists dated the deepest fossils.", difficulty: 2 },
        { text: "The layers preserved delicate ferns.",  difficulty: 3 }
      ]
    },
    {
      id: "l4-comparatives", name: "Comparative adjectives", unit: 13,
      structure: "A is + adjective-er / more + adjective + than B",
      clozeTarget: CLOZE.comparative,
      errorRules: rules(RULE.comparative, RULE.isAre, RULE.plural),
      sentences: [
        { text: "The poles are colder than the mountains.", difficulty: 1 },
        { text: "Sledges are slower than modern vehicles.", difficulty: 1 },
        { text: "Their supplies were lighter than ours.", difficulty: 2 },
        { text: "A crevasse is deeper than it looks.", difficulty: 2 },
        { text: "The winds are fiercer than the storms.", difficulty: 2 },
        { text: "Explorers are tougher than most people.", difficulty: 3 }
      ]
    },
    {
      id: "l4-reported", name: "Reporting what people said", unit: 14,
      structure: "she said that + what was said",
      clozeTarget: CLOZE.thirdPerson,
      errorRules: rules(RULE.thirdPerson, RULE.wasWere, RULE.plural),
      sentences: [
        { text: "The witness says that the reports were wrong.", difficulty: 1 },
        { text: "She writes that the headlines were biased.", difficulty: 1 },
        { text: "He claims that the quotations were accurate.", difficulty: 2 },
        { text: "The editor admits that the captions were unclear.", difficulty: 2 },
        { text: "She explains that the articles were checked.", difficulty: 2 },
        { text: "The journalist insists that her facts were verified.", difficulty: 3 }
      ]
    },
    {
      id: "l4-possessive", name: "Showing belonging", unit: 15,
      structure: "the person + 's + their thing",
      clozeTarget: CLOZE.possessive,
      errorRules: rules(RULE.possessive, RULE.isAre, RULE.plural),
      sentences: [
        { text: "The athlete's joints are very flexible.", difficulty: 1 },
        { text: "A baby's bones are surprisingly soft.", difficulty: 1 },
        { text: "The runner's tendons were badly strained.", difficulty: 2 },
        { text: "The patient's ribs are slowly healing.", difficulty: 2 },
        { text: "A dancer's spine is unusually supple.", difficulty: 2 },
        { text: "The climber's fingers were badly bruised.", difficulty: 3 }
      ]
    },
    {
      id: "l4-going-to", name: "going to for plans", unit: 16,
      structure: "subject + am / is / are going to + base verb",
      clozeTarget: CLOZE.goingTo,
      errorRules: rules(RULE.goingTo, RULE.isAre, RULE.plural),
      sentences: [
        { text: "Countries are going to reduce their emissions.", difficulty: 1 },
        { text: "The council is going to plant more trees.", difficulty: 1 },
        { text: "We are going to conserve the local rivers.", difficulty: 2 },
        { text: "The school is going to fit solar panels.", difficulty: 2 },
        { text: "They are going to replace the old fuels.", difficulty: 2 },
        { text: "Engineers are going to build renewable stations.", difficulty: 3 }
      ]
    },
    {
      id: "l4-third-person", name: "Present simple: he, she and it", unit: 17,
      structure: "he / she / it + verb + -s",
      clozeTarget: CLOZE.thirdPerson,
      errorRules: rules(RULE.thirdPerson, RULE.plural),
      sentences: [
        { text: "A citizen votes in the assembly.",     difficulty: 1 },
        { text: "The theatre holds five thousand people.", difficulty: 1 },
        { text: "Each myth explains a natural event.",  difficulty: 2 },
        { text: "Philosophy asks difficult questions.",  difficulty: 2 },
        { text: "One column supports the heavy roof.",  difficulty: 2 },
        { text: "Democracy depends on informed citizens.", difficulty: 3 }
      ]
    },
    {
      id: "l4-questions", name: "Question review", unit: 18,
      structure: "Who / Which / How + question",
      clozeTarget: CLOZE.relative,
      errorRules: rules(RULE.whoWhich, RULE.thirdPerson, RULE.isAre, RULE.superlative),
      sentences: [
        { text: "Which narrator tells the truest story?", difficulty: 1 },
        { text: "Who invents the strangest settings?",  difficulty: 1 },
        { text: "Which conflict feels the most real?",  difficulty: 2 },
        { text: "Who writes the most vivid descriptions?", difficulty: 2 },
        { text: "Which resolution is the most satisfying?", difficulty: 2 },
        { text: "Who builds the greatest suspense of all?", difficulty: 3 }
      ]
    }
  ],

  phonicsPatterns: [
    { id: "L4p1",  unit: 1,  focus: "Word parts: auto (self) and bio (life)",
      columns: [{ label: "auto", words: ["automatic", "autograph", "automobile", "autopilot", "autonomy"] },
                { label: "bio", words: ["biology", "biography", "biosphere", "biodiversity", "antibiotic"] }] },
    { id: "L4p2",  unit: 2,  focus: "Word parts: tele (far) and photo (light)",
      columns: [{ label: "tele", words: ["telephone", "telescope", "telegram", "television", "teleport"] },
                { label: "photo", words: ["photograph", "photocopy", "photosynthesis", "photogenic", "photon"] }] },
    { id: "L4p3",  unit: 3,  focus: "Word parts: aqua (water) and geo (earth)",
      columns: [{ label: "aqua", words: ["aquarium", "aquatic", "aquaplane", "aqualung", "aquamarine"] },
                { label: "geo", words: ["geography", "geology", "geometry", "geothermal", "geologist"] }] },
    { id: "L4p4",  unit: 4,  focus: "Word parts: trans (across) and inter (between)",
      columns: [{ label: "trans", words: ["translate", "transfer", "transform", "transmit", "transparent"] },
                { label: "inter", words: ["internet", "interact", "international", "interview", "interrupt"] }] },
    { id: "L4p5",  unit: 5,  focus: "Word parts: pre (before) and post (after)",
      columns: [{ label: "pre", words: ["predict", "prepare", "prevent", "preview", "prehistoric"] },
                { label: "post", words: ["postpone", "postcard", "postscript", "postgraduate", "postwar"] }] },
    { id: "L4p6",  unit: 6,  focus: "Word parts: anti (against) and semi (half)",
      columns: [{ label: "anti", words: ["antiseptic", "antifreeze", "antisocial", "antidote", "antibody"] },
                { label: "semi", words: ["semicircle", "semifinal", "semicolon", "semitone", "semiquaver"] }] },
    { id: "L4p7",  unit: 7,  focus: "Word parts: micro (small) and mega (huge)",
      columns: [{ label: "micro", words: ["microscope", "microphone", "microwave", "microchip", "microbe"] },
                { label: "mega", words: ["megaphone", "megabyte", "megastore", "megawatt", "megalith"] }] },
    { id: "L4p8",  unit: 8,  focus: "Word parts: ject (throw) and port (carry)",
      columns: [{ label: "ject", words: ["project", "reject", "inject", "object", "eject"] },
                { label: "port", words: ["import", "export", "portable", "support", "porter"] }] },
    { id: "L4p9",  unit: 9,  focus: "Word parts: struct (build) and dict (say)",
      columns: [{ label: "struct", words: ["construct", "structure", "instruct", "destruct", "obstruct"] },
                { label: "dict", words: ["dictionary", "dictate", "verdict", "contradict", "dictator"] }] },
    { id: "L4p10", unit: 10, focus: "Word parts: scribe (write) and spect (look)",
      columns: [{ label: "scrib", words: ["describe", "prescribe", "subscribe", "inscribe", "scribble"] },
                { label: "spect", words: ["inspect", "respect", "spectator", "spectacle", "suspect"] }] },
    { id: "L4p11", unit: 11, focus: "Word parts: form (shape) and vis (see)",
      columns: [{ label: "form", words: ["uniform", "reform", "formal", "format", "formation"] },
                { label: "vis", words: ["visible", "vision", "visual", "revise", "advise"] }] },
    { id: "L4p12", unit: 12, focus: "Endings that sound the same: our and or",
      columns: [{ label: "our", words: ["colour", "favour", "honour", "neighbour", "humour"] },
                { label: "or", words: ["doctor", "actor", "mirror", "error", "terror"] }] },
    { id: "L4p13", unit: 13, focus: "Word parts: mit and miss (send)",
      columns: [{ label: "mit", words: ["submit", "admit", "commit", "omit", "permit"] },
                { label: "miss", words: ["dismiss", "permission", "admission", "missile", "missionary"] }] },
    { id: "L4p14", unit: 14, focus: "Word parts: cred (believe) and fid (trust)",
      columns: [{ label: "cred", words: ["credit", "credible", "incredible", "credential", "creditor"] },
                { label: "fid", words: ["confide", "confident", "confidence", "fidelity", "infidel"] }] },
    { id: "L4p15", unit: 15, focus: "Word parts: duc (lead) and tract (pull)",
      columns: [{ label: "duc", words: ["produce", "reduce", "introduce", "conduct", "education"] },
                { label: "tract", words: ["attract", "extract", "subtract", "contract", "tractor"] }] },
    { id: "L4p16", unit: 16, focus: "Endings that sound the same: ary and ory",
      columns: [{ label: "ary", words: ["necessary", "ordinary", "primary", "summary", "boundary"] },
                { label: "ory", words: ["history", "factory", "victory", "memory", "territory"] }] },
    { id: "L4p17", unit: 17, focus: "Endings that sound the same: ent and ant",
      columns: [{ label: "ent", words: ["student", "silent", "different", "present", "accident"] },
                { label: "ant", words: ["important", "assistant", "distant", "elegant", "brilliant"] }] },
    { id: "L4p18", unit: 18, focus: "Endings that sound the same: ial and ual",
      columns: [{ label: "ial", words: ["special", "official", "material", "initial", "financial"] },
                { label: "ual", words: ["usual", "actual", "annual", "individual", "gradual"] }] }
  ]
});
