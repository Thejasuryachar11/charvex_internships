// 30 aptitude / logical reasoning MCQs. answer is the index of the correct option.
export interface Question {
  q: string;
  options: string[];
  answer: number;
}

export const QUESTIONS: Question[] = [
  { q: "If 5x − 3 = 22, what is x?", options: ["3", "4", "5", "6"], answer: 2 },
  { q: "Find the next number: 2, 6, 12, 20, 30, ?", options: ["40", "42", "44", "46"], answer: 1 },
  { q: "A train 150 m long crosses a pole in 15 s. Its speed in km/h is:", options: ["27", "36", "45", "54"], answer: 1 },
  { q: "If RED is coded as 27, GREEN as 46, what is YELLOW?", options: ["88", "92", "98", "104"], answer: 2 },
  { q: "A man buys an item at ₹500 and sells at ₹600. Profit %?", options: ["10%", "15%", "20%", "25%"], answer: 2 },
  { q: "Which is the odd one out?", options: ["January", "February", "April", "November"], answer: 1 },
  { q: "Simplify: 12 ÷ 4 + 3 × 2 − 1", options: ["8", "9", "10", "11"], answer: 0 },
  { q: "Pointing to a man, Rita said, \"He is the son of my mother's only son.\" Who is the man to Rita?", options: ["Brother", "Cousin", "Son", "Nephew"], answer: 2 },
  { q: "If A = 1, B = 2, C = 3 ... then CAB = ?", options: ["312", "321", "123", "213"], answer: 0 },
  { q: "What comes next? AZ, BY, CX, DW, ?", options: ["EV", "EU", "FV", "EW"], answer: 0 },
  { q: "20% of 250 is:", options: ["25", "40", "50", "60"], answer: 2 },
  { q: "If 3 pens cost ₹45, how much do 8 pens cost?", options: ["₹100", "₹110", "₹120", "₹125"], answer: 2 },
  { q: "Average of 10, 20, 30, 40, 50 is:", options: ["25", "30", "35", "40"], answer: 1 },
  { q: "If today is Wednesday, what day will it be after 100 days?", options: ["Thursday", "Friday", "Saturday", "Sunday"], answer: 1 },
  { q: "Which number is divisible by both 6 and 9?", options: ["36", "45", "54", "63"], answer: 2 },
  { q: "Synonym of 'Ephemeral':", options: ["Lasting", "Brief", "Eternal", "Strong"], answer: 1 },
  { q: "Antonym of 'Benevolent':", options: ["Kind", "Cruel", "Generous", "Caring"], answer: 1 },
  { q: "Choose correct sentence:", options: ["He don't like it.", "He doesn't likes it.", "He doesn't like it.", "He not like it."], answer: 2 },
  { q: "Find the missing: 1, 4, 9, 16, ?, 36", options: ["20", "24", "25", "30"], answer: 2 },
  { q: "If √x = 9, then x = ?", options: ["27", "72", "81", "99"], answer: 2 },
  { q: "A clock shows 3:15. The angle between hour and minute hand is:", options: ["0°", "7.5°", "15°", "22.5°"], answer: 1 },
  { q: "Which is NOT a programming language?", options: ["Python", "HTML", "Java", "Ruby"], answer: 1 },
  { q: "SQL stands for:", options: ["Structured Query Language", "Simple Query Language", "Sequential Query Language", "Standard Question Language"], answer: 0 },
  { q: "RAM stands for:", options: ["Read Access Memory", "Random Access Memory", "Run Active Memory", "Random Available Memory"], answer: 1 },
  { q: "HTTP port number is:", options: ["21", "25", "80", "443"], answer: 2 },
  { q: "Which company developed Java?", options: ["Microsoft", "Sun Microsystems", "Apple", "Google"], answer: 1 },
  { q: "Time = Distance / ?", options: ["Speed", "Mass", "Force", "Acceleration"], answer: 0 },
  { q: "If a:b = 2:3 and b:c = 4:5, then a:c =", options: ["8:15", "2:5", "4:5", "3:5"], answer: 0 },
  { q: "Capital of Karnataka is:", options: ["Mysuru", "Bengaluru", "Mangaluru", "Hubballi"], answer: 1 },
  { q: "Which planet is known as the Red Planet?", options: ["Venus", "Jupiter", "Mars", "Saturn"], answer: 2 },
];

export const PASS_MARK = 25;

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
