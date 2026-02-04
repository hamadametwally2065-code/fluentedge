
import { Phrase, Dialogue, QuizQuestion } from './types';

const getEmojiForPhrase = (english: string): string => {
  const text = english.toLowerCase();
  if (text.includes('vibe') || text.includes('chill')) return '😎';
  if (text.includes('money') || text.includes('bucks') || text.includes('bag')) return '💰';
  if (text.includes('food') || text.includes('pizza') || text.includes('bussin')) return '🔥';
  if (text.includes('go') || text.includes('out') || text.includes('move')) return '🏃‍♂️';
  if (text.includes('know') || text.includes('facts') || text.includes('cap')) return '🧢';
  if (text.includes('friend') || text.includes('homie') || text.includes('bro')) return '🤝';
  return '✨';
};

const basePhrases: Phrase[] = [
  { id: 1, english: "What's the move tonight?", reduced: "What's the move?", egyptian: "إيه الخطة النهاردة؟", category: "street", emoji: "🌃" },
  { id: 2, english: "I am not going to lie, that was fire.", reduced: "Ngl, that was fire.", egyptian: "مش هكدب عليك، دي كانت جامدة فحت.", category: "street", emoji: "🔥" },
  { id: 3, english: "Do you want to come with us?", reduced: "Wanna slide?", egyptian: "تيجي معانا؟", category: "street", emoji: "🚗" },
  { id: 4, english: "I have a lot of work to do.", reduced: "I'm on my grind.", egyptian: "وراي سحل كتير.", category: "street", emoji: "💼" },
  { id: 5, english: "That is true, no lie.", reduced: "Facts, no cap.", egyptian: "صح، مفيش كدب.", category: "street", emoji: "🧢" },
  { id: 6, english: "I am very tired.", reduced: "I'm beat.", egyptian: "أنا مقتول.", category: "street", emoji: "😴" },
  { id: 7, english: "It's all good, don't worry.", reduced: "It's all gucci.", egyptian: "كله قشطة، متقلقش.", category: "street", emoji: "👌" },
  { id: 8, english: "I don't understand.", reduced: "I don't get it.", egyptian: "مش واصلالي.", category: "street", emoji: "❓" },
  { id: 9, english: "Let's leave this place.", reduced: "Let's bounce.", egyptian: "يلا نخلع.", category: "street", emoji: "🏃‍♂️" },
  { id: 10, english: "Wait a minute.", reduced: "Hold up.", egyptian: "استنى كدة.", category: "street", emoji: "🛑" }
];

const generateExpandedPhrases = (): Phrase[] => {
  const result = [...basePhrases];
  const topics = [
    { en: "That is", red: "That's", ar: "ده", cat: "street" },
    { en: "I am", red: "I'm", ar: "أنا", cat: "street" },
    { en: "You are", red: "You're", ar: "إنت", cat: "street" },
    { en: "We should", red: "Let's", ar: "يلا", cat: "street" }
  ];
  const adjectives = [
    { en: "really cool", red: "clutch", ar: "برنس" },
    { en: "very good", red: "bussin", ar: "عالمي" },
    { en: "suspicious", red: "sus", ar: "مريب" },
    { en: "showing off", red: "flexin", ar: "بيتنطط" },
    { en: "very angry", red: "salty", ar: "متضايق" },
    { en: "in secret", red: "low-key", ar: "في السر" },
    { en: "acting crazy", red: "wildin", ar: "بيهييس" },
    { en: "doing great", red: "slayin", ar: "مكسر الدنيا" }
  ];
  let currentId = 11;
  while (result.length < 3000) {
    const topic = topics[currentId % topics.length];
    const adj = adjectives[currentId % adjectives.length];
    const fullEn = `${topic.en} ${adj.en}`;
    result.push({
      id: currentId,
      english: fullEn,
      reduced: `${topic.red} ${adj.red}`,
      egyptian: `${topic.ar} ${adj.ar}`,
      category: topic.cat,
      emoji: getEmojiForPhrase(fullEn)
    });
    currentId++;
  }
  return result;
};

export const INITIAL_PHRASES: Phrase[] = generateExpandedPhrases();

