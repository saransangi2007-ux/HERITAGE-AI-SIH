import { KONARK } from "../data/konark";

interface Answer {
  text: string;
  sources?: { title: string; url?: string }[];
}

const link = (label: string, url: string) => ({ title: label, url });

const isAboutNalanda = (q: string) =>
  /nalanda|mahavihara|sariputra|sariputta|buddhist|university/i.test(q);

const NALANDA_FAQ: { match: RegExp; answer: Answer; priority?: number }[] = [
  {
    match: /(who|builder).*(built|build|construct|found|founder)|(built|build|found|found).*(who)/i,
    answer: {
      text: "Nalanda was traditionally founded by the Gupta king Kumaragupta I in the early 5th century (c. 427 CE). It was greatly expanded by later Gupta rulers and, from the 8th century, by the Pala dynasty.",
      sources: [link("UNESCO — Nalanda Mahavihara", "https://whc.unesco.org/en/list/1502/")],
    },
  },
  {
    match: /when.*(built|build|found|construct)|how old|age|date/i,
    answer: {
      text: "Nalanda was founded in the early 5th century CE (c. 427) and flourished for about 800 years until its destruction around c. 1193 CE. It reached its greatest extent under the Palas between the 8th and 12th centuries.",
      sources: [link("UNESCO — Nalanda Mahavihara", "https://whc.unesco.org/en/list/1502/")],
    },
  },
  {
    match: /(destroy|burn|attack|invad|decline|end)/i,
    answer: {
      text: "Nalanda is traditionally said to have been destroyed around c. 1193 CE by the forces of Bakhtiyar Khalji, when its libraries were burned and monks dispersed. Scholars note the traditional account is debated, but the site was clearly abandoned in the 13th century. After centuries of rain, vegetation and brick robbery, only the lower courses of the buildings survived.",
      sources: [link("ASI excavation reports", "https://asi.nic.in")],
    },
  },
  {
    match: /(how many|monk|student|people studied|scholar)/i,
    answer: {
      text: "The Chinese pilgrim Xuanzang, who studied at Nalanda around 635 CE, described thousands of monks and students living and learning there, with teachers renowned across Asia. It is regarded as one of the earliest planned university campuses in the world.",
      sources: [link("Xuanzang, Da Tang Xiyu Ji", "https://en.wikipedia.org/wiki/Nalanda")],
    },
  },
  {
    match: /(xuanzang|hsuan|yijing|faxian|fa-?hsien|pilgrim)/i,
    answer: {
      text: "Three Chinese pilgrims document Nalanda: Faxian (c. 400 CE) noted the monastery; Xuanzang (c. 635 CE) described tall towers, connected monasteries and thousands of monks; and Yijing (late 7th century) recorded daily teaching life. Xuanzang's account is a key source for the lost upper storeys.",
      sources: [link("Xuanzang's travel account", "https://en.wikipedia.org/wiki/Nalanda")],
    },
  },
  {
    match: /(excavat|archaeolog|stupa|sariputra|temple 3|terrace)/i,
    answer: {
      text: "ASI excavations between 1915 and 1937 revealed the full plan: the Stupa of Sariputra (Temple 3) with its surviving terraces and stairways, monastery blocks with courtyard shrines, lecture halls, the tank and hundreds of votive stupas. The lower terraces are Verified evidence; the upper stupa tower is reconstructed at 78% confidence (Inferred).",
      sources: [link("ASI excavation reports", "https://asi.nic.in")],
    },
  },
  {
    match: /(style|architectur|brick|material|gupta|pala)/i,
    answer: {
      text: "Nalanda is a Buddhist monastic complex built largely in brick with stone facing, lime plaster and terracotta decoration, following Gupta–Pala architectural traditions: cells around courtyard shrines, terraced stupas, pillared verandas and arched niches.",
      sources: [link("UNESCO — Nalanda Mahavihara", "https://whc.unesco.org/en/list/1502/")],
    },
  },
  {
    match: /(reconstruct|ai|digital twin|3d)/i,
    answer: {
      text: "Nalanda's reconstruction is constrained by excavation evidence and pilgrim accounts: the courtyards (91% Verified) and stupa terraces are well-supported, while the upper storeys and roofs (58% Speculative) are probable hypotheses built from comparable sites such as Somapura Mahavihara and Bodh Gaya.",
      sources: [link("3D digital twin", "/monuments/nalanda/3d")],
    },
  },
  {
    match: /(unesco|world heritage)/i,
    answer: {
      text: "Nalanda Mahavihara was inscribed as a UNESCO World Heritage Site in 2016 as the earliest planned university campus in India and a symbol of the knowledge tradition of ancient India.",
      sources: [link("UNESCO — Nalanda Mahavihara", "https://whc.unesco.org/en/list/1502/")],
    },
  },
  {
    match: /(today|current|now|condition|state|surviving|ruin)/i,
    answer: {
      text: "Today Nalanda is an open-air archaeological park: brick cells, stupa terraces, courtyards and pathways are exposed and consolidated by the ASI, and the Nalanda Archaeological Museum houses seals, bronzes, terracottas and sculptures from the site.",
      sources: [link("Nalanda Archaeological Museum", "https://asi.nic.in")],
    },
  },
  {
    match: /(confidence|verified|inferred|speculative|percent|%)/i,
    answer: {
      text: "Each reconstructed component carries a confidence score and a Verified / Inferred / Speculative classification. For example the excavated courtyards score 91% (Verified), the Stupa of Sariputra 78% (Inferred), and the lost upper storeys 58% (Speculative) — the reconstruction never claims certainty.",
      sources: [link("Confidence analysis", "/monuments/nalanda/confidence")],
    },
  },
];

