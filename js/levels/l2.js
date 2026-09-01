/* LEVEL 2 - "Movers", ages 6-7. SAMPLE CONTENT.
 *
 * The year the past tense arrives. Sentences grow to two ideas, the
 * phonics strand moves from single sounds to spelling patterns and the
 * first suffixes, and the grammar walks from present simple through
 * was/were and -ed into the two futures.
 */

defineLevel({
  level: 2,
  code: "2",
  label: "Level 2",
  name: "Movers",
  ages: "6-7",
  defaults: { count: 8, lineStyle: "hand", lineSize: "lg", textSize: "md", maxDifficulty: 2 },

  units: [
    { id: "L2u1",  number: 1,  title: "My Family Tree", bigQuestion: "Who is in your family?",        icon: "\u{1F333}" },
    { id: "L2u2",  number: 2,  title: "Food We Eat",    bigQuestion: "Where does food come from?",    icon: "\u{1F9C0}" },
    { id: "L2u3",  number: 3,  title: "Around Town",    bigQuestion: "What is in our town?",          icon: "\u{1F3D9}️" },
    { id: "L2u4",  number: 4,  title: "Growing Things", bigQuestion: "How does a seed become a plant?", icon: "\u{1F331}" },
    { id: "L2u5",  number: 5,  title: "Wild Animals",   bigQuestion: "Who lives in the forest?",      icon: "\u{1F98A}" },
    { id: "L2u6",  number: 6,  title: "Weather Watch",  bigQuestion: "Can we know the weather?",      icon: "\u{26C8}️" },
    { id: "L2u7",  number: 7,  title: "At the Market",  bigQuestion: "How do we buy and sell?",       icon: "\u{1F6D2}" },
    { id: "L2u8",  number: 8,  title: "Music",          bigQuestion: "How do we make music?",         icon: "\u{1F3B8}" },
    { id: "L2u9",  number: 9,  title: "Holidays",       bigQuestion: "Where shall we go?",            icon: "\u{1F9F3}" },
    { id: "L2u10", number: 10, title: "The Human Body", bigQuestion: "How does your body work?",      icon: "\u{1FAC0}" },
    { id: "L2u11", number: 11, title: "Machines",       bigQuestion: "What makes machines move?",     icon: "\u{2699}️" },
    { id: "L2u12", number: 12, title: "Water",          bigQuestion: "Where does water go?",          icon: "\u{1F30A}" },
    { id: "L2u13", number: 13, title: "Minibeasts",     bigQuestion: "Who lives under a stone?",      icon: "\u{1F41B}" },
    { id: "L2u14", number: 14, title: "Fairy Tales",    bigQuestion: "What makes a good story?",      icon: "\u{1F3F0}" },
    { id: "L2u15", number: 15, title: "Keeping Fit",    bigQuestion: "How do we stay healthy?",       icon: "\u{1F3C3}" },
    { id: "L2u16", number: 16, title: "Recycling",      bigQuestion: "Where does rubbish go?",        icon: "\u{267B}️" },
    { id: "L2u17", number: 17, title: "Space",          bigQuestion: "What is above the sky?",        icon: "\u{1F680}" },
    { id: "L2u18", number: 18, title: "Festivals",      bigQuestion: "Why do we celebrate?",          icon: "\u{1F386}" }
  ],

  vocab: [
    { word: "grandma", pos: "n",   unit: 1, cat: "a family member", definition: "your mother's or father's mother", example: "My grandma tells good stories." },
    { word: "grandpa", pos: "n",   unit: 1, cat: "a family member", definition: "your mother's or father's father", example: "My grandpa grows carrots." },
    { word: "uncle",   pos: "n",   unit: 1, cat: "a family member", definition: "the brother of your mother or father", example: "My uncle lives abroad." },
    { word: "aunt",    pos: "n",   unit: 1, cat: "a family member", definition: "the sister of your mother or father", example: "My aunt drives a taxi." },
    { word: "cousin",  pos: "n",   unit: 1, cat: "a family member", definition: "the child of your uncle or aunt", example: "My cousin is my age." },
    { word: "twin",    pos: "n",   unit: 1, cat: "a family member", definition: "one of two children born on the same day", example: "Her twin looks the same." },
    { word: "parent",  pos: "n",   unit: 1, cat: "a family word", definition: "a mother or a father",   example: "Each parent signed the form." },
    { word: "family",  pos: "n",   unit: 1, cat: "a family word", definition: "the people you are related to", example: "Our family eats together." },

    { word: "cheese",  pos: "n",   unit: 2, cat: "a food", definition: "a solid food made from milk",   example: "The cheese smells strong." },
    { word: "butter",  pos: "n",   unit: 2, cat: "a food", definition: "a soft yellow fat spread on bread", example: "Spread the butter thinly." },
    { word: "honey",   pos: "n",   unit: 2, cat: "a food", definition: "the sweet syrup that bees make", example: "I like honey on toast." },
    { word: "soup",    pos: "n",   unit: 2, cat: "a food", definition: "a hot liquid food eaten with a spoon", example: "The soup was too hot." },
    { word: "pasta",   pos: "n",   unit: 2, cat: "a food", definition: "shapes made from flour and boiled", example: "We cooked pasta for supper." },
    { word: "meal",    pos: "n",   unit: 2, cat: "a food word", definition: "the food you eat at one time", example: "Breakfast is my best meal." },
    { word: "tasty",   pos: "adj", unit: 2, cat: "a describing word", definition: "having a good flavour", example: "That pie was very tasty." },
    { word: "hungry",  pos: "adj", unit: 2, cat: "a describing word", definition: "wanting to eat",      example: "I feel hungry already." },

    { word: "bank",    pos: "n",   unit: 3, cat: "a place in town", definition: "the building where money is kept", example: "The bank shuts at four." },
    { word: "market",  pos: "n",   unit: 3, cat: "a place in town", definition: "a place where people buy and sell", example: "The market opens early." },
    { word: "hospital", pos: "n",  unit: 3, cat: "a place in town", definition: "the building where ill people are treated", example: "The hospital is very large." },
    { word: "museum",  pos: "n",   unit: 3, cat: "a place in town", definition: "a building where old things are shown", example: "We went to the museum." },
    { word: "bridge",  pos: "n",   unit: 3, cat: "a place in town", definition: "a road built over a river", example: "We walked across the bridge." },
    { word: "road",    pos: "n",   unit: 3, cat: "a town word", definition: "the hard strip that traffic uses", example: "This road is very steep." },
    { word: "visit",   pos: "v",   unit: 3, cat: "an action", definition: "to go and see a place or person", example: "We visit our cousins often." },
    { word: "modern",  pos: "adj", unit: 3, cat: "a describing word", definition: "new, not from long ago", example: "That is a modern building." },

    { word: "root",    pos: "n",   unit: 4, cat: "a plant part", definition: "the part of a plant under the ground", example: "The root drinks water." },
    { word: "stem",    pos: "n",   unit: 4, cat: "a plant part", definition: "the long part that holds a plant up", example: "The stem is tall and green." },
    { word: "leaf",    pos: "n",   unit: 4, cat: "a plant part", definition: "the flat green part of a plant", example: "One leaf fell off." },
    { word: "petal",   pos: "n",   unit: 4, cat: "a plant part", definition: "one coloured part of a flower", example: "Each petal is bright yellow." },
    { word: "soil",    pos: "n",   unit: 4, cat: "a garden thing", definition: "the brown earth plants grow in", example: "Press the soil down gently." },
    { word: "sunlight", pos: "n",  unit: 4, cat: "a garden thing", definition: "the light that comes from the sun", example: "Plants need sunlight to live." },
    { word: "plant",   pos: "v",   unit: 4, cat: "an action", definition: "to put a seed into the ground", example: "We plant beans in May." },
    { word: "tender",  pos: "adj", unit: 4, cat: "a describing word", definition: "soft and easily damaged", example: "The young shoots are tender." },

    { word: "bear",    pos: "n",   unit: 5, cat: "a wild animal", definition: "a large heavy animal with thick fur", example: "The bear caught a salmon." },
    { word: "wolf",    pos: "n",   unit: 5, cat: "a wild animal", definition: "a wild animal that hunts in a pack", example: "A wolf howled at dusk." },
    { word: "fox",     pos: "n",   unit: 5, cat: "a wild animal", definition: "a red animal with a bushy tail", example: "The fox crossed the field." },
    { word: "deer",    pos: "n",   unit: 5, cat: "a wild animal", definition: "a fast animal with branching horns", example: "One deer watched us quietly." },
    { word: "owl",     pos: "n",   unit: 5, cat: "a wild animal", definition: "a bird that hunts at night",  example: "An owl called from the barn." },
    { word: "forest",  pos: "n",   unit: 5, cat: "a place", definition: "a large area covered with trees",   example: "The forest is very dark." },
    { word: "hunt",    pos: "v",   unit: 5, cat: "an action", definition: "to chase animals for food",       example: "Foxes hunt after dark." },
    { word: "wild",    pos: "adj", unit: 5, cat: "a describing word", definition: "living free, not kept by people", example: "These flowers are wild." },

    { word: "storm",   pos: "n",   unit: 6, cat: "a weather event", definition: "very bad weather with wind and rain", example: "The storm broke a branch." },
    { word: "thunder", pos: "n",   unit: 6, cat: "a weather event", definition: "the loud noise you hear in a storm", example: "The dog fears thunder." },
    { word: "lightning", pos: "n", unit: 6, cat: "a weather event", definition: "a bright flash of electricity in the sky", example: "Lightning lit the whole street." },
    { word: "fog",     pos: "n",   unit: 6, cat: "a weather event", definition: "thick cloud close to the ground", example: "The fog hid the hills." },
    { word: "frost",   pos: "n",   unit: 6, cat: "a weather event", definition: "the thin white ice that forms on cold nights", example: "Frost covered the grass." },
    { word: "forecast", pos: "n",  unit: 6, cat: "a weather word", definition: "a report of what the weather will be", example: "The forecast promised snow." },
    { word: "stormy",  pos: "adj", unit: 6, cat: "a describing word", definition: "windy and wet, with rough weather", example: "It was a stormy night." },
    { word: "freezing", pos: "adj", unit: 6, cat: "a describing word", definition: "cold enough to make ice", example: "The water is freezing." },

    { word: "stall",   pos: "n",   unit: 7, cat: "a market thing", definition: "an open table where goods are sold", example: "That stall sells apples." },
    { word: "basket",  pos: "n",   unit: 7, cat: "a market thing", definition: "a container woven from strips",  example: "My basket is full." },
    { word: "coin",    pos: "n",   unit: 7, cat: "a market thing", definition: "a round piece of metal money",    example: "She dropped one coin." },
    { word: "price",   pos: "n",   unit: 7, cat: "a money word", definition: "how much something costs",          example: "The price is on the label." },
    { word: "change",  pos: "n",   unit: 7, cat: "a money word", definition: "the money you get back",            example: "Count your change carefully." },
    { word: "customer", pos: "n",  unit: 7, cat: "a person", definition: "a person who buys something",           example: "The customer paid quickly." },
    { word: "buy",     pos: "v",   unit: 7, cat: "an action", definition: "to get something by paying for it",    example: "We buy fruit here." },
    { word: "cheap",   pos: "adj", unit: 7, cat: "a describing word", definition: "not costing much money",       example: "These carrots are cheap." },

    { word: "guitar",  pos: "n",   unit: 8, cat: "an instrument", definition: "a wooden instrument with six strings", example: "He plays the guitar." },
    { word: "piano",   pos: "n",   unit: 8, cat: "an instrument", definition: "a large instrument with black and white keys", example: "The piano needs tuning." },
    { word: "violin",  pos: "n",   unit: 8, cat: "an instrument", definition: "a small string instrument played with a bow", example: "Her violin sounds lovely." },
    { word: "flute",   pos: "n",   unit: 8, cat: "an instrument", definition: "a thin instrument you blow across", example: "The flute is silver." },
    { word: "rhythm",  pos: "n",   unit: 8, cat: "a music word", definition: "the pattern of beats in music",   example: "Clap the rhythm with me." },
    { word: "tune",    pos: "n",   unit: 8, cat: "a music word", definition: "a series of notes that make a song", example: "That tune is catchy." },
    { word: "concert", pos: "n",   unit: 8, cat: "a place", definition: "an event where music is performed",    example: "The concert starts at seven." },
    { word: "loud",    pos: "adj", unit: 8, cat: "a describing word", definition: "making a lot of sound",      example: "The drums were too loud." },

    { word: "suitcase", pos: "n",  unit: 9, cat: "a holiday thing", definition: "a case with a handle for clothes", example: "My suitcase is heavy." },
    { word: "passport", pos: "n",  unit: 9, cat: "a holiday thing", definition: "the small book that lets you enter a country", example: "Keep your passport safe." },
    { word: "hotel",   pos: "n",   unit: 9, cat: "a holiday thing", definition: "a building where travellers pay to sleep", example: "The hotel was near the sea." },
    { word: "camera",  pos: "n",   unit: 9, cat: "a holiday thing", definition: "a machine for taking photographs", example: "My camera stopped working." },
    { word: "souvenir", pos: "n",  unit: 9, cat: "a holiday thing", definition: "something you keep to remember a trip", example: "I bought a small souvenir." },
    { word: "pack",    pos: "v",   unit: 9, cat: "an action", definition: "to put things into a bag or case",   example: "We pack the night before." },
    { word: "abroad",  pos: "adv", unit: 9, cat: "a describing word", definition: "in another country",         example: "They travel abroad each year." },
    { word: "sunny",   pos: "adj", unit: 9, cat: "a describing word", definition: "with bright light from the sky", example: "It was a sunny week." },

    { word: "heart",   pos: "n",   unit: 10, cat: "a body part", definition: "the organ that pumps blood",     example: "My heart beats fast." },
    { word: "lung",    pos: "n",   unit: 10, cat: "a body part", definition: "the organ you take air into",    example: "Each lung fills with air." },
    { word: "bone",    pos: "n",   unit: 10, cat: "a body part", definition: "one of the hard parts inside you", example: "He broke a bone." },
    { word: "muscle",  pos: "n",   unit: 10, cat: "a body part", definition: "the soft part that pulls to move you", example: "That muscle aches today." },
    { word: "brain",   pos: "n",   unit: 10, cat: "a body part", definition: "the organ you think with",       example: "Your brain never rests." },
    { word: "skin",    pos: "n",   unit: 10, cat: "a body part", definition: "the outer covering of your body", example: "My skin burns easily." },
    { word: "breathe", pos: "v",   unit: 10, cat: "an action", definition: "to take air in and let it out",    example: "Try to breathe slowly." },
    { word: "healthy", pos: "adj", unit: 10, cat: "a describing word", definition: "well and strong, not ill",  example: "Fruit keeps you healthy." },

    { word: "engine",  pos: "n",   unit: 11, cat: "a machine part", definition: "the part that makes a vehicle move", example: "The engine is very noisy." },
    { word: "wheel",   pos: "n",   unit: 11, cat: "a machine part", definition: "a round part that turns",     example: "One wheel came loose." },
    { word: "motor",   pos: "n",   unit: 11, cat: "a machine part", definition: "a small engine driven by electricity", example: "The motor hums quietly." },
    { word: "switch",  pos: "n",   unit: 11, cat: "a machine part", definition: "the part you press to turn something on", example: "Press the red switch." },
    { word: "screen",  pos: "n",   unit: 11, cat: "a machine part", definition: "the flat surface that shows pictures", example: "The screen went black." },
    { word: "invent",  pos: "v",   unit: 11, cat: "an action", definition: "to make something that did not exist before", example: "They want to invent a robot." },
    { word: "useful",  pos: "adj", unit: 11, cat: "a describing word", definition: "helping you do something", example: "A torch is very useful." },
    { word: "electric", pos: "adj", unit: 11, cat: "a describing word", definition: "worked by electricity",   example: "We have an electric kettle." },

    { word: "river",   pos: "n",   unit: 12, cat: "a place with water", definition: "a wide stream flowing to the sea", example: "The river runs fast." },
    { word: "lake",    pos: "n",   unit: 12, cat: "a place with water", definition: "a large area of water with land all around", example: "The lake froze over." },
    { word: "ocean",   pos: "n",   unit: 12, cat: "a place with water", definition: "one of the huge seas of the world", example: "The ocean looks endless." },
    { word: "stream",  pos: "n",   unit: 12, cat: "a place with water", definition: "a small narrow flow of water", example: "A stream crosses the field." },
    { word: "puddle",  pos: "n",   unit: 12, cat: "a place with water", definition: "a small pool of rain on the ground", example: "He jumped in the puddle." },
    { word: "splash",  pos: "v",   unit: 12, cat: "an action", definition: "to throw water about noisily",     example: "Do not splash your sister." },
    { word: "deep",    pos: "adj", unit: 12, cat: "a describing word", definition: "going a long way down",    example: "That end is very deep." },
    { word: "shallow", pos: "adj", unit: 12, cat: "a describing word", definition: "not going far down",       example: "The shallow water is warm." },

    { word: "ant",     pos: "n",   unit: 13, cat: "a minibeast", definition: "a tiny insect that lives in a big group", example: "An ant carried a crumb." },
    { word: "spider",  pos: "n",   unit: 13, cat: "a minibeast", definition: "a small creature with eight legs", example: "A spider spun a web." },
    { word: "beetle",  pos: "n",   unit: 13, cat: "a minibeast", definition: "an insect with hard shiny wing cases", example: "The beetle hid quickly." },
    { word: "butterfly", pos: "n", unit: 13, cat: "a minibeast", definition: "an insect with large coloured wings", example: "A butterfly landed nearby." },
    { word: "ladybird", pos: "n",  unit: 13, cat: "a minibeast", definition: "a small red beetle with black spots", example: "One ladybird sat on my finger." },
    { word: "wing",    pos: "n",   unit: 13, cat: "an animal part", definition: "the part an insect or bird flies with", example: "Its wing is torn." },
    { word: "crawl",   pos: "v",   unit: 13, cat: "an action", definition: "to move slowly close to the ground", example: "Beetles crawl under stones." },
    { word: "tiny",    pos: "adj", unit: 13, cat: "a describing word", definition: "extremely small",          example: "The eggs are tiny." },

    { word: "castle",  pos: "n",   unit: 14, cat: "a fairy tale word", definition: "a large stone building with thick walls", example: "The castle stood on a hill." },
    { word: "dragon",  pos: "n",   unit: 14, cat: "a fairy tale word", definition: "a story creature that breathes fire", example: "The dragon guarded the gold." },
    { word: "prince",  pos: "n",   unit: 14, cat: "a fairy tale word", definition: "the son of a king or queen", example: "The prince rode away." },
    { word: "princess", pos: "n",  unit: 14, cat: "a fairy tale word", definition: "the daughter of a king or queen", example: "The princess climbed down." },
    { word: "witch",   pos: "n",   unit: 14, cat: "a fairy tale word", definition: "a story person who uses spells", example: "The witch made a potion." },
    { word: "magic",   pos: "n",   unit: 14, cat: "a story word", definition: "power that works in impossible ways", example: "The ring held old magic." },
    { word: "rescue",  pos: "v",   unit: 14, cat: "an action", definition: "to save someone from danger",      example: "They rescue the lost dog." },
    { word: "brave",   pos: "adj", unit: 14, cat: "a describing word", definition: "not showing fear",          example: "The knight was very brave." },

    { word: "exercise", pos: "n",  unit: 15, cat: "a fitness action", definition: "movement that keeps you well", example: "Daily exercise helps a lot." },
    { word: "stretch", pos: "v",   unit: 15, cat: "a fitness action", definition: "to reach out to make yourself longer", example: "Stretch before you run." },
    { word: "jog",     pos: "v",   unit: 15, cat: "a fitness action", definition: "to run slowly for a long way", example: "We jog around the field." },
    { word: "rest",    pos: "v",   unit: 15, cat: "a fitness action", definition: "to stop and let your body recover", example: "You must rest afterwards." },
    { word: "energy",  pos: "n",   unit: 15, cat: "a fitness word", definition: "the power to do things",       example: "Breakfast gives you energy." },
    { word: "heartbeat", pos: "n", unit: 15, cat: "a fitness word", definition: "one push of blood around your body", example: "Count each heartbeat." },
    { word: "fit",     pos: "adj", unit: 15, cat: "a describing word", definition: "healthy and able to move well", example: "Runners are very fit." },
    { word: "sweaty",  pos: "adj", unit: 15, cat: "a describing word", definition: "wet from working hard",     example: "My shirt felt sweaty." },

    { word: "bottle",  pos: "n",   unit: 16, cat: "a recycling word", definition: "a container with a narrow neck", example: "Rinse the bottle first." },
    { word: "plastic", pos: "n",   unit: 16, cat: "a recycling word", definition: "a light material made in factories", example: "Too much plastic is wasted." },
    { word: "rubbish", pos: "n",   unit: 16, cat: "a recycling word", definition: "things thrown away",         example: "Put the rubbish outside." },
    { word: "bin",     pos: "n",   unit: 16, cat: "a recycling word", definition: "a container for things you throw away", example: "The bin is already full." },
    { word: "waste",   pos: "n",   unit: 16, cat: "a recycling word", definition: "material left over and not used", example: "Food waste can rot down." },
    { word: "reuse",   pos: "v",   unit: 16, cat: "an action", definition: "to use something again",            example: "We reuse the paper bags." },
    { word: "sort",    pos: "v",   unit: 16, cat: "an action", definition: "to put things into groups",         example: "Please sort the cans." },
    { word: "clean",   pos: "adj", unit: 16, cat: "a describing word", definition: "with no dirt on it",        example: "The street looks clean." },

    { word: "planet",  pos: "n",   unit: 17, cat: "a space thing", definition: "a large world going around a star", example: "Mars is a red planet." },
    { word: "star",    pos: "n",   unit: 17, cat: "a space thing", definition: "a huge ball of burning gas far away", example: "One star shone brightly." },
    { word: "moon",    pos: "n",   unit: 17, cat: "a space thing", definition: "the round object that circles the earth", example: "The moon was full." },
    { word: "rocket",  pos: "n",   unit: 17, cat: "a space machine", definition: "a machine that flies into space", example: "The rocket left the ground." },
    { word: "astronaut", pos: "n", unit: 17, cat: "a person", definition: "a person who travels into space",    example: "The astronaut waved slowly." },
    { word: "orbit",   pos: "v",   unit: 17, cat: "an action", definition: "to travel around a planet or star", example: "Satellites orbit the earth." },
    { word: "launch",  pos: "v",   unit: 17, cat: "an action", definition: "to send up into the sky",           example: "They launch it at dawn." },
    { word: "distant", pos: "adj", unit: 17, cat: "a describing word", definition: "very far away",             example: "The distant hills look blue." },

    { word: "parade",  pos: "n",   unit: 18, cat: "a festival thing", definition: "a line of people walking through the streets", example: "The parade passed our house." },
    { word: "costume", pos: "n",   unit: 18, cat: "a festival thing", definition: "special clothes worn to dress up", example: "Her costume was gold." },
    { word: "lantern", pos: "n",   unit: 18, cat: "a festival thing", definition: "a light inside a paper or glass case", example: "Each lantern glowed softly." },
    { word: "firework", pos: "n",  unit: 18, cat: "a festival thing", definition: "a device that bursts into coloured light", example: "One firework lit the sky." },
    { word: "drumbeat", pos: "n",  unit: 18, cat: "a festival thing", definition: "the steady sound of a drum", example: "The drumbeat grew louder." },
    { word: "celebrate", pos: "v", unit: 18, cat: "an action", definition: "to do something special for a happy day", example: "We celebrate every spring." },
    { word: "colourful", pos: "adj", unit: 18, cat: "a describing word", definition: "having many bright colours", example: "The flags are colourful." },
    { word: "joyful",  pos: "adj", unit: 18, cat: "a describing word", definition: "full of great happiness",   example: "It was a joyful day." }
  ],

  grammarPoints: [
    {
      id: "l2-possessive-adj", name: "my, your, his and her", unit: 1,
      structure: "my / your / his / her / our / their + thing",
      clozeTarget: CLOZE.thirdPerson,
      errorRules: rules(RULE.isAre, RULE.plural, RULE.thirdPerson),
      sentences: [
        { text: "My cousins are the same age.",     difficulty: 1 },
        { text: "Her twins are very noisy.",        difficulty: 1 },
        { text: "His uncles live in the city.",     difficulty: 2 },
        { text: "Our grandparents are very kind.",  difficulty: 2 },
        { text: "Their parents work at the hospital.", difficulty: 2 },
        { text: "Your aunts are visiting today.",   difficulty: 3 }
      ]
    },
    {
      id: "l2-a-an-some", name: "a, an and some", unit: 2,
      structure: "a / an + one thing, some + more than one",
      clozeTarget: CLOZE.articleOrSome,
      errorRules: rules(RULE.aAn, RULE.someAny, RULE.plural, RULE.thirdPerson),
      sentences: [
        { text: "She wants a piece of cheese.",     difficulty: 1 },
        { text: "He eats an orange every day.",     difficulty: 1 },
        { text: "We need some fresh eggs.",         difficulty: 2 },
        { text: "Mum makes a pot of soup.",         difficulty: 2 },
        { text: "There is an apple in my bag.",     difficulty: 2 },
        { text: "They buy some tasty buns.",        difficulty: 3 }
      ]
    },
    {
      id: "l2-there-any", name: "There is / are with any", unit: 3,
      structure: "There is not any / Are there any + plural?",
      clozeTarget: CLOZE.quantity,
      errorRules: rules(RULE.someAny, RULE.isAre, RULE.plural),
      sentences: [
        { text: "There are some shops near the bank.", difficulty: 1 },
        { text: "Are there any buses to the museum?",  difficulty: 1 },
        { text: "There are some bridges over the river.", difficulty: 2 },
        { text: "Are there any modern roads here?",   difficulty: 2 },
        { text: "There are some visitors at the hospital.", difficulty: 2 },
        { text: "Are there any markets on Sunday?",   difficulty: 3 }
      ]
    },
    {
      id: "l2-third-person", name: "Present simple: he, she and it", unit: 4,
      structure: "he / she / it + verb + -s",
      clozeTarget: CLOZE.thirdPerson,
      errorRules: rules(RULE.thirdPerson, RULE.plural),
      sentences: [
        { text: "A sunflower grows towards the light.", difficulty: 1 },
        { text: "This plant needs water every day.",  difficulty: 1 },
        { text: "The gardener waters the young beans.", difficulty: 2 },
        { text: "A flower opens in the morning sun.", difficulty: 2 },
        { text: "The tall tree drinks water from the soil.", difficulty: 2 },
        { text: "One dry leaf falls onto the path.",  difficulty: 3 }
      ]
    },
    {
      id: "l2-have-got", name: "have got and has got", unit: 5,
      structure: "I / we / they have got + he / she / it has got",
      clozeTarget: CLOZE.haveGot,
      errorRules: rules(RULE.haveHas, RULE.plural),
      sentences: [
        { text: "Wolves have got very sharp teeth.",  difficulty: 1 },
        { text: "The fox has got a bushy tail.",      difficulty: 1 },
        { text: "Owls have got enormous eyes.",       difficulty: 2 },
        { text: "A bear has got heavy paws.",         difficulty: 2 },
        { text: "Deer have got long thin legs.",      difficulty: 2 },
        { text: "The forest has got many paths.",     difficulty: 3 }
      ]
    },
    {
      id: "l2-continuous", name: "Present continuous", unit: 6,
      structure: "subject + am / is / are + verb-ing",
      clozeTarget: CLOZE.beIng,
      errorRules: rules(RULE.ingForm, RULE.isAre, RULE.plural),
      sentences: [
        { text: "The clouds are gathering over the hills.", difficulty: 1 },
        { text: "It is raining on the fields.",      difficulty: 1 },
        { text: "The winds are blowing very hard.",  difficulty: 2 },
        { text: "Frost is forming on the windows.",  difficulty: 2 },
        { text: "The children are watching the storms.", difficulty: 2 },
        { text: "Lightning is flashing above the trees.", difficulty: 3 }
      ]
    },
    {
      id: "l2-much-many", name: "much and many", unit: 7,
      structure: "many + things you can count / much + things you cannot",
      clozeTarget: CLOZE.quantity,
      errorRules: rules(RULE.muchMany, RULE.isAre, RULE.plural),
      sentences: [
        { text: "There are many stalls at the market.", difficulty: 1 },
        { text: "How many coins are in your pocket?", difficulty: 1 },
        { text: "There are many baskets of fruit.",  difficulty: 2 },
        { text: "How many customers are waiting?",   difficulty: 2 },
        { text: "There are many cheap apples today.", difficulty: 2 },
        { text: "How many prices are on the label?", difficulty: 3 }
      ]
    },
    {
      id: "l2-can-permission", name: "can for asking", unit: 8,
      structure: "Can + subject + base verb?",
      clozeTarget: CLOZE.modal,
      errorRules: rules(RULE.modal, RULE.plural),
      sentences: [
        { text: "Can I play the drums today?",       difficulty: 1 },
        { text: "You can borrow my guitar strings.", difficulty: 1 },
        { text: "Can she join the school concerts?", difficulty: 2 },
        { text: "We can learn two new tunes.",       difficulty: 2 },
        { text: "Can they carry the heavy speakers?", difficulty: 2 },
        { text: "He can clap the tricky rhythms.",   difficulty: 3 }
      ]
    },
    {
      id: "l2-was-were", name: "was and were", unit: 9,
      structure: "I / he / she / it was + we / you / they were",
      clozeTarget: CLOZE.bePast,
      errorRules: rules(RULE.wasWere, RULE.plural),
      sentences: [
        { text: "The hotels were near the beaches.", difficulty: 1 },
        { text: "My suitcases were far too heavy.",  difficulty: 1 },
        { text: "The photographs were very clear.",  difficulty: 2 },
        { text: "Our passports were in the drawer.", difficulty: 2 },
        { text: "The souvenirs were quite cheap.",   difficulty: 2 },
        { text: "The sunny days were the best.",     difficulty: 3 }
      ]
    },
    {
      id: "l2-past-regular", name: "Past simple with -ed", unit: 10,
      structure: "subject + verb + -ed",
      clozeTarget: CLOZE.pastEd,
      errorRules: rules(RULE.pastEd, RULE.plural),
      sentences: [
        { text: "The doctor checked my lungs.",      difficulty: 1 },
        { text: "She counted my heartbeats carefully.", difficulty: 1 },
        { text: "We watched the bones on the screen.", difficulty: 2 },
        { text: "The nurse cleaned my grazed knees.", difficulty: 2 },
        { text: "He stretched his aching muscles.",  difficulty: 2 },
        { text: "They measured our healthy hearts.", difficulty: 3 }
      ]
    },
    {
      id: "l2-past-irregular", name: "Past simple: irregular verbs", unit: 11,
      structure: "go became went, make became made - no -ed on these",
      clozeTarget: CLOZE.thirdPerson,
      /* An irregular past cannot be broken by a rule about -ed, because the
         whole point is that it does not take one. The wrong versions here are
         written out: they are the over-regularised forms children actually
         produce ("maked", "builded"), which is the error worth practising. */
      errorRules: rules(RULE.wasWere, RULE.isAre, RULE.prepositionPlace, RULE.plural),
      sentences: [
        { text: "The engines made loud noises.",     difficulty: 1,
          wrong: ["The engines maked loud noises.", "The engines make loud noises."] },
        { text: "He built two small motors.",        difficulty: 1,
          wrong: ["He builded two small motors.", "He build two small motors."] },
        { text: "The wheels were on the workbench.", difficulty: 2 },
        { text: "She found the broken switches.",    difficulty: 2,
          wrong: ["She finded the broken switches.", "She find the broken switches."] },
        { text: "They put the screens in boxes.",    difficulty: 2,
          wrong: ["They putted the screens in boxes.", "They puts the screens in boxes."] },
        { text: "The lights are on the panels.",     difficulty: 3 }
      ]
    },
    {
      id: "l2-comparatives", name: "Comparing two things", unit: 12,
      structure: "A is + adjective-er + than B",
      clozeTarget: CLOZE.comparative,
      errorRules: rules(RULE.comparative, RULE.isAre, RULE.plural),
      sentences: [
        { text: "An ocean is deeper than a lake.",   difficulty: 1 },
        { text: "Streams are narrower than rivers.", difficulty: 1 },
        { text: "A puddle is shallower than a pond.", difficulty: 2 },
        { text: "Rivers are colder than warm pools.", difficulty: 2 },
        { text: "The lake is calmer than the sea.",  difficulty: 2 },
        { text: "Waves are stronger than ripples.",  difficulty: 3 }
      ]
    },
    {
      id: "l2-superlatives", name: "The most of all", unit: 13,
      structure: "the + adjective-est + thing",
      clozeTarget: CLOZE.superlative,
      errorRules: rules(RULE.superlative, RULE.isAre, RULE.plural),
      sentences: [
        { text: "The ant is the smallest minibeast.", difficulty: 1 },
        { text: "Spiders are the quickest hunters.",  difficulty: 1 },
        { text: "That beetle has the hardest shell.", difficulty: 2 },
        { text: "Butterflies have the brightest wings.", difficulty: 2 },
        { text: "This is the tiniest ladybird here.", difficulty: 2 },
        { text: "Snails are the slowest crawlers.",   difficulty: 3 }
      ]
    },
    {
      id: "l2-frequency", name: "always, often and never", unit: 14,
      structure: "subject + always / often / never + verb",
      clozeTarget: CLOZE.thirdPerson,
      errorRules: rules(RULE.thirdPerson, RULE.plural),
      sentences: [
        { text: "The dragon always guards the castles.", difficulty: 1 },
        { text: "A witch often brews strange potions.", difficulty: 1 },
        { text: "The prince never forgets his promises.", difficulty: 2 },
        { text: "The princess always rescues her friends.", difficulty: 2 },
        { text: "Magic often changes the endings.",   difficulty: 2 },
        { text: "A brave knight never runs away.",    difficulty: 3 }
      ]
    },
    {
      id: "l2-should", name: "should for advice", unit: 15,
      structure: "subject + should + base verb",
      clozeTarget: CLOZE.modal,
      errorRules: rules(RULE.modal, RULE.plural),
      sentences: [
        { text: "You should stretch your legs first.", difficulty: 1 },
        { text: "We should drink plenty of drinks.",  difficulty: 1 },
        { text: "She should rest between the races.", difficulty: 2 },
        { text: "They should count their heartbeats.", difficulty: 2 },
        { text: "He should eat healthy meals.",       difficulty: 2 },
        { text: "You should jog around the fields.",  difficulty: 3 }
      ]
    },
    {
      id: "l2-going-to", name: "going to for plans", unit: 16,
      structure: "subject + am / is / are going to + base verb",
      clozeTarget: CLOZE.goingTo,
      errorRules: rules(RULE.goingTo, RULE.isAre, RULE.plural),
      sentences: [
        { text: "We are going to sort the bottles.", difficulty: 1 },
        { text: "She is going to reuse those bags.", difficulty: 1 },
        { text: "They are going to empty the bins.", difficulty: 2 },
        { text: "He is going to collect the cans.",  difficulty: 2 },
        { text: "I am going to wash the plastic pots.", difficulty: 2 },
        { text: "The class is going to cut its waste.", difficulty: 3 }
      ]
    },
    {
      id: "l2-will", name: "will for the future", unit: 17,
      structure: "subject + will + base verb",
      clozeTarget: CLOZE.modal,
      errorRules: rules(RULE.modal, RULE.plural),
      sentences: [
        { text: "The rocket will reach the stars.",  difficulty: 1 },
        { text: "Astronauts will float in their cabins.", difficulty: 1 },
        { text: "We will watch the distant planets.", difficulty: 2 },
        { text: "The satellites will orbit for years.", difficulty: 2 },
        { text: "She will study the moons carefully.", difficulty: 2 },
        { text: "They will launch two more rockets.", difficulty: 3 }
      ]
    },
    {
      id: "l2-questions", name: "Question words", unit: 18,
      structure: "Who / What / Where / When + question",
      clozeTarget: CLOZE.relative,
      errorRules: rules(RULE.whoWhich, RULE.thirdPerson, RULE.isAre, RULE.plural),
      sentences: [
        { text: "Who carries the bright lanterns?",  difficulty: 1 },
        { text: "Which costume looks the best?",     difficulty: 1 },
        { text: "Who lights the first fireworks?",   difficulty: 2 },
        { text: "Which parade starts at noon?",      difficulty: 2 },
        { text: "Who plays the loud drumbeats?",     difficulty: 2 },
        { text: "Which festivals are the most joyful?", difficulty: 3 }
      ]
    }
  ],

  phonicsPatterns: [
    { id: "L2p1",  unit: 1,  focus: "The ch and j sounds: tch and dge",
      columns: [{ label: "tch", words: ["watch", "catch", "match", "kitchen", "stretch"] },
                { label: "dge", words: ["bridge", "edge", "hedge", "badge", "fudge"] }] },
    { id: "L2p2",  unit: 2,  focus: "Tricky beginnings: wa and qu",
      columns: [{ label: "wa", words: ["water", "wander", "wallet", "swan", "warm"] },
                { label: "qu", words: ["queen", "quick", "quiet", "quilt", "square"] }] },
    { id: "L2p3",  unit: 3,  focus: "Silent letters: mb and gn",
      columns: [{ label: "mb", words: ["lamb", "comb", "climb", "thumb", "crumb"] },
                { label: "gn", words: ["gnaw", "sign", "gnome", "design", "resign"] }] },
    { id: "L2p4",  unit: 4,  focus: "Double letters: ss and zz",
      columns: [{ label: "ss", words: ["miss", "grass", "class", "dress", "press"] },
                { label: "zz", words: ["buzz", "fizz", "jazz", "puzzle", "blizzard"] }] },
    { id: "L2p5",  unit: 5,  focus: "The er sound: ear and eer",
      columns: [{ label: "ear", words: ["earth", "early", "learn", "heard", "search"] },
                { label: "eer", words: ["deer", "cheer", "steer", "career", "engineer"] }] },
    { id: "L2p6",  unit: 6,  focus: "The or sound: au and aw",
      columns: [{ label: "au", words: ["sauce", "autumn", "author", "launch", "haunt"] },
                { label: "aw", words: ["draw", "straw", "yawn", "dawn", "hawk"] }] },
    { id: "L2p7",  unit: 7,  focus: "The oo sounds: ew and oo",
      columns: [{ label: "ew", words: ["new", "few", "blew", "chew", "screw"] },
                { label: "oo", words: ["book", "look", "took", "wood", "foot"] }] },
    { id: "L2p8",  unit: 8,  focus: "The long e sound: ie and y",
      columns: [{ label: "ie", words: ["field", "chief", "brief", "thief", "piece"] },
                { label: "y", words: ["happy", "funny", "silly", "sunny", "windy"] }] },
    { id: "L2p9",  unit: 9,  focus: "Patterns to spot: ght and mp",
      columns: [{ label: "ght", words: ["light", "night", "right", "bright", "fight"] },
                { label: "mp", words: ["jump", "lamp", "camp", "stamp", "damp"] }] },
    { id: "L2p10", unit: 10, focus: "The s sound: ce and se",
      columns: [{ label: "ce", words: ["rice", "mice", "price", "twice", "dance"] },
                { label: "se", words: ["house", "mouse", "please", "cheese", "nurse"] }] },
    { id: "L2p11", unit: 11, focus: "The shun ending: tion and sion",
      columns: [{ label: "tion", words: ["station", "action", "nation", "motion", "question"] },
                { label: "sion", words: ["mission", "mansion", "tension", "passion", "division"] }] },
    { id: "L2p12", unit: 12, focus: "Endings that describe: ous and ful",
      columns: [{ label: "ous", words: ["famous", "nervous", "jealous", "curious", "enormous"] },
                { label: "ful", words: ["helpful", "careful", "useful", "painful", "cheerful"] }] },
    { id: "L2p13", unit: 13, focus: "Endings that change meaning: ly and less",
      columns: [{ label: "ly", words: ["slowly", "quickly", "badly", "sadly", "kindly"] },
                { label: "less", words: ["helpless", "careless", "useless", "hopeless", "endless"] }] },
    { id: "L2p14", unit: 14, focus: "Comparing endings: er and est",
      columns: [{ label: "er", words: ["bigger", "faster", "longer", "taller", "smaller"] },
                { label: "est", words: ["biggest", "fastest", "longest", "tallest", "smallest"] }] },
    { id: "L2p15", unit: 15, focus: "Beginnings that mean again or wrongly: re and mis",
      columns: [{ label: "re", words: ["return", "remove", "replace", "recycle", "reduce"] },
                { label: "mis", words: ["mistake", "misplace", "mislead", "mistrust", "misjudge"] }] },
    { id: "L2p16", unit: 16, focus: "Beginnings that mean not: un and dis",
      columns: [{ label: "un", words: ["unhappy", "unkind", "unlock", "undo", "unfair"] },
                { label: "dis", words: ["dislike", "disagree", "dishonest", "disappear", "discover"] }] },
    { id: "L2p17", unit: 17, focus: "Longer endings: able and ment",
      columns: [{ label: "able", words: ["comfortable", "valuable", "enjoyable", "suitable", "reasonable"] },
                { label: "ment", words: ["movement", "payment", "moment", "argument", "agreement"] }] },
    { id: "L2p18", unit: 18, focus: "Sounds that hide: ph and gh",
      columns: [{ label: "ph", words: ["phone", "graph", "photo", "dolphin", "elephant"] },
                { label: "gh", words: ["laugh", "tough", "cough", "rough", "enough"] }] }
  ]
});