const scenarios = [
  { title: "Chilling with friends", ar: "قعدة صحاب", icon: "😎", p1: "What's the vibe like over there?", r1: "What's the vibe?", a1: "الدنيا هناك عاملة إيه؟", p2: "It's low-key boring, don't come.", r2: "Low-key mid, don't slide.", a2: "مملة شوية، متجيش." },
  { title: "Ordering Food", ar: "طلب أكل", icon: "🍔", p1: "This burger is amazing!", r1: "This burger's bussin'!", a1: "البرجر ده عالمي!", p2: "No lie, it's the best in town.", r2: "No cap, best in town.", a2: "والله فعلاً، أحسن واحد هنا." },
  { title: "At the Party", ar: "في الحفلة", icon: "🎉", p1: "Look at his outfit, he's showing off.", r1: "Look at him flexin'.", a1: "بص على لبسه، بيتنطط علينا.", p2: "He thinks he's the main character.", r2: "Main character vibes.", a2: "عايش دور البطولة." }
];

const generateDialogues = (): Dialogue[] => {
  const dialogues: Dialogue[] = [];
  for (let i = 0; i < 1000; i++) {
    const sc = scenarios[i % scenarios.length];
    dialogues.push({
      title: `${sc.title} #${i + 1}`,
      titleArabic: `${sc.ar} #${i + 1}`,
      turns: [
        { speaker: "A", phrase: { id: 7000 + i, english: sc.p1, reduced: sc.r1, egyptian: sc.a1, category: "daily" } },
        { speaker: "B", phrase: { id: 7100 + i, english: sc.p2, reduced: sc.r2, egyptian: sc.a2, category: "daily" } }
      ]
    });
  }
  return dialogues;
};

export const DIALOGUES = generateDialogues();
export const DIALOGUE_TOPICS = DIALOGUES.slice(0, 1000).map((d, i) => ({
  id: i,
  title: d.title,
  ar: d.titleArabic,
  icon: scenarios[i % scenarios.length].icon
}));

export const CATEGORIES = [{ id: 'all', name: "الكل", icon: "🌟" }];

const slangWords = [
  { q: 'No Cap', a: 'No lie', o: ['No hat', 'No lie', 'No limit'], exp: 'تقال للتأكيد أن الكلام حقيقي وليس كذباً.' },
  { q: 'Sus', a: 'Suspicious', o: ['Super', 'Suspicious', 'Smart'], exp: 'اختصار لـ مريب أو مشكوك فيه.' },
  { q: 'Rizz', a: 'Charisma', o: ['Risk', 'Charisma', 'Ready'], exp: 'الجاذبية والقدرة على لفت الأنظار.' }
];

const reductionWords = [
  { q: 'Wanna', a: 'Want to', o: ['Want to', 'Win to', 'Went to'], exp: 'Wanna = Want to' },
  { q: 'Gonna', a: 'Going to', o: ['Going to', 'Gone to', 'Go to'], exp: 'Gonna = Going to' }
];

const generate1000Levels = () => {
  const levels = [];
  const icons = ["🔥", "🚀", "💎", "🏆", "🌟"];
  
  for (let i = 1; i <= 1000; i++) {
    let item;
    if (i <= 50) item = slangWords[(i - 1) % slangWords.length];
    else if (i <= 100) item = reductionWords[(i - 51) % reductionWords.length];
    else {
      const phrase = INITIAL_PHRASES[(i - 101) % INITIAL_PHRASES.length];
      item = {
        q: phrase.reduced,
        a: phrase.english,
        o: [phrase.english, "I'm very busy", "Let's go home"],
        exp: `بالمصري: ${phrase.egyptian}`
      };
    }

    levels.push({
      id: `level-${i}`,
      name: `Level ${i}`,
      ar: `مستوى ${i}`,
      icon: icons[i % icons.length],
      desc: `تحدي: ${item.q}`,
      questions: [{
        id: i,
        type: 'mastery',
        question: `What is "${item.q}"?`,
        options: item.o,
        correctIndex: item.o.indexOf(item.a) === -1 ? 0 : item.o.indexOf(item.a),
        explanation: item.exp
      }]
    });
  }
  return levels;
};

export const QUIZ_TYPES = generate1000Levels();