const FAQ: { match: RegExp; answer: Answer; priority?: number }[] = [
  {
    match: /(who|builder).*(built|build|construct)|(built|build|construct).*(who)/i,
    answer: {
      text: "The Sun Temple at Konark was built by King Narasimhadeva I of the Eastern Ganga dynasty, around c. 1249–1255 CE.",
      sources: [link("ASI — Konarak (Debala Mitra)", "https://asi.nic.in")],
    },
  },
  {
    match: /when.*(built|build|construct)|how old|age|date|century.*(built|build)/i,
    answer: {
      text: "The temple was constructed in the mid-13th century — c. 1249–1255 CE — during the reign of Narasimhadeva I. An inscription dated 1264 CE at the temple records royal endowments.",
      sources: [link("ASI epigraphy (1264 CE inscription)", "https://asi.nic.in")],
    },
  },
  {
    match: /(architectural style|style|architecture|kalinga|school of)/i,
    answer: {
      text: "Konark is built in the Kalinga (Odishan) school of temple architecture — designed as a colossal chariot of the Sun God with 24 carved stone wheels and 7 sculpted horses.",
      sources: [link("Debala Mitra, 'Konarak' (ASI)", "https://asi.nic.in")],
    },
  },
  {
    match: /(why|how|reason).*(damag|collaps|ruin|destroy)|(damag|collaps|ruin).*(why|how|reason)/i,
    answer: {
      text: "The main tower (vimana) is believed to have collapsed in the 17th century. A 1627 Persian account describes the temple as still complete. Scholars cite a combination of structural failure, lightning, coastal weathering and possible attack. The rest of the damage is from centuries of monsoon rain, salinity, vegetation and salvage.",
      sources: [
        link("Debala Mitra, 'Konarak' (ASI)", "https://asi.nic.in"),
        link("UNESCO — Sun Temple, Konarak", "https://whc.unesco.org/en/list/246/"),
      ],
    },
  },
  {
    match: /(how.*(reconstruct|ai)|reconstruct.*(how|work)|pipeline|process|engine)/i,
    answer: {
      text: "The reconstruction pipeline ingests present-day photographs, historical photographs (e.g. the 1890 survey view), sketches, architectural plans, research documents and information about similar Kalinga temples. It detects surviving structure, identifies missing regions, analyses Kalinga architectural grammar, retrieves historical evidence, generates a probable reconstruction, then computes per-component confidence before expert validation.",
      sources: [link("SW View Konark 1890", "https://commons.wikimedia.org/wiki/File:SW_View_Konark_1890.jpg")],
    },
  },
  {
    match: /(what evidence|evidence.*(support|for)|which evidence|prove)/i,
    answer: {
      text: "Evidence includes the surviving platform and all 24 wheels (verified), the 1890 survey photograph, J. D. Beglar's 1871–78 survey, James Fergusson's 1876 account, the 1264 CE inscription, the 1627 Persian description of the complete temple, ASI excavation records, and comparison with surviving Kalinga temples like Lingaraja and Mukteswar.",
      sources: [link("Beglar survey reports", "https://archive.org"), link("Fergusson, 1876", "https://archive.org")],
    },
  },
  {
    match: /(what.*(confidence|percent|%|score)|confidence.*(mean|what)|82%|how sure)/i,
    answer: {
      text: "Confidence is a per-component probability that the reconstruction reflects the monument's original appearance, given available evidence. It is not certainty. For example: the 24 chariot wheels score 96% (Verified — they survive), while the lost main tower scores 62% (Inferred) and individual missing sculptures 52% (Speculative). High confidence = direct evidence; low confidence = inference or hypothesis.",
      sources: [link("Confidence analysis", "/monuments/konark/confidence")],
    },
  },
  {
    match: /(24|twenty-four|twenty four).*(wheel)|wheel.*(24|twenty)/i,
    answer: {
      text: "The temple is designed as Surya's chariot with 24 stone wheels (12 pairs), each about 3 m in diameter and elaborately carved with spokes, hubs and rims. All 24 survive in situ.",
      sources: [link("Wheels of Konark (photo)", "https://commons.wikimedia.org/wiki/File:One_of_the_24_wheels_of_Konark_Sun_Temple.jpg")],
    },
  },
  {
    match: /(horse|seven)/i,
    answer: {
      text: "The chariot is drawn by seven sculpted horses, believed to represent the seven days of the week. One colossal horse statue survives, and the group's design is documented in 19th-century photographs. Reconstruction confidence for the full group is 66% (Inferred).",
      sources: [link("SW View Konark 1890", "https://commons.wikimedia.org/wiki/File:SW_View_Konark_1890.jpg")],
    },
  },
  {
    match: /(black pagoda|black|pagoda)/i,
    answer: {
      text: "European sailors in the early 19th century called Konark the 'Black Pagoda', using its towering silhouette as a landmark — the light stone appearing dark against the coastal sky.",
      sources: [link("UNESCO — Sun Temple, Konarak", "https://whc.unesco.org/en/list/246/")],
    },
  },
  {
    match: /(unesco|world heritage)/i,
    answer: {
      text: "Konark was inscribed as a UNESCO World Heritage Site in 1984 for its outstanding universal value as a masterpiece of Kalinga architecture.",
      sources: [link("UNESCO — Sun Temple, Konarak", "https://whc.unesco.org/en/list/246/")],
    },
  },
  {
    match: /(aruna|pillar|stambha)/i,
    answer: {
      text: "The Aruna Stambha was a 33-ft freestanding monolith crowned by Aruna, charioteer of Surya. It stood before the temple but was moved to the Jagannath temple at Puri in the early 19th century. Its base socket survives at Konark.",
      sources: [link("ASI records", "https://asi.nic.in")],
    },
  },
  {
    match: /(current|today|now|condition|state|preserved|surviving|ruin)/i,
    answer: {
      text: "Today the sanctum tower is gone, but the jagamohana (assembly hall), its stepped pyramidal roof, the full chariot platform, all 24 wheels and thousands of sculptures survive. ASI manages the site and completed sand-filling consolidation of the sanctum in 2012 to prevent collapse.",
      sources: [link("ASI conservation reports", "https://asi.nic.in")],
    },
  },
  {
    match: /(accurate|exact|true|real|correct|100%)/i,
    answer: {
      text: "No reconstruction on HeritageAI claims to be historically 100% accurate. This is an evidence-aware probable reconstruction: components carry confidence scores and are classified Verified, Inferred or Speculative so you can judge which parts are well-supported and which are hypotheses.",
      sources: [link("About the confidence system", "/monuments/konark/confidence")],
    },
  },
  {
    match: /(verified|inferred|speculative|classification|level)/i,
    answer: {
      text: "Verified = directly supported by surviving fabric or strong historical evidence. Inferred = reconstructed from architectural patterns and comparative evidence. Speculative = AI interpretation where evidence is insufficient. These classifications appear on every reconstruction component.",
      sources: [link("Evidence explorer", "/monuments/konark/evidence")],
    },
  },
  {
    match: /(sculpture|art|carving|iconograph)/i,
    answer: {
      text: "Konark's sculpture is famed for its erotic panels, court scenes, musicians, dancers and astronomical imagery. Thousands of panels survive, giving high confidence (74%) for the overall decorative program, though upper-register figures are inferred.",
      sources: [link("13th-century sculptures (photo)", "https://commons.wikimedia.org/wiki/File:13th_Century_sculptures_at_Konark_Sun_Temple_Puri_district,_Odisha,_India.jpg")],
    },
  },
  {
    match: /(magnet|lodestone|stone.*(float|magnet)|suspended)/i,
    answer: {
      text: "A popular legend claims the temple's crowning lodestone magnetized the structure and once suspended stones in mid-air. It is a legend; scholars do not treat it as historically reliable, and it is not used as reconstruction evidence.",
      sources: [link("Debala Mitra, 'Konarak' (ASI)", "https://asi.nic.in")],
    },
  },
  {
    match: /(3d|digital twin|model)/i,
    answer: {
      text: "The 3D digital twin is a stylised, clearly-labelled demo model of the chariot temple, interactive in your browser. The production version will use photogrammetry of the current structure plus evidence-based reconstruction of missing parts.",
      sources: [link("3D viewer", "/monuments/konark/3d")],
    },
  },
  {
    match: /(add|another|other|monuments|coming soon)/i,
    answer: {
      text: "Konark (Odisha) and Nalanda (Bihar) are fully implemented with reconstruction, confidence analysis and interactive 3D twins. Khajuraho, Hampi, Thanjavur, Rani ki Vav, Ellora, Sanchi, Gol Gumbaz, the Taj Mahal, Qutub Minar, Charminar and Meenakshi are queued for reconstruction.",
    },
  },
  {
    match: /(thanks|thank you|thx)/i,
    answer: {
      text: "You're most welcome. HeritageAI is here to help you explore possible history — with the evidence always visible.",
    },
  },
];

