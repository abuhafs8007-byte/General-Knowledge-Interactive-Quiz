// Quiz Data
const quizData = {
    mathematics: {
        easy: [
            { q: "What is 7 + 5?", opts: ["10", "11", "12", "13"], ans: 2 },
            { q: "Which of these is a negative integer?", opts: ["5", "-3", "0", "2"], ans: 1 },
            { q: "What is 1/2 as a decimal?", opts: ["0.2", "0.25", "0.5", "0.75"], ans: 2 },
            { q: "Solve: 3 × 4", opts: ["7", "12", "9", "14"], ans: 1 },
            { q: "What is the perimeter of a square with side 5 cm?", opts: ["10 cm", "15 cm", "20 cm", "25 cm"], ans: 2 },
            { q: "How many degrees are in a right angle?", opts: ["45°", "90°", "180°", "360°"], ans: 1 },
            { q: "What is the area of a rectangle with length 6 and width 4?", opts: ["10", "20", "24", "26"], ans: 2 },
            { q: "What is 25% of 100?", opts: ["20", "25", "50", "75"], ans: 1 },
            { q: "Which number is a prime number?", opts: ["4", "6", "9", "7"], ans: 3 },
            { q: "What is the next number in the pattern: 2, 4, 6, ?", opts: ["7", "8", "10", "12"], ans: 1 },
            { q: "What is the mean of 2, 4, 6?", opts: ["3", "4", "5", "6"], ans: 1 },
            { q: "Solve: x + 3 = 7", opts: ["2", "3", "4", "5"], ans: 2 },
            { q: "What is 0.1 + 0.2?", opts: ["0.2", "0.3", "0.4", "0.5"], ans: 1 },
            { q: "How many sides does a triangle have?", opts: ["2", "3", "4", "5"], ans: 1 },
            { q: "What is the probability of getting heads when flipping a fair coin?", opts: ["0", "1/4", "1/2", "1"], ans: 2 },
            { q: "What is 9 squared?", opts: ["18", "27", "81", "72"], ans: 2 },
            { q: "Which coordinate represents the origin?", opts: ["(1,0)", "(0,1)", "(0,0)", "(1,1)"], ans: 2 },
            { q: "What is 3/4 as a percentage?", opts: ["50%", "75%", "25%", "100%"], ans: 1 },
            { q: "Simplify: 10 ÷ 2", opts: ["2", "3", "5", "8"], ans: 2 },
            { q: "How many faces does a cube have?", opts: ["4", "6", "8", "12"], ans: 1 }
        ],
        medium: [
            { q: "Solve: 2x = 14", opts: ["5", "6", "7", "8"], ans: 2 },
            { q: "What is the area of a circle with radius 7? (Use π = 22/7)", opts: ["144", "154", "164", "174"], ans: 1 },
            { q: "Simplify: 3/5 + 2/5", opts: ["1", "5/10", "6/10", "5/5"], ans: 3 },
            { q: "What is the volume of a cube with side 4 cm?", opts: ["16", "32", "64", "48"], ans: 2 },
            { q: "If sin 30° = ?", opts: ["1", "1/2", "√3/2", "0"], ans: 1 },
            { q: "Find the median of 3, 7, 9, 11, 15", opts: ["7", "9", "11", "10"], ans: 1 },
            { q: "Solve: 5x - 5 = 20", opts: ["4", "5", "6", "7"], ans: 1 },
            { q: "What is 15% of 200?", opts: ["25", "30", "35", "40"], ans: 1 },
            { q: "What is the slope of a horizontal line?", opts: ["0", "1", "Undefined", "-1"], ans: 0 },
            { q: "Find the perimeter of a circle with diameter 14 (π=22/7)", opts: ["22", "44", "88", "66"], ans: 1 },
            { q: "Solve inequality: x - 4 > 6", opts: ["x > 10", "x < 10", "x = 10", "x ≥ 10"], ans: 0 },
            { q: "What is the next term: 3, 9, 27, ?", opts: ["54", "72", "81", "90"], ans: 2 },
            { q: "If a die is rolled, what is the probability of getting 4?", opts: ["1/4", "1/3", "1/6", "1/2"], ans: 2 },
            { q: "Simplify: (x + 2)(x + 3)", opts: ["x² + 5x + 6", "x² + 6x + 5", "x² + 5x + 5", "x² + 6x + 6"], ans: 0 },
            { q: "What is the sum of interior angles of a triangle?", opts: ["90°", "180°", "270°", "360°"], ans: 1 },
            { q: "Convert 0.75 to fraction", opts: ["1/2", "2/3", "3/4", "4/5"], ans: 2 },
            { q: "Find the mean of 10, 20, 30, 40", opts: ["20", "25", "30", "35"], ans: 1 },
            { q: "Distance between (0,0) and (3,4)?", opts: ["5", "6", "7", "4"], ans: 0 },
            { q: "What is tan 45°?", opts: ["0", "1", "√3", "1/2"], ans: 1 },
            { q: "If 5 pens cost $10, what is cost of 1 pen?", opts: ["$1", "$2", "$3", "$4"], ans: 1 }
        ],
        hard: [
            { q: "Solve: 2x² - 8 = 0", opts: ["±2", "±4", "2", "4"], ans: 0 },
            { q: "What is the derivative of x²?", opts: ["x", "2x", "x²", "2"], ans: 1 },
            { q: "Find the volume of a cylinder with radius 3 and height 7 (π=22/7)", opts: ["198", "207", "189", "216"], ans: 0 },
            { q: "If cos θ = 1/2, θ equals?", opts: ["30°", "45°", "60°", "90°"], ans: 2 },
            { q: "Solve: log₁₀ 1000", opts: ["2", "3", "4", "10"], ans: 1 },
            { q: "What is the sum of first 10 natural numbers?", opts: ["45", "50", "55", "60"], ans: 2 },
            { q: "Equation of line with slope 2 and intercept 3?", opts: ["y=2x+3", "y=3x+2", "y=2x-3", "y=3x-2"], ans: 0 },
            { q: "Find standard deviation of 2,2,2,2", opts: ["0", "1", "2", "4"], ans: 0 },
            { q: "Area of sector with angle 90° and radius 14 (π=22/7)?", opts: ["154", "308", "616", "462"], ans: 0 },
            { q: "If A={1,2,3} and B={2,3,4}, A∩B equals?", opts: ["{1,4}", "{2,3}", "{1,2,3,4}", "{ }"], ans: 1 },
            { q: "Solve: 3x + 2y = 12 when x=2", opts: ["y=2", "y=3", "y=4", "y=5"], ans: 1 },
            { q: "Find nth term of sequence 2,5,8,11,...", opts: ["3n-1", "3n+2", "2n+1", "3n-2"], ans: 0 },
            { q: "Probability of getting two heads when tossing two coins?", opts: ["1/2", "1/3", "1/4", "1/8"], ans: 2 },
            { q: "What is 5! ?", opts: ["60", "100", "120", "720"], ans: 2 },
            { q: "Solve inequality: 2x + 3 ≤ 7", opts: ["x ≤ 2", "x ≥ 2", "x < 2", "x > 2"], ans: 0 },
            { q: "Distance formula is based on which theorem?", opts: ["Pythagoras", "Euclid", "Newton", "Archimedes"], ans: 0 },
            { q: "Find roots of x² - 5x + 6", opts: ["2 and 3", "1 and 6", "-2 and -3", "3 and 6"], ans: 0 },
            { q: "Surface area of cube with side 5?", opts: ["100", "125", "150", "200"], ans: 2 },
            { q: "Mean of grouped data is calculated using?", opts: ["Midpoint", "Median", "Mode", "Range"], ans: 0 },
            { q: "If tan θ = √3, θ equals?", opts: ["30°", "45°", "60°", "90°"], ans: 2 }
        ]
    },
    english: {
        easy: [
            { q: "Choose the correct past tense of 'go'.", opts: ["goed", "went", "gone", "going"], ans: 1 },
            { q: "Which word is a noun?", opts: ["run", "happy", "school", "quickly"], ans: 2 },
            { q: "Select the correct plural form of 'child'.", opts: ["childs", "children", "childes", "childrens"], ans: 1 },
            { q: "Which word is a synonym of 'big'?", opts: ["tiny", "large", "short", "thin"], ans: 1 },
            { q: "Choose the correct sentence.", opts: ["She have a book.", "She has a book.", "She having a book.", "She hads a book."], ans: 1 },
            { q: "Which punctuation ends a question?", opts: [".", "!", ",", "?"], ans: 3 },
            { q: "Identify the adjective in the sentence: 'The red car is fast.'", opts: ["car", "red", "is", "fast"], ans: 1 },
            { q: "Which word is an antonym of 'happy'?", opts: ["sad", "glad", "joyful", "smile"], ans: 0 },
            { q: "Choose the correct homophone: 'I want to ___ to the market.'", opts: ["go", "no", "know", "now"], ans: 0 },
            { q: "What is the main idea of a paragraph?", opts: ["A small detail", "The title", "The central point", "The last sentence"], ans: 2 },
            { q: "Which sentence is in present continuous tense?", opts: ["She eats rice.", "She is eating rice.", "She ate rice.", "She will eat rice."], ans: 1 },
            { q: "Select the correct spelling.", opts: ["becouse", "because", "becaus", "becoze"], ans: 1 },
            { q: "Which word is a verb?", opts: ["dance", "blue", "table", "slow"], ans: 0 },
            { q: "Choose the correct capitalization.", opts: ["monday", "Monday", "mONday", "MONDAY"], ans: 1 },
            { q: "What is a sentence?", opts: ["A group of random words", "A single word", "A complete thought", "A question only"], ans: 2 },
            { q: "Which is an example of an idiom?", opts: ["Break the ice", "Cold water", "Hot sun", "Blue sky"], ans: 0 },
            { q: "Choose the correct article: '___ apple is red.'", opts: ["A", "An", "The", "No article"], ans: 1 },
            { q: "Which word shows action?", opts: ["jump", "red", "soft", "quiet"], ans: 0 },
            { q: "What is the opposite of 'before'?", opts: ["after", "during", "while", "since"], ans: 0 },
            { q: "Choose the correct sentence structure.", opts: ["Running fast the boy.", "The boy running fast.", "The boy is running fast.", "Boy the fast running."], ans: 2 }
        ],
        medium: [
            { q: "Identify the subject in: 'The teacher explained the lesson.'", opts: ["teacher", "explained", "lesson", "the"], ans: 0 },
            { q: "Choose the correct form: 'If I ___ rich, I would travel.'", opts: ["am", "was", "were", "be"], ans: 2 },
            { q: "Which word is a synonym of 'difficult'?", opts: ["easy", "hard", "simple", "clear"], ans: 1 },
            { q: "Select the correct sentence.", opts: ["They was late.", "They were late.", "They is late.", "They be late."], ans: 1 },
            { q: "What is the purpose of a topic sentence?", opts: ["To end a story", "To state the main idea", "To ask a question", "To give examples only"], ans: 1 },
            { q: "Choose the correct punctuation: 'Wow___ that is amazing!'", opts: [".", ",", "!", "?"], ans: 2 },
            { q: "Identify the adverb in: 'She sings beautifully.'", opts: ["She", "sings", "beautifully", "song"], ans: 2 },
            { q: "Which sentence uses future tense?", opts: ["He plays football.", "He played football.", "He will play football.", "He is playing football."], ans: 2 },
            { q: "What literary device compares two things using 'like' or 'as'?", opts: ["Metaphor", "Simile", "Alliteration", "Hyperbole"], ans: 1 },
            { q: "Choose the correct homophone: 'Their house is over ___.'", opts: ["there", "their", "they're", "thier"], ans: 0 },
            { q: "What is the climax in a story?", opts: ["Beginning", "Most exciting point", "Ending", "Title"], ans: 1 },
            { q: "Select the correct plural: 'analysis'", opts: ["analysises", "analysis", "analyses", "analys"], ans: 2 },
            { q: "Which sentence is grammatically correct?", opts: ["Each of the boys have a pen.", "Each of the boys has a pen.", "Each of the boys have pens.", "Each boys has a pen."], ans: 1 },
            { q: "What is an antonym for 'ancient'?", opts: ["old", "modern", "historic", "past"], ans: 1 },
            { q: "Choose the correct indirect speech: He said, 'I am tired.'", opts: ["He said he is tired.", "He said he was tired.", "He says he was tired.", "He said I was tired."], ans: 1 },
            { q: "Identify the conjunction in: 'I stayed home because it rained.'", opts: ["stayed", "home", "because", "rained"], ans: 2 },
            { q: "Which word is spelled correctly?", opts: ["seperate", "separate", "seperete", "seperat"], ans: 1 },
            { q: "What is the tone of a text?", opts: ["Length", "Writer's attitude", "Number of words", "Font size"], ans: 1 },
            { q: "Choose the correct prefix meaning 'not':", opts: ["un-", "re-", "pre-", "mis-"], ans: 0 },
            { q: "Which sentence contains a metaphor?", opts: ["He runs like a cheetah.", "He is a cheetah on the field.", "He runs very fast.", "He runs daily."], ans: 1 }
        ],
        hard: [
            { q: "Identify the gerund in: 'Swimming is good exercise.'", opts: ["Swimming", "is", "good", "exercise"], ans: 0 },
            { q: "Choose the correct form: 'Neither of the answers ___ correct.'", opts: ["are", "were", "is", "be"], ans: 2 },
            { q: "What is dramatic irony?", opts: ["When the character knows more than the audience", "When the audience knows more than the character", "When events repeat", "When a story is funny"], ans: 1 },
            { q: "Select the correct parallel structure.", opts: ["She likes reading, to swim, and biking.", "She likes reading, swimming, and biking.", "She likes to read, swimming, and biking.", "She likes reading, swim, and to bike."], ans: 1 },
            { q: "Which sentence uses the subjunctive mood?", opts: ["I was there.", "If I were you, I would apologize.", "She is happy.", "They went home."], ans: 1 },
            { q: "What is the function of a thesis statement?", opts: ["To summarize the essay", "To introduce characters", "To state the main argument", "To give examples only"], ans: 2 },
            { q: "Identify the oxymoron.", opts: ["Deafening silence", "Bright sun", "Cold ice", "Dark night"], ans: 0 },
            { q: "Choose the correct usage.", opts: ["Whom is calling?", "Who is calling?", "Who are calling?", "Whose is calling?"], ans: 1 },
            { q: "What is an example of alliteration?", opts: ["Peter Piper picked peppers.", "The sun is bright.", "She sings softly.", "It is raining."], ans: 0 },
            { q: "Select the correct sentence.", opts: ["Hardly had he arrived when the show started.", "Hardly he had arrived when the show started.", "He hardly had arrived when the show started.", "Had hardly he arrived when the show started."], ans: 0 },
            { q: "Which word is an abstract noun?", opts: ["Freedom", "Chair", "Dog", "Bottle"], ans: 0 },
            { q: "Choose the correct reported speech: She said, 'I will come.'", opts: ["She said she will come.", "She said she would come.", "She says she would come.", "She said I would come."], ans: 1 },
            { q: "Identify the infinitive phrase.", opts: ["to win the race", "winning the race", "won the race", "wins the race"], ans: 0 },
            { q: "What is the effect of imagery in poetry?", opts: ["To confuse readers", "To create vivid pictures", "To shorten the poem", "To add dialogue"], ans: 1 },
            { q: "Choose the correct sentence with proper punctuation.", opts: ["Its a beautiful day.", "It's a beautiful day.", "Its' a beautiful day.", "Its a beautiful day!"], ans: 1 },
            { q: "Which literary device gives human qualities to objects?", opts: ["Personification", "Hyperbole", "Irony", "Allusion"], ans: 0 },
            { q: "Select the correct conditional sentence.", opts: ["If she studies, she would pass.", "If she studied, she would pass.", "If she studies, she would passed.", "If she study, she would pass."], ans: 1 },
            { q: "What is the meaning of the idiom 'spill the beans'?", opts: ["Cook food", "Reveal a secret", "Make a mess", "Plant seeds"], ans: 1 },
            { q: "Identify the appositive in: 'My brother, a doctor, lives abroad.'", opts: ["My brother", "a doctor", "lives abroad", "abroad"], ans: 1 },
            { q: "Choose the correct sentence with subject-verb agreement.", opts: ["The list of items are on the desk.", "The list of items is on the desk.", "The list of items were on the desk.", "The list of items be on the desk."], ans: 1 }
        ]
    },
    basic_Science: {
        easy: [
            { q: "Weightlessness is commonly experienced by", opts: ["Farmers", "Astronauts in space", "Drivers", "Teachers"], ans: 1 },
            { q: "Gravitational weightlessness occurs because _______", opts: ["There is no air", "Objects are in continuous free fall", "The Sun disappears", "The Earth stops rotating"], ans: 1 },
            { q: "An astronaut on the Moon weighs _____ than on Earth.", opts: ["More", "Less", "The same", "Twice as much"], ans: 1 },
            { q: "Which is the largest planet in the Solar System?", opts: ["Earth", "Jupiter", "Saturn", "Mars"], ans: 1 },
            { q: "Energy is the ability to", opts: ["Sleep", "Do work", "Grow taller", "Move slowly"], ans: 1 },
            { q: "Which form of energy is stored in food?", opts: ["Chemical energy", "Light energy", "Sound energy", "Nuclear energy"], ans: 0 },
            { q: "A moving bicycle possesses", opts: ["Potential energy", "Kinetic energy", "Heat energy", "Chemical energy"], ans: 1 },
            { q: "The energy stored in a stretched rubber band is", opts: ["Electrical energy", "Potential energy", "Light energy", "Solar energy"], ans: 1 },
            { q: "Which appliance converts electrical energy into heat energy?", opts: ["Electric iron", "Fan", "Television", "Radio"], ans: 0 },
            { q: "Which of these is mainly a source of light energy?", opts: ["The Sun", "Stone", "Chair", "Book"], ans: 0 },
            { q: "HIV stands for", opts: ["Human Immunodeficiency Virus", "Healthy Immune Virus", "Human Infection Vaccine", "Health Immunity Value"], ans: 0 },
            { q: "AIDS mainly attacks the body's", opts: ["Digestive system", "Immune system", "Skeleton", "Muscles"], ans: 1 },
            { q: "Which of the following can transmit HIV?", opts: ["Sharing infected needles", "Shaking hands", "Sharing books", "Talking together"], ans: 0 },
            { q: "Which of these does NOT spread HIV?", opts: ["Mosquito bites", "Unsafe blood transfusion", "Sharing infected needles", "Unprotected sex with an infected person"], ans: 0 },
            { q: "One important way to prevent HIV infection is to", opts: ["Share sharp objects", "Use only sterilized needles", "Share toothbrushes", "Ignore blood safety"], ans: 1 },
            { q: "Which of the following is a renewable source of energy?", opts: ["Solar energy", "Coal", "Petrol", "Natural gas"], ans: 0 },
            { q: "Which energy source will eventually run out if used continuously?", opts: ["Wind", "Sunlight", "Crude oil", "Flowing water"], ans: 2 },
            { q: "A solar panel converts sunlight into what form of energy?", opts: ["Heat only", "Electrical energy", "Chemical energy", "Sound energy"], ans: 1 },
            { q: "Which of these is a non-renewable source of energy?", opts: ["Biogas", "Hydroelectric power", "Coal", "Wind"], ans: 2 },
            { q: "Why is renewable energy encouraged?", opts: ["It pollutes more", "It can be replaced naturally", "It is difficult to obtain", "It cannot produce electricity"], ans: 1 },
            { q: "Which of these is produced from decayed plants and animals over millions of years?", opts: ["Fossil fuel", "Wind", "Sunlight", "Biogas"], ans: 0 },
            { q: "Force is best described as a", opts: ["Source of heat", "Push or pull", "Type of energy", "Chemical change"], ans: 1 },
            { q: "The SI unit of force is the", opts: ["Joule", "Newton", "Watt", "Kilogram"], ans: 1 },
            { q: "Which action involves the use of force?", opts: ["Sleeping", "Pushing a wheelbarrow", "Watching television", "Listening to music"], ans: 1 },
            { q: "A force can change the", opts: ["Colour of an object", "Shape or motion of an object", "Taste of food", "Temperature of the air only"], ans: 1 },
            { q: "What happens when equal forces act in opposite directions on an object?", opts: ["The object speeds up", "The object melts", "The forces balance", "The object becomes lighter"], ans: 2 },
            { q: "If a mass of 2 kg experiences gravitational acceleration of 10 m/s², what is its weight?", opts: ["5 N", "10 N", "20 N", "40 N"], ans: 2 },
            { q: "Weight is calculated by multiplying mass by", opts: ["Volume", "Force", "Gravity", "Density"], ans: 2 },
            { q: "A body has a mass of 6 kg. Calculate its weight if g = 10 m/s².", opts: ["60 N", "16 N", "50 N", "600 N"], ans: 0 },
            { q: "The force that pulls objects toward the Earth is called", opts: ["Magnetism", "Gravity", "Electricity", "Friction"], ans: 1 },
            { q: "The Earth is part of the", opts: ["Galaxy only", "Solar System", "Moon", "Constellation"], ans: 1 },
            { q: "The Earth moves round the Sun in a path called", opts: ["Axis", "Orbit", "Rotation", "Equator"], ans: 1 },
            { q: "One complete movement of the Earth around the Sun takes", opts: ["24 hours", "30 days", "365 days", "12 hours"], ans: 2 },
            { q: "The spinning of the Earth on its axis is called", opts: ["Revolution", "Rotation", "Orbit", "Eclipse"], ans: 1 },
            { q: "The Earth is the _____ planet from the Sun.", opts: ["Second", "Third", "Fourth", "Fifth"], ans: 1 },
            { q: "Pollution is the", opts: ["Cleaning of the environment", "Contamination of the environment", "Planting of trees", "Movement of people"], ans: 1 },
            { q: "Smoke from factories mainly causes", opts: ["Air pollution", "Water pollution", "Soil pollution", "Noise pollution"], ans: 0 },
            { q: "Dumping refuse into rivers leads to", opts: ["Air pollution", "Water pollution", "Noise pollution", "Light pollution"], ans: 1 },
            { q: "Which of these helps to reduce pollution?", opts: ["Burning plastics", "Proper waste disposal", "Pouring oil into drains", "Cutting down all trees"], ans: 1 },
            { q: "Loud music played continuously is an example of", opts: ["Air pollution", "Water pollution", "Noise pollution", "Land pollution"], ans: 2 },
            { q: "Which colour on a laboratory hazard symbol usually indicates danger or warning?", opts: ["Red", "Blue", "White", "Green"], ans: 0 },
            { q: "A skull and crossbones symbol warns that a substance is", opts: ["Flammable", "Poisonous", "Safe to drink", "Magnetic"], ans: 1 },
            { q: "The flammable symbol warns that a substance", opts: ["Can easily catch fire", "Is safe for children", "Can be eaten", "Contains water"], ans: 0 },
            { q: "A corrosive symbol means the chemical can", opts: ["Improve soil fertility", "Burn skin or metals", "Produce oxygen", "Change colour only"], ans: 1 },
            { q: "The biohazard symbol warns of", opts: ["Electrical danger", "Biological materials that may cause disease", "Heavy rainfall", "Strong winds"], ans: 1 },
            { q: "Which safety equipment should be worn to protect the eyes in a laboratory?", opts: ["Sandals", "Safety goggles", "Cap", "Tie"], ans: 1 },
            { q: "Which of these is the safest behaviour in a science laboratory?", opts: ["Tasting chemicals", "Following laboratory instructions", "Running around", "Smelling chemicals directly"], ans: 1 },
            { q: "A warning sign with a lightning bolt indicates", opts: ["Poison", "Electrical hazard", "Radiation", "Slippery floor"], ans: 1 },
            { q: "Which hazard symbol is used for radioactive materials?", opts: ["Radiation symbol", "Recycle symbol", "Medical symbol", "Water symbol"], ans: 0 },
            { q: "Broken glass should be", opts: ["Picked up with bare hands", "Disposed of carefully in the proper container", "Left on the floor", "Thrown into any dustbin"], ans: 1 },
            { q: "Which of these is an example of clean energy?", opts: ["Solar energy", "Coal", "Diesel", "Kerosene"], ans: 0 },
            { q: "Gravity keeps the planets", opts: ["Changing colour", "Moving in their orbits", "Stopping in space", "Producing light"], ans: 1 },
            { q: "Which planet is known to support life?", opts: ["Mars", "Earth", "Venus", "Mercury"], ans: 1 },
            { q: "When you lift a school bag from the floor, you are using", opts: ["Force", "Temperature", "Light", "Pressure"], ans: 0 },
            { q: "The main source of energy for life on Earth is the", opts: ["Moon", "Sun", "Stars", "Wind"], ans: 1 },
            { q: "Which renewable energy source uses moving air to produce electricity?", opts: ["Wind energy", "Coal", "Diesel", "Petrol"], ans: 0 },
            { q: "Which fuel is obtained from crude oil?", opts: ["Petrol", "Firewood", "Biogas", "Sunlight"], ans: 0 },
            { q: "A goalkeeper catches a fast-moving ball. Which effect of force is shown?", opts: ["Force changes motion", "Force changes colour", "Force creates energy", "Force changes mass"], ans: 0 },
            { q: "Friction is a force that", opts: ["Opposes motion", "Produces light", "Increases mass", "Creates water"], ans: 0 },
            { q: "Which movement of the Earth causes day and night?", opts: ["Rotation", "Revolution", "Orbit", "Tilting"], ans: 0 },
        ]
        ,

        medium: [
            { q: "Which method of reproduction in plants involves the use of seeds?", opts: ["Sexual reproduction", "Budding", "Layering", "Grafting"], ans: 0 },
            { q: "Which part of a flower develops into a fruit after fertilization?", opts: ["Ovary", "Petal", "Anther", "Sepal"], ans: 0 },
            { q: "Which of these is an example of vegetative propagation?", opts: ["Cassava stem cutting", "Seed germination", "Pollination", "Fertilization"], ans: 0 },
            { q: "Pollination is the transfer of pollen grains from the", opts: ["Anther to stigma", "Stigma to ovary", "Petal to stigma", "Ovary to anther"], ans: 0 },
            { q: "Which agent commonly pollinates brightly coloured flowers?", opts: ["Insects", "Rocks", "Sand", "Clouds"], ans: 0 },
            { q: "Which of these plants is commonly propagated by stem cuttings?", opts: ["Cassava", "Maize", "Rice", "Beans"], ans: 0 },
            { q: "The region around a magnet where magnetic force is felt is called the", opts: ["Magnetic field", "Electric field", "Gravity zone", "Force line"], ans: 0 },
            { q: "Which material is strongly attracted to a magnet?", opts: ["Iron", "Wood", "Plastic", "Glass"], ans: 0 },
            { q: "When two like poles of magnets are brought together, they", opts: ["Repel each other", "Attract each other", "Produce heat", "Become stronger"], ans: 0 },
            { q: "Which part of a magnet has the greatest magnetic force?", opts: ["The poles", "The centre", "The sides", "The base"], ans: 0 },
            { q: "A freely suspended magnet always points in the", opts: ["North-South direction", "East-West direction", "Upward direction", "Downward direction"], ans: 0 },
            { q: "Which instrument uses a magnet to show direction?", opts: ["Compass", "Thermometer", "Barometer", "Spring balance"], ans: 0 },
            { q: "Sound is produced by", opts: ["Vibrations", "Evaporation", "Condensation", "Melting"], ans: 0 },
            { q: "Sound cannot travel through", opts: ["Vacuum", "Air", "Water", "Iron"], ans: 0 },
            { q: "Which of these materials absorbs sound effectively?", opts: ["Foam", "Steel", "Glass", "Concrete"], ans: 0 },
            { q: "A high-pitched sound has", opts: ["High frequency", "Low frequency", "Long wavelength only", "Low speed"], ans: 0 },
            { q: "An echo is produced when sound is", opts: ["Reflected", "Absorbed", "Destroyed", "Stopped"], ans: 0 },
            { q: "Which of the following is a source of sound?", opts: ["Drum", "Mirror", "Book", "Stone"], ans: 0 },
            { q: "Heat always flows from a", opts: ["Hot object to a cold object", "Cold object to a hot object", "Small object to a big object", "Heavy object to a light object"], ans: 0 },
            { q: "The SI unit of temperature is the", opts: ["Kelvin", "Metre", "Newton", "Joule"], ans: 0 },
            { q: "Which of these is a good conductor of heat?", opts: ["Copper", "Wood", "Rubber", "Plastic"], ans: 0 },
            { q: "Heat is mainly transferred through solids by", opts: ["Conduction", "Convection", "Radiation", "Evaporation"], ans: 0 },
            { q: "The particles of a gas move", opts: ["Randomly and freely", "Only in one direction", "Very slowly in fixed positions", "Not at all"], ans: 0 },
            { q: "According to the kinetic theory, particles of matter are always", opts: ["In motion", "At rest", "Square in shape", "Invisible only"], ans: 0 },
            { q: "Which state of matter has particles that are closely packed but can slide over one another?", opts: ["Liquid", "Solid", "Gas", "Plasma"], ans: 0 },
            { q: "When a solid is heated, its particles", opts: ["Gain kinetic energy", "Become smaller", "Stop moving", "Lose mass"], ans: 0 },
            { q: "Diffusion occurs fastest in", opts: ["Gases", "Liquids", "Solids", "Ice"], ans: 0 },
            { q: "The random movement of particles in a fluid is called", opts: ["Brownian motion", "Reflection", "Refraction", "Magnetism"], ans: 0 },
            { q: "A habitat is the", opts: ["Natural home of an organism", "Food eaten by an organism", "Colour of an organism", "Movement of an organism"], ans: 0 },
            { q: "A camel is well adapted to living in the", opts: ["Desert", "Forest", "River", "Swamp"], ans: 0 },
            { q: "Webbed feet help ducks to", opts: ["Swim easily", "Fly higher", "Climb trees", "Dig holes"], ans: 0 },
            { q: "The thick fur of a polar bear helps it to", opts: ["Keep warm", "Run faster", "Find food", "Hide from enemies"], ans: 0 },
            { q: "Which adaptation helps cactus survive in dry areas?", opts: ["Thick fleshy stem", "Broad leaves", "Soft stem", "Thin roots"], ans: 0 },
            { q: "An ecosystem is made up of", opts: ["Living and non-living things interacting", "Plants only", "Animals only", "Microorganisms only"], ans: 0 },
            { q: "Which of these is a biotic component of an ecosystem?", opts: ["Grass", "Water", "Air", "Sunlight"], ans: 0 },
            { q: "Which of these is an abiotic factor in an ecosystem?", opts: ["Soil", "Bird", "Fish", "Tree"], ans: 0 },
            { q: "Green plants are called producers because they", opts: ["Make their own food", "Eat other organisms", "Break down dead plants", "Store only water"], ans: 0 },
            { q: "Animals that feed only on plants are", opts: ["Herbivores", "Carnivores", "Omnivores", "Decomposers"], ans: 0 },
            { q: "Fungi and bacteria are important because they act as", opts: ["Decomposers", "Consumers", "Producers", "Predators"], ans: 0 },
            { q: "The transfer of energy from one organism to another is shown by a", opts: ["Food chain", "Water cycle", "Rock cycle", "Nitrogen gas"], ans: 0 },
            { q: "Which method of vegetative propagation joins two plants together?", opts: ["Grafting", "Pollination", "Seed dispersal", "Fertilization"], ans: 0 },
            { q: "Which part of the flower produces pollen grains?", opts: ["Anther", "Stigma", "Ovary", "Sepal"], ans: 0 },
            { q: "Unlike poles of two magnets", opts: ["Attract each other", "Repel each other", "Become neutral", "Produce electricity"], ans: 0 },
            { q: "Which of these materials can be magnetized?", opts: ["Steel", "Paper", "Rubber", "Wood"], ans: 0 },
            { q: "The loudness of a sound depends mainly on its", opts: ["Amplitude", "Frequency", "Speed", "Pitch"], ans: 0 },
            { q: "Which instrument is used to produce sound in a school band?", opts: ["Trumpet", "Thermometer", "Compass", "Barometer"], ans: 0 },
            { q: "Which method of heat transfer does not require a material medium?", opts: ["Radiation", "Conduction", "Convection", "Diffusion"], ans: 0 },
            { q: "Sea breeze is mainly caused by", opts: ["Convection", "Radiation", "Conduction", "Reflection"], ans: 0 },
            { q: "Which state of matter has a definite shape and definite volume?", opts: ["Solid", "Liquid", "Gas", "Steam"], ans: 0 },
            { q: "When water changes into steam, the process is called", opts: ["Evaporation", "Condensation", "Freezing", "Sublimation"], ans: 0 },
            { q: "Fish are adapted to live in water because they have", opts: ["Gills", "Lungs", "Feathers", "Fur"], ans: 0 },
            { q: "The long neck of a giraffe helps it to", opts: ["Reach high leaves", "Swim faster", "Dig the ground", "Hide underground"], ans: 0 },
            { q: "Which organism is a producer in a pond ecosystem?", opts: ["Algae", "Fish", "Frog", "Snake"], ans: 0 },
            { q: "A lion feeding on a zebra is an example of a", opts: ["Consumer", "Producer", "Decomposer", "Scavenger"], ans: 0 },
            { q: "The main source of energy for most ecosystems is the", opts: ["Sun", "Moon", "Wind", "Rain"], ans: 0 },
            { q: "An organism that eats both plants and animals is called an", opts: ["Omnivore", "Carnivore", "Herbivore", "Producer"], ans: 0 },
            { q: "Which of these is an example of adaptation for protection?", opts: ["Camouflage", "Photosynthesis", "Pollination", "Germination"], ans: 0 },
            { q: "Which property of magnets allows them to attract iron pins without touching them directly?", opts: ["Magnetic field", "Heat", "Gravity", "Friction"], ans: 0 },
            { q: "Which material is the poorest conductor of heat?", opts: ["Wood", "Copper", "Aluminium", "Iron"], ans: 0 },
            { q: "Particles in a liquid move more freely than particles in a", opts: ["Solid", "Gas", "Vacuum", "Cloud"], ans: 0 }
        ],

        hard: [
            { q: "Which of the following is a characteristic of living things?", opts: ["Movement", "Rusting", "Burning", "Melting"], ans: 0 },
            { q: "Which organ is responsible for pumping blood around the body?", opts: ["Liver", "Heart", "Kidney", "Lung"], ans: 1 },
            { q: "Which nutrient helps the body to grow and repair tissues?", opts: ["Carbohydrate", "Protein", "Vitamin", "Water"], ans: 1 },
            { q: "Fertilization in humans occurs when?", opts: ["A baby is born", "The egg is released", "A sperm joins an egg", "Puberty begins"], ans: 2 },
            { q: "Which disease can be prevented by immunization?", opts: ["Malaria", "Typhoid", "Polio", "Ulcer"], ans: 2 },
            { q: "Cutting down trees without replacing them leads to?", opts: ["Afforestation", "Deforestation", "Irrigation", "Pollination"], ans: 1 },
            { q: "What is the ability to do work called?", opts: ["Power", "Motion", "Energy", "Force"], ans: 2 },
            { q: "A force that pulls objects toward the Earth is called?", opts: ["Friction", "Gravity", "Magnetism", "Pressure"], ans: 1 },
            { q: "Which simple machine is used to lift a bucket from a well?", opts: ["Pulley", "Wheel", "Wedge", "Lever"], ans: 0 },
            { q: "The SI unit of work is?", opts: ["Newton", "Joule", "Watt", "Pascal"], ans: 1 },
            { q: "Heat is transferred through solids mainly by?", opts: ["Radiation", "Evaporation", "Conduction", "Condensation"], ans: 2 },
            { q: "Which object can produce its own light?", opts: ["Mirror", "Moon", "Book", "Sun"], ans: 3 },
            { q: "Sound travels fastest through?", opts: ["Air", "Water", "Vacuum", "Steel"], ans: 3 },
            { q: "Which device is used to measure electric current?", opts: ["Voltmeter", "Thermometer", "Ammeter", "Barometer"], ans: 2 },
            { q: "A material attracted by a magnet is?", opts: ["Wood", "Plastic", "Glass", "Iron"], ans: 3 },
            { q: "Which gas forms the largest percentage of air?", opts: ["Nitrogen", "Oxygen", "Carbon dioxide", "Hydrogen"], ans: 0 },
            { q: "Water changes into vapour through?", opts: ["Freezing", "Evaporation", "Condensation", "Melting"], ans: 1 },
            { q: "Which type of soil is best for growing crops?", opts: ["Sandy soil", "Loamy soil", "Clay soil", "Rocky soil"], ans: 1 },
            { q: "The Earth revolves around the?", opts: ["Moon", "Mars", "Sun", "Jupiter"], ans: 2 },
            { q: "Computers are examples of?", opts: ["Traditional tools", "Simple machines", "Modern technology", "Natural resources"], ans: 2 },
            { q: "Which of the following causes water pollution?", opts: ["Planting trees", "Proper waste disposal", "Industrial waste", "Recycling"], ans: 2 },
            { q: "Which part of the digestive system absorbs digested food?", opts: ["Mouth", "Stomach", "Large intestine", "Small intestine"], ans: 3 },
            { q: "A balanced diet contains?", opts: ["Only carbohydrates", "All necessary nutrients", "Only proteins", "Only vitamins"], ans: 1 },
            { q: "The stage of life between childhood and adulthood is?", opts: ["Infancy", "Adolescence", "Old age", "Toddlerhood"], ans: 1 },
            { q: "Which of the following helps maintain personal hygiene?", opts: ["Regular bathing", "Littering", "Sharing toothbrushes", "Sleeping late"], ans: 0 },
            { q: "Plants make their food through?", opts: ["Respiration", "Photosynthesis", "Digestion", "Excretion"], ans: 1 },
            { q: "The force that opposes motion is called?", opts: ["Gravity", "Magnetism", "Friction", "Pressure"], ans: 2 },
            { q: "A seesaw is an example of a?", opts: ["Pulley", "Wheel and axle", "Wedge", "Lever"], ans: 3 },
            { q: "Power is the rate of doing?", opts: ["Energy", "Force", "Motion", "Work"], ans: 3 },
            { q: "The boiling point of pure water is?", opts: ["0°C", "50°C", "100°C", "150°C"], ans: 2 },
            { q: "Which material is transparent?", opts: ["Glass", "Wood", "Metal", "Cardboard"], ans: 0 },
            { q: "The loudness of a sound depends on its?", opts: ["Pitch", "Amplitude", "Frequency", "Echo"], ans: 1 },
            { q: "Which of these is a conductor of electricity?", opts: ["Rubber", "Plastic", "Copper", "Wood"], ans: 2 },
            { q: "The two ends of a magnet are called?", opts: ["Edges", "Sides", "Poles", "Faces"], ans: 2 },
            { q: "Which gas is necessary for respiration?", opts: ["Nitrogen", "Hydrogen", "Carbon dioxide", "Oxygen"], ans: 3 },
            { q: "Rainwater reaches rivers through?", opts: ["Photosynthesis", "Evaporation", "Infiltration", "Runoff"], ans: 3 },
            { q: "Soil erosion can be reduced by?", opts: ["Bush burning", "Deforestation", "Planting trees", "Overgrazing"], ans: 2 },
            { q: "The natural satellite of the Earth is the?", opts: ["Sun", "Moon", "Mars", "Venus"], ans: 1 },
            { q: "Which invention is used for communication over long distances?", opts: ["Telephone", "Wheelbarrow", "Cutlass", "Hoe"], ans: 0 },
            { q: "The process of reusing waste materials is called?", opts: ["Burning", "Recycling", "Dumping", "Polluting"], ans: 1 },
            { q: "Which organ removes waste from the blood?", opts: ["Heart", "Kidney", "Lung", "Brain"], ans: 1 },
            { q: "Deficiency of vitamin C causes?", opts: ["Rickets", "Scurvy", "Kwashiorkor", "Goitre"], ans: 1 },
            { q: "The male reproductive cell is called?", opts: ["Ovum", "Egg", "Sperm", "Embryo"], ans: 2 },
            { q: "Which disease is spread by mosquitoes?", opts: ["Cholera", "Tuberculosis", "Measles", "Malaria"], ans: 3 },
            { q: "Which environmental factor is necessary for plant growth?", opts: ["Sunlight", "Plastic", "Glass", "Metal"], ans: 0 },
            { q: "The movement of an object from one place to another is called?", opts: ["Motion", "Heat", "Energy", "Force"], ans: 0 },
            { q: "Which simple machine has a sharp edge for cutting?", opts: ["Pulley", "Wheel and axle", "Wedge", "Lever"], ans: 2 },
            { q: "The SI unit of power is?", opts: ["Joule", "Newton", "Pascal", "Watt"], ans: 3 },
            { q: "Which of these is a poor conductor of heat?", opts: ["Copper", "Iron", "Wood", "Aluminium"], ans: 2 },
            { q: "A rainbow is formed due to?", opts: ["Reflection only", "Refraction and dispersion", "Magnetism", "Conduction"], ans: 1 },
            { q: "The pitch of a sound depends on?", opts: ["Frequency", "Amplitude", "Echo", "Noise"], ans: 0 },
            { q: "Electricity flows through a closed?", opts: ["Cell", "Wire", "Circuit", "Bulb"], ans: 2 },
            { q: "Which material can be magnetized?", opts: ["Plastic", "Iron", "Wood", "Paper"], ans: 1 },
            { q: "Which layer of air surrounds the Earth?", opts: ["Hydrosphere", "Lithosphere", "Atmosphere", "Biosphere"], ans: 2 },
            { q: "The process by which water vapour turns into liquid is?", opts: ["Evaporation", "Melting", "Condensation", "Freezing"], ans: 2 },
            { q: "Earthworms improve soil by?", opts: ["Destroying roots", "Adding fertility", "Removing water", "Increasing erosion"], ans: 1 },
            { q: "Which planet is closest to the Sun?", opts: ["Mercury", "Venus", "Earth", "Mars"], ans: 0 },
            { q: "The internet is an example of?", opts: ["Transportation", "Communication technology", "Agriculture", "Mining"], ans: 1 },
            { q: "Planting more trees helps to?", opts: ["Increase pollution", "Cause erosion", "Conserve the environment", "Reduce rainfall"], ans: 2 },
            { q: "Which system controls activities of the body?", opts: ["Digestive system", "Respiratory system", "Nervous system", "Circulatory system"], ans: 2 }
        ]
    },

    Basic_Technology: {
        easy: [
            { q: "Which tool is used to drive nails into wood?", opts: ["Hammer", "Spanner", "Saw", "Pliers"], ans: 0 },
            { q: "A wheel and axle is an example of what?", opts: ["Machine", "Engine", "Tool box", "Battery"], ans: 0 },
            { q: "Which energy source comes from the Sun?", opts: ["Coal", "Solar", "Petrol", "Diesel"], ans: 1 },
            { q: "What is used to tighten or loosen bolts?", opts: ["Screwdriver", "Spanner", "Chisel", "File"], ans: 1 },
            { q: "A simple electric circuit needs a battery, bulb, and what else?", opts: ["Water", "Wire", "Paper", "Sand"], ans: 1 },
            { q: "Which device is used to send emails?", opts: ["Radio", "Television", "Computer", "Fan"], ans: 2 },
            { q: "Which transport moves on rails?", opts: ["Car", "Bicycle", "Train", "Boat"], ans: 2 },
            { q: "What should you wear to protect your eyes in a workshop?", opts: ["Gloves", "Helmet", "Goggles", "Apron"], ans: 2 },
            { q: "Which of these is a renewable energy source?", opts: ["Coal", "Wind", "Petrol", "Gasoline"], ans: 1 },
            { q: "Which part of a computer shows images?", opts: ["Keyboard", "Mouse", "Monitor", "CPU case"], ans: 2 },
            { q: "A pulley helps to do what?", opts: ["Cut wood", "Lift heavy loads", "Measure length", "Store water"], ans: 1 },
            { q: "Which tool is used to cut wood?", opts: ["Saw", "Hammer", "Spade", "Brush"], ans: 0 },
            { q: "What powers a torchlight?", opts: ["Battery", "Water", "Oil", "Sand"], ans: 0 },
            { q: "Which office machine is used to print documents?", opts: ["Scanner", "Printer", "Router", "Projector"], ans: 1 },
            { q: "Which fuel is used in many cars?", opts: ["Coal", "Petrol", "Wood", "Paper"], ans: 1 },
            { q: "Which device is used for voice communication over distance?", opts: ["Telephone", "Hammer", "Fan", "Cupboard"], ans: 0 },
            { q: "A lever helps to?", opts: ["Increase force", "Produce light", "Store data", "Cool air"], ans: 0 },
            { q: "Which safety rule is correct in a workshop?", opts: ["Run around", "Play with tools", "Follow instructions", "Touch hot metal"], ans: 2 },
            { q: "Which part of a computer is used to type?", opts: ["Mouse", "Keyboard", "Speaker", "Camera"], ans: 1 },
            { q: "Which energy source is non-renewable?", opts: ["Solar", "Wind", "Coal", "Hydro"], ans: 2 }
        ],
        medium: [
            { q: "Which electronic component controls the flow of current?", opts: ["Resistor", "Bulb", "Switch", "Battery"], ans: 2 },
            { q: "What type of energy is stored in a battery?", opts: ["Mechanical", "Chemical", "Sound", "Heat"], ans: 1 },
            { q: "Which manufacturing process involves melting metal into molds?", opts: ["Casting", "Welding", "Filing", "Drilling"], ans: 0 },
            { q: "What is the function of a router in networking?", opts: ["Print documents", "Store files", "Connect networks", "Scan images"], ans: 2 },
            { q: "Which tool is used to measure electrical current?", opts: ["Thermometer", "Ammeter", "Barometer", "Speedometer"], ans: 1 },
            { q: "Which transportation system uses water routes?", opts: ["Air transport", "Road transport", "Rail transport", "Water transport"], ans: 3 },
            { q: "What does IT stand for?", opts: ["Information Technology", "Internet Tools", "Internal Transfer", "Input Terminal"], ans: 0 },
            { q: "Which device converts electrical energy to mechanical energy?", opts: ["Motor", "Battery", "Switch", "Wire"], ans: 0 },
            { q: "Which safety device protects against electric shock?", opts: ["Fuse", "Bulb", "Cable", "Socket"], ans: 0 },
            { q: "Which renewable source uses moving air?", opts: ["Hydro", "Solar", "Wind", "Coal"], ans: 2 },
            { q: "What is the purpose of lubrication in machines?", opts: ["Increase friction", "Reduce friction", "Produce heat", "Stop movement"], ans: 1 },
            { q: "Which tool is best for shaping metal surfaces?", opts: ["File", "Hammer", "Brush", "Rope"], ans: 0 },
            { q: "Which device stores digital data permanently?", opts: ["RAM", "Hard drive", "Monitor", "Keyboard"], ans: 1 },
            { q: "Which process joins metals using heat?", opts: ["Casting", "Welding", "Painting", "Polishing"], ans: 1 },
            { q: "Which communication technology uses satellites?", opts: ["Landline", "Satellite TV", "Post office", "Notice board"], ans: 1 },
            { q: "Which component provides power in a simple circuit?", opts: ["Switch", "Resistor", "Battery", "Wire"], ans: 2 },
            { q: "Which transport is fastest over long distances?", opts: ["Bicycle", "Ship", "Airplane", "Truck"], ans: 2 },
            { q: "Which office device converts paper documents into digital form?", opts: ["Printer", "Scanner", "Router", "Speaker"], ans: 1 },
            { q: "Which simple machine is found in a screwdriver?", opts: ["Pulley", "Wheel and axle", "Lever", "Inclined plane"], ans: 1 },
            { q: "Which non-renewable energy source is formed from dead plants and animals?", opts: ["Solar", "Wind", "Fossil fuel", "Hydro"], ans: 2 }
        ],
        hard: [
            { q: "Which law explains the relationship between voltage, current, and resistance?", opts: ["Newton’s Law", "Ohm’s Law", "Faraday’s Law", "Hooke’s Law"], ans: 1 },
            { q: "What is the main function of a transistor?", opts: ["Store data", "Amplify or switch signals", "Generate heat", "Measure voltage"], ans: 1 },
            { q: "Which manufacturing method removes material to shape a product?", opts: ["Casting", "Molding", "Machining", "Assembling"], ans: 2 },
            { q: "What type of energy conversion occurs in a generator?", opts: ["Electrical to chemical", "Mechanical to electrical", "Heat to sound", "Light to heat"], ans: 1 },
            { q: "Which network topology connects all devices to a central hub?", opts: ["Ring", "Bus", "Star", "Mesh"], ans: 2 },
            { q: "Which safety practice reduces fire risk in workshops?", opts: ["Overloading sockets", "Proper wiring", "Spilling fuel", "Blocking exits"], ans: 1 },
            { q: "Which device converts digital signals to analog for transmission?", opts: ["Router", "Modem", "Switch", "Scanner"], ans: 1 },
            { q: "What is the function of a fuse in a circuit?", opts: ["Increase voltage", "Store energy", "Protect against overload", "Amplify signal"], ans: 2 },
            { q: "Which renewable source uses flowing water to generate power?", opts: ["Solar", "Wind", "Hydroelectric", "Coal"], ans: 2 },
            { q: "Which component temporarily stores data while a computer is running?", opts: ["Hard drive", "RAM", "ROM", "Flash drive"], ans: 1 },
            { q: "Which transportation system relies on internal combustion engines?", opts: ["Electric train", "Sailboat", "Petrol car", "Bicycle"], ans: 2 },
            { q: "What is ergonomics concerned with?", opts: ["Machine speed", "Worker comfort and safety", "Fuel cost", "Color design only"], ans: 1 },
            { q: "Which process permanently joins materials without melting them?", opts: ["Welding", "Casting", "Adhesive bonding", "Drilling"], ans: 2 },
            { q: "Which unit measures electrical resistance?", opts: ["Volt", "Ampere", "Ohm", "Watt"], ans: 2 },
            { q: "Which device is essential for video conferencing?", opts: ["Webcam", "Hammer", "Drill", "Spanner"], ans: 0 },
            { q: "What type of software controls computer hardware?", opts: ["Application software", "System software", "Game software", "Utility only"], ans: 1 },
            { q: "Which energy resource is obtained from uranium?", opts: ["Solar", "Nuclear", "Wind", "Hydro"], ans: 1 },
            { q: "Which tool is most appropriate for measuring small electrical resistance accurately?", opts: ["Voltmeter", "Ammeter", "Ohmmeter", "Thermometer"], ans: 2 },
            { q: "Which modern communication technology uses fiber-optic cables?", opts: ["Telegraph", "Fiber internet", "Smoke signals", "Notice board"], ans: 1 },
            { q: "Which principle allows a lever to multiply force?", opts: ["Magnetism", "Mechanical advantage", "Friction", "Evaporation"], ans: 1 }
        ]
    },
    islamic_Studies: {
        easy: [
            { q: "Sooratul Masad was revealed mainly about", opts: ["Abu Lahab and his wife", "Abu Bakr", "Umar ibn Al-Khattab", "Bilal ibn Rabah"], ans: 0 },
            { q: "What was the main reason Abu Lahab was condemned in Sooratul Masad?", opts: ["He opposed the Prophet (SAW)", "He migrated to Madinah", "He accepted Islam late", "He refused to trade"], ans: 0 },
            { q: "According to Sooratul Masad, Abu Lahab's wealth could", opts: ["Not benefit him", "Make him a prophet", "Save him from punishment", "Increase his faith"], ans: 0 },
            { q: "The wife of Abu Lahab was described as", opts: ["The carrier of firewood", "A righteous woman", "A generous believer", "The first Muslim woman"], ans: 0 },
            { q: "The main lesson from Sooratul Masad is that", opts: ["Faith is more important than wealth", "Wealth always brings happiness", "Every relative is righteous", "Trade is forbidden"], ans: 0 },
            { q: "Which prayer is performed just before sunrise?", opts: ["Fajr", "Zuhr", "Asr", "Isha"], ans: 0 },
            { q: "Which of the five daily prayers has four obligatory rak'ahs?", opts: ["Zuhr", "Maghrib", "Fajr", "Witr"], ans: 0 },
            { q: "A Muslim who performs the five daily prayers regularly is showing", opts: ["Obedience to Allah", "Love of wealth", "Fear of people", "Pride"], ans: 0 },
            { q: "The Maghrib prayer begins", opts: ["Immediately after sunset", "At noon", "Before sunrise", "At midnight"], ans: 0 },
            { q: "Which prayer comes immediately after Asr?", opts: ["Maghrib", "Isha", "Fajr", "Zuhr"], ans: 0 },
            { q: "Hadith 6 of Imam An-Nawawi teaches Muslims to", opts: ["Avoid doubtful matters", "Avoid prayer", "Delay fasting", "Abandon charity"], ans: 0 },
            { q: "According to Hadith 6, whoever avoids doubtful matters protects his", opts: ["Religion and honour", "Wealth only", "Family name only", "Physical strength"], ans: 0 },
            { q: "A student refuses to cheat during an examination because he is unsure if it is allowed. This reflects the teaching of", opts: ["Hadith 6", "Hadith 1", "Hadith 2", "Hadith 40"], ans: 0 },
            { q: "One benefit of avoiding doubtful matters is", opts: ["Keeping away from sin", "Becoming famous", "Gaining more wealth", "Avoiding work"], ans: 0 },
            { q: "The Prophet (SAW) compared doubtful matters to", opts: ["Grazing near a protected area", "Climbing a mountain", "Crossing a river", "Planting a tree"], ans: 0 },
            { q: "One responsibility of a child towards parents is to", opts: ["Respect and obey them in lawful matters", "Speak harshly to them", "Ignore their advice", "Disobey them publicly"], ans: 0 },
            { q: "If parents ask a child to commit a sin, the child should", opts: ["Refuse respectfully", "Obey immediately", "Insult them", "Run away from home"], ans: 0 },
            { q: "Maintaining good ties with relatives is known as", opts: ["Silat ar-Rahim", "Hijrah", "Jihad", "Zakah"], ans: 0 },
            { q: "Helping elderly relatives is an example of", opts: ["Good character in Islam", "Pride", "Wastefulness", "Disobedience"], ans: 0 },
            { q: "The reward for being kind to parents comes primarily from", opts: ["Allah", "Friends", "Neighbours", "Teachers"], ans: 0 },
            { q: "Human relations in Islam should be based on", opts: ["Justice and kindness", "Pride and envy", "Hatred and anger", "Selfishness and greed"], ans: 0 },
            { q: "When a Muslim greets another Muslim with 'As-Salaamu 'Alaykum', the proper reply is", opts: ["Wa 'Alaykumus-Salaam", "Jazaakallaahu Khayran", "Alhamdulillaah", "Subhaanallaah"], ans: 0 },
            { q: "Which action strengthens friendship among Muslims?", opts: ["Forgiving one another", "Spreading rumours", "Mocking others", "Breaking promises"], ans: 0 },
            { q: "Islam teaches Muslims to settle disagreements through", opts: ["Peace and justice", "Fighting", "Revenge", "Insults"], ans: 0 },
            { q: "Which of the following best reflects good human relations?", opts: ["Keeping promises", "Cheating others", "Stealing property", "Telling lies"], ans: 0 },
            { q: "The Adhan is primarily a", opts: ["Call to prayer", "Funeral prayer", "Friday sermon", "Supplication after prayer"], ans: 0 },
            { q: "The Iqaamah is given", opts: ["Immediately before the congregational prayer begins", "At sunrise", "Before sleeping", "After the Khutbah"], ans: 0 },
            { q: "Who was appointed by the Prophet (SAW) as the first Mu'adhdhin of Islam?", opts: ["Bilal ibn Rabah", "Abu Bakr", "Umar ibn Al-Khattab", "Ali ibn Abi Talib"], ans: 0 },
            { q: "One difference between the Adhan and the Iqaamah is that the Iqaamah", opts: ["Is shorter and signals the start of Salah", "Is only for Jumu'ah", "Is recited after Salah", "Is only for Fajr"], ans: 0 },
            { q: "The purpose of the Adhan is to", opts: ["Invite Muslims to perform Salah", "Begin fasting", "Start Hajj", "Announce Eid"], ans: 0 },
            { q: "How old was Prophet Muhammad (SAW) when he received the first revelation?", opts: ["40 years", "25 years", "35 years", "50 years"], ans: 0 },
            { q: "The first revelation came while the Prophet (SAW) was in", opts: ["Cave Hira", "Cave Thawr", "Madinah Mosque", "Masjid al-Aqsa"], ans: 0 },
            { q: "Who brought the first revelation to Prophet Muhammad (SAW)?", opts: ["Angel Jibril", "Angel Mikail", "Angel Israfil", "Angel Malik"], ans: 0 },
            { q: "The first word revealed to the Prophet (SAW) was", opts: ["Iqra'", "Qul", "Bismillah", "Subhanallah"], ans: 0 },
            { q: "After receiving revelation, the Prophet (SAW) first informed", opts: ["Khadijah (RA)", "Abu Lahab", "Abu Sufyan", "Hamzah (RA)"], ans: 0 },
            { q: "Sooratun-Nasr announces", opts: ["The victory of Allah and the conquest of Makkah", "The Battle of Badr", "The migration to Madinah", "The birth of the Prophet"], ans: 0 },
            { q: "According to Sooratun-Nasr, people entered Islam", opts: ["In crowds", "One after another", "Only secretly", "Only from Madinah"], ans: 0 },
            { q: "After victory, Sooratun-Nasr instructs Muslims to", opts: ["Glorify Allah and seek His forgiveness", "Celebrate with music", "Stop praying", "Travel to another country"], ans: 0 },
            { q: "One lesson from Sooratun-Nasr is that success should make a Muslim", opts: ["More thankful to Allah", "More proud", "Look down on others", "Ignore worship"], ans: 0 },
            { q: "Allah's attribute 'Ar-Rahmaan' means", opts: ["The Most Merciful", "The All-Hearing", "The Creator", "The All-Knowing"], ans: 0 },
            { q: "Which attribute of Allah means 'The All-Knowing'?", opts: ["Al-'Aleem", "Ar-Razzaaq", "Al-Ghafoor", "Al-Hakeem"], ans: 0 },
            { q: "The attribute 'As-Samee'' means Allah is", opts: ["The All-Hearing", "The All-Seeing", "The Most Merciful", "The Creator"], ans: 0 },
            { q: "Believing in the attributes of Allah helps a Muslim to", opts: ["Increase faith and obedience", "Depend on people only", "Ignore worship", "Fear only human beings"], ans: 0 },
            { q: "Which attribute of Allah means 'The All-Seeing'?", opts: ["Al-Baseer", "Al-Qadeer", "Al-Khaaliq", "Al-Malik"], ans: 0 },
            { q: "A Muslim avoids doing wrong in secret because Allah is", opts: ["All-Seeing and All-Knowing", "Only Merciful", "Only the Creator", "Only the Provider"], ans: 0 },
            { q: "A student finds a lost wallet in school. According to Islamic teachings, the best action is to", opts: ["Return it to the owner or school authority", "Keep it", "Hide it", "Throw it away"], ans: 0 },
            { q: "Which prayer consists of three obligatory rak'ahs?", opts: ["Maghrib", "Fajr", "Zuhr", "Asr"], ans: 0 },
            { q: "A Muslim who helps his relatives during difficult times is practising", opts: ["Silat ar-Rahim", "Backbiting", "Pride", "Hypocrisy"], ans: 0 },
            { q: "The main message of Hadith 6 encourages Muslims to", opts: ["Choose what is clearly lawful", "Ignore doubtful matters", "Follow every opinion", "Judge others harshly"], ans: 0 },
            { q: "The first person to believe in the Prophet's (SAW) message was", opts: ["Khadijah (RA)", "Abu Lahab", "Abu Jahl", "Umayyah ibn Khalaf"], ans: 0 },
            { q: "The cave where the Prophet (SAW) worshipped before revelation is located on", opts: ["Jabal an-Noor", "Mount Uhud", "Mount Arafah", "Jabal Thawr"], ans: 0 },
            { q: "The phrase 'Hayya 'alas-Salaah' in the Adhan means", opts: ["Come to prayer", "Prayer has begun", "Allah is Great", "There is no god but Allah"], ans: 0 },
            { q: "Which statement about Sooratul Masad is correct?", opts: ["It warns against opposing the truth", "It explains the rules of fasting", "It discusses inheritance", "It teaches the method of Hajj"], ans: 0 },
            { q: "According to Islam, respect for parents should continue", opts: ["Throughout their lives and after their death through du'aa", "Only during childhood", "Only when they are wealthy", "Only when they are healthy"], ans: 0 },
            { q: "Which action best promotes peaceful human relations?", opts: ["Speaking politely", "Insulting neighbours", "Breaking trusts", "Spreading false news"], ans: 0 },
            { q: "When Muslims achieve success, Sooratun-Nasr teaches them to first", opts: ["Thank Allah and seek His forgiveness", "Boast about their success", "Ignore worship", "Criticize others"], ans: 0 },
            { q: "A Muslim believes that Allah alone deserves", opts: ["Worship", "Partnership", "Images", "Intermediaries"], ans: 0 },
            { q: "One purpose of the five daily prayers is to", opts: ["Strengthen a Muslim's relationship with Allah", "Increase business profits", "Gain popularity", "Avoid working"], ans: 0 },
            { q: "Which of the following demonstrates trustworthiness in Islam?", opts: ["Returning borrowed items on time", "Keeping lost property", "Making false promises", "Cheating during exams"], ans: 0 },
            { q: "A believer who avoids doubtful earnings because of Allah is applying the teaching of", opts: ["Hadith 6 of An-Nawawi", "Sooratul Falaq", "The Farewell Sermon only", "The Constitution of Madinah"], ans: 0 }
        ],

        medium: [
            { q: "The opening verses of Sooratun-Naba' begin by asking people about the", opts: ["Great News", "Battle of Badr", "Day of Jumu'ah", "People of the Cave"], ans: 0 },
            { q: "In Sooratun-Naba', the 'Great News' mainly refers to", opts: ["The Day of Resurrection", "The migration to Madinah", "The conquest of Makkah", "The birth of Prophet Muhammad (SAW)"], ans: 0 },
            { q: "One purpose of mentioning the creation of the heavens and the earth in Sooratun-Naba' is to", opts: ["Prove Allah's power to resurrect the dead", "Describe trade routes", "Teach agriculture", "Explain inheritance laws"], ans: 0 },
            { q: "According to Sooratun-Naba', mountains were created as", opts: ["Pegs for the earth", "Sources of gold", "Places of punishment", "Homes of angels"], ans: 0 },
            { q: "The mention of night and day in Sooratun-Naba' reminds people of", opts: ["Allah's perfect planning", "Human inventions", "Ancient kingdoms", "The seasons only"], ans: 0 },
            { q: "A major lesson from Sooratun-Naba' is that", opts: ["Every person will be accountable before Allah", "Wealth guarantees success", "Only prophets will be judged", "Good deeds are unnecessary"], ans: 0 },
            { q: "Allah granted the Prophet (SAW) Al-Kawthar as", opts: ["An abundant blessing", "A kingdom on earth", "A mountain in Makkah", "A powerful army"], ans: 0 },
            { q: "According to Sooratul-Kawthar, a Muslim should respond to Allah's blessings by", opts: ["Praying and offering sacrifice sincerely for Allah", "Boasting before others", "Seeking fame", "Ignoring worship"], ans: 0 },
            { q: "The final verse of Sooratul-Kawthar declares that", opts: ["The enemies of the Prophet will be cut off", "Every enemy will become wealthy", "All people will become believers immediately", "The Qur'an will not be preserved"], ans: 0 },
            { q: "Belief in the revealed books requires a Muslim to believe that they were", opts: ["Revealed by Allah to His messengers", "Written by kings", "Collected by scholars only", "Copied from earlier civilizations"], ans: 0 },
            { q: "Which revealed book was given to Prophet Musa (AS)?", opts: ["Tawrah", "Injeel", "Zabur", "Qur'an"], ans: 0 },
            { q: "A Muslim believes that the Qur'an", opts: ["Confirms and supersedes previous revealed books", "Contains only stories", "Was revealed before the Tawrah", "Has been changed by people"], ans: 0 },
            { q: "According to Hadith 10 of Imam An-Nawawi, Allah is Pure and accepts only", opts: ["That which is pure", "That which is expensive", "Large amounts of wealth", "Acts done for show"], ans: 0 },
            { q: "A person who earns money through lawful means and gives charity is applying the teaching of", opts: ["Hadith 10", "Hadith 11", "Hadith 12", "Hadith 13"], ans: 0 },
            { q: "Hadith 11 advises Muslims to", opts: ["Leave what causes doubt for what does not", "Delay prayers", "Avoid helping neighbours", "Judge others harshly"], ans: 0 },
            { q: "A student refuses to copy answers because he is unsure whether it is permissible. This best reflects", opts: ["Hadith 11", "Hadith 10", "Sooratul-Kawthar", "Sooratul-Ma'un"], ans: 0 },
            { q: "In Sooratul-Ma'un, those who deny the religion are criticized for", opts: ["Neglecting orphans and the needy", "Working hard", "Travelling often", "Owning farms"], ans: 0 },
            { q: "According to Sooratul-Ma'un, one characteristic of hypocritical worshippers is that they", opts: ["Pray only to be seen by people", "Always pray in congregation", "Give secretly in charity", "Read the Qur'an daily"], ans: 0 },
            { q: "The central lesson of Sooratul-Ma'un is that true worship should be accompanied by", opts: ["Good treatment of people and sincerity", "Wealth and power", "Tribal loyalty", "Public recognition"], ans: 0 },
            { q: "A Muslim who regularly helps the poor without seeking praise is practising the teaching of", opts: ["Sooratul-Ma'un", "Sooratul-Lahab", "Sooratul-Fil", "Sooratul-Quraysh"], ans: 0 },
            { q: "Hadith 12 of Imam An-Nawawi teaches that part of a person's good Islam is to", opts: ["Leave what does not concern him", "Speak about everyone's affairs", "Argue over every issue", "Seek fame through debate"], ans: 0 },
            { q: "A student avoids spreading rumours because they do not concern him. This reflects the teaching of", opts: ["Hadith 12", "Hadith 10", "Hadith 11", "Sooratul-Kawthar"], ans: 0 },
            { q: "According to Hadith 12, avoiding unnecessary matters helps a Muslim to", opts: ["Protect time and character", "Become more popular", "Gain more wealth", "Avoid prayer"], ans: 0 },
            { q: "Hadith 13 teaches that true faith is incomplete until a believer", opts: ["Loves for his brother what he loves for himself", "Becomes wealthy", "Travels for Hajj", "Memorizes every Hadith"], ans: 0 },
            { q: "A student shares his notes with a classmate because he wants others to succeed. This demonstrates", opts: ["Hadith 13", "Hadith 10", "Hadith 11", "Hadith 12"], ans: 0 },
            { q: "Which action contradicts the teaching of Hadith 13?", opts: ["Being happy when others fail", "Helping a friend in need", "Making sincere du'aa for others", "Sharing beneficial knowledge"], ans: 0 },
            { q: "Which of the following is an obligatory (Fard) prayer?", opts: ["Fajr", "Tahajjud", "Duha", "Witr"], ans: 0 },
            { q: "Tahajjud prayer is performed", opts: ["During the night after sleeping", "Immediately after sunrise", "Before Zuhr", "After Asr"], ans: 0 },
            { q: "Salatul-Janazah is performed for", opts: ["A deceased Muslim", "A traveller", "A newborn baby only", "A person returning from Hajj"], ans: 0 },
            { q: "The Eid prayers are classified as", opts: ["Highly recommended congregational prayers", "Obligatory five daily prayers", "Funeral prayers", "Voluntary night prayers only"], ans: 0 },
            { q: "Which prayer is performed when there is little or no rainfall?", opts: ["Salatul-Istisqa'", "Salatul-Janazah", "Tahajjud", "Duha"], ans: 0 },
            { q: "Salatul-Kusuf is associated with", opts: ["A solar eclipse", "Heavy rainfall", "The beginning of Ramadan", "The sighting of the new moon"], ans: 0 },
            { q: "One wisdom behind voluntary prayers is that they", opts: ["Bring a believer closer to Allah", "Replace the five daily prayers", "Remove the need for fasting", "Are only for scholars"], ans: 0 },
            { q: "A Muslim who consistently performs Sunnah prayers after the obligatory prayers is demonstrating", opts: ["Love for additional worship", "Neglect of Salah", "Disobedience", "Showing off"], ans: 0 },
            { q: "One right of a child in Islam is the right to", opts: ["A good Islamic upbringing", "Choose any religion before maturity", "Ignore education", "Be neglected by parents"], ans: 0 },
            { q: "Giving a child a good name is", opts: ["One of the child's rights in Islam", "Only a cultural practice", "Optional without reward", "Forbidden"], ans: 0 },
            { q: "Parents should provide Islamic education for their children because", opts: ["They are responsible before Allah", "Teachers alone are responsible", "Children learn naturally without guidance", "Only the community is responsible"], ans: 0 },
            { q: "Treating sons and daughters fairly is an example of", opts: ["Justice in Islam", "Favouritism", "Neglect", "Pride"], ans: 0 },
            { q: "A parent who teaches a child to pray from a young age is fulfilling", opts: ["The child's religious right", "A cultural obligation only", "A political duty", "A financial contract"], ans: 0 },
            { q: "The overall lesson from the topics of children's rights, Hadith 13, and Sooratul-Ma'un is that Islam combines", opts: ["Worship with good character and social responsibility", "Wealth with leadership", "Trade with politics", "Knowledge with tribal pride"], ans: 0 },
            { q: "According to Sooratun-Naba', the Day of Judgment is described as", opts: ["An appointed time", "A day known only to angels", "A celebration for everyone", "A day without accountability"], ans: 0 },
            { q: "The repeated signs of creation mentioned in Sooratun-Naba' mainly encourage people to", opts: ["Reflect on Allah's power", "Depend only on science", "Ignore the Hereafter", "Seek worldly fame"], ans: 0 },
            { q: "The gardens and vineyards mentioned in Sooratun-Naba' are rewards prepared for", opts: ["The righteous", "The wealthy only", "All people equally", "Kings only"], ans: 0 },
            { q: "One lesson from Sooratun-Naba' is that denying the Resurrection", opts: ["Does not prevent it from occurring", "Cancels accountability", "Is encouraged", "Leads to success"], ans: 0 },
            { q: "The command 'Pray to your Lord and sacrifice' in Sooratul-Kawthar teaches Muslims to", opts: ["Perform acts of worship sincerely for Allah alone", "Seek praise from people", "Worship only during festivals", "Offer sacrifices to saints"], ans: 0 },
            { q: "Which belief is essential regarding all revealed books?", opts: ["They were originally true revelations from Allah", "They were all written by the same prophet", "They all remain unchanged today", "They replaced the Qur'an"], ans: 0 },
            { q: "The Qur'an differs from previous revealed books because it", opts: ["Is preserved from alteration by Allah", "Was revealed in one night", "Was revealed only to the Arabs", "Contains no laws"], ans: 0 },
            { q: "A Muslim who rejects one of Allah's revealed books in its original form has", opts: ["Failed to fulfill a pillar of Iman", "Completed his faith", "Only committed a minor mistake", "Strengthened his belief"], ans: 0 },
            { q: "According to Hadith 10, one reason a person's supplication may not be accepted is", opts: ["Consuming unlawful earnings", "Praying quietly", "Facing the Qiblah", "Praising Allah before du'aa"], ans: 0 },
            { q: "A trader refuses to sell stolen goods even though he would make a profit. This best applies the teaching of", opts: ["Hadith 10", "Hadith 11", "Hadith 12", "Hadith 13"], ans: 0 },
            { q: "Which action best follows the teaching of Hadith 11?", opts: ["Avoiding doubtful business transactions", "Accepting every offer without question", "Ignoring halal and haram", "Following friends without evidence"], ans: 0 },
            { q: "A Muslim avoids discussing another person's private affairs because of", opts: ["Hadith 12", "Hadith 10", "Sooratul-Kawthar", "Sooratun-Naba'"], ans: 0 },
            { q: "A believer who prays for another Muslim to succeed is practising the teaching of", opts: ["Hadith 13", "Hadith 10", "Hadith 11", "Hadith 12"], ans: 0 },
            { q: "Which prayer is specifically performed in congregation every Friday instead of Zuhr?", opts: ["Salatul-Jumu'ah", "Tahajjud", "Salatul-Janazah", "Duha"], ans: 0 },
            { q: "Salatul-Janazah differs from the five daily prayers because it", opts: ["Has no rukū' or sujūd", "Must be performed individually", "Is performed only at night", "Has four rak'ahs"], ans: 0 },
            { q: "One important right of a child in Islam is to receive", opts: ["Love, care and proper education", "Expensive gifts only", "Complete freedom without guidance", "Wealth before education"], ans: 0 },
            { q: "Parents who show equal love and fairness to all their children are practising", opts: ["Justice", "Oppression", "Favouritism", "Neglect"], ans: 0 },
            { q: "The teachings of Sooratul-Ma'un reject worship that is", opts: ["Done for show without concern for others", "Performed sincerely", "Accompanied by charity", "Based on the Sunnah"], ans: 0 },
            { q: "A student who sincerely helps an orphan without expecting praise is applying the lesson of", opts: ["Sooratul-Ma'un", "Sooratul-Kawthar", "Sooratul-Masad", "Sooratul-Fil"], ans: 0 },
            { q: "The common message found in Hadiths 10–13 is that Islam requires", opts: ["Purity, sincerity, good character and concern for others", "Wealth before worship", "Knowledge without action", "Leadership before obedience"], ans: 0 }
        ],

        hard: [
            { q: "Which of these nullifies Tawhid?", opts: ["Salah", "Zakat", "Shirk", "Fasting"], ans: 2 },
            { q: "Why is Shirk considered a major sin?", opts: ["It is a small mistake", "It opposes monotheism", "It increases wealth", "It is encouraged"], ans: 1 },
            { q: "What is the main duty of a Muslim regarding Tawhid?", opts: ["Worship many gods", "Avoid prayer", "Worship Allah alone", "Follow traditions only"], ans: 2 },
            { q: "What is the main theme of Sooratul Mulk?", opts: ["Stories of prophets", "Power of ALLAAH over creation", "Rules of fasting", "Battle history"], ans: 1 },
            { q: "How many verses are in Sooratul Mulk?", opts: ["20", "25", "30", "35"], ans: 2 },
            { q: "What does Sooratul Mulk protect from?", opts: ["Hunger", "Punishment of the grave", "Sickness", "Poverty"], ans: 1 },
            { q: "What is Al-Qadhaa?", opts: ["Human plan", "ALLAAH’s decree", "Prayer", "Charity"], ans: 1 },
            { q: "What is Al-Qadar?", opts: ["Destiny measurement by ALLAAH", "Human choice only", "Weather", "Luck"], ans: 0 },
            { q: "Belief in Qadar includes what?", opts: ["Denying fate", "Believing ALLAAH knows all", "Ignoring actions", "Rejecting effort"], ans: 1 },
            { q: "Which is part of belief in Qadar?", opts: ["ALLAAH writes destiny", "Humans control all", "No planning needed", "Chance rules"], ans: 0 },
            { q: "How should a Muslim react to hardship?", opts: ["Complain", "Be patient", "Blame others", "Quit"], ans: 1 },
            { q: "Who was the first Caliph?", opts: ["Umar", "Ali", "Abu Bakr", "Uthman"], ans: 2 },
            { q: "Who was known for justice among the Caliphs?", opts: ["Abu Bakr", "Umar", "Uthman", "Ali"], ans: 1 },
            { q: "Who compiled the Qur'an into one book?", opts: ["Ali", "Umar", "Abu Bakr", "Uthman"], ans: 2 },
            { q: "Who standardized the Qur'an copies?", opts: ["Abu Bakr", "Umar", "Uthman", "Ali"], ans: 2 },
            { q: "Who was the fourth Caliph?", opts: ["Ali", "Umar", "Uthman", "Abu Bakr"], ans: 0 },
            { q: "What is Shirk?", opts: ["Worshipping ALLAAH alone", "Associating partners with ALLAAH", "Helping others", "Prayer"], ans: 1 },
            { q: "Which is an example of Shirk?", opts: ["Praying to ALLAAH", "Giving charity", "Calling on idols", "Fasting"], ans: 2 },
            { q: "What is the greatest sin in Islam?", opts: ["Lying", "Stealing", "Shirk", "Anger"], ans: 2 },
            { q: "Does ALLAAH forgive Shirk if not repented?", opts: ["Always", "Never", "Sometimes", "Often"], ans: 1 },
            { q: "What is minor Shirk?", opts: ["Showing off in worship", "Idol worship", "Denying ALLAAH", "Ignoring prayer"], ans: 0 },
            { q: "What is Hajj?", opts: ["Daily prayer", "Pilgrimage to Makkah", "Fasting", "Charity"], ans: 1 },
            { q: "When is Hajj performed?", opts: ["Ramadan", "Dhul-Hijjah", "Muharram", "Rajab"], ans: 1 },
            { q: "Which pillar of Islam is Hajj?", opts: ["First", "Third", "Fourth", "Fifth"], ans: 3 },
            { q: "What is the first rite of Hajj?", opts: ["Sa'i", "Ihram", "Tawaf", "Arafah"], ans: 1 },
            { q: "What does Ihram symbolize?", opts: ["Wealth", "Equality and purity", "Power", "Status"], ans: 1 },
            { q: "What is done around the Ka'bah?", opts: ["Running", "Tawaf", "Sleeping", "Eating"], ans: 1 },
            { q: "How many times is Tawaf performed?", opts: ["5", "6", "7", "8"], ans: 2 },
            { q: "What is Sa'i?", opts: ["Standing at Arafah", "Walking between Safa and Marwah", "Throwing stones", "Praying"], ans: 1 },
            { q: "Where do pilgrims stand on the 9th of  day of Dhul-Hijjah?", opts: ["Mina", "Arafah", "Makkah", "Taif"], ans: 1 },
            { q: "What is thrown at Jamarat?", opts: ["Water", "Stones", "Sand", "Food"], ans: 1 },
            { q: "What lesson is learnt from Hajj?", opts: ["Pride", "Unity and submission", "Isolation", "Competition"], ans: 1 },
            { q: "Which Caliph expanded the Islamic state greatly?", opts: ["Abu Bakr", "Umar", "Uthman", "Ali"], ans: 1 },
            { q: "Who faced internal conflicts during his rule?", opts: ["Abu Bakr", "Umar", "Uthman", "Ali"], ans: 3 },
            { q: "What is belief in Qadar linked to?", opts: ["Iman", "Trade", "Health", "Wealth"], ans: 0 },
            { q: "Which Surah begins with 'Tabarakalladhi'?", opts: ["Mulk", "Falaq", "Nas", "Ikhlas"], ans: 0 },
            { q: "What does Sooratul Mulk invite people to reflect on?", opts: ["Food", "Creation of heavens", "Clothes", "Trade"], ans: 1 },
            { q: "What is the danger of Shirk?", opts: ["Loss of wealth", "Invalidates worship", "Causes hunger", "Leads to sleep"], ans: 1 },
            { q: "Who must perform Hajj?", opts: ["Only leaders", "Every Muslim able to", "Children only", "Scholars only"], ans: 1 },
            { q: "What is the reward of accepted Hajj?", opts: ["Wealth", "Status", "Paradise", "Fame"], ans: 2 }

        ]
    },
    civic_Education: {
        easy: [
            { q: "What is the main purpose of government?", opts: ["To entertain citizens", "To maintain order and provide services", "To control the weather", "To run businesses"], ans: 1 },
            { q: "Which branch of government makes laws?", opts: ["Executive", "Judiciary", "Legislative", "Military"], ans: 2 },
            { q: "Voting in elections is a?", opts: ["Punishment", "Right and responsibility", "Game", "Holiday activity"], ans: 1 },
            { q: "Who enforces the laws?", opts: ["Teachers", "Executive branch", "Students", "Farmers"], ans: 1 },
            { q: "The national flag is a symbol of?", opts: ["Sports", "Identity and unity", "Weather", "Trade"], ans: 1 },
            { q: "Citizens should obey laws to?", opts: ["Avoid school", "Keep peace and order", "Earn money", "Travel abroad"], ans: 1 },
            { q: "Paying taxes helps the government to?", opts: ["Build public services", "Buy toys", "Close schools", "Stop elections"], ans: 0 },
            { q: "Freedom of speech means you can?", opts: ["Say anything without limits", "Express opinions responsibly", "Break laws", "Ignore others"], ans: 1 },
            { q: "The judiciary branch is responsible for?", opts: ["Making laws", "Enforcing laws", "Interpreting laws", "Writing textbooks"], ans: 2 },
            { q: "A good citizen participates in?", opts: ["Community activities", "Illegal acts", "Fights", "Rumors"], ans: 0 },
            { q: "Democracy means power belongs to?", opts: ["One king", "The army", "The people", "Judges"], ans: 2 },
            { q: "Respecting others' rights promotes?", opts: ["Conflict", "Peace", "Confusion", "Fear"], ans: 1 },
            { q: "Which is a responsibility of citizens?", opts: ["Breaking rules", "Serving on a jury", "Ignoring laws", "Avoiding taxes"], ans: 1 },
            { q: "National anthem is a?", opts: ["Law book", "Song symbolizing unity", "Court order", "Election result"], ans: 1 },
            { q: "Community development improves?", opts: ["Personal wealth only", "Public facilities and life quality", "Weather patterns", "Foreign trade only"], ans: 1 },
            { q: "Elections are held to?", opts: ["Choose leaders", "Start wars", "Close schools", "Raise taxes"], ans: 0 },
            { q: "Rule of law means?", opts: ["Only leaders follow laws", "Everyone is equal before the law", "Laws change daily", "Courts make money"], ans: 1 },
            { q: "Protecting the environment is a?", opts: ["Government job only", "Citizen responsibility", "Private hobby", "School subject only"], ans: 1 },
            { q: "Leadership requires?", opts: ["Dishonesty", "Responsibility and integrity", "Greed", "Fear"], ans: 1 },
            { q: "Peaceful conflict resolution involves?", opts: ["Violence", "Dialogue and compromise", "Ignoring issues", "Threats"], ans: 1 }
        ],
        medium: [
            { q: "Separation of powers prevents?", opts: ["Economic growth", "Abuse of power", "Voting", "Education reform"], ans: 1 },
            { q: "The executive branch is typically led by a?", opts: ["Chief Justice", "Speaker", "President or Prime Minister", "Governor only"], ans: 2 },
            { q: "A constitution primarily serves to?", opts: ["Entertain citizens", "Outline fundamental laws and principles", "Promote tourism", "Regulate sports"], ans: 1 },
            { q: "Civic participation includes?", opts: ["Avoiding meetings", "Engaging in public discussions", "Ignoring elections", "Spreading rumors"], ans: 1 },
            { q: "Checks and balances ensure?", opts: ["One branch dominates", "Power is shared and limited", "No elections occur", "Courts control all"], ans: 1 },
            { q: "Transparency in leadership builds?", opts: ["Corruption", "Public trust", "Fear", "Secrecy"], ans: 1 },
            { q: "Citizenship can be acquired by?", opts: ["Birth or naturalization", "Buying property only", "Traveling abroad", "Marriage only"], ans: 0 },
            { q: "Public hearings allow citizens to?", opts: ["Vote secretly", "Express opinions on issues", "Write laws alone", "Avoid taxes"], ans: 1 },
            { q: "Judicial review refers to?", opts: ["Reviewing school exams", "Courts examining constitutionality of laws", "Electing judges", "Writing new laws"], ans: 1 },
            { q: "A referendum allows citizens to?", opts: ["Appoint judges", "Vote directly on a policy issue", "Avoid elections", "Change currency"], ans: 1 },
            { q: "Environmental laws are designed to?", opts: ["Increase pollution", "Protect natural resources", "Stop farming", "Ban trade"], ans: 1 },
            { q: "Ethical leadership promotes?", opts: ["Personal gain", "Accountability and fairness", "Corruption", "Secrecy"], ans: 1 },
            { q: "The legislative branch debates bills before?", opts: ["Destroying them", "Voting to pass them", "Sending to police", "Ignoring them"], ans: 1 },
            { q: "Community service strengthens?", opts: ["Individual power", "Social bonds", "Government control", "Military force"], ans: 1 },
            { q: "Civil rights protect individuals from?", opts: ["Government abuse", "Education", "Healthcare", "Travel"], ans: 0 },
            { q: "Majority rule in democracy must respect?", opts: ["No one", "Minority rights", "Only leaders", "Foreigners"], ans: 1 },
            { q: "A fair election requires?", opts: ["Transparency and equal opportunity", "Secret counting only", "Military control", "Limited voters"], ans: 0 },
            { q: "Conflict mediation involves?", opts: ["Violence", "Neutral third-party assistance", "Ignoring disputes", "Punishment only"], ans: 1 },
            { q: "National identity is shaped by?", opts: ["Shared culture and history", "Weather", "Sports only", "Trade routes"], ans: 0 },
            { q: "Active citizenship improves?", opts: ["Community decision-making", "Personal secrecy", "Lawlessness", "Isolation"], ans: 0 }
        ],
        hard: [
            { q: "Constitutional supremacy implies that?", opts: ["Parliament is above the constitution", "The constitution is the highest law", "Judges rule without limits", "Citizens ignore laws"], ans: 1 },
            { q: "Pluralism in democracy refers to?", opts: ["Single-party dominance", "Multiple groups influencing policy", "Military rule", "No elections"], ans: 1 },
            { q: "Impeachment is a process to?", opts: ["Elect leaders", "Remove public officials for misconduct", "Pass budgets", "Create courts"], ans: 1 },
            { q: "Civic accountability requires leaders to?", opts: ["Act secretly", "Answer to the public for actions", "Ignore criticism", "Avoid media"], ans: 1 },
            { q: "Sustainable development balances?", opts: ["Profit and war", "Economic growth, social welfare, and environment", "Taxes and trade", "Cities and villages"], ans: 1 },
            { q: "An independent judiciary ensures?", opts: ["Political control", "Fair and impartial justice", "Executive dominance", "Legislative supremacy"], ans: 1 },
            { q: "Civil disobedience is characterized by?", opts: ["Violent protest", "Peaceful refusal to obey unjust laws", "Secret voting", "Military action"], ans: 1 },
            { q: "Federal systems divide power between?", opts: ["Courts and police", "National and regional governments", "Citizens and judges", "Military branches"], ans: 1 },
            { q: "Good governance includes?", opts: ["Corruption", "Transparency and rule of law", "Censorship", "Nepotism"], ans: 1 },
            { q: "A bill becomes law after?", opts: ["Public protest only", "Legislative approval and executive assent", "Judicial review first", "Media announcement"], ans: 1 },
            { q: "Civic virtue emphasizes?", opts: ["Self-interest", "Commitment to common good", "Isolation", "Private gain"], ans: 1 },
            { q: "Judicial precedent refers to?", opts: ["Old elections", "Past court decisions guiding future cases", "Legislative debates", "Executive orders"], ans: 1 },
            { q: "Participatory democracy encourages?", opts: ["Limited voting", "Direct citizen involvement", "Military leadership", "Single-party rule"], ans: 1 },
            { q: "Human rights are considered?", opts: ["Privileges for leaders", "Universal and inalienable", "Temporary laws", "Optional rules"], ans: 1 },
            { q: "Public policy is best described as?", opts: ["Private decisions", "Government plans and actions", "Court punishments", "Election speeches"], ans: 1 },
            { q: "Electoral integrity requires?", opts: ["Fraud", "Free and fair processes", "Limited candidates", "Secret campaigns"], ans: 1 },
            { q: "Decentralization transfers authority to?", opts: ["Central government only", "Local governments", "Military leaders", "Foreign states"], ans: 1 },
            { q: "Social contract theory suggests that?", opts: ["Citizens and government have mutual obligations", "Leaders rule absolutely", "Courts dominate politics", "Taxes are optional"], ans: 0 },
            { q: "Conflict transformation aims to?", opts: ["Win disputes", "Address root causes sustainably", "Punish opponents", "Ignore tensions"], ans: 1 },
            { q: "Environmental stewardship reflects?", opts: ["Exploiting resources freely", "Responsible management of natural resources", "Industrial secrecy", "Urban expansion only"], ans: 1 }
        ]
    },
    social_Studies: {
        easy: [
            { q: "What tool is used to find directions on a map?", opts: ["Thermometer", "Compass", "Barometer", "Scale"], ans: 1 },
            { q: "Which continent is known as the 'Dark Continent' in history?", opts: ["Asia", "Africa", "Europe", "Australia"], ans: 1 },
            { q: "Rainforests usually have what kind of climate?", opts: ["Cold and dry", "Hot and dry", "Hot and wet", "Cold and windy"], ans: 2 },
            { q: "A large area of flat land is called a?", opts: ["Mountain", "Plateau", "Plain", "Valley"], ans: 2 },
            { q: "Which ocean lies between Africa and Australia?", opts: ["Pacific", "Atlantic", "Indian", "Arctic"], ans: 2 },
            { q: "The Great Wall is located in which country?", opts: ["India", "China", "Japan", "Korea"], ans: 1 },
            { q: "People moving from one country to another is called?", opts: ["Trade", "Migration", "Tourism", "Transport"], ans: 1 },
            { q: "Which resource is used to make paper?", opts: ["Oil", "Wood", "Gold", "Coal"], ans: 1 },
            { q: "Buying and selling goods between countries is called?", opts: ["Migration", "Trade", "Education", "Farming"], ans: 1 },
            { q: "Which institution teaches children basic education?", opts: ["Hospital", "School", "Bank", "Court"], ans: 1 },
            { q: "A group of related people living together is called?", opts: ["Government", "Family", "Company", "Nation"], ans: 1 },
            { q: "Which natural resource provides energy for cars?", opts: ["Coal", "Petroleum", "Wind", "Sunlight"], ans: 1 },
            { q: "The equator divides the Earth into?", opts: ["East and West", "North and South", "Hot and Cold", "Land and Water"], ans: 1 },
            { q: "Which festival is celebrated by Muslims worldwide?", opts: ["Christmas", "Diwali", "Eid", "Hanukkah"], ans: 2 },
            { q: "Mount Everest is found in which mountain range?", opts: ["Andes", "Rockies", "Himalayas", "Alps"], ans: 2 },
            { q: "Which is an example of a renewable resource?", opts: ["Coal", "Oil", "Wind", "Gas"], ans: 2 },
            { q: "Citizens vote during?", opts: ["Harvest", "Elections", "Migration", "Trade fair"], ans: 1 },
            { q: "The study of maps is called?", opts: ["Geology", "Cartography", "Biology", "Meteorology"], ans: 1 },
            { q: "A country ruled by a king or queen is called?", opts: ["Republic", "Democracy", "Monarchy", "Dictatorship"], ans: 2 },
            { q: "Which continent is the smallest?", opts: ["Europe", "Australia", "South America", "Antarctica"], ans: 1 }
        ],
        medium: [
            { q: "Which river is important to ancient Egyptian civilization?", opts: ["Amazon", "Nile", "Yangtze", "Danube"], ans: 1 },
            { q: "A plateau is best described as?", opts: ["Low flat land", "High flat land", "Deep valley", "Coastal area"], ans: 1 },
            { q: "Industrialization mainly increases?", opts: ["Handicrafts", "Factory production", "Nomadic life", "Barter trade"], ans: 1 },
            { q: "Which factor most influences climate?", opts: ["Latitude", "Language", "Religion", "Currency"], ans: 0 },
            { q: "The United Nations was formed after which war?", opts: ["World War I", "World War II", "Cold War", "Civil War"], ans: 1 },
            { q: "Urbanization refers to?", opts: ["Growth of villages", "Movement to rural areas", "Growth of cities", "Decrease in trade"], ans: 2 },
            { q: "Which continent has the Sahara Desert?", opts: ["Asia", "Africa", "Australia", "Europe"], ans: 1 },
            { q: "Exports are goods that are?", opts: ["Bought from abroad", "Sold to other countries", "Destroyed", "Stored locally"], ans: 1 },
            { q: "Cultural traditions are passed through?", opts: ["Weather", "Generations", "Mountains", "Trade routes"], ans: 1 },
            { q: "Which is a push factor for migration?", opts: ["Job opportunities", "Peace", "War", "Good climate"], ans: 2 },
            { q: "Democracy allows citizens to?", opts: ["Choose leaders", "Avoid taxes", "Ignore laws", "Control courts"], ans: 0 },
            { q: "Which region is known for frequent earthquakes due to tectonic activity?", opts: ["Sahara", "Ring of Fire", "Amazon Basin", "Arctic Circle"], ans: 1 },
            { q: "A command economy is controlled by?", opts: ["Private businesses", "Government", "Farmers", "Traders"], ans: 1 },
            { q: "The Silk Road connected China mainly with?", opts: ["Africa", "Europe", "Australia", "America"], ans: 1 },
            { q: "Population density measures?", opts: ["Birth rate", "People per area", "Migration rate", "Trade volume"], ans: 1 },
            { q: "Which country is known for the Renaissance movement?", opts: ["France", "Italy", "Germany", "Spain"], ans: 1 },
            { q: "Deforestation mainly affects?", opts: ["Urban growth", "Climate and wildlife", "Currency value", "Trade laws"], ans: 1 },
            { q: "Globalization increases?", opts: ["Isolation", "International connections", "Local farming only", "Border closures"], ans: 1 },
            { q: "Primary economic activities include?", opts: ["Mining and farming", "Banking", "Teaching", "Transport"], ans: 0 },
            { q: "A referendum allows citizens to?", opts: ["Elect judges", "Vote directly on an issue", "Start trade", "Avoid taxes"], ans: 1 }
        ],
        hard: [
            { q: "Geopolitics studies the relationship between?", opts: ["Weather and farming", "Geography and political power", "Culture and music", "Trade and language"], ans: 1 },
            { q: "The demographic transition model explains changes in?", opts: ["Trade routes", "Population growth rates", "Mountain formation", "Industrial output"], ans: 1 },
            { q: "Mercantilism emphasized?", opts: ["Free trade", "Accumulation of gold and favorable balance of trade", "Agriculture only", "Urbanization"], ans: 1 },
            { q: "Cultural diffusion refers to?", opts: ["Loss of culture", "Spread of cultural traits", "Migration only", "Trade decline"], ans: 1 },
            { q: "The Cold War was mainly between?", opts: ["USA and China", "USA and USSR", "Germany and France", "India and Pakistan"], ans: 1 },
            { q: "Sustainable development aims to?", opts: ["Exploit resources quickly", "Meet present needs without harming future generations", "Stop trade", "Increase pollution"], ans: 1 },
            { q: "A federal system divides power between?", opts: ["Military and police", "Central and regional governments", "Courts only", "Banks and firms"], ans: 1 },
            { q: "The Bretton Woods institutions include the IMF and?", opts: ["WHO", "World Bank", "UNESCO", "NATO"], ans: 1 },
            { q: "Human Development Index measures?", opts: ["Only income", "Health, education, and income", "Trade balance", "Military strength"], ans: 1 },
            { q: "Colonialism primarily involved?", opts: ["Cultural exchange only", "Political and economic control of territories", "Trade agreements", "Urban planning"], ans: 1 },
            { q: "A trade embargo is?", opts: ["Free trade zone", "Ban on trade with a country", "Cultural festival", "Migration policy"], ans: 1 },
            { q: "Urban sprawl refers to?", opts: ["Dense city centers", "Expansion of cities into rural areas", "Village growth", "Population decline"], ans: 1 },
            { q: "The Green Revolution improved?", opts: ["Industrial trade", "Agricultural productivity", "Urban transport", "Mining output"], ans: 1 },
            { q: "A multicultural society is one that?", opts: ["Has one culture", "Includes diverse cultural groups", "Rejects traditions", "Limits migration"], ans: 1 },
            { q: "Resource depletion occurs when?", opts: ["Resources are overused", "Resources increase", "Trade expands", "Population declines"], ans: 0 },
            { q: "The European Union promotes?", opts: ["Isolation", "Economic and political cooperation", "War", "Colonization"], ans: 1 },
            { q: "Brain drain refers to?", opts: ["Loss of skilled workers through migration", "Health problems", "Population growth", "Industrial expansion"], ans: 0 },
            { q: "Climate change is largely driven by?", opts: ["Natural cycles only", "Greenhouse gas emissions", "Ocean tides", "Solar eclipses"], ans: 1 },
            { q: "Civic nationalism is based on?", opts: ["Ethnicity only", "Shared citizenship and values", "Language only", "Religion only"], ans: 1 },
            { q: "International sanctions are used to?", opts: ["Encourage tourism", "Influence a country's behavior", "Promote festivals", "Build schools"], ans: 1 }
        ]
    },
    biology: {
        easy: [
            { q: "What is the basic unit of life?", opts: ["Tissue", "Organ", "Cell", "Atom"], ans: 2 },
            { q: "Which organ pumps blood in the human body?", opts: ["Lungs", "Brain", "Heart", "Liver"], ans: 2 },
            { q: "What gas do plants take in for photosynthesis?", opts: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"], ans: 1 },
            { q: "Which part of the cell contains genetic material?", opts: ["Nucleus", "Ribosome", "Cytoplasm", "Membrane"], ans: 0 },
            { q: "What is the process by which plants make food?", opts: ["Respiration", "Digestion", "Photosynthesis", "Transpiration"], ans: 2 },
            { q: "Which blood cells fight infections?", opts: ["Red blood cells", "White blood cells", "Platelets", "Plasma cells"], ans: 1 },
            { q: "What is the largest organ in the human body?", opts: ["Heart", "Skin", "Liver", "Lungs"], ans: 1 },
            { q: "Which microorganism causes the flu?", opts: ["Bacterium", "Virus", "Fungus", "Protozoan"], ans: 1 },
            { q: "What do herbivores mainly eat?", opts: ["Meat", "Plants", "Insects", "Fish"], ans: 1 },
            { q: "Which part of the plant absorbs water?", opts: ["Leaf", "Stem", "Flower", "Root"], ans: 3 },
            { q: "DNA stands for?", opts: ["Deoxyribonucleic Acid", "Dynamic Nucleic Acid", "Double Nitrogen Acid", "Deoxynitric Agent"], ans: 0 },
            { q: "What carries oxygen in the blood?", opts: ["Platelets", "Plasma", "Hemoglobin", "White cells"], ans: 2 },
            { q: "Which system controls body activities?", opts: ["Digestive system", "Nervous system", "Respiratory system", "Circulatory system"], ans: 1 },
            { q: "What is the main source of energy for Earth?", opts: ["Moon", "Wind", "Sun", "Stars"], ans: 2 },
            { q: "Which organ helps in breathing?", opts: ["Kidney", "Lungs", "Stomach", "Pancreas"], ans: 1 },
            { q: "What type of organism makes its own food?", opts: ["Consumer", "Producer", "Decomposer", "Predator"], ans: 1 },
            { q: "Which vitamin is produced when skin is exposed to sunlight?", opts: ["Vitamin A", "Vitamin B", "Vitamin C", "Vitamin D"], ans: 3 },
            { q: "What structure protects a plant cell?", opts: ["Cell wall", "Chloroplast", "Nucleus", "Mitochondria"], ans: 0 },
            { q: "Which disease is caused by bacteria?", opts: ["Malaria", "Tuberculosis", "Flu", "COVID-19"], ans: 1 },
            { q: "What is a food chain?", opts: ["A type of plant", "Energy flow between organisms", "Animal shelter", "Water cycle"], ans: 1 }
        ],
        medium: [
            { q: "Which organelle is known as the powerhouse of the cell?", opts: ["Nucleus", "Ribosome", "Mitochondrion", "Golgi apparatus"], ans: 2 },
            { q: "What is the function of ribosomes?", opts: ["Energy production", "Protein synthesis", "Waste removal", "Photosynthesis"], ans: 1 },
            { q: "Which blood vessel carries blood away from the heart?", opts: ["Vein", "Capillary", "Artery", "Valve"], ans: 2 },
            { q: "What is the role of chlorophyll?", opts: ["Absorb sunlight", "Store water", "Transport sugar", "Protect roots"], ans: 0 },
            { q: "Which genetic cross produces a 3:1 ratio?", opts: ["Test cross", "Monohybrid cross", "Dihybrid cross", "Back cross"], ans: 1 },
            { q: "What type of reproduction involves one parent?", opts: ["Sexual reproduction", "Binary fusion", "Asexual reproduction", "Pollination"], ans: 2 },
            { q: "Which kingdom includes bacteria?", opts: ["Protista", "Fungi", "Monera", "Plantae"], ans: 2 },
            { q: "What is the primary function of the large intestine?", opts: ["Digest proteins", "Absorb water", "Pump blood", "Produce enzymes"], ans: 1 },
            { q: "Which biome is characterized by low rainfall and extreme temperatures?", opts: ["Tundra", "Rainforest", "Desert", "Savanna"], ans: 2 },
            { q: "What molecule carries genetic instructions?", opts: ["RNA", "DNA", "Protein", "Lipid"], ans: 1 },
            { q: "Which process forms gametes in humans?", opts: ["Mitosis", "Binary fission", "Meiosis", "Budding"], ans: 2 },
            { q: "Which part of the brain controls balance?", opts: ["Cerebrum", "Cerebellum", "Medulla", "Hypothalamus"], ans: 1 },
            { q: "What is mutualism?", opts: ["One benefits, one harmed", "Both benefit", "Neither benefits", "One benefits, other unaffected"], ans: 1 },
            { q: "Which hormone regulates blood sugar?", opts: ["Adrenaline", "Insulin", "Estrogen", "Thyroxine"], ans: 1 },
            { q: "What is the main nitrogenous waste in humans?", opts: ["Ammonia", "Urea", "Uric acid", "Carbon dioxide"], ans: 1 },
            { q: "Which plant tissue transports water?", opts: ["Phloem", "Xylem", "Cambium", "Epidermis"], ans: 1 },
            { q: "What is the role of decomposers?", opts: ["Produce food", "Break down dead matter", "Hunt prey", "Store energy"], ans: 1 },
            { q: "Which pathogen causes malaria?", opts: ["Virus", "Bacterium", "Protozoan", "Fungus"], ans: 2 },
            { q: "Which stage of mitosis separates sister chromatids?", opts: ["Prophase", "Metaphase", "Anaphase", "Telophase"], ans: 2 },
            { q: "What is an adaptation?", opts: ["Random behavior", "Inherited survival trait", "Temporary change", "Learned skill"], ans: 1 }
        ],
        hard: [
            { q: "The study of textile will enable students to ____", opts: ["select colours", "plan meals properly", "handle fabrics properly", "lay their beds properly"], ans: 2 },

            { q: "Laundry solution used to stiffen fabric is ____", opts: ["detergent", "bleach", "starch", "blue"], ans: 2 },

            { q: "The items that should be stored in plastic food containers are ____", opts: ["fruits", "vegetables", "fresh tomatoes", "dried grains"], ans: 3 },

            { q: "Which of the following is NOT a sense organ?", opts: ["Hair", "Eye", "Skin", "Ear"], ans: 0 },

            { q: "The food best stored by freezing is ____", opts: ["lettuce", "orange", "fish", "yam"], ans: 2 },

            { q: "The process of turning dry grains into flour is ____", opts: ["drying", "milling", "canning", "freezing"], ans: 1 },

            { q: "Tricycle and ball are examples of children's ____ play materials.", opts: ["role", "creative", "muscular", "show"], ans: 2 },

            { q: "Which one of the following is a way of achieving food safety?", opts: ["Keeping meals uncovered", "Storing fresh vegetables in baskets", "Unwashed hands before handling foods", "Portioning foods with bare hands"], ans: 1 },

            { q: "Which is NOT mainly used for decoration?", opts: ["Hemming", "Stain stitch", "Chain stitch", "French knots"], ans: 0 },

            { q: "What genotype determines a human male offspring?", opts: ["XX", "XY", "XC", "YC"], ans: 1 },

            { q: "Belts, jewelry and wristwatches are typical examples of clothing ____", opts: ["accessories", "articles", "fabrics", "designers"], ans: 0 },

            { q: "Overcasting and pinking prevents the edges of an article of garment from ____", opts: ["fastening", "folding", "fraying", "flying"], ans: 2 },

            { q: "Weakness of the bones and teeth could be as a result of deficiency in one of the food nutrients.", opts: ["Vitamins", "Carbohydrates", "Water", "Mineral"], ans: 3 },

            { q: "Coffee acts as a mild stimulant due to its ____ content.", opts: ["cocaine", "codeine", "caffeine", "cocoa"], ans: 2 },

            { q: "Placemat is an example of ____ linen used for individual place setting.", opts: ["bed", "table", "bathroom", "kitchen"], ans: 1 },

            { q: "____ is used to identify metal ions by observing the characteristic colour.", opts: ["Litmus test", "Heat test", "Flame test", "Colour test"], ans: 2 },

            { q: "Administration of vaccines to children to prevent some ailments is known as ____", opts: ["child protection", "immunization", "configuration", "application"], ans: 1 },

            { q: "A small cap-like metal or plastic worn on the finger to protect it when sewing is called ____", opts: ["needle", "cashin", "thimble", "cushion"], ans: 2 },

            { q: "The units which bear hereditary factors in our body cells are called ____", opts: ["motivating factor", "development factor", "genetic factor", "general factor"], ans: 2 },

            { q: "Stale perspiration is one of the major causes of ____ in humans.", opts: ["growth", "sexuality", "body odour", "maturation"], ans: 2 },

            { q: "What is the purpose of notches to the garment maker?", opts: ["outline pattern", "place pattern piece on the grain", "show matching point on the pattern", "guides for matching seams and edges"], ans: 3 },

            { q: "____ is the yarn that runs crosswise in a fabric.", opts: ["Grain", "Selvedge", "Warp", "Weft"], ans: 3 },

            { q: "Fabrics used in decorating windows and doors are curtains and ____", opts: ["blankets", "bedspread", "draperies", "mattresses"], ans: 2 },

            { q: "The process of caring for the hand and nails is ____", opts: ["pedicure", "manicure", "hand care", "hand and nail care"], ans: 1 },

            { q: "One of the following is NOT considered when selecting household linen.", opts: ["Durability of fabrics", "Money availability", "Size of the house", "Family needs"], ans: 2 },

            { q: "Rough dry skin around the sole of the feet is best removed by ____", opts: ["rubbing petroleum jelly on the feet", "wearing socks frequently", "wearing a tight fitting pair of shoes", "rubbing the feet with a pumice stone"], ans: 3 },

            { q: "Furniture in the home includes one of the following.", opts: ["Centre table", "Gas cooker", "Kitchen cabinet", "Curtains and draperies"], ans: 0 },

            { q: "Conditions may arise from treatment of disease/ailment when an individual practices ____", opts: ["self denial", "self medication", "self appraisal", "self justification"], ans: 1 },

            { q: "Sugars, starches and cellulose are typical examples of ____", opts: ["carbohydrates", "fats and oils", "vitamins", "proteins"], ans: 0 },

            { q: "Which of the following does NOT belong to the group?", opts: ["Darts", "Pleats", "Stitches", "Tucks"], ans: 0 },

            { q: "Where should a used sanitary towel or pad not be dropped?", opts: ["Pit latrine", "Water closet", "Water stored", "Buck latrine"], ans: 2 },

            { q: "Which of these items is NOT required for table setting?", opts: ["Plates", "Clock", "Cutlery", "Flower"], ans: 1 },

            { q: "To prevent accident in the kitchen the best floor to use is ____", opts: ["cement", "wooden", "terrazzo", "mud"], ans: 1 },

            { q: "Which of these should NOT be done while taking body measurement?", opts: ["Put on flat wears", "Adopt a good posture", "Record each measurement as soon as it is made", "Use a measuring tape that does not stretch"], ans: 0 },

            { q: "When the skin is opened, torn or punctured by sharp objects, it results to the term ____", opts: ["bruise", "burn", "cuts", "bite"], ans: 2 },

            { q: "The person who is entertained is the ____", opts: ["host", "hostages", "guest", "entertainer"], ans: 2 },

            { q: "Fatigue reduces the performance of a worker because a fatigued person is a/an ____ person.", opts: ["lucrative", "energetic", "tired", "restless"], ans: 2 },

            { q: "The style of meal service in which each person's plate is filled with food in the kitchen and the filled plates are handed over to guests by hand is called ____", opts: ["tray service", "plate service", "buffet service", "canteen service"], ans: 1 },

            { q: "The household linen that provides privacy for the family is the ____", opts: ["muslin", "blankets", "curtains", "dry/rolley"], ans: 2 },

            { q: "The process of keeping kitchen appliances clean and ensuring they are protected from harmful bacteria is known as ____", opts: ["food technology", "food science", "food and nutrition", "sanitation"], ans: 3 }
        ]
    },
    chemistry: {
        easy: [
            { q: "China has the world's largest land mass after Russia.", opts: ["True", "False", "Both", "None"], ans: 1 },
            { q: "The Indian Ocean is smaller than the Pacific Ocean but larger than the Atlantic Ocean.", opts: ["True", "False", "Both", "None"], ans: 0 },
            { q: "Togo is a country in", opts: ["Asia", "Africa", "Europe", "America"], ans: 1 },
            { q: "J. P. Lemiere invented the", opts: ["Chronometer", "Anemometer", "Barometer", "Binoculars"], ans: 3 },
            { q: "Which of these shows the direction of the wind?", opts: ["Wind vane", "Anemometer", "Compass", "Dynamo"], ans: 0 },
            { q: "FESTAC was held in Lagos in", opts: ["1967", "1957", "1977", "1987"], ans: 2 },
            { q: "There are how many Local Government Areas in Nigeria?", opts: ["250", "774", "360", "180"], ans: 1 },
            { q: "How many protectorates were amalgamated to form Nigeria?", opts: ["2", "3", "4", "5"], ans: 0 },
            { q: "Who is the National Security Adviser of Nigeria?", opts: ["Femi Gbajabiamila", "Nuhu Ribadu", "Wale Edun", "George Akume"], ans: 1 },
            { q: "Olubunmi Tunji-Ojo is the Minister of", opts: ["Finance", "Information", "Interior", "Power"], ans: 2 },
            { q: "Taiwo Oyedele is the Chairman of the Presidential Committee on", opts: ["Electoral Reforms", "Education Policy", "Fiscal Policy and Tax Reforms", "National Population"], ans: 2 },
            { q: "Plethora means", opts: ["Farewell", "Beautiful", "Many", "Thanks"], ans: 2 },
            { q: "Ade is tickled pink indicates that he is", opts: ["Beautiful", "Nice", "Delighted", "Alluring"], ans: 2 },
            { q: "This is terrific means it is", opts: ["Terrifying", "Fascinating", "Terrible", "Excellent"], ans: 3 },
            { q: "Audu was diagnosed with a benign tumour which is", opts: ["Harmful", "Cancerous", "Dangerous", "Harmless"], ans: 3 },
            { q: "The rugs are lying askew means", opts: ["Flat", "Twisted to one side", "Rough", "Dirty"], ans: 1 },
            { q: "The Arabic word Mubayyid is translated as", opts: ["Soap", "Detergent", "Bleach", "Deodorant"], ans: 2 },
            { q: "Another word for Hanafiyyah is", opts: ["Haod", "Maghsalah", "Majoon", "Sunboor"], ans: 3 },
            { q: "To make a drink chilled very fast you use ice and", opts: ["Baking soda", "Vinegar", "Salt", "Baking powder"], ans: 2 },
            { q: "Courtship in Islam is", opts: ["Desirable", "Disliked", "Allowed", "Prohibited"], ans: 3 }
        ],
        medium: [
            { q: "The current Vice President of the Federal Republic of Nigeria is", opts: ["Seyi Tinubu", "Godswill Akpabio", "Femi Gbajabiamila", "Kashim Shettima"], ans: 3 },
            { q: "Who is the current Deputy Governor of Lagos state? ", opts: ["Obafemi Hamzat", "Joe Igbokwe", "Babajide Sanwo-olu", "Obasa"], ans: 0 },
            { q: "The Nigerian hero whose picture is on #500 note is", opts: ["Obafemi Awolowo ", "Murtala Muhammed ", "Nnamdi Azikiwe", "Tafawa Balewa"], ans: 2 },
            { q: "Daarul-Hikam Academy is situated in ..... Local Government Area of Lagos state. ", opts: ["Alimosho", "Ojo", "Badagry ", "Iba"], ans: 1 },
            { q: "The first of the ten commandments in Suratul-An'aam is", opts: ["Treat your parents well", "Be just and truthful ", "Join nothing in worship with ALLAAH ", "Abstain from immorality"], ans: 2 },
            { q: "Fulfil the covenant of ALLAAH is the .... commandment. ", opts: ["5", "7", "8", "9"], ans: 3 },
            { q: "Which of these is not one of the commandments? ", opts: ["Be nice", "Beware of killing a soul ", "Give full measure ", "Be just"], ans: 0 },
            { q: "What is the meaning of حَصَّالَةٌ? ", opts: ["Moneybox ", "Keyholder ", "Luggage ", "Case"], ans: 0 },
            { q: "The word lantern in Arabic is:", opts: ["شُعْلَةٌ", "لَمْبَةٌ", "فَانُوسٌ", "مِصْبَاحٌ"], ans: 2 },
            { q: "Radio in Arabic is", opts: ["رَادِيو", "دُرُحٌ", "مِذْيَاعٌ", "A and C"], ans: 3 },
            { q: "\"The commandment \"\"َوَأَوفُو الكَيْل وَالمِيزَانَ بِالقِسْطِ\"\"  means\"", opts: ["Fulfil the covenant of ALLAAH ", "Give full measure and weight ", "Do not approach the property of the orphan", "Follow the straight path of ALLAAH "], ans: 1 },
            { q: "NATO stands for:", opts: ["North Africa Treaty Organisation ", "North America Treaty Organisation ", "North Atlantic Trade Organisation ", "North Atlantic Treaty Organisation "], ans: 3 },
            { q: "ECOWAS is an acronym for:", opts: ["Economics Community of West African States ", "Economy Community of West African States ", "Economic Community of West African States ", "Economics Communities of West African States "], ans: 2 },
            { q: "ECOMOG stands for:", opts: ["ECOWAS Monitoring Group ", "ECOWAS Monetary Group", "ECOWAS Mobility Group ", "None of the above"], ans: 0 },
            { q: "Which is odd? ", opts: ["FIFA", "NFF", "CAF", "FEPA"], ans: 3 },
            { q: "The seat of the Nigerian presidency is the ", opts: ["White House ", "Aso Rock Villa", "Chatham House ", "Bourdillon"], ans: 1 },
            { q: "Cutlery include the following except ", opts: ["Spoon", "Knife ", "Matches", "Fork"], ans: 2 },
            { q: "The money being paid to kidnappers for the release of their victims is called", opts: ["Bail", "Ransom ", "Compensation ", "Fine"], ans: 1 },
            { q: "The fastest means of transportation is", opts: ["Rail", "Road", "Air", "Water"], ans: 2 },
            { q: "The richest black man in the world is", opts: ["Femi Otedola", "Abdul Samad Rabiu (BUA) ", "Mike Adenuga", "Aliko Dangote"], ans: 3 },
            { q: "The Dangote Refinery is located in ", opts: ["Abuja", "Lagos", "Kano", "Portharcourt"], ans: 1 },
            { q: "The capital of Zamfara is", opts: ["Dutse", "Gusau", "Zamfara", "Damaturu "], ans: 1 },
            { q: "The fifth pillar of Islam is ", opts: ["Zakaat", "Hajj", "Sawm", "Shahadah"], ans: 1 },
            { q: "\"Which option correctly translates \"\"Antenna\"\" to Arabic?\"", opts: ["هَوَائِيٌّ", "تَقْوِيمٌ", "تِلْفَازٌ", "نَظَّارَةٌ"], ans: 0 },
            { q: "Mirror in Arabic is:", opts: ["مِرْآةٌ", "مِجْهَرٌ", "مِنْظَارٌ", "مَرْأَةٌ"], ans: 0 },
            { q: "\"\"\"Wall\"\" in Arabic is\"", opts: ["دُرُجٌ", "حَائِطٌ", "جِدَارٌ", "B and C"], ans: 3 },
            { q: "مَقْعَدٌ means ", opts: ["Seat", "Chair", "Table", "A and B"], ans: 3 },
            { q: "\"If it takes 10 minutes for a handkerchief to get dried on a sunny day, how long will it take 3 of such handkerchiefs to dry? \"", opts: ["30 minutes", "3 minutes ", "10 minutes ", "5 minutes "], ans: 2 },
            { q: "The National Security Adviser (NSA) is", opts: ["George Akume", "Nuhu Ribadu ", "Olayemi Cardoso", "Ben Kalu"], ans: 1 },
            { q: "Who is the Secretary to the Government of the Federation (SGF)? ", opts: ["Nasir El Rufai", "Ali Ndume", "Godswill Akpabio", "George Akume"], ans: 3 }
        ],
        hard: [
            { q: "The current Vice President of the Federal Republic of Nigeria is", opts: ["Seyi Tinubu", "Godswill Akpabio", "Femi Gbajabiamila", "Kashim Shettima"], ans: 3 },
            { q: "Who is the current Deputy Governor of Lagos state? ", opts: ["Obafemi Hamzat", "Joe Igbokwe", "Babajide Sanwo-olu", "Obasa"], ans: 0 },
            { q: "The Nigerian hero whose picture is on #500 note is", opts: ["Obafemi Awolowo ", "Murtala Muhammed ", "Nnamdi Azikiwe", "Tafawa Balewa"], ans: 2 },
            { q: "Daarul-Hikam Academy is situated in ..... Local Government Area of Lagos state. ", opts: ["Alimosho", "Ojo", "Badagry ", "Iba"], ans: 1 },
            { q: "The first of the ten commandments in Suratul-An'aam is", opts: ["Treat your parents well", "Be just and truthful ", "Join nothing in worship with ALLAAH ", "Abstain from immorality"], ans: 2 },
            { q: "Fulfil the covenant of ALLAAH is the .... commandment. ", opts: ["5", "7", "8", "9"], ans: 3 },
            { q: "Which of these is not one of the commandments? ", opts: ["Be nice", "Beware of killing a soul ", "Give full measure ", "Be just"], ans: 0 },
            { q: "What is the meaning of حَصَّالَةٌ? ", opts: ["Moneybox ", "Keyholder ", "Luggage ", "Case"], ans: 0 },
            { q: "The word lantern in Arabic is:", opts: ["شُعْلَةٌ", "لَمْبَةٌ", "فَانُوسٌ", "مِصْبَاحٌ"], ans: 2 },
            { q: "Radio in Arabic is", opts: ["رَادِيو", "دُرُحٌ", "مِذْيَاعٌ", "A and C"], ans: 3 },
            { q: "\"The commandment \"\"َوَأَوفُو الكَيْل وَالمِيزَانَ بِالقِسْطِ\"\"  means\"", opts: ["Fulfil the covenant of ALLAAH ", "Give full measure and weight ", "Do not approach the property of the orphan", "Follow the straight path of ALLAAH "], ans: 1 },
            { q: "NATO stands for:", opts: ["North Africa Treaty Organisation ", "North America Treaty Organisation ", "North Atlantic Trade Organisation ", "North Atlantic Treaty Organisation "], ans: 3 },
            { q: "ECOWAS is an acronym for:", opts: ["Economics Community of West African States ", "Economy Community of West African States ", "Economic Community of West African States ", "Economics Communities of West African States "], ans: 2 },
            { q: "ECOMOG stands for:", opts: ["ECOWAS Monitoring Group ", "ECOWAS Monetary Group", "ECOWAS Mobility Group ", "None of the above"], ans: 0 },
            { q: "Which is odd? ", opts: ["FIFA", "NFF", "CAF", "FEPA"], ans: 3 },
            { q: "The seat of the Nigerian presidency is the ", opts: ["White House ", "Aso Rock Villa", "Chatham House ", "Bourdillon"], ans: 1 },
            { q: "Cutlery include the following except ", opts: ["Spoon", "Knife ", "Matches", "Fork"], ans: 2 },
            { q: "The money being paid to kidnappers for the release of their victims is called", opts: ["Bail", "Ransom ", "Compensation ", "Fine"], ans: 1 },
            { q: "The fastest means of transportation is", opts: ["Rail", "Road", "Air", "Water"], ans: 2 },
            { q: "The richest black man in the world is", opts: ["Femi Otedola", "Abdul Samad Rabiu (BUA) ", "Mike Adenuga", "Aliko Dangote"], ans: 3 },
            { q: "The Dangote Refinery is located in ", opts: ["Abuja", "Lagos", "Kano", "Portharcourt"], ans: 1 },
            { q: "The capital of Zamfara is", opts: ["Dutse", "Gusau", "Zamfara", "Damaturu "], ans: 1 },
            { q: "The fifth pillar of Islam is ", opts: ["Zakaat", "Hajj", "Sawm", "Shahadah"], ans: 1 },
            { q: "\"Which option correctly translates \"\"Antenna\"\" to Arabic?\"", opts: ["هَوَائِيٌّ", "تَقْوِيمٌ", "تِلْفَازٌ", "نَظَّارَةٌ"], ans: 0 },
            { q: "Mirror in Arabic is:", opts: ["مِرْآةٌ", "مِجْهَرٌ", "مِنْظَارٌ", "مَرْأَةٌ"], ans: 0 },
            { q: "\"\"\"Wall\"\" in Arabic is\"", opts: ["دُرُجٌ", "حَائِطٌ", "جِدَارٌ", "B and C"], ans: 3 },
            { q: "مَقْعَدٌ means ", opts: ["Seat", "Chair", "Table", "A and B"], ans: 3 },
            { q: "\"If it takes 10 minutes for a handkerchief to get dried on a sunny day, how long will it take 3 of such handkerchiefs to dry? \"", opts: ["30 minutes", "3 minutes ", "10 minutes ", "5 minutes "], ans: 2 },
            { q: "The National Security Adviser (NSA) is", opts: ["George Akume", "Nuhu Ribadu ", "Olayemi Cardoso", "Ben Kalu"], ans: 1 },
            { q: "Who is the Secretary to the Government of the Federation (SGF)? ", opts: ["Nasir El Rufai", "Ali Ndume", "Godswill Akpabio", "George Akume"], ans: 3 }
        ]
    },
    physics: {
        easy: [
            { q: "What force pulls objects toward Earth?", opts: ["Magnetism", "Friction", "Gravity", "Electricity"], ans: 2 },
            { q: "Which type of energy does a moving object have?", opts: ["Potential energy", "Chemical energy", "Kinetic energy", "Heat energy"], ans: 2 },
            { q: "What is the unit of force?", opts: ["Joule", "Newton", "Watt", "Pascal"], ans: 1 },
            { q: "Which simple machine is a seesaw?", opts: ["Pulley", "Lever", "Wheel and axle", "Inclined plane"], ans: 1 },
            { q: "What happens to the speed of an object if no forces act on it?", opts: ["It stops", "It speeds up", "It stays constant", "It falls"], ans: 2 },
            { q: "Which form of energy is stored in a stretched rubber band?", opts: ["Kinetic", "Sound", "Elastic potential", "Light"], ans: 2 },
            { q: "What is used to measure temperature?", opts: ["Barometer", "Thermometer", "Voltmeter", "Ammeter"], ans: 1 },
            { q: "Which wave can travel through space?", opts: ["Sound wave", "Water wave", "Light wave", "Seismic wave"], ans: 2 },
            { q: "What is the push or pull on an object called?", opts: ["Energy", "Mass", "Force", "Power"], ans: 2 },
            { q: "Which material is attracted to a magnet?", opts: ["Plastic", "Wood", "Iron", "Glass"], ans: 2 },
            { q: "What type of mirror shows a clear reflection?", opts: ["Rough mirror", "Plane mirror", "Paper", "Rubber"], ans: 1 },
            { q: "What happens to sound in a vacuum?", opts: ["It speeds up", "It slows down", "It cannot travel", "It echoes"], ans: 2 },
            { q: "Which energy source gives us light and heat from the Sun?", opts: ["Nuclear energy", "Wind energy", "Solar energy", "Sound energy"], ans: 2 },
            { q: "What is the boiling point of water in Celsius at sea level?", opts: ["50°C", "100°C", "0°C", "212°C"], ans: 1 },
            { q: "Which quantity tells how heavy something feels due to gravity?", opts: ["Mass", "Volume", "Weight", "Density"], ans: 2 },
            { q: "What carries electric current in wires?", opts: ["Protons", "Neutrons", "Electrons", "Photons"], ans: 2 },
            { q: "Which simple machine helps lift a bucket from a well?", opts: ["Lever", "Pulley", "Wedge", "Screw"], ans: 1 },
            { q: "What is friction?", opts: ["A pulling force", "A pushing force", "A force that opposes motion", "Stored energy"], ans: 2 },
            { q: "Which property tells how tightly matter is packed?", opts: ["Speed", "Density", "Temperature", "Voltage"], ans: 1 },
            { q: "What is energy measured in?", opts: ["Watts", "Newtons", "Joules", "Amperes"], ans: 2 }
        ],
        medium: [
            { q: "Which Newton's law states that force equals mass times acceleration?", opts: ["First law", "Second law", "Third law", "Law of gravitation"], ans: 1 },
            { q: "What happens to pressure when the area decreases for the same force?", opts: ["It decreases", "It increases", "It stays same", "It becomes zero"], ans: 1 },
            { q: "Which wave property determines pitch of a sound?", opts: ["Amplitude", "Frequency", "Speed", "Wavelength"], ans: 1 },
            { q: "What is the formula for density?", opts: ["Mass × Volume", "Mass ÷ Volume", "Volume ÷ Mass", "Force ÷ Area"], ans: 1 },
            { q: "Which lens converges light rays?", opts: ["Concave lens", "Convex lens", "Plane mirror", "Flat glass"], ans: 1 },
            { q: "What type of heat transfer occurs in liquids and gases?", opts: ["Conduction", "Radiation", "Convection", "Reflection"], ans: 2 },
            { q: "What is the SI unit of electric current?", opts: ["Volt", "Ampere", "Ohm", "Watt"], ans: 1 },
            { q: "Which energy transformation occurs in a flashlight?", opts: ["Light to heat", "Chemical to light", "Sound to light", "Heat to motion"], ans: 1 },
            { q: "What is momentum equal to?", opts: ["Mass × velocity", "Force × time", "Mass ÷ velocity", "Velocity ÷ mass"], ans: 0 },
            { q: "Which color of light has the shortest wavelength?", opts: ["Red", "Green", "Blue", "Violet"], ans: 3 },
            { q: "What does a transformer change in an electric circuit?", opts: ["Current only", "Resistance only", "Voltage", "Frequency"], ans: 2 },
            { q: "Which simple machine is a ramp?", opts: ["Wedge", "Inclined plane", "Lever", "Pulley"], ans: 1 },
            { q: "What is the acceleration due to gravity on Earth (approx)?", opts: ["5 m/s²", "9.8 m/s²", "15 m/s²", "20 m/s²"], ans: 1 },
            { q: "What happens to kinetic energy when speed doubles?", opts: ["It doubles", "It triples", "It quadruples", "It halves"], ans: 2 },
            { q: "Which instrument measures atmospheric pressure?", opts: ["Thermometer", "Barometer", "Voltmeter", "Hygrometer"], ans: 1 },
            { q: "What type of mirror is used in car side mirrors?", opts: ["Plane", "Convex", "Concave", "Flat"], ans: 1 },
            { q: "Which law states that every action has an equal and opposite reaction?", opts: ["First law", "Second law", "Third law", "Ohm's law"], ans: 2 },
            { q: "What is electrical resistance measured in?", opts: ["Ohms", "Volts", "Amps", "Watts"], ans: 0 },
            { q: "Which factor increases gravitational force?", opts: ["Greater distance", "Smaller masses", "Larger masses", "Zero mass"], ans: 2 },
            { q: "What type of energy is stored in a raised object?", opts: ["Thermal", "Kinetic", "Gravitational potential", "Sound"], ans: 2 }
        ],
        hard: [
            { q: "What is the universal gravitational constant symbol?", opts: ["g", "G", "k", "R"], ans: 1 },
            { q: "Which equation represents Ohm's Law?", opts: ["V = IR", "P = IV", "F = ma", "E = mc²"], ans: 0 },
            { q: "What is the work done when force is applied at 90 degrees to motion?", opts: ["Maximum", "Half", "Zero", "Double"], ans: 2 },
            { q: "Which phenomenon explains bending of light in water?", opts: ["Reflection", "Diffraction", "Refraction", "Dispersion"], ans: 2 },
            { q: "What is the unit of power?", opts: ["Joule", "Newton", "Watt", "Pascal"], ans: 2 },
            { q: "Which wave type requires a medium to travel?", opts: ["Electromagnetic", "Light", "Mechanical", "Radio"], ans: 2 },
            { q: "What is the escape velocity dependent on?", opts: ["Color of object", "Mass and radius of planet", "Temperature", "Speed of light"], ans: 1 },
            { q: "Which law explains conservation of energy?", opts: ["Newton's first law", "Law of inertia", "First law of thermodynamics", "Coulomb's law"], ans: 2 },
            { q: "What is capacitance measured in?", opts: ["Farads", "Henrys", "Teslas", "Webers"], ans: 0 },
            { q: "Which quantity is a vector?", opts: ["Speed", "Distance", "Velocity", "Energy"], ans: 2 },
            { q: "What happens to pressure with increasing depth in a fluid?", opts: ["Decreases", "Remains constant", "Increases", "Becomes zero"], ans: 2 },
            { q: "Which optical defect is corrected by a concave lens?", opts: ["Hyperopia", "Myopia", "Astigmatism", "Presbyopia"], ans: 1 },
            { q: "What is the frequency of a wave with period 0.5 s?", opts: ["0.5 Hz", "1 Hz", "2 Hz", "4 Hz"], ans: 2 },
            { q: "Which field surrounds a moving electric charge?", opts: ["Gravitational field", "Magnetic field", "Thermal field", "Sound field"], ans: 1 },
            { q: "What is the SI unit of pressure?", opts: ["Pascal", "Newton", "Joule", "Watt"], ans: 0 },
            { q: "Which principle explains buoyant force?", opts: ["Pascal's principle", "Bernoulli's principle", "Archimedes' principle", "Hooke's law"], ans: 2 },
            { q: "What is the relationship between wavelength and frequency?", opts: ["Directly proportional", "Inversely proportional", "Equal", "Unrelated"], ans: 1 },
            { q: "Which quantity remains constant in uniform circular motion?", opts: ["Velocity", "Speed", "Acceleration", "Force direction"], ans: 1 },
            { q: "What type of energy is associated with random motion of particles?", opts: ["Kinetic", "Thermal", "Mechanical", "Nuclear"], ans: 1 },
            { q: "Which equation calculates gravitational force between two masses?", opts: ["F = ma", "F = Gm1m2/r2", "P = IV", "E = hf"], ans: 1 }
        ]
    },
}

// State
let currentQuiz = [];
let currentQuestion = 0;
let score = 0;
let selectedTopic = '';
let selectedDifficulty = 'medium';
let selectedAnswers = [];
let timeRemaining = 0;
let timerInterval = null;
let startTime = 0;

let studentName = '';
let tabSwitchCount = 0;
let examSubmitted = false;
let examStarted = false;
let currentStudentId = '';
let currentStudentKey = '';
let currentStudentClass = '';
let studentVerified = false;
let currentAttemptId = '';
let completedAttemptStored = false;
let visitedQuestions = [];
let studentCatalogLoadError = null;
let startQuizInProgress = false;

// Single source of truth for class levels and their question banks (difficulty).
// To add a class, add one entry here; the student UI, admin panel, timers,
// and Firestore question groups all derive from this automatically.
const classLevels = [
    { className: 'JSS 1', difficulty: 'easy' },
    { className: 'JSS 2', difficulty: 'medium' },
    { className: 'JSS 3', difficulty: 'hard' },
    { className: 'BASIC 4', difficulty: 'basic4' },
    { className: 'BASIC 5', difficulty: 'basic5' },
    { className: 'SS 1', difficulty: 'ss1' },
    { className: 'SS 2', difficulty: 'ss2' },
    { className: 'SS 3', difficulty: 'ss3' }
];

const classMapping = classLevels.reduce((map, level) => {
    map[level.difficulty] = level.className;
    return map;
}, {});

const difficultyByClass = classLevels.reduce((map, level) => {
    map[level.className] = level.difficulty;
    return map;
}, {});

const allClassDifficulties = classLevels.map(level => level.difficulty);

const defaultCbtSettings = {
    schoolName: '',
    platformName: 'Computer-Based Test (CBT) Platform',
    defaultDuration: 25,
    numberOfQuestions: 40,
    passingScore: 50,
    allowResults: true,
    allowAnswerReview: false,
    examInstructions: 'Read each question carefully and choose one answer.'
};

const topicNames = {};
document.querySelectorAll('.topic-btn[data-topic]').forEach(button => {
    topicNames[button.dataset.topic] = button.textContent.trim();
});

let cbtStudents = [];
let cbtSubjects = null;
let cbtAttempts = [];
let cbtResults = [];
let cbtSettings = { ...defaultCbtSettings };
let cbtRemovedSubjects = [];
const cloudBaselines = {};

function makeDefaultSubjects() {
    cbtSubjects = Object.keys(quizData).map(id => {
        const button = document.querySelector(`.topic-btn[data-topic="${id}"]`);
        const existingSubject = cbtSubjects && cbtSubjects.find(subject => subject.id === id);
        return {
            id,
            name: topicNames[id] || id,
            durationMinutes: cbtSettings.defaultDuration,
            timers: {},
            isEnabled: existingSubject ? existingSubject.isEnabled : Boolean(button && !button.disabled),
            instructions: cbtSettings.examInstructions
        };
    });
}

function normalizeCbtSettings(settings) {
    cbtSettings = { ...defaultCbtSettings, ...(settings || {}) };
    cbtSettings.allowAnswerReview = cbtSettings.allowAnswerReview === true;
    if (!Number.isInteger(Number(cbtSettings.defaultDuration)) || Number(cbtSettings.defaultDuration) < 1 || Number(cbtSettings.defaultDuration) > 300) {
        cbtSettings.defaultDuration = defaultCbtSettings.defaultDuration;
    }
    if (!Number.isInteger(Number(cbtSettings.numberOfQuestions)) || Number(cbtSettings.numberOfQuestions) < 5 || Number(cbtSettings.numberOfQuestions) > 40) {
        cbtSettings.numberOfQuestions = defaultCbtSettings.numberOfQuestions;
    }
    if (!Number.isFinite(Number(cbtSettings.passingScore)) || Number(cbtSettings.passingScore) < 0 || Number(cbtSettings.passingScore) > 100) {
        cbtSettings.passingScore = defaultCbtSettings.passingScore;
    }
}

function normalizeCbtSubjects(subjects) {
    return subjects.filter(subject => subject && typeof subject.id === 'string').map(subject => {
    const durationMinutes = Number(subject.durationMinutes) || Number(cbtSettings.defaultDuration) || 25;
    const timers = subject.timers && typeof subject.timers === 'object' ? { ...subject.timers } : {};
    Object.keys(classMapping).forEach(difficulty => {
        const className = classMapping[difficulty];
        if (!Number.isInteger(Number(timers[className])) || Number(timers[className]) < 1 || Number(timers[className]) > 300) {
            timers[className] = durationMinutes;
        }
    });
    return {
        ...subject,
        durationMinutes,
        timers,
        isEnabled: subject.isEnabled !== false,
        instructions: subject.instructions || cbtSettings.examInstructions
    };
    });
}

makeDefaultSubjects();
cbtSubjects = normalizeCbtSubjects(cbtSubjects);

function normalizeStudentId(value) {
    return String(value || '').trim().toUpperCase();
}

function normalizeClassName(value) {
    const normalized = String(value || '').trim().replace(/\s+/g, ' ').toUpperCase();
    if (!normalized) return '';
    const compact = normalized.replace(/\s+/g, '');
    const match = classLevels.find(level =>
        level.className.toUpperCase() === normalized ||
        level.className.toUpperCase().replace(/\s+/g, '') === compact
    );
    return match ? match.className : '';
}

function getDifficultyForClass(className) {
    const normalized = normalizeClassName(className);
    return difficultyByClass[normalized] || 'medium';
}

function getStudentKey(studentId) {
    return `id:${normalizeStudentId(studentId).toLowerCase()}`;
}

function getStudentLookupDocumentId(studentId) {
    return encodeURIComponent(normalizeStudentId(studentId));
}

function getSubjectSettings(subjectId) {
    return cbtSubjects.find(subject => subject.id === subjectId) || null;
}

function getClassSubjectTimer(subjectId, className) {
    const subject = getSubjectSettings(subjectId);
    const classLevel = normalizeClassName(className);
    const timer = subject && subject.timers && Number(subject.timers[classLevel]);
    return Number.isFinite(timer) && timer > 0
        ? timer
        : Number(subject && subject.durationMinutes) || Number(cbtSettings.defaultDuration) || 25;
}

function refreshStudentSubjects() {
    const grid = document.querySelector('.topic-grid');
    if (!grid) return;

    cbtSubjects.forEach(subject => {
        let button = grid.querySelector(`[data-topic="${CSS.escape(subject.id)}"]`);
        if (!button) {
            button = document.createElement('button');
            button.type = 'button';
            button.className = 'topic-btn';
            button.dataset.topic = subject.id;
            button.textContent = subject.name;
            grid.appendChild(button);
        }
        button.textContent = subject.name;
        topicNames[subject.id] = subject.name;
        const levelQuestions = quizData[subject.id] && quizData[subject.id][selectedDifficulty];
        button.disabled = !studentVerified || !subject.isEnabled || !Array.isArray(levelQuestions) || !levelQuestions.length;
        if (!Array.from(topicBtns).includes(button) && !button.dataset.topicBound) {
            button.addEventListener('click', () => {
                if (button.disabled) return;
                topicBtns.forEach(item => item.classList.remove('selected'));
                button.classList.add('selected');
                selectedTopic = button.dataset.topic;
                updateDurationPreview();
            });
            button.dataset.topicBound = 'true';
        }
    });

    topicBtns.forEach(button => {
        const subject = getSubjectSettings(button.dataset.topic);
        const levelQuestions = quizData[button.dataset.topic] && quizData[button.dataset.topic][selectedDifficulty];
        button.disabled = !studentVerified || !subject || !subject.isEnabled || !Array.isArray(levelQuestions) || !levelQuestions.length;
    });
}

function updateDurationPreview() {
    const preview = document.getElementById('durationPreview');
    if (!preview) return;
    const timer = selectedTopic && currentStudentClass
        ? getClassSubjectTimer(selectedTopic, currentStudentClass)
        : Number(cbtSettings.defaultDuration) || 25;
    preview.textContent = `${timer} minute${timer === 1 ? '' : 's'} for ${currentStudentClass || 'your registered class'}.`;
    const instructions = document.getElementById('subjectInstructions');
    const subject = selectedTopic && getSubjectSettings(selectedTopic);
    if (instructions) instructions.textContent = subject ? subject.instructions : cbtSettings.examInstructions;
}

function refreshCbtBranding() {
    document.title = cbtSettings.platformName || defaultCbtSettings.platformName;
    const schoolName = document.getElementById('schoolNameDisplay');
    if (schoolName) schoolName.textContent = cbtSettings.schoolName || '';
}

const cloudCollections = {
    students: 'cbtStudents',
    subjects: 'cbtSubjects',
    questions: 'cbtQuestions',
    attempts: 'cbtAttempts',
    removedSubjects: 'cbtRemovedSubjects'
};

function cloudRecordId(key, record) {
    if (key === 'questions') return `${record.subjectId}--${record.difficulty}`;
    if (key === 'removedSubjects') return String(record.id || record);
    return String(record.id || record.studentId || '');
}

function cloudCopy(value) {
    return JSON.parse(JSON.stringify(value));
}

function studentLookupRecords(students) {
    const recordsByStudentId = new Map();
    const seenStudentIds = new Set();
    students.forEach(student => {
        const recordStudentId = String(student.studentId || student.id || '');
        const studentId = normalizeStudentId(recordStudentId);
        const lookupDocumentId = getStudentLookupDocumentId(studentId);
        const studentRecordId = String(student.id || '');
        const name = String(student.name || '');
        const className = String(student.className || student.class || '');
        if (!studentId || !lookupDocumentId || lookupDocumentId.includes('/')) return;
        if (seenStudentIds.has(lookupDocumentId)) {
            recordsByStudentId.delete(lookupDocumentId);
            return;
        }
        seenStudentIds.add(lookupDocumentId);
        if (!studentRecordId || studentRecordId.includes('/') || !name.trim()) return;
        recordsByStudentId.set(lookupDocumentId, {
            id: lookupDocumentId,
            lookupId: lookupDocumentId,
            studentId,
            recordStudentId,
            studentRecordId,
            name,
            className
        });
    });
    return recordsByStudentId;
}

function questionGroups() {
    return Object.entries(quizData).flatMap(([subjectId, levels]) =>
        Object.entries(levels || {}).map(([difficulty, questions]) => ({
            id: `${subjectId}--${difficulty}`,
            subjectId,
            difficulty,
            questions: Array.isArray(questions) ? questions : []
        }))
    );
}

function applyQuestionGroups(groups) {
    groups.forEach(group => {
        if (typeof group.subjectId !== 'string' ||
            !allClassDifficulties.includes(group.difficulty) ||
            !Array.isArray(group.questions)) {
            throw new Error(`Invalid Firestore question group: ${group.id || 'unknown'}.`);
        }
        if (!quizData[group.subjectId]) quizData[group.subjectId] = {};
        quizData[group.subjectId][group.difficulty] = group.questions;
    });
}

function applyCloudCatalog({ subjects, questions, settings, removedSubjects }) {
    normalizeCbtSettings(settings);
    numQuestionsInput.value = String(cbtSettings.numberOfQuestions || 40);
    if (subjects.length) {
        cbtSubjects = normalizeCbtSubjects(subjects);
    } else {
        makeDefaultSubjects();
        cbtSubjects = normalizeCbtSubjects(cbtSubjects);
    }
    cbtRemovedSubjects = removedSubjects.map(record => record.id);
    cbtSubjects = cbtSubjects.filter(subject => !cbtRemovedSubjects.includes(subject.id));
    applyQuestionGroups(questions);
    refreshStudentSubjects();
    refreshCbtBranding();
    updateDurationPreview();
}

async function loadStudentCloudCatalog() {
    const firebase = await window.cbtFirebaseReady;
    const [subjects, questions, settings, removedSubjects] = await Promise.all([
        firebase.listDocuments(cloudCollections.subjects),
        firebase.listDocuments(cloudCollections.questions),
        firebase.getDocument('cbtSettings', 'platform'),
        firebase.listDocuments(cloudCollections.removedSubjects)
    ]);
    applyCloudCatalog({
        subjects,
        questions,
        settings,
        removedSubjects
    });
    return true;
}

async function loadAdminCloudData() {
    const firebase = await window.cbtFirebaseReady;
    const [students, studentIdLookup, subjects, questions, attempts, settings, removedSubjects] = await Promise.all([
        firebase.listDocuments(cloudCollections.students),
        firebase.listDocuments('cbtStudentIdLookup'),
        firebase.listDocuments(cloudCollections.subjects),
        firebase.listDocuments(cloudCollections.questions),
        firebase.listDocuments(cloudCollections.attempts),
        firebase.listDocuments('cbtSettings'),
        firebase.listDocuments(cloudCollections.removedSubjects)
    ]);
    cbtStudents = students;
    cbtAttempts = attempts;
    cbtResults = attempts;
    applyCloudCatalog({
        subjects,
        questions,
        settings: settings.find(record => record.id === 'platform'),
        removedSubjects
    });
    Object.entries({ students, studentIdLookup, subjects, questions, attempts, removedSubjects }).forEach(([key, records]) => {
        cloudBaselines[key] = cloudCopy(records);
    });
    cloudBaselines.settings = cloudCopy(cbtSettings);
}

async function saveCloudData(key) {
    const firebase = await window.cbtFirebaseReady;
    if (key === 'results') return true;
    if (key === 'settings') {
        await firebase.setDocument('cbtSettings', 'platform', cbtSettings);
        cloudBaselines.settings = cloudCopy(cbtSettings);
        return true;
    }

    const records = key === 'questions'
        ? questionGroups()
        : key === 'removedSubjects'
            ? cbtRemovedSubjects.map(id => ({ id }))
            : window.cbtApp[key];
    const collectionName = cloudCollections[key];
    if (!collectionName || !Array.isArray(records)) {
        throw new Error(`Unsupported CBT data collection: ${key}.`);
    }

    const previous = cloudBaselines[key] || [];
    const previousById = new Map(previous.map(record => [cloudRecordId(key, record), record]));
    const currentById = new Map(records.map(record => [cloudRecordId(key, record), record]));
    const operations = [];
    currentById.forEach((record, id) => {
        if (!id || id.includes('/')) {
            throw new Error(`A valid document ID is required to save ${key}.`);
        }
        const cleanRecord = JSON.parse(JSON.stringify(record));
        if (JSON.stringify(previousById.get(id)) !== JSON.stringify(cleanRecord)) {
            operations.push({ type: 'set', collection: collectionName, id, data: cleanRecord });
        }
    });
    previousById.forEach((record, id) => {
        if (!currentById.has(id)) operations.push({ type: 'delete', collection: collectionName, id });
    });

    if (key === 'students') {
        const previousLookupById = new Map(
            (cloudBaselines.studentIdLookup || []).map(record => [record.id, record])
        );
        const currentLookupById = studentLookupRecords(records);
        currentLookupById.forEach((record, id) => {
            if (!id || id.includes('/')) {
                throw new Error('A valid Student ID is required to save the public ID lookup.');
            }
            if (JSON.stringify(previousLookupById.get(id)) !== JSON.stringify(record)) {
                operations.push({
                    type: 'set',
                    collection: 'cbtStudentIdLookup',
                    id,
                    data: {
                        lookupId: record.lookupId,
                        studentId: record.studentId,
                        recordStudentId: record.recordStudentId,
                        studentRecordId: record.studentRecordId,
                        name: record.name,
                        className: record.className
                    }
                });
            }
        });
    }

    await firebase.writeDocuments(operations);
    cloudBaselines[key] = cloudCopy(records);
    if (key === 'students') {
        cloudBaselines.studentIdLookup = Array.from(studentLookupRecords(records).values());
    }
    return true;
}

window.cbtApp = {
    get students() { return cbtStudents; },
    set students(value) { cbtStudents = value; },
    get subjects() { return cbtSubjects; },
    set subjects(value) { cbtSubjects = value; },
    get attempts() { return cbtAttempts; },
    set attempts(value) { cbtAttempts = value; },
    get results() { return cbtResults; },
    set results(value) { cbtResults = value; },
    get removedSubjects() { return cbtRemovedSubjects; },
    set removedSubjects(value) { cbtRemovedSubjects = value; },
    get settings() { return cbtSettings; },
    set settings(value) { cbtSettings = value; },
    questions: quizData,
    classLevels,
    classMapping,
    difficultyByClass,
    allClassDifficulties,
    normalizeClassName,
    topicNames,
    save(key) {
        return saveCloudData(key);
    },
    async syncStudentIdLookup() {
        if (!cbtStudents.length) return false;
        await saveCloudData('students');
        return true;
    },
    saveQuestions() {
        return saveCloudData('questions');
    },
    loadAdminData: loadAdminCloudData,
    refreshStudentSubjects,
    refreshDurationPreview: updateDurationPreview,
    refreshBranding: refreshCbtBranding
};

// Progress Bar Helper
function updateProgressBar(current, total) {
    const bar = document.getElementById('progressBarFill');
    if (bar && total > 0) {
        const percent = Math.max(0, Math.min(100, (current / total) * 100));
        bar.style.width = percent + '%';
    }
}

function formatTimerDisplay(totalSeconds) {
    const safeSeconds = Math.max(0, Number(totalSeconds) || 0);
    const minutes = Math.floor(safeSeconds / 60);
    const seconds = safeSeconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function updateExamStats() {
    const subject = getSubjectSettings(selectedTopic);
    const totalQuestions = currentQuiz.length || 0;
    const answeredCount = selectedAnswers.filter(answer => answer !== null && answer !== undefined).length;
    const unansweredCount = totalQuestions - answeredCount;

    if (currentSubjectDisplay) {
        currentSubjectDisplay.textContent = subject ? subject.name : (selectedTopic || '—');
    }
    if (totalQuestionsStat) totalQuestionsStat.textContent = String(totalQuestions);
    if (answeredQuestionsStat) answeredQuestionsStat.textContent = String(answeredCount);
    if (unansweredQuestionsStat) unansweredQuestionsStat.textContent = String(unansweredCount);
    if (timeRemainingStat) timeRemainingStat.textContent = formatTimerDisplay(timeRemaining);
}

function renderQuestionPalette() {
    if (!questionPalette || !Array.isArray(currentQuiz)) return;

    questionPalette.innerHTML = '';
    currentQuiz.forEach((question, index) => {
        const button = document.createElement('button');
        const isCurrent = index === currentQuestion;
        const isAnswered = selectedAnswers[index] !== null && selectedAnswers[index] !== undefined;
        const isVisited = visitedQuestions[index] === true;
        button.type = 'button';
        button.className = 'question-number-btn';
        if (isCurrent) button.classList.add('current');
        else if (isAnswered) button.classList.add('answered');
        else if (isVisited) button.classList.add('unanswered');
        button.textContent = String(index + 1);
        const status = isCurrent ? 'current question' : isAnswered ? 'answered' : isVisited ? 'visited, unanswered' : 'not visited, unanswered';
        button.title = `Go to question ${index + 1} (${status})`;
        button.dataset.index = String(index);
        button.setAttribute('aria-label', `Question ${index + 1}, ${status}`);
        button.addEventListener('click', () => {
            if (index >= 0 && index < currentQuiz.length) {
                currentQuestion = index;
                displayQuestion();
                persistInProgressAttempt();
            }
        });
        questionPalette.appendChild(button);
    });
}

// Elements
const startScreen = document.getElementById('startScreen');
const quizScreen = document.getElementById('quizScreen');
const resultsScreen = document.getElementById('resultsScreen');

const numQuestionsInput = document.getElementById('numQuestions');
const difficultyBtns = document.querySelectorAll('.difficulty-btn');
const topicBtns = document.querySelectorAll('.topic-btn');
const studentIdInput = document.getElementById('studentId');
const studentLoginForm = document.getElementById('studentLoginForm');
const studentLoginMessage = document.getElementById('studentLoginMessage');
const studentExamOptions = document.getElementById('studentExamOptions');
const verifiedStudentSummary = document.getElementById('verifiedStudentSummary');
const startBtn = document.getElementById('startbtn');
const nextBtn = document.getElementById('nextBtn');
const quitBtn = document.getElementById('quitBtn');
const restartBtn = document.getElementById('restartBtn');
const questionSlider = document.getElementById('questionSlider');
const selectedClassDisplay = document.getElementById('selectedClassDisplay');
const currentSubjectDisplay = document.getElementById('currentSubjectDisplay');
const totalQuestionsStat = document.getElementById('totalQuestionsStat');
const answeredQuestionsStat = document.getElementById('answeredQuestionsStat');
const unansweredQuestionsStat = document.getElementById('unansweredQuestionsStat');
const timeRemainingStat = document.getElementById('timeRemainingStat');
const questionPalette = document.getElementById('questionPalette');
const quizMessageEl = document.getElementById('quizMessage');
const clearAnswerBtn = document.getElementById('clearAnswerBtn');
const themeToggle = document.getElementById('themeToggle');
const studentInterface = document.querySelector('.container');

function setStudentTheme(theme, persist = false) {
    const isDark = theme === 'dark';
    studentInterface.classList.toggle('theme-dark', isDark);
    themeToggle.textContent = isDark ? '☀ Light mode' : '☾ Dark mode';
    themeToggle.setAttribute('aria-label', `Switch to ${isDark ? 'light' : 'dark'} mode`);
    themeToggle.setAttribute('aria-pressed', String(isDark));

    if (persist) {
        try {
            localStorage.setItem('cbt_theme', theme);
        } catch (error) {
            console.error('Unable to save the student theme preference in local storage.', error);
        }
    }
}

let savedStudentTheme = 'light';
try {
    const storedTheme = localStorage.getItem('cbt_theme');
    if (storedTheme === 'dark' || storedTheme === 'light') {
        savedStudentTheme = storedTheme;
    }
} catch (error) {
    console.error('Unable to load the student theme preference from local storage.', error);
}
setStudentTheme(savedStudentTheme);
themeToggle.addEventListener('click', () => {
    setStudentTheme(studentInterface.classList.contains('theme-dark') ? 'light' : 'dark', true);
});

function findStudentSubjectAttempt(studentId, subjectId, status) {
    const studentKey = getStudentKey(studentId);
    return cbtAttempts.find(attempt =>
        (normalizeStudentId(attempt.studentId) === normalizeStudentId(studentId) || attempt.studentKey === studentKey) &&
        attempt.subjectId === subjectId &&
        (!status || attempt.status === status)
    );
}

async function verifyStudentId() {
    studentVerified = false;
    studentName = '';
    currentStudentId = '';
    currentStudentKey = '';
    currentStudentClass = '';
    studentExamOptions.hidden = true;
    verifiedStudentSummary.hidden = true;
    difficultyBtns.forEach(button => {
        button.disabled = true;
        button.classList.remove('selected');
    });
    const studentId = normalizeStudentId(studentIdInput.value);
    if (!studentId || studentId.length > 100) {
        studentLoginMessage.textContent = studentId
            ? 'Enter a Student ID with no more than 100 characters.'
            : 'Enter your Student ID.';
        return false;
    }

    studentLoginMessage.textContent = 'Verifying Student ID…';
    try {
        const firebase = await window.cbtFirebaseReady;
        const lookupDocumentId = getStudentLookupDocumentId(studentId);
        const lookup = await firebase.getDocument('cbtStudentIdLookup', lookupDocumentId);
        if (!lookup || normalizeStudentId(lookup.studentId) !== studentId) {
            studentLoginMessage.textContent = 'Student ID not found. Check the ID or contact an administrator.';
            return false;
        }

        const verifiedName = typeof lookup.name === 'string' ? lookup.name : '';
        if (!verifiedName.trim() || lookup.lookupId !== lookupDocumentId ||
            normalizeStudentId(lookup.recordStudentId) !== studentId ||
            typeof lookup.studentRecordId !== 'string' ||
            !lookup.studentRecordId.trim() || lookup.studentRecordId.includes('/')) {
            studentLoginMessage.textContent = 'The Student ID was found, but its name could not be verified. Please contact an administrator.';
            return false;
        }

        const verifiedClass = normalizeClassName(lookup.className);
        if (!verifiedClass) {
            studentLoginMessage.textContent = 'The Student ID was found, but its registered class could not be verified. Please contact an administrator.';
            return false;
        }

        studentName = verifiedName;
        currentStudentId = studentId;
        currentStudentKey = getStudentKey(studentId);
        currentStudentClass = verifiedClass;
        selectedDifficulty = getDifficultyForClass(verifiedClass);
        studentVerified = true;
    } catch (error) {
        console.error('Unable to verify Student ID:', error);
        studentLoginMessage.textContent = `Unable to verify Student ID. ${error.message || 'Please try again later.'}`;
        return false;
    }

    difficultyBtns.forEach(button => {
        button.disabled = !studentVerified || button.dataset.difficulty !== selectedDifficulty;
        button.classList.toggle('selected', button.dataset.difficulty === selectedDifficulty);
    });
    studentExamOptions.hidden = false;
    studentLoginMessage.textContent = 'Student ID, name and registered class verified. Select a subject to continue.';
    verifiedStudentSummary.textContent = `Verified Student Name: ${studentName} | Student ID: ${currentStudentId} | Class: ${currentStudentClass}`;
    verifiedStudentSummary.hidden = false;
    selectedTopic = '';
    document.querySelectorAll('.topic-btn').forEach(button => button.classList.remove('selected'));
    refreshStudentSubjects();
    updateDurationPreview();
    return true;
}

function persistInProgressAttempt() {
    if (!examStarted || examSubmitted || !currentAttemptId) return;
    const attempt = cbtAttempts.find(entry => entry.id === currentAttemptId);
    if (!attempt) return;
    const scoreSoFar = currentQuiz.reduce((count, question, index) =>
        count + (selectedAnswers[index] === question.ans ? 1 : 0), 0);
    const timeTaken = Math.max(0, Math.floor((Date.now() - startTime) / 1000));
    const updated = {
        ...attempt,
        score: scoreSoFar,
        percentage: currentQuiz.length ? Math.round(scoreSoFar / currentQuiz.length * 100) : 0,
        answers: selectedAnswers.slice(),
        currentQuestion,
        questions: currentQuiz.map(({ q, opts, ans }) => ({ q, opts, ans })),
        answeredCount: selectedAnswers.filter(answer => answer !== null && answer !== undefined).length,
        timeUsed: `${String(Math.floor(timeTaken / 60)).padStart(2, '0')}:${String(timeTaken % 60).padStart(2, '0')}`,
        timestamp: new Date().toISOString()
    };
    cbtAttempts = cbtAttempts.map(entry => entry.id === currentAttemptId ? updated : entry);
    cbtResults = cbtResults.map(entry => entry.id === currentAttemptId ? updated : entry);
}

function buildAttemptReviewSnapshot() {
    const questions = currentQuiz.map(question => {
        const displayedOptions = question.shuffledOptions ||
            question.opts.map((option, originalIndex) => ({ option, originalIndex }));
        const correctIndex = displayedOptions.findIndex(option => option.originalIndex === question.ans);
        return {
            q: question.q,
            opts: displayedOptions.map(option => option.option),
            ans: correctIndex >= 0 ? correctIndex : question.ans
        };
    });
    const answers = selectedAnswers.map((answer, questionIndex) => {
        if (answer === null || answer === undefined) return null;
        const displayedOptions = currentQuiz[questionIndex]?.shuffledOptions;
        if (!displayedOptions) return answer;
        const selectedIndex = displayedOptions.findIndex(option => option.originalIndex === answer);
        return selectedIndex >= 0 ? selectedIndex : answer;
    });
    return { questions, answers };
}

async function saveCompletedAttempt() {
    const totalQuestions = currentQuiz.length;
    const timeTaken = Math.max(0, Math.floor((Date.now() - startTime) / 1000));
    const answeredCount = selectedAnswers.filter(answer => answer !== null && answer !== undefined).length;
    const subject = getSubjectSettings(selectedTopic);
    const completedAt = new Date().toISOString();
    const reviewSnapshot = buildAttemptReviewSnapshot();
    const record = {
        ...(cbtAttempts.find(attempt => attempt.id === currentAttemptId) || {}),
        id: currentAttemptId,
        studentKey: currentStudentKey,
        studentId: currentStudentId,
        studentLookupId: getStudentLookupDocumentId(currentStudentId),
        studentName,
        name: studentName,
        className: currentStudentClass,
        class: currentStudentClass,
        subjectId: selectedTopic,
        subjectName: subject ? subject.name : selectedTopic,
        subject: subject ? subject.name : selectedTopic,
        score,
        percentage: totalQuestions ? Math.round(score / totalQuestions * 100) : 0,
        totalQuestions,
        answeredCount,
        unansweredCount: totalQuestions - answeredCount,
        answers: reviewSnapshot.answers,
        questions: reviewSnapshot.questions,
        status: 'Completed',
        timeUsed: `${String(Math.floor(timeTaken / 60)).padStart(2, '0')}:${String(timeTaken % 60).padStart(2, '0')}`,
        timestamp: completedAt,
        dateCompleted: completedAt
    };
    const firebase = await window.cbtFirebaseReady;
    const cloudRecord = {
        id: record.id,
        studentId: record.studentId,
        studentLookupId: record.studentLookupId,
        studentName: record.studentName,
        name: record.name,
        className: record.className,
        class: record.class,
        subjectId: record.subjectId,
        subjectName: record.subjectName,
        subject: record.subject,
        status: record.status,
        score: record.score,
        percentage: record.percentage,
        totalQuestions: record.totalQuestions,
        answeredCount: record.answeredCount,
        unansweredCount: record.unansweredCount,
        timeUsed: record.timeUsed,
        timestamp: record.timestamp,
        dateStarted: record.dateStarted,
        dateCompleted: record.dateCompleted,
        durationMinutes: record.durationMinutes,
        questions: record.questions,
        answers: record.answers
    };
    await firebase.setDocument('cbtAttempts', record.id, cloudRecord);
    cbtAttempts = cbtAttempts.filter(attempt => attempt.id !== record.id).concat(record);
    cbtResults = cbtResults.filter(result => result.id !== record.id).concat(record);
    return true;
}

function finalizeInterruptedAttempt(attempt) {
    const questions = Array.isArray(attempt.questions) ? attempt.questions : [];
    const answers = Array.isArray(attempt.answers) ? attempt.answers : [];
    const totalQuestions = Number(attempt.totalQuestions) || questions.length;
    const restoredScore = questions.reduce((count, question, index) =>
        count + (answers[index] === question.ans ? 1 : 0), 0);
    const completedAt = new Date().toISOString();
    const completed = {
        ...attempt,
        score: questions.length ? restoredScore : Number(attempt.score) || 0,
        totalQuestions,
        percentage: totalQuestions ? Math.round((questions.length ? restoredScore : Number(attempt.score) || 0) / totalQuestions * 100) : 0,
        status: 'Completed',
        dateCompleted: completedAt,
        timestamp: completedAt
    };
    cbtAttempts = cbtAttempts.map(entry => entry.id === attempt.id ? completed : entry);
    cbtResults = cbtResults.filter(result => result.id !== attempt.id).concat(completed);
    return true;
}

studentLoginForm.addEventListener('submit', event => {
    event.preventDefault();
    void verifyStudentId();
});

studentIdInput.addEventListener('input', () => {
    studentVerified = false;
    studentName = '';
    currentStudentId = '';
    currentStudentKey = '';
    currentStudentClass = '';
    selectedTopic = '';
    studentExamOptions.hidden = true;
    verifiedStudentSummary.hidden = true;
    studentLoginMessage.textContent = '';
    difficultyBtns.forEach(button => {
        button.disabled = true;
        button.classList.remove('selected');
    });
    refreshStudentSubjects();
});

// Event Listeners
topicBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        topicBtns.forEach(b => b.classList.remove('selected'))
        btn.classList.add('selected')
        selectedTopic = btn.dataset.topic
        updateDurationPreview();
    });
});
numQuestionsInput.value = String(cbtSettings.numberOfQuestions || 40);
refreshCbtBranding();
refreshStudentSubjects();
updateDurationPreview();
window.cbtAppReady = loadStudentCloudCatalog().catch(error => {
    studentCatalogLoadError = error;
    console.error('Unable to initialize shared exam data:', error);
    studentLoginMessage.textContent = `Unable to connect to the shared exam data. ${error.message || 'Please try again later.'}`;
    return false;
});

