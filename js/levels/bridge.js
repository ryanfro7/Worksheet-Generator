/* BRIDGE - "Foundations", ages 4-5.
 *
 * The pre-Level-1 course: single-clause language, one new structure per
 * unit, and a phonics strand that walks the short-vowel rime families
 * before it touches a digraph. Everything here is SAMPLE CONTENT.
 *
 * House style is the widest in the course - five items on extra-large
 * handwriting rules - because at this age the writing is the work.
 */

defineLevel({
  level: 0,
  code: "bridge",
  label: "Bridge",
  name: "Foundations",
  ages: "4-5",
  defaults: { count: 5, lineStyle: "hand", lineSize: "xl", textSize: "lg", maxDifficulty: 2 },

  units: [
    { id: "L0u1",  number: 1,  title: "Hello",        bigQuestion: "How do we say hello?",        icon: "\u{1F44B}" },
    { id: "L0u2",  number: 2,  title: "My Family",    bigQuestion: "Who lives with you?",         icon: "\u{1F46A}" },
    { id: "L0u3",  number: 3,  title: "My Body",      bigQuestion: "What can your body do?",      icon: "\u{1F9CD}" },
    { id: "L0u4",  number: 4,  title: "Colours",      bigQuestion: "What colour is it?",          icon: "\u{1F3A8}" },
    { id: "L0u5",  number: 5,  title: "Numbers",      bigQuestion: "How many are there?",         icon: "\u{1F522}" },
    { id: "L0u6",  number: 6,  title: "My Toys",      bigQuestion: "What do you play with?",      icon: "\u{1F9F8}" },
    { id: "L0u7",  number: 7,  title: "Animals",      bigQuestion: "Which animals do you know?",  icon: "\u{1F431}" },
    { id: "L0u8",  number: 8,  title: "Food",         bigQuestion: "What do you like to eat?",    icon: "\u{1F34E}" },
    { id: "L0u9",  number: 9,  title: "Clothes",      bigQuestion: "What are you wearing?",       icon: "\u{1F455}" },
    { id: "L0u10", number: 10, title: "My House",     bigQuestion: "Where is it?",                icon: "\u{1F3E0}" },
    { id: "L0u11", number: 11, title: "The Park",     bigQuestion: "What can you do?",            icon: "\u{1F333}" },
    { id: "L0u12", number: 12, title: "Weather",      bigQuestion: "What is the weather like?",   icon: "\u{2600}️" },
    { id: "L0u13", number: 13, title: "Day and Night", bigQuestion: "What do you do each day?",   icon: "\u{1F31E}" },
    { id: "L0u14", number: 14, title: "At School",    bigQuestion: "What is in your bag?",        icon: "\u{1F392}" },
    { id: "L0u15", number: 15, title: "Feelings",     bigQuestion: "How do you feel?",            icon: "\u{1F60A}" },
    { id: "L0u16", number: 16, title: "Moving",       bigQuestion: "What are you doing?",         icon: "\u{1F3C3}" },
    { id: "L0u17", number: 17, title: "The Farm",     bigQuestion: "Who lives on a farm?",        icon: "\u{1F404}" },
    { id: "L0u18", number: 18, title: "Party Time",   bigQuestion: "How do we celebrate?",        icon: "\u{1F388}" }
  ],

  vocab: [
    { word: "hello",   pos: "n",   unit: 1, cat: "a greeting", definition: "the word you say when you meet someone", example: "I say hello to my teacher." },
    { word: "goodbye", pos: "n",   unit: 1, cat: "a greeting", definition: "the word you say when you leave",        example: "We wave and say goodbye." },
    { word: "welcome", pos: "adj", unit: 1, cat: "a greeting", definition: "glad that you have come",                example: "You are welcome in our class." },
    { word: "please",  pos: "adv", unit: 1, cat: "a polite word", definition: "the kind way to ask for something",   example: "Can I have some water, please?" },
    { word: "sorry",   pos: "adj", unit: 1, cat: "a polite word", definition: "sad about something you did",         example: "I am sorry about the mess." },
    { word: "thanks",  pos: "n",   unit: 1, cat: "a polite word", definition: "a short way to say thank you",        example: "He said thanks for my help." },
    { word: "friend",  pos: "n",   unit: 1, cat: "a person", definition: "someone you like and play with",           example: "My friend sits next to me." },
    { word: "teacher", pos: "n",   unit: 1, cat: "a person", definition: "a person who helps you learn",             example: "Our teacher reads a story." },

    { word: "mum",     pos: "n",   unit: 2, cat: "a family word", definition: "the woman who looks after you at home", example: "My mum makes my lunch." },
    { word: "dad",     pos: "n",   unit: 2, cat: "a family word", definition: "the man who looks after you at home",   example: "My dad drives the car." },
    { word: "sister",  pos: "n",   unit: 2, cat: "a family word", definition: "a girl with the same parents as you",   example: "My sister is very tall." },
    { word: "brother", pos: "n",   unit: 2, cat: "a family word", definition: "a boy with the same parents as you",    example: "Her brother plays football." },
    { word: "baby",    pos: "n",   unit: 2, cat: "a family word", definition: "a very young child",                    example: "The baby is asleep now." },
    { word: "house",   pos: "n",   unit: 2, cat: "a home word", definition: "the building where a family lives",       example: "We live in a small house." },
    { word: "room",    pos: "n",   unit: 2, cat: "a home word", definition: "one space inside a building",             example: "My room is next door." },
    { word: "kind",    pos: "adj", unit: 2, cat: "a describing word", definition: "nice and helpful to people",        example: "My gran is very kind." },

    { word: "head",    pos: "n",   unit: 3, cat: "a body part", definition: "the top part of you, above your neck",   example: "I put a hat on my head." },
    { word: "hand",    pos: "n",   unit: 3, cat: "a body part", definition: "the part at the end of your arm",        example: "Please give me your hand." },
    { word: "foot",    pos: "n",   unit: 3, cat: "a body part", definition: "the part you stand on",                  example: "My foot is very cold." },
    { word: "arm",     pos: "n",   unit: 3, cat: "a body part", definition: "the long part with a hand at the end",   example: "She hurt her left arm." },
    { word: "leg",     pos: "n",   unit: 3, cat: "a body part", definition: "the long part you walk with",            example: "My leg is under the desk." },
    { word: "clap",    pos: "v",   unit: 3, cat: "an action", definition: "to hit your hands together",               example: "We clap for the song." },
    { word: "jump",    pos: "v",   unit: 3, cat: "an action", definition: "to push yourself up off the ground",       example: "I can jump very high." },
    { word: "strong",  pos: "adj", unit: 3, cat: "a describing word", definition: "able to lift heavy things",        example: "My dad is very strong." },

    { word: "red",     pos: "adj", unit: 4, cat: "a colour", definition: "the colour of a ripe tomato",   example: "She has a red coat." },
    { word: "blue",    pos: "adj", unit: 4, cat: "a colour", definition: "the colour of the sky",         example: "The sea looks very blue." },
    { word: "green",   pos: "adj", unit: 4, cat: "a colour", definition: "the colour of most leaves",     example: "The grass is bright green." },
    { word: "yellow",  pos: "adj", unit: 4, cat: "a colour", definition: "the colour of a lemon",         example: "I drew a yellow sun." },
    { word: "black",   pos: "adj", unit: 4, cat: "a colour", definition: "the darkest colour of all",     example: "The cat is black." },
    { word: "paint",   pos: "v",   unit: 4, cat: "an action", definition: "to put colour on paper with a brush", example: "We paint at school today." },
    { word: "crayon",  pos: "n",   unit: 4, cat: "a school thing", definition: "a coloured wax stick for drawing",   example: "My crayon is broken." },
    { word: "bright",  pos: "adj", unit: 4, cat: "a describing word", definition: "strong and easy to see",          example: "That is a bright light." },

    { word: "one",     pos: "n",   unit: 5, cat: "a number word", definition: "the smallest counting number",  example: "I have one big brother." },
    { word: "two",     pos: "n",   unit: 5, cat: "a number word", definition: "the number after one",          example: "There are two cats here." },
    { word: "three",   pos: "n",   unit: 5, cat: "a number word", definition: "the number after two",          example: "She is three years old." },
    { word: "four",    pos: "n",   unit: 5, cat: "a number word", definition: "the number after three",        example: "A table has four legs." },
    { word: "five",    pos: "n",   unit: 5, cat: "a number word", definition: "the number of fingers on a hand", example: "I can count to five." },
    { word: "ten",     pos: "n",   unit: 5, cat: "a number word", definition: "the number after nine",         example: "We have ten new books." },
    { word: "count",   pos: "v",   unit: 5, cat: "an action", definition: "to say the numbers in order",       example: "Let us count the ducks." },
    { word: "many",    pos: "adj", unit: 5, cat: "a describing word", definition: "a big number of things",    example: "There are many stars tonight." },

    { word: "ball",    pos: "n",   unit: 6, cat: "a toy", definition: "a round thing you throw or kick", example: "He kicked the red ball." },
    { word: "doll",    pos: "n",   unit: 6, cat: "a toy", definition: "a toy that looks like a person",  example: "She put her doll away." },
    { word: "kite",    pos: "n",   unit: 6, cat: "a toy", definition: "a toy that flies on a long string", example: "My kite went up high." },
    { word: "drum",    pos: "n",   unit: 6, cat: "a toy", definition: "a thing you hit to make a beat",   example: "Sam can play a drum." },
    { word: "teddy",   pos: "n",   unit: 6, cat: "a toy", definition: "a soft toy shaped like a bear",    example: "My teddy sleeps in my bed." },
    { word: "share",   pos: "v",   unit: 6, cat: "an action", definition: "to let someone use your things too", example: "We share the toys at playtime." },
    { word: "play",    pos: "v",   unit: 6, cat: "an action", definition: "to have fun with games or toys",     example: "They play in the garden." },
    { word: "noisy",   pos: "adj", unit: 6, cat: "a describing word", definition: "making a lot of loud sound", example: "That drum is too noisy." },

    { word: "cat",     pos: "n",   unit: 7, cat: "an animal", definition: "a small furry pet that says miaow", example: "The cat sat on my lap." },
    { word: "dog",     pos: "n",   unit: 7, cat: "an animal", definition: "a pet that barks and wags its tail", example: "Our dog runs very fast." },
    { word: "bird",    pos: "n",   unit: 7, cat: "an animal", definition: "an animal with wings and feathers",  example: "A bird sang in the tree." },
    { word: "fish",    pos: "n",   unit: 7, cat: "an animal", definition: "an animal that lives in water",      example: "My fish swims all day." },
    { word: "rabbit",  pos: "n",   unit: 7, cat: "an animal", definition: "a small animal with long ears",      example: "The rabbit ate a carrot." },
    { word: "hop",     pos: "v",   unit: 7, cat: "an action", definition: "to jump on one foot or in little jumps", example: "Frogs hop across the path." },
    { word: "feed",    pos: "v",   unit: 7, cat: "an action", definition: "to give food to an animal",          example: "We feed the ducks bread." },
    { word: "soft",    pos: "adj", unit: 7, cat: "a describing word", definition: "gentle and nice to touch",   example: "My rabbit feels very soft." },

    { word: "bread",   pos: "n",   unit: 8, cat: "a food", definition: "a food made from flour and baked",  example: "We bought fresh bread." },
    { word: "milk",    pos: "n",   unit: 8, cat: "a food", definition: "the white drink that comes from cows", example: "I drink milk at breakfast." },
    { word: "apple",   pos: "n",   unit: 8, cat: "a food", definition: "a round fruit that grows on a tree", example: "I ate a green apple." },
    { word: "egg",     pos: "n",   unit: 8, cat: "a food", definition: "the oval food a hen lays",           example: "Dad boiled one egg." },
    { word: "rice",    pos: "n",   unit: 8, cat: "a food", definition: "small white grains that we boil",    example: "She cooked rice for dinner." },
    { word: "eat",     pos: "v",   unit: 8, cat: "an action", definition: "to put food in your mouth",       example: "We eat lunch at school." },
    { word: "drink",   pos: "v",   unit: 8, cat: "an action", definition: "to take liquid into your mouth",  example: "Please drink your water." },
    { word: "sweet",   pos: "adj", unit: 8, cat: "a describing word", definition: "tasting like sugar or honey", example: "This mango is very sweet." },

    { word: "hat",     pos: "n",   unit: 9, cat: "clothes", definition: "the thing you wear on your head", example: "I lost my sun hat." },
    { word: "coat",    pos: "n",   unit: 9, cat: "clothes", definition: "the warm thing you wear outside", example: "Put your coat on now." },
    { word: "shoe",    pos: "n",   unit: 9, cat: "clothes", definition: "the thing you wear on your foot", example: "One shoe is missing." },
    { word: "sock",    pos: "n",   unit: 9, cat: "clothes", definition: "the soft thing you wear inside a shoe", example: "My sock has a hole." },
    { word: "dress",   pos: "n",   unit: 9, cat: "clothes", definition: "a piece of clothing like a long top", example: "She wore a blue dress." },
    { word: "wear",    pos: "v",   unit: 9, cat: "an action", definition: "to have clothes on your body",   example: "We wear a coat in winter." },
    { word: "warm",    pos: "adj", unit: 9, cat: "a describing word", definition: "a little bit hot, in a nice way", example: "This jumper is very warm." },
    { word: "new",     pos: "adj", unit: 9, cat: "a describing word", definition: "made or bought a short time ago", example: "I have new shoes." },

    { word: "door",    pos: "n",   unit: 10, cat: "a part of a house", definition: "the thing you open to go in",  example: "Please shut the door." },
    { word: "window",  pos: "n",   unit: 10, cat: "a part of a house", definition: "the glass part you look through", example: "A bird sat on the window." },
    { word: "kitchen", pos: "n",   unit: 10, cat: "a part of a house", definition: "the room where food is cooked", example: "Mum is in the kitchen." },
    { word: "garden",  pos: "n",   unit: 10, cat: "a part of a house", definition: "the green space outside a home", example: "We play in the garden." },
    { word: "bed",     pos: "n",   unit: 10, cat: "furniture", definition: "the thing you sleep on",     example: "My bed is very soft." },
    { word: "chair",   pos: "n",   unit: 10, cat: "furniture", definition: "the thing you sit on",       example: "Push your chair in." },
    { word: "table",   pos: "n",   unit: 10, cat: "furniture", definition: "the flat thing you eat on",  example: "The cup is on the table." },
    { word: "tidy",    pos: "v",   unit: 10, cat: "an action", definition: "to put things back where they go", example: "Please tidy your room." },

    { word: "park",    pos: "n",   unit: 11, cat: "a place", definition: "a green space where people walk and play", example: "The park is near my house." },
    { word: "swing",   pos: "n",   unit: 11, cat: "a place", definition: "a seat on ropes that moves to and fro",    example: "I sat on the swing." },
    { word: "slide",   pos: "n",   unit: 11, cat: "a place", definition: "a smooth ramp you go down",               example: "The slide is very fast." },
    { word: "tree",    pos: "n",   unit: 11, cat: "a growing thing", definition: "a tall plant with a woody trunk", example: "A bird lives in that tree." },
    { word: "grass",   pos: "n",   unit: 11, cat: "a growing thing", definition: "the short green plants under your feet", example: "We sat on the grass." },
    { word: "run",     pos: "v",   unit: 11, cat: "an action", definition: "to move fast on your legs",  example: "We run to the gate." },
    { word: "climb",   pos: "v",   unit: 11, cat: "an action", definition: "to go up something using your hands and feet", example: "Cats climb up trees." },
    { word: "tall",    pos: "adj", unit: 11, cat: "a describing word", definition: "high from top to bottom",       example: "That is a tall building." },

    { word: "sun",     pos: "n",   unit: 12, cat: "weather", definition: "the bright light in the day sky", example: "The sun is very hot." },
    { word: "rain",    pos: "n",   unit: 12, cat: "weather", definition: "water that falls from clouds",    example: "The rain made us wet." },
    { word: "wind",    pos: "n",   unit: 12, cat: "weather", definition: "air that moves fast outside",     example: "The wind took my hat." },
    { word: "snow",    pos: "n",   unit: 12, cat: "weather", definition: "soft white flakes that fall when it is cold", example: "The snow covered the road." },
    { word: "cloud",   pos: "n",   unit: 12, cat: "weather", definition: "a white or grey shape in the sky", example: "One cloud hid the sun." },
    { word: "cold",    pos: "adj", unit: 12, cat: "a describing word", definition: "not warm at all",       example: "My hands are cold." },
    { word: "hot",     pos: "adj", unit: 12, cat: "a describing word", definition: "very warm to touch",    example: "The sand is too hot." },
    { word: "wet",     pos: "adj", unit: 12, cat: "a describing word", definition: "covered in water",      example: "My coat is wet." },

    { word: "day",     pos: "n",   unit: 13, cat: "a time word", definition: "the hours when it is light",  example: "It rained all day." },
    { word: "week",    pos: "n",   unit: 13, cat: "a time word", definition: "seven days together",         example: "We swim once a week." },
    { word: "morning", pos: "n",   unit: 13, cat: "a time word", definition: "the early part of the day",   example: "I get up in the morning." },
    { word: "night",   pos: "n",   unit: 13, cat: "a time word", definition: "the dark hours for sleeping", example: "Owls hunt at night." },
    { word: "today",   pos: "n",   unit: 13, cat: "a time word", definition: "this day, not yesterday",     example: "We have games today." },
    { word: "sleep",   pos: "v",   unit: 13, cat: "an action", definition: "to close your eyes and rest all night", example: "Babies sleep a lot." },
    { word: "early",   pos: "adj", unit: 13, cat: "a describing word", definition: "before the usual time", example: "We had an early breakfast." },
    { word: "late",    pos: "adj", unit: 13, cat: "a describing word", definition: "after the usual time",  example: "He was late for school." },

    { word: "pencil",  pos: "n",   unit: 14, cat: "a school thing", definition: "a thin stick you write with", example: "My pencil is on the desk." },
    { word: "book",    pos: "n",   unit: 14, cat: "a school thing", definition: "pages joined together to read", example: "This book has big pictures." },
    { word: "bag",     pos: "n",   unit: 14, cat: "a school thing", definition: "the thing you carry things in", example: "My bag is very full." },
    { word: "desk",    pos: "n",   unit: 14, cat: "a school thing", definition: "the table you work at in class", example: "Her desk is by the window." },
    { word: "glue",    pos: "n",   unit: 14, cat: "a school thing", definition: "sticky stuff that holds paper together", example: "Put some glue on the paper." },
    { word: "read",    pos: "v",   unit: 14, cat: "an action", definition: "to look at words and understand them", example: "We read every morning." },
    { word: "write",   pos: "v",   unit: 14, cat: "an action", definition: "to make words with a pencil",   example: "Please write your name." },
    { word: "neat",    pos: "adj", unit: 14, cat: "a describing word", definition: "tidy and easy to read", example: "Her writing is very neat." },

    { word: "happy",   pos: "adj", unit: 15, cat: "a feeling", definition: "pleased and smiling",           example: "I am happy at the park." },
    { word: "sad",     pos: "adj", unit: 15, cat: "a feeling", definition: "unhappy and wanting to cry",    example: "He was sad about the rain." },
    { word: "tired",   pos: "adj", unit: 15, cat: "a feeling", definition: "needing to rest or sleep",      example: "We are tired after games." },
    { word: "angry",   pos: "adj", unit: 15, cat: "a feeling", definition: "cross about something",         example: "She is angry with me." },
    { word: "scared",  pos: "adj", unit: 15, cat: "a feeling", definition: "afraid of something",           example: "My dog is scared of storms." },
    { word: "smile",   pos: "v",   unit: 15, cat: "an action", definition: "to turn your mouth up when you are pleased", example: "We smile for the photo." },
    { word: "cry",     pos: "v",   unit: 15, cat: "an action", definition: "to have tears come from your eyes", example: "Babies cry when they are hungry." },
    { word: "calm",    pos: "adj", unit: 15, cat: "a describing word", definition: "quiet and not upset",   example: "The class is calm now." },

    { word: "walk",    pos: "v",   unit: 16, cat: "a moving action", definition: "to go along on your feet", example: "We walk to school together." },
    { word: "sit",     pos: "v",   unit: 16, cat: "a still action", definition: "to rest on your bottom",    example: "Please sit on the mat." },
    { word: "stand",   pos: "v",   unit: 16, cat: "a still action", definition: "to be up on your feet",     example: "We stand for the song." },
    { word: "sing",    pos: "v",   unit: 16, cat: "a moving action", definition: "to make music with your voice", example: "They sing a happy song." },
    { word: "dance",   pos: "v",   unit: 16, cat: "a moving action", definition: "to move your body to music", example: "We dance in the hall." },
    { word: "listen",  pos: "v",   unit: 16, cat: "a still action", definition: "to use your ears with care", example: "We listen to the story." },
    { word: "quiet",   pos: "adj", unit: 16, cat: "a describing word", definition: "making almost no sound", example: "The room is very quiet." },
    { word: "fast",    pos: "adj", unit: 16, cat: "a describing word", definition: "moving at great speed",  example: "That is a fast train." },

    { word: "cow",     pos: "n",   unit: 17, cat: "a farm animal", definition: "the big animal that gives us milk", example: "The cow ate the grass." },
    { word: "pig",     pos: "n",   unit: 17, cat: "a farm animal", definition: "a pink farm animal with a curly tail", example: "A pig rolled in the mud." },
    { word: "sheep",   pos: "n",   unit: 17, cat: "a farm animal", definition: "a farm animal with a woolly coat", example: "The sheep stood by the gate." },
    { word: "duck",    pos: "n",   unit: 17, cat: "a farm animal", definition: "a bird that swims on a pond", example: "One duck swam away." },
    { word: "horse",   pos: "n",   unit: 17, cat: "a farm animal", definition: "a big animal that people ride", example: "The horse ran to the field." },
    { word: "farm",    pos: "n",   unit: 17, cat: "a place", definition: "land where animals and crops are kept", example: "We visit the farm." },
    { word: "barn",    pos: "n",   unit: 17, cat: "a place", definition: "the big shed where hay is kept",  example: "The barn is bright red." },
    { word: "muddy",   pos: "adj", unit: 17, cat: "a describing word", definition: "covered in wet earth",  example: "My boots are very muddy." },

    { word: "cake",    pos: "n",   unit: 18, cat: "a party thing", definition: "a sweet food you bake for a birthday", example: "We ate a big cake." },
    { word: "balloon", pos: "n",   unit: 18, cat: "a party thing", definition: "a bag of air on a string",  example: "My balloon flew away." },
    { word: "present", pos: "n",   unit: 18, cat: "a party thing", definition: "something you give to someone", example: "She opened her present." },
    { word: "candle",  pos: "n",   unit: 18, cat: "a party thing", definition: "a wax stick with a small flame", example: "Blow out the candle." },
    { word: "party",   pos: "n",   unit: 18, cat: "a party thing", definition: "a time when friends meet to have fun", example: "The party starts at four." },
    { word: "open",    pos: "v",   unit: 18, cat: "an action", definition: "to undo something so you can see inside", example: "Please open the box." },
    { word: "blow",    pos: "v",   unit: 18, cat: "an action", definition: "to push air out of your mouth", example: "We blow the candles out." },
    { word: "funny",   pos: "adj", unit: 18, cat: "a describing word", definition: "making people laugh",   example: "That hat is very funny." }
  ],

  grammarPoints: [
    {
      id: "b-i-am", name: "I am", unit: 1,
      structure: "I + am + word",
      clozeTarget: CLOZE.am,
      errorRules: rules(RULE.amIs),
      sentences: [
        { text: "I am happy today.",            difficulty: 1 },
        { text: "I am your new friend.",        difficulty: 1 },
        { text: "I am six years old.",          difficulty: 1 },
        { text: "I am ready for school.",       difficulty: 2 },
        { text: "I am sorry about the mess.",   difficulty: 2 },
        { text: "I am here with my teacher.",   difficulty: 3 }
      ]
    },
    {
      id: "b-this-is", name: "This is / These are", unit: 2,
      structure: "This is + one thing / These are + more than one",
      clozeTarget: CLOZE.thisIs,
      errorRules: rules(RULE.thisThese, RULE.isAre),
      sentences: [
        { text: "This is my baby brother.",     difficulty: 1 },
        { text: "These are my two sisters.",    difficulty: 1 },
        { text: "This is our new house.",       difficulty: 1 },
        { text: "These are the small rooms.",   difficulty: 2 },
        { text: "This is my kind teacher.",     difficulty: 2 },
        { text: "These are my best friends.",   difficulty: 3 }
      ]
    },
    {
      id: "b-i-have", name: "have and has", unit: 3,
      structure: "I / we / you / they have + he / she / it has",
      clozeTarget: CLOZE.haveGot,
      errorRules: rules(RULE.haveHas, RULE.plural),
      sentences: [
        { text: "I have two small hands.",      difficulty: 1 },
        { text: "We have ten pink toes.",       difficulty: 1 },
        { text: "You have two strong arms.",    difficulty: 2 },
        { text: "They have very long legs.",    difficulty: 2 },
        { text: "She has two brown eyes.",      difficulty: 2 },
        { text: "He has one big head.",         difficulty: 3 }
      ]
    },
    {
      id: "b-it-is", name: "It is + colour", unit: 4,
      structure: "It is + a + colour + thing",
      clozeTarget: CLOZE.be,
      errorRules: rules(RULE.isAre, RULE.aAn, RULE.plural),
      sentences: [
        { text: "It is a red ball.",            difficulty: 1 },
        { text: "The kites are bright blue.",   difficulty: 1 },
        { text: "My crayons are dark green.",   difficulty: 2 },
        { text: "It is a yellow flower.",       difficulty: 2 },
        { text: "These crayons are yellow and red.", difficulty: 2 },
        { text: "It is an old blue coat.",      difficulty: 3 }
      ]
    },
    {
      id: "b-there-are", name: "There is / There are", unit: 5,
      structure: "There is + one / There are + more than one",
      clozeTarget: CLOZE.be,
      errorRules: rules(RULE.isAre, RULE.plural, RULE.aAn),
      sentences: [
        { text: "There are two cats here.",     difficulty: 1 },
        { text: "There is a big table.",        difficulty: 1 },
        { text: "There are four green apples.", difficulty: 2 },
        { text: "There are many stars tonight.", difficulty: 2 },
        { text: "There is an egg in the nest.", difficulty: 2 },
        { text: "There are ten new books.",     difficulty: 3 }
      ]
    },
    {
      id: "b-i-like", name: "like and likes", unit: 6,
      structure: "I / you / we / they like + he / she / it likes",
      clozeTarget: CLOZE.thirdPerson,
      errorRules: rules(RULE.thirdPerson, RULE.plural),
      sentences: [
        { text: "She likes the big drums.",     difficulty: 1 },
        { text: "He likes my soft toys.",       difficulty: 1 },
        { text: "My sister likes red kites.",   difficulty: 2 },
        { text: "The baby likes noisy dolls.",  difficulty: 2 },
        { text: "My friend likes new games.",   difficulty: 2 },
        { text: "Our teacher likes quiet rooms.", difficulty: 3 }
      ]
    },
    {
      id: "b-plurals", name: "Plural nouns with -s", unit: 7,
      structure: "one cat / two cats - add -s for more than one",
      clozeTarget: CLOZE.plural,
      errorRules: rules(RULE.plural, RULE.isAre),
      sentences: [
        { text: "Two dogs are in the garden.",  difficulty: 1 },
        { text: "Three birds are in the tree.", difficulty: 1 },
        { text: "Four rabbits are very soft.",  difficulty: 2 },
        { text: "Ten ducks are on the pond.",   difficulty: 2 },
        { text: "Many cats are on the wall.",   difficulty: 2 },
        { text: "Some birds are on the grass.", difficulty: 3 }
      ]
    },
    {
      id: "b-a-an", name: "a and an", unit: 8,
      structure: "a + consonant sound / an + vowel sound",
      clozeTarget: CLOZE.article,
      errorRules: rules(RULE.aAn, RULE.thirdPerson, RULE.plural),
      sentences: [
        { text: "She wants an apple please.",     difficulty: 1 },
        { text: "She wants a glass of milk.",     difficulty: 1 },
        { text: "He eats an egg for breakfast.",  difficulty: 2 },
        { text: "Mum wants a bowl of rice.",      difficulty: 2 },
        { text: "My brother wants an orange drink.", difficulty: 2 },
        { text: "Dad makes a sweet cake.",        difficulty: 3 }
      ]
    },
    {
      id: "b-wearing", name: "is wearing", unit: 9,
      structure: "he / she + is + wearing + clothes",
      clozeTarget: CLOZE.beIng,
      errorRules: rules(RULE.ingForm, RULE.isAre, RULE.plural),
      sentences: [
        { text: "She is wearing a warm coat.",  difficulty: 1 },
        { text: "He is wearing new shoes.",     difficulty: 1 },
        { text: "They are wearing sun hats.",   difficulty: 2 },
        { text: "My sister is wearing a dress.", difficulty: 2 },
        { text: "We are wearing red socks.",    difficulty: 2 },
        { text: "The baby is wearing tiny shoes.", difficulty: 3 }
      ]
    },
    {
      id: "b-in-on-under", name: "in, on and under", unit: 10,
      structure: "the thing + is + in / on / under + the place",
      clozeTarget: CLOZE.preposition,
      errorRules: rules(RULE.prepositionPlace, RULE.isAre),
      sentences: [
        { text: "The cup is on the table.",     difficulty: 1 },
        { text: "My shoes are under the bed.",  difficulty: 1 },
        { text: "Mum is in the kitchen.",       difficulty: 2 },
        { text: "The cat is under the chair.",  difficulty: 2 },
        { text: "A bird is on the window.",     difficulty: 2 },
        { text: "The toys are in the box.",     difficulty: 3 }
      ]
    },
    {
      id: "b-can", name: "can for what we do", unit: 11,
      structure: "subject + can + base verb",
      clozeTarget: CLOZE.modal,
      errorRules: rules(RULE.modal, RULE.plural),
      sentences: [
        { text: "I can run to the gate.",       difficulty: 1 },
        { text: "We can climb that tall tree.", difficulty: 1 },
        { text: "She can jump very high.",      difficulty: 2 },
        { text: "They can play on the swings.", difficulty: 2 },
        { text: "He can sit on the grass.",     difficulty: 2 },
        { text: "You can slide down very fast.", difficulty: 3 }
      ]
    },
    {
      id: "b-weather-is", name: "It is + weather", unit: 12,
      structure: "It is + weather word",
      clozeTarget: CLOZE.be,
      errorRules: rules(RULE.isAre, RULE.aAn, RULE.plural),
      sentences: [
        { text: "The days are very cold now.",   difficulty: 1 },
        { text: "The clouds are dark and grey.", difficulty: 1 },
        { text: "It is a hot sunny day.",        difficulty: 2 },
        { text: "My boots are wet again.",       difficulty: 2 },
        { text: "It is a windy afternoon.",      difficulty: 2 },
        { text: "It is a cold winter night.",    difficulty: 3 }
      ]
    },
    {
      id: "b-time-words", name: "in, on and at for time", unit: 13,
      structure: "in the morning / on Monday / at night",
      clozeTarget: CLOZE.preposition,
      errorRules: rules(RULE.prepositionTime, RULE.prepositionPlace, RULE.thirdPerson, RULE.plural),
      sentences: [
        { text: "She gets up in the morning.",  difficulty: 1 },
        { text: "The owls hunt at night.",      difficulty: 1 },
        { text: "We swim on Monday.",           difficulty: 2 },
        { text: "She reads in the evening.",    difficulty: 2 },
        { text: "The bus comes in the afternoon.", difficulty: 2 },
        { text: "We have games on Friday.",     difficulty: 3 }
      ]
    },
    {
      id: "b-my-your", name: "my, your and our", unit: 14,
      structure: "my / your / our + thing",
      clozeTarget: CLOZE.be,
      errorRules: rules(RULE.isAre, RULE.plural, RULE.prepositionPlace),
      sentences: [
        { text: "My pencil is on the desk.",    difficulty: 1 },
        { text: "Your books are in the bag.",   difficulty: 1 },
        { text: "Our teacher is very kind.",    difficulty: 2 },
        { text: "My bag is under the chair.",   difficulty: 2 },
        { text: "Your crayons are on my desk.", difficulty: 2 },
        { text: "Our classroom is bright and neat.", difficulty: 3 }
      ]
    },
    {
      id: "b-feelings", name: "I am + feeling", unit: 15,
      structure: "I am / he is / they are + feeling",
      clozeTarget: CLOZE.be,
      errorRules: rules(RULE.amIs, RULE.isAre, RULE.plural),
      sentences: [
        { text: "I am happy at the park.",       difficulty: 1 },
        { text: "He is sad about the storms.",   difficulty: 1 },
        { text: "We are tired after games.",     difficulty: 2 },
        { text: "She is angry with her brothers.", difficulty: 2 },
        { text: "I am scared of loud storms.",   difficulty: 2 },
        { text: "The boys are calm and quiet.",  difficulty: 3 }
      ]
    },
    {
      id: "b-doing-now", name: "What we are doing now", unit: 16,
      structure: "subject + am / is / are + verb-ing",
      clozeTarget: CLOZE.beIng,
      errorRules: rules(RULE.ingForm, RULE.isAre, RULE.plural),
      sentences: [
        { text: "We are walking to school.",    difficulty: 1 },
        { text: "She is singing a happy song.", difficulty: 1 },
        { text: "They are dancing in the hall.", difficulty: 2 },
        { text: "He is sitting on the mat.",    difficulty: 2 },
        { text: "The children are listening carefully.", difficulty: 2 },
        { text: "My friends are standing by the door.", difficulty: 3 }
      ]
    },
    {
      id: "b-farm-a-an", name: "a and an with animals", unit: 17,
      structure: "a + consonant sound / an + vowel sound",
      clozeTarget: CLOZE.article,
      errorRules: rules(RULE.aAn, RULE.thirdPerson, RULE.isAre, RULE.plural),
      sentences: [
        { text: "A cow is in the field.",        difficulty: 1 },
        { text: "An old horse eats the hay.",    difficulty: 1 },
        { text: "A pig rolls in the mud.",       difficulty: 2 },
        { text: "An egg is under the hen.",      difficulty: 2 },
        { text: "A duck swims on the pond.",     difficulty: 2 },
        { text: "The sheep are near a barn.",    difficulty: 3 }
      ]
    },
    {
      id: "b-we-are", name: "We are (review)", unit: 18,
      structure: "we / they + are + word",
      clozeTarget: CLOZE.be,
      errorRules: rules(RULE.isAre, RULE.plural, RULE.aAn),
      sentences: [
        { text: "We are at a birthday party.",  difficulty: 1 },
        { text: "The balloons are red and blue.", difficulty: 1 },
        { text: "They are opening the presents.", difficulty: 2 },
        { text: "We are eating a big cake.",    difficulty: 2 },
        { text: "The candles are very bright.", difficulty: 2 },
        { text: "Our friends are very funny.",  difficulty: 3 }
      ]
    }
  ],

  phonicsPatterns: [
    { id: "L0p1",  unit: 1,  focus: "Short a: the -at and -an families",
      columns: [{ label: "at", words: ["cat", "hat", "mat", "sat", "flat"] },
                { label: "an", words: ["man", "can", "fan", "pan", "plan"] }] },
    { id: "L0p2",  unit: 2,  focus: "Short a: the -ap and -ag families",
      columns: [{ label: "ap", words: ["cap", "map", "tap", "nap", "clap"] },
                { label: "ag", words: ["bag", "tag", "wag", "rag", "flag"] }] },
    { id: "L0p3",  unit: 3,  focus: "Short i: the -it and -ip families",
      columns: [{ label: "it", words: ["sit", "hit", "fit", "bit", "spit"] },
                { label: "ip", words: ["lip", "tip", "dip", "rip", "drip"] }] },
    { id: "L0p4",  unit: 4,  focus: "Short i: the -ig and -in families",
      columns: [{ label: "ig", words: ["big", "dig", "pig", "wig", "twig"] },
                { label: "in", words: ["bin", "fin", "pin", "win", "spin"] }] },
    { id: "L0p5",  unit: 5,  focus: "Short o: the -op and -ot families",
      columns: [{ label: "op", words: ["hop", "top", "mop", "pop", "stop"] },
                { label: "ot", words: ["hot", "pot", "dot", "cot", "spot"] }] },
    { id: "L0p6",  unit: 6,  focus: "Short o: the -og and -ob families",
      columns: [{ label: "og", words: ["dog", "log", "fog", "jog", "frog"] },
                { label: "ob", words: ["job", "rob", "sob", "cob", "knob"] }] },
    { id: "L0p7",  unit: 7,  focus: "Short u: the -ug and -un families",
      columns: [{ label: "ug", words: ["bug", "rug", "hug", "jug", "mug"] },
                { label: "un", words: ["sun", "run", "fun", "bun", "spun"] }] },
    { id: "L0p8",  unit: 8,  focus: "Short u: the -ub and -ut families",
      columns: [{ label: "ub", words: ["tub", "rub", "cub", "club", "grub"] },
                { label: "ut", words: ["but", "cut", "hut", "nut", "shut"] }] },
    { id: "L0p9",  unit: 9,  focus: "Short e: the -ed and -en families",
      columns: [{ label: "ed", words: ["bed", "red", "fed", "led", "sled"] },
                { label: "en", words: ["hen", "pen", "ten", "men", "then"] }] },
    { id: "L0p10", unit: 10, focus: "Short e: the -et and -eg families",
      columns: [{ label: "et", words: ["net", "pet", "wet", "jet", "get"] },
                { label: "eg", words: ["leg", "peg", "beg", "keg", "egg"] }] },
    { id: "L0p11", unit: 11, focus: "Double letters at the end: ck and ll",
      columns: [{ label: "ck", words: ["duck", "sock", "rock", "kick", "pack"] },
                { label: "ll", words: ["bell", "tell", "fell", "well", "doll"] }] },
    { id: "L0p12", unit: 12, focus: "Double letters at the end: ss and ff",
      columns: [{ label: "ss", words: ["kiss", "miss", "less", "mess", "grass"] },
                { label: "ff", words: ["off", "puff", "cuff", "stuff", "cliff"] }] },
    { id: "L0p13", unit: 13, focus: "Two letters, one sound: sh and ch",
      columns: [{ label: "sh", words: ["ship", "shop", "fish", "shed", "shell"] },
                { label: "ch", words: ["chip", "chop", "chin", "much", "rich"] }] },
    { id: "L0p14", unit: 14, focus: "Two letters, one sound: th and wh",
      columns: [{ label: "th", words: ["this", "that", "with", "path", "moth"] },
                { label: "wh", words: ["when", "what", "whip", "white", "wheel"] }] },
    { id: "L0p15", unit: 15, focus: "End blends: ng and nk",
      columns: [{ label: "ng", words: ["ring", "king", "sing", "long", "wing"] },
                { label: "nk", words: ["pink", "sink", "bank", "think", "drink"] }] },
    { id: "L0p16", unit: 16, focus: "Long a spelled ai and ay",
      columns: [{ label: "ai", words: ["rain", "tail", "snail", "train", "paint"] },
                { label: "ay", words: ["day", "play", "stay", "tray", "clay"] }] },
    { id: "L0p17", unit: 17, focus: "Long e and long o: ee and oa",
      columns: [{ label: "ee", words: ["see", "tree", "feet", "green", "sleep"] },
                { label: "oa", words: ["boat", "coat", "goat", "road", "soap"] }] },
    { id: "L0p18", unit: 18, focus: "Longer vowels: oo and ar",
      columns: [{ label: "oo", words: ["moon", "soon", "food", "room", "zoo"] },
                { label: "ar", words: ["car", "star", "farm", "park", "hard"] }] }
  ]
});