const FALLBACK: Answer = {
  text: "I don't have reliable information to answer that within the current dataset. The Heritage Guide answers from curated heritage data only, and will not guess when evidence is insufficient. Try asking about Konark (its builder, date, style, damage or reconstruction) or Nalanda (its foundation, destruction, excavations or reconstruction).",
};

export function askHeritageGuide(question: string): Answer {
  const q = question.trim();
  if (!q) return FALLBACK;
  const lower = q.toLowerCase();

  const greeting = /^(hi|hello|hey|namaste|hii|yo)\b/.exec(lower);
  if (greeting) {
    return {
      text: "Namaste! I'm the Heritage AI Guide. I hold curated knowledge for the Sun Temple at Konark and the Nalanda Mahavihara, and I will not guess beyond the dataset. Try 'Ask about Nalanda' for the Buddhist university, or ask about Konark's builder, architecture or reconstruction.",
    };
  }

  const matches = FAQ.filter((f) => f.match.test(q)).sort(
    (a, b) => (b.priority ?? 0) - (a.priority ?? 0),
  );

  if (isAboutNalanda(lower)) {
    const nalandaMatches = NALANDA_FAQ.filter((f) => f.match.test(q)).sort(
      (a, b) => (b.priority ?? 0) - (a.priority ?? 0),
    );
    return nalandaMatches[0]?.answer ?? matches[0]?.answer ?? FALLBACK;
  }

  return matches[0]?.answer ?? FALLBACK;
}

/** Helpful starter questions shown in the chat UI. */
export const SUGGESTED_QUESTIONS = [
  "Ask about Nalanda — foundation and destruction",
  "Who built the Sun Temple at Konark and when?",
  "What evidence supports the Nalanda reconstruction?",
  "How did the AI reconstruct the Konark tower?",
  "What does an 82% confidence score mean?",
  "Why is the Konark monument damaged?",
];

export const ALL_ANSWERS = KONARK; // reserved hook for RAG/LLM integration later
