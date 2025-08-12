// FULL TRIVIA QUESTION BANK: 50 questions per category

const questionBank = {
  "World Capitals": [
    { q: "What is the capital of France?", a: "Paris", c: ["Lyon", "Marseille", "Nice"] },
    { q: "What is the capital of Australia?", a: "Canberra", c: ["Sydney", "Melbourne", "Perth"] },
    { q: "What is the capital of Japan?", a: "Tokyo", c: ["Osaka", "Kyoto", "Nagoya"] },
    { q: "What is the capital of Brazil?", a: "Brasília", c: ["Rio de Janeiro", "São Paulo", "Salvador"] },
    { q: "What is the capital of Canada?", a: "Ottawa", c: ["Toronto", "Vancouver", "Montreal"] },
    { q: "What is the capital of Germany?", a: "Berlin", c: ["Munich", "Frankfurt", "Hamburg"] },
    { q: "What is the capital of Russia?", a: "Moscow", c: ["St. Petersburg", "Novosibirsk", "Kazan"] },
    { q: "What is the capital of Egypt?", a: "Cairo", c: ["Alexandria", "Giza", "Luxor"] },
    { q: "What is the capital of Italy?", a: "Rome", c: ["Milan", "Venice", "Naples"] },
    { q: "What is the capital of South Africa?", a: "Pretoria", c: ["Johannesburg", "Cape Town", "Durban"] },
    { q: "What is the capital of India?", a: "New Delhi", c: ["Mumbai", "Kolkata", "Bangalore"] },
    { q: "What is the capital of China?", a: "Beijing", c: ["Shanghai", "Guangzhou", "Shenzhen"] },
    { q: "What is the capital of Turkey?", a: "Ankara", c: ["Istanbul", "Izmir", "Antalya"] },
    { q: "What is the capital of Argentina?", a: "Buenos Aires", c: ["Córdoba", "Rosario", "Mendoza"] },
    { q: "What is the capital of United Kingdom?", a: "London", c: ["Manchester", "Birmingham", "Liverpool"] },
    { q: "What is the capital of Spain?", a: "Madrid", c: ["Barcelona", "Valencia", "Seville"] },
    { q: "What is the capital of Norway?", a: "Oslo", c: ["Bergen", "Trondheim", "Stavanger"] },
    { q: "What is the capital of Sweden?", a: "Stockholm", c: ["Gothenburg", "Malmö", "Uppsala"] },
    { q: "What is the capital of Switzerland?", a: "Bern", c: ["Zurich", "Geneva", "Basel"] },
    { q: "What is the capital of Saudi Arabia?", a: "Riyadh", c: ["Jeddah", "Mecca", "Dammam"] },
    { q: "What is the capital of Greece?", a: "Athens", c: ["Thessaloniki", "Patras", "Heraklion"] },
    { q: "What is the capital of Portugal?", a: "Lisbon", c: ["Porto", "Braga", "Faro"] },
    { q: "What is the capital of Mexico?", a: "Mexico City", c: ["Guadalajara", "Monterrey", "Cancun"] },
    { q: "What is the capital of Thailand?", a: "Bangkok", c: ["Phuket", "Chiang Mai", "Pattaya"] },
    { q: "What is the capital of Indonesia?", a: "Jakarta", c: ["Bali", "Surabaya", "Bandung"] },
    { q: "What is the capital of Pakistan?", a: "Islamabad", c: ["Karachi", "Lahore", "Peshawar"] },
    { q: "What is the capital of South Korea?", a: "Seoul", c: ["Busan", "Incheon", "Daegu"] },
    { q: "What is the capital of Nigeria?", a: "Abuja", c: ["Lagos", "Kano", "Ibadan"] },
    { q: "What is the capital of Kenya?", a: "Nairobi", c: ["Mombasa", "Kisumu", "Eldoret"] },
    { q: "What is the capital of Israel?", a: "Jerusalem", c: ["Tel Aviv", "Haifa", "Eilat"] },
    { q: "What is the capital of Malaysia?", a: "Kuala Lumpur", c: ["Penang", "Johor Bahru", "Kuching"] },
    { q: "What is the capital of New Zealand?", a: "Wellington", c: ["Auckland", "Christchurch", "Dunedin"] },
    { q: "What is the capital of Ireland?", a: "Dublin", c: ["Cork", "Galway", "Limerick"] },
    { q: "What is the capital of Finland?", a: "Helsinki", c: ["Espoo", "Tampere", "Turku"] },
    { q: "What is the capital of Poland?", a: "Warsaw", c: ["Krakow", "Gdansk", "Wroclaw"] },
    { q: "What is the capital of Denmark?", a: "Copenhagen", c: ["Aarhus", "Odense", "Aalborg"] },
    { q: "What is the capital of Chile?", a: "Santiago", c: ["Valparaiso", "Concepción", "La Serena"] },
    { q: "What is the capital of Peru?", a: "Lima", c: ["Cusco", "Arequipa", "Trujillo"] },
    { q: "What is the capital of Hungary?", a: "Budapest", c: ["Debrecen", "Szeged", "Miskolc"] },
    { q: "What is the capital of Austria?", a: "Vienna", c: ["Salzburg", "Graz", "Innsbruck"] },
    { q: "What is the capital of Ukraine?", a: "Kyiv", c: ["Lviv", "Odessa", "Kharkiv"] },
    { q: "What is the capital of Belgium?", a: "Brussels", c: ["Antwerp", "Ghent", "Bruges"] },
    { q: "What is the capital of Netherlands?", a: "Amsterdam", c: ["Rotterdam", "The Hague", "Utrecht"] },
    { q: "What is the capital of Romania?", a: "Bucharest", c: ["Cluj-Napoca", "Timisoara", "Iasi"] },
    { q: "What is the capital of Czech Republic?", a: "Prague", c: ["Brno", "Ostrava", "Plzen"] },
    { q: "What is the capital of Morocco?", a: "Rabat", c: ["Casablanca", "Marrakech", "Tangier"] },
    { q: "What is the capital of Colombia?", a: "Bogotá", c: ["Medellín", "Cali", "Barranquilla"] },
    { q: "What is the capital of Venezuela?", a: "Caracas", c: ["Maracaibo", "Valencia", "Barquisimeto"] },
    { q: "What is the capital of Philippines?", a: "Manila", c: ["Cebu", "Davao", "Quezon City"] },
    { q: "What is the capital of Vietnam?", a: "Hanoi", c: ["Ho Chi Minh City", "Da Nang", "Hue"] },
    { q: "What is the capital of Singapore?", a: "Singapore", c: ["No other city", "Jurong", "Sentosa"] }
  ],
  "Cricket": [
    { q: "Which country won the first Cricket World Cup?", a: "West Indies", c: ["India", "Australia", "England"] },
    { q: "Who is known as 'The Little Master'?", a: "Sachin Tendulkar", c: ["Sunil Gavaskar", "Virat Kohli", "Brian Lara"] },
    { q: "How many players are there in a cricket team?", a: "11", c: ["10", "12", "9"] },
    { q: "Which bowler has the most Test wickets?", a: "Muttiah Muralitharan", c: ["Shane Warne", "Anil Kumble", "James Anderson"] },
    { q: "Who won the 2011 Cricket World Cup?", a: "India", c: ["Sri Lanka", "Australia", "Pakistan"] },
    { q: "Who has scored the most runs in Test cricket?", a: "Sachin Tendulkar", c: ["Ricky Ponting", "Brian Lara", "Jacques Kallis"] },
    { q: "Which country hosted the 2019 Cricket World Cup?", a: "England", c: ["India", "Australia", "South Africa"] },
    { q: "What is the maximum number of overs in an ODI match?", a: "50", c: ["20", "40", "60"] },
    { q: "Who is known as the 'Rawalpindi Express'?", a: "Shoaib Akhtar", c: ["Wasim Akram", "Waqar Younis", "Imran Khan"] },
    { q: "Which Indian player is called 'Captain Cool'?", a: "MS Dhoni", c: ["Virat Kohli", "Kapil Dev", "Rohit Sharma"] },
    { q: "Who bowled the first ball in IPL history?", a: "Praveen Kumar", c: ["Lasith Malinga", "Brett Lee", "Zaheer Khan"] },
    { q: "Which country invented cricket?", a: "England", c: ["India", "Australia", "South Africa"] },
    { q: "Who has the highest individual score in ODI cricket?", a: "Rohit Sharma", c: ["Martin Guptill", "Virender Sehwag", "Chris Gayle"] },
    { q: "Who won the ICC Champions Trophy in 2017?", a: "Pakistan", c: ["India", "England", "Australia"] },
    { q: "How many stumps are there in a wicket?", a: "3", c: ["2", "4", "5"] },
    { q: "Who is called the 'Universe Boss'?", a: "Chris Gayle", c: ["AB de Villiers", "Andre Russell", "Dwayne Bravo"] },
    { q: "Which batsman has hit the most sixes in international cricket?", a: "Chris Gayle", c: ["Shahid Afridi", "MS Dhoni", "Rohit Sharma"] },
    { q: "Which ground is known as the 'Home of Cricket'?", a: "Lord's", c: ["MCG", "Eden Gardens", "SCG"] },
    { q: "Who captained India in the 1983 World Cup?", a: "Kapil Dev", c: ["Sunil Gavaskar", "Mohinder Amarnath", "Ravi Shastri"] },
    { q: "Who was the first player to score a double century in ODI cricket?", a: "Sachin Tendulkar", c: ["Virender Sehwag", "Rohit Sharma", "Chris Gayle"] },
    { q: "Which bowler delivered the fastest recorded ball in cricket history?", a: "Shoaib Akhtar", c: ["Brett Lee", "Shaun Tait", "Jeff Thomson"] },
    { q: "Who has the most hundreds in ODI cricket?", a: "Sachin Tendulkar", c: ["Ricky Ponting", "Virat Kohli", "Sanath Jayasuriya"] },
    { q: "Which team won the first ever T20 World Cup?", a: "India", c: ["Pakistan", "Australia", "Sri Lanka"] },
    { q: "Who scored the fastest ODI century?", a: "AB de Villiers", c: ["Corey Anderson", "Shahid Afridi", "Brian Lara"] },
    { q: "Which Indian bowler took a hat-trick in World Cup 2019?", a: "Mohammed Shami", c: ["Jasprit Bumrah", "Bhuvneshwar Kumar", "Yuzvendra Chahal"] },
    { q: "How many balls are there in an over?", a: "6", c: ["8", "4", "5"] },
    { q: "Who won the 2021 ICC World Test Championship?", a: "New Zealand", c: ["India", "Australia", "England"] },
    { q: "Who was the first cricketer to hit six sixes in an over in international cricket?", a: "Herschelle Gibbs", c: ["Yuvraj Singh", "Sir Garfield Sobers", "Kieron Pollard"] },
    { q: "Who is the only player to have captained and coached his team to World Cup wins?", a: "Ricky Ponting", c: ["Clive Lloyd", "Kapil Dev", "Allan Border"] },
    { q: "Which cricketer is nicknamed 'Boom Boom'?", a: "Shahid Afridi", c: ["Wasim Akram", "Chris Gayle", "Brendon McCullum"] },
    { q: "Which wicketkeeper has the most dismissals in Test cricket?", a: "Mark Boucher", c: ["Adam Gilchrist", "MS Dhoni", "Ian Healy"] },
    { q: "Who is the youngest player to score a century in international cricket?", a: "Shahid Afridi", c: ["Sachin Tendulkar", "Prithvi Shaw", "Usman Ghani"] },
    { q: "Which bowler has taken the most wickets in IPL history?", a: "Dwayne Bravo", c: ["Lasith Malinga", "Amit Mishra", "Sunil Narine"] },
    { q: "Which Indian cricket stadium has the largest seating capacity?", a: "Narendra Modi Stadium", c: ["Eden Gardens", "Wankhede Stadium", "M. A. Chidambaram Stadium"] },
    { q: "Who hit the winning runs for India in the 2011 World Cup final?", a: "MS Dhoni", c: ["Yuvraj Singh", "Gautam Gambhir", "Virat Kohli"] },
    { q: "Which player has scored 400 runs in a single Test innings?", a: "Brian Lara", c: ["Matthew Hayden", "Virender Sehwag", "Don Bradman"] },
    { q: "Who was the first captain to lift the World Cup twice?", a: "Clive Lloyd", c: ["Ricky Ponting", "MS Dhoni", "Steve Waugh"] },
    { q: "Which female cricketer has the most ODI runs?", a: "Mithali Raj", c: ["Charlotte Edwards", "Belinda Clark", "Suzie Bates"] },
    { q: "Who was the first bowler to take a hat-trick in World Cup history?", a: "Chetan Sharma", c: ["Saqlain Mushtaq", "Chaminda Vaas", "Lasith Malinga"] },
    { q: "Which country won the 2015 Cricket World Cup?", a: "Australia", c: ["New Zealand", "India", "Sri Lanka"] },
    { q: "Who scored the first ever T20 International century?", a: "Chris Gayle", c: ["Brendon McCullum", "Suresh Raina", "Aaron Finch"] },
    { q: "Which Indian cricketer took 10 wickets in a single Test innings?", a: "Anil Kumble", c: ["Harbhajan Singh", "Kapil Dev", "Jasprit Bumrah"] },
    { q: "Who was the first cricketer to reach 10,000 ODI runs?", a: "Sachin Tendulkar", c: ["Viv Richards", "Sourav Ganguly", "Ricky Ponting"] },
    { q: "Which team is called the 'Baggy Greens'?", a: "Australia", c: ["England", "South Africa", "New Zealand"] },
    { q: "Who holds the record for the most Test double centuries?", a: "Don Bradman", c: ["Sachin Tendulkar", "Brian Lara", "Kumar Sangakkara"] },
    { q: "Which bowler has the best bowling figures in a single ODI?", a: "Chaminda Vaas", c: ["Glenn McGrath", "Shahid Afridi", "Muttiah Muralitharan"] },
    { q: "Who was the first Indian captain to win a Test series in Australia?", a: "Virat Kohli", c: ["MS Dhoni", "Sourav Ganguly", "Kapil Dev"] },
    { q: "Which Indian cricketer is known as 'The Wall'?", a: "Rahul Dravid", c: ["VVS Laxman", "Sourav Ganguly", "Cheteshwar Pujara"] },
    { q: "Who was the first batsman to reach 10,000 Test runs?", a: "Sunil Gavaskar", c: ["Allan Border", "Sachin Tendulkar", "Brian Lara"] }
  ],
  "General Knowledge": [
    { q: "What is the largest planet in our Solar System?", a: "Jupiter", c: ["Mars", "Saturn", "Earth"] },
    { q: "Who wrote 'Romeo and Juliet'?", a: "William Shakespeare", c: ["Charles Dickens", "Jane Austen", "Mark Twain"] },
    { q: "Which element has the chemical symbol 'O'?", a: "Oxygen", c: ["Gold", "Iron", "Silver"] },
    { q: "How many continents are there?", a: "7", c: ["5", "6", "8"] },
    { q: "What is the boiling point of water?", a: "100°C", c: ["90°C", "80°C", "110°C"] },
    { q: "What year did the Titanic sink?", a: "1912", c: ["1911", "1905", "1915"] },
    { q: "Who painted the Mona Lisa?", a: "Leonardo da Vinci", c: ["Vincent van Gogh", "Claude Monet", "Pablo Picasso"] },
    { q: "Which planet is closest to the sun?", a: "Mercury", c: ["Venus", "Mars", "Earth"] },
    { q: "What is the hardest natural substance?", a: "Diamond", c: ["Gold", "Iron", "Graphite"] },
    { q: "Who is the founder of Microsoft?", a: "Bill Gates", c: ["Steve Jobs", "Mark Zuckerberg", "Larry Page"] },
    { q: "What is H2O commonly known as?", a: "Water", c: ["Oxygen", "Hydrogen", "Salt"] },
    { q: "Who discovered gravity?", a: "Isaac Newton", c: ["Albert Einstein", "Galileo Galilei", "Nikola Tesla"] },
    { q: "What is the tallest mountain in the world?", a: "Mount Everest", c: ["K2", "Kangchenjunga", "Makalu"] },
    { q: "Who wrote 'Harry Potter'?", a: "J.K. Rowling", c: ["Roald Dahl", "C.S. Lewis", "Stephen King"] },
    { q: "What is the currency of Japan?", a: "Yen", c: ["Won", "Yuan", "Dollar"] },
    { q: "Which language has the most native speakers?", a: "Mandarin Chinese", c: ["English", "Hindi", "Spanish"] },
    { q: "Who invented the telephone?", a: "Alexander Graham Bell", c: ["Thomas Edison", "Nikola Tesla", "James Watt"] },
    { q: "Which organ pumps blood around the body?", a: "Heart", c: ["Liver", "Kidney", "Lungs"] },
    { q: "What is the main ingredient in guacamole?", a: "Avocado", c: ["Tomato", "Potato", "Onion"] },
    { q: "Who is the Greek god of thunder?", a: "Zeus", c: ["Apollo", "Hades", "Poseidon"] },
    { q: "What is the largest mammal?", a: "Blue Whale", c: ["African Elephant", "Giraffe", "Hippopotamus"] },
    { q: "What is the smallest prime number?", a: "2", c: ["1", "3", "5"] },
    { q: "Who painted 'Starry Night'?", a: "Vincent van Gogh", c: ["Pablo Picasso", "Claude Monet", "Salvador Dalí"] },
    { q: "Which metal is liquid at room temperature?", a: "Mercury", c: ["Gold", "Silver", "Copper"] },
    { q: "What country gifted the Statue of Liberty to the USA?", a: "France", c: ["England", "Spain", "Italy"] },
    { q: "What is the capital of Canada?", a: "Ottawa", c: ["Toronto", "Vancouver", "Montreal"] },
    { q: "What is the longest river in the world?", a: "Nile", c: ["Amazon", "Yangtze", "Mississippi"] },
    { q: "Which planet is known as the Red Planet?", a: "Mars", c: ["Earth", "Jupiter", "Venus"] },
    { q: "How many colors are there in a rainbow?", a: "7", c: ["6", "8", "5"] },
    { q: "Who is the author of 'The Hobbit'?", a: "J.R.R. Tolkien", c: ["C.S. Lewis", "J.K. Rowling", "George Orwell"] },
    { q: "What is the largest ocean?", a: "Pacific Ocean", c: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean"] },
    { q: "What is the main gas found in the air we breathe?", a: "Nitrogen", c: ["Oxygen", "Carbon Dioxide", "Hydrogen"] },
    { q: "Which country is known as the Land of the Rising Sun?", a: "Japan", c: ["China", "South Korea", "Vietnam"] },
    { q: "Who invented the light bulb?", a: "Thomas Edison", c: ["Nikola Tesla", "James Watt", "Alexander Graham Bell"] },
    { q: "How many sides does a hexagon have?", a: "6", c: ["5", "7", "8"] },
    { q: "What is the chemical symbol for gold?", a: "Au", c: ["Ag", "Gd", "Fe"] },
    { q: "Which city hosted the 2012 Summer Olympics?", a: "London", c: ["Beijing", "Rio de Janeiro", "Athens"] },
    { q: "What is the freezing point of water?", a: "0°C", c: ["-10°C", "32°C", "10°C"] },
    { q: "Which animal is known as the Ship of the Desert?", a: "Camel", c: ["Horse", "Donkey", "Elephant"] },
    { q: "What is the main language spoken in Brazil?", a: "Portuguese", c: ["Spanish", "French", "English"] },
    { q: "Who is the current President of the USA (as of 2023)?", a: "Joe Biden", c: ["Donald Trump", "Barack Obama", "George Bush"] },
    { q: "What is the capital of Italy?", a: "Rome", c: ["Milan", "Venice", "Florence"] },
    { q: "Which vitamin is produced when a person is exposed to sunlight?", a: "Vitamin D", c: ["Vitamin A", "Vitamin B", "Vitamin C"] },
    { q: "Who wrote 'Pride and Prejudice'?", a: "Jane Austen", c: ["Emily Brontë", "Charlotte Brontë", "Mary Shelley"] },
    { q: "What is the smallest country in the world?", a: "Vatican City", c: ["Monaco", "Nauru", "San Marino"] },
    { q: "Which planet has the most moons?", a: "Saturn", c: ["Jupiter", "Uranus", "Neptune"] },
    { q: "Who discovered America?", a: "Christopher Columbus", c: ["Vasco da Gama", "Ferdinand Magellan", "James Cook"] },
    { q: "What is the most populous country in the world?", a: "China", c: ["India", "USA", "Indonesia"] },
    { q: "What is the name of the fairy in Peter Pan?", a: "Tinker Bell", c: ["Wendy", "Cinderella", "Ariel"] },
    { q: "How many teeth does an adult human have?", a: "32", c: ["28", "30", "36"] }
  ]
};

const QUESTIONS_PER_GAME = 10;
const categories = Object.keys(questionBank);

let currentQuestions = [];
let currentIndex = 0;
let score = 0;

const startBtn = document.getElementById("start-btn");
const questionSection = document.getElementById("question-section");
const questionCountElem = document.getElementById("question-count");
const categoryElem = document.getElementById("category");
const questionElem = document.getElementById("question");
const choicesElem = document.getElementById("choices");
const nextBtn = document.getElementById("next-btn");
const resultSection = document.getElementById("result-section");
const scoreElem = document.getElementById("score");
const restartBtn = document.getElementById("restart-btn");

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}

