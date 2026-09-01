/* LEVEL 3 - "Explorers", ages 7-9. SAMPLE CONTENT.
 *
 * Content-led units: the language is carried by geography, history and
 * science topics rather than by everyday situations. The spelling strand
 * turns from sounds to morphology - the suffixes and prefixes that let a
 * child work out a word they have never seen.
 */

defineLevel({
  level: 3,
  code: "3",
  label: "Level 3",
  name: "Explorers",
  ages: "7-9",
  defaults: { count: 8, lineStyle: "solid", lineSize: "md", textSize: "md", maxDifficulty: 3 },

  units: [
    { id: "L3u1",  number: 1,  title: "Animal Homes",      bigQuestion: "Where do animals live?",       icon: "\u{1F43E}" },
    { id: "L3u2",  number: 2,  title: "Wild Weather",      bigQuestion: "How does the weather change?", icon: "\u{1F326}️" },
    { id: "L3u3",  number: 3,  title: "Journeys Long Ago", bigQuestion: "How did people travel?",       icon: "\u{1F9ED}" },
    { id: "L3u4",  number: 4,  title: "Rainforests",       bigQuestion: "Why are rainforests special?", icon: "\u{1F334}" },
    { id: "L3u5",  number: 5,  title: "Inventions",        bigQuestion: "Who makes new things?",        icon: "\u{1F4A1}" },
    { id: "L3u6",  number: 6,  title: "Food Chains",       bigQuestion: "Who eats whom?",               icon: "\u{1F33F}" },
    { id: "L3u7",  number: 7,  title: "Ancient Egypt",     bigQuestion: "How did people live long ago?", icon: "\u{1F3FA}" },
    { id: "L3u8",  number: 8,  title: "Volcanoes",         bigQuestion: "Why do mountains explode?",    icon: "\u{1F30B}" },
    { id: "L3u9",  number: 9,  title: "Oceans",            bigQuestion: "What lives in the deep sea?",  icon: "\u{1F40B}" },
    { id: "L3u10", number: 10, title: "Materials",         bigQuestion: "What are things made of?",     icon: "\u{1F9F1}" },
    { id: "L3u11", number: 11, title: "Light and Dark",    bigQuestion: "How does light travel?",       icon: "\u{1F526}" },
    { id: "L3u12", number: 12, title: "Deserts",           bigQuestion: "How do things survive without rain?", icon: "\u{1F3DC}️" },
    { id: "L3u13", number: 13, title: "Bridges",           bigQuestion: "How do bridges stay up?",      icon: "\u{1F309}" },
    { id: "L3u14", number: 14, title: "Migration",         bigQuestion: "Why do animals travel so far?", icon: "\u{1F985}" },
    { id: "L3u15", number: 15, title: "Mountains",         bigQuestion: "How are mountains made?",      icon: "\u{26F0}️" },
    { id: "L3u16", number: 16, title: "Rivers",            bigQuestion: "Where does a river begin?",    icon: "\u{1F3DE}️" },
    { id: "L3u17", number: 17, title: "Maps",              bigQuestion: "How do we show the world flat?", icon: "\u{1F5FA}️" },
    { id: "L3u18", number: 18, title: "Our Planet",        bigQuestion: "How do we look after the earth?", icon: "\u{1F30D}" }
  ],

  vocab: [
    { word: "habitat",  pos: "n",   unit: 1, cat: "a place", definition: "the place where an animal or plant lives", example: "A rainforest is the habitat of many birds." },
    { word: "burrow",   pos: "n",   unit: 1, cat: "a place", definition: "a hole in the ground made by an animal", example: "The rabbit ran into its burrow." },
    { word: "shelter",  pos: "n",   unit: 1, cat: "a place", definition: "somewhere that keeps you safe from danger", example: "The birds looked for shelter." },
    { word: "nest",     pos: "n",   unit: 1, cat: "a place", definition: "a home a bird builds for its eggs", example: "Two eggs sat inside the nest." },
    { word: "den",      pos: "n",   unit: 1, cat: "a place", definition: "the hidden home of a wild animal", example: "The fox cubs left the den." },
    { word: "survive",  pos: "v",   unit: 1, cat: "an animal action", definition: "to stay alive in a difficult place", example: "Camels survive for days without water." },
    { word: "adapt",    pos: "v",   unit: 1, cat: "an animal action", definition: "to change so you can live somewhere new", example: "Polar bears adapt to the cold." },
    { word: "predator", pos: "n",   unit: 1, cat: "an animal role", definition: "an animal that hunts other animals", example: "The eagle is a fast predator." },

    { word: "hurricane", pos: "n",  unit: 2, cat: "a weather event", definition: "a violent spinning storm with enormous winds", example: "The hurricane tore off roofs." },
    { word: "blizzard", pos: "n",   unit: 2, cat: "a weather event", definition: "a storm with heavy snow and strong wind", example: "Schools closed in the blizzard." },
    { word: "drought",  pos: "n",   unit: 2, cat: "a weather event", definition: "a long period with no rain at all", example: "Crops failed in the drought." },
    { word: "flood",    pos: "n",   unit: 2, cat: "a weather event", definition: "a lot of water covering dry land", example: "The flood reached the village." },
    { word: "gale",     pos: "n",   unit: 2, cat: "a weather event", definition: "a very strong wind",       example: "A gale blew all night." },
    { word: "breeze",   pos: "n",   unit: 2, cat: "a weather thing", definition: "a light gentle wind",      example: "A cool breeze moved the curtains." },
    { word: "hailstone", pos: "n",  unit: 2, cat: "a weather thing", definition: "a ball of ice that falls from a cloud", example: "One hailstone cracked the glass." },
    { word: "humid",    pos: "adj", unit: 2, cat: "a describing word", definition: "hot and full of water in the air", example: "It feels humid before a storm." },

    { word: "voyage",   pos: "n",   unit: 3, cat: "a ship word", definition: "a long journey by sea",        example: "The voyage took three months." },
    { word: "compass",  pos: "n",   unit: 3, cat: "a ship word", definition: "a tool that shows which way is north", example: "Sailors used a compass." },
    { word: "harbour",  pos: "n",   unit: 3, cat: "a ship word", definition: "a safe place where boats stop", example: "Ten ships waited in the harbour." },
    { word: "cargo",    pos: "n",   unit: 3, cat: "a ship word", definition: "the goods that a ship carries", example: "The cargo of spices was valuable." },
    { word: "anchor",   pos: "n",   unit: 3, cat: "a ship word", definition: "a heavy hook that stops a boat moving", example: "They dropped the anchor." },
    { word: "explore",  pos: "v",   unit: 3, cat: "a journey word", definition: "to travel somewhere to find out about it", example: "They set out to explore the coast." },
    { word: "route",    pos: "n",   unit: 3, cat: "a journey word", definition: "the way you go from one place to another", example: "The trade route crossed mountains." },
    { word: "merchant", pos: "n",   unit: 3, cat: "a person", definition: "a person who buys and sells goods", example: "A merchant sold silk here." },

    { word: "canopy",   pos: "n",   unit: 4, cat: "a rainforest thing", definition: "the roof of leaves high above the ground", example: "Monkeys live in the canopy." },
    { word: "vine",     pos: "n",   unit: 4, cat: "a rainforest thing", definition: "a long climbing plant with a woody stem", example: "A vine hung from the branch." },
    { word: "jaguar",   pos: "n",   unit: 4, cat: "a rainforest thing", definition: "a large spotted wild cat of South America", example: "The jaguar hunted alone." },
    { word: "toucan",   pos: "n",   unit: 4, cat: "a rainforest thing", definition: "a bird with a huge colourful beak", example: "A toucan called overhead." },
    { word: "orchid",   pos: "n",   unit: 4, cat: "a rainforest thing", definition: "a flower that grows high on tree branches", example: "One orchid opened slowly." },
    { word: "climate",  pos: "n",   unit: 4, cat: "a weather word", definition: "the usual weather of a place over years", example: "The climate is warm and wet." },
    { word: "dense",    pos: "adj", unit: 4, cat: "a describing word", definition: "packed very closely together", example: "The undergrowth is dense." },
    { word: "lush",     pos: "adj", unit: 4, cat: "a describing word", definition: "growing thickly and green",  example: "The valley looks lush." },

    { word: "engineer", pos: "n",   unit: 5, cat: "a person", definition: "a person who builds machines and structures", example: "The engineer tested the pump." },
    { word: "inventor", pos: "n",   unit: 5, cat: "a person", definition: "a person who thinks of new things to make", example: "The inventor drew her idea." },
    { word: "machine",  pos: "n",   unit: 5, cat: "a made thing", definition: "a tool with moving parts that does a job", example: "That machine folds boxes." },
    { word: "battery",  pos: "n",   unit: 5, cat: "a made thing", definition: "a small store of electricity",   example: "The battery lasts two days." },
    { word: "device",   pos: "n",   unit: 5, cat: "a made thing", definition: "a small machine made for one job", example: "This device measures rain." },
    { word: "improve",  pos: "v",   unit: 5, cat: "an action", definition: "to make something better than before", example: "A small change can improve it." },
    { word: "design",   pos: "v",   unit: 5, cat: "an action", definition: "to plan how something will look and work", example: "Engineers design bridges carefully." },
    { word: "practical", pos: "adj", unit: 5, cat: "a describing word", definition: "useful and sensible in real life", example: "That is a practical idea." },

    { word: "producer", pos: "n",   unit: 6, cat: "a food chain word", definition: "a living thing that makes its own food", example: "A green plant is a producer." },
    { word: "consumer", pos: "n",   unit: 6, cat: "a food chain word", definition: "a living thing that eats others", example: "Every animal is a consumer." },
    { word: "prey",     pos: "n",   unit: 6, cat: "a food chain word", definition: "an animal that is hunted for food", example: "Small fish are prey." },
    { word: "herbivore", pos: "n",  unit: 6, cat: "a food chain word", definition: "an animal that eats only plants", example: "A deer is a herbivore." },
    { word: "carnivore", pos: "n",  unit: 6, cat: "a food chain word", definition: "an animal that eats only meat", example: "The wolf is a carnivore." },
    { word: "graze",    pos: "v",   unit: 6, cat: "an action", definition: "to eat grass slowly in a field",  example: "Cattle graze all morning." },
    { word: "digest",   pos: "v",   unit: 6, cat: "an action", definition: "to break food down inside the body", example: "Snakes digest a meal slowly." },
    { word: "scarce",   pos: "adj", unit: 6, cat: "a describing word", definition: "hard to find because there is little", example: "Water becomes scarce here." },

    { word: "pharaoh",  pos: "n",   unit: 7, cat: "a person", definition: "a king of ancient Egypt",          example: "The pharaoh ruled for forty years." },
    { word: "scribe",   pos: "n",   unit: 7, cat: "a person", definition: "a person whose job was writing",   example: "A scribe recorded the grain." },
    { word: "pyramid",  pos: "n",   unit: 7, cat: "a building", definition: "a huge stone tomb with sloping sides", example: "Each pyramid took many years." },
    { word: "tomb",     pos: "n",   unit: 7, cat: "a building", definition: "a room built for a dead person", example: "The tomb lay under sand." },
    { word: "temple",   pos: "n",   unit: 7, cat: "a building", definition: "a building where people worship", example: "Stone columns held up the temple." },
    { word: "papyrus",  pos: "n",   unit: 7, cat: "a made thing", definition: "paper made from a river plant", example: "They wrote on papyrus." },
    { word: "harvest",  pos: "n",   unit: 7, cat: "a farming word", definition: "the crops gathered in one season", example: "The harvest filled the stores." },
    { word: "sacred",   pos: "adj", unit: 7, cat: "a describing word", definition: "very special because of belief", example: "The river was sacred." },

    { word: "crater",   pos: "n",   unit: 8, cat: "a volcano word", definition: "the bowl-shaped hole at the top of a volcano", example: "Smoke rose from the crater." },
    { word: "lava",     pos: "n",   unit: 8, cat: "a volcano word", definition: "hot melted rock that flows on the surface", example: "The lava ran downhill." },
    { word: "ash",      pos: "n",   unit: 8, cat: "a volcano word", definition: "grey dust thrown out by a fire or volcano", example: "Grey ash covered the town." },
    { word: "eruption", pos: "n",   unit: 8, cat: "a volcano word", definition: "the moment a volcano bursts open", example: "The eruption lasted two days." },
    { word: "magma",    pos: "n",   unit: 8, cat: "a volcano word", definition: "melted rock still under the ground", example: "Magma rises very slowly." },
    { word: "erupt",    pos: "v",   unit: 8, cat: "an action", definition: "to burst out suddenly",           example: "The mountain could erupt again." },
    { word: "tremor",   pos: "n",   unit: 8, cat: "an action", definition: "a small shaking of the ground",   example: "We felt a tremor at midnight." },
    { word: "molten",   pos: "adj", unit: 8, cat: "a describing word", definition: "melted by very great heat", example: "The rock is molten inside." },

    { word: "reef",     pos: "n",   unit: 9, cat: "a sea place", definition: "a ridge of rock or coral under the sea", example: "Bright fish live near the reef." },
    { word: "coral",    pos: "n",   unit: 9, cat: "a sea place", definition: "stony shapes built by tiny sea animals", example: "The coral grows very slowly." },
    { word: "tide",     pos: "n",   unit: 9, cat: "a sea place", definition: "the daily rise and fall of the sea", example: "The tide covered the rocks." },
    { word: "current",  pos: "n",   unit: 9, cat: "a sea place", definition: "water moving steadily in one direction", example: "A strong current pulled us." },
    { word: "trench",   pos: "n",   unit: 9, cat: "a sea place", definition: "a very deep narrow valley in the sea floor", example: "No light reaches the trench." },
    { word: "plankton", pos: "n",   unit: 9, cat: "a sea creature", definition: "tiny living things that float in the sea", example: "Whales eat plankton." },
    { word: "drift",    pos: "v",   unit: 9, cat: "an action", definition: "to move slowly with the water",   example: "Small plants drift on the surface." },
    { word: "vast",     pos: "adj", unit: 9, cat: "a describing word", definition: "extremely large in area",  example: "The sea is vast." },

    { word: "metal",    pos: "n",   unit: 10, cat: "a material", definition: "a hard shiny substance dug from rock", example: "This metal does not rust." },
    { word: "timber",   pos: "n",   unit: 10, cat: "a material", definition: "wood prepared for building",    example: "The timber came from pines." },
    { word: "fabric",   pos: "n",   unit: 10, cat: "a material", definition: "cloth made by weaving threads", example: "The fabric tears easily." },
    { word: "clay",     pos: "n",   unit: 10, cat: "a material", definition: "sticky earth that hardens when baked", example: "We shaped the clay." },
    { word: "glass",    pos: "n",   unit: 10, cat: "a material", definition: "a hard clear substance made from sand", example: "The glass shattered." },
    { word: "flexible", pos: "adj", unit: 10, cat: "a describing word", definition: "able to bend without breaking", example: "Rubber is very flexible." },
    { word: "brittle",  pos: "adj", unit: 10, cat: "a describing word", definition: "hard but easily snapped", example: "Dry twigs are brittle." },
    { word: "mould",    pos: "v",   unit: 10, cat: "an action", definition: "to shape a soft substance by hand", example: "We mould the wet clay." },

    { word: "shadow",   pos: "n",   unit: 11, cat: "a light thing", definition: "the dark shape made when light is blocked", example: "My shadow grew longer." },
    { word: "reflection", pos: "n", unit: 11, cat: "a light thing", definition: "the image you see bounced back", example: "Her reflection wobbled in the pond." },
    { word: "beam",     pos: "n",   unit: 11, cat: "a light thing", definition: "a narrow line of light",     example: "A beam crossed the floor." },
    { word: "mirror",   pos: "n",   unit: 11, cat: "a light thing", definition: "polished glass that bounces light back", example: "The mirror was cracked." },
    { word: "torch",    pos: "n",   unit: 11, cat: "a light thing", definition: "a small lamp you carry",     example: "My torch needs a battery." },
    { word: "reflect",  pos: "v",   unit: 11, cat: "an action", definition: "to throw light back from a surface", example: "White walls reflect the sun." },
    { word: "absorb",   pos: "v",   unit: 11, cat: "an action", definition: "to soak something up",           example: "Dark colours absorb the heat." },
    { word: "transparent", pos: "adj", unit: 11, cat: "a describing word", definition: "clear enough to see through", example: "The water is transparent." },

    { word: "dune",     pos: "n",   unit: 12, cat: "a desert thing", definition: "a hill of sand shaped by the wind", example: "We climbed a steep dune." },
    { word: "oasis",    pos: "n",   unit: 12, cat: "a desert thing", definition: "a green place with water in a desert", example: "The oasis had date palms." },
    { word: "cactus",   pos: "n",   unit: 12, cat: "a desert thing", definition: "a spiky plant that stores water", example: "A tall cactus stood alone." },
    { word: "camel",    pos: "n",   unit: 12, cat: "a desert thing", definition: "an animal with humps that crosses dry land", example: "The camel knelt down." },
    { word: "sandstorm", pos: "n",  unit: 12, cat: "a desert thing", definition: "a wind that carries thick clouds of sand", example: "A sandstorm hid the sun." },
    { word: "endure",   pos: "v",   unit: 12, cat: "an action", definition: "to keep going through something hard", example: "Few plants endure such heat." },
    { word: "barren",   pos: "adj", unit: 12, cat: "a describing word", definition: "with nothing growing on it", example: "The ground is barren." },
    { word: "scorching", pos: "adj", unit: 12, cat: "a describing word", definition: "burning hot",            example: "The afternoon was scorching." },

    { word: "arch",     pos: "n",   unit: 13, cat: "a bridge part", definition: "a curved shape that carries weight", example: "The stone arch is ancient." },
    { word: "cable",    pos: "n",   unit: 13, cat: "a bridge part", definition: "a thick strong rope of twisted wire", example: "Each cable holds tonnes." },
    { word: "pillar",   pos: "n",   unit: 13, cat: "a bridge part", definition: "a tall post that holds something up", example: "One pillar stands in the river." },
    { word: "span",     pos: "n",   unit: 13, cat: "a bridge part", definition: "the distance a bridge crosses in one go", example: "The span is fifty metres." },
    { word: "girder",   pos: "n",   unit: 13, cat: "a bridge part", definition: "a long metal beam used in building", example: "A girder was lifted slowly." },
    { word: "support",  pos: "v",   unit: 13, cat: "an action", definition: "to hold the weight of something", example: "Thick posts support the deck." },
    { word: "connect",  pos: "v",   unit: 13, cat: "an action", definition: "to join two things together",    example: "Bridges connect two banks." },
    { word: "sturdy",   pos: "adj", unit: 13, cat: "a describing word", definition: "strong and not easily moved", example: "The frame is sturdy." },

    { word: "flock",    pos: "n",   unit: 14, cat: "a group of animals", definition: "a large group of birds or sheep", example: "A flock crossed the sky." },
    { word: "herd",     pos: "n",   unit: 14, cat: "a group of animals", definition: "a large group of grazing animals", example: "The herd moved north." },
    { word: "swarm",    pos: "n",   unit: 14, cat: "a group of animals", definition: "a large moving group of insects", example: "A swarm filled the air." },
    { word: "colony",   pos: "n",   unit: 14, cat: "a group of animals", definition: "a group of animals living together", example: "The colony nests on cliffs." },
    { word: "migrate",  pos: "v",   unit: 14, cat: "an action", definition: "to travel a long way when the seasons change", example: "Geese migrate every autumn." },
    { word: "navigate", pos: "v",   unit: 14, cat: "an action", definition: "to find the way on a long journey", example: "Birds navigate by the stars." },
    { word: "seasonal", pos: "adj", unit: 14, cat: "a describing word", definition: "happening at one time of year", example: "It is a seasonal visit." },
    { word: "exhausting", pos: "adj", unit: 14, cat: "a describing word", definition: "making you extremely tired", example: "The flight is exhausting." },

    { word: "peak",     pos: "n",   unit: 15, cat: "a mountain part", definition: "the pointed top of a mountain", example: "Snow covers the peak." },
    { word: "slope",    pos: "n",   unit: 15, cat: "a mountain part", definition: "ground that goes up or down",  example: "The slope is icy." },
    { word: "valley",   pos: "n",   unit: 15, cat: "a mountain part", definition: "the low land between two hills", example: "A river runs through the valley." },
    { word: "glacier",  pos: "n",   unit: 15, cat: "a mountain part", definition: "a slow-moving river of ice",  example: "The glacier carved the rock." },
    { word: "ridge",    pos: "n",   unit: 15, cat: "a mountain part", definition: "a long narrow raised strip of land", example: "We walked along the ridge." },
    { word: "ascend",   pos: "v",   unit: 15, cat: "an action", definition: "to go up",                        example: "Climbers ascend before dawn." },
    { word: "descend",  pos: "v",   unit: 15, cat: "an action", definition: "to go down",                      example: "We descend by the north path." },
    { word: "steep",    pos: "adj", unit: 15, cat: "a describing word", definition: "rising or falling sharply", example: "That path is very steep." },

    { word: "source",   pos: "n",   unit: 16, cat: "a river part", definition: "the place where a river begins", example: "The source is a small spring." },
    { word: "mouth",    pos: "n",   unit: 16, cat: "a river part", definition: "where a river meets the sea",   example: "Boats gather at the mouth." },
    { word: "bank",     pos: "n",   unit: 16, cat: "a river part", definition: "the raised land at the side of a river", example: "We sat on the bank." },
    { word: "delta",    pos: "n",   unit: 16, cat: "a river part", definition: "the flat land where a river splits before the sea", example: "The delta is very fertile." },
    { word: "waterfall", pos: "n",  unit: 16, cat: "a river part", definition: "water falling over a steep drop", example: "The waterfall roared below." },
    { word: "flow",     pos: "v",   unit: 16, cat: "an action", definition: "to move steadily along",          example: "Rivers flow towards the sea." },
    { word: "erode",    pos: "v",   unit: 16, cat: "an action", definition: "to wear away slowly",             example: "Water can erode soft rock." },
    { word: "winding",  pos: "adj", unit: 16, cat: "a describing word", definition: "curving one way then the other", example: "The winding path follows the stream." },

    { word: "symbol",   pos: "n",   unit: 17, cat: "a map thing", definition: "a small picture that stands for something", example: "This symbol means a church." },
    { word: "key",      pos: "n",   unit: 17, cat: "a map thing", definition: "the list that explains the symbols", example: "Check the key first." },
    { word: "scale",    pos: "n",   unit: 17, cat: "a map thing", definition: "how much smaller a map is than the real place", example: "The scale is on the corner." },
    { word: "grid",     pos: "n",   unit: 17, cat: "a map thing", definition: "the pattern of squares over a map", example: "The grid helps you search." },
    { word: "contour",  pos: "n",   unit: 17, cat: "a map thing", definition: "a line joining places of the same height", example: "Each contour shows ten metres." },
    { word: "locate",   pos: "v",   unit: 17, cat: "an action", definition: "to find exactly where something is", example: "We locate the farm quickly." },
    { word: "measure",  pos: "v",   unit: 17, cat: "an action", definition: "to find the size or amount of something", example: "Measure the distance carefully." },
    { word: "accurate", pos: "adj", unit: 17, cat: "a describing word", definition: "exactly right, with no mistakes", example: "The map is very accurate." },

    { word: "continent", pos: "n",  unit: 18, cat: "an earth word", definition: "one of the seven great land masses", example: "Africa is a huge continent." },
    { word: "ocean",    pos: "n",   unit: 18, cat: "an earth word", definition: "one of the vast seas of the world", example: "The ocean covers most of it." },
    { word: "equator",  pos: "n",   unit: 18, cat: "an earth word", definition: "the imaginary line around the middle of the earth", example: "The equator is very hot." },
    { word: "hemisphere", pos: "n", unit: 18, cat: "an earth word", definition: "one half of the earth",       example: "We live in the northern hemisphere." },
    { word: "atmosphere", pos: "n", unit: 18, cat: "an earth word", definition: "the layer of air around the earth", example: "The atmosphere protects us." },
    { word: "rotate",   pos: "v",   unit: 18, cat: "an action", definition: "to turn around a centre",         example: "Planets rotate as they travel." },
    { word: "protect",  pos: "v",   unit: 18, cat: "an action", definition: "to keep something safe from harm", example: "We must protect the forests." },
    { word: "fragile",  pos: "adj", unit: 18, cat: "a describing word", definition: "easily damaged or broken", example: "The habitat is fragile." }
  ],

  grammarPoints: [
    {
      id: "l3-comparatives", name: "Comparative adjectives", unit: 1,
      structure: "A is + adjective-er / more + adjective + than B",
      clozeTarget: CLOZE.comparative,
      errorRules: rules(RULE.comparative, RULE.isAre, RULE.plural),
      sentences: [
        { text: "A cheetah is faster than a lion.",       difficulty: 1 },
        { text: "The desert is drier than the forest.",   difficulty: 1 },
        { text: "This nest is smaller than that one.",    difficulty: 1 },
        { text: "Whales are heavier than elephants.",     difficulty: 2 },
        { text: "A burrow is safer than an open field.",  difficulty: 2 },
        { text: "Predators are quicker than their prey.", difficulty: 3 }
      ]
    },
    {
      id: "l3-will", name: "will for predictions", unit: 2,
      structure: "subject + will (not) + base verb",
      clozeTarget: CLOZE.modal,
      errorRules: rules(RULE.modal, RULE.plural),
      sentences: [
        { text: "The storms will reach the coast tonight.", difficulty: 1 },
        { text: "It will rain across the hills.",         difficulty: 1 },
        { text: "The floods will cover the fields.",      difficulty: 2 },
        { text: "Farmers will worry about the drought.",  difficulty: 2 },
        { text: "The gales will damage the roofs.",       difficulty: 2 },
        { text: "Hailstones will dent the cars.",         difficulty: 3 }
      ]
    },
    {
      id: "l3-past-simple", name: "Past simple", unit: 3,
      structure: "subject + past verb (regular -ed or irregular)",
      clozeTarget: CLOZE.pastEd,
      errorRules: rules(RULE.pastEd, RULE.plural),
      sentences: [
        { text: "The sailors loaded the heavy crates.",   difficulty: 1 },
        { text: "They travelled for many months.",        difficulty: 1 },
        { text: "The merchant counted his coins.",        difficulty: 2 },
        { text: "We watched the ships leave the harbour.", difficulty: 2 },
        { text: "The captain checked the old charts.",    difficulty: 2 },
        { text: "Traders crossed the mountain routes.",   difficulty: 3 }
      ]
    },
    {
      id: "l3-relative", name: "who and which", unit: 4,
      structure: "who for people / which for things",
      clozeTarget: CLOZE.relative,
      errorRules: rules(RULE.whoWhich, RULE.thirdPerson, RULE.plural),
      sentences: [
        { text: "The birds which nest here are rare.",    difficulty: 1 },
        { text: "Scientists who study vines work quietly.", difficulty: 1 },
        { text: "The orchid which grows highest needs light.", difficulty: 2 },
        { text: "Guides who know the canopy lead visitors.", difficulty: 2 },
        { text: "The jaguar which hunts alone stays hidden.", difficulty: 2 },
        { text: "People who protect rainforests plant trees.", difficulty: 3 }
      ]
    },
    {
      id: "l3-present-perfect", name: "Present perfect", unit: 5,
      structure: "subject + have / has + past participle",
      clozeTarget: CLOZE.presentPerfect,
      errorRules: rules(RULE.presentPerfect, RULE.haveHas, RULE.plural),
      sentences: [
        { text: "Engineers have improved the old engines.", difficulty: 1 },
        { text: "She has designed two new devices.",      difficulty: 1 },
        { text: "They have tested the batteries today.",  difficulty: 2 },
        { text: "He has invented a practical machine.",   difficulty: 2 },
        { text: "We have watched the inventors work.",    difficulty: 2 },
        { text: "The team has finished its drawings.",    difficulty: 3 }
      ]
    },
    {
      id: "l3-third-person", name: "Present simple: he, she and it", unit: 6,
      structure: "he / she / it + verb + -s",
      clozeTarget: CLOZE.thirdPerson,
      errorRules: rules(RULE.thirdPerson, RULE.plural),
      sentences: [
        { text: "A herbivore eats only green plants.",    difficulty: 1 },
        { text: "The wolf hunts the weaker animals.",     difficulty: 1 },
        { text: "A producer makes its own food.",         difficulty: 2 },
        { text: "The deer grazes near the trees.",        difficulty: 2 },
        { text: "A snake digests its meals slowly.",      difficulty: 2 },
        { text: "Every consumer depends on producers.",   difficulty: 3 }
      ]
    },
    {
      id: "l3-past-continuous", name: "Past continuous", unit: 7,
      structure: "subject + was / were + verb-ing",
      clozeTarget: CLOZE.beIng,
      errorRules: rules(RULE.ingForm, RULE.wasWere, RULE.plural),
      sentences: [
        { text: "The workers were building a stone temple.", difficulty: 1 },
        { text: "A scribe was writing on long scrolls.",  difficulty: 1 },
        { text: "Farmers were planting seeds beside the river.", difficulty: 2 },
        { text: "Priests were carrying water to the temples.", difficulty: 2 },
        { text: "The river was rising after the rains.",  difficulty: 2 },
        { text: "Traders were crossing the hot deserts.", difficulty: 3 }
      ]
    },
    {
      id: "l3-must", name: "must and must not", unit: 8,
      structure: "subject + must (not) + base verb",
      clozeTarget: CLOZE.modal,
      errorRules: rules(RULE.modal, RULE.plural),
      sentences: [
        { text: "Villagers must leave the lower slopes.", difficulty: 1 },
        { text: "You must watch the warning signs.",      difficulty: 1 },
        { text: "Scientists must measure the tremors.",   difficulty: 2 },
        { text: "We must avoid the falling ashes.",       difficulty: 2 },
        { text: "They must close the mountain roads.",    difficulty: 2 },
        { text: "Everyone must follow the safety rules.", difficulty: 3 }
      ]
    },
    {
      id: "l3-adverbs", name: "Adverbs of manner", unit: 9,
      structure: "verb + adverb (usually adjective + -ly)",
      clozeTarget: CLOZE.adverb,
      errorRules: rules(RULE.adverbLy, RULE.plural),
      sentences: [
        { text: "The dolphins swim quickly through the waves.", difficulty: 1 },
        { text: "Jellyfish move slowly in the currents.", difficulty: 1 },
        { text: "Divers breathe calmly under the water.", difficulty: 2 },
        { text: "Sharks hunt silently near the reefs.",   difficulty: 2 },
        { text: "The turtles swam gracefully past the coral.", difficulty: 2 },
        { text: "Small fish hide quietly among the rocks.", difficulty: 3 }
      ]
    },
    {
      id: "l3-passive", name: "is made of", unit: 10,
      structure: "the thing + is / are made of + material",
      clozeTarget: CLOZE.be,
      errorRules: rules(RULE.isAre, RULE.plural, RULE.prepositionPlace),
      sentences: [
        { text: "The windows are made of thick glass.",   difficulty: 1 },
        { text: "This bowl is made of baked clay.",       difficulty: 1 },
        { text: "The beams are made of strong timber.",   difficulty: 2 },
        { text: "Her coat is made of woven fabric.",      difficulty: 2 },
        { text: "The tools are made of hard metal.",      difficulty: 2 },
        { text: "Brittle plates are made of thin china.", difficulty: 3 }
      ]
    },
    {
      id: "l3-superlatives", name: "Superlative adjectives", unit: 11,
      structure: "the + adjective-est / the most + adjective",
      clozeTarget: CLOZE.superlative,
      errorRules: rules(RULE.superlative, RULE.isAre, RULE.plural),
      sentences: [
        { text: "This is the brightest beam of all.",     difficulty: 1 },
        { text: "Mirrors give the clearest reflections.", difficulty: 1 },
        { text: "That is the darkest shadow here.",       difficulty: 2 },
        { text: "Glass makes the smoothest surfaces.",    difficulty: 2 },
        { text: "This torch has the strongest light.",    difficulty: 2 },
        { text: "Black cloth absorbs the greatest heat.", difficulty: 3 }
      ]
    },
    {
      id: "l3-quantifiers", name: "a lot of, a few and much", unit: 12,
      structure: "many / a few + things you count, much + things you cannot",
      clozeTarget: CLOZE.quantity,
      errorRules: rules(RULE.muchMany, RULE.someAny, RULE.isAre, RULE.plural),
      sentences: [
        { text: "There are many dunes beyond the oasis.", difficulty: 1 },
        { text: "Few plants endure the scorching heat.",  difficulty: 1 },
        { text: "There are many camels at the well.",     difficulty: 2 },
        { text: "Some travellers cross at night.",        difficulty: 2 },
        { text: "There are many sandstorms each spring.", difficulty: 2 },
        { text: "Some cactus plants store much water.",   difficulty: 3 }
      ]
    },
    {
      id: "l3-infinitive", name: "Saying why with to", unit: 13,
      structure: "verb + to + base verb, to say why",
      clozeTarget: CLOZE.infinitive,
      errorRules: rules(RULE.infinitive, RULE.plural),
      sentences: [
        { text: "Engineers use cables to support the deck.", difficulty: 1 },
        { text: "We build pillars to carry the weight.",  difficulty: 1 },
        { text: "They tested girders to check the strength.", difficulty: 2 },
        { text: "Workers climbed high to fix the arches.", difficulty: 2 },
        { text: "The town needs bridges to connect the banks.", difficulty: 2 },
        { text: "Designers measure spans to avoid mistakes.", difficulty: 3 }
      ]
    },
    {
      id: "l3-present-perfect-ever", name: "Present perfect with ever and never", unit: 14,
      structure: "have / has (never) + past participle",
      clozeTarget: CLOZE.presentPerfect,
      errorRules: rules(RULE.presentPerfect, RULE.haveHas, RULE.plural),
      sentences: [
        { text: "Scientists have tracked the flocks for years.", difficulty: 1 },
        { text: "She has watched the herds move north.",  difficulty: 1 },
        { text: "We have counted the returning swarms.",  difficulty: 2 },
        { text: "He has studied how birds navigate.",     difficulty: 2 },
        { text: "They have recorded the seasonal journeys.", difficulty: 2 },
        { text: "The colony has survived many winters.",  difficulty: 3 }
      ]
    },
    {
      id: "l3-too-enough", name: "too and enough", unit: 15,
      structure: "too + adjective / adjective + enough",
      clozeTarget: CLOZE.be,
      errorRules: rules(RULE.isAre, RULE.plural, RULE.comparative),
      sentences: [
        { text: "The slopes are too steep for beginners.", difficulty: 1 },
        { text: "These ridges are safer than the cliffs.", difficulty: 1 },
        { text: "The glaciers are colder than the valleys.", difficulty: 2 },
        { text: "That path is too icy for the ponies.",   difficulty: 2 },
        { text: "The peaks are higher than the clouds.",  difficulty: 2 },
        { text: "The valleys are warmer than the summits.", difficulty: 3 }
      ]
    },
    {
      id: "l3-conditionals", name: "If it rains, the river rises", unit: 16,
      structure: "If + present simple, + will + base verb",
      clozeTarget: CLOZE.modal,
      errorRules: rules(RULE.modal, RULE.thirdPerson, RULE.plural),
      sentences: [
        { text: "If it rains, the rivers will rise.",     difficulty: 1 },
        { text: "If the banks break, water will flood the fields.", difficulty: 1 },
        { text: "If the source dries, the stream will vanish.", difficulty: 2 },
        { text: "If we protect the banks, they will last.", difficulty: 2 },
        { text: "If the delta floods, farmers will move.", difficulty: 2 },
        { text: "If water erodes the rock, the falls will grow.", difficulty: 3 }
      ]
    },
    {
      id: "l3-gerunds", name: "like and enjoy + verb-ing", unit: 17,
      structure: "like / enjoy / hate + verb-ing",
      clozeTarget: CLOZE.thirdPerson,
      errorRules: rules(RULE.thirdPerson, RULE.plural),
      sentences: [
        { text: "She enjoys reading the map symbols.",    difficulty: 1 },
        { text: "He likes measuring long distances.",     difficulty: 1 },
        { text: "The class enjoys drawing accurate grids.", difficulty: 2 },
        { text: "My friend hates copying the contours.",  difficulty: 2 },
        { text: "He prefers checking the scales first.",  difficulty: 2 },
        { text: "Everyone enjoys finding hidden places.", difficulty: 3 }
      ]
    },
    {
      id: "l3-questions", name: "Question review", unit: 18,
      structure: "Which / Who / How + question",
      clozeTarget: CLOZE.relative,
      errorRules: rules(RULE.whoWhich, RULE.thirdPerson, RULE.isAre, RULE.superlative),
      sentences: [
        { text: "Which continent has the driest land?",   difficulty: 1 },
        { text: "Who protects the fragile forests?",      difficulty: 1 },
        { text: "Which ocean is the deepest of all?",     difficulty: 2 },
        { text: "Who measures the changing atmosphere?",  difficulty: 2 },
        { text: "Which hemisphere gets the longest days?", difficulty: 2 },
        { text: "Who studies how the planet rotates?",    difficulty: 3 }
      ]
    }
  ],

  phonicsPatterns: [
    { id: "L3p1",  unit: 1,  focus: "Tricky vowels: ough and augh",
      columns: [{ label: "ough", words: ["thought", "through", "bought", "brought", "though"] },
                { label: "augh", words: ["caught", "taught", "laugh", "daughter", "naughty"] }] },
    { id: "L3p2",  unit: 2,  focus: "The long e sound: ei and ie",
      columns: [{ label: "ei", words: ["ceiling", "receive", "eight", "weight", "protein"] },
                { label: "ie", words: ["field", "chief", "believe", "piece", "shield"] }] },
    { id: "L3p3",  unit: 3,  focus: "Soft c: ci and cy",
      columns: [{ label: "ci", words: ["circle", "city", "pencil", "decide", "medicine"] },
                { label: "cy", words: ["cycle", "bicycle", "fancy", "mercy", "emergency"] }] },
    { id: "L3p4",  unit: 4,  focus: "Silent letters: sc and st",
      columns: [{ label: "sc", words: ["science", "scene", "scent", "muscle", "fascinate"] },
                { label: "st", words: ["listen", "castle", "whistle", "fasten", "glisten"] }] },
    { id: "L3p5",  unit: 5,  focus: "Endings that sound the same: ture and sure",
      columns: [{ label: "ture", words: ["picture", "future", "nature", "capture", "adventure"] },
                { label: "sure", words: ["measure", "treasure", "pleasure", "leisure", "closure"] }] },
    { id: "L3p6",  unit: 6,  focus: "Endings that sound the same: sion and cian",
      columns: [{ label: "sion", words: ["explosion", "decision", "television", "confusion", "occasion"] },
                { label: "cian", words: ["musician", "magician", "electrician", "politician", "optician"] }] },
    { id: "L3p7",  unit: 7,  focus: "Endings that sound the same: ary and ery",
      columns: [{ label: "ary", words: ["library", "ordinary", "necessary", "primary", "dictionary"] },
                { label: "ery", words: ["every", "mystery", "delivery", "bravery", "machinery"] }] },
    { id: "L3p8",  unit: 8,  focus: "Endings that sound the same: ance and ence",
      columns: [{ label: "ance", words: ["distance", "balance", "entrance", "importance", "appearance"] },
                { label: "ence", words: ["silence", "sentence", "evidence", "difference", "patience"] }] },
    { id: "L3p9",  unit: 9,  focus: "Endings that sound the same: ible and able",
      columns: [{ label: "ible", words: ["possible", "terrible", "horrible", "visible", "sensible"] },
                { label: "able", words: ["valuable", "reliable", "capable", "probable", "adorable"] }] },
    { id: "L3p10", unit: 10, focus: "Word endings: ive and ise",
      columns: [{ label: "ive", words: ["active", "native", "massive", "creative", "expensive"] },
                { label: "ise", words: ["surprise", "realise", "organise", "exercise", "advertise"] }] },
    { id: "L3p11", unit: 11, focus: "Endings that make nouns: ness and ship",
      columns: [{ label: "ness", words: ["darkness", "kindness", "illness", "fitness", "sadness"] },
                { label: "ship", words: ["friendship", "hardship", "ownership", "membership", "championship"] }] },
    { id: "L3p12", unit: 12, focus: "The or sound: oar and ore",
      columns: [{ label: "oar", words: ["board", "roar", "soar", "hoard", "coarse"] },
                { label: "ore", words: ["before", "score", "store", "shore", "explore"] }] },
    { id: "L3p13", unit: 13, focus: "The air sound: ear and ere",
      columns: [{ label: "ear", words: ["bear", "pear", "wear", "swear", "tear"] },
                { label: "ere", words: ["where", "there", "here", "sphere", "atmosphere"] }] },
    { id: "L3p14", unit: 14, focus: "Silent partners: rh and gu",
      columns: [{ label: "rh", words: ["rhythm", "rhyme", "rhino", "rhubarb", "rhetoric"] },
                { label: "gu", words: ["guess", "guest", "guitar", "guard", "guide"] }] },
    { id: "L3p15", unit: 15, focus: "The k sound: ch and que",
      columns: [{ label: "ch", words: ["school", "chorus", "ache", "stomach", "echo"] },
                { label: "que", words: ["unique", "antique", "plaque", "mosque", "opaque"] }] },
    { id: "L3p16", unit: 16, focus: "When y changes: ies and ied",
      columns: [{ label: "ies", words: ["babies", "ladies", "stories", "cities", "parties"] },
                { label: "ied", words: ["cried", "tried", "carried", "hurried", "copied"] }] },
    { id: "L3p17", unit: 17, focus: "People who do things: er and or",
      columns: [{ label: "er", words: ["teacher", "farmer", "painter", "builder", "singer"] },
                { label: "or", words: ["actor", "doctor", "sailor", "visitor", "inspector"] }] },
    { id: "L3p18", unit: 18, focus: "Beginnings that mean under and above: sub and super",
      columns: [{ label: "sub", words: ["submarine", "subway", "subject", "submit", "substance"] },
                { label: "super", words: ["superstar", "supermarket", "superhero", "supersonic", "superior"] }] }
  ]
});
