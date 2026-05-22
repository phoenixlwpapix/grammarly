import { Category } from "../types";

export const categories: Category[] = [
  {
    id: "verb-tenses",
    name: "Verb Tenses",
    nameZh: "动词时态",
    icon: "Clock",
    questions: [
      {
        id: "vs-1",
        question: "She ___ to school every day.",
        options: ["go", "goes", "going", "went"],
        correctIndex: 1,
        explanation: "Present Simple: Third person singular adds -s to the verb.",
        explanationZh: "一般现在时：第三人称单数动词加 -s。"
      },
      {
        id: "vs-2",
        question: "Look! The children ___ in the park.",
        options: ["play", "plays", "playing", "are playing"],
        correctIndex: 3,
        explanation: "Present Continuous: Use -ing form with 'look', 'now', etc.",
        explanationZh: "现在进行时：与 'look'、'now' 等词连用时用 -ing 形式。"
      },
      {
        id: "vs-3",
        question: "I ___ my homework last night.",
        options: ["finish", "finished", "finishing", "was finished"],
        correctIndex: 1,
        explanation: "Past Simple: Regular verbs add -ed.",
        explanationZh: "一般过去时：规则动词加 -ed。"
      },
      {
        id: "vs-4",
        question: "While I ___ TV, the phone rang.",
        options: ["watch", "watched", "was watching", "am watching"],
        correctIndex: 2,
        explanation: "Past Continuous: Used for ongoing action interrupted by another.",
        explanationZh: "过去进行时：用于表示被另一个动作打断的持续动作。"
      },
      {
        id: "vs-5",
        question: "We ___ already ___ our breakfast.",
        options: ["have / eat", "have / eaten", "had / eat", "has / eaten"],
        correctIndex: 1,
        explanation: "Present Perfect: Use 'have/has + past participle'.",
        explanationZh: "现在完成时：使用 'have/has + 过去分词'。"
      },
      {
        id: "vs-6",
        question: "I think it ___ rain tomorrow.",
        options: ["will", "is going", "going to", "rains"],
        correctIndex: 0,
        explanation: "Future Simple: Use 'will' for predictions based on opinions or beliefs.",
        explanationZh: "一般将来时：使用 'will' 表示基于观点或信念的预测。"
      },
      {
        id: "vs-7",
        question: "He ___ working here for five years.",
        options: ["is", "was", "has been", "have been"],
        correctIndex: 2,
        explanation: "Present Perfect Continuous: 'has been + -ing' for duration.",
        explanationZh: "现在完成进行时：'has been + -ing' 表示持续时间。"
      },
      {
        id: "vs-8",
        question: "What ___ you doing at 8 o'clock last night?",
        options: ["was", "were", "are", "do"],
        correctIndex: 1,
        explanation: "Past Continuous: 'were' is used with 'you' for past ongoing actions.",
        explanationZh: "过去进行时：'were' 与 'you' 连用表示过去正在进行的动作。"
      },
      {
        id: "vs-9",
        question: "I ___ to school by bus this morning because I woke up late.",
        options: ["went", "have gone", "go", "was going"],
        correctIndex: 0,
        explanation: "Past Simple: Used for a completed action at a specific time in the past ('this morning').",
        explanationZh: "一般过去时：用于过去特定时间（今天早上）已完成的动作。"
      },
      {
        id: "vs-10",
        question: "My father usually drives to work, but this week he ___ the bus.",
        options: ["takes", "is taking", "took", "has taken"],
        correctIndex: 1,
        explanation: "Present Continuous: Used for temporary situations or habits around the present ('this week').",
        explanationZh: "现在进行时：用于表示目前阶段临时性的情况或习惯（这星期）。"
      }
    ]
  },
  {
    id: "modal-verbs",
    name: "Modal Verbs",
    nameZh: "情态动词",
    icon: "Wand2",
    questions: [
      {
        id: "mv-1",
        question: "You ___ smoke in here. It's forbidden.",
        options: ["mustn't", "don't have to", "must", "can"],
        correctIndex: 0,
        explanation: "'Mustn't' means 'not allowed to'.",
        explanationZh: "'mustn't' 表示'不允许'。"
      },
      {
        id: "mv-2",
        question: "___ you speak French?",
        options: ["Can", "Must", "Should", "Would"],
        correctIndex: 0,
        explanation: "'Can' is used for ability.",
        explanationZh: "'can' 用于表示能力。"
      },
      {
        id: "mv-3",
        question: "You ___ see a doctor. You look sick.",
        options: ["must", "should", "can", "mustn't"],
        correctIndex: 1,
        explanation: "'Should' gives advice. 'Must' is stronger.",
        explanationZh: "'should' 给出建议，'must' 语气更强。"
      },
      {
        id: "mv-4",
        question: "I ___ go now. It's getting late.",
        options: ["must", "can", "could", "should"],
        correctIndex: 0,
        explanation: "'Must' expresses strong necessity.",
        explanationZh: "'must' 表示强烈的必要性。"
      },
      {
        id: "mv-5",
        question: "She ___ be at home. The lights are on.",
        options: ["must", "can't", "might not", "shouldn't"],
        correctIndex: 0,
        explanation: "'Must' expresses strong certainty.",
        explanationZh: "'must' 表示强烈的肯定推测。"
      },
      {
        id: "mv-6",
        question: "___ I borrow your pen, please?",
        options: ["Must", "Could", "Would", "Should"],
        correctIndex: 1,
        explanation: "'Could' is used for polite requests.",
        explanationZh: "'could' 用于礼貌的请求。"
      },
      {
        id: "mv-7",
        question: "Tomorrow is Sunday, so I ___ wake up early.",
        options: ["mustn't", "don't have to", "can't", "shouldn't"],
        correctIndex: 1,
        explanation: "'Don't have to' means it's not necessary.",
        explanationZh: "'don't have to' 表示没有必要（不必）。"
      },
      {
        id: "mv-8",
        question: "He ___ work on Sundays.",
        options: ["must", "has to", "can", "may"],
        correctIndex: 1,
        explanation: "'Has to' expresses external obligation.",
        explanationZh: "'has to' 表示外部义务。"
      },
      {
        id: "mv-9",
        question: "When she was only five, she ___ already play the piano beautifully.",
        options: ["can", "could", "must", "should"],
        correctIndex: 1,
        explanation: "'Could' is the past form of 'can', expressing ability in the past.",
        explanationZh: "'could' 是 'can' 的过去式，表示过去的能力。"
      },
      {
        id: "mv-10",
        question: "___ I use your phone? My battery is completely dead.",
        options: ["Must", "Should", "May", "Need"],
        correctIndex: 2,
        explanation: "'May' is used to ask for permission in a formal and polite way.",
        explanationZh: "'May' 用于以正式和礼貌的方式请求许可。"
      }
    ]
  },
  {
    id: "adjectives-adverbs",
    name: "Adjectives & Adverbs",
    nameZh: "形容词和副词",
    icon: "Sparkles",
    questions: [
      {
        id: "aa-1",
        question: "This book is ___ than that one.",
        options: ["interesting", "more interesting", "most interesting", "as interesting"],
        correctIndex: 1,
        explanation: "Comparative: Use 'more' for longer adjectives.",
        explanationZh: "比较级：较长的形容词使用 'more'。"
      },
      {
        id: "aa-2",
        question: "She is the ___ student in the class.",
        options: ["good", "better", "best", "most good"],
        correctIndex: 2,
        explanation: "Superlative: Use 'the best' for 'good'.",
        explanationZh: "最高级：'good' 使用 'the best'。"
      },
      {
        id: "aa-3",
        question: "He drove ___ than usual.",
        options: ["more careful", "more carefully", "carefuller", "carefulliest"],
        correctIndex: 1,
        explanation: "Adverb comparative: Use 'more carefully'.",
        explanationZh: "副词比较级：使用 'more carefully'。"
      },
      {
        id: "aa-4",
        question: "It's ___ day of the year.",
        options: ["the hot", "the hottest", "most hot", "more hot"],
        correctIndex: 1,
        explanation: "Superlative with 'the': Use 'the hottest'.",
        explanationZh: "最高级加 'the'：使用 'the hottest'。"
      },
      {
        id: "aa-5",
        question: "She speaks English very ___.",
        options: ["good", "well", "goodly", "gooder"],
        correctIndex: 1,
        explanation: "Adverb 'well' modifies verbs.",
        explanationZh: "副词 'well' 修饰动词。"
      },
      {
        id: "aa-6",
        question: "My brother is much ___ than me.",
        options: ["tall", "taller", "tallest", "more tall"],
        correctIndex: 1,
        explanation: "Comparative: Use '-er' for short adjectives.",
        explanationZh: "比较级：短形容词后加 '-er'。"
      },
      {
        id: "aa-7",
        question: "He ran ___ to win the race.",
        options: ["fast", "fastly", "fastest", "most fast"],
        correctIndex: 0,
        explanation: "'Fast' is both adjective and adverb.",
        explanationZh: "'fast' 既是形容词也是副词。"
      },
      {
        id: "aa-8",
        question: "This is ___ interesting book I've read.",
        options: ["more", "the more", "most", "the most"],
        correctIndex: 3,
        explanation: "Superlative: 'the most interesting'.",
        explanationZh: "最高级：'the most interesting'。"
      },
      {
        id: "aa-9",
        question: "This puzzle is not ___ I thought it would be.",
        options: ["as easy as", "easier than", "so easy than", "as easier as"],
        correctIndex: 0,
        explanation: "Use 'as + adjective + as' to show comparison of equality (or inequality with 'not').",
        explanationZh: "使用 'as + 形容词原级 + as' 结构表示同等程度的比较（否定句中表示不同等）。"
      },
      {
        id: "aa-10",
        question: "He worked very ___ to pass his final exams.",
        options: ["hard", "hardly", "harder", "hardest"],
        correctIndex: 0,
        explanation: "'Hard' is an irregular adverb meaning 'with a lot of effort'. 'Hardly' means 'almost not'.",
        explanationZh: "'hard' 是不规则副词，表示“努力地、艰苦地”。而 'hardly' 意为“几乎不”。"
      }
    ]
  },
  {
    id: "prepositions",
    name: "Prepositions",
    nameZh: "介词",
    icon: "MapPin",
    questions: [
      {
        id: "pr-1",
        question: "I'll see you ___ Friday.",
        options: ["in", "on", "at", "by"],
        correctIndex: 1,
        explanation: "'On' is used with days of the week.",
        explanationZh: "'on' 用于星期几。"
      },
      {
        id: "pr-2",
        question: "My birthday is ___ August.",
        options: ["in", "on", "at", "to"],
        correctIndex: 0,
        explanation: "'In' is used with months.",
        explanationZh: "'in' 用于月份。"
      },
      {
        id: "pr-3",
        question: "We're going ___ London next week.",
        options: ["to", "in", "at", "on"],
        correctIndex: 0,
        explanation: "'To' indicates direction/movement.",
        explanationZh: "'to' 表示方向/移动。"
      },
      {
        id: "pr-4",
        question: "She arrived ___ 3 o'clock.",
        options: ["in", "on", "at", "for"],
        correctIndex: 2,
        explanation: "'At' is used with specific times.",
        explanationZh: "'at' 用于具体时间。"
      },
      {
        id: "pr-5",
        question: "I live ___ a small town.",
        options: ["in", "on", "at", "to"],
        correctIndex: 0,
        explanation: "'In' is used with towns and cities.",
        explanationZh: "'in' 用于城镇和城市。"
      },
      {
        id: "pr-6",
        question: "The cat jumped ___ the table.",
        options: ["on", "in", "onto", "to"],
        correctIndex: 2,
        explanation: "'Onto' shows movement to a surface.",
        explanationZh: "'onto' 表示移动到某个表面。"
      },
      {
        id: "pr-7",
        question: "He's been here ___ Monday.",
        options: ["since", "for", "during", "by"],
        correctIndex: 0,
        explanation: "'Since' is used with a starting point.",
        explanationZh: "'since' 用于起始点。"
      },
      {
        id: "pr-8",
        question: "I'll finish this ___ tomorrow.",
        options: ["in", "on", "at", "by"],
        correctIndex: 3,
        explanation: "'By' means 'not later than'.",
        explanationZh: "'by' 意为'不晚于'。"
      },
      {
        id: "pr-9",
        question: "The plane flew high ___ the clouds.",
        options: ["above", "on", "under", "in"],
        correctIndex: 0,
        explanation: "'Above' is used when something is at a higher level than another thing.",
        explanationZh: "'above' 表示在某物上方（不接触），处于较高位置。"
      },
      {
        id: "pr-10",
        question: "Are you interested ___ joining the school football team?",
        options: ["in", "on", "at", "with"],
        correctIndex: 0,
        explanation: "The adjective 'interested' is followed by the preposition 'in'.",
        explanationZh: "形容词 'interested'（感兴趣的）固定搭配介词 'in'。"
      }
    ]
  },
  {
    id: "articles-determiners",
    name: "Articles & Determiners",
    nameZh: "冠词和限定词",
    icon: "FileText",
    questions: [
      {
        id: "ad-1",
        question: "I need ___ umbrella. It's raining.",
        options: ["a", "an", "the", "some"],
        correctIndex: 1,
        explanation: "'An' before vowel sounds.",
        explanationZh: "元音前用 'an'。"
      },
      {
        id: "ad-2",
        question: "___ sun is very bright today.",
        options: ["A", "An", "The", "No article"],
        correctIndex: 2,
        explanation: "'The' is used with unique things.",
        explanationZh: "'the' 用于独一无二的事物。"
      },
      {
        id: "ad-3",
        question: "Would you like ___ water?",
        options: ["a", "an", "the", "some"],
        correctIndex: 3,
        explanation: "'Some' is used with uncountable nouns in questions.",
        explanationZh: "'some' 用于疑问句中的不可数名词。"
      },
      {
        id: "ad-4",
        question: "There aren't ___ books on the shelf.",
        options: ["a", "an", "some", "any"],
        correctIndex: 3,
        explanation: "'Any' is used in negative sentences.",
        explanationZh: "'any' 用于否定句。"
      },
      {
        id: "ad-5",
        question: "How ___ money do you have?",
        options: ["much", "many", "a lot", "lots"],
        correctIndex: 0,
        explanation: "'Much' is used with uncountable nouns.",
        explanationZh: "'much' 用于不可数名词。"
      },
      {
        id: "ad-6",
        question: "I don't have ___ friends in this city.",
        options: ["much", "many", "some", "a"],
        correctIndex: 1,
        explanation: "'Many' is used with countable nouns in negative sentences.",
        explanationZh: "在否定句中，可数名词复数前用 'many'。"
      },
      {
        id: "ad-7",
        question: "I haven't got ___ time.",
        options: ["many", "much", "a lot", "few"],
        correctIndex: 1,
        explanation: "'Much' is used with uncountable nouns.",
        explanationZh: "'much' 用于不可数名词。"
      },
      {
        id: "ad-8",
        question: "She's got ___ friends.",
        options: ["much", "many", "a lot", "few"],
        correctIndex: 1,
        explanation: "'Many' is used with plural countable nouns.",
        explanationZh: "'many' 用于复数可数名词。"
      },
      {
        id: "ad-9",
        question: "My uncle is a pilot, so he travels around ___ world.",
        options: ["a", "an", "the", "/"],
        correctIndex: 2,
        explanation: "'The' is used before unique geographical terms like 'the world'.",
        explanationZh: "在指代独一无二的事物如 'the world'（世界）前，要使用定冠词 'the'。"
      },
      {
        id: "ad-10",
        question: "It is ___ honor to meet you, Mr. Green.",
        options: ["a", "an", "the", "/"],
        correctIndex: 1,
        explanation: "'Honor' starts with a silent 'h', so it has a vowel sound at the beginning. Use 'an'.",
        explanationZh: "'honor'（荣誉）以不发音的 'h' 开头，首个音素是元音，因此用不定冠词 'an'。"
      }
    ]
  },
  {
    id: "pronouns",
    name: "Pronouns",
    nameZh: "代词",
    icon: "User",
    questions: [
      {
        id: "prn-1",
        question: "___ is my brother. His name is John.",
        options: ["He", "She", "They", "It"],
        correctIndex: 0,
        explanation: "Personal pronoun 'He' for males.",
        explanationZh: "男性用代词 'He'。"
      },
      {
        id: "prn-2",
        question: "This is my house. ___ is very big.",
        options: ["It", "He", "She", "They"],
        correctIndex: 0,
        explanation: "'It' refers to things and animals.",
        explanationZh: "'it' 指代事物和动物。"
      },
      {
        id: "prn-3",
        question: "Is this ___ book?",
        options: ["you", "your", "yours", "yourself"],
        correctIndex: 1,
        explanation: "'Your' is a possessive adjective.",
        explanationZh: "'your' 是所有格形容词。"
      },
      {
        id: "prn-4",
        question: "The book is ___. Give it to ___.",
        options: ["mine / me", "my / me", "mine / I", "my / I"],
        correctIndex: 0,
        explanation: "'Mine' is possessive pronoun; 'me' is object.",
        explanationZh: "'mine' 是所有格代词，'me' 是宾语。"
      },
      {
        id: "prn-5",
        question: "She hurt ___ while skiing.",
        options: ["her", "herself", "hers", "herselfs"],
        correctIndex: 1,
        explanation: "Reflexive pronoun 'herself'.",
        explanationZh: "反身代词 'herself'。"
      },
      {
        id: "prn-6",
        question: "The person ___ called me is my teacher.",
        options: ["who", "which", "what", "whose"],
        correctIndex: 0,
        explanation: "'Who' introduces relative clauses for people.",
        explanationZh: "'who' 引导人的定语从句。"
      },
      {
        id: "prn-7",
        question: "I did it ___.",
        options: ["myself", "me", "my", "mine"],
        correctIndex: 0,
        explanation: "Reflexive pronoun 'myself'.",
        explanationZh: "反身代词 'myself'。"
      },
      {
        id: "prn-8",
        question: "The bag ___ is on the table is mine.",
        options: ["who", "which", "whom", "whose"],
        correctIndex: 1,
        explanation: "'Which' is used for things.",
        explanationZh: "'which' 用于指代事物。"
      },
      {
        id: "prn-9",
        question: "I am so hungry, but there is ___ in the fridge.",
        options: ["something", "anything", "nothing", "everything"],
        correctIndex: 2,
        explanation: "Use 'nothing' to mean 'not anything' in an affirmative sentence structure to express absence.",
        explanationZh: "在肯定结构句中，用 'nothing' 表示“没有任何东西”。"
      },
      {
        id: "prn-10",
        question: "These aren't my shoes. Are they ___?",
        options: ["your", "yours", "you", "yourself"],
        correctIndex: 1,
        explanation: "'Yours' is a possessive pronoun used to replace 'your shoes' and stand alone.",
        explanationZh: "'yours' 是名词性物主代词，代替 'your shoes'，在句中独立作宾语。"
      }
    ]
  },
  {
    id: "conjunctions",
    name: "Conjunctions & Connectors",
    nameZh: "连词和连接词",
    icon: "Link",
    questions: [
      {
        id: "cnj-1",
        question: "I wanted to go, ___ I was too tired.",
        options: ["but", "so", "because", "although"],
        correctIndex: 0,
        explanation: "'But' shows contrast.",
        explanationZh: "'but' 表示转折。"
      },
      {
        id: "cnj-2",
        question: "She stayed home ___ she was feeling sick.",
        options: ["so", "because", "although", "but"],
        correctIndex: 1,
        explanation: "'Because' gives the reason.",
        explanationZh: "'because' 给出原因。"
      },
      {
        id: "cnj-3",
        question: "___ it was raining, we decided to stay inside.",
        options: ["Because", "So", "Although", "But"],
        correctIndex: 0,
        explanation: "'Because' gives the reason.",
        explanationZh: "'because' 给出原因。"
      },
      {
        id: "cnj-4",
        question: "We can go to the beach ___ to the park.",
        options: ["but", "or", "so", "because"],
        correctIndex: 1,
        explanation: "'Or' presents alternatives.",
        explanationZh: "'or' 提出选择。"
      },
      {
        id: "cnj-5",
        question: "Study hard ___ you'll pass the exam.",
        options: ["and", "or", "so", "because"],
        correctIndex: 0,
        explanation: "'And' connects two related actions.",
        explanationZh: "'and' 连接两个相关动作。"
      },
      {
        id: "cnj-6",
        question: "I was tired, ___ I went to bed early.",
        options: ["but", "because", "so", "although"],
        correctIndex: 2,
        explanation: "'So' shows result.",
        explanationZh: "'so' 表示结果。"
      },
      {
        id: "cnj-7",
        question: "Neither the students ___ the teacher was happy.",
        options: ["and", "or", "nor", "but"],
        correctIndex: 2,
        explanation: "'Neither...nor' is a correlative conjunction.",
        explanationZh: "'Neither...nor' 结构表示'既不……也不'。"
      },
      {
        id: "cnj-8",
        question: "Either you come with us ___ you stay here.",
        options: ["and", "or", "but", "so"],
        correctIndex: 1,
        explanation: "'Either...or' presents choices.",
        explanationZh: "'Either...or' 提出选择。"
      },
      {
        id: "cnj-9",
        question: "___ she was extremely tired after the long journey, she still helped her mother clean the kitchen.",
        options: ["Although", "Because", "So", "However"],
        correctIndex: 0,
        explanation: "'Although' is a subordinating conjunction used to introduce a statement that makes the main statement contrast or seem surprising.",
        explanationZh: "'Although'（尽管/虽然）是一个从属连词，用来引导让步状语从句，表示与主句情况相反或令人吃惊的对比。"
      },
      {
        id: "cnj-10",
        question: "She bought a dictionary ___ she could look up new words easily.",
        options: ["so that", "because of", "although", "but"],
        correctIndex: 0,
        explanation: "'So that' is used as a conjunction to introduce a clause expressing purpose.",
        explanationZh: "'so that'（以便/为了）用作连词引导目的状语从句，表达做某事的目的。"
      }
    ]
  },
  {
    id: "question-forms",
    name: "Question Forms",
    nameZh: "疑问形式",
    icon: "HelpCircle",
    questions: [
      {
        id: "qf-1",
        question: "___ do you live?",
        options: ["What", "Where", "When", "Who"],
        correctIndex: 1,
        explanation: "'Where' asks about place/location.",
        explanationZh: "'Where' 询问地点/位置。"
      },
      {
        id: "qf-2",
        question: "___ is your name?",
        options: ["What", "Who", "Which", "Where"],
        correctIndex: 0,
        explanation: "'What' asks for specific information.",
        explanationZh: "'What' 询问具体信息。"
      },
      {
        id: "qf-3",
        question: "___ time is it now?",
        options: ["What", "When", "How", "Which"],
        correctIndex: 0,
        explanation: "'What time' asks for specific time.",
        explanationZh: "'What time' 询问具体时间。"
      },
      {
        id: "qf-4",
        question: "You like coffee, ___ you?",
        options: ["do", "don't", "are", "aren't"],
        correctIndex: 0,
        explanation: "Tag question: positive statement, negative tag.",
        explanationZh: "反义疑问句：肯定陈述，否定尾句。"
      },
      {
        id: "qf-5",
        question: "She isn't coming, ___?",
        options: ["is she", "isn't she", "does she", "doesn't she"],
        correctIndex: 0,
        explanation: "Tag question: negative statement, positive tag.",
        explanationZh: "反义疑问句：否定陈述，肯定尾句。"
      },
      {
        id: "qf-6",
        question: "___ did you buy for your birthday?",
        options: ["What", "Which", "Who", "Whom"],
        correctIndex: 0,
        explanation: "'What' asks about things.",
        explanationZh: "'What' 询问事物。"
      },
      {
        id: "qf-7",
        question: "___ is the nearest hospital?",
        options: ["What", "Which", "Where", "How"],
        correctIndex: 2,
        explanation: "'Where' asks for location.",
        explanationZh: "'Where' 询问位置。"
      },
      {
        id: "qf-8",
        question: "They can swim, ___ they?",
        options: ["can", "can't", "could", "couldn't"],
        correctIndex: 1,
        explanation: "Tag question uses auxiliary + not.",
        explanationZh: "反义疑问句使用助动词 + not。"
      },
      {
        id: "qf-9",
        question: "___ does it take to get to the airport by train?",
        options: ["How long", "How much", "How far", "How often"],
        correctIndex: 0,
        explanation: "'How long' asks about the duration of time.",
        explanationZh: "“How long”用于询问时间长短或持续多久。"
      },
      {
        id: "qf-10",
        question: "___ book is this on the floor? Is it yours?",
        options: ["Who", "Whose", "Which", "What"],
        correctIndex: 1,
        explanation: "'Whose' is used to ask about possession or ownership.",
        explanationZh: "“Whose”用来提问所属关系或所有权（“谁的”）。"
      }
    ]
  },
  {
    id: "passive-voice",
    name: "Passive Voice",
    nameZh: "被动语态",
    icon: "Undo2",
    questions: [
      {
        id: "pv-1",
        question: "The letter ___ yesterday.",
        options: ["wrote", "was written", "written", "is writing"],
        correctIndex: 1,
        explanation: "Past simple passive: was/were + past participle.",
        explanationZh: "一般过去时被动：was/were + 过去分词。"
      },
      {
        id: "pv-2",
        question: "The house ___ every year.",
        options: ["paints", "painted", "is painted", "was painted"],
        correctIndex: 2,
        explanation: "Present simple passive: is/are + past participle.",
        explanationZh: "一般现在时被动：is/are + 过去分词。"
      },
      {
        id: "pv-3",
        question: "The food ___ by my mother.",
        options: ["cook", "cooks", "is cooked", "cooking"],
        correctIndex: 2,
        explanation: "Present simple passive.",
        explanationZh: "一般现在时被动。"
      },
      {
        id: "pv-4",
        question: "The flowers ___ yesterday.",
        options: ["watered", "were watered", "is watered", "watering"],
        correctIndex: 1,
        explanation: "Past simple passive.",
        explanationZh: "一般过去时被动。"
      },
      {
        id: "pv-5",
        question: "This machine ___ in Germany.",
        options: ["made", "is made", "makes", "is making"],
        correctIndex: 1,
        explanation: "Present simple passive: is/are + past participle.",
        explanationZh: "一般现在时被动：is/are + 过去分词。"
      },
      {
        id: "pv-6",
        question: "Many languages ___ in this country.",
        options: ["speak", "speaks", "are spoken", "spoke"],
        correctIndex: 2,
        explanation: "Present simple passive.",
        explanationZh: "一般现在时被动。"
      },
      {
        id: "pv-7",
        question: "The movie ___ by Steven Spielberg in 1993.",
        options: ["directs", "directed", "was directed", "is directing"],
        correctIndex: 2,
        explanation: "Simple past passive: was/were + past participle.",
        explanationZh: "一般过去时被动：was/were + 过去分词。"
      },
      {
        id: "pv-8",
        question: "A new school ___ in our town next year.",
        options: ["will build", "is built", "will be built", "builds"],
        correctIndex: 2,
        explanation: "Future simple passive: will be + past participle.",
        explanationZh: "一般将来时被动：will be + 过去分词。"
      },
      {
        id: "pv-9",
        question: "The bridge ___ rebuilt at the moment, so we have to take another road.",
        options: ["is being", "is", "was", "will be"],
        correctIndex: 0,
        explanation: "Present Continuous Passive: 'is/are + being + past participle' for actions happening right now.",
        explanationZh: "现在进行时被动语态：'is/are + being + 过去分词'，表示此时此刻正在被进行的动作。"
      },
      {
        id: "pv-10",
        question: "All homework ___ handed in before Friday afternoon.",
        options: ["must be", "must", "is being", "will build"],
        correctIndex: 0,
        explanation: "Modal verb passive: 'modal verb + be + past participle'.",
        explanationZh: "情态动词的被动语态：'情态动词 + be + 过去分词'。"
      }
    ]
  },
  {
    id: "conditionals",
    name: "Conditionals",
    nameZh: "条件句",
    icon: "GitBranch",
    questions: [
      {
        id: "cond-1",
        question: "If it ___ tomorrow, we'll stay home.",
        options: ["rains", "rain", "rained", "will rain"],
        correctIndex: 0,
        explanation: "First conditional: present simple in the if-clause.",
        explanationZh: "第一条件句：if从句用一般现在时。"
      },
      {
        id: "cond-2",
        question: "If I ___ rich, I'd buy a yacht.",
        options: ["am", "was", "were", "be"],
        correctIndex: 2,
        explanation: "Second conditional: 'were' for all subjects.",
        explanationZh: "第二条件句：所有主语用 'were'。"
      },
      {
        id: "cond-3",
        question: "If you ___ water, it evaporates.",
        options: ["heat", "heated", "will heat", "are heating"],
        correctIndex: 0,
        explanation: "Zero conditional: general truths.",
        explanationZh: "零条件句：一般事实。"
      },
      {
        id: "cond-4",
        question: "If I had known, I ___ come.",
        options: ["would", "would have", "will", "can"],
        correctIndex: 1,
        explanation: "Third conditional: would have + past participle.",
        explanationZh: "第三条件句：would have + 过去分词。"
      },
      {
        id: "cond-5",
        question: "If she ___ hurry up, she will miss the bus.",
        options: ["don't", "doesn't", "won't", "didn't"],
        correctIndex: 1,
        explanation: "First conditional: present simple negative in the if-clause.",
        explanationZh: "第一条件句：if从句用一般现在时的否定式。"
      },
      {
        id: "cond-6",
        question: "What ___ if you won the lottery?",
        options: ["would you do", "will you do", "do you do", "did you do"],
        correctIndex: 0,
        explanation: "Second conditional with 'what'.",
        explanationZh: "第二条件句与 'what' 连用。"
      },
      {
        id: "cond-7",
        question: "If you mix red and yellow, you ___ orange.",
        options: ["got", "get", "will get", "would get"],
        correctIndex: 1,
        explanation: "Zero conditional: general truths or facts.",
        explanationZh: "零条件句：表示客观真理或事实。"
      },
      {
        id: "cond-8",
        question: "Unless you ___ harder, you'll fail.",
        options: ["work", "worked", "will work", "works"],
        correctIndex: 0,
        explanation: "'Unless' means 'if not' - use present simple.",
        explanationZh: "'Unless' 意为'如果不'，用一般现在时。"
      },
      {
        id: "cond-9",
        question: "If you feel sick, you ___ stay in bed and rest.",
        options: ["should", "would", "will have", "would have"],
        correctIndex: 0,
        explanation: "In conditionals, modal verbs like 'should' or 'can' can replace 'will' in the main clause to give advice.",
        explanationZh: "在条件句中，主句可以使用 'should' 或 'can' 等情态动词来代替 'will' 以提出建议或表示能力。"
      },
      {
        id: "cond-10",
        question: "If we had left earlier, we ___ the train.",
        options: ["wouldn't have missed", "won't miss", "wouldn't miss", "didn't miss"],
        correctIndex: 0,
        explanation: "Third conditional refers to an imaginary past: 'If + past perfect, would have + past participle'.",
        explanationZh: "第三条件句表示对过去情况的虚拟：“If + 过去完成时，would have + 过去分词”。"
      }
    ]
  },
  {
    id: "gerunds-infinitives",
    name: "Gerunds & Infinitives",
    nameZh: "动名词和不定式",
    icon: "Infinity",
    questions: [
      {
        id: "gi-1",
        question: "I enjoy ___ swimming.",
        options: ["to go", "going", "goes", "went"],
        correctIndex: 1,
        explanation: "Gerund after 'enjoy'.",
        explanationZh: "'enjoy' 后接动名词。"
      },
      {
        id: "gi-2",
        question: "She wants ___ a doctor.",
        options: ["to be", "being", "be", "was"],
        correctIndex: 0,
        explanation: "Infinitive after 'want'.",
        explanationZh: "'want' 后接不定式。"
      },
      {
        id: "gi-3",
        question: "I hate ___ on public transport.",
        options: ["to travel", "traveling", "travel", "travels"],
        correctIndex: 1,
        explanation: "Gerund after 'hate'.",
        explanationZh: "'hate' 后接动名词。"
      },
      {
        id: "gi-4",
        question: "He decided ___ the job.",
        options: ["to take", "taking", "take", "takes"],
        correctIndex: 0,
        explanation: "Infinitive after 'decide'.",
        explanationZh: "'decide' 后接不定式。"
      },
      {
        id: "gi-5",
        question: "I look forward to ___ from you.",
        options: ["hear", "heard", "hearing", "hears"],
        correctIndex: 2,
        explanation: "Gerund after 'look forward to'.",
        explanationZh: "'look forward to' 后接动名词。"
      },
      {
        id: "gi-6",
        question: "She suggested ___ to the cinema.",
        options: ["go", "going", "to go", "goes"],
        correctIndex: 1,
        explanation: "Gerund after 'suggest'.",
        explanationZh: "'suggest' 后接动名词。"
      },
      {
        id: "gi-7",
        question: "It's difficult ___ languages.",
        options: ["learn", "learns", "learning", "to learn"],
        correctIndex: 3,
        explanation: "Infinitive after 'it's difficult'.",
        explanationZh: "'it's difficult' 后接不定式。"
      },
      {
        id: "gi-8",
        question: "I can't afford ___ a new car.",
        options: ["buy", "buying", "to buy", "bought"],
        correctIndex: 2,
        explanation: "Infinitive after 'can't afford'.",
        explanationZh: "'can't afford' 后接不定式。"
      },
      {
        id: "gi-9",
        question: "He was very tired, so he stopped ___ some water.",
        options: ["to drink", "drinking", "drink", "drank"],
        correctIndex: 0,
        explanation: "'Stop to do' means to interrupt an activity to start doing something else. 'Stop doing' means to cease an action.",
        explanationZh: "“stop to do”表示停下手头的事去做另一件事；“stop doing”表示停止正在做的某个动作。"
      },
      {
        id: "gi-10",
        question: "Please remember ___ the window when you leave.",
        options: ["to close", "closing", "close", "closed"],
        correctIndex: 0,
        explanation: "'Remember to do' means to not forget to perform a future action. 'Remember doing' refers to recalling a past action.",
        explanationZh: "“remember to do”表示记住要做某事（还没做）；“remember doing”表示记得做过某事（已做）。"
      }
    ]
  },
  {
    id: "countable-uncountable",
    name: "Countable & Uncountable Nouns",
    nameZh: "可数与不可数名词",
    icon: "Boxes",
    questions: [
      {
        id: "cu-1",
        question: "How ___ water do you need?",
        options: ["many", "much", "few", "little"],
        correctIndex: 1,
        explanation: "'Much' with uncountable nouns.",
        explanationZh: "'much' 用于不可数名词。"
      },
      {
        id: "cu-2",
        question: "How ___ apples do we have left?",
        options: ["much", "many", "few", "little"],
        correctIndex: 1,
        explanation: "'Many' is used with countable nouns in questions.",
        explanationZh: "'many' 用于疑问句中的可数名词。"
      },
      {
        id: "cu-3",
        question: "There's ___ milk in the fridge.",
        options: ["a", "an", "some", "any"],
        correctIndex: 2,
        explanation: "'Some' with uncountable nouns in statements.",
        explanationZh: "'some' 用于陈述句中的不可数名词。"
      },
      {
        id: "cu-4",
        question: "Are there ___ apples?",
        options: ["some", "any", "much", "a"],
        correctIndex: 1,
        explanation: "'Any' in questions.",
        explanationZh: "'any' 用于疑问句。"
      },
      {
        id: "cu-5",
        question: "I don't have ___ money with me.",
        options: ["many", "much", "few", "a lot"],
        correctIndex: 1,
        explanation: "'Much' is used with uncountable nouns, usually in negative clauses.",
        explanationZh: "在否定句中，不可数名词前通常用 'much'。"
      },
      {
        id: "cu-6",
        question: "There is very ___ time left, we must hurry!",
        options: ["few", "little", "much", "many"],
        correctIndex: 1,
        explanation: "'Little' is used with uncountable nouns to mean 'not much'.",
        explanationZh: "'little' 修饰不可数名词，意为'很少'（几乎没有）。"
      },
      {
        id: "cu-7",
        question: "I need ___ information about the course.",
        options: ["a", "an", "some", "many"],
        correctIndex: 2,
        explanation: "'Information' is uncountable, use 'some'.",
        explanationZh: "'information' 是不可数名词，用 'some'。"
      },
      {
        id: "cu-8",
        question: "She gave me ___ advice on my problem.",
        options: ["an", "a", "some", "many"],
        correctIndex: 2,
        explanation: "'Advice' is uncountable.",
        explanationZh: "'advice' 是不可数名词。"
      },
      {
        id: "cu-9",
        question: "Could you give me ___ advice about learning English?",
        options: ["a piece of", "an", "many", "few"],
        correctIndex: 0,
        explanation: "'Advice' is uncountable; we can use 'a piece of' to count it.",
        explanationZh: "'advice' 是不可数名词，我们可以使用 'a piece of'（一条/个建议）来表示数量。"
      },
      {
        id: "cu-10",
        question: "There isn't ___ luggage in the car, so we have plenty of room.",
        options: ["much", "many", "few", "a"],
        correctIndex: 0,
        explanation: "'Luggage' is an uncountable noun, so 'much' is used in negative sentences.",
        explanationZh: "'luggage'（行李）是不可数名词，因此在否定句中修饰它要用 'much'。"
      }
    ]
  },
  {
    id: "subject-verb-agreement",
    name: "Subject-Verb Agreement",
    nameZh: "主谓一致",
    icon: "Scale",
    questions: [
      {
        id: "sva-1",
        question: "Each of the students ___ given a new textbook yesterday.",
        options: ["is", "are", "was", "were"],
        correctIndex: 2,
        explanation: "'Each of + plural noun' takes a singular verb. Since it was 'yesterday', we use 'was'.",
        explanationZh: "“Each of + 复数名词”作主语时，谓语动词用单数。因为时间是“yesterday”，所以用过去式“was”。"
      },
      {
        id: "sva-2",
        question: "Either my sister or my parents ___ going to buy the tickets.",
        options: ["is", "are", "am", "be"],
        correctIndex: 1,
        explanation: "In 'either... or...' structures, the verb agrees with the closer subject ('parents' is plural, so 'are').",
        explanationZh: "在“either... or...”结构中，谓语动词的单复数采取“就近原则”（'parents'是复数，所以用'are'）。"
      },
      {
        id: "sva-3",
        question: "The number of books in the library ___ increasing rapidly.",
        options: ["is", "are", "am", "be"],
        correctIndex: 0,
        explanation: "'The number of + plural noun' means 'the total count' and is singular.",
        explanationZh: "“The number of + 复数名词”表示“……的数量”，谓语动词用单数。"
      },
      {
        id: "sva-4",
        question: "A number of students ___ waiting outside the classroom.",
        options: ["is", "are", "was", "has"],
        correctIndex: 1,
        explanation: "'A number of + plural noun' means 'many/several' and takes a plural verb.",
        explanationZh: "“A number of + 复数名词”意为“许多……”，谓语动词用复数。"
      },
      {
        id: "sva-5",
        question: "Bread and butter ___ my favorite breakfast.",
        options: ["is", "are", "were", "being"],
        correctIndex: 0,
        explanation: "When two nouns refer to a single compound thing (like 'bread and butter' as a food item), it takes a singular verb.",
        explanationZh: "当两个名词连接表示一个单一概念（如指代一种食物“黄油面包”）时，谓语动词用单数。"
      },
      {
        id: "sva-6",
        question: "Neither of the answers ___ correct.",
        options: ["is", "are", "were", "been"],
        correctIndex: 0,
        explanation: "'Neither of' takes a singular verb in standard grammar.",
        explanationZh: "“Neither of”后面接复数名词或代词作主语时，谓语动词在标准语法中用单数。"
      },
      {
        id: "sva-7",
        question: "Ten dollars ___ too expensive for this small toy.",
        options: ["is", "are", "were", "be"],
        correctIndex: 0,
        explanation: "Expressions of money, time, distance, or weight are usually treated as singular.",
        explanationZh: "表示金钱、时间、距离或重量的度量衡词组作主语时，通常视为一个整体，谓语动词用单数。"
      },
      {
        id: "sva-8",
        question: "The teacher, along with her students, ___ visiting the museum today.",
        options: ["is", "are", "were", "be"],
        correctIndex: 0,
        explanation: "Phrases like 'along with', 'together with', 'as well as' do not change the number of the subject ('The teacher' is singular).",
        explanationZh: "当主语后面接有“along with”、“together with”、“as well as”等介词短语时，谓语动词的单复数不受其影响，只与前面的主语（单数'The teacher'）保持一致。"
      },
      {
        id: "sva-9",
        question: "Neither the teacher nor the student ___ present at the meeting.",
        options: ["was", "were", "are", "be"],
        correctIndex: 0,
        explanation: "If both subjects connected by 'neither...nor' are singular, the verb must be singular.",
        explanationZh: "用 “neither...nor” 连接的两个主语如果都是单数，谓语动词应该用单数形式。"
      },
      {
        id: "sva-10",
        question: "The news about the championship ___ very exciting.",
        options: ["is", "are", "were", "be"],
        correctIndex: 0,
        explanation: "Nouns like 'news' look plural but are uncountable and take a singular verb.",
        explanationZh: "像 'news'（新闻）这样的名词虽然以 s 结尾，但它是不可数名词，谓语动词用单数。"
      }
    ]
  },
  {
    id: "relative-clauses",
    name: "Relative Clauses",
    nameZh: "定语从句",
    icon: "Workflow",
    questions: [
      {
        id: "rc-1",
        question: "The boy ___ is standing over there is my cousin.",
        options: ["which", "whom", "who", "whose"],
        correctIndex: 2,
        explanation: "Use 'who' as the subject pronoun for people.",
        explanationZh: "指代人且在定语从句中作主语，使用关系代词 'who'。"
      },
      {
        id: "rc-2",
        question: "This is the book ___ I bought yesterday.",
        options: ["who", "which", "whose", "whom"],
        correctIndex: 1,
        explanation: "Use 'which' or 'that' for things.",
        explanationZh: "指代物且在定语从句中作宾语，使用关系代词 'which'（也可以用 that）。"
      },
      {
        id: "rc-3",
        question: "The girl ___ father is a doctor won the competition.",
        options: ["who", "whom", "whose", "which"],
        correctIndex: 2,
        explanation: "Use 'whose' to show possession ('her father').",
        explanationZh: "表示所属关系（“她的父亲”），关系代词是 'whose'。"
      },
      {
        id: "rc-4",
        question: "That is the hotel ___ we stayed last summer.",
        options: ["which", "where", "that", "when"],
        correctIndex: 1,
        explanation: "Use 'where' to refer to a place in which something happens.",
        explanationZh: "指代地点，在从句中作地点状语（“我们在那儿住”），关系副词是 'where'。"
      },
      {
        id: "rc-5",
        question: "Do you remember the day ___ we first met?",
        options: ["where", "when", "which", "why"],
        correctIndex: 1,
        explanation: "Use 'when' to refer to a time.",
        explanationZh: "指代时间，在从句中作时间状语（“我们在那天相遇”），关系副词是 'when'。"
      },
      {
        id: "rc-6",
        question: "The computer ___ I bought last week is very fast.",
        options: ["who", "that", "whose", "whom"],
        correctIndex: 1,
        explanation: "Use 'that' (or 'which') to refer to things.",
        explanationZh: "指代物，且在限制性定语从句中作宾语，关系代词是 'that'（或 which）。"
      },
      {
        id: "rc-7",
        question: "He is the man ___ I talked about.",
        options: ["which", "whom", "whose", "where"],
        correctIndex: 1,
        explanation: "'Whom' is used as the object of a preposition ('about whom') or verb, though 'who' or 'that' is also common. Here 'whom' is the correct formal choice.",
        explanationZh: "指代人且在定语从句中作介词的宾语，正式语境下关系代词是 'whom'。"
      },
      {
        id: "rc-8",
        question: "This is the reason ___ she was late.",
        options: ["which", "when", "where", "why"],
        correctIndex: 3,
        explanation: "Use 'why' after the noun 'reason' to express cause.",
        explanationZh: "先行词是 'reason' 且在从句中作原因状语，使用关系副词 'why'。"
      },
      {
        id: "rc-9",
        question: "This is the school in ___ my father studied many years ago.",
        options: ["which", "that", "where", "whom"],
        correctIndex: 0,
        explanation: "After a preposition, use 'which' for things (and 'whom' for people). 'That' cannot be used directly after a preposition.",
        explanationZh: "在介词后面，指代物时使用 'which'（指代人时用 whom），不能直接使用 'that'。"
      },
      {
        id: "rc-10",
        question: "My sister, ___ lives in London, is coming to visit us next week.",
        options: ["who", "that", "which", "whom"],
        correctIndex: 0,
        explanation: "In non-restrictive relative clauses (separated by commas), 'that' cannot be used. We must use 'who' for people.",
        explanationZh: "非限制性定语从句中（用逗号隔开），不能使用 'that'，指代人时必须使用 'who'。"
      }
    ]
  },
  {
    id: "subjunctive",
    name: "Subjunctive Mood",
    nameZh: "虚拟语气",
    icon: "Compass",
    questions: [
      {
        id: "sub-1",
        question: "I wish I ___ a bird so I could fly to you.",
        options: ["am", "was", "were", "be"],
        correctIndex: 2,
        explanation: "After 'wish' referring to present time, the past subjunctive 'were' is used.",
        explanationZh: "在表示对现在事实的愿望的“wish”宾语从句中，使用虚拟语气（be动词用were）。"
      },
      {
        id: "sub-2",
        question: "It is important that he ___ the meeting tomorrow.",
        options: ["attend", "attends", "attended", "will attend"],
        correctIndex: 0,
        explanation: "Structures like 'It is important/necessary that...' use the subjunctive form (should + bare verb, where should is usually omitted).",
        explanationZh: "在 “It is important that...” 结构中，从句动词使用原形（省略 should 的虚拟语气）。"
      },
      {
        id: "sub-3",
        question: "I would rather you ___ the truth yesterday.",
        options: ["told", "tell", "had told", "would tell"],
        correctIndex: 2,
        explanation: "After 'would rather', if the action refers to the past, we use the past perfect ('had told').",
        explanationZh: "在“would rather”后，如果表达对过去行为的虚拟或期望，用过去完成时。“昨天”是过去时间，故用 had told。"
      },
      {
        id: "sub-4",
        question: "If it ___ for your help, I would have failed.",
        options: ["had not been", "were not", "was not", "has not been"],
        correctIndex: 0,
        explanation: "Past conditional: 'If it had not been for...' expresses 'without your help' in the past.",
        explanationZh: "对过去的虚拟：“要不是因为有你的帮助，我当时就失败了”（If it had not been for...）。"
      },
      {
        id: "sub-5",
        question: "The teacher suggested that we ___ a dictionary during the exam.",
        options: ["not use", "didn't use", "don't use", "won't use"],
        correctIndex: 0,
        explanation: "After verbs of order/suggestion (suggest, demand, insist), the that-clause uses '(should) + not + verb root'.",
        explanationZh: "在表示建议、命令等动词（如 suggest）后的宾语从句中，使用虚拟语气 “should + 动词原形”（should 可省略），否定式为 not + 动词原形。"
      },
      {
        id: "sub-6",
        question: "He talks as if he ___ a millionaire, but he is actually very poor.",
        options: ["is", "was", "were", "has been"],
        correctIndex: 2,
        explanation: "After 'as if/as though' to express an unreal present condition, the past subjunctive 'were' is used.",
        explanationZh: "“as if” 引导的从句如果表示与现在事实相反的虚拟，be动词用were。"
      },
      {
        id: "sub-7",
        question: "It's high time we ___ home; it's getting very dark.",
        options: ["go", "went", "should go", "had gone"],
        correctIndex: 1,
        explanation: "After 'It is high/about time', the past simple is used to express that something should be done now.",
        explanationZh: "“It's high time + 从句” 结构中，谓语动词常用一般过去式，表示“该是……的时候了”。"
      },
      {
        id: "sub-8",
        question: "If only I ___ her phone number now, but she didn't give it to me.",
        options: ["know", "knew", "had known", "would know"],
        correctIndex: 1,
        explanation: "'If only' uses the past simple to express a strong wish or regret about a present situation.",
        explanationZh: "“If only”（要是……该多好）表示对现在事实的强烈的愿望或遗憾，动词用一般过去时。"
      },
      {
        id: "sub-9",
        question: "If you ___ to win the lottery, what would you do?",
        options: ["were", "are", "would", "will"],
        correctIndex: 0,
        explanation: "Future subjunctive uses 'If + subject + were to + verb root' or 'should + verb root'.",
        explanationZh: "将来虚拟语气条件句，从句可以使用 'were to + 动词原形' 或 'should + 动词原形'。"
      },
      {
        id: "sub-10",
        question: "She looked at me as though she ___ me before, but we had never met.",
        options: ["see", "has seen", "had seen", "sees"],
        correctIndex: 2,
        explanation: "After 'as though', to express a situation contrary to past reality, the past perfect is used.",
        explanationZh: "“as though”引导的从句如果表示与过去事实相反，用过去完成时。"
      }
    ]
  },
  {
    id: "noun-clauses",
    name: "Noun Clauses",
    nameZh: "名词性从句",
    icon: "Brain",
    questions: [
      {
        id: "nc-1",
        question: "I don't know ___ he will arrive tomorrow.",
        options: ["when", "that", "what", "which"],
        correctIndex: 0,
        explanation: "The noun clause acts as the object. 'When' acts as the adverbial of time meaning 'at what time'.",
        explanationZh: "宾语从句：用 “when” 引导，表示他明天“什么时候”到达。"
      },
      {
        id: "nc-2",
        question: "___ she passed the driving test on her first attempt surprised everyone.",
        options: ["That", "What", "Which", "Whether"],
        correctIndex: 0,
        explanation: "'That' introduces a subject clause representing a statement. It has no meaning of its own but cannot be omitted here.",
        explanationZh: "主语从句：用 “That” 引导陈述事实，不充当成分且无词义，但在句首不能省略。"
      },
      {
        id: "nc-3",
        question: "It is still a secret ___ he did it.",
        options: ["how", "what", "that", "which"],
        correctIndex: 0,
        explanation: "The noun clause 'how he did it' acts as the real subject, with 'it' as the formal subject.",
        explanationZh: "主语从句（it作形式主语）：用 “how” 引导表示“他是如何做到的”。"
      },
      {
        id: "nc-4",
        question: "The question is ___ we can raise enough money in such a short time.",
        options: ["whether", "if", "that", "what"],
        correctIndex: 0,
        explanation: "In predicative clauses (after 'be' verb), 'whether' is preferred over 'if' to mean 'if or not'.",
        explanationZh: "表语从句：在系动词后面引导表语从句表示“是否”时，通常只用 “whether”，不用 “if”。"
      },
      {
        id: "nc-5",
        question: "The news ___ our team won the match spread quickly through the school.",
        options: ["that", "which", "what", "whether"],
        correctIndex: 0,
        explanation: "Appositive clause: 'that' introduces a clause explaining the content of the noun 'news'. Unlike relative clauses, 'that' does not replace the noun.",
        explanationZh: "同位语从句：用 “that” 引导，解释名词 “news” 的具体内容，在从句中不充当任何成分。"
      },
      {
        id: "nc-6",
        question: "I will give this book to ___ wants to read it.",
        options: ["whoever", "who", "whom", "whomever"],
        correctIndex: 0,
        explanation: "'Whoever' acts as the subject of the object clause 'whoever wants to read it', meaning 'any person who'.",
        explanationZh: "宾语从句：用 “whoever” 引导，作从句的主语，表示“任何想要读它的人”。"
      },
      {
        id: "nc-7",
        question: "Could you tell me ___ you are looking for?",
        options: ["what", "where", "that", "which"],
        correctIndex: 0,
        explanation: "The object clause needs a pronoun 'what' to act as the prepositional object of 'for'.",
        explanationZh: "宾语从句：从句中 look for 缺宾语，用疑问代词 “what” 表示“你在寻找什么”。"
      },
      {
        id: "nc-8",
        question: "Our choice depends on ___ we can get the permission or not.",
        options: ["whether", "if", "that", "what"],
        correctIndex: 0,
        explanation: "Only 'whether' (not 'if') can be used after prepositions or when followed immediately by 'or not'.",
        explanationZh: "宾语从句：在介词（on）之后或与 “or not” 连用表示“是否”时，必须使用 “whether”，不能用 “if”。"
      },
      {
        id: "nc-9",
        question: "___ he said at the meeting was very encouraging.",
        options: ["What", "That", "Which", "Whether"],
        correctIndex: 0,
        explanation: "Subject clause: 'What' acts as the object of 'said' in the clause and means 'the thing that'.",
        explanationZh: "主语从句：用 “What” 引导，在从句中作 “said” 的宾语，意为“他在会上所说的话”。"
      },
      {
        id: "nc-10",
        question: "My hope is ___ you will enjoy your stay here.",
        options: ["that", "what", "whether", "if"],
        correctIndex: 0,
        explanation: "Predicative clause: 'that' introduces the clause explaining 'hope', carrying no meaning and acting as a conjunction.",
        explanationZh: "表语从句：用 “that” 引导表示内容，起连接作用，不充当任何句子成分。"
      }
    ]
  }
];

export const getCategoryById = (id: string): Category | undefined => {
  return categories.find(cat => cat.id === id);
};

export const getTotalQuestions = (): number => {
  return categories.reduce((acc, cat) => acc + cat.questions.length, 0);
};
