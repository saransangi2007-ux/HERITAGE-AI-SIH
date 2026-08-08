import type { EvidenceLevel, MonumentDetail } from "../types";
import { wm } from "../images";
import { MONUMENTS } from "./monuments";

const konarkBase = MONUMENTS.find((m) => m.id === "konark")!;

export const KONARK_DISCLAIMER =
  "This visualization is an AI-assisted probable reconstruction based on currently available historical records, archaeological evidence, photographs, architectural similarities, and research references. It should not be considered an exact representation of the monument's original appearance.";

export const KONARK: MonumentDetail = {
  ...konarkBase,

  facts: [
    { label: "Construction", value: "c. 1249–1255 CE" },
    { label: "Dynasty", value: "Eastern Ganga" },
    { label: "Builder", value: "King Narasimhadeva I" },
    { label: "Deity", value: "Surya (Sun God)" },
    { label: "Style", value: "Kalinga (Odishan) architecture" },
    { label: "Original vimana height", value: "c. 70 m (estimated)" },
    { label: "Stone wheels", value: "24 (12 pairs)" },
    { label: "Chariot horses", value: "7 (sculpted)" },
    { label: "Heritage status", value: "UNESCO World Heritage Site (1984)" },
    { label: "Protecting agency", value: "Archaeological Survey of India" },
  ],

  images: [
    {
      id: "current-1",
      url: wm("Sun Temple Main Structure, Konark, Orissa.jpg", 1600),
      alt: "Surviving jagamohana of the Sun Temple, Konark",
      caption: "The surviving jagamohana (assembly hall) of the Sun Temple today.",
      period: "Present day",
      type: "current",
      credit: "Wikimedia Commons / ASI",
    },
    {
      id: "current-2",
      url: wm("Konark Sun Temple 01.jpg", 1600),
      alt: "Sun Temple, Konark",
      caption: "View of the temple platform and surviving structures.",
      period: "Present day",
      type: "current",
      credit: "Wikimedia Commons",
    },
    {
      id: "current-3",
      url: wm("One of the 24 wheels of Konark Sun Temple.jpg", 1600),
      alt: "One of the 24 carved wheels",
      caption: "One of the 24 intricately carved chariot wheels.",
      period: "Present day",
      type: "detail",
      credit: "Wikimedia Commons",
    },
    {
      id: "current-4",
      url: wm("Closeup of the center of a stone wheel - Konark Sun Temple, Orissa, India.jpg", 1600),
      alt: "Closeup of a stone wheel hub",
      caption: "Hub of a stone wheel with spokes and carved rim.",
      period: "Present day",
      type: "detail",
      credit: "Wikimedia Commons",
    },
    {
      id: "current-5",
      url: wm("13th Century sculptures at Konark Sun Temple Puri district, Odisha, India.jpg", 1600),
      alt: "13th century sculptures",
      caption: "Surviving 13th-century sculptural friezes on the temple.",
      period: "Present day",
      type: "detail",
      credit: "Wikimedia Commons",
    },
    {
      id: "current-6",
      url: wm("Mandapa of Konark Sun Temple, Odisha, India (2005).jpg", 1600),
      alt: "Mandapa of the Sun Temple",
      caption: "The stepped pyramidal roof of the jagamohana, 2005.",
      period: "Present day",
      type: "current",
      credit: "Wikimedia Commons",
    },
    {
      id: "current-7",
      url: wm("Konark Sun Temple - Odisha.jpg", 1600),
      alt: "Sun Temple at Konark, Odisha",
      caption: "The chariot platform and ruined sanctum base from the front.",
      period: "Present day",
      type: "current",
      credit: "Wikimedia Commons",
    },
    {
      id: "historic-1890",
      url: wm("SW View Konark 1890.jpg", 1600),
      alt: "South-west view of Konark, 1890",
      caption:
        "South-west view of the temple c. 1890 — an early archaeological photograph used as evidence.",
      period: "c. 1890",
      type: "historical",
      credit: "Wikimedia Commons (public domain)",
    },
  ],

  reconstructionImage: "artwork:konark-reconstruction",
  reconstructionLabel: "AI-assisted probable reconstruction (illustrative)",

  pipelineSteps: [
    { label: "Input data collection", detail: "Present-day photographs, historical photographs, old sketches, archaeological information, architectural plans, research documents and references to similar Kalinga monuments." },
    { label: "Image preprocessing", detail: "Alignment, colour normalisation and enhancement of heterogeneous source imagery." },
    { label: "Structure detection", detail: "Computer vision segmentation of surviving architectural elements (platform, wheels, walls, mandapa)." },
    { label: "Damaged / missing region identification", detail: "Detection of collapsed towers, broken sculptures and weathered surfaces." },
    { label: "Architectural pattern analysis", detail: "Recognition of Kalinga proportions, temple grammar (vāstu) and period style rules." },
    { label: "Historical evidence retrieval", detail: "Retrieval of relevant archaeological records, 19th-century photographs, drawings and inscriptions." },
    { label: "AI reconstruction", detail: "Generative reconstruction of missing portions constrained by retrieved evidence." },
    { label: "Confidence calculation", detail: "Per-component probabilistic scoring from evidence strength, similarity and data coverage." },
    { label: "Expert validation", detail: "Archaeological review; components marked Verified / Inferred / Speculative." },
    { label: "2D / 3D digital reconstruction", detail: "Production of the illustrative reconstruction, comparison views and the interactive digital twin." },
  ],

  components: [
    {
      id: "comp-platform",
      name: "Chariot Platform & Stone Base",
      description: "The raised stone platform (jagati) carrying the entire chariot form of the temple.",
      confidence: 93,
      evidenceLevel: "Verified",
      reasoning:
        "Large portions of the platform survive in situ with original masonry and carvings, documented by ASI surveys and 19th-century photographs.",
      evidenceIds: ["ev-sw-1890", "ev-beglar", "ev-asi-cons"],
      status: "approved",
    },
    {
      id: "comp-wheels",
      name: "24 Carved Chariot Wheels",
      description: "Twelve pairs of ornately carved stone wheels along the sides of the platform.",
      confidence: 96,
      evidenceLevel: "Verified",
      reasoning:
        "All 24 wheels survive in situ with near-complete carving of spokes, hubs and rims; direct photographic and on-site evidence is extensive.",
      evidenceIds: ["ev-sw-1890", "ev-mitra-konarak", "ev-photo-wheels"],
      status: "approved",
    },
    {
      id: "comp-natya",
      name: "Natya Mandapa (Dance Hall)",
      description: "The audience hall before the sanctum, roofed with a stepped pyramidal tower.",
      confidence: 84,
      evidenceLevel: "Inferred",
      reasoning:
        "Lower walls and the base survive and the stepped-pyramid roof type is consistent with surviving Kalinga buildings such as the nearby Mukteswar temple.",
      evidenceIds: ["ev-beglar", "ev-mitra-konarak", "ev-similar-kalinga"],
      status: "approved",
    },
    {
      id: "comp-bhoga",
      name: "Bhoga Mandapa (Offering Hall)",
      description: "The detached hall to the east, now largely reduced to its plinth.",
      confidence: 71,
      evidenceLevel: "Inferred",
      reasoning:
        "Only the plinth and scattered fallen masonry survive; the superstructure is reconstructed from plan drawings and comparison with eastern Indian temple complexes.",
      evidenceIds: ["ev-beglar", "ev-mitra-konarak", "ev-asi-excavation"],
      status: "approved",
    },
    {
      id: "comp-vimana",
      name: "Main Vimana (Sanctum Tower)",
      description: "The tall curvilinear tower above the sanctum — the most prominent lost element.",
      confidence: 62,
      evidenceLevel: "Inferred",
      reasoning:
        "The tower collapsed by the 17th century and no superstructure survives. Its form is inferred from a 1627 Persian description of the complete temple, 19th-century engravings, the ruined base, and comparison with the rekha-deul towers of Lingaraja and Puri.",
      evidenceIds: ["ev-persian-1627", "ev-beglar", "ev-fergusson", "ev-similar-kalinga"],
      status: "approved",
    },
    {
      id: "comp-roof",
      name: "Roof & Crowning Kalasha",
      description: "The crowning finials and upper roof treatment of the collapsed tower.",
      confidence: 55,
      evidenceLevel: "Inferred",
      reasoning:
        "No physical evidence of the crowning survives; treatment is based on Kalinga convention and 19th-century drawings of the temple's profile.",
      evidenceIds: ["ev-fergusson", "ev-similar-kalinga"],
      status: "approved",
    },
    {
      id: "comp-sculpture",
      name: "Decorative Sculptural Programme",
      description: "The vast narrative and decorative sculpture covering walls and wheels.",
      confidence: 74,
      evidenceLevel: "Inferred",
      reasoning:
        "Thousands of panels survive in situ and are documented in photographs and the ASI monograph, though upper-register sculptures are inferred from style and fragmentary remains.",
      evidenceIds: ["ev-mitra-konarak", "ev-photo-sculptures", "ev-asi-excavation"],
      status: "approved",
    },
    {
      id: "comp-horses",
      name: "Seven Colossal Horses",
      description: "The rearing stone horses drawing the chariot from the front steps.",
      confidence: 66,
      evidenceLevel: "Inferred",
      reasoning:
        "A single surviving horse statue and 19th-century photographs document the group's design; the number and arrangement are inferred from tradition and excavation.",
      evidenceIds: ["ev-sw-1890", "ev-beglar", "ev-mitra-konarak"],
      status: "pending",
    },
    {
      id: "comp-aruna",
      name: "Aruna Stambha (Pillar)",
      description: "The freestanding 33-ft monolith crowned by Aruna, Surya's charioteer.",
      confidence: 67,
      evidenceLevel: "Inferred",
      reasoning:
        "The pillar's base socket survives and its removal to Puri's Jagannath temple in the early 19th century is well documented; the crowning figure is inferred from records.",
      evidenceIds: ["ev-fergusson", "ev-mitra-konarak", "ev-asi-cons"],
      status: "approved",
    },
    {
      id: "comp-missing-sculpture",
      name: "Missing Sculptures & Niches",
      description: "Individual sculptures, friezes and niche figures lost to damage and weathering.",
      confidence: 52,
      evidenceLevel: "Speculative",
      reasoning:
        "For individual lost figures the evidence is fragmentary; AI-generated proposals are offered as hypotheses with low confidence rather than as historical fact.",
      evidenceIds: ["ev-mitra-konarak", "ev-asi-excavation"],
      status: "pending",
    },
  ],

  evidence: [
    {
      id: "ev-sw-1890",
      title: "South-west view of Konark, c. 1890",
      type: "historical-photograph",
      date: "c. 1890",
      source: "Wikimedia Commons — early survey photograph (public domain)",
      url: "https://commons.wikimedia.org/wiki/File:SW_View_Konark_1890.jpg",
      description:
        "An 1890s photographic record of the temple from the south-west, captured before later conservation altered the site. It preserves the state of the ruins and surviving upper masonry.",
      reliability: 4,
      license: "Public domain",
    },
    {
      id: "ev-photo-wheels",
      title: "Photographic record of the chariot wheels",
      type: "historical-photograph",
      date: "Present day",
      source: "Wikimedia Commons (freely licensed)",
      url: "https://commons.wikimedia.org/wiki/File:One_of_the_24_wheels_of_Konark_Sun_Temple.jpg",
      description:
        "High-resolution photographs documenting the full detail of the surviving wheels — spokes, hubs and rims — used to verify the chariot base reconstruction.",
      reliability: 4,
      license: "Freely licensed",
    },
    {
      id: "ev-photo-sculptures",
      title: "Documentation of surviving sculptural friezes",
      type: "heritage-documentation",
      date: "Present day",
      source: "Wikimedia Commons (freely licensed)",
      url: "https://commons.wikimedia.org/wiki/File:13th_Century_sculptures_at_Konark_Sun_Temple_Puri_district,_Odisha,_India.jpg",
      description:
        "Photo documentation of the dense 13th-century sculptural program, evidencing the decorative style applied across the reconstruction.",
      reliability: 4,
      license: "Freely licensed",
    },
    {
      id: "ev-persian-1627",
      title: "Persian account of the temple as complete (1627)",
      type: "archaeological-record",
      date: "1627",
      source: "Historical Persian records of the Mughal period",
      description:
        "A 17th-century Persian account describing the temple as still standing in its complete form, confirming that the main tower stood until at least 1627 and placing the collapse in the 17th century.",
      reliability: 3,
    },
    {
      id: "ev-beglar",
      title: "J. D. Beglar — Survey Report of the Bengal Provinces",
      type: "archaeological-record",
      date: "1871–1878",
      source: "Archaeological Survey of India — Beglar's tour reports",
      author: "Joseph David Beglar",
      description:
        "The first systematic survey of Konark, including measured drawings, site descriptions and early photographs of the ruins used to reconstruct the plan.",
      reliability: 5,
      license: "Public domain",
    },
    {
      id: "ev-fergusson",
      title: "James Fergusson — History of Indian and Eastern Architecture",
      type: "research-paper",
      date: "1876",
      source: "Published monograph (public domain)",
      author: "James Fergusson",
      description:
        "Scholarly description and measured account of Konark's architecture, including estimates of the original tower height and comparisons with other Orissan temples.",
      reliability: 4,
      license: "Public domain",
    },
    {
      id: "ev-mitra-konarak",
      title: "Debala Mitra — 'Konarak' (ASI monograph)",
      type: "research-paper",
      date: "1968 (revised editions)",
      source: "Archaeological Survey of India",
      author: "Debala Mitra",
      description:
        "The authoritative ASI monograph on Konark, synthesising the site's archaeology, sculpture, epigraphy and history — the core reference for the reconstruction dataset.",
      reliability: 5,
    },
    {
      id: "ev-asi-cons",
      title: "ASI conservation records (1901 onward)",
      type: "archaeological-record",
      date: "1901–present",
      source: "Archaeological Survey of India annual reports",
      description:
        "Conservation and consolidation records documenting the state of the monument, the sand-filling of the sanctum (2012) and the extent of surviving fabric.",
      reliability: 5,
    },
    {
      id: "ev-asi-excavation",
      title: "Excavation findings around the site",
      type: "excavation-finding",
      date: "1950s onward",
      source: "Archaeological Survey of India excavations",
      description:
        "Excavations revealing the lower plinth of the bhoga-mandapa, fallen wheel fragments and fragments of the colossal horse statues, informing the reconstruction of lost components.",
      reliability: 5,
    },
    {
      id: "ev-similar-kalinga",
      title: "Comparison with surviving Kalinga temples",
      type: "similar-structure",
      date: "Ongoing",
      source: "Lingaraja (Bhubaneswar), Jagannath (Puri), Mukteswar, Rajarani temples",
      description:
        "The rekha-deul tower form, stepped-pyramid roofs and temple grammar of surviving Kalinga monuments are used as architectural priors for Konark's lost superstructure.",
      reliability: 4,
    },
    {
      id: "ev-1264-inscription",
      title: "Temple inscription dated 1264 CE",
      type: "archaeological-record",
      date: "1264 CE",
      source: "Inscription published in ASI epigraphical reports",
      description:
        "An inscription at the temple records endowments to the Sun temple, confirming royal patronage and the religious context during the reign of Narasimhadeva I.",
      reliability: 5,
    },
  ],

  timeline: [
    {
      id: "tl-build",
      period: "c. 1249–1255 CE",
      title: "Construction by Narasimhadeva I",
      description:
        "The Eastern Ganga king Narasimhadeva I commissions the temple of Surya as a monumental chariot. Inscriptions and later accounts describe its immense cost and the skill of its craftsmen.",
      effect: "A monumental temple of c. 70 m tower height is raised, the tallest of its era in India.",
      reference: "Eastern Ganga records; ASI epigraphy",
    },
    {
      id: "tl-1264",
      period: "1264 CE",
      title: "Endowment inscription",
      description:
        "An inscription on the temple records grants in support of the Sun deity, attesting to an active, wealthy temple establishment.",
      effect: "Confirms the temple's religious and royal importance in the 13th century.",
      reference: "ASI epigraphical reports",
    },
    {
      id: "tl-1627",
      period: "1627 CE",
      title: "Temple described as complete",
      description:
        "A Persian account of the Mughal period describes the temple as still standing in its complete form — the last clear record of the intact tower.",
      effect: "Establishes that the main tower survived until the 17th century.",
      reference: "Persian historical accounts",
    },
    {
      id: "tl-collapse",
      period: "17th century",
      title: "Collapse of the main tower",
      description:
        "The towering vimana collapses, possibly from structural failure, lightning or attack. Scholarship remains divided; the ruinous state is recorded in the centuries that follow.",
      effect: "Loss of the sanctum tower and most of the upper structure.",
      reference: "Debala Mitra, 'Konarak' (ASI)",
    },
    {
      id: "tl-aruna",
      period: "Early 19th century",
      title: "Aruna Stambha removed to Puri",
      description:
        "The 33-ft monolith of Aruna, charioteer of Surya, is shifted to the Jagannath temple at Puri.",
      effect: "The freestanding pillar is lost from the Konark site.",
      reference: "ASI records; Fergusson (1876)",
    },
    {
      id: "tl-survey",
      period: "1803–1878",
      title: "First surveys & documentation",
      description:
        "British marine surveys call it the 'Black Pagoda'; J. D. Beglar and James Fergusson produce the first systematic plans, drawings and photographs.",
      effect: "Creates the earliest reliable visual record used in reconstruction.",
      reference: "Beglar survey reports (1871–78); Fergusson (1876)",
    },
    {
      id: "tl-asi",
      period: "1901–1904",
      title: "ASI conservation begins",
      description:
        "Under the Ancient Monuments Preservation Act, the Archaeological Survey of India takes over the site and begins consolidation.",
      effect: "Stabilises the ruins and halts further collapse.",
      reference: "ASI annual reports",
    },
    {
      id: "tl-unesco",
      period: "1984",
      title: "UNESCO World Heritage inscription",
      description:
        "Konark is inscribed as a UNESCO World Heritage Site, recognising its outstanding universal value.",
      effect: "Raises international conservation and research attention.",
      reference: "UNESCO World Heritage List",
    },
    {
      id: "tl-sand",
      period: "2012",
      title: "Sanctum sand-filling & consolidation",
      description:
        "ASI fills the sanctum with sand and completes structural consolidation to prevent further collapse of the remaining fabric.",
      effect: "Long-term stabilisation of the monument.",
      reference: "ASI conservation reports",
    },
  ],

  damageTimeline: [
    {
      id: "dm-1",
      period: "16th century",
      title: "Conflict & desecration",
      description:
        "Odisha is raided by the army of the Sultanate of Bengal; temples across the region are attacked, and Konark is traditionally said to have suffered damage in this period.",
      effect: "Possible structural damage; loss of sculpture.",
      reference: "Regional histories; debated by scholars",
    },
    {
      id: "dm-2",
      period: "17th century",
      title: "Collapse of the sanctum tower",
      description:
        "The c. 70 m vimana collapses, leaving only the jagamohana standing. Multiple causes — structural failure, lightning, attack — are cited in scholarship.",
      effect: "Loss of the main tower and sanctum roof.",
      reference: "Persian account (1627); Debala Mitra, 'Konarak'",
    },
    {
      id: "dm-3",
      period: "Early 19th century",
      title: "Removal of the Aruna Stambha",
      description:
        "The freestanding Aruna pillar is moved to Puri, and salvaged stone is used for building works in the region.",
      effect: "Depletion of the site's standing fabric.",
      reference: "ASI records",
    },
    {
      id: "dm-4",
      period: "19th–20th century",
      title: "Weathering, vegetation & neglect",
      description:
        "Coastal salinity, monsoon rain, unchecked vegetation and lack of maintenance accelerate decay of the exposed stone.",
      effect: "Erosion of sculpture and masonry surfaces.",
      reference: "ASI conservation reports",
    },
    {
      id: "dm-5",
      period: "1901–1939",
      title: "Period of repair",
      description:
        "ASI removes vegetation, repairs masonry and consolidates the jagamohana roof.",
      effect: "Arrests active deterioration.",
      reference: "ASI annual reports",
    },
    {
      id: "dm-6",
      period: "1984–present",
      title: "UNESCO site & ongoing conservation",
      description:
        "Modern conservation, visitor management and the 2012 sanctum sand-filling stabilise the monument for the future.",
      effect: "Stabilised condition; continuous monitoring.",
      reference: "UNESCO; ASI conservation records",
    },
  ],

  disclaimer: KONARK_DISCLAIMER,
};

export const EVIDENCE_LEVEL_META: Record<
  EvidenceLevel,
  { color: string; bg: string; ring: string; description: string }
> = {
  Verified: {
    color: "#2f9e62",
    bg: "rgba(47,158,98,0.12)",
    ring: "rgba(47,158,98,0.35)",
    description:
      "Supported directly by surviving fabric, historical/archaeological evidence and documentation.",
  },
  Inferred: {
    color: "#c98a2b",
    bg: "rgba(201,138,43,0.12)",
    ring: "rgba(201,138,43,0.35)",
    description:
      "Reconstructed using architectural patterns, comparative structures and related evidence.",
  },
  Speculative: {
    color: "#c0563c",
    bg: "rgba(192,86,60,0.12)",
    ring: "rgba(192,86,60,0.35)",
    description:
      "AI-generated interpretation where sufficient direct evidence does not exist — hypothesis only.",
  },
};
