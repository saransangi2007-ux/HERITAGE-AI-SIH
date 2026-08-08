export type EvidenceLevel = "Verified" | "Inferred" | "Speculative";

/**
 * Digital-twin configuration for the two fully-implemented monuments.
 * Positions are world-space coordinates inside each procedural model.
 * These are demonstration twins: the geometry, environment and hotspots
 * are clearly-labelled prototype assets that a future photogrammetry /
 * NeRF / Gaussian-Splatting pipeline can replace.
 */

export type ViewerMode = "present" | "reconstructed" | "compare";

export interface TwinHotspot {
  id: string;
  name: string;
  position: [number, number, number];
  function: string;
  condition: string;
  confidence: number;
  evidenceLevel: EvidenceLevel;
  classification: string;
  evidence: string;
}

export interface TourStop {
  label: string;
  position: [number, number, number];
  target: [number, number, number];
}

export interface TwinConfig {
  model: "konark" | "nalanda";
  name: string;
  shortName: string;
  tagline: string;
  disclaimer: string;
  defaultPosition: [number, number, number];
  defaultTarget: [number, number, number];
  introFrom: [number, number, number];
  minDistance: number;
  maxDistance: number;
  hotspots: TwinHotspot[];
  tour: TourStop[];
}

export const TWINS: Record<string, TwinConfig> = {
  konark: {
    model: "konark",
    name: "Sun Temple, Konark",
    shortName: "Konark",
    tagline:
      "Present-day ruins vs. the AI-assisted probable reconstruction of Surya's chariot — switch modes, take a cinematic tour, or tap the gold markers to read the evidence behind each component.",
    disclaimer:
      "Prototype digital twin: a stylised procedural model clearly labelled as a demonstration. It is not measured photogrammetry and does not claim historical exactness.",
    defaultPosition: [16, 9, 15],
    defaultTarget: [0, 3, 0],
    introFrom: [30, 22, 30],
    minDistance: 4,
    maxDistance: 44,
    hotspots: [
      {
        id: "hs-vimana",
        name: "Main Sanctum Tower (Vimana)",
        position: [0, 7.2, 0],
        function:
          "The tall curvilinear (rekha-deul) tower that housed the image of Surya — the most prominent lost element of the temple.",
        condition: "Collapsed by the 17th century; only the base and fallen masonry survive.",
        confidence: 62,
        evidenceLevel: "Inferred",
        classification: "Inferred",
        evidence:
          "A 1627 Persian account of the complete temple, 19th-century engravings, the ruined base, and comparison with the rekha-deul towers of Lingaraja and Jagannath temples.",
      },
      {
        id: "hs-jagamohana",
        name: "Jagamohana (Assembly Hall)",
        position: [4, 3.6, 0],
        function:
          "The audience hall in front of the sanctum, roofed with a stepped pyramidal tower that still survives.",
        condition: "Partially intact — the stepped roof and lower walls survive today.",
        confidence: 84,
        evidenceLevel: "Inferred",
        classification: "Inferred",
        evidence:
          "Surviving masonry, early survey photographs (c. 1890), Beglar's 1871–78 measured survey and comparison with Kalinga stepped-roof halls.",
      },
      {
        id: "hs-wheel",
        name: "Chariot Wheel",
        position: [-6.4, 1.7, 2.2],
        function:
          "One of the 24 carved wheels of Surya's chariot — roughly 3 m across, with richly carved spokes, hub and rim.",
        condition: "All 24 wheels survive in situ with near-complete carving.",
        confidence: 96,
        evidenceLevel: "Verified",
        classification: "Verified",
        evidence:
          "Direct on-site and photographic documentation of all 24 wheels; the highest-confidence component in the reconstruction.",
      },
      {
        id: "hs-platform",
        name: "Chariot Platform & Stone Base",
        position: [0, 0.6, 3],
        function:
          "The raised stone platform (jagati) carrying the entire chariot form and its three halls.",
        condition: "Large portions survive in situ with original masonry.",
        confidence: 93,
        evidenceLevel: "Verified",
        classification: "Verified",
        evidence:
          "In-situ masonry, ASI conservation surveys and 19th-century photographs of the standing platform.",
      },
      {
        id: "hs-natya",
        name: "Natya Mandapa (Dance Hall)",
        position: [5.6, 2.8, 0],
        function:
          "The open audience hall before the entrance, where ritual dance and music were performed.",
        condition: "Reduced to pillar bases and wall stubs today.",
        confidence: 84,
        evidenceLevel: "Inferred",
        classification: "Inferred",
        evidence:
          "The surviving base and fallen columns, plus the 1627 account and Kalinga mandapa conventions.",
      },
      {
        id: "hs-aruna",
        name: "Aruna Stambha (Pillar)",
        position: [8.9, 2.6, 0],
        function:
          "A freestanding 33-ft monolith crowned by Aruna, charioteer of Surya, that stood before the temple.",
        condition: "Removed to Puri's Jagannath temple in the early 19th century; the socket survives.",
        confidence: 67,
        evidenceLevel: "Inferred",
        classification: "Inferred",
        evidence:
          "The base socket on site, ASI records of its removal, and 19th-century drawings of the standing pillar.",
      },
    ],
    tour: [
      { label: "Establishing view", position: [18, 11, 18], target: [0, 3, 0] },
      { label: "Main entrance & chariot horses", position: [11, 4, 2], target: [6.5, 2, 0] },
      { label: "Architectural overview", position: [0, 13, 24], target: [0, 4, 0] },
      { label: "Chariot wheels", position: [-10, 3, 7], target: [-6.4, 1.6, 2] },
      { label: "Reconstructed sanctum tower", position: [0, 5, 13], target: [0, 7, 0] },
      { label: "Full monument overview", position: [-18, 10, 5], target: [0, 3, 0] },
    ],
  },
  nalanda: {
    model: "nalanda",
    name: "Nalanda Mahavihara",
    shortName: "Nalanda",
    tagline:
      "An ancient Buddhist university and monastery complex. Explore the excavated brick ruins and the probable reconstructed form of its stupas, monastery blocks and courtyards.",
    disclaimer:
      "Prototype digital twin: a stylised procedural model of the excavated plan and its probable original volumes. Upper storeys are reconstructions from excavation evidence and comparable monastic sites — not exact records.",
    defaultPosition: [18, 11, 17],
    defaultTarget: [0, 1.4, 0],
    introFrom: [34, 24, 32],
    minDistance: 4,
    maxDistance: 48,
    hotspots: [
      {
        id: "hs-stupa",
        name: "Stupa of Sariputra (Temple 3)",
        position: [0, 3.4, -5],
        function:
          "The tallest structure on the site — a terraced stupa shrine traditionally linked to Sariputra, rising on a square brick base.",
        condition: "The lower terraces and stairways survive; the upper tower and crowning are gone.",
        confidence: 78,
        evidenceLevel: "Inferred",
        classification: "Inferred",
        evidence:
          "ASI excavation reports (1915–1937) of the surviving terraces, Xuanzang's 7th-century description of the towers, and comparison with the stupas of Bodh Gaya and Somapura Mahavihara.",
      },
      {
        id: "hs-monastery1",
        name: "Monastery Block (Cells & Shrines)",
        position: [-14, 1.6, 2],
        function:
          "One of the great residential monasteries — rows of monk's cells opening onto a central courtyard around a small shrine.",
        condition: "Cell walls and courtyard platforms survive at ground level; the upper storeys are lost.",
        confidence: 76,
        evidenceLevel: "Inferred",
        classification: "Inferred",
        evidence:
          "Excavated cell ranges with door thresholds and niches, brick vaulting fragments, and Xuanzang's account of multi-storeyed monasteries.",
      },
      {
        id: "hs-monastery2",
        name: "Monastery Block & Votive Stupas",
        position: [14, 1.4, 2],
        function:
          "A second residential block with courtyard, flanked by rows of votive stupas that recorded pilgrims' offerings.",
        condition: "Ground plan survives; votive stupas are partially preserved.",
        confidence: 72,
        evidenceLevel: "Inferred",
        classification: "Inferred",
        evidence:
          "Excavated plans and the many surviving votive stupa bases documented by ASI site records.",
      },
      {
        id: "hs-lecture",
        name: "Lecture Halls & Temple 12",
        position: [6, 1.2, 9],
        function:
          "Rows of teaching and assembly halls with pillared verandas where monks and students gathered.",
        condition: "Foundation walls and pillar bases survive.",
        confidence: 69,
        evidenceLevel: "Inferred",
        classification: "Inferred",
        evidence:
          "Excavated hall plans, doorway fragments, and comparisons with the halls of Vikramashila and Somapura.",
      },
      {
        id: "hs-courtyard",
        name: "Central Courtyards & Pathways",
        position: [0, 0.8, 2],
        function:
          "The open brick-paved courtyards and processional pathways linking monasteries, temples and the tank.",
        condition: "Extensive areas of paving and courtyard levels survive.",
        confidence: 91,
        evidenceLevel: "Verified",
        classification: "Verified",
        evidence:
          "Direct excavated fabric across the site — the best-supported element of the reconstruction.",
      },
      {
        id: "hs-tank",
        name: "Sacred Tank & Gardens",
        position: [-4, 0.7, 12],
        function:
          "Water tank and garden area to the south of the temple, integral to monastic life and described by Chinese pilgrims.",
        condition: "Partially silted; outlines survive in the landscape.",
        confidence: 66,
        evidenceLevel: "Inferred",
        classification: "Inferred",
        evidence:
          "Pilgrim accounts (Faxian, Xuanzang) describing the tank, and the surviving depression at the site.",
      },
    ],
    tour: [
      { label: "Establishing view", position: [20, 12, 20], target: [0, 1.4, 0] },
      { label: "Stupa of Sariputra", position: [2, 4, 6], target: [0, 3, -5] },
      { label: "Monastery blocks", position: [0, 5, 15], target: [0, 1, 0] },
      { label: "Courtyard assembly", position: [11, 2.5, 3], target: [0, 0.8, 2] },
      { label: "Full complex overview", position: [-17, 11, 4], target: [0, 1.4, 0] },
    ],
  },
};

export const getTwin = (id: string): TwinConfig | undefined => TWINS[id];