startBtn.addEventListener('click', async () => {
    if (startQuizInProgress || examStarted) return;
    startQuizInProgress = true;
    try {
        await startQuiz();
    } finally {
        startQuizInProgress = false;
    }
});
nextBtn.addEventListener('click', nextQuestion);
quitBtn.addEventListener('click', quitQuiz);
restartBtn.addEventListener('click', restartQuiz);
const prevBtn = document.getElementById('prevBtn');
prevBtn.addEventListener('click', prevQuestion);
clearAnswerBtn.addEventListener('click', () => {
    selectedAnswers[currentQuestion] = null;
    document.querySelectorAll('#options .option').forEach(option => option.classList.remove('selected'));
    document.querySelectorAll('#options input[name="answer"]').forEach(radio => {
        radio.checked = false;
    });
    updateExamStats();
    renderQuestionPalette();
    persistInProgressAttempt();
});

// Question slider navigation
questionSlider.addEventListener('input', (e) => {
    const targetQuestion = parseInt(e.target.value, 10) - 1;
    if (!Number.isNaN(targetQuestion) && targetQuestion !== currentQuestion && targetQuestion >= 0 && targetQuestion < currentQuiz.length) {
        currentQuestion = targetQuestion;
        displayQuestion();
        persistInProgressAttempt();
    }
});

