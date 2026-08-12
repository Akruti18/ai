// ═══════════════════════════════════════════════════════════
// UNIT I — INTRODUCTION TO ARTIFICIAL INTELLIGENCE
// SBCAI2TT101 — G H Raisoni SkillTech University, Nagpur
// ═══════════════════════════════════════════════════════════
// TOPIC DEFINITIONS
// ═══════════════════════════════════════════════════════════
export const TOPICS = [
  { key: 'intro-ai',         title: 'Introduction to AI',          icon: '🤖', description: 'What is AI, all about?',            color: '#818cf8' },
  { key: 'need-importance',  title: 'Need & Importance of AI',     icon: '🎯', description: 'Why do we need AI?',                 color: '#f59e0b' },
  { key: 'history-evolution',title: 'History & Evolution of AI',   icon: '🕰️', description: 'From Dartmouth to Deep Learning',    color: '#06b6d4' },
  { key: 'characteristics-ai', title: 'Characteristics of AI',     icon: '⚡', description: 'What makes a system "AI"?',          color: '#10b981' },
  { key: 'applications-ai',  title: 'Applications of AI',          icon: '🌍', description: 'AI in the real world',               color: '#3b82f6' },
  { key: 'types-ai',         title: 'Types of AI',                 icon: '🧩', description: 'Narrow, General & Super AI',         color: '#f97316' },
  { key: 'adv-limitations',  title: 'Advantages & Limitations',    icon: '⚖️', description: 'The good and the not-so-good',       color: '#ec4899' },
  { key: 'ai-games',         title: 'AI through Games & Activities', icon: '🎮', description: 'Guessing, puzzles & patterns',    color: '#14b8a6' },
]

// ═══════════════════════════════════════════════════════════
// QUESTION DATA
//
// Fields:
//   topic        — key from TOPICS array above
//   text         — question text
//   options      — answer choices
//   correct      — index of correct option
//   explanation  — shown after reveal
// ═══════════════════════════════════════════════════════════

