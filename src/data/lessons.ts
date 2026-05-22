import type { GrammarLesson } from "../types";

export const lessons: GrammarLesson[] = [
  {
    categoryId: "verb-tenses",
    rules: [
      {
        title: "一般现在时 Present Simple",
        description: "表示习惯、事实或反复发生的动作。第三人称单数动词加 -s / -es。",
        examples: [
          { correct: "She goes to school every day.", incorrect: "She go to school every day." },
          { correct: "Water boils at 100°C." },
        ],
      },
      {
        title: "现在进行时 Present Continuous",
        description: "表示此刻正在发生的动作。结构：am/is/are + -ing。常与 now、look、listen 等词连用。",
        examples: [
          { correct: "Look! The children are playing in the park.", incorrect: "Look! The children play in the park." },
          { correct: "I am studying English right now." },
        ],
      },
      {
        title: "一般过去时 Past Simple",
        description: "表示过去发生且已完成的动作。规则动词加 -ed，不规则动词需要记忆。",
        examples: [
          { correct: "I finished my homework last night.", incorrect: "I finish my homework last night." },
          { correct: "She went to Paris last summer." },
        ],
      },
      {
        title: "过去进行时 Past Continuous",
        description: "表示过去某一时刻正在发生的动作，常用于被另一个动作打断的场景。结构：was/were + -ing。",
        examples: [
          { correct: "While I was watching TV, the phone rang." },
          { correct: "They were sleeping when the alarm went off." },
        ],
      },
      {
        title: "现在完成时 Present Perfect",
        description: "表示过去发生但对现在有影响的动作，或从过去持续到现在的动作。结构：have/has + 过去分词。",
        examples: [
          { correct: "We have already eaten our breakfast." },
          { correct: "She has lived here for ten years." },
        ],
      },
      {
        title: "一般将来时 Future Simple",
        description: "表示将来要发生的动作或预测。用 will + 动词原形。",
        examples: [
          { correct: "I think it will rain tomorrow." },
          { correct: "She will be 15 next month." },
        ],
      },
    ],
    commonMistakes: [
      { mistake: "She go to school.", correction: "She goes to school.", tip: "第三人称单数 (he/she/it) 要加 -s" },
      { mistake: "I am go to school now.", correction: "I am going to school now.", tip: "进行时要用 -ing 形式" },
      { mistake: "I have finish my work.", correction: "I have finished my work.", tip: "完成时要用过去分词" },
    ],
  },
  {
    categoryId: "modal-verbs",
    rules: [
      {
        title: "must / mustn't",
        description: "must 表示\"必须\"（强制义务）或强烈推测。mustn't 表示\"禁止\"。",
        examples: [
          { correct: "You must wear a seatbelt. (必须)" },
          { correct: "You mustn't smoke here. (禁止)", incorrect: "You don't must smoke here." },
          { correct: "She must be at home — the lights are on. (推测)" },
        ],
      },
      {
        title: "can / could",
        description: "can 表示能力或许可。could 表示过去的能力，或用于更礼貌的请求。",
        examples: [
          { correct: "Can you speak French? (能力)" },
          { correct: "Could I borrow your pen, please? (礼貌请求)" },
        ],
      },
      {
        title: "should",
        description: "表示建议或应该做的事，语气比 must 弱。",
        examples: [
          { correct: "You should see a doctor. (建议)" },
          { correct: "You shouldn't eat too much sugar." },
        ],
      },
      {
        title: "have to / don't have to",
        description: "have to 表示外部义务（规则、法律等）。don't have to 表示\"不必\"（没有义务）。注意和 mustn't（禁止）的区别。",
        examples: [
          { correct: "He has to work on Saturdays. (外部规定)" },
          { correct: "Tomorrow is Sunday, so I don't have to wake up early. (不必)" },
        ],
      },
    ],
    commonMistakes: [
      { mistake: "You don't must do that.", correction: "You mustn't do that. / You don't have to do that.", tip: "must 没有 don't must 的形式" },
      { mistake: "He must to go.", correction: "He must go.", tip: "情态动词后直接跟动词原形，不加 to" },
      { mistake: "I don't have to smoke here. (想表达禁止)", correction: "I mustn't smoke here.", tip: "don't have to = 不必；mustn't = 禁止" },
    ],
  },
  {
    categoryId: "adjectives-adverbs",
    rules: [
      {
        title: "形容词比较级 Comparative",
        description: "两者比较时使用。短形容词加 -er，长形容词用 more + adj。",
        examples: [
          { correct: "My brother is taller than me.", incorrect: "My brother is more tall than me." },
          { correct: "This book is more interesting than that one." },
        ],
      },
      {
        title: "形容词最高级 Superlative",
        description: "三者或以上比较时使用。短形容词加 -est，长形容词用 most + adj。前面加 the。",
        examples: [
          { correct: "It's the hottest day of the year." },
          { correct: "This is the most interesting book I've read." },
        ],
      },
      {
        title: "形容词 vs 副词",
        description: "形容词修饰名词，副词修饰动词。大多数副词 = 形容词 + -ly。但 fast、hard、well 是例外。",
        examples: [
          { correct: "She speaks English well.", incorrect: "She speaks English good." },
          { correct: "He ran fast.", incorrect: "He ran fastly." },
          { correct: "He drove more carefully than usual." },
        ],
      },
      {
        title: "不规则比较级和最高级",
        description: "good → better → best；bad → worse → worst；far → further → furthest。",
        examples: [
          { correct: "She is the best student in the class.", incorrect: "She is the most good student." },
          { correct: "This is worse than I expected." },
        ],
      },
    ],
    commonMistakes: [
      { mistake: "more tall", correction: "taller", tip: "单音节形容词直接加 -er，不用 more" },
      { mistake: "She sings good.", correction: "She sings well.", tip: "修饰动词要用副词 well，不是形容词 good" },
      { mistake: "He ran fastly.", correction: "He ran fast.", tip: "fast 本身就是副词，没有 fastly" },
    ],
  },
  {
    categoryId: "prepositions",
    rules: [
      {
        title: "时间介词 at / on / in",
        description: "at 用于具体时间点，on 用于天/日期，in 用于月/年/季节/较长时段。",
        examples: [
          { correct: "at 3 o'clock / at night / at the weekend" },
          { correct: "on Friday / on 25th December / on my birthday" },
          { correct: "in August / in 2024 / in the morning" },
        ],
      },
      {
        title: "地点介词 in / on / at",
        description: "in 用于封闭空间/城市/国家，on 用于表面，at 用于具体地点。",
        examples: [
          { correct: "I live in a small town." },
          { correct: "The book is on the table." },
          { correct: "I'll meet you at the bus stop." },
        ],
      },
      {
        title: "方向介词 to / onto / into",
        description: "to 表示方向，onto 表示移动到表面，into 表示移动到内部。",
        examples: [
          { correct: "We're going to London." },
          { correct: "The cat jumped onto the table.", incorrect: "The cat jumped on the table. (强调移动时用 onto)" },
        ],
      },
      {
        title: "since / for / by / during",
        description: "since + 起始时间点，for + 持续时间段，by = 不晚于，during + 时间段内。",
        examples: [
          { correct: "He's been here since Monday. (起始点)" },
          { correct: "He's been here for three days. (时间段)" },
          { correct: "I'll finish this by tomorrow. (截止时间)" },
        ],
      },
    ],
    commonMistakes: [
      { mistake: "I'll see you in Friday.", correction: "I'll see you on Friday.", tip: "星期几用 on，不是 in" },
      { mistake: "She arrived in 3 o'clock.", correction: "She arrived at 3 o'clock.", tip: "具体时间点用 at" },
      { mistake: "He's been here since three days.", correction: "He's been here for three days.", tip: "since 后接时间点，for 后接时间段" },
    ],
  },
  {
    categoryId: "articles-determiners",
    rules: [
      {
        title: "不定冠词 a / an",
        description: "用于首次提到的可数名词单数。a 用在辅音开头，an 用在元音音素开头。",
        examples: [
          { correct: "I need an umbrella.", incorrect: "I need a umbrella." },
          { correct: "She is a university student. (u 发 /juː/，辅音音素)" },
        ],
      },
      {
        title: "定冠词 the",
        description: "用于双方都知道的事物、独一无二的事物、或前文提到过的事物。",
        examples: [
          { correct: "The sun is very bright today." },
          { correct: "I bought a book. The book is interesting. (第二次提到)" },
        ],
      },
      {
        title: "some / any",
        description: "some 用于肯定句和委婉的请求/邀请。any 用于否定句和疑问句。",
        examples: [
          { correct: "There are some books on the shelf. (肯定)" },
          { correct: "There aren't any books on the shelf. (否定)" },
          { correct: "Would you like some water? (委婉邀请)" },
        ],
      },
      {
        title: "much / many / a lot of",
        description: "much 用于不可数名词（常在否定/疑问句），many 用于可数名词复数，a lot of 两者都可以。",
        examples: [
          { correct: "How much money do you have?" },
          { correct: "I don't have many friends here." },
          { correct: "She has a lot of friends. (通用)" },
        ],
      },
    ],
    commonMistakes: [
      { mistake: "I need a umbrella.", correction: "I need an umbrella.", tip: "umbrella 以元音 /ʌ/ 开头，用 an" },
      { mistake: "How many water?", correction: "How much water?", tip: "water 是不可数名词，用 much" },
      { mistake: "I have any questions.", correction: "I have some questions.", tip: "肯定句用 some，不是 any" },
    ],
  },
  {
    categoryId: "pronouns",
    rules: [
      {
        title: "人称代词 Personal Pronouns",
        description: "主格 (I/you/he/she/it/we/they) 作主语，宾格 (me/you/him/her/it/us/them) 作宾语。",
        examples: [
          { correct: "He is my brother.", incorrect: "Him is my brother." },
          { correct: "Give it to me.", incorrect: "Give it to I." },
        ],
      },
      {
        title: "所有格 Possessives",
        description: "所有格形容词 (my/your/his/her) 修饰名词。所有格代词 (mine/yours/his/hers) 独立使用。",
        examples: [
          { correct: "Is this your book? (修饰名词)" },
          { correct: "The book is mine. (独立使用)", incorrect: "The book is my." },
        ],
      },
      {
        title: "反身代词 Reflexive Pronouns",
        description: "当主语和宾语是同一人时使用：myself, yourself, himself, herself, itself, ourselves, themselves。",
        examples: [
          { correct: "She hurt herself while skiing." },
          { correct: "I did it myself." },
        ],
      },
      {
        title: "关系代词 Relative Pronouns",
        description: "who 指人，which 指物，whose 表示所属，that 指人或物。",
        examples: [
          { correct: "The person who called me is my teacher." },
          { correct: "The bag which is on the table is mine." },
        ],
      },
    ],
    commonMistakes: [
      { mistake: "The book is my.", correction: "The book is mine.", tip: "独立使用时用所有格代词，不是所有格形容词" },
      { mistake: "The bag who is on the table.", correction: "The bag which is on the table.", tip: "指物用 which，不用 who" },
      { mistake: "She hurt her while skiing.", correction: "She hurt herself while skiing.", tip: "主语和宾语同一人时用反身代词" },
    ],
  },
  {
    categoryId: "conjunctions",
    rules: [
      {
        title: "并列连词 and / but / or / so",
        description: "and 连接相关内容，but 表示转折，or 提出选择，so 表示结果。",
        examples: [
          { correct: "Study hard and you'll pass. (连接)" },
          { correct: "I wanted to go, but I was too tired. (转折)" },
          { correct: "I was tired, so I went to bed early. (结果)" },
        ],
      },
      {
        title: "因果连词 because / so",
        description: "because 引出原因，so 引出结果。两者不能同时用在一句话中。",
        examples: [
          { correct: "She stayed home because she was feeling sick." },
          { correct: "She was feeling sick, so she stayed home." },
          { incorrect: "Because she was sick, so she stayed home." },
        ],
      },
      {
        title: "关联连词 either...or / neither...nor",
        description: "either...or 表示\"要么……要么\"，neither...nor 表示\"既不……也不\"。",
        examples: [
          { correct: "Either you come with us or you stay here." },
          { correct: "Neither the students nor the teacher was happy." },
        ],
      },
    ],
    commonMistakes: [
      { mistake: "Because I was tired, so I slept.", correction: "Because I was tired, I slept. / I was tired, so I slept.", tip: "because 和 so 不能同时使用" },
      { mistake: "Neither A or B", correction: "Neither A nor B", tip: "neither 固定搭配 nor，不是 or" },
      { mistake: "I stayed home so I was sick.", correction: "I stayed home because I was sick.", tip: "原因用 because，结果用 so" },
    ],
  },
  {
    categoryId: "question-forms",
    rules: [
      {
        title: "WH- 疑问词",
        description: "What（什么）、Where（哪里）、When（什么时候）、Who（谁）、Why（为什么）、How（如何）。",
        examples: [
          { correct: "Where do you live? (地点)" },
          { correct: "What is your name? (信息)" },
          { correct: "What time is it now? (时间)" },
        ],
      },
      {
        title: "反义疑问句 Tag Questions",
        description: "肯定陈述 + 否定尾句，否定陈述 + 肯定尾句。尾句用相同助动词。",
        examples: [
          { correct: "You like coffee, don't you?", incorrect: "You like coffee, do you?" },
          { correct: "She isn't coming, is she?" },
          { correct: "They can swim, can't they?" },
        ],
      },
    ],
    commonMistakes: [
      { mistake: "You like coffee, do you?", correction: "You like coffee, don't you?", tip: "肯定句后用否定尾句" },
      { mistake: "Where you live?", correction: "Where do you live?", tip: "WH- 问句需要助动词 do/does/did" },
      { mistake: "She can swim, doesn't she?", correction: "She can swim, can't she?", tip: "尾句的助动词要和主句一致" },
    ],
  },
  {
    categoryId: "passive-voice",
    rules: [
      {
        title: "被动语态基本结构",
        description: "be + 过去分词。当动作的承受者比执行者更重要时使用被动语态。",
        examples: [
          { correct: "The house is painted every year. (一般现在时被动)" },
          { correct: "The letter was written yesterday. (一般过去时被动)" },
          { correct: "A new school will be built next year. (一般将来时被动)" },
        ],
      },
      {
        title: "各时态的被动形式",
        description: "一般现在时：is/are + done；一般过去时：was/were + done；将来时：will be + done。",
        examples: [
          { correct: "Many languages are spoken in this country." },
          { correct: "The movie was directed by Spielberg in 1993." },
          { correct: "The report will be finished by Friday." },
        ],
      },
      {
        title: "by + 执行者",
        description: "当需要指出动作执行者时，用 by 引出。如果执行者不重要或未知，可以省略。",
        examples: [
          { correct: "The food is cooked by my mother." },
          { correct: "This machine is made in Germany. (省略执行者)" },
        ],
      },
    ],
    commonMistakes: [
      { mistake: "The letter wrote yesterday.", correction: "The letter was written yesterday.", tip: "被动语态需要 be + 过去分词" },
      { mistake: "The house is paint every year.", correction: "The house is painted every year.", tip: "要用过去分词 painted，不是原形 paint" },
      { mistake: "A school will built next year.", correction: "A school will be built next year.", tip: "将来时被动：will be + 过去分词" },
    ],
  },
  {
    categoryId: "conditionals",
    rules: [
      {
        title: "零条件句 Zero Conditional",
        description: "表示客观事实、科学真理。结构：If + 一般现在时, 一般现在时。",
        examples: [
          { correct: "If you heat water, it boils." },
          { correct: "If you mix red and yellow, you get orange." },
        ],
      },
      {
        title: "第一条件句 First Conditional",
        description: "表示真实可能发生的将来情况。结构：If + 一般现在时, will + 动词原形。",
        examples: [
          { correct: "If it rains tomorrow, we'll stay home.", incorrect: "If it will rain tomorrow, we'll stay home." },
          { correct: "Unless you work harder, you'll fail. (unless = if not)" },
        ],
      },
      {
        title: "第二条件句 Second Conditional",
        description: "表示虚拟/不太可能的现在或将来。结构：If + 过去时, would + 动词原形。be 动词统一用 were。",
        examples: [
          { correct: "If I were rich, I'd buy a yacht.", incorrect: "If I am rich, I'd buy a yacht." },
          { correct: "What would you do if you won the lottery?" },
        ],
      },
      {
        title: "第三条件句 Third Conditional",
        description: "表示对过去事实的虚拟假设。结构：If + 过去完成时, would have + 过去分词。",
        examples: [
          { correct: "If I had known, I would have come." },
          { correct: "If she had studied harder, she would have passed." },
        ],
      },
    ],
    commonMistakes: [
      { mistake: "If it will rain, we'll stay.", correction: "If it rains, we'll stay.", tip: "第一条件句 if 从句用一般现在时，不用 will" },
      { mistake: "If I was rich...", correction: "If I were rich...", tip: "第二条件句中 be 动词统一用 were" },
      { mistake: "If I knew, I would came.", correction: "If I had known, I would have come.", tip: "对过去的假设用第三条件句" },
    ],
  },
  {
    categoryId: "gerunds-infinitives",
    rules: [
      {
        title: "动名词 Gerund (-ing)",
        description: "某些动词后面必须接动名词。常见：enjoy, suggest, finish, mind, avoid, keep, practice, consider。",
        examples: [
          { correct: "I enjoy going swimming.", incorrect: "I enjoy to go swimming." },
          { correct: "She suggested going to the cinema." },
          { correct: "I look forward to hearing from you." },
        ],
      },
      {
        title: "不定式 Infinitive (to + V)",
        description: "某些动词后面必须接不定式。常见：want, decide, hope, plan, need, agree, afford, learn, promise。",
        examples: [
          { correct: "She wants to be a doctor.", incorrect: "She wants being a doctor." },
          { correct: "He decided to take the job." },
          { correct: "I can't afford to buy a new car." },
        ],
      },
      {
        title: "It's + adj + to do",
        description: "it 作形式主语时，后面用不定式。",
        examples: [
          { correct: "It's difficult to learn languages." },
          { correct: "It's important to be on time." },
        ],
      },
    ],
    commonMistakes: [
      { mistake: "I enjoy to swim.", correction: "I enjoy swimming.", tip: "enjoy 后必须接动名词 -ing" },
      { mistake: "She wants being a doctor.", correction: "She wants to be a doctor.", tip: "want 后必须接不定式 to + V" },
      { mistake: "I look forward to hear from you.", correction: "I look forward to hearing from you.", tip: "look forward to 中的 to 是介词，后接 -ing" },
    ],
  },
  {
    categoryId: "countable-uncountable",
    rules: [
      {
        title: "可数名词 vs 不可数名词",
        description: "可数名词有单复数（apple/apples），不可数名词没有复数形式（water, money, information, advice）。",
        examples: [
          { correct: "I have three apples. (可数)" },
          { correct: "I need some water. (不可数)", incorrect: "I need a water." },
          { correct: "She gave me some advice. (不可数)", incorrect: "She gave me an advice." },
        ],
      },
      {
        title: "much / many / a lot of",
        description: "much + 不可数名词，many + 可数名词复数，a lot of 通用。much/many 常用于否定句和疑问句。",
        examples: [
          { correct: "How much water do you need?" },
          { correct: "How many apples do we have?" },
          { correct: "I don't have much money." },
        ],
      },
      {
        title: "few / little",
        description: "few + 可数名词（很少几个），little + 不可数名词（很少一点）。a few / a little 表示\"一些\"（偏积极）。",
        examples: [
          { correct: "There is very little time left. (不可数)" },
          { correct: "I have a few friends here. (可数，偏积极)" },
        ],
      },
      {
        title: "some / any",
        description: "some 用于肯定句，any 用于否定句和疑问句。两者都可修饰可数和不可数名词。",
        examples: [
          { correct: "There's some milk in the fridge." },
          { correct: "Are there any apples?" },
          { correct: "I don't have any money." },
        ],
      },
    ],
    commonMistakes: [
      { mistake: "How many water?", correction: "How much water?", tip: "water 是不可数名词，用 much" },
      { mistake: "I need an information.", correction: "I need some information.", tip: "information 是不可数名词，没有 a/an" },
      { mistake: "There is few water left.", correction: "There is little water left.", tip: "不可数名词用 little，可数名词用 few" },
    ],
  },
  {
    categoryId: "subject-verb-agreement",
    rules: [
      {
        title: "就近原则 Rule of Proximity",
        description: "either...or, neither...nor, not only...but also 连接主语时，谓语动词单复数与靠近它的主语一致。",
        examples: [
          { correct: "Either my sister or my parents are going to buy the tickets.", incorrect: "Either my sister or my parents is going to buy the tickets." },
          { correct: "Neither my parents nor my sister is coming." }
        ]
      },
      {
        title: "Each of / Neither of / Either of 结构",
        description: "这些结构后接复数代词或名词作主语时，在标准语法中，谓语动词用单数形式。",
        examples: [
          { correct: "Each of the students was given a new textbook.", incorrect: "Each of the students were given a new textbook." },
          { correct: "Neither of the answers is correct." }
        ]
      },
      {
        title: "The number of vs A number of",
        description: "the number of 表示“……的数量”（谓语用单数）；a number of 表示“许多/若干”（谓语用复数）。",
        examples: [
          { correct: "The number of books in the library is increasing. (表示数量)" },
          { correct: "A number of students are waiting outside. (表示许多)" }
        ]
      },
      {
        title: "表示度量衡、金钱、时间与单一食物概念",
        description: "金钱、时间、距离、重量的度量衡词组，或单一概念的复合主语（如 Bread and butter），视为整体，谓语动词用单数。",
        examples: [
          { correct: "Ten dollars is too expensive for this small toy." },
          { correct: "Bread and butter is my favorite breakfast." }
        ]
      },
      {
        title: "伴随状况 (along with, as well as等)",
        description: "主语后接 along with, together with, as well as, besides 等词组时，谓语动词的单复数不受其影响，仍与前面的主语一致。",
        examples: [
          { correct: "The teacher, along with her students, is visiting the museum.", incorrect: "The teacher, along with her students, are visiting the museum." }
        ]
      }
    ],
    commonMistakes: [
      { mistake: "Each of the books are new.", correction: "Each of the books is new.", tip: "Each of 结构作主语，谓语动词用单数形式" },
      { mistake: "Either you or he are right.", correction: "Either you or he is right.", tip: "either...or... 连接主语时，谓语动词与靠近的主语 (he) 保持单复数一致" },
      { mistake: "A number of students is waiting.", correction: "A number of students are waiting.", tip: "A number of 意为“许多”，谓语动词应该用复数形式" }
    ]
  },
  {
    categoryId: "relative-clauses",
    rules: [
      {
        title: "关系代词指代人 who / whom / whose",
        description: "who 在从句中作主语或宾语；whom 作宾语（较正式）；whose 表示所属关系（“谁的”），作定语。",
        examples: [
          { correct: "The boy who is standing there is my cousin. (作主语)" },
          { correct: "The girl whose father is a doctor won the competition. (表示所属)" }
        ]
      },
      {
        title: "关系代词指代物 which / that",
        description: "which 和 that 均可指代物，在从句中作主语或宾语。限制性定语从句中 that 指人指物均可。",
        examples: [
          { correct: "This is the book which I bought yesterday.", incorrect: "This is the book who I bought yesterday." },
          { correct: "The computer that I bought last week is very fast." }
        ]
      },
      {
        title: "关系副词 where / when / why",
        description: "先行词是地点、时间、原因，且在定语从句中充当状语时，分别使用 where、when、why。",
        examples: [
          { correct: "That is the hotel where we stayed last summer. (作地点状语)" },
          { correct: "Do you remember the day when we first met? (作时间状语)" },
          { correct: "This is the reason why she was late. (作原因状语)" }
        ]
      }
    ],
    commonMistakes: [
      { mistake: "The book who you lent me is interesting.", correction: "The book which/that you lent me is interesting.", tip: "先行词为物时，关系代词用 which 或 that，不用 who" },
      { mistake: "This is the city where I visited last year.", correction: "This is the city which/that I visited last year.", tip: "visit 是及物动词，从句中缺少宾语，必须用关系代词 which/that，不能用关系副词 where" },
      { mistake: "The girl who's dog bit me apologized.", correction: "The girl whose dog bit me apologized.", tip: "表示“谁的（所属关系）”用 whose，who's 是 who is 的缩写" }
    ]
  }
];

export const getLessonByCategoryId = (categoryId: string): GrammarLesson | undefined => {
  return lessons.find((l) => l.categoryId === categoryId);
};