// ============================================
// ANTI-CHEAT SYSTEM (Comprehensive)
// ============================================
const antiCheatSystem = {
    navigationAttemptCount: 0,
    maxAttemptsBeforeAutoSubmit: 3,
    navigationPreventionActive: false,
    isNavigationLocked: false,
    warningMessages: [],
    activeWarningModal: null,
    activeWarningInterval: null,
    tabSwitchPending: false,
    incidentDebounceMs: 500,
    lastIncidentTimestamp: 0,
    pendingWarning: null,
    handlers: {
        popstate: null,
        beforeunload: null,
        pagehide: null,
        visibilitychange: null,
        blur: null,
        focus: null,
        fullscreenchange: null,
        contextmenu: null,
        keydown: null
    },

    /**
     * Initialize anti-cheat protection when exam starts
     */
    init() {
        if (examStarted && !examSubmitted) {
            // Reset the anti-cheat strike counter only when a new exam session officially starts
            this.navigationAttemptCount = 0;
            this.pendingWarning = null;
            this.lastIncidentTimestamp = 0;
            this.navigationPreventionActive = true;
            this.attachGlobalListeners();
            this.blockBrowserNavigation();
        }
    },

    /**
     * Attach global event listeners for navigation attempts
     */
    attachGlobalListeners() {
        this.handlers.popstate = (e) => this.handleNavigationAttempt('back/forward');
        this.handlers.beforeunload = () => this.handleBeforeUnload();
        this.handlers.pagehide = () => this.handlePageHide();
        this.handlers.visibilitychange = () => this.handleVisibilityChange();
        this.handlers.blur = () => this.handleWindowBlur();
        this.handlers.focus = () => this.handleWindowFocus();
        this.handlers.fullscreenchange = () => this.handleFullscreenChange();

        window.addEventListener('popstate', this.handlers.popstate);
        window.addEventListener('beforeunload', this.handlers.beforeunload);
        window.addEventListener('pagehide', this.handlers.pagehide);
        document.addEventListener('visibilitychange', this.handlers.visibilitychange);
        window.addEventListener('blur', this.handlers.blur);
        window.addEventListener('focus', this.handlers.focus);
        document.addEventListener('fullscreenchange', this.handlers.fullscreenchange);
    },

    /**
     * Handle back/forward button navigation attempts
     */
    handleNavigationAttempt(source) {
        if (!examStarted || examSubmitted || !this.navigationPreventionActive) return;

        history.pushState(null, null, window.location.href);
        this.recordIncident(source);
    },

    /**
     * Handle beforeunload event (page refresh, close tab, navigate away)
     */
    handleBeforeUnload() {
        if (!examStarted || examSubmitted || !this.navigationPreventionActive) return;
        finishQuiz();
    },

    handlePageHide() {
        if (!examStarted || examSubmitted || !this.navigationPreventionActive) return;
        finishQuiz();
    },

    /**
     * Unified incident recorder with debouncing.
     * All "leaving the exam" events funnel through here so that a single
     * incident (e.g. blur + visibilitychange firing together when the
     * browser is minimized) only increments the strike counter once
     * within the debounce window.
     */
    recordIncident(source) {
        if (!examStarted || examSubmitted || !this.navigationPreventionActive) return;

        const now = Date.now();
        // Debounce: ignore events that belong to the same incident.
        if (now - this.lastIncidentTimestamp < this.incidentDebounceMs) {
            return;
        }
        this.lastIncidentTimestamp = now;

        this.navigationAttemptCount++;

        const attemptsLeft = Math.max(0, this.maxAttemptsBeforeAutoSubmit - this.navigationAttemptCount);
        if (this.navigationAttemptCount >= this.maxAttemptsBeforeAutoSubmit) {
            this.pendingWarning = null;
            this.autoSubmitExam('Too many attempts to leave the exam window detected');
            return;
        }

        const message = `Leaving the exam window or tab is prohibited. (${source})`;

        // If the student is actively viewing the exam right now (e.g. pressed Esc
        // out of fullscreen while still on the tab), warn immediately. Otherwise
        // they are away from the tab, so queue the warning and reveal it only when
        // they return to the exam tab/window.
        if (document.visibilityState === 'visible' && document.hasFocus()) {
            this.showCheatWarningModal(message, attemptsLeft);
        } else {
            this.pendingWarning = { message, attemptsLeft };
        }
    },

    /**
     * Reveal a queued warning once the student is back on the exam tab.
     */
    flushPendingWarning() {
        if (!this.pendingWarning) return;
        // Only reveal the warning while the exam tab is actually visible.
        if (document.visibilityState !== 'visible') return;

        const { message, attemptsLeft } = this.pendingWarning;
        this.pendingWarning = null;
        this.showCheatWarningModal(message, attemptsLeft);
    },

    /**
     * Handle window losing focus (defocus)
     */
    handleWindowBlur() {
        if (!examStarted || examSubmitted || !this.navigationPreventionActive) return;
        this.recordIncident('Window lost focus');
    },

    /**
     * Handle window regaining focus (student returned to the exam)
     */
    handleWindowFocus() {
        if (!examStarted || examSubmitted || !this.navigationPreventionActive) return;
        this.flushPendingWarning();
    },

    /**
     * Handle exiting/entering fullscreen mode
     */
    handleFullscreenChange() {
        if (!examStarted || examSubmitted || !this.navigationPreventionActive) return;
        if (!document.fullscreenElement) this.recordIncident('Exited fullscreen mode');
        else this.flushPendingWarning();
    },

    /**
     * Handle tab/window visibility changes
     */
    handleVisibilityChange() {
        if (!examStarted || examSubmitted || !this.navigationPreventionActive) return;
        if (document.visibilityState === 'hidden') this.recordIncident('Tab switched or window minimized');
        else if (document.visibilityState === 'visible') this.flushPendingWarning();
    },

    /**
     * Show cheat warning modal overlay
     */
    showCheatWarningModal(message, attemptsLeft, countdownSeconds = 5) {
        if (!examStarted || examSubmitted || !this.navigationPreventionActive) return;
        if (this.activeWarningModal) return;

        const modalOverlay = document.createElement('div');
        modalOverlay.className = 'modal-overlay cheat-warning-modal';
        modalOverlay.innerHTML = `
            <div class="cheat-modal-content">
                <div class="cheat-icon">⚠️</div>
                <h2>Warning: Suspicious Activity Detected</h2>
                <p class="cheat-message">${message}</p>
                <p class="cheat-message">Attempts remaining: ${attemptsLeft}/${this.maxAttemptsBeforeAutoSubmit}</p>
                <div class="cheat-countdown">
                    <span id="warning-countdown">${countdownSeconds}</span>
                    <span>seconds remaining</span>
                </div>
                <div class="cheat-progress">
                    <div class="cheat-progress-bar" id="warning-progress-bar"></div>
                </div>
            </div>
        `;

        document.body.appendChild(modalOverlay);
        modalOverlay.addEventListener('click', (e) => e.preventDefault());
        modalOverlay.addEventListener('keydown', (e) => e.preventDefault());
        modalOverlay.addEventListener('contextmenu', (e) => e.preventDefault());

        this.activeWarningModal = modalOverlay;
        let countdown = countdownSeconds;

        this.activeWarningInterval = setInterval(() => {
            countdown--;
            const countdownEl = modalOverlay.querySelector('#warning-countdown');
            const progressBar = modalOverlay.querySelector('#warning-progress-bar');

            if (countdownEl) countdownEl.textContent = String(countdown);
            if (progressBar) {
                const progress = ((countdownSeconds - countdown) / countdownSeconds) * 100;
                progressBar.style.width = `${progress}%`;
            }

            if (countdown <= 0) {
                this.clearActiveWarningModal();
            }
        }, 1000);
    },

    clearActiveWarningModal() {
        if (this.activeWarningInterval) {
            clearInterval(this.activeWarningInterval);
            this.activeWarningInterval = null;
        }
        if (this.activeWarningModal && this.activeWarningModal.parentNode) {
            this.activeWarningModal.remove();
        }
        this.activeWarningModal = null;
    },

    /**
     * Block browser navigation mechanisms
     */
    blockBrowserNavigation() {
        this.handlers.contextmenu = (e) => {
            if (examStarted && !examSubmitted) {
                e.preventDefault();
                return false;
            }
        };

        this.handlers.keydown = (e) => {
            if (!examStarted || examSubmitted) return;

            if ((e.altKey && e.key === 'ArrowLeft') || (e.key === 'Backspace' && e.target !== document.activeElement)) {
                e.preventDefault();
                this.handleNavigationAttempt('Backspace key');
                return false;
            }

            if (e.key === 'F5') {
                e.preventDefault();
                this.handleNavigationAttempt('F5 (Refresh)');
                return false;
            }

            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'r') {
                e.preventDefault();
                this.handleNavigationAttempt('Ctrl+R (Refresh)');
                return false;
            }

            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'w') {
                e.preventDefault();
                this.handleNavigationAttempt('Ctrl+W (Close Tab)');
                return false;
            }
        };

        document.addEventListener('contextmenu', this.handlers.contextmenu);
        document.addEventListener('keydown', this.handlers.keydown);
    },

    /**
     * Auto-submit exam when cheating is detected
     */
    autoSubmitExam(reason) {
        if (examSubmitted) {
            console.log('[ANTI-CHEAT] Auto-submit already initiated, skipping duplicate');
            return;
        }

        console.log(`[ANTI-CHEAT] Cheating detected: ${reason}`);
        this.clearActiveWarningModal();

        const modalOverlay = document.createElement('div');
        modalOverlay.className = 'modal-overlay cheat-detection-modal';
        modalOverlay.innerHTML = `
            <div class="cheat-modal-content">
                <div class="cheat-icon">❌</div>
                <h2>Cheating Detected!</h2>
                <p class="cheat-message">${reason}</p>
                <p class="cheat-message">Your exam will be automatically submitted in 10 seconds...</p>
                <div class="cheat-countdown">
                    <span id="countdown-timer">10</span>
                    <span>seconds remaining</span>
                </div>
                <div class="cheat-progress">
                    <div class="cheat-progress-bar" id="progress-bar"></div>
                </div>
            </div>
        `;

        document.body.appendChild(modalOverlay);
        modalOverlay.addEventListener('click', (e) => e.preventDefault());
        modalOverlay.addEventListener('keydown', (e) => e.preventDefault());
        modalOverlay.addEventListener('contextmenu', (e) => e.preventDefault());

        this.navigationPreventionActive = false;

        let countdown = 10;
        const countdownEl = modalOverlay.querySelector('#countdown-timer');
        const progressBar = modalOverlay.querySelector('#progress-bar');

        console.log('[ANTI-CHEAT] Starting 10-second countdown...');

        const countdownInterval = setInterval(() => {
            countdown--;
            if (countdownEl) countdownEl.textContent = String(countdown);
            if (progressBar) {
                const progress = ((10 - countdown) / 10) * 100;
                progressBar.style.width = `${progress}%`;
            }

            if (countdown <= 0) {
                clearInterval(countdownInterval);
                console.log('[ANTI-CHEAT] Countdown complete, initiating auto-submission...');
                this.performAutoSubmission(modalOverlay);
            }
        }, 1000);
    },

    /**
     * Perform the actual auto-submission after countdown (async)
     */
    async performAutoSubmission(modalOverlay) {
        console.log('[AUTO-SUBMIT] Starting submission process...');

        try {
            await finishQuiz();
            console.log('[AUTO-SUBMIT] Submission completed, switching screen');

            setTimeout(() => {
                if (modalOverlay && modalOverlay.parentNode) {
                    modalOverlay.remove();
                }
                showScreen('results');
            }, 300);
        } catch (error) {
            console.error('[AUTO-SUBMIT] Error during submission:', error);
            showScreen('results');
            if (modalOverlay && modalOverlay.parentNode) {
                modalOverlay.remove();
            }
        }
    },

    /**
     * Disable anti-cheat protection (called after quiz is submitted)
     */
    disable() {
        this.navigationPreventionActive = false;
        this.navigationAttemptCount = 0;
        examSubmitted = true;
        this.clearActiveWarningModal();
    },

    /**
     * Cleanup all event listeners safely
     */
    cleanup() {
        if (this.handlers.popstate) {
            window.removeEventListener('popstate', this.handlers.popstate);
            this.handlers.popstate = null;
        }

        if (this.handlers.beforeunload) {
            window.removeEventListener('beforeunload', this.handlers.beforeunload);
            this.handlers.beforeunload = null;
        }

        if (this.handlers.pagehide) {
            window.removeEventListener('pagehide', this.handlers.pagehide);
            this.handlers.pagehide = null;
        }

        if (this.handlers.visibilitychange) {
            document.removeEventListener('visibilitychange', this.handlers.visibilitychange);
            this.handlers.visibilitychange = null;
        }

        if (this.handlers.blur) {
            window.removeEventListener('blur', this.handlers.blur);
            this.handlers.blur = null;
        }

        if (this.handlers.focus) {
            window.removeEventListener('focus', this.handlers.focus);
            this.handlers.focus = null;
        }

        if (this.handlers.fullscreenchange) {
            document.removeEventListener('fullscreenchange', this.handlers.fullscreenchange);
            this.handlers.fullscreenchange = null;
        }

        if (this.handlers.contextmenu) {
            document.removeEventListener('contextmenu', this.handlers.contextmenu);
            this.handlers.contextmenu = null;
        }

        if (this.handlers.keydown) {
            document.removeEventListener('keydown', this.handlers.keydown);
            this.handlers.keydown = null;
        }

        this.clearActiveWarningModal();
        this.reset();
    },

    /**
     * Reset internal state
     */
    reset() {
        this.navigationAttemptCount = 0;
        this.isNavigationLocked = false;
        this.navigationPreventionActive = false;
        this.warningMessages = [];
        this.tabSwitchPending = false;
        this.pendingWarning = null;
        this.lastIncidentTimestamp = 0;
    }
};