const QUESTIONS = [

  // ─── TOPIC: Introduction to AI ───────────────────────────
  {
    topic: 'intro-ai',
    text: 'What does AI stand for?',
    options: ['Artificial Intelligence', 'Automatic Information', 'Advanced Internet', 'Applied Instruction'],
    correct: 0,
    explanation: 'AI stands for Artificial Intelligence — the science of making machines that can think and act like humans.'
  },
  {
    topic: 'intro-ai',
    text: 'Which of these best describes Artificial Intelligence?',
    options: ['A programming language', 'The ability of machines to mimic human intelligence', 'A type of computer hardware', 'A social media app'],
    correct: 1,
    explanation: 'AI is the field concerned with building machines capable of tasks that normally require human intelligence.'
  },
  {
    topic: 'intro-ai',
    text: 'Who is widely considered the "Father of Artificial Intelligence"?',
    options: ['Alan Turing', 'John McCarthy', 'Bill Gates', 'Charles Babbage'],
    correct: 1,
    explanation: 'John McCarthy coined the term "Artificial Intelligence" in 1956 and helped organize the famous Dartmouth Conference.'
  },
  {
    topic: 'intro-ai',
    text: 'The Turing Test was designed to check:',
    options: ['If a computer can add numbers', 'If a machine can show intelligent behaviour indistinguishable from a human', 'If a computer has a virus', 'If a machine can print documents'],
    correct: 1,
    explanation: 'The Turing Test evaluates whether a machine\'s responses are indistinguishable from a human\'s.'
  },
  {
    topic: 'intro-ai',
    text: 'AI enables machines to perform tasks that normally require:',
    options: ['Electricity', 'Human intelligence', 'Internet connection', 'Physical strength'],
    correct: 1,
    explanation: 'AI aims to replicate human-like thinking — reasoning, learning, and decision-making — in machines.'
  },
  {
    topic: 'intro-ai',
    text: 'Which of these is an example of an AI-powered application you use daily?',
    options: ['A calculator', 'Google Assistant / Siri', 'A torch light', 'A wall clock'],
    correct: 1,
    explanation: 'Voice assistants like Siri and Google Assistant use AI to understand speech and respond intelligently.'
  },
  {
    topic: 'intro-ai',
    text: 'AI is a branch of which field of study?',
    options: ['Computer Science', 'Chemistry', 'Geography', 'Literature'],
    correct: 0,
    explanation: 'Artificial Intelligence is a branch of Computer Science focused on building intelligent systems.'
  },

  // ─── TOPIC: Need & Importance of AI ──────────────────────
  {
    topic: 'need-importance',
    text: 'Why do we need AI in today\'s world?',
    options: ['To replace all humans', 'To automate tasks and solve complex problems efficiently', 'To make computers slower', 'To increase paperwork'],
    correct: 1,
    explanation: 'AI helps automate repetitive tasks and solve complex problems faster and more efficiently than manual methods.'
  },
  {
    topic: 'need-importance',
    text: 'AI helps reduce human effort mainly by:',
    options: ['Automating repetitive tasks', 'Increasing manual work', 'Deleting all data', 'Making decisions randomly'],
    correct: 0,
    explanation: 'By automating repetitive and time-consuming tasks, AI frees up humans to focus on more creative work.'
  },
  {
    topic: 'need-importance',
    text: 'One key benefit of using AI in businesses is:',
    options: ['Faster and data-driven decision making', 'Slower processing', 'More errors', 'Less customer satisfaction'],
    correct: 0,
    explanation: 'AI analyzes large volumes of data quickly, helping businesses make faster, more informed decisions.'
  },
  {
    topic: 'need-importance',
    text: 'AI is important in healthcare because it can help:',
    options: ['Detect diseases early using data analysis', 'Replace doctors completely', 'Increase hospital bills', 'Avoid patient records'],
    correct: 0,
    explanation: 'AI assists in early disease detection and diagnosis by analyzing medical data and scans.'
  },
  {
    topic: 'need-importance',
    text: 'Why is AI considered important for handling big data?',
    options: ['It can analyze huge amounts of data quickly', 'It deletes data automatically', 'It ignores patterns', 'It only works on paper'],
    correct: 0,
    explanation: 'AI systems can process and find patterns in massive datasets far faster than humans can.'
  },
  {
    topic: 'need-importance',
    text: 'AI improves efficiency in industries mainly by:',
    options: ['Performing tasks faster and with fewer errors', 'Increasing costs', 'Slowing production', 'Removing all machines'],
    correct: 0,
    explanation: 'AI-driven automation speeds up processes while reducing the chance of human error.'
  },
  {
    topic: 'need-importance',
    text: 'Which of the following is a genuine reason we need AI?',
    options: ['To solve complex problems that are hard for humans alone', 'To make simple tasks harder', 'To increase manual paperwork', 'To slow down industries'],
    correct: 0,
    explanation: 'AI is needed to tackle complex problems — like large-scale data analysis — more effectively than manual methods.'
  },

  // ─── TOPIC: History & Evolution of AI ────────────────────
  {
    topic: 'history-evolution',
    text: 'In which year was the term "Artificial Intelligence" first coined?',
    options: ['1956', '1980', '2000', '1920'],
    correct: 0,
    explanation: 'The term "Artificial Intelligence" was coined in 1956 at the Dartmouth Conference.'
  },
  {
    topic: 'history-evolution',
    text: 'The term "Artificial Intelligence" was coined at which event?',
    options: ['Dartmouth Conference', 'World Computer Fair', 'Google I/O', 'Turing Award Ceremony'],
    correct: 0,
    explanation: 'The 1956 Dartmouth Conference is widely regarded as the birthplace of AI as a field.'
  },
  {
    topic: 'history-evolution',
    text: 'Early AI research in the 1950s–60s mainly focused on:',
    options: ['Smartphones', 'Simple problem-solving and game-playing programs', 'Social media', 'Self-driving cars'],
    correct: 1,
    explanation: 'Early AI focused on basic logic, problem-solving, and games like chess and checkers.'
  },
  {
    topic: 'history-evolution',
    text: 'The period of reduced funding and interest in AI research is known as:',
    options: ['AI Boom', 'AI Winter', 'AI Summer', 'AI Revolution'],
    correct: 1,
    explanation: '"AI Winter" refers to periods when AI research funding and interest declined due to unmet expectations.'
  },
  {
    topic: 'history-evolution',
    text: 'Which period saw AI regain popularity due to advances in machine learning?',
    options: ['1990s–2000s', '1800s', '1930s', '1700s'],
    correct: 0,
    explanation: 'From the 1990s onward, better algorithms, data, and computing power revived interest in AI.'
  },
  {
    topic: 'history-evolution',
    text: 'Deep Blue, the computer that defeated a world chess champion, is a landmark from:',
    options: ['History of AI', 'Future of AI', 'Ancient computing', 'Basic hardware design'],
    correct: 0,
    explanation: 'IBM\'s Deep Blue defeated world chess champion Garry Kasparov in 1997, a key milestone in AI history.'
  },
  {
    topic: 'history-evolution',
    text: 'Modern AI growth (2010s onwards) is largely driven by:',
    options: ['Big data and powerful computing (GPUs)', 'Typewriters', 'Manual calculations', 'Paper records'],
    correct: 0,
    explanation: 'The availability of large datasets and powerful GPUs fueled the recent rapid growth of AI, especially deep learning.'
  },

  // ─── TOPIC: Characteristics of AI ────────────────────────
  {
    topic: 'characteristics-ai',
    text: 'Which of these is a key characteristic of AI systems?',
    options: ['Learning from data', 'Feeling emotions naturally', 'Getting tired', 'Refusing to work'],
    correct: 0,
    explanation: 'The ability to learn from data and improve performance is a defining characteristic of AI systems.'
  },
  {
    topic: 'characteristics-ai',
    text: 'AI systems are designed to exhibit:',
    options: ['Reasoning and problem-solving ability', 'Random behavior only', 'No logic at all', 'Physical strength'],
    correct: 0,
    explanation: 'AI systems use logic and reasoning to analyze information and solve problems.'
  },
  {
    topic: 'characteristics-ai',
    text: 'Which characteristic allows AI to improve its performance over time?',
    options: ['Learning ability', 'Weight', 'Color', 'Size'],
    correct: 0,
    explanation: 'Learning ability lets an AI system improve its accuracy and performance as it processes more data.'
  },
  {
    topic: 'characteristics-ai',
    text: 'AI systems can perceive their environment through:',
    options: ['Sensors and data inputs', 'Magic', 'Guesswork', 'Sleep'],
    correct: 0,
    explanation: 'AI systems gather information about their environment using sensors, cameras, or data inputs.'
  },
  {
    topic: 'characteristics-ai',
    text: 'The ability of AI to adjust to new situations is called:',
    options: ['Adaptability', 'Rigidity', 'Immobility', 'Forgetfulness'],
    correct: 0,
    explanation: 'Adaptability allows AI systems to handle new, unseen situations based on what they\'ve learned.'
  },
  {
    topic: 'characteristics-ai',
    text: 'AI systems make decisions based on:',
    options: ['Data and algorithms', 'Personal opinions', 'Random luck', 'Weather'],
    correct: 0,
    explanation: 'AI decisions are driven by data processed through defined algorithms and models.'
  },
  {
    topic: 'characteristics-ai',
    text: 'Which of these is NOT typically a characteristic of AI?',
    options: ['Learning', 'Reasoning', 'Genuinely feeling human emotions', 'Problem-solving'],
    correct: 2,
    explanation: 'AI can simulate certain responses but does not genuinely "feel" emotions the way humans do.'
  },

  // ─── TOPIC: Applications of AI ───────────────────────────
  {
    topic: 'applications-ai',
    text: 'AI is used in banking mainly for:',
    options: ['Fraud detection', 'Cooking food', 'Watering plants', 'Painting walls'],
    correct: 0,
    explanation: 'Banks use AI to detect unusual transaction patterns and flag potential fraud.'
  },
  {
    topic: 'applications-ai',
    text: 'In healthcare, AI is commonly used for:',
    options: ['Disease diagnosis and medical imaging', 'Selling tickets', 'Playing music', 'Washing clothes'],
    correct: 0,
    explanation: 'AI assists doctors by analyzing scans and patient data to support diagnosis.'
  },
  {
    topic: 'applications-ai',
    text: 'Voice assistants like Alexa and Siri are applications of AI in:',
    options: ['Personal assistance', 'Farming', 'Mining', 'Construction'],
    correct: 0,
    explanation: 'Voice assistants use AI (speech recognition and natural language processing) to help with everyday personal tasks.'
  },
  {
    topic: 'applications-ai',
    text: 'AI-powered recommendation systems on Netflix/Amazon help with:',
    options: ['Suggesting content/products based on user preference', 'Deleting user accounts', 'Slowing down the app', 'Increasing errors'],
    correct: 0,
    explanation: 'Recommendation engines analyze your behaviour to suggest movies or products you\'re likely to like.'
  },
  {
    topic: 'applications-ai',
    text: 'Self-driving cars use AI mainly for:',
    options: ['Navigation and obstacle detection', 'Playing music louder', 'Changing tyre color', 'Washing the car'],
    correct: 0,
    explanation: 'Self-driving cars rely on AI to perceive their surroundings, navigate, and avoid obstacles.'
  },
  {
    topic: 'applications-ai',
    text: 'AI in agriculture is used for:',
    options: ['Crop monitoring and yield prediction', 'Cooking meals', 'Teaching languages', 'Writing novels'],
    correct: 0,
    explanation: 'AI helps farmers monitor crop health and predict yields using data from sensors and satellite imagery.'
  },
  {
    topic: 'applications-ai',
    text: 'Chatbots on websites use AI to:',
    options: ['Answer customer queries automatically', 'Print bills', 'Repair hardware', 'Charge batteries'],
    correct: 0,
    explanation: 'Chatbots use AI to understand customer questions and respond automatically without human involvement.'
  },

  // ─── TOPIC: Types of AI ──────────────────────────────────
  {
    topic: 'types-ai',
    text: 'AI that can perform only a specific task (like face recognition) is called:',
    options: ['Narrow AI (Weak AI)', 'General AI', 'Super AI', 'Basic AI'],
    correct: 0,
    explanation: 'Narrow AI (Weak AI) is designed to perform one specific task well, such as facial recognition or spam filtering.'
  },
  {
    topic: 'types-ai',
    text: 'AI with human-level intelligence across all tasks is known as:',
    options: ['Narrow AI', 'General AI (Strong AI)', 'Reactive AI', 'Limited AI'],
    correct: 1,
    explanation: 'General AI (Strong AI) refers to a machine that can understand and perform any intellectual task a human can.'
  },
  {
    topic: 'types-ai',
    text: 'Hypothetical AI that surpasses human intelligence is called:',
    options: ['Narrow AI', 'General AI', 'Super AI', 'Reactive Machine'],
    correct: 2,
    explanation: 'Super AI is a theoretical form of AI that would exceed human intelligence in every aspect — it does not exist yet.'
  },
  {
    topic: 'types-ai',
    text: 'AI systems that react to current situations without using past experience are called:',
    options: ['Reactive Machines', 'Self-Aware AI', 'Theory of Mind AI', 'General AI'],
    correct: 0,
    explanation: 'Reactive Machines respond only to current inputs and have no memory of past experiences.'
  },
  {
    topic: 'types-ai',
    text: 'AI that can use past experiences to make future decisions is called:',
    options: ['Limited Memory AI', 'Reactive Machine', 'Super AI', 'None of these'],
    correct: 0,
    explanation: 'Limited Memory AI uses past data (like recent driving conditions) to inform current decisions.'
  },
  {
    topic: 'types-ai',
    text: 'Most AI applications used today (Siri, Google Search) fall under:',
    options: ['Narrow AI', 'General AI', 'Super AI', 'Theory of Mind AI'],
    correct: 0,
    explanation: 'Nearly all AI in use today is Narrow AI — built for specific tasks rather than general human-level thinking.'
  },
  {
    topic: 'types-ai',
    text: 'Which type of AI is currently only theoretical and does not exist yet?',
    options: ['Narrow AI', 'Limited Memory AI', 'Super AI', 'Reactive Machine'],
    correct: 2,
    explanation: 'Super AI remains a theoretical concept — no machine today exceeds overall human intelligence.'
  },

  // ─── TOPIC: Advantages & Limitations of AI ───────────────
  {
    topic: 'adv-limitations',
    text: 'Which of the following is an advantage of AI?',
    options: ['Reduces human error', 'Increases human error', 'Requires no data', 'Cannot be automated'],
    correct: 0,
    explanation: 'AI performs tasks consistently and accurately, which helps reduce errors caused by human fatigue or oversight.'
  },
  {
    topic: 'adv-limitations',
    text: 'AI can work continuously without:',
    options: ['Getting tired', 'Electricity', 'Data', 'Programming'],
    correct: 0,
    explanation: 'Unlike humans, AI systems can operate around the clock without fatigue.'
  },
  {
    topic: 'adv-limitations',
    text: 'One major limitation of AI is:',
    options: ['Lack of common sense/human judgment', 'Too much creativity', 'Too many emotions', 'Perfect understanding of everything'],
    correct: 0,
    explanation: 'AI often struggles with common-sense reasoning and understanding context the way humans naturally do.'
  },
  {
    topic: 'adv-limitations',
    text: 'AI systems require large amounts of ______ to function well.',
    options: ['Data', 'Sunlight', 'Water', 'Paper'],
    correct: 0,
    explanation: 'Most AI systems, especially machine learning models, need large datasets to learn and perform accurately.'
  },
  {
    topic: 'adv-limitations',
    text: 'A disadvantage of AI is that it can lead to:',
    options: ['Job displacement in some sectors', 'Improved emotional bonding', 'More manual labor', 'Better weather'],
    correct: 0,
    explanation: 'Automation through AI can reduce the need for certain manual or repetitive jobs.'
  },
  {
    topic: 'adv-limitations',
    text: 'AI decisions are only as good as the:',
    options: ['Data and instructions given to it', 'Color of the screen', 'Brand of laptop', 'Internet speed alone'],
    correct: 0,
    explanation: 'AI output quality depends heavily on the quality of the data and instructions it is trained on — "garbage in, garbage out."'
  },
  {
    topic: 'adv-limitations',
    text: 'High cost of development and maintenance is considered a:',
    options: ['Limitation of AI', 'Advantage of AI', 'Characteristic of AI', 'Type of AI'],
    correct: 0,
    explanation: 'Building and maintaining AI systems can be expensive, which is one of its practical limitations.'
  },

  // ─── TOPIC: AI through Games & Activities (Mini-Games!) ──
  {
    topic: 'ai-games',
    text: '🎮 Game 1: Pattern Recognition! What comes next in the sequence: 2, 4, 8, 16, ___?',
    options: ['24', '32', '20', '64'],
    correct: 1,
    explanation: 'Great job! The pattern doubles each time (16 x 2 = 32). AI uses pattern recognition to predict future data.'
  },
  {
    topic: 'ai-games',
    text: '🧩 Game 2: The Odd One Out! Which of these does NOT belong with the others?',
    options: ['Dog', 'Cat', 'Car', 'Elephant'],
    correct: 2,
    explanation: 'A car is a machine, while the others are animals. AI uses classification algorithms to group similar items together.'
  },
  {
    topic: 'ai-games',
    text: '🤖 Game 3: Chatbot Challenge! Which response feels most like a human?',
    options: ['ERROR 404: EMOTION NOT FOUND', 'BEEP BOOP I AM HAPPY', 'Hey there! How is your day going?', 'PROCESSING GREETING REQUEST...'],
    correct: 2,
    explanation: 'The casual greeting sounds human. The Turing Test is a game to see if AI can trick you into thinking it\'s human!'
  },
  {
    topic: 'ai-games',
    text: '⭕ Game 4: Tic-Tac-Toe! You are X. You have X in the top-left and top-middle. Where should you play to win?',
    options: ['Bottom-left', 'Center', 'Top-right', 'Bottom-right'],
    correct: 2,
    explanation: 'Top-right completes the row! AI uses algorithms like Minimax to calculate these winning moves in board games.'
  },
  {
    topic: 'ai-games',
    text: '🕵️ Game 5: Logic Puzzle! A farmer has 10 sheep. All but 9 run away. How many are left?',
    options: ['1', '9', '10', '0'],
    correct: 1,
    explanation: '"All but 9 run away" means 9 stayed. AI needs Natural Language Processing (NLP) to avoid getting tricked by tricky phrasing!'
  },
  {
    topic: 'ai-games',
    text: '👁️ Game 6: Image Recognition! If an AI sees a round, orange fruit with dimpled skin, what will it guess?',
    options: ['Apple', 'Banana', 'Orange', 'Watermelon'],
    correct: 2,
    explanation: 'Correct! Computer Vision helps AI identify objects based on shape, color, and texture, just like you did.'
  },
  {
    topic: 'ai-games',
    text: '🧭 Game 7: Pathfinding! You are in a maze. The exit is to the North. The path North is blocked by a wall. What should you do?',
    options: ['Keep walking North into the wall', 'Find an alternative route around the wall', 'Give up', 'Wait for the wall to move'],
    correct: 1,
    explanation: 'Finding another route is the smart choice! AI uses Pathfinding algorithms to navigate maps and mazes efficiently.'
  }
]

export default QUESTIONS