function getRandomQuestions() {
  // Collect all questions from all categories
  let pool = [];
  categories.forEach(cat => {
    questionBank[cat].forEach(q => pool.push({ ...q, category: cat }));
  });
  shuffle(pool);
  return pool.slice(0, QUESTIONS_PER_GAME);
}

function showQuestion() {
  const qObj = currentQuestions[currentIndex];
  questionCountElem.textContent = `Question ${currentIndex + 1} of ${QUESTIONS_PER_GAME}`;
  categoryElem.textContent = `Category: ${qObj.category}`;
  questionElem.textContent = qObj.q;

  // Combine correct and incorrect choices, shuffle
  let choices = [qObj.a, ...qObj.c];
  shuffle(choices);

  // Render choices
  choicesElem.innerHTML = "";
  choices.forEach(choice => {
    const btn = document.createElement("button");
    btn.textContent = choice;
    btn.className = "choice-btn";
    btn.onclick = () => selectAnswer(btn, choice === qObj.a);
    choicesElem.appendChild(btn);
  });
  nextBtn.style.display = "none";
}

function selectAnswer(btn, correct) {
  Array.from(choicesElem.children).forEach(b => {
    b.disabled = true;
    if (b.textContent === currentQuestions[currentIndex].a) {
      b.classList.add("correct");
    }
    if (b !== btn && b.textContent !== currentQuestions[currentIndex].a) {
      b.classList.add("incorrect");
    }
  });
  if (correct) {
    btn.classList.add("correct");
    score++;
  } else {
    btn.classList.add("incorrect");
  }
  nextBtn.style.display = "inline-block";
}

function nextQuestion() {
  currentIndex++;
  if (currentIndex < QUESTIONS_PER_GAME) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  questionSection.style.display = "none";
  resultSection.style.display = "block";
  scoreElem.textContent = `Your score: ${score} out of ${QUESTIONS_PER_GAME}`;
}

function startGame() {
  score = 0;
  currentIndex = 0;
  currentQuestions = getRandomQuestions();
  document.getElementById("start-btn").style.display = "none";
  resultSection.style.display = "none";
  questionSection.style.display = "block";
  showQuestion();
}

function restartGame() {
  startGame();
}

startBtn.onclick = startGame;
nextBtn.onclick = nextQuestion;
restartBtn.onclick = restartGame;