async function startQuiz() {
    if (examStarted) return;

    antiCheatSystem.cleanup();
    antiCheatSystem.reset();

    try {
        if (!await window.cbtAppReady) {
            console.error('Shared exam data is unavailable:', studentCatalogLoadError);
            studentLoginMessage.textContent = `Unable to start without shared exam data. ${studentCatalogLoadError?.message || 'Please reload the page and try again.'}`;
            return;
        }
    } catch (error) {
        console.error('Shared exam data is unavailable:', error);
        studentLoginMessage.textContent = `Unable to start without shared exam data. ${error.message || 'Please try again later.'}`;
        return;
    }

    if (!studentVerified || !currentStudentId ||
        normalizeStudentId(studentIdInput.value) !== normalizeStudentId(currentStudentId)) {
        studentVerified = false;
        studentExamOptions.hidden = true;
        studentLoginMessage.textContent = 'Enter your Student ID before starting an exam.';
        refreshStudentSubjects();
        return;
    }

    if (!selectedTopic) {
        alert('Please select a subject.');
        return;
    }

    const subjectSettings = getSubjectSettings(selectedTopic);
    if (!subjectSettings || !subjectSettings.isEnabled) {
        alert('This exam is currently disabled.');
        return;
    }

    if (findStudentSubjectAttempt(currentStudentId, selectedTopic, 'Completed')) {
        alert('You have already completed this examination. Please contact an administrator if you need a reset.');
        return;
    }

    const interruptedAttempt = findStudentSubjectAttempt(currentStudentId, selectedTopic, 'In Progress');
    if (interruptedAttempt) {
        const saved = finalizeInterruptedAttempt(interruptedAttempt);
        alert(saved
            ? 'Your previous attempt was interrupted and has been finalized. You cannot start a fresh attempt for this subject.'
            : 'Your interrupted attempt could not be saved. A fresh attempt is blocked; please contact an administrator.');
        return;
    }

    let numQuestion = Number.parseInt(numQuestionsInput.value, 10);
    if (!Number.isInteger(numQuestion) || numQuestion < 5 || numQuestion > 60) {
        alert('Please enter a number between 5 and 40.');
        return;
    }

    const topicQuestions = quizData[selectedTopic] && quizData[selectedTopic][selectedDifficulty];
    if (!Array.isArray(topicQuestions) || !topicQuestions.length) {
        alert('There are no questions available for this subject and class.');
        return;
    }
    if (numQuestion > topicQuestions.length) {
        numQuestion = topicQuestions.length;
        numQuestionsInput.value = String(numQuestion);
    }
    if (topicQuestions.some(question => !question || typeof question.q !== 'string' ||
        !Array.isArray(question.opts) || question.opts.length !== 4 ||
        !Number.isInteger(question.ans) || question.ans < 0 || question.ans > 3)) {
        alert('This exam contains invalid question data. Please contact an administrator.');
        return;
    }

    currentQuiz = [];

    while (currentQuiz.length < numQuestion && currentQuiz.length < topicQuestions.length) {
        const randomQuestion = topicQuestions[Math.floor(Math.random() * topicQuestions.length)];
        if (!currentQuiz.includes(randomQuestion)) {
            currentQuiz.push(randomQuestion);
        }
    }

    // ✅ FIX: Shuffle options ONCE here
    currentQuiz = currentQuiz.map(q => {
        const shuffled = q.opts
            .map((option, index) => ({ option, originalIndex: index }))
            .sort(() => Math.random() - 0.5);

        return {
            ...q,
            shuffledOptions: shuffled
        };
    });

    currentQuestion = 0;
    score = 0;
    selectedAnswers = new Array(currentQuiz.length).fill(null);
    visitedQuestions = new Array(currentQuiz.length).fill(false);
    startTime = Date.now();

    timeRemaining = getClassSubjectTimer(selectedTopic, currentStudentClass) * 60;
    currentAttemptId = `attempt-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    completedAttemptStored = false;
    const now = new Date().toISOString();
    const pendingAttempt = {
        id: currentAttemptId,
        studentKey: currentStudentKey,
        studentId: currentStudentId,
        studentLookupId: getStudentLookupDocumentId(currentStudentId),
        studentName,
        name: studentName,
        className: currentStudentClass,
        class: currentStudentClass,
        subjectId: selectedTopic,
        subjectName: subjectSettings.name,
        subject: subjectSettings.name,
        status: 'In Progress',
        score: 0,
        percentage: 0,
        totalQuestions: currentQuiz.length,
        answeredCount: 0,
        answers: selectedAnswers.slice(),
        questions: currentQuiz.map(({ q, opts, ans }) => ({ q, opts, ans })),
        dateStarted: now,
        timestamp: now,
        timeUsed: '00:00',
        durationMinutes: getClassSubjectTimer(selectedTopic, currentStudentClass)
    };
    cbtAttempts = cbtAttempts.concat(pendingAttempt);
    cbtResults = cbtResults.filter(result => result.id !== currentAttemptId).concat(pendingAttempt);

    tabSwitchCount = 0;
    examStarted = true;
    examSubmitted = false;
    startTimer();
    antiCheatSystem.init(); // Initialize anti-cheat protection
    showScreen('quiz');
    quitBtn.disabled = false;
    selectedClassDisplay.textContent = currentStudentClass;
    displayQuestion();
    document.getElementById('studentNameDisplay').textContent = studentName;
    toggleReviewBtn.hidden = !cbtSettings.allowAnswerReview;
    toggleReviewBtn.disabled = false;
    toggleReviewBtn.textContent = 'Review Answers';
    quizReview.hidden = true;
}
function startTimer() {
    const timerEl = document.getElementById('timer');
    const deadline = Date.now() + timeRemaining * 1000;
    const updateTimer = () => {
        timeRemaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
        const minutes = Math.floor(timeRemaining / 60);
        const seconds = timeRemaining % 60;
        if (timerEl) timerEl.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        updateExamStats();

        if (timeRemaining <= 30) {
            if (timerEl) timerEl.classList.add('warning');
        } else {
            if (timerEl) timerEl.classList.remove('warning');
        }

        if (timeRemaining <= 0) {
            finishQuiz();
        }
    };
    updateTimer();
    timerInterval = setInterval(updateTimer, 1000);
}

function displayQuestion() {
    const question = currentQuiz[currentQuestion];
    if (!question) return;
    visitedQuestions[currentQuestion] = true;

    document.getElementById('questionText').textContent = question.q;
    document.getElementById('currentQuestion').textContent = currentQuestion + 1;
    document.getElementById('totalQuestions').textContent = currentQuiz.length;
    updateProgressBar(currentQuestion + 1, currentQuiz.length);
    updateExamStats();
    renderQuestionPalette();

    // Sync slider
    questionSlider.value = currentQuestion + 1;
    questionSlider.max = currentQuiz.length;

    const optionsContainer = document.getElementById('options');
    optionsContainer.innerHTML = '';

    const shuffledOptions = question.shuffledOptions || question.opts.map((option, index) => ({ option, originalIndex: index }));

    shuffledOptions.forEach(({ option, originalIndex }, displayIndex) => {
        const optionWrapper = document.createElement('label');
        optionWrapper.className = 'option';

        const radio = document.createElement('input');
        radio.type = 'radio';
        radio.name = 'answer';
        radio.value = originalIndex;

        if (selectedAnswers[currentQuestion] === originalIndex) {
            radio.checked = true;
            optionWrapper.classList.add('selected');
        }

        radio.addEventListener('change', () => {
            selectedAnswers[currentQuestion] = originalIndex;
            document.querySelectorAll('.option').forEach(opt => {
                opt.classList.remove('selected');
            });

            optionWrapper.classList.add('selected');
            updateExamStats();
            renderQuestionPalette();
            persistInProgressAttempt();
        });

        const textSpan = document.createElement('span');
        textSpan.className = 'option-text';
        textSpan.textContent = option;
        const optionLabel = document.createElement('span');
        optionLabel.className = 'option-label';
        optionLabel.textContent = String.fromCharCode(65 + displayIndex);

        optionWrapper.appendChild(radio);
        optionWrapper.appendChild(optionLabel);
        optionWrapper.appendChild(textSpan);

        optionsContainer.appendChild(optionWrapper);
    });

    nextBtn.textContent = 'Next Question';
    selectedClassDisplay.textContent = currentStudentClass || classMapping[selectedDifficulty] || 'JSS 2';
    const subject = getSubjectSettings(selectedTopic);
    if (currentSubjectDisplay) {
        currentSubjectDisplay.textContent = subject ? subject.name : (selectedTopic || '—');
    }
    persistInProgressAttempt();

    // Previous button control
    if (prevBtn) {
        prevBtn.disabled = currentQuestion === 0;
    }
}

function showTemporaryQuizMessage(message) {
    if (!quizMessageEl) return;
    quizMessageEl.textContent = message;
    clearTimeout(showTemporaryQuizMessage.timeoutId);
    showTemporaryQuizMessage.timeoutId = setTimeout(() => {
        quizMessageEl.textContent = '';
    }, 3500);
}

function nextQuestion() {
    if (currentQuestion < currentQuiz.length - 1) {
        currentQuestion++;
        displayQuestion();
        persistInProgressAttempt();
    } else {
        showTemporaryQuizMessage('You have reached the last question. Use Submit Exam when ready.');
    }
}

async function finishQuiz() {
    if (!examStarted || examSubmitted || !currentQuiz.length) return;
    examSubmitted = true;
    antiCheatSystem.disable();

    clearInterval(timerInterval);
    timerInterval = null;
    examStarted = false;

    calculateScore();
    let resultStatus = 'Exam submission successful.';
    completedAttemptStored = false;
    try {
        await saveCompletedAttempt();
        completedAttemptStored = true;
    } catch (error) {
        console.error('Unable to submit the exam to Firestore:', error);
        resultStatus = `Unable to submit your result to the shared database. ${error.message || 'Please contact an administrator.'}`;
    }
    document.getElementById('saveStatus').textContent = resultStatus;
    restartBtn.disabled = false;
    resultsScreen.classList.toggle('results-hidden', !cbtSettings.allowResults);
    toggleReviewBtn.hidden = !cbtSettings.allowAnswerReview;
    toggleReviewBtn.disabled = false;
    toggleReviewBtn.textContent = 'Review Answers';
    quizReview.hidden = true;
    showScreen('results');

    antiCheatSystem.cleanup();
}

function calculateScore() {
    score = 0;
    selectedAnswers.forEach((answer, index) => {
        if (answer === currentQuiz[index].ans) {
            score++;
        }
    });

    const totalQuestions = currentQuiz.length || 0;
    const percentage = totalQuestions ? Math.round((score / totalQuestions) * 100) : 0;
    const timeTaken = Math.floor((Date.now() - startTime) / 1000);
    const minutes = Math.floor(timeTaken / 60);
    const seconds = timeTaken % 60;
    const answeredCount = selectedAnswers.filter(answer => answer !== null && answer !== undefined).length;
    const unansweredCount = totalQuestions - answeredCount;
    const wrongCount = Math.max(0, totalQuestions - score);
    const passingScore = Number.isFinite(Number(cbtSettings.passingScore))
        ? Number(cbtSettings.passingScore)
        : 50;

    let grade = 'F';
    let message = '❌ Fail.<br>Grade: F';
    let passed = false;
    if (percentage === 100) {
        grade = 'A';
        message = '🌟 Excellent Performance!<br>Grade: A (Distinction)';
        passed = true;
    } else if (percentage >= 80) {
        grade = 'A';
        message = '🎉 Very Good Performance.<br>Grade: A';
        passed = true;
    } else if (percentage >= 70) {
        grade = 'B';
        message = '👍 Good Performance.<br>Grade: B';
        passed = true;
    } else if (percentage >= 60) {
        grade = 'C';
        message = '✔ Fair Performance.<br>Grade: C';
        passed = true;
    } else if (percentage >= 50) {
        grade = 'D';
        message = '⚠ Pass.<br>Grade: D';
        passed = true;
    }

    passed = percentage >= passingScore;
    if (!passed) {
        grade = 'F';
        message = '❌ Fail.<br>Grade: F';
    } else if (percentage < 50) {
        grade = 'D';
        message = '⚠ Pass.<br>Grade: D';
    }

    const subject = getSubjectSettings(selectedTopic);
    const displayScore = `${score}/${totalQuestions}`;
    document.getElementById('finalScore').textContent = displayScore;
    document.getElementById('scoreOutOf').textContent = displayScore;
    document.getElementById('totalMarksResult').textContent = String(totalQuestions);
    document.getElementById('gradeResult').textContent = grade;
    document.getElementById('passStatus').textContent = passed ? 'Passed' : 'Failed';
    document.getElementById('scoreMessage').innerHTML = message;
    document.getElementById('correctCount').textContent = score;
    document.getElementById('wrongCount').textContent = wrongCount;
    document.getElementById('answeredCountResult').textContent = answeredCount;
    document.getElementById('unansweredCountResult').textContent = unansweredCount;
    document.getElementById('percentage').textContent = `${percentage}%`;
    document.getElementById('timeTaken').textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    document.getElementById('topicResult').textContent = subject ? subject.name : selectedTopic;
    document.getElementById('studentNameResult').textContent = studentName || 'N/A';
    document.getElementById('studentIdResult').textContent = currentStudentId || 'N/A';
    document.getElementById('classResult').textContent = currentStudentClass || classMapping[selectedDifficulty] || 'JSS 2';

    // Play sound and show effect
    setTimeout(() => {
        if (passed) {
            launchConfetti();
            const passSound = document.getElementById('passSound');
            if (passSound) {
                passSound.pause();
                passSound.currentTime = 0;
                passSound.volume = 1;
                passSound.play().catch(() => { });
            }
        } else if (percentage < 50) {
            if (typeof launchFailEffect === 'function') launchFailEffect();
            const failSound = document.getElementById('failSound');
            if (failSound) {
                failSound.pause();
                failSound.currentTime = 0;
                failSound.volume = 1;
                failSound.play().catch(() => { });
            }
        }
    }, 100);
}

function quitQuiz() {
    const confirmSubmit = confirm('Are you sure you want to submit your exam? You cannot change your answers after submission.');
    if (confirmSubmit) {
        finishQuiz();
    }
}

function restartQuiz() {
    antiCheatSystem.cleanup();
    antiCheatSystem.reset();

    document.getElementById('studentNameDisplay').textContent = '';
    tabSwitchCount = 0;
    examSubmitted = false;
    examStarted = false;
    currentAttemptId = '';
    completedAttemptStored = false;
    document.body.style.pointerEvents = ''; // Unlock interaction

    currentQuiz = [];
    currentQuestion = 0;
    score = 0;
    selectedTopic = '';
    selectedDifficulty = Object.keys(classMapping).find(level => classMapping[level] === currentStudentClass) || 'medium';
    selectedAnswers = [];
    visitedQuestions = [];
    timeRemaining = 0;
    clearInterval(timerInterval);
    timerInterval = null;
    quitBtn.disabled = true;
    if (selectedClassDisplay) {
        selectedClassDisplay.textContent = currentStudentClass || classMapping[selectedDifficulty] || 'JSS 2';
    }
    if (quizMessageEl) {
        quizMessageEl.textContent = '';
    }

    document.getElementById('saveStatus').textContent = '';
    document.querySelectorAll('.topic-btn').forEach(btn => btn.classList.remove('selected'));
    difficultyBtns.forEach(btn => btn.classList.remove('selected'));
    const selectedClassButton = Array.from(difficultyBtns).find(button => button.dataset.difficulty === selectedDifficulty);
    if (selectedClassButton) selectedClassButton.classList.add('selected');
    numQuestionsInput.value = String(cbtSettings.numberOfQuestions || 40);
    studentExamOptions.hidden = !studentVerified;
    refreshStudentSubjects();
    updateDurationPreview();

    showScreen('start');
}

function showScreen(screen) {
    startScreen.classList.remove('active');
    quizScreen.classList.remove('active');
    resultsScreen.classList.remove('active');

    if (screen === 'start') startScreen.classList.add('active');
    else if (screen === 'quiz') quizScreen.classList.add('active');
    else if (screen === 'results') resultsScreen.classList.add('active');
    document.body.classList.toggle('exam-active', screen === 'quiz');

}

difficultyBtns.forEach(button => {
    button.disabled = true;
    button.addEventListener('click', () => {
        if (!studentVerified) return;
        const difficulty = button.dataset.difficulty;
        if (!classMapping[difficulty] || difficulty !== selectedDifficulty) return;
    });
});

difficultyBtns.forEach(button => button.classList.remove('selected'));



function launchConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const confettiPieces = [];
    const colors = [
        '#4F46E5', // Indigo  
        '#ffd000', // Soft Blue  
        '#8B5CF6', // Purple  
        '#FFD700', // Gold  
        '#F9FAFB', // Soft White  
    ];
    for (let i = 0; i < 150; i++) {
        confettiPieces.push({
            x: Math.random() * canvas.width,  // random across top
            y: -20,                            // start above screen
            size: Math.random() * 8 + 4,
            color: colors[Math.floor(Math.random() * colors.length)],
            speedX: (Math.random() - 0.5) * 2,  // small side movement
            speedY: Math.random() * 3 + 2,     // falling speed
            gravity: 0.05,
            rotation: Math.random() * 360
        });
    }

    function update() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        confettiPieces.forEach((piece, index) => {
            piece.speedY += piece.gravity;
            piece.x += piece.speedX;
            piece.y += piece.speedY;
            piece.rotation += 5;

            ctx.save();
            ctx.translate(piece.x, piece.y);
            ctx.rotate(piece.rotation * Math.PI / 180);
            ctx.fillStyle = piece.color;
            ctx.beginPath();
            ctx.arc(0, 0, piece.size / 2, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();

            if (piece.y > canvas.height) {
                confettiPieces.splice(index, 1);
            }
        });

        if (confettiPieces.length > 0) {
            requestAnimationFrame(update);
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    }

    update();
}

const guidelineModal = document.getElementById('guidelineModal');
const confirmBtn = document.getElementById('confirmGuidelines');

confirmBtn.addEventListener('click', () => {
    guidelineModal.style.display = 'none';
});

const toggleReviewBtn = document.getElementById('toggleReviewBtn');
const quizReview = document.getElementById('quizReview');

toggleReviewBtn.addEventListener('click', () => {
    void toggleAnswerReview();
});

async function toggleAnswerReview() {
    if (!cbtSettings.allowAnswerReview || !examSubmitted) return;
    if (!quizReview.hidden) {
        quizReview.hidden = true;
        toggleReviewBtn.textContent = 'Review Answers';
        return;
    }

    toggleReviewBtn.disabled = true;
    toggleReviewBtn.textContent = 'Loading answers…';
    try {
        const review = completedAttemptStored
            ? await (await window.cbtFirebaseReady).getAttemptReview(currentStudentId, currentAttemptId)
            : buildAttemptReviewSnapshot();
        renderQuizReview(review);
        quizReview.hidden = false;
        toggleReviewBtn.textContent = 'Hide Answers';
        quizReview.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (error) {
        console.error('Unable to load the submitted answer review:', error);
        document.getElementById('saveStatus').textContent =
            `Unable to load answer review. ${error.message || 'Please try again later.'}`;
        toggleReviewBtn.textContent = 'Review Answers';
    } finally {
        toggleReviewBtn.disabled = false;
    }
}

function renderQuizReview(review) {
    const questions = Array.isArray(review.questions) ? review.questions : [];
    const answers = Array.isArray(review.answers) ? review.answers : [];
    const counts = { correct: 0, incorrect: 0, unanswered: 0 };
    quizReview.replaceChildren();

    questions.forEach((question, qIndex) => {
        const selected = answers[qIndex];
        const wasAnswered = selected !== null && selected !== undefined;
        if (!wasAnswered) counts.unanswered += 1;
        else if (selected === question.ans) counts.correct += 1;
        else counts.incorrect += 1;
    });

    const summary = document.createElement('p');
    summary.className = 'review-summary';
    summary.textContent = `Correct: ${counts.correct} · Incorrect: ${counts.incorrect} · Unanswered: ${counts.unanswered}`;
    quizReview.appendChild(summary);

    questions.forEach((question, qIndex) => {
        const questionWrapper = document.createElement('div');
        questionWrapper.className = 'review-question';

        const questionTitle = document.createElement('div');
        questionTitle.textContent = `${qIndex + 1}. ${question.q}`;
        questionTitle.className = 'review-question-title';
        questionWrapper.appendChild(questionTitle);

        const correct = question.ans;
        const wasAnswered = selected !== null && selected !== undefined;
        const statusText = wasAnswered && selected === correct ? 'Correct' : wasAnswered ? 'Incorrect' : 'Unanswered';
        questionWrapper.classList.add(wasAnswered ? (selected === correct ? 'review-correct' : 'review-incorrect') : 'review-unanswered');
        const statusBadge = document.createElement('div');
        statusBadge.className = `review-status ${wasAnswered && selected === correct ? 'correct' : wasAnswered ? 'incorrect' : 'unanswered'}`;
        statusBadge.textContent = statusText;
        questionWrapper.appendChild(statusBadge);

        const selectedText = document.createElement('p');
        selectedText.className = 'review-answer-summary';
        selectedText.textContent = `Your answer: ${wasAnswered ? `${String.fromCharCode(65 + selected)}. ${question.opts[selected]}` : 'Not answered'}`;
        questionWrapper.appendChild(selectedText);

        question.opts.forEach((option, oIndex) => {
            const optionDiv = document.createElement('div');
            const isCorrect = oIndex === correct;
            const isSelected = wasAnswered && oIndex === selected;
            optionDiv.className = `review-option${isCorrect ? ' correct' : ''}${isSelected && !isCorrect ? ' incorrect' : ''}`;
            const label = `${String.fromCharCode(65 + oIndex)}. ${option}`;
            optionDiv.textContent = `${label}${isSelected ? ' — Your answer' : ''}${isCorrect ? `${isSelected ? ' · ' : ' — '}Correct answer` : ''}`;

            questionWrapper.appendChild(optionDiv);
        });

        quizReview.appendChild(questionWrapper);
    });
}


function prevQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        displayQuestion();
        persistInProgressAttempt();
    }
}
