import type { MonumentDetail } from "../types";
import { wm } from "../images";
import { MONUMENTS } from "./monuments";

const nalandaBase = MONUMENTS.find((m) => m.id === "nalanda")!;

export const NALANDA_DISCLAIMER =
  "This visualization is an AI-assisted probable reconstruction based on currently available archaeological evidence, excavation records, pilgrim accounts, architectural comparison and research references. Nalanda's upper storeys and roofs do not survive; their reconstruction is interpretive and should not be considered an exact representation of the original appearance.";

export const NALANDA: MonumentDetail = {
  ...nalandaBase,

  facts: [
    { label: "Foundation", value: "c. 427 CE (Gupta period)" },
    { label: "Dynasty", value: "Gupta; expanded under the Palas" },
    { label: "Founder", value: "Kumaragupta I (traditional)" },
    { label: "Type", value: "Buddhist Mahavihara (monastic university)" },
    { label: "Material", value: "Brick, stone, lime plaster" },
    { label: "Peak", value: "5th–12th century CE" },
    { label: "Scholars", value: "Xuanzang & Yijing studied here (7th c.)" },
    { label: "Destruction", value: "c. 1193 CE" },
    { label: "Heritage status", value: "UNESCO World Heritage Site (2016)" },
    { label: "Protecting agency", value: "Archaeological Survey of India" },
  ],

  images: [
    {
      id: "current-1",
      url: wm("Temple 12 - Nalanda Mahavihara (17).jpg", 1600),
      alt: "Excavated ruins of Nalanda Mahavihara",
      caption: "The excavated brick ruins of the monastery and temple complex today.",
      period: "Present day",
      type: "current",
      credit: "Wikimedia Commons",
    },
    {
      id: "current-2",
      url: wm("Temple 12 - Nalanda Mahavihara (21).jpg", 1600),
      alt: "Brick cells and corridors at Nalanda",
      caption: "Rows of monastery cells and corridors revealed by excavation.",
      period: "Present day",
      type: "current",
      credit: "Wikimedia Commons",
    },
    {
      id: "current-3",
      url: wm("Temple 12 - Nalanda Mahavihara (9).jpg", 1600),
      alt: "Stupa base at Nalanda",
      caption: "Surviving lower terraces of a stupa shrine.",
      period: "Present day",
      type: "detail",
      credit: "Wikimedia Commons",
    },
    {
      id: "current-4",
      url: wm("Temple 12 - Nalanda Mahavihara (25).jpg", 1600),
      alt: "Brick architecture at Nalanda",
      caption: "Fine Gupta-era brickwork with niches and pilasters.",
      period: "Present day",
      type: "detail",
      credit: "Wikimedia Commons",
    },
    {
      id: "current-5",
      url: wm("Nalanda Ruins (60).jpg", 1600),
      alt: "Panoramic view of the Nalanda ruins",
      caption: "The broad excavated landscape of Nalanda's monasteries and temples.",
      period: "Present day",
      type: "current",
      credit: "Wikimedia Commons",
    },
    {
      id: "detail-stupa",
      url: wm("Temple 12 - Nalanda Mahavihara (17).jpg", 1600),
      alt: "Central stupa shrine area",
      caption: "The central temple and stupa area from the excavated walkways.",
      period: "Present day",
      type: "current",
      credit: "Wikimedia Commons",
    },
  ],

  reconstructionImage: "artwork:nalanda-reconstruction",
  reconstructionLabel: "AI-assisted probable reconstruction (illustrative)",

  pipelineSteps: [
    { label: "Input data collection", detail: "Present-day photographs, ASI excavation plans, pilgrim accounts (Faxian, Xuanzang, Yijing), archaeological reports and references to comparable monastic complexes (Somapura, Vikramashila)." },
    { label: "Image preprocessing", detail: "Alignment and normalisation of heterogeneous site imagery and archival photographs." },
    { label: "Structure detection", detail: "Computer vision segmentation of surviving cells, walls, stupas, courtyards and pathways." },
    { label: "Damaged / missing region identification", detail: "Detection of collapsed upper storeys, destroyed stupa terraces and robbed masonry." },
    { label: "Architectural pattern analysis", detail: "Recognition of Gupta–Pala monastic grammar, brick bonding, niches, pilasters and arched doorways." },
    { label: "Historical evidence retrieval", detail: "Retrieval of Xuanzang's 7th-century description of towers, ASI excavation records, seals and inscriptions." },
    { label: "AI reconstruction", detail: "Generative reconstruction of missing volumes constrained by retrieved evidence." },
    { label: "Confidence calculation", detail: "Per-component probabilistic scoring from evidence strength and data coverage." },
    { label: "Expert validation", detail: "Archaeological review; components marked Verified / Inferred / Speculative." },
    { label: "2D / 3D digital reconstruction", detail: "Production of the illustrative reconstruction, comparison views and the interactive digital twin." },
  ],

  components: [
    {
      id: "comp-courtyards",
      name: "Central Courtyards & Pathways",
      description: "The excavated brick courtyards and processional routes connecting the monasteries, temples and tank.",
      confidence: 91,
      evidenceLevel: "Verified",
      reasoning:
        "Large areas of paving, courtyards and pathways survive in situ and are documented in ASI excavation plans — the best-supported element of the site.",
      evidenceIds: ["ev-asi-excavation", "ev-cunningham", "ev-photo"],
      status: "approved",
    },
    {
      id: "comp-stupa",
      name: "Stupa of Sariputra (Temple 3)",
      description: "The terraced stupa shrine that dominated the complex, traditionally associated with Sariputra.",
      confidence: 78,
      evidenceLevel: "Inferred",
      reasoning:
        "The lower terraces, stairways and mouldings survive; the upper tower is inferred from Xuanzang's description and comparison with surviving stupas such as Bodh Gaya.",
      evidenceIds: ["ev-xuanzang", "ev-asi-excavation", "ev-comparanda"],
      status: "approved",
    },
    {
      id: "comp-monastery",
      name: "Monastery Cell Ranges",
      description: "Ranges of monk's cells opening onto courtyard shrines, arranged around open courts.",
      confidence: 76,
      evidenceLevel: "Inferred",
      reasoning:
        "Cell walls, door thresholds and niches survive at ground level; the two-storey height and vaulting are inferred from Xuanzang and brick-vault fragments.",
      evidenceIds: ["ev-xuanzang", "ev-asi-excavation", "ev-yijing"],
      status: "approved",
    },
    {
      id: "comp-lecture",
      name: "Lecture Halls & Temple 12",
      description: "Rows of teaching and assembly halls with pillared verandas where monks gathered.",
      confidence: 69,
      evidenceLevel: "Inferred",
      reasoning:
        "Foundation walls and pillar bases survive; the hall form is reconstructed from plans and comparison with Vikramashila and Somapura.",
      evidenceIds: ["ev-asi-excavation", "ev-comparanda"],
      status: "approved",
    },
    {
      id: "comp-votive",
      name: "Votive Stupas",
      description: "Hundreds of small votive stupas recording pilgrims' devotions around the temples.",
      confidence: 74,
      evidenceLevel: "Inferred",
      reasoning:
        "Many votive stupa bases survive in situ; the complete domical form is inferred from the surviving examples at Bodh Gaya and standard stupa typology.",
      evidenceIds: ["ev-asi-excavation", "ev-photo"],
      status: "approved",
    },
    {
      id: "comp-upper",
      name: "Upper Storeys & Roofs",
      description: "The second and upper storeys of the monasteries and the roofs of the halls.",
      confidence: 58,
      evidenceLevel: "Speculative",
      reasoning:
        "Almost no upper fabric survives. Heights and roofing are proposed from textual accounts and comparative sites, and must be treated as hypothesis.",
      evidenceIds: ["ev-xuanzang", "ev-yijing", "ev-comparanda"],
      status: "pending",
    },
    {
      id: "comp-tank",
      name: "Sacred Tank & Gardens",
      description: "The tank and garden area integral to monastic life, described by Chinese pilgrims.",
      confidence: 66,
      evidenceLevel: "Inferred",
      reasoning:
        "The tank's outline survives in the landscape and is described by Faxian and Xuanzang; its exact original form is inferred.",
      evidenceIds: ["ev-faxian", "ev-xuanzang", "ev-photo"],
      status: "approved",
    },
    {
      id: "comp-sculpture",
      name: "Stucco, Terracotta & Sculptural Decoration",
      description: "The plastered and painted surfaces, terracotta plaques and stone sculpture that adorned the buildings.",
      confidence: 63,
      evidenceLevel: "Speculative",
      reasoning:
        "Fragments of terracotta and sculpture survive in the site museum, but the original distribution across buildings is largely lost — proposals are hypotheses.",
      evidenceIds: ["ev-seal", "ev-asi-excavation", "ev-photo"],
      status: "pending",
    },
  ],

  evidence: [
    {
      id: "ev-xuanzang",
      title: "Xuanzang's travel account (c. 635 CE)",
      type: "archaeological-record",
      date: "c. 635 CE",
      source: "Da Tang Xiyu Ji (Records of the Western Regions)",
      description:
        "The Chinese pilgrim Xuanzang spent years at Nalanda and described tall towers, six (and later eight) connected monasteries and thousands of monks — the key textual evidence for the lost upper storeys.",
      reliability: 4,
    },
    {
      id: "ev-faxian",
      title: "Faxian's account (c. 400 CE)",
      type: "archaeological-record",
      date: "c. 400 CE",
      source: "Faxian's travelogue",
      description:
        "The earlier pilgrim Faxian noted the existence of the monastery, helping to date the foundation of the site to the Gupta period.",
      reliability: 4,
    },
    {
      id: "ev-yijing",
      title: "Yijing's account (late 7th century)",
      type: "archaeological-record",
      date: "Late 7th century",
      source: "Yijing, Record of Buddhist Practices",
      description:
        "Yijing described daily life, teaching practice and the large monastic population — corroborating the institutional scale of Nalanda.",
      reliability: 4,
    },
    {
      id: "ev-cunningham",
      title: "Alexander Cunningham — identification of Nalanda",
      type: "heritage-documentation",
      date: "1861–62",
      source: "ASI Archaeological Survey reports",
      author: "Alexander Cunningham",
      description:
        "The first Director-General of the ASI identified the site as Nalanda on the basis of Xuanzang's descriptions and local tradition, beginning systematic study of the ruins.",
      reliability: 5,
      license: "Public domain",
    },
    {
      id: "ev-asi-excavation",
      title: "ASI excavations (1915–1937)",
      type: "excavation-finding",
      date: "1915–1937",
      source: "Archaeological Survey of India — excavation reports",
      author: "Hirananda Sastri, D. B. Spooner, et al.",
      description:
        "Large-scale excavations revealed the full plan: monasteries with courtyard shrines, the Stupa of Sariputra with its surviving terraces, lecture halls, temples, the tank and hundreds of votive stupas.",
      reliability: 5,
      license: "Public domain",
    },
    {
      id: "ev-seal",
      title: "Nalanda seal & inscriptions",
      type: "archaeological-record",
      date: "Gupta–Pala period",
      source: "ASI epigraphical records",
      description:
        "The seal of the monastic community ('Sri-Nalanda-Mahavihariya-Arya-Bhikshu-Sanghasya') and Pala-period land-grant inscriptions attest to the institutional identity and patronage of the university.",
      reliability: 5,
    },
    {
      id: "ev-comparanda",
      title: "Comparison with Somapura & Vikramashila",
      type: "similar-structure",
      date: "Ongoing",
      source: "Somapura Mahavihara (Paharpur), Vikramashila, Bodh Gaya",
      description:
        "Surviving contemporary monastic and stupa complexes provide architectural priors for Nalanda's lost towers, monastery storeys and vaulted roofs.",
      reliability: 4,
    },
    {
      id: "ev-photo",
      title: "Present-day photographic documentation",
      type: "heritage-documentation",
      date: "Present day",
      source: "Wikimedia Commons (freely licensed)",
      description:
        "High-resolution photographs of the excavated fabric — cells, stupa terraces, brickwork and courtyards — document the surviving state used as the base for reconstruction.",
      reliability: 4,
      license: "Freely licensed",
    },
    {
      id: "ev-unesco",
      title: "UNESCO ICOMOS evaluation (2016)",
      type: "research-paper",
      date: "2016",
      source: "UNESCO World Heritage nomination dossier",
      description:
        "The ICOMOS evaluation summarising the archaeology, extent and significance of Nalanda — the reference for the site's World Heritage justification.",
      reliability: 5,
      url: "https://whc.unesco.org/en/list/1502/",
    },
  ],

  timeline: [
    {
      id: "tl-found",
      period: "c. 427 CE",
      title: "Foundation under the Guptas",
      description:
        "Traditionally founded by Kumaragupta I. Faxian's early 5th-century visit records an established monastery, and later Gupta kings endow further structures.",
      effect: "Nalanda becomes a major centre of Buddhist learning.",
      reference: "Faxian; Gupta epigraphy",
    },
    {
      id: "tl-xuanzang",
      period: "c. 635 CE",
      title: "Xuanzang studies & teaches",
      description:
        "The Chinese pilgrim Xuanzang spends years at Nalanda, describing towers, eight connected monasteries and thousands of monks studying under celebrated teachers.",
      effect: "Nalanda's international reputation peaks.",
      reference: "Xuanzang, Da Tang Xiyu Ji",
    },
    {
      id: "tl-pala",
      period: "8th–12th century",
      title: "Pala patronage & expansion",
      description:
        "Under Pala kings Nalanda flourishes, exchanging gifts with distant rulers; a nine-storey tower is recorded, and the university maintains close links with Somapura Mahavihara.",
      effect: "The complex reaches its greatest extent.",
      reference: "Pala inscriptions; ASI excavations",
    },
    {
      id: "tl-destruction",
      period: "c. 1193 CE",
      title: "Destruction & decline",
      description:
        "Nalanda is traditionally said to have been destroyed by the forces of Bakhtiyar Khalji. The great libraries burn and the monastic community disperses.",
      effect: "The university ceases to function.",
      reference: "Traditional accounts; debated by scholars",
    },
    {
      id: "tl-pilgrim",
      period: "1235 CE",
      title: "Dharmasvamin's visit",
      description:
        "The Tibetan pilgrim Dharmasvamin visits and finds the site partly standing but largely abandoned, providing a late eyewitness record of its decay.",
      effect: "Documents the ruined but surviving structures.",
      reference: "Dharmasvamin's travel record",
    },
    {
      id: "tl-rediscovery",
      period: "1861–62",
      title: "Cunningham identifies the site",
      description:
        "Alexander Cunningham identifies the ruins as Nalanda from Xuanzang's account, beginning modern scholarship of the site.",
      effect: "Modern archaeology of Nalanda begins.",
      reference: "ASI reports (Cunningham)",
    },
    {
      id: "tl-excavation",
      period: "1915–1937",
      title: "ASI excavations",
      description:
        "Excavations by the ASI reveal the complete plan — monasteries, the Stupa of Sariputra, lecture halls, temples and votive stupas — and unearth the museum's celebrated sculptures.",
      effect: "The scale and layout of the university become known.",
      reference: "ASI excavation reports",
    },
    {
      id: "tl-museum",
      period: "1951",
      title: "Nalanda Archaeological Museum",
      description:
        "The Nalanda Archaeological Museum is established to house sculptures, seals, bronzes and terracottas recovered from the site.",
      effect: "Site finds are conserved and displayed.",
      reference: "ASI / Nalanda Museum records",
    },
    {
      id: "tl-unesco",
      period: "2016",
      title: "UNESCO World Heritage inscription",
      description:
        "Nalanda Mahavihara is inscribed as a UNESCO World Heritage Site, recognising it as the earliest planned university campus in India.",
      effect: "International recognition and protection.",
      reference: "UNESCO World Heritage List (1502)",
    },
  ],

  damageTimeline: [
    {
      id: "dm-1",
      period: "c. 1193 CE",
      title: "Invasion & destruction",
      description:
        "Traditional accounts record the destruction of Nalanda by the forces of Bakhtiyar Khalji, with the burning of the libraries and dispersal of monks.",
      effect: "Loss of the upper structures and most of the interior furnishings.",
      reference: "Traditional accounts; scholarly debate",
    },
    {
      id: "dm-2",
      period: "13th–19th century",
      title: "Abandonment & decay",
      description:
        "The site is abandoned. Monsoon rain and vegetation break down the exposed brick, and upper storeys collapse into rubble mounds.",
      effect: "Collapse of most standing walls to excavation levels.",
      reference: "Dharmasvamin (1235); ASI records",
    },
    {
      id: "dm-3",
      period: "19th century",
      title: "Brick robbery",
      description:
        "Local communities remove brick and stone from the ruins for building material before the site is protected.",
      effect: "Further depletion of surviving fabric.",
      reference: "Cunningham's reports",
    },
    {
      id: "dm-4",
      period: "1915–1937",
      title: "Excavation & conservation",
      description:
        "Large-scale excavation removes debris and consolidates exposed walls; the process itself both reveals and stresses the fabric.",
      effect: "Exposed ruins require ongoing structural care.",
      reference: "ASI excavation reports",
    },
    {
      id: "dm-5",
      period: "1950–2000",
      title: "Consolidation era",
      description:
        "Continuous ASI conservation — repointing, drainage and vegetation control — protects the exposed brickwork from the elements.",
      effect: "Arrests rapid deterioration of the ruins.",
      reference: "ASI conservation records",
    },
    {
      id: "dm-6",
      period: "2016–present",
      title: "World Heritage management",
      description:
        "As a UNESCO site with heavy visitor numbers, Nalanda now requires careful site management, interpretation and monitoring.",
      effect: "Managed preservation of the excavated landscape.",
      reference: "UNESCO / ASI site management",
    },
  ],

  disclaimer: NALANDA_DISCLAIMER,
};
