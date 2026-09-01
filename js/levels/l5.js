/* LEVEL 5 - "Navigators", ages 10-11. SAMPLE CONTENT.
 *
 * Academic English. Units are subject topics, the vocabulary is the
 * tier-two academic band a child meets across every subject, and the
 * spelling strand is entirely Greek and Latin roots.
 */

defineLevel({
  level: 5,
  code: "5",
  label: "Level 5",
  name: "Navigators",
  ages: "10-11",
  defaults: { count: 10, lineStyle: "solid", lineSize: "sm", textSize: "sm", maxDifficulty: 3 },

  units: [
    { id: "L5u1",  number: 1,  title: "Media and News",    bigQuestion: "Who decides what is news?",       icon: "\u{1F4E1}" },
    { id: "L5u2",  number: 2,  title: "Energy",            bigQuestion: "Where will our power come from?", icon: "\u{1F50B}" },
    { id: "L5u3",  number: 3,  title: "Ancient China",     bigQuestion: "What did China invent first?",    icon: "\u{1F3EE}" },
    { id: "L5u4",  number: 4,  title: "Digestion",         bigQuestion: "What happens to your food?",      icon: "\u{1FAC1}" },
    { id: "L5u5",  number: 5,  title: "Natural Disasters", bigQuestion: "Can we prepare for disaster?",    icon: "\u{1F30B}" },
    { id: "L5u6",  number: 6,  title: "Space Exploration", bigQuestion: "Why do we go into space?",        icon: "\u{1F6F0}️" },
    { id: "L5u7",  number: 7,  title: "Wartime Britain",   bigQuestion: "How did ordinary life change?",   icon: "\u{1F6A8}" },
    { id: "L5u8",  number: 8,  title: "Poetry",            bigQuestion: "How do poems make us feel?",      icon: "\u{270D}️" },
    { id: "L5u9",  number: 9,  title: "Ecosystems",        bigQuestion: "How does everything connect?",    icon: "\u{1F30F}" },
    { id: "L5u10", number: 10, title: "Trade and Money",   bigQuestion: "Why do countries trade?",         icon: "\u{1F4B1}" },
    { id: "L5u11", number: 11, title: "The Brain",         bigQuestion: "How do you think?",               icon: "\u{1F9E0}" },
    { id: "L5u12", number: 12, title: "Architecture",      bigQuestion: "What makes a building last?",     icon: "\u{1F3D7}️" },
    { id: "L5u13", number: 13, title: "Migration",         bigQuestion: "Why do people leave home?",       icon: "\u{1F9F3}" },
    { id: "L5u14", number: 14, title: "Sports Science",    bigQuestion: "How do athletes improve?",        icon: "\u{1F3C5}" },
    { id: "L5u15", number: 15, title: "Robots",            bigQuestion: "Should machines decide?",         icon: "\u{1F916}" },
    { id: "L5u16", number: 16, title: "Shakespeare",       bigQuestion: "Why do we still perform him?",    icon: "\u{1F3AD}" },
    { id: "L5u17", number: 17, title: "Oceans in Danger",  bigQuestion: "Can the sea recover?",            icon: "\u{1F421}" },
    { id: "L5u18", number: 18, title: "Debating",          bigQuestion: "How do you change a mind?",       icon: "\u{2696}️" }
  ],

  vocab: [
    { word: "broadcast", pos: "n",  unit: 1, cat: "a media word", definition: "a programme sent out on radio or television", example: "The broadcast reached millions." },
    { word: "bulletin", pos: "n",   unit: 1, cat: "a media word", definition: "a short report of the latest news", example: "The bulletin lasted two minutes." },
    { word: "coverage", pos: "n",   unit: 1, cat: "a media word", definition: "the amount of reporting a story receives", example: "The coverage was relentless." },
    { word: "editor",   pos: "n",   unit: 1, cat: "a person or group", definition: "the person who decides what is printed", example: "The editor cut the piece." },
    { word: "audience", pos: "n",   unit: 1, cat: "a person or group", definition: "the people who watch, read or listen", example: "The audience was unconvinced." },
    { word: "publish",  pos: "v",   unit: 1, cat: "an action", definition: "to make writing available to everyone", example: "They publish the paper daily." },
    { word: "censor",   pos: "v",   unit: 1, cat: "an action", definition: "to remove parts that are thought unsuitable", example: "Governments sometimes censor reports." },
    { word: "impartial", pos: "adj", unit: 1, cat: "a describing word", definition: "not favouring any side",  example: "Good reporting stays impartial." },

    { word: "solar",    pos: "adj", unit: 2, cat: "an energy source", definition: "coming from the sun",      example: "Solar panels cover the roof." },
    { word: "nuclear",  pos: "adj", unit: 2, cat: "an energy source", definition: "released by splitting atoms", example: "Nuclear power makes no smoke." },
    { word: "biomass",  pos: "n",   unit: 2, cat: "an energy source", definition: "fuel made from plants and waste", example: "Biomass burns in the boiler." },
    { word: "turbine",  pos: "n",   unit: 2, cat: "a machine", definition: "a wheel spun by wind, steam or water", example: "The turbine turns steadily." },
    { word: "generator", pos: "n",  unit: 2, cat: "a machine", definition: "a machine that turns movement into electricity", example: "The generator hummed all night." },
    { word: "harness",  pos: "v",   unit: 2, cat: "an action", definition: "to control something so it does useful work", example: "We harness the tide here." },
    { word: "convert",  pos: "v",   unit: 2, cat: "an action", definition: "to change from one form into another", example: "Panels convert light into power." },
    { word: "efficient", pos: "adj", unit: 2, cat: "a describing word", definition: "producing results without waste", example: "The new design is efficient." },

    { word: "dynasty",  pos: "n",   unit: 3, cat: "a Chinese thing", definition: "a line of rulers from one family", example: "The dynasty lasted four centuries." },
    { word: "silk",     pos: "n",   unit: 3, cat: "a Chinese thing", definition: "a fine cloth spun by insects", example: "The silk was traded west." },
    { word: "porcelain", pos: "n",  unit: 3, cat: "a Chinese thing", definition: "a delicate white pottery",  example: "The porcelain is translucent." },
    { word: "scroll",   pos: "n",   unit: 3, cat: "a Chinese thing", definition: "a rolled sheet used for writing", example: "The scroll was two metres long." },
    { word: "pagoda",   pos: "n",   unit: 3, cat: "a Chinese thing", definition: "a tower with many curved roofs", example: "The pagoda has nine storeys." },
    { word: "philosopher", pos: "n", unit: 3, cat: "a person", definition: "a person who studies how to think and live", example: "The philosopher advised the court." },
    { word: "trade",    pos: "v",   unit: 3, cat: "an action", definition: "to exchange goods between places", example: "Merchants trade along the road." },
    { word: "elaborate", pos: "adj", unit: 3, cat: "a describing word", definition: "made with great detail and care", example: "The carving is elaborate." },

    { word: "stomach",  pos: "n",   unit: 4, cat: "a digestion word", definition: "the bag where food is broken down", example: "The stomach churns the food." },
    { word: "intestine", pos: "n",  unit: 4, cat: "a digestion word", definition: "the long tube where goodness is taken in", example: "The intestine is metres long." },
    { word: "enzyme",   pos: "n",   unit: 4, cat: "a digestion word", definition: "a substance that speeds up a body process", example: "One enzyme breaks down starch." },
    { word: "saliva",   pos: "n",   unit: 4, cat: "a digestion word", definition: "the liquid in your mouth that starts digestion", example: "Saliva softens every mouthful." },
    { word: "nutrient", pos: "n",   unit: 4, cat: "a digestion word", definition: "a substance in food that the body uses", example: "Each nutrient has a job." },
    { word: "absorb",   pos: "v",   unit: 4, cat: "an action", definition: "to take something in through a surface", example: "Walls absorb the goodness." },
    { word: "swallow",  pos: "v",   unit: 4, cat: "an action", definition: "to make food go down your throat", example: "Chew before you swallow." },
    { word: "gradual",  pos: "adj", unit: 4, cat: "a describing word", definition: "happening slowly over time", example: "The change is gradual." },

    { word: "earthquake", pos: "n", unit: 5, cat: "a disaster", definition: "a violent shaking of the ground", example: "The earthquake lasted forty seconds." },
    { word: "tsunami",  pos: "n",   unit: 5, cat: "a disaster", definition: "an enormous sea wave caused by movement below", example: "The tsunami crossed the ocean." },
    { word: "avalanche", pos: "n",  unit: 5, cat: "a disaster", definition: "a mass of snow sliding down a slope", example: "An avalanche blocked the pass." },
    { word: "wildfire", pos: "n",   unit: 5, cat: "a disaster", definition: "a fire spreading quickly through dry country", example: "The wildfire jumped the road." },
    { word: "landslide", pos: "n",  unit: 5, cat: "a disaster", definition: "earth and rock sliding down a hillside", example: "A landslide buried the track." },
    { word: "evacuate", pos: "v",   unit: 5, cat: "an action", definition: "to move people away from danger", example: "Officials evacuate the valley." },
    { word: "warn",     pos: "v",   unit: 5, cat: "an action", definition: "to tell people about a coming danger", example: "Sirens warn the whole town." },
    { word: "devastating", pos: "adj", unit: 5, cat: "a describing word", definition: "causing very great damage", example: "The floods were devastating." },

    { word: "mission",  pos: "n",   unit: 6, cat: "a space thing", definition: "a journey with a particular purpose", example: "The mission took eight months." },
    { word: "module",   pos: "n",   unit: 6, cat: "a space thing", definition: "one separate section of a spacecraft", example: "The module separated cleanly." },
    { word: "launchpad", pos: "n",  unit: 6, cat: "a space thing", definition: "the platform a rocket lifts off from", example: "The launchpad was cleared." },
    { word: "capsule",  pos: "n",   unit: 6, cat: "a space thing", definition: "the small sealed part that carries the crew", example: "The capsule splashed down safely." },
    { word: "rover",    pos: "n",   unit: 6, cat: "a space thing", definition: "a vehicle driven across another world", example: "The rover crossed a crater." },
    { word: "dock",     pos: "v",   unit: 6, cat: "an action", definition: "to join two spacecraft together",  example: "The craft dock in orbit." },
    { word: "transmit", pos: "v",   unit: 6, cat: "an action", definition: "to send a signal over a distance", example: "Probes transmit data home." },
    { word: "pioneering", pos: "adj", unit: 6, cat: "a describing word", definition: "doing something for the first time", example: "It was pioneering work." },

    { word: "evacuee",  pos: "n",   unit: 7, cat: "a wartime word", definition: "a person moved away from danger", example: "Each evacuee carried one case." },
    { word: "rationing", pos: "n",  unit: 7, cat: "a wartime word", definition: "limiting how much of something each person gets", example: "Rationing lasted for years." },
    { word: "blackout", pos: "n",   unit: 7, cat: "a wartime word", definition: "covering all lights so towns cannot be seen", example: "The blackout made streets dark." },
    { word: "propaganda", pos: "n", unit: 7, cat: "a wartime word", definition: "information spread to make people think a certain way", example: "Posters spread propaganda widely." },
    { word: "siren",    pos: "n",   unit: 7, cat: "a wartime word", definition: "a loud warning sound",        example: "The siren wailed at midnight." },
    { word: "recruit",  pos: "v",   unit: 7, cat: "an action", definition: "to persuade people to join",       example: "Posters recruit young workers." },
    { word: "ration",   pos: "v",   unit: 7, cat: "an action", definition: "to give out only a fixed amount", example: "Shops ration the sugar." },
    { word: "resilient", pos: "adj", unit: 7, cat: "a describing word", definition: "able to recover quickly from hardship", example: "The city proved resilient." },

    { word: "stanza",   pos: "n",   unit: 8, cat: "a poetry word", definition: "a group of lines in a poem",   example: "Each stanza has four lines." },
    { word: "rhyme",    pos: "n",   unit: 8, cat: "a poetry word", definition: "words that end with the same sound", example: "The rhyme falls on line two." },
    { word: "metaphor", pos: "n",   unit: 8, cat: "a poetry word", definition: "saying one thing is another to explain it", example: "The metaphor compares grief to weather." },
    { word: "simile",   pos: "n",   unit: 8, cat: "a poetry word", definition: "a comparison using like or as", example: "That simile feels tired." },
    { word: "imagery",  pos: "n",   unit: 8, cat: "a poetry word", definition: "language that builds pictures in the mind", example: "The imagery is very cold." },
    { word: "recite",   pos: "v",   unit: 8, cat: "an action", definition: "to say a text aloud from memory",  example: "We recite the poem together." },
    { word: "compose",  pos: "v",   unit: 8, cat: "an action", definition: "to write or create a work",        example: "Poets compose slowly." },
    { word: "lyrical",  pos: "adj", unit: 8, cat: "a describing word", definition: "expressing feeling in a musical way", example: "The verse is lyrical." },

    { word: "ecosystem", pos: "n",  unit: 9, cat: "an ecology word", definition: "all the living things in one place and how they interact", example: "The ecosystem recovered slowly." },
    { word: "species",  pos: "n",   unit: 9, cat: "an ecology word", definition: "one particular kind of living thing", example: "That species is now rare." },
    { word: "biodiversity", pos: "n", unit: 9, cat: "an ecology word", definition: "the variety of living things in a place", example: "Biodiversity is falling fast." },
    { word: "niche",    pos: "n",   unit: 9, cat: "an ecology word", definition: "the particular role a creature plays", example: "Each niche is quickly filled." },
    { word: "decomposer", pos: "n", unit: 9, cat: "an ecology word", definition: "a living thing that breaks down dead matter", example: "A decomposer returns nutrients." },
    { word: "thrive",   pos: "v",   unit: 9, cat: "an action", definition: "to grow strongly and do well",     example: "Ferns thrive in the shade." },
    { word: "compete",  pos: "v",   unit: 9, cat: "an action", definition: "to try to get the same limited thing", example: "Saplings compete for light." },
    { word: "interdependent", pos: "adj", unit: 9, cat: "a describing word", definition: "each depending on the others", example: "These species are interdependent." },

    { word: "import",   pos: "n",   unit: 10, cat: "a trade word", definition: "a good brought in from another country", example: "This import is heavily taxed." },
    { word: "export",   pos: "n",   unit: 10, cat: "a trade word", definition: "a good sent out to another country", example: "Wool was their main export." },
    { word: "currency", pos: "n",   unit: 10, cat: "a trade word", definition: "the money a country uses",     example: "The currency lost value." },
    { word: "profit",   pos: "n",   unit: 10, cat: "a trade word", definition: "money left after costs are paid", example: "The profit was reinvested." },
    { word: "budget",   pos: "n",   unit: 10, cat: "a trade word", definition: "a plan for how money will be spent", example: "The budget was very tight." },
    { word: "invest",   pos: "v",   unit: 10, cat: "an action", definition: "to put money in, hoping it grows", example: "Families invest in land." },
    { word: "exchange", pos: "v",   unit: 10, cat: "an action", definition: "to give one thing and get another", example: "Travellers exchange their money." },
    { word: "global",   pos: "adj", unit: 10, cat: "a describing word", definition: "affecting the whole world", example: "Trade is now global." },

    { word: "neuron",   pos: "n",   unit: 11, cat: "a brain word", definition: "a single cell that carries messages", example: "One neuron links to thousands." },
    { word: "nerve",    pos: "n",   unit: 11, cat: "a brain word", definition: "a bundle of fibres carrying signals", example: "The nerve runs down the arm." },
    { word: "signal",   pos: "n",   unit: 11, cat: "a brain word", definition: "a message sent from one place to another", example: "The signal travels instantly." },
    { word: "reflex",   pos: "n",   unit: 11, cat: "a brain word", definition: "an action your body does without thinking", example: "Blinking is a reflex." },
    { word: "cortex",   pos: "n",   unit: 11, cat: "a brain word", definition: "the folded outer layer of the brain", example: "The cortex handles language." },
    { word: "process",  pos: "v",   unit: 11, cat: "an action", definition: "to deal with information step by step", example: "Brains process sound rapidly." },
    { word: "respond",  pos: "v",   unit: 11, cat: "an action", definition: "to react to something that happens", example: "Muscles respond in milliseconds." },
    { word: "complex",  pos: "adj", unit: 11, cat: "a describing word", definition: "made of many connected parts", example: "The network is complex." },

    { word: "foundation", pos: "n", unit: 12, cat: "a building word", definition: "the solid base a building stands on", example: "The foundation goes down twenty metres." },
    { word: "facade",   pos: "n",   unit: 12, cat: "a building word", definition: "the front face of a building", example: "The facade was restored." },
    { word: "dome",     pos: "n",   unit: 12, cat: "a building word", definition: "a rounded roof shaped like half a ball", example: "The dome is copper covered." },
    { word: "blueprint", pos: "n",  unit: 12, cat: "a building word", definition: "a detailed technical drawing of a plan", example: "The blueprint showed every pipe." },
    { word: "scaffold", pos: "n",   unit: 12, cat: "a building word", definition: "a temporary frame workers climb on", example: "The scaffold came down today." },
    { word: "erect",    pos: "v",   unit: 12, cat: "an action", definition: "to build something upright",      example: "Crews erect the frame first." },
    { word: "renovate", pos: "v",   unit: 12, cat: "an action", definition: "to repair and modernise an old building", example: "They renovate the old mill." },
    { word: "monumental", pos: "adj", unit: 12, cat: "a describing word", definition: "very large and impressive", example: "The hall is monumental." },

    { word: "refugee",  pos: "n",   unit: 13, cat: "a migration word", definition: "a person forced to leave their country", example: "Each refugee had a story." },
    { word: "border",   pos: "n",   unit: 13, cat: "a migration word", definition: "the line dividing two countries", example: "The border was closed." },
    { word: "homeland", pos: "n",   unit: 13, cat: "a migration word", definition: "the country a person comes from", example: "She missed her homeland." },
    { word: "exile",    pos: "n",   unit: 13, cat: "a migration word", definition: "being forced to live away from home", example: "He spent years in exile." },
    { word: "asylum",   pos: "n",   unit: 13, cat: "a migration word", definition: "protection given by another country", example: "They were granted asylum." },
    { word: "flee",     pos: "v",   unit: 13, cat: "an action", definition: "to run away from danger",         example: "Families flee before dawn." },
    { word: "resettle", pos: "v",   unit: 13, cat: "an action", definition: "to help people make a home somewhere new", example: "Charities resettle new arrivals." },
    { word: "displaced", pos: "adj", unit: 13, cat: "a describing word", definition: "forced away from your usual home", example: "Thousands were displaced." },

    { word: "stamina",  pos: "n",   unit: 14, cat: "a fitness word", definition: "the ability to keep going for a long time", example: "Stamina comes from training." },
    { word: "technique", pos: "n",  unit: 14, cat: "a fitness word", definition: "the correct way of doing a movement", example: "Her technique is flawless." },
    { word: "hydration", pos: "n",  unit: 14, cat: "a fitness word", definition: "having enough water in the body", example: "Hydration matters in heat." },
    { word: "recovery", pos: "n",   unit: 14, cat: "a fitness word", definition: "the time a body takes to repair itself", example: "Recovery is part of training." },
    { word: "agility",  pos: "n",   unit: 14, cat: "a fitness word", definition: "the ability to move and change direction quickly", example: "Agility wins the point." },
    { word: "train",    pos: "v",   unit: 14, cat: "an action", definition: "to practise in order to improve", example: "Athletes train twice daily." },
    { word: "monitor",  pos: "v",   unit: 14, cat: "an action", definition: "to watch and measure over time",  example: "Coaches monitor every session." },
    { word: "intense",  pos: "adj", unit: 14, cat: "a describing word", definition: "very strong or extreme",  example: "The session was intense." },

    { word: "sensor",   pos: "n",   unit: 15, cat: "a robot word", definition: "a part that detects light, heat or movement", example: "The sensor failed twice." },
    { word: "algorithm", pos: "n",  unit: 15, cat: "a robot word", definition: "a set of steps a machine follows", example: "The algorithm sorts the images." },
    { word: "automation", pos: "n", unit: 15, cat: "a robot word", definition: "using machines to do work people once did", example: "Automation changed the factory." },
    { word: "actuator", pos: "n",   unit: 15, cat: "a robot word", definition: "the part that makes a machine move", example: "One actuator drives the arm." },
    { word: "interface", pos: "n",  unit: 15, cat: "a robot word", definition: "the point where a person and a machine meet", example: "The interface is simple." },
    { word: "program",  pos: "v",   unit: 15, cat: "an action", definition: "to give a machine its instructions", example: "Students program the robots." },
    { word: "calibrate", pos: "v",  unit: 15, cat: "an action", definition: "to adjust a device so it measures correctly", example: "Engineers calibrate the sensors." },
    { word: "autonomous", pos: "adj", unit: 15, cat: "a describing word", definition: "able to act without a person controlling it", example: "The vehicle is autonomous." },

    { word: "playwright", pos: "n", unit: 16, cat: "a theatre word", definition: "a person who writes plays",  example: "The playwright borrowed old plots." },
    { word: "tragedy",  pos: "n",   unit: 16, cat: "a theatre word", definition: "a serious play that ends badly", example: "The tragedy ends in silence." },
    { word: "comedy",   pos: "n",   unit: 16, cat: "a theatre word", definition: "a play meant to amuse, ending happily", example: "The comedy ends with a wedding." },
    { word: "soliloquy", pos: "n",  unit: 16, cat: "a theatre word", definition: "a speech made alone on stage", example: "The soliloquy reveals his doubt." },
    { word: "verse",    pos: "n",   unit: 16, cat: "a theatre word", definition: "writing arranged in lines with rhythm", example: "Most of the play is verse." },
    { word: "perform",  pos: "v",   unit: 16, cat: "an action", definition: "to present a work to an audience", example: "They perform it outdoors." },
    { word: "rehearse", pos: "v",   unit: 16, cat: "an action", definition: "to practise before a performance", example: "Actors rehearse for weeks." },
    { word: "timeless", pos: "adj", unit: 16, cat: "a describing word", definition: "not losing value as years pass", example: "The themes feel timeless." },

    { word: "pollution", pos: "n",  unit: 17, cat: "a sea issue", definition: "harmful material released into the environment", example: "Pollution reaches every ocean." },
    { word: "overfishing", pos: "n", unit: 17, cat: "a sea issue", definition: "catching fish faster than they can breed", example: "Overfishing emptied the banks." },
    { word: "bleaching", pos: "n",  unit: 17, cat: "a sea issue", definition: "coral turning white because the water is too warm", example: "Bleaching killed the reef." },
    { word: "sanctuary", pos: "n",  unit: 17, cat: "a sea issue", definition: "an area where wildlife is protected", example: "The sanctuary covers vast waters." },
    { word: "quota",    pos: "n",   unit: 17, cat: "a sea issue", definition: "the fixed amount that may be taken", example: "The quota was cut sharply." },
    { word: "restore",  pos: "v",   unit: 17, cat: "an action", definition: "to bring something back to health", example: "Divers restore damaged coral." },
    { word: "regulate", pos: "v",   unit: 17, cat: "an action", definition: "to control something with rules", example: "Nations regulate their fleets." },
    { word: "vulnerable", pos: "adj", unit: 17, cat: "a describing word", definition: "easily harmed or attacked", example: "Young reefs are vulnerable." },

    { word: "argument", pos: "n",   unit: 18, cat: "a debate word", definition: "a reason given to support a view", example: "That argument is very weak." },
    { word: "motion",   pos: "n",   unit: 18, cat: "a debate word", definition: "the statement a debate argues about", example: "The motion was narrowly defeated." },
    { word: "rebuttal", pos: "n",   unit: 18, cat: "a debate word", definition: "a reply that answers the other side", example: "Her rebuttal was devastating." },
    { word: "persuasion", pos: "n", unit: 18, cat: "a debate word", definition: "the art of changing what people think", example: "Persuasion needs evidence." },
    { word: "conclusion", pos: "n", unit: 18, cat: "a debate word", definition: "the final part that sums everything up", example: "The conclusion was rushed." },
    { word: "persuade", pos: "v",   unit: 18, cat: "an action", definition: "to make someone change their mind", example: "Facts persuade more than volume." },
    { word: "concede",  pos: "v",   unit: 18, cat: "an action", definition: "to admit that a point is true",   example: "Good speakers concede fairly." },
    { word: "logical",  pos: "adj", unit: 18, cat: "a describing word", definition: "following sensible reasoning", example: "The order is logical." }
  ],

  grammarPoints: [
    {
      id: "l5-reported", name: "Reported speech", unit: 1,
      structure: "she said that + what was said",
      clozeTarget: CLOZE.thirdPerson,
      errorRules: rules(RULE.thirdPerson, RULE.wasWere, RULE.plural),
      sentences: [
        { text: "The editor says that the reports were accurate.", difficulty: 1 },
        { text: "She claims that the bulletins were shortened.", difficulty: 1 },
        { text: "He argues that the broadcasts were impartial.", difficulty: 2 },
        { text: "The reporter admits that her sources were thin.", difficulty: 2 },
        { text: "She explains that the audiences were falling.", difficulty: 2 },
        { text: "The paper insists that its facts were checked.", difficulty: 3 }
      ]
    },
    {
      id: "l5-passive", name: "The passive", unit: 2,
      structure: "the thing + is / are + past participle",
      clozeTarget: CLOZE.be,
      errorRules: rules(RULE.isAre, RULE.pastParticiple, RULE.plural),
      sentences: [
        { text: "The turbines are turned by strong winds.", difficulty: 1 },
        { text: "Light is converted into useful power.", difficulty: 1 },
        { text: "The generators are cooled by running water.", difficulty: 2 },
        { text: "Waste heat is captured and reused.",    difficulty: 2 },
        { text: "The panels are cleaned twice a year.",  difficulty: 2 },
        { text: "Efficient designs are rewarded by lower bills.", difficulty: 3 }
      ]
    },
    {
      id: "l5-present-perfect", name: "Present perfect", unit: 3,
      structure: "subject + have / has + past participle",
      clozeTarget: CLOZE.presentPerfect,
      errorRules: rules(RULE.presentPerfect, RULE.haveHas, RULE.plural),
      sentences: [
        { text: "Historians have studied the early dynasties.", difficulty: 1 },
        { text: "China has exported silk for centuries.", difficulty: 1 },
        { text: "Museums have collected delicate porcelains.", difficulty: 2 },
        { text: "Scholars have translated the old scrolls.", difficulty: 2 },
        { text: "We have visited three ancient pagodas.", difficulty: 2 },
        { text: "The dynasty has influenced modern designs.", difficulty: 3 }
      ]
    },
    {
      id: "l5-relative", name: "Relative clauses", unit: 4,
      structure: "the thing + which / who + more information",
      clozeTarget: CLOZE.relative,
      errorRules: rules(RULE.whoWhich, RULE.thirdPerson, RULE.plural),
      sentences: [
        { text: "The enzymes which break down starch work fast.", difficulty: 1 },
        { text: "Doctors who study digestion examine samples.", difficulty: 1 },
        { text: "The nutrients which enter the blood travel far.", difficulty: 2 },
        { text: "Cells which line the intestines absorb sugars.", difficulty: 2 },
        { text: "Scientists who measure saliva count enzymes.", difficulty: 2 },
        { text: "The muscles which push food downwards never rest.", difficulty: 3 }
      ]
    },
    {
      id: "l5-past-continuous", name: "Past continuous", unit: 5,
      structure: "subject + was / were + verb-ing",
      clozeTarget: CLOZE.beIng,
      errorRules: rules(RULE.ingForm, RULE.wasWere, RULE.plural),
      sentences: [
        { text: "The sirens were warning the coastal towns.", difficulty: 1 },
        { text: "Rescuers were searching the collapsed houses.", difficulty: 1 },
        { text: "The wildfires were spreading towards the farms.", difficulty: 2 },
        { text: "Officials were evacuating the lower valleys.", difficulty: 2 },
        { text: "The ground was shaking for nearly a minute.", difficulty: 2 },
        { text: "Volunteers were clearing the blocked roads.", difficulty: 3 }
      ]
    },
    {
      id: "l5-modals", name: "might, could and must", unit: 6,
      structure: "subject + might / could / must + base verb",
      clozeTarget: CLOZE.modal,
      errorRules: rules(RULE.modal, RULE.plural),
      sentences: [
        { text: "The rover might discover frozen water.", difficulty: 1 },
        { text: "Crews must check the capsules carefully.", difficulty: 1 },
        { text: "A module could separate during the descent.", difficulty: 2 },
        { text: "Engineers must test the launchpads first.", difficulty: 2 },
        { text: "The probes might transmit for decades.",  difficulty: 2 },
        { text: "Astronauts could dock without any help.",  difficulty: 3 }
      ]
    },
    {
      id: "l5-conditionals", name: "First conditional", unit: 7,
      structure: "If + present simple, + will + base verb",
      clozeTarget: CLOZE.modal,
      errorRules: rules(RULE.modal, RULE.thirdPerson, RULE.plural),
      sentences: [
        { text: "If the siren sounds, families will shelter.", difficulty: 1 },
        { text: "If supplies run short, shops will ration them.", difficulty: 1 },
        { text: "If the blackout holds, the bombers will miss.", difficulty: 2 },
        { text: "If posters persuade people, factories will recruit.", difficulty: 2 },
        { text: "If the raids continue, more evacuees will leave.", difficulty: 2 },
        { text: "If the city stays resilient, morale will hold.", difficulty: 3 }
      ]
    },
    {
      id: "l5-comparatives", name: "Comparative adjectives", unit: 8,
      structure: "A is + adjective-er / more + adjective + than B",
      clozeTarget: CLOZE.comparative,
      errorRules: rules(RULE.comparative, RULE.isAre, RULE.plural),
      sentences: [
        { text: "This stanza is shorter than the others.", difficulty: 1 },
        { text: "Similes are plainer than metaphors.",   difficulty: 1 },
        { text: "The images are sharper than the rhymes.", difficulty: 2 },
        { text: "Free verse is looser than strict forms.", difficulty: 2 },
        { text: "Her later poems are darker than the first.", difficulty: 2 },
        { text: "Spoken words are livelier than printed lines.", difficulty: 3 }
      ]
    },
    {
      id: "l5-superlatives", name: "Superlative adjectives", unit: 9,
      structure: "the + adjective-est / the most + adjective",
      clozeTarget: CLOZE.superlative,
      errorRules: rules(RULE.superlative, RULE.isAre, RULE.plural),
      sentences: [
        { text: "Wetlands are the richest ecosystems here.", difficulty: 1 },
        { text: "This is the rarest species on the island.", difficulty: 1 },
        { text: "Decomposers do the quietest work of all.", difficulty: 2 },
        { text: "Reefs hold the greatest biodiversity.",  difficulty: 2 },
        { text: "That niche is the narrowest in the web.", difficulty: 2 },
        { text: "Old woodlands are the steadiest habitats.", difficulty: 3 }
      ]
    },
    {
      id: "l5-quantifiers", name: "Quantifiers", unit: 10,
      structure: "many / a few + countable, much / a little + uncountable",
      clozeTarget: CLOZE.quantity,
      errorRules: rules(RULE.muchMany, RULE.someAny, RULE.isAre, RULE.plural),
      sentences: [
        { text: "Many countries depend on their exports.", difficulty: 1 },
        { text: "Some budgets are far too optimistic.",  difficulty: 1 },
        { text: "Many traders exchange several currencies.", difficulty: 2 },
        { text: "Some profits are reinvested immediately.", difficulty: 2 },
        { text: "Many imports carry heavy taxes.",       difficulty: 2 },
        { text: "Few markets are truly global.",         difficulty: 3 }
      ]
    },
    {
      id: "l5-infinitive", name: "Saying why with to", unit: 11,
      structure: "verb + to + base verb, to give the reason",
      clozeTarget: CLOZE.infinitive,
      errorRules: rules(RULE.infinitive, RULE.plural),
      sentences: [
        { text: "Scientists scan brains to map the signals.", difficulty: 1 },
        { text: "We practise skills to strengthen the connections.", difficulty: 1 },
        { text: "Doctors test reflexes to check the nerves.", difficulty: 2 },
        { text: "Researchers use models to explain the cortex.", difficulty: 2 },
        { text: "The body sleeps to sort the memories.",  difficulty: 2 },
        { text: "Neurons fire together to build new pathways.", difficulty: 3 }
      ]
    },
    {
      id: "l5-possessive", name: "Showing belonging", unit: 12,
      structure: "the person + 's + their thing",
      clozeTarget: CLOZE.possessive,
      errorRules: rules(RULE.possessive, RULE.isAre, RULE.plural),
      sentences: [
        { text: "The architect's blueprints were extremely detailed.", difficulty: 1 },
        { text: "The cathedral's dome is famous worldwide.", difficulty: 1 },
        { text: "The builder's scaffolds are checked daily.", difficulty: 2 },
        { text: "The museum's facade was carefully restored.", difficulty: 2 },
        { text: "The tower's foundations are sunk deep.", difficulty: 2 },
        { text: "The engineer's drawings were monumental in scale.", difficulty: 3 }
      ]
    },
    {
      id: "l5-going-to", name: "going to for plans", unit: 13,
      structure: "subject + am / is / are going to + base verb",
      clozeTarget: CLOZE.goingTo,
      errorRules: rules(RULE.goingTo, RULE.isAre, RULE.plural),
      sentences: [
        { text: "Charities are going to resettle the families.", difficulty: 1 },
        { text: "The council is going to open new centres.", difficulty: 1 },
        { text: "Volunteers are going to teach the children.", difficulty: 2 },
        { text: "The country is going to review its borders.", difficulty: 2 },
        { text: "They are going to grant asylum quickly.", difficulty: 2 },
        { text: "Schools are going to welcome displaced pupils.", difficulty: 3 }
      ]
    },
    {
      id: "l5-adverbs", name: "Adverbs of manner", unit: 14,
      structure: "verb + adverb (usually adjective + -ly)",
      clozeTarget: CLOZE.adverb,
      errorRules: rules(RULE.adverbLy, RULE.plural),
      sentences: [
        { text: "Sprinters accelerate rapidly from the blocks.", difficulty: 1 },
        { text: "Coaches monitor sessions closely all season.", difficulty: 1 },
        { text: "Swimmers turn smoothly at both ends.", difficulty: 2 },
        { text: "Athletes recover slowly after intense weeks.", difficulty: 2 },
        { text: "Gymnasts land precisely on the mats.",  difficulty: 2 },
        { text: "Runners pace themselves carefully over distances.", difficulty: 3 }
      ]
    },
    {
      id: "l5-third-person", name: "Present simple: he, she and it", unit: 15,
      structure: "he / she / it + verb + -s",
      clozeTarget: CLOZE.thirdPerson,
      errorRules: rules(RULE.thirdPerson, RULE.plural),
      sentences: [
        { text: "The sensor detects tiny movements.",    difficulty: 1 },
        { text: "An algorithm sorts thousands of images.", difficulty: 1 },
        { text: "The actuator lifts the heavy panels.",  difficulty: 2 },
        { text: "Automation replaces repetitive tasks.",  difficulty: 2 },
        { text: "The interface hides the difficult parts.", difficulty: 2 },
        { text: "An autonomous vehicle chooses its own route.", difficulty: 3 }
      ]
    },
    {
      id: "l5-past-simple", name: "Past simple with -ed", unit: 16,
      structure: "subject + verb + -ed",
      clozeTarget: CLOZE.pastEd,
      errorRules: rules(RULE.pastEd, RULE.plural),
      sentences: [
        { text: "The company rehearsed the tragedy for weeks.", difficulty: 1 },
        { text: "Audiences packed the wooden theatres.", difficulty: 1 },
        { text: "The playwright borrowed his older plots.", difficulty: 2 },
        { text: "Actors performed the comedies outdoors.", difficulty: 2 },
        { text: "Scholars collected the surviving verses.", difficulty: 2 },
        { text: "One soliloquy explained his darkest doubts.", difficulty: 3 }
      ]
    },
    {
      id: "l5-passive-past", name: "The passive in the past", unit: 17,
      structure: "the thing + was / were + past participle",
      clozeTarget: CLOZE.bePast,
      errorRules: rules(RULE.wasWere, RULE.pastParticiple, RULE.plural),
      sentences: [
        { text: "The reefs were damaged by warmer seas.", difficulty: 1 },
        { text: "Quotas were reduced by several nations.", difficulty: 1 },
        { text: "The sanctuary was created ten years ago.", difficulty: 2 },
        { text: "Fishing grounds were emptied within decades.", difficulty: 2 },
        { text: "Corals were bleached across whole systems.", difficulty: 2 },
        { text: "Vulnerable species were protected by new rules.", difficulty: 3 }
      ]
    },
    {
      id: "l5-questions", name: "Question review", unit: 18,
      structure: "Who / Which / How + question",
      clozeTarget: CLOZE.relative,
      errorRules: rules(RULE.whoWhich, RULE.thirdPerson, RULE.isAre, RULE.superlative),
      sentences: [
        { text: "Which argument sounds the most logical?", difficulty: 1 },
        { text: "Who prepares the strongest rebuttals?",  difficulty: 1 },
        { text: "Which motion divides the room the most?", difficulty: 2 },
        { text: "Who concedes a point most gracefully?",  difficulty: 2 },
        { text: "Which conclusion persuades the doubters?", difficulty: 2 },
        { text: "Who uses evidence the most carefully?",  difficulty: 3 }
      ]
    }
  ],

  phonicsPatterns: [
    { id: "L5p1",  unit: 1,  focus: "Word parts: ology (study of) and ism (belief)",
      columns: [{ label: "ology", words: ["psychology", "technology", "apology", "mythology", "zoology"] },
                { label: "ism", words: ["criticism", "mechanism", "optimism", "tourism", "journalism"] }] },
    { id: "L5p2",  unit: 2,  focus: "Word parts: phon and son (sound)",
      columns: [{ label: "phon", words: ["phonics", "symphony", "saxophone", "homophone", "phoneme"] },
                { label: "son", words: ["sonic", "sonar", "resonate", "consonant", "sonnet"] }] },
    { id: "L5p3",  unit: 3,  focus: "Word parts: chron (time) and therm (heat)",
      columns: [{ label: "chron", words: ["chronicle", "chronic", "synchronise", "chronology", "chronometer"] },
                { label: "therm", words: ["thermometer", "thermal", "thermostat", "thermos", "geothermal"] }] },
    { id: "L5p4",  unit: 4,  focus: "Word parts: graph and gram (write)",
      columns: [{ label: "graph", words: ["paragraph", "telegraph", "calligraphy", "graphic", "graphite"] },
                { label: "gram", words: ["grammar", "anagram", "kilogram", "monogram", "epigram"] }] },
    { id: "L5p5",  unit: 5,  focus: "Word parts: vert (turn) and voc (voice)",
      columns: [{ label: "vert", words: ["convert", "divert", "invert", "vertical", "advertise"] },
                { label: "voc", words: ["vocal", "vocabulary", "advocate", "vocation", "evocative"] }] },
    { id: "L5p6",  unit: 6,  focus: "Word parts: pel and puls (drive)",
      columns: [{ label: "pel", words: ["propel", "expel", "repel", "compel", "dispel"] },
                { label: "puls", words: ["pulse", "impulse", "repulse", "compulsory", "propulsion"] }] },
    { id: "L5p7",  unit: 7,  focus: "Word parts: sist (stand firm) and stan (stand)",
      columns: [{ label: "sist", words: ["consist", "resist", "insist", "persist", "assist"] },
                { label: "stan", words: ["constant", "substance", "instance", "circumstance", "stance"] }] },
    { id: "L5p8",  unit: 8,  focus: "Word parts: cept and ceive (take)",
      columns: [{ label: "cept", words: ["accept", "concept", "except", "intercept", "reception"] },
                { label: "ceive", words: ["receive", "deceive", "perceive", "conceive", "receiver"] }] },
    { id: "L5p9",  unit: 9,  focus: "Word parts: fer (carry) and lat (bring)",
      columns: [{ label: "fer", words: ["prefer", "refer", "offer", "differ", "suffer"] },
                { label: "lat", words: ["relate", "collate", "dilate", "elate", "latitude"] }] },
    { id: "L5p10", unit: 10, focus: "Word parts: pos and pon (place, put)",
      columns: [{ label: "pos", words: ["compose", "expose", "deposit", "opposite", "purpose"] },
                { label: "pon", words: ["component", "opponent", "respond", "correspond", "ponder"] }] },
    { id: "L5p11", unit: 11, focus: "Word parts: tain and ten (hold)",
      columns: [{ label: "tain", words: ["contain", "obtain", "maintain", "retain", "fountain"] },
                { label: "ten", words: ["tense", "extend", "intense", "content", "tendency"] }] },
    { id: "L5p12", unit: 12, focus: "Word parts: ambi (both) and omni (all)",
      columns: [{ label: "ambi", words: ["ambiguous", "ambition", "ambidextrous", "ambient", "ambivalent"] },
                { label: "omni", words: ["omnivore", "omnipresent", "omnipotent", "omniscient", "omnibus"] }] },
    { id: "L5p13", unit: 13, focus: "Word parts: mal (bad) and bene (good)",
      columns: [{ label: "mal", words: ["malfunction", "malice", "malnutrition", "malware", "malformed"] },
                { label: "bene", words: ["benefit", "benefactor", "benevolent", "beneficial", "benediction"] }] },
    { id: "L5p14", unit: 14, focus: "Word parts: arch (rule) and crat (power)",
      columns: [{ label: "arch", words: ["architect", "monarch", "archive", "archaeology", "hierarchy"] },
                { label: "crat", words: ["democrat", "aristocrat", "bureaucrat", "autocrat", "technocrat"] }] },
    { id: "L5p15", unit: 15, focus: "Word parts: cise (cut) and cide (kill)",
      columns: [{ label: "cise", words: ["precise", "concise", "incise", "excise", "exorcise"] },
                { label: "cide", words: ["decide", "coincide", "pesticide", "insecticide", "herbicide"] }] },
    { id: "L5p16", unit: 16, focus: "Word parts: nym (name) and phobia (fear)",
      columns: [{ label: "nym", words: ["synonym", "antonym", "homonym", "acronym", "pseudonym"] },
                { label: "phobia", words: ["claustrophobia", "arachnophobia", "hydrophobia", "xenophobia", "technophobia"] }] },
    { id: "L5p17", unit: 17, focus: "Word parts: hydro (water) and aero (air)",
      columns: [{ label: "hydro", words: ["hydrogen", "hydroelectric", "hydrofoil", "hydroplane", "hydrotherapy"] },
                { label: "aero", words: ["aeroplane", "aerobic", "aerosol", "aerodynamic", "aerospace"] }] },
    { id: "L5p18", unit: 18, focus: "Word parts: ped (foot) and man (hand)",
      columns: [{ label: "ped", words: ["pedal", "pedestrian", "centipede", "pedicure", "expedition"] },
                { label: "man", words: ["manual", "manuscript", "manufacture", "manage", "manipulate"] }] }
  ]
});
