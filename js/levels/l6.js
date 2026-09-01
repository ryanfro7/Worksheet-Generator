/* LEVEL 6 - "Scholars", ages 11-12. SAMPLE CONTENT.
 *
 * The transition year. Vocabulary is the abstract, academic band needed
 * for secondary study, sentences carry subordinate clauses, and the
 * spelling strand finishes the Greek and Latin roots that unlock most
 * unfamiliar academic words.
 */

defineLevel({
  level: 6,
  code: "6",
  label: "Level 6",
  name: "Scholars",
  ages: "11-12",
  defaults: { count: 12, lineStyle: "solid", lineSize: "sm", textSize: "sm", maxDifficulty: 3 },

  units: [
    { id: "L6u1",  number: 1,  title: "Persuasive Writing", bigQuestion: "How do words change minds?",      icon: "\u{1F58B}️" },
    { id: "L6u2",  number: 2,  title: "Genetics",           bigQuestion: "Why are you like your parents?",  icon: "\u{1F9EC}" },
    { id: "L6u3",  number: 3,  title: "The Industrial Age", bigQuestion: "What did the factories change?",  icon: "\u{1F3ED}" },
    { id: "L6u4",  number: 4,  title: "Climate Science",    bigQuestion: "How do we know it is warming?",   icon: "\u{1F321}️" },
    { id: "L6u5",  number: 5,  title: "Philosophy",         bigQuestion: "How should we live?",             icon: "\u{1F4AD}" },
    { id: "L6u6",  number: 6,  title: "World Religions",    bigQuestion: "What do people believe?",         icon: "\u{1F54C}" },
    { id: "L6u7",  number: 7,  title: "Economics",          bigQuestion: "Who gets what, and why?",         icon: "\u{1F4C8}" },
    { id: "L6u8",  number: 8,  title: "Film and Media",     bigQuestion: "How do images tell stories?",     icon: "\u{1F3AC}" },
    { id: "L6u9",  number: 9,  title: "The Nervous System", bigQuestion: "How fast can a body react?",      icon: "\u{26A1}" },
    { id: "L6u10", number: 10, title: "Lost Civilisations", bigQuestion: "Why do societies collapse?",      icon: "\u{1F5FF}" },
    { id: "L6u11", number: 11, title: "Human Rights",       bigQuestion: "What does everyone deserve?",     icon: "\u{1F91D}" },
    { id: "L6u12", number: 12, title: "Statistics",         bigQuestion: "Can numbers mislead you?",        icon: "\u{1F4CA}" },
    { id: "L6u13", number: 13, title: "Literature",         bigQuestion: "Why do we study old books?",      icon: "\u{1F4DA}" },
    { id: "L6u14", number: 14, title: "Engineering",        bigQuestion: "How do we build the impossible?", icon: "\u{1F3D7}️" },
    { id: "L6u15", number: 15, title: "Global Health",      bigQuestion: "How do we stop a disease?",       icon: "\u{1FA7A}" },
    { id: "L6u16", number: 16, title: "Politics",           bigQuestion: "How should decisions be made?",   icon: "\u{1F5F3}️" },
    { id: "L6u17", number: 17, title: "Artificial Intelligence", bigQuestion: "Can a machine understand?", icon: "\u{1F9E0}" },
    { id: "L6u18", number: 18, title: "Future Careers",     bigQuestion: "What work will exist?",           icon: "\u{1F9ED}" }
  ],

  vocab: [
    { word: "rhetoric", pos: "n",   unit: 1, cat: "a persuasion word", definition: "the art of speaking or writing to influence people", example: "His rhetoric swayed the crowd." },
    { word: "emphasis", pos: "n",   unit: 1, cat: "a persuasion word", definition: "extra weight given to one idea", example: "The emphasis fell on cost." },
    { word: "appeal",   pos: "n",   unit: 1, cat: "a persuasion word", definition: "an attempt to move somebody to act", example: "Her appeal raised thousands." },
    { word: "bias",     pos: "n",   unit: 1, cat: "a persuasion word", definition: "an unfair leaning towards one side", example: "The bias was obvious." },
    { word: "audience", pos: "n",   unit: 1, cat: "a person or group", definition: "the people a writer is speaking to", example: "Know your audience first." },
    { word: "advocate", pos: "n",   unit: 1, cat: "a person or group", definition: "a person who argues for a cause", example: "She became an advocate." },
    { word: "persuade", pos: "v",   unit: 1, cat: "an action", definition: "to make somebody change their view", example: "Evidence can persuade doubters." },
    { word: "compelling", pos: "adj", unit: 1, cat: "a describing word", definition: "so convincing you cannot dismiss it", example: "The case is compelling." },

    { word: "gene",     pos: "n",   unit: 2, cat: "a genetics word", definition: "a unit of instruction passed from parent to child", example: "One gene controls eye colour." },
    { word: "chromosome", pos: "n", unit: 2, cat: "a genetics word", definition: "a thread of material carrying many instructions", example: "Each chromosome holds thousands." },
    { word: "heredity", pos: "n",   unit: 2, cat: "a genetics word", definition: "the passing of features from parent to child", example: "Heredity explains the pattern." },
    { word: "mutation", pos: "n",   unit: 2, cat: "a genetics word", definition: "a change in the instructions inside a cell", example: "The mutation was harmless." },
    { word: "variation", pos: "n",  unit: 2, cat: "a genetics word", definition: "the differences between individuals", example: "Variation drives natural selection." },
    { word: "inherit",  pos: "v",   unit: 2, cat: "an action", definition: "to receive a feature from your parents", example: "Children inherit half of each." },
    { word: "replicate", pos: "v",  unit: 2, cat: "an action", definition: "to make an exact copy",           example: "Cells replicate before dividing." },
    { word: "identical", pos: "adj", unit: 2, cat: "a describing word", definition: "exactly the same in every detail", example: "The twins are identical." },

    { word: "factory",  pos: "n",   unit: 3, cat: "an industrial word", definition: "a building where goods are made in quantity", example: "The factory ran day and night." },
    { word: "machinery", pos: "n",  unit: 3, cat: "an industrial word", definition: "machines considered together",  example: "The machinery was deafening." },
    { word: "labour",   pos: "n",   unit: 3, cat: "an industrial word", definition: "work, especially hard physical work", example: "Child labour was common." },
    { word: "reform",   pos: "n",   unit: 3, cat: "an industrial word", definition: "a change made to improve something unjust", example: "The reform limited working hours." },
    { word: "slum",     pos: "n",   unit: 3, cat: "an industrial word", definition: "a crowded, poorly built area of a city", example: "The slum had no drains." },
    { word: "urbanise", pos: "v",   unit: 3, cat: "an action", definition: "to turn countryside into towns and cities", example: "Railways urbanise whole valleys." },
    { word: "exploit",  pos: "v",   unit: 3, cat: "an action", definition: "to use somebody unfairly for your own gain", example: "Owners exploit desperate workers." },
    { word: "relentless", pos: "adj", unit: 3, cat: "a describing word", definition: "never stopping or easing",  example: "The pace was relentless." },

    { word: "carbon",   pos: "n",   unit: 4, cat: "a climate word", definition: "the element released when fuels burn", example: "Carbon builds up steadily." },
    { word: "evidence", pos: "n",   unit: 4, cat: "a climate word", definition: "facts gathered to test an idea",  example: "The evidence is overwhelming." },
    { word: "trend",    pos: "n",   unit: 4, cat: "a climate word", definition: "the general direction of a change over time", example: "The trend points upward." },
    { word: "consensus", pos: "n",  unit: 4, cat: "a climate word", definition: "general agreement among a group", example: "Scientific consensus is clear." },
    { word: "sustainability", pos: "n", unit: 4, cat: "a climate word", definition: "using resources so they last indefinitely", example: "Sustainability guides the plan." },
    { word: "measure",  pos: "v",   unit: 4, cat: "an action", definition: "to find the size or amount of something", example: "Satellites measure sea levels." },
    { word: "mitigate", pos: "v",   unit: 4, cat: "an action", definition: "to make something bad less severe",  example: "Forests mitigate the warming." },
    { word: "irreversible", pos: "adj", unit: 4, cat: "a describing word", definition: "impossible to undo",     example: "Some losses are irreversible." },

    { word: "ethics",   pos: "n",   unit: 5, cat: "a philosophy word", definition: "the study of right and wrong", example: "Ethics asks difficult questions." },
    { word: "logic",    pos: "n",   unit: 5, cat: "a philosophy word", definition: "the rules of correct reasoning", example: "The logic does not hold." },
    { word: "assumption", pos: "n", unit: 5, cat: "a philosophy word", definition: "something taken as true without proof", example: "That assumption is unexamined." },
    { word: "paradox",  pos: "n",   unit: 5, cat: "a philosophy word", definition: "a statement that seems to contradict itself", example: "The paradox has no easy answer." },
    { word: "virtue",   pos: "n",   unit: 5, cat: "a philosophy word", definition: "a quality considered morally good", example: "Patience is a quiet virtue." },
    { word: "reason",   pos: "v",   unit: 5, cat: "an action", definition: "to think through something step by step", example: "We reason from the evidence." },
    { word: "justify",  pos: "v",   unit: 5, cat: "an action", definition: "to give good grounds for a belief", example: "You must justify that claim." },
    { word: "abstract", pos: "adj", unit: 5, cat: "a describing word", definition: "about ideas rather than physical things", example: "The argument is abstract." },

    { word: "ritual",   pos: "n",   unit: 6, cat: "a religion word", definition: "a set of actions repeated in a fixed order", example: "The ritual marks the new year." },
    { word: "pilgrimage", pos: "n", unit: 6, cat: "a religion word", definition: "a journey made to a holy place", example: "The pilgrimage takes six weeks." },
    { word: "scripture", pos: "n",  unit: 6, cat: "a religion word", definition: "the written texts a faith regards as holy", example: "Scripture is read aloud." },
    { word: "worship",  pos: "n",   unit: 6, cat: "a religion word", definition: "acts showing reverence to a god",  example: "Worship begins at dawn." },
    { word: "tradition", pos: "n",  unit: 6, cat: "a religion word", definition: "a custom passed down through generations", example: "The tradition is centuries old." },
    { word: "observe",  pos: "v",   unit: 6, cat: "an action", definition: "to keep a custom or rule faithfully", example: "Families observe the fast." },
    { word: "interpret", pos: "v",  unit: 6, cat: "an action", definition: "to explain the meaning of something", example: "Scholars interpret the texts." },
    { word: "devout",   pos: "adj", unit: 6, cat: "a describing word", definition: "deeply committed to a faith",  example: "She is a devout believer." },

    { word: "supply",   pos: "n",   unit: 7, cat: "an economics word", definition: "the amount of something available", example: "Supply fell sharply." },
    { word: "demand",   pos: "n",   unit: 7, cat: "an economics word", definition: "how much people want to buy",  example: "Demand outran production." },
    { word: "inflation", pos: "n",  unit: 7, cat: "an economics word", definition: "a general rise in prices over time", example: "Inflation eroded their savings." },
    { word: "recession", pos: "n",  unit: 7, cat: "an economics word", definition: "a period when an economy shrinks", example: "The recession lasted two years." },
    { word: "incentive", pos: "n",  unit: 7, cat: "an economics word", definition: "something that encourages a choice", example: "The incentive worked immediately." },
    { word: "allocate", pos: "v",   unit: 7, cat: "an action", definition: "to decide how something is shared out", example: "Governments allocate the funds." },
    { word: "subsidise", pos: "v",  unit: 7, cat: "an action", definition: "to pay part of a cost to keep prices low", example: "States subsidise clean power." },
    { word: "scarce",   pos: "adj", unit: 7, cat: "a describing word", definition: "not enough to meet what is wanted", example: "Housing became scarce." },

    { word: "montage",  pos: "n",   unit: 8, cat: "a film word", definition: "a sequence of short shots cut together", example: "The montage covers ten years." },
    { word: "genre",    pos: "n",   unit: 8, cat: "a film word", definition: "a category of story with shared features", example: "The genre demands a chase." },
    { word: "framing",  pos: "n",   unit: 8, cat: "a film word", definition: "what the camera chooses to include", example: "The framing isolates her." },
    { word: "soundtrack", pos: "n", unit: 8, cat: "a film word", definition: "the music and sound accompanying a film", example: "The soundtrack carries the tension." },
    { word: "protagonist", pos: "n", unit: 8, cat: "a film word", definition: "the main character of a story",   example: "The protagonist never speaks." },
    { word: "convey",   pos: "v",   unit: 8, cat: "an action", definition: "to communicate an idea or feeling",  example: "Close shots convey panic." },
    { word: "edit",     pos: "v",   unit: 8, cat: "an action", definition: "to select and arrange the shots",    example: "Editors edit for rhythm." },
    { word: "subtle",   pos: "adj", unit: 8, cat: "a describing word", definition: "so slight it is easily missed", example: "The change is subtle." },

    { word: "stimulus", pos: "n",   unit: 9, cat: "a nervous system word", definition: "something that causes a reaction", example: "The stimulus was a bright light." },
    { word: "receptor", pos: "n",   unit: 9, cat: "a nervous system word", definition: "a cell that detects a change", example: "Each receptor senses one thing." },
    { word: "impulse",  pos: "n",   unit: 9, cat: "a nervous system word", definition: "an electrical signal travelling along a nerve", example: "The impulse reaches the brain." },
    { word: "synapse",  pos: "n",   unit: 9, cat: "a nervous system word", definition: "the tiny gap between two nerve cells", example: "The synapse passes chemicals." },
    { word: "response", pos: "n",   unit: 9, cat: "a nervous system word", definition: "what the body does after a signal", example: "The response was involuntary." },
    { word: "transmit", pos: "v",   unit: 9, cat: "an action", definition: "to pass a signal from one place to another", example: "Nerves transmit the message." },
    { word: "coordinate", pos: "v", unit: 9, cat: "an action", definition: "to make separate parts work together", example: "The brain must coordinate the muscles." },
    { word: "involuntary", pos: "adj", unit: 9, cat: "a describing word", definition: "happening without you choosing it", example: "Breathing is largely involuntary." },

    { word: "civilisation", pos: "n", unit: 10, cat: "a history word", definition: "a society with cities, writing and government", example: "The civilisation vanished quickly." },
    { word: "artefact", pos: "n",   unit: 10, cat: "a history word", definition: "an object made by people long ago", example: "Each artefact was catalogued." },
    { word: "excavation", pos: "n", unit: 10, cat: "a history word", definition: "the careful digging of a historical site", example: "The excavation took a decade." },
    { word: "empire",   pos: "n",   unit: 10, cat: "a history word", definition: "many lands ruled by one power",  example: "The empire stretched east." },
    { word: "decline",  pos: "n",   unit: 10, cat: "a history word", definition: "a steady fall in power or health", example: "The decline was gradual." },
    { word: "collapse", pos: "v",   unit: 10, cat: "an action", definition: "to fail suddenly and completely",    example: "Trade networks collapse first." },
    { word: "excavate", pos: "v",   unit: 10, cat: "an action", definition: "to dig something out of the ground carefully", example: "Teams excavate each summer." },
    { word: "enigmatic", pos: "adj", unit: 10, cat: "a describing word", definition: "mysterious and hard to explain", example: "The carvings are enigmatic." },

    { word: "liberty",  pos: "n",   unit: 11, cat: "a rights word", definition: "the freedom to act and think as you choose", example: "Liberty has limits." },
    { word: "equality", pos: "n",   unit: 11, cat: "a rights word", definition: "being treated the same regardless of who you are", example: "Equality is written into law." },
    { word: "justice",  pos: "n",   unit: 11, cat: "a rights word", definition: "fair treatment according to what is right", example: "Justice was slow to arrive." },
    { word: "dignity",  pos: "n",   unit: 11, cat: "a rights word", definition: "the respect every person is owed", example: "Dignity cannot be earned away." },
    { word: "discrimination", pos: "n", unit: 11, cat: "a rights word", definition: "treating people worse because of who they are", example: "Discrimination is unlawful here." },
    { word: "campaign", pos: "v",   unit: 11, cat: "an action", definition: "to work in an organised way for a change", example: "Students campaign for reform." },
    { word: "uphold",   pos: "v",   unit: 11, cat: "an action", definition: "to support and maintain a principle", example: "Courts uphold the treaty." },
    { word: "universal", pos: "adj", unit: 11, cat: "a describing word", definition: "applying to everybody everywhere", example: "The right is universal." },

    { word: "average",  pos: "n",   unit: 12, cat: "a statistics word", definition: "the typical value of a set of numbers", example: "The average hides the extremes." },
    { word: "sample",   pos: "n",   unit: 12, cat: "a statistics word", definition: "the small group chosen to represent everyone", example: "The sample was too small." },
    { word: "correlation", pos: "n", unit: 12, cat: "a statistics word", definition: "a link between two things that change together", example: "Correlation is not causation." },
    { word: "proportion", pos: "n", unit: 12, cat: "a statistics word", definition: "the share of a whole",       example: "The proportion has doubled." },
    { word: "margin",   pos: "n",   unit: 12, cat: "a statistics word", definition: "the amount by which a result may be wrong", example: "The margin is three points." },
    { word: "distort",  pos: "v",   unit: 12, cat: "an action", definition: "to present something in a misleading way", example: "Scales can distort a graph." },
    { word: "estimate", pos: "v",   unit: 12, cat: "an action", definition: "to judge an amount roughly",        example: "Analysts estimate the total." },
    { word: "misleading", pos: "adj", unit: 12, cat: "a describing word", definition: "giving a false impression", example: "The headline is misleading." },

    { word: "theme",    pos: "n",   unit: 13, cat: "a literature word", definition: "the underlying idea a work explores", example: "The theme is forgiveness." },
    { word: "symbolism", pos: "n",  unit: 13, cat: "a literature word", definition: "using objects to stand for larger ideas", example: "The symbolism is heavy handed." },
    { word: "narrative", pos: "n",  unit: 13, cat: "a literature word", definition: "the account of connected events", example: "The narrative doubles back." },
    { word: "context",  pos: "n",   unit: 13, cat: "a literature word", definition: "the circumstances in which a work was made", example: "Context explains the anger." },
    { word: "irony",    pos: "n",   unit: 13, cat: "a literature word", definition: "saying one thing while meaning the opposite", example: "The irony is unmistakable." },
    { word: "analyse",  pos: "v",   unit: 13, cat: "an action", definition: "to examine something in close detail", example: "Students analyse the opening." },
    { word: "critique", pos: "v",   unit: 13, cat: "an action", definition: "to judge the strengths and weaknesses of a work", example: "Reviewers critique the ending." },
    { word: "ambiguous", pos: "adj", unit: 13, cat: "a describing word", definition: "open to more than one meaning", example: "The final line is ambiguous." },

    { word: "tolerance", pos: "n",  unit: 14, cat: "an engineering word", definition: "the small error a design is allowed", example: "The tolerance is half a millimetre." },
    { word: "stress",   pos: "n",   unit: 14, cat: "an engineering word", definition: "the internal force a material carries", example: "The stress peaks at the joint." },
    { word: "alloy",    pos: "n",   unit: 14, cat: "an engineering word", definition: "a metal made by mixing two or more metals", example: "The alloy resists corrosion." },
    { word: "prototype", pos: "n",  unit: 14, cat: "an engineering word", definition: "an early model built to test a design", example: "The prototype failed twice." },
    { word: "efficiency", pos: "n", unit: 14, cat: "an engineering word", definition: "how much useful output you get for the input", example: "Efficiency improved by a third." },
    { word: "fabricate", pos: "v",  unit: 14, cat: "an action", definition: "to manufacture a part to a design",  example: "Workshops fabricate each panel." },
    { word: "optimise", pos: "v",   unit: 14, cat: "an action", definition: "to adjust something to work as well as possible", example: "Engineers optimise the shape." },
    { word: "robust",   pos: "adj", unit: 14, cat: "a describing word", definition: "strong enough to survive rough treatment", example: "The design is robust." },

    { word: "epidemic", pos: "n",   unit: 15, cat: "a health word", definition: "a disease spreading quickly through a population", example: "The epidemic peaked in March." },
    { word: "vaccine",  pos: "n",   unit: 15, cat: "a health word", definition: "a preparation that trains the body to resist a disease", example: "The vaccine took a year." },
    { word: "immunity", pos: "n",   unit: 15, cat: "a health word", definition: "the body's ability to resist an infection", example: "Immunity fades over time." },
    { word: "sanitation", pos: "n", unit: 15, cat: "a health word", definition: "clean water and safe disposal of waste", example: "Sanitation saves more lives." },
    { word: "diagnosis", pos: "n",  unit: 15, cat: "a health word", definition: "identifying which illness somebody has", example: "The diagnosis came late." },
    { word: "eradicate", pos: "v",  unit: 15, cat: "an action", definition: "to remove something completely and permanently", example: "Campaigns eradicate whole diseases." },
    { word: "contain",  pos: "v",   unit: 15, cat: "an action", definition: "to stop something spreading further", example: "Officials contain the outbreak." },
    { word: "preventable", pos: "adj", unit: 15, cat: "a describing word", definition: "able to be stopped before it happens", example: "Most cases are preventable." },

    { word: "democracy", pos: "n",  unit: 16, cat: "a politics word", definition: "a system where citizens choose their government", example: "Democracy depends on trust." },
    { word: "constitution", pos: "n", unit: 16, cat: "a politics word", definition: "the set of rules a country is governed by", example: "The constitution limits power." },
    { word: "referendum", pos: "n", unit: 16, cat: "a politics word", definition: "a direct vote by everyone on one question", example: "The referendum split the country." },
    { word: "policy",   pos: "n",   unit: 16, cat: "a politics word", definition: "a plan of action agreed by a government", example: "The policy was abandoned." },
    { word: "majority", pos: "n",   unit: 16, cat: "a politics word", definition: "more than half of a group",   example: "The majority was tiny." },
    { word: "legislate", pos: "v",  unit: 16, cat: "an action", definition: "to make laws",                      example: "Parliaments legislate slowly." },
    { word: "represent", pos: "v",  unit: 16, cat: "an action", definition: "to speak or act on behalf of others", example: "Members represent their voters." },
    { word: "accountable", pos: "adj", unit: 16, cat: "a describing word", definition: "required to explain your decisions", example: "Ministers are accountable." },

    { word: "algorithm", pos: "n",  unit: 17, cat: "a computing word", definition: "a fixed set of steps for solving a problem", example: "The algorithm ranks the results." },
    { word: "dataset",  pos: "n",   unit: 17, cat: "a computing word", definition: "the collection of examples a system learns from", example: "The dataset was incomplete." },
    { word: "automation", pos: "n", unit: 17, cat: "a computing word", definition: "machines doing work people once did", example: "Automation reached the offices." },
    { word: "simulation", pos: "n", unit: 17, cat: "a computing word", definition: "a model that imitates a real process", example: "The simulation ran overnight." },
    { word: "protocol", pos: "n",   unit: 17, cat: "a computing word", definition: "the agreed rules for exchanging information", example: "The protocol is public." },
    { word: "compute",  pos: "v",   unit: 17, cat: "an action", definition: "to work something out by calculation", example: "Machines compute the odds." },
    { word: "predict",  pos: "v",   unit: 17, cat: "an action", definition: "to say what will happen before it does", example: "Models predict the demand." },
    { word: "artificial", pos: "adj", unit: 17, cat: "a describing word", definition: "made by people rather than occurring naturally", example: "The voice is artificial." },

    { word: "apprenticeship", pos: "n", unit: 18, cat: "a work word", definition: "learning a trade while working and being paid", example: "The apprenticeship lasts four years." },
    { word: "qualification", pos: "n", unit: 18, cat: "a work word", definition: "an award showing you have reached a standard", example: "The qualification opens doors." },
    { word: "vocation", pos: "n",   unit: 18, cat: "a work word", definition: "work you feel strongly called to do", example: "Teaching became her vocation." },
    { word: "portfolio", pos: "n",  unit: 18, cat: "a work word", definition: "a collection of your work shown to employers", example: "The portfolio was impressive." },
    { word: "salary",   pos: "n",   unit: 18, cat: "a work word", definition: "fixed pay received regularly for a job", example: "The salary rises each year." },
    { word: "specialise", pos: "v", unit: 18, cat: "an action", definition: "to concentrate on one narrow area", example: "Doctors specialise after training." },
    { word: "collaborate", pos: "v", unit: 18, cat: "an action", definition: "to work jointly with other people", example: "Teams collaborate across countries." },
    { word: "adaptable", pos: "adj", unit: 18, cat: "a describing word", definition: "able to change to suit new conditions", example: "Employers want adaptable staff." }
  ],

  grammarPoints: [
    {
      id: "l6-passive", name: "The passive", unit: 1,
      structure: "the thing + is / are + past participle",
      clozeTarget: CLOZE.be,
      errorRules: rules(RULE.isAre, RULE.pastParticiple, RULE.plural),
      sentences: [
        { text: "The arguments are ordered by importance.", difficulty: 1 },
        { text: "Emotive words are chosen very deliberately.", difficulty: 1 },
        { text: "The claims are supported by hard evidence.", difficulty: 2 },
        { text: "Objections are answered before they arise.", difficulty: 2 },
        { text: "The audience is flattered from the opening.", difficulty: 2 },
        { text: "Compelling appeals are structured with care.", difficulty: 3 }
      ]
    },
    {
      id: "l6-relative", name: "Relative clauses", unit: 2,
      structure: "the thing + which / who + more information",
      clozeTarget: CLOZE.relative,
      errorRules: rules(RULE.whoWhich, RULE.thirdPerson, RULE.plural),
      sentences: [
        { text: "The genes which control height vary widely.", difficulty: 1 },
        { text: "Scientists who study heredity track families.", difficulty: 1 },
        { text: "A mutation which harms nothing often survives.", difficulty: 2 },
        { text: "Researchers who map chromosomes need computers.", difficulty: 2 },
        { text: "The cells which replicate fastest wear out.", difficulty: 2 },
        { text: "Twins who share every gene still differ.", difficulty: 3 }
      ]
    },
    {
      id: "l6-past-simple", name: "Past simple with -ed", unit: 3,
      structure: "subject + verb + -ed",
      clozeTarget: CLOZE.pastEd,
      errorRules: rules(RULE.pastEd, RULE.plural),
      sentences: [
        { text: "Factories transformed the northern cities.", difficulty: 1 },
        { text: "Owners exploited the youngest workers.",  difficulty: 1 },
        { text: "Reformers campaigned for shorter hours.",  difficulty: 2 },
        { text: "Railways connected the growing towns.",   difficulty: 2 },
        { text: "Machinery replaced thousands of hands.",  difficulty: 2 },
        { text: "Overcrowding created relentless slums.",  difficulty: 3 }
      ]
    },
    {
      id: "l6-present-perfect", name: "Present perfect", unit: 4,
      structure: "subject + have / has + past participle",
      clozeTarget: CLOZE.presentPerfect,
      errorRules: rules(RULE.presentPerfect, RULE.haveHas, RULE.plural),
      sentences: [
        { text: "Scientists have measured the rising seas.", difficulty: 1 },
        { text: "The consensus has strengthened over decades.", difficulty: 1 },
        { text: "Governments have promised deep reductions.", difficulty: 2 },
        { text: "Researchers have published thousands of studies.", difficulty: 2 },
        { text: "We have witnessed irreversible losses already.", difficulty: 2 },
        { text: "The trend has continued for fifty years.", difficulty: 3 }
      ]
    },
    {
      id: "l6-modals", name: "Modals of possibility", unit: 5,
      structure: "subject + might / could / must + base verb",
      clozeTarget: CLOZE.modal,
      errorRules: rules(RULE.modal, RULE.plural),
      sentences: [
        { text: "An assumption might hide serious errors.", difficulty: 1 },
        { text: "Philosophers must justify their claims.",  difficulty: 1 },
        { text: "A paradox could reveal a false premise.",  difficulty: 2 },
        { text: "Students should question the definitions.", difficulty: 2 },
        { text: "Careful logic might resolve the dispute.", difficulty: 2 },
        { text: "Abstract ideas must connect to real cases.", difficulty: 3 }
      ]
    },
    {
      id: "l6-third-person", name: "Present simple: he, she and it", unit: 6,
      structure: "he / she / it + verb + -s",
      clozeTarget: CLOZE.thirdPerson,
      errorRules: rules(RULE.thirdPerson, RULE.plural),
      sentences: [
        { text: "The ritual marks the turning year.",     difficulty: 1 },
        { text: "Scripture guides the daily practices.",  difficulty: 1 },
        { text: "A pilgrimage tests the devout traveller.", difficulty: 2 },
        { text: "Tradition shapes the whole ceremony.",   difficulty: 2 },
        { text: "The scholar interprets difficult passages.", difficulty: 2 },
        { text: "Worship unites the scattered communities.", difficulty: 3 }
      ]
    },
    {
      id: "l6-conditionals", name: "First conditional", unit: 7,
      structure: "If + present simple, + will + base verb",
      clozeTarget: CLOZE.modal,
      errorRules: rules(RULE.modal, RULE.thirdPerson, RULE.plural),
      sentences: [
        { text: "If supply falls, prices will rise.",     difficulty: 1 },
        { text: "If demand grows, factories will expand.", difficulty: 1 },
        { text: "If inflation continues, savings will shrink.", difficulty: 2 },
        { text: "If the state subsidises fuel, bills will fall.", difficulty: 2 },
        { text: "If incentives disappear, investors will leave.", difficulty: 2 },
        { text: "If a recession begins, jobs will vanish.", difficulty: 3 }
      ]
    },
    {
      id: "l6-adverbs", name: "Adverbs of manner", unit: 8,
      structure: "verb + adverb (usually adjective + -ly)",
      clozeTarget: CLOZE.adverb,
      errorRules: rules(RULE.adverbLy, RULE.plural),
      sentences: [
        { text: "The camera moves slowly across the room.", difficulty: 1 },
        { text: "Editors cut sharply between the scenes.", difficulty: 1 },
        { text: "The soundtrack swells gradually towards the end.", difficulty: 2 },
        { text: "Actors deliver the lines quietly.",      difficulty: 2 },
        { text: "The montage compresses years neatly.",   difficulty: 2 },
        { text: "Framing isolates the protagonist deliberately.", difficulty: 3 }
      ]
    },
    {
      id: "l6-past-continuous", name: "Past continuous", unit: 9,
      structure: "subject + was / were + verb-ing",
      clozeTarget: CLOZE.beIng,
      errorRules: rules(RULE.ingForm, RULE.wasWere, RULE.plural),
      sentences: [
        { text: "The receptors were detecting tiny changes.", difficulty: 1 },
        { text: "Impulses were racing along the nerves.", difficulty: 1 },
        { text: "The brain was coordinating several muscles.", difficulty: 2 },
        { text: "Researchers were measuring the response times.", difficulty: 2 },
        { text: "Chemicals were crossing the narrow synapses.", difficulty: 2 },
        { text: "The body was reacting before he noticed.", difficulty: 3 }
      ]
    },
    {
      id: "l6-passive-past", name: "The passive in the past", unit: 10,
      structure: "the thing + was / were + past participle",
      clozeTarget: CLOZE.bePast,
      errorRules: rules(RULE.wasWere, RULE.pastParticiple, RULE.plural),
      sentences: [
        { text: "The artefacts were catalogued very carefully.", difficulty: 1 },
        { text: "The site was excavated over ten seasons.", difficulty: 1 },
        { text: "Trade routes were abandoned within decades.", difficulty: 2 },
        { text: "The temples were buried by drifting sand.", difficulty: 2 },
        { text: "Records were destroyed during the collapse.", difficulty: 2 },
        { text: "Enigmatic carvings were photographed from above.", difficulty: 3 }
      ]
    },
    {
      id: "l6-must", name: "must and should", unit: 11,
      structure: "subject + must / should + base verb",
      clozeTarget: CLOZE.modal,
      errorRules: rules(RULE.modal, RULE.plural),
      sentences: [
        { text: "Courts must uphold the basic freedoms.", difficulty: 1 },
        { text: "Schools should teach these universal rights.", difficulty: 1 },
        { text: "Governments must prevent open discrimination.", difficulty: 2 },
        { text: "Citizens should challenge unjust laws.",  difficulty: 2 },
        { text: "Employers must respect the dignity of workers.", difficulty: 2 },
        { text: "Campaigners should document every abuse.", difficulty: 3 }
      ]
    },
    {
      id: "l6-quantifiers", name: "Quantifiers", unit: 12,
      structure: "many / a few + countable, much / a little + uncountable",
      clozeTarget: CLOZE.quantity,
      errorRules: rules(RULE.muchMany, RULE.someAny, RULE.isAre, RULE.plural),
      sentences: [
        { text: "Many samples are far too small.",        difficulty: 1 },
        { text: "Some averages hide enormous differences.", difficulty: 1 },
        { text: "Many graphs are quietly misleading.",    difficulty: 2 },
        { text: "Some correlations mean almost nothing.",  difficulty: 2 },
        { text: "Many proportions are reported without context.", difficulty: 2 },
        { text: "Few margins are stated honestly.",       difficulty: 3 }
      ]
    },
    {
      id: "l6-reported", name: "Reported speech", unit: 13,
      structure: "the critic argued that + what was said",
      clozeTarget: CLOZE.thirdPerson,
      errorRules: rules(RULE.thirdPerson, RULE.wasWere, RULE.plural),
      sentences: [
        { text: "The critic argues that the themes were universal.", difficulty: 1 },
        { text: "She suggests that the endings were deliberate.", difficulty: 1 },
        { text: "He maintains that the narratives were circular.", difficulty: 2 },
        { text: "The essay claims that the symbols were obvious.", difficulty: 2 },
        { text: "She observes that the contexts were forgotten.", difficulty: 2 },
        { text: "The reviewer insists that the images were ambiguous.", difficulty: 3 }
      ]
    },
    {
      id: "l6-infinitive", name: "Saying why with to", unit: 14,
      structure: "verb + to + base verb, to give the reason",
      clozeTarget: CLOZE.infinitive,
      errorRules: rules(RULE.infinitive, RULE.plural),
      sentences: [
        { text: "Engineers build prototypes to test the designs.", difficulty: 1 },
        { text: "Workshops use alloys to resist corrosion.", difficulty: 1 },
        { text: "Designers measure stresses to prevent failures.", difficulty: 2 },
        { text: "Teams optimise shapes to reduce the drag.", difficulty: 2 },
        { text: "We set tolerances to control the costs.",  difficulty: 2 },
        { text: "Robust parts are chosen to survive rough conditions.", difficulty: 3 }
      ]
    },
    {
      id: "l6-comparatives", name: "Comparative adjectives", unit: 15,
      structure: "A is + adjective-er / more + adjective + than B",
      clozeTarget: CLOZE.comparative,
      errorRules: rules(RULE.comparative, RULE.isAre, RULE.plural),
      sentences: [
        { text: "Clean water is cheaper than medicines.", difficulty: 1 },
        { text: "Vaccines are safer than the diseases.",  difficulty: 1 },
        { text: "Prevention is simpler than a cure.",     difficulty: 2 },
        { text: "Rural clinics are scarcer than urban ones.", difficulty: 2 },
        { text: "Early diagnosis is kinder than late treatment.", difficulty: 2 },
        { text: "Sanitation projects are slower than campaigns.", difficulty: 3 }
      ]
    },
    {
      id: "l6-superlatives", name: "Superlative adjectives", unit: 16,
      structure: "the + adjective-est / the most + adjective",
      clozeTarget: CLOZE.superlative,
      errorRules: rules(RULE.superlative, RULE.isAre, RULE.plural),
      sentences: [
        { text: "This is the fairest system we have.",    difficulty: 1 },
        { text: "Referendums give the bluntest answers.", difficulty: 1 },
        { text: "That policy drew the loudest objections.", difficulty: 2 },
        { text: "The smallest majority still governs.",   difficulty: 2 },
        { text: "Written constitutions are the clearest safeguards.", difficulty: 2 },
        { text: "Local elections attract the weakest turnouts.", difficulty: 3 }
      ]
    },
    {
      id: "l6-going-to", name: "going to for plans", unit: 17,
      structure: "subject + am / is / are going to + base verb",
      clozeTarget: CLOZE.goingTo,
      errorRules: rules(RULE.goingTo, RULE.isAre, RULE.plural),
      sentences: [
        { text: "Companies are going to automate more tasks.", difficulty: 1 },
        { text: "The lab is going to publish its datasets.", difficulty: 1 },
        { text: "Regulators are going to audit the algorithms.", difficulty: 2 },
        { text: "Schools are going to teach these protocols.", difficulty: 2 },
        { text: "Researchers are going to run longer simulations.", difficulty: 2 },
        { text: "The team is going to test artificial voices.", difficulty: 3 }
      ]
    },
    {
      id: "l6-questions", name: "Question review", unit: 18,
      structure: "Who / Which / How + question",
      clozeTarget: CLOZE.relative,
      errorRules: rules(RULE.whoWhich, RULE.thirdPerson, RULE.isAre, RULE.superlative),
      sentences: [
        { text: "Which qualification opens the most doors?", difficulty: 1 },
        { text: "Who chooses an apprenticeship these days?", difficulty: 1 },
        { text: "Which skills remain the most valuable?",  difficulty: 2 },
        { text: "Who collaborates across the largest teams?", difficulty: 2 },
        { text: "Which careers demand the widest portfolios?", difficulty: 2 },
        { text: "Who specialises the earliest in their training?", difficulty: 3 }
      ]
    }
  ],

  phonicsPatterns: [
    { id: "L6p1",  unit: 1,  focus: "Word parts: log (word, reason) and rhet (speech)",
      columns: [{ label: "log", words: ["logic", "dialogue", "catalogue", "monologue", "prologue"] },
                { label: "rhet", words: ["rhetoric", "rhetorical", "rhetorician", "rhetorically", "rhetorics"] }] },
    { id: "L6p2",  unit: 2,  focus: "Word parts: gen (birth, kind) and bio (life)",
      columns: [{ label: "gen", words: ["gene", "generate", "genetic", "genuine", "generation"] },
                { label: "bio", words: ["biology", "biography", "biosphere", "biopsy", "symbiotic"] }] },
    { id: "L6p3",  unit: 3,  focus: "Word parts: fact (make) and labor (work)",
      columns: [{ label: "fact", words: ["factory", "manufacture", "benefactor", "artefact", "factual"] },
                { label: "labor", words: ["laborious", "collaborate", "elaborate", "laboratory", "laborer"] }] },
    { id: "L6p4",  unit: 4,  focus: "Word parts: therm (heat) and meter (measure)",
      columns: [{ label: "therm", words: ["thermal", "thermostat", "geothermal", "isotherm", "thermodynamic"] },
                { label: "meter", words: ["barometer", "diameter", "perimeter", "parameter", "kilometer"] }] },
    { id: "L6p5",  unit: 5,  focus: "Word parts: phil (love) and soph (wisdom)",
      columns: [{ label: "phil", words: ["philosophy", "philanthropy", "philharmonic", "bibliophile", "philosopher"] },
                { label: "soph", words: ["sophisticated", "sophomore", "sophistry", "sophist", "unsophisticated"] }] },
    { id: "L6p6",  unit: 6,  focus: "Word parts: theo (god) and sacr (holy)",
      columns: [{ label: "theo", words: ["theology", "theocracy", "theologian", "theoretic", "theorem"] },
                { label: "sacr", words: ["sacred", "sacrifice", "sacrament", "sacrilege", "sacristy"] }] },
    { id: "L6p7",  unit: 7,  focus: "Word parts: cred (believe) and val (worth)",
      columns: [{ label: "cred", words: ["credit", "credible", "incredible", "creditor", "accreditation"] },
                { label: "val", words: ["value", "evaluate", "valid", "equivalent", "prevalent"] }] },
    { id: "L6p8",  unit: 8,  focus: "Word parts: vis (see) and aud (hear)",
      columns: [{ label: "vis", words: ["visual", "revise", "vision", "supervise", "invisible"] },
                { label: "aud", words: ["audience", "audible", "auditorium", "audition", "auditory"] }] },
    { id: "L6p9",  unit: 9,  focus: "Word parts: neuro (nerve) and psych (mind)",
      columns: [{ label: "neuro", words: ["neurology", "neuron", "neurotic", "neuroscience", "neurologist"] },
                { label: "psych", words: ["psychology", "psychic", "psychiatry", "psychopath", "psychedelic"] }] },
    { id: "L6p10", unit: 10, focus: "Word parts: archae (ancient) and civ (citizen)",
      columns: [{ label: "archae", words: ["archaeology", "archaeologist", "archaeological", "archaeopteryx", "archaean"] },
                { label: "civ", words: ["civil", "civilisation", "civic", "civilian", "civility"] }] },
    { id: "L6p11", unit: 11, focus: "Word parts: jus (law) and lib (free)",
      columns: [{ label: "jus", words: ["justice", "justify", "adjust", "unjust", "justification"] },
                { label: "lib", words: ["liberty", "liberal", "liberate", "deliberate", "libertarian"] }] },
    { id: "L6p12", unit: 12, focus: "Word parts: numer (number) and portion (share)",
      columns: [{ label: "numer", words: ["numeral", "numerous", "numerator", "enumerate", "innumerable"] },
                { label: "portion", words: ["proportion", "apportion", "portions", "proportional", "disproportion"] }] },
    { id: "L6p13", unit: 13, focus: "Word parts: narr (tell) and script (write)",
      columns: [{ label: "narr", words: ["narrate", "narrative", "narrator", "narration", "narrating"] },
                { label: "script", words: ["manuscript", "prescription", "description", "transcript", "scripture"] }] },
    { id: "L6p14", unit: 14, focus: "Word parts: mech (machine) and metr (measure)",
      columns: [{ label: "mech", words: ["mechanic", "mechanism", "mechanical", "mechanise", "biomechanics"] },
                { label: "metr", words: ["metric", "symmetry", "geometry", "asymmetric", "metronome"] }] },
    { id: "L6p15", unit: 15, focus: "Word parts: path (feeling, disease) and vac (empty)",
      columns: [{ label: "path", words: ["pathology", "empathy", "sympathy", "pathogen", "apathy"] },
                { label: "vac", words: ["vaccine", "vacuum", "evacuate", "vacant", "vacancy"] }] },
    { id: "L6p16", unit: 16, focus: "Word parts: dem (people) and pol (city, many)",
      columns: [{ label: "dem", words: ["democracy", "epidemic", "demographic", "democratic", "pandemic"] },
                { label: "pol", words: ["politics", "policy", "metropolis", "police", "political"] }] },
    { id: "L6p17", unit: 17, focus: "Word parts: comput (reckon) and simul (likeness)",
      columns: [{ label: "comput", words: ["compute", "computer", "computation", "computational", "recompute"] },
                { label: "simul", words: ["simulate", "simulation", "simultaneous", "simulator", "simulated"] }] },
    { id: "L6p18", unit: 18, focus: "Word parts: voc (call) and spec (kind, look)",
      columns: [{ label: "voc", words: ["vocation", "vocational", "advocate", "evocative", "vocabulary"] },
                { label: "spec", words: ["specialise", "species", "specific", "spectator", "specimen"] }] }
  ]
});
