export interface BraceletCatalogItem {
  sku: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  gallery: { id: string; label: string; src: string; alt: string }[];
  details: {
    ref: string;
    structure: string;
    beadSize: string;
    material: string;
    chakra: string;
    madeIn: string;
  };
  description: string;
  shortDescription?: string;
  stones?: string;
  combinationBenefits?: string;
  howToWear?: string;
  cleansing?: string;
  charging?: string;
  chargingFrequency?: string;
  careInstructions?: string;
  certificateTesting?: string;
  gemsGuarantee?: string;
}

export const BRACELET_CATALOG: Record<string, BraceletCatalogItem> = {
  B46: {
    sku: "B-46",
    name: "Amazonite : Stone of Courage & Truth",
    price: 899,
    originalPrice: 1299,
    image: "/images/bracelets/bracelet_amazonite.jpg",
    gallery: [
      {
        id: "main",
        label: "Pedestal View",
        src: "/images/bracelets/bracelet_amazonite.jpg",
        alt: "Amazonite : Stone of Courage & Truth with delicate dried florals",
      },
      {
        id: "lifestyle",
        label: "Sacred Altar",
        src: "/images/bracelets/bracelet_hero_amazonite_shiva.jpg",
        alt: "Amazonite stone bracelet with Lord Shiva and warm temple light",
      },
      {
        id: "wear",
        label: "Wrist Wear",
        src: "/images/bracelets/bracelet_wear_lifestyle.jpg",
        alt: "Model wearing natural Amazonite crystal gemstone bracelet in sunlight",
      },
      {
        id: "macro",
        label: "Crystal Texture",
        src: "/images/bracelets/amazonite.jpg",
        alt: "Macro crystalline texture of genuine untreated Amazonite beads",
      },
    ],
    details: {
      ref: "B-46",
      structure: "4-Strand High-Tensile Resilient Elastic",
      beadSize: "8.0mm Round",
      material: "Amazonite + Sphatik (Clear Quartz) + Hematite Accents",
      chakra: "Calm Communication + Emotional Balance + Grounding",
      madeIn: "100% Natural Gemstones • Formal Lab Report Included",
    },
    description:
      "The SVASTIMAN Amazonite Crystal Bracelet brings together amazonite with Sphatik (clear quartz) and hematite accents in a thoughtfully arranged design. Amazonite is traditionally associated with calm communication, emotional balance, grounding. Sphatik is commonly linked in crystal traditions with clarity and intention-setting, while hematite is associated with grounding and steadiness. These meanings are presented as traditional or symbolic associations, not guaranteed effects.",
    shortDescription:
      "A amazonite crystal bracelet, traditionally associated with calm communication, emotional balance, grounding—a thoughtful daily reminder of your personal intention.",
    stones: "Amazonite + Sphatik + Hematite",
    combinationBenefits: "Calm Communication + Emotional Balance + Grounding",
    howToWear:
      "Left wrist for calm, inward reflection; right wrist as a reminder to communicate clearly. In common modern crystal-wearing practice, the left wrist represents receiving or inward intention, and the right represents expression or action; this is optional, not a fixed rule. Wear comfortably, avoid overstretching the elastic, and remove before bathing, swimming, exercise or sleep.",
    cleansing:
      "Wipe gently with a clean, soft, dry microfibre cloth after wear. Do not soak or use salt water, soaps, alcohol, chemical jewellery dips, steam or ultrasonic cleaners. This design includes hematite accents, so keep the bracelet completely dry to help preserve the finish and lustre.",
    charging:
      "For an optional monthly intention-setting ritual, place the bracelet on a clean, dry surface overnight in indirect moonlight, or place it near a softly played singing bowl. You may also hold it between your palms, take three slow breaths and set a personal intention connected with the stated stone associations. Avoid water, salt baths and prolonged direct sunlight.",
    chargingFrequency:
      "A simple monthly reset, such as around the Full Moon, is sufficient if you choose to follow a charging ritual. Repeat sooner only when meaningful to you; daily or weekly charging is not necessary.",
    careInstructions:
      "Remove before bathing, swimming, workouts, heavy chores and sleeping. Apply perfume, lotion, hairspray and deodorant before wearing. Avoid overstretching the elastic, dropping beads on hard surfaces or storing the bracelet loose with metal jewellery. Store flat in a soft, dry pouch or separate compartment. Keep away from prolonged heat and direct sunlight.",
    certificateTesting:
      "100% Natural Gemstones • Authenticity You Can Trust • Each certified gemstone is accompanied by a formal laboratory report.",
    gemsGuarantee:
      "Each item is checked before dispatch for visible condition, finish and overall workmanship. Stone descriptions and any known treatments are based on information available from our supplier; natural stones may vary in colour, pattern, inclusions and appearance. A laboratory certificate is included only where the product listing specifically states one and the corresponding report is supplied. For concerns, contact SVASTIMAN with order details and clear photographs for review under the published return and support policy. This assurance covers the stated product description and visible workmanship only; it is not a promise of healing, protection, prosperity or any other personal outcome.",
  },
  BRC01: {
    sku: "B-46",
    name: "Amazonite : Stone of Courage & Truth",
    price: 899,
    originalPrice: 1299,
    image: "/images/bracelets/bracelet_amazonite.jpg",
    gallery: [
      {
        id: "main",
        label: "Pedestal View",
        src: "/images/bracelets/bracelet_amazonite.jpg",
        alt: "Amazonite : Stone of Courage & Truth with delicate dried florals",
      },
      {
        id: "lifestyle",
        label: "Sacred Altar",
        src: "/images/bracelets/bracelet_hero_amazonite_shiva.jpg",
        alt: "Amazonite stone bracelet with Lord Shiva and warm temple light",
      },
      {
        id: "wear",
        label: "Wrist Wear",
        src: "/images/bracelets/bracelet_wear_lifestyle.jpg",
        alt: "Model wearing natural Amazonite crystal gemstone bracelet in sunlight",
      },
      {
        id: "macro",
        label: "Crystal Texture",
        src: "/images/bracelets/amazonite.jpg",
        alt: "Macro crystalline texture of genuine untreated Amazonite beads",
      },
    ],
    details: {
      ref: "B-46",
      structure: "4-Strand High-Tensile Resilient Elastic",
      beadSize: "8.0mm Round",
      material: "Amazonite + Sphatik (Clear Quartz) + Hematite Accents",
      chakra: "Calm Communication + Emotional Balance + Grounding",
      madeIn: "100% Natural Gemstones • Formal Lab Report Included",
    },
    description:
      "The SVASTIMAN Amazonite Crystal Bracelet brings together amazonite with Sphatik (clear quartz) and hematite accents in a thoughtfully arranged design. Amazonite is traditionally associated with calm communication, emotional balance, grounding. Sphatik is commonly linked in crystal traditions with clarity and intention-setting, while hematite is associated with grounding and steadiness. These meanings are presented as traditional or symbolic associations, not guaranteed effects.",
    shortDescription:
      "A amazonite crystal bracelet, traditionally associated with calm communication, emotional balance, grounding—a thoughtful daily reminder of your personal intention.",
    stones: "Amazonite + Sphatik + Hematite",
    combinationBenefits: "Calm Communication + Emotional Balance + Grounding",
    howToWear:
      "Left wrist for calm, inward reflection; right wrist as a reminder to communicate clearly. In common modern crystal-wearing practice, the left wrist represents receiving or inward intention, and the right represents expression or action; this is optional, not a fixed rule. Wear comfortably, avoid overstretching the elastic, and remove before bathing, swimming, exercise or sleep.",
    cleansing:
      "Wipe gently with a clean, soft, dry microfibre cloth after wear. Do not soak or use salt water, soaps, alcohol, chemical jewellery dips, steam or ultrasonic cleaners. This design includes hematite accents, so keep the bracelet completely dry to help preserve the finish and lustre.",
    charging:
      "For an optional monthly intention-setting ritual, place the bracelet on a clean, dry surface overnight in indirect moonlight, or place it near a softly played singing bowl. You may also hold it between your palms, take three slow breaths and set a personal intention connected with the stated stone associations. Avoid water, salt baths and prolonged direct sunlight.",
    chargingFrequency:
      "A simple monthly reset, such as around the Full Moon, is sufficient if you choose to follow a charging ritual. Repeat sooner only when meaningful to you; daily or weekly charging is not necessary.",
    careInstructions:
      "Remove before bathing, swimming, workouts, heavy chores and sleeping. Apply perfume, lotion, hairspray and deodorant before wearing. Avoid overstretching the elastic, dropping beads on hard surfaces or storing the bracelet loose with metal jewellery. Store flat in a soft, dry pouch or separate compartment. Keep away from prolonged heat and direct sunlight.",
    certificateTesting:
      "100% Natural Gemstones • Authenticity You Can Trust • Each certified gemstone is accompanied by a formal laboratory report.",
    gemsGuarantee:
      "Each item is checked before dispatch for visible condition, finish and overall workmanship. Stone descriptions and any known treatments are based on information available from our supplier; natural stones may vary in colour, pattern, inclusions and appearance. A laboratory certificate is included only where the product listing specifically states one and the corresponding report is supplied. For concerns, contact SVASTIMAN with order details and clear photographs for review under the published return and support policy. This assurance covers the stated product description and visible workmanship only; it is not a promise of healing, protection, prosperity or any other personal outcome.",
  },
  BRC02: {
    sku: "BRC02",
    name: "7 Chakra Multi-Stone Energy Bracelet",
    price: 2499,
    originalPrice: 3199,
    image: "/images/bracelets/bracelet_7chakra.jpg",
    gallery: [
      {
        id: "main",
        label: "Overview",
        src: "/images/bracelets/bracelet_7chakra.jpg",
        alt: "7 Chakra Multi-Stone Energy Bracelet on beige stone with dried florals",
      },
      {
        id: "detail",
        label: "Crystals Detail",
        src: "/images/bracelets/7chakra.jpg",
        alt: "7 natural healing gemstones arranged by chakra spectrum",
      },
      {
        id: "wear",
        label: "Wrist Wear",
        src: "/images/bracelets/bracelet_wear_lifestyle.jpg",
        alt: "Model wearing multi-crystal chakra alignment bracelet",
      },
      {
        id: "ambient",
        label: "Altar Display",
        src: "/images/bracelets/bracelet_hero_amazonite_shiva.jpg",
        alt: "Sacred altar display with brass Shiva idol and diya",
      },
    ],
    details: {
      ref: "BRC02",
      structure: "4-Strand High-Tensile Stretch",
      beadSize: "8.0mm Round",
      material: "7 Natural Earth Gemstones",
      chakra: "All 7 Chakras (Root to Crown)",
      madeIn: "Svastimān Artisan Studio",
    },
    description:
      "A comprehensive energetic talisman integrating seven authentic earth crystals carefully tuned to balance every major energy vortex—from Root grounding to Crown illumination. Harmonizes physical stamina with intuitive clarity for holistic vitality.",
  },
  BRC03: {
    sku: "BRC03",
    name: "Royal Lapis Lazuli Intuition Bracelet",
    price: 2199,
    originalPrice: 2799,
    image: "/images/bracelets/bracelet_lapislazuli.jpg",
    gallery: [
      {
        id: "main",
        label: "Overview",
        src: "/images/bracelets/bracelet_lapislazuli.jpg",
        alt: "Royal deep blue Lapis Lazuli bracelet with golden pyrite flecks",
      },
      {
        id: "detail",
        label: "Mineral Detail",
        src: "/images/bracelets/lapislazuli.jpg",
        alt: "Macro crystalline view of deep blue lapis with golden pyrite specks",
      },
      {
        id: "wear",
        label: "Wrist Wear",
        src: "/images/bracelets/bracelet_wear_lifestyle.jpg",
        alt: "Model wearing natural gemstone bracelets in sunlight",
      },
      {
        id: "ambient",
        label: "Altar Display",
        src: "/images/bracelets/bracelet_hero_amazonite_shiva.jpg",
        alt: "Sacred gemstone altar display",
      },
    ],
    details: {
      ref: "BRC03",
      structure: "4-Strand High-Tensile Stretch",
      beadSize: "8.0mm Round",
      material: "Natural Celestial Lapis Lazuli with Pyrite",
      chakra: "Third Eye & Throat Chakra",
      madeIn: "Svastimān Artisan Studio",
    },
    description:
      "Revered since ancient Mesopotamian and Vedic eras as the stone of kings and mystics. Features deep celestial indigo lapis lazuli sprinkled with authentic golden pyrite flecks, activating inner wisdom, mental focus, and spiritual insight.",
  },
  BRC04: {
    sku: "BRC04",
    name: "Golden Tiger Eye Wealth Bracelet",
    price: 1799,
    originalPrice: 2299,
    image: "/images/bracelets/bracelet_tigereye.jpg",
    gallery: [
      {
        id: "main",
        label: "Overview",
        src: "/images/bracelets/bracelet_tigereye.jpg",
        alt: "Chatoyant golden Tiger Eye beaded bracelet with dried pampas grass",
      },
      {
        id: "detail",
        label: "Chatoyant Texture",
        src: "/images/bracelets/tigereye.jpg",
        alt: "Macro view of golden-amber silky optical chatoyancy",
      },
      {
        id: "wear",
        label: "Wrist Wear",
        src: "/images/bracelets/bracelet_wear_lifestyle.jpg",
        alt: "Model wearing Tiger Eye gemstone bracelet",
      },
      {
        id: "ambient",
        label: "Altar Display",
        src: "/images/bracelets/bracelet_hero_amazonite_shiva.jpg",
        alt: "Sacred altar display with Lord Shiva",
      },
    ],
    details: {
      ref: "BRC04",
      structure: "4-Strand High-Tensile Stretch",
      beadSize: "8.0mm Round",
      material: "Natural Chatoyant Golden Tiger Eye",
      chakra: "Solar Plexus & Root Chakra",
      madeIn: "Svastimān Artisan Studio",
    },
    description:
      "Displaying a mesmerizing golden-amber chatoyant silk luster. Highly revered as a stone of prosperity, inner resolve, fearlessness, and emotional grounding. Anchors solar vitality into the physical body.",
  },
  BRC05: {
    sku: "BRC05",
    name: "Divine Amethyst Meditative Bracelet",
    price: 2299,
    originalPrice: 2899,
    image: "/images/bracelets/bracelet_amethyst.jpg",
    gallery: [
      {
        id: "main",
        label: "Overview",
        src: "/images/bracelets/bracelet_amethyst.jpg",
        alt: "Vibrant purple Amethyst beaded bracelet with dried lavender",
      },
      {
        id: "detail",
        label: "Violet Quartz",
        src: "/images/bracelets/amethyst.jpg",
        alt: "Macro view of natural purple Amethyst crystal beads",
      },
      {
        id: "wear",
        label: "Wrist Wear",
        src: "/images/bracelets/bracelet_wear_lifestyle.jpg",
        alt: "Model wearing Amethyst crystal bracelet",
      },
      {
        id: "ambient",
        label: "Altar Display",
        src: "/images/bracelets/bracelet_hero_amazonite_shiva.jpg",
        alt: "Sacred altar display with Lord Shiva",
      },
    ],
    details: {
      ref: "BRC05",
      structure: "4-Strand High-Tensile Stretch",
      beadSize: "8.5mm Round",
      material: "100% Grade-AAA Deep Violet Amethyst",
      chakra: "Crown & Third Eye Chakra",
      madeIn: "Svastimān Artisan Studio",
    },
    description:
      "Radiating tranquil purple frequencies that quiet an overactive mind. Fosters deep meditative absorption, peaceful sleep, and protection against negative auric energies. Carries the purifying violet flame of spiritual awareness.",
  },
  BRC06: {
    sku: "BRC06",
    name: "Rose Quartz Unconditional Love Bracelet",
    price: 1699,
    originalPrice: 2199,
    image: "/images/bracelets/bracelet_rosequartz.jpg",
    gallery: [
      {
        id: "main",
        label: "Overview",
        src: "/images/bracelets/bracelet_rosequartz.jpg",
        alt: "Natural soft blush pink Rose Quartz bracelet with dried florals",
      },
      {
        id: "detail",
        label: "Heart Crystal",
        src: "/images/bracelets/rosequartz.jpg",
        alt: "Macro view of translucent pink rose quartz beads",
      },
      {
        id: "wear",
        label: "Wrist Wear",
        src: "/images/bracelets/bracelet_wear_lifestyle.jpg",
        alt: "Model wearing Rose Quartz bracelet",
      },
      {
        id: "ambient",
        label: "Altar Display",
        src: "/images/bracelets/bracelet_hero_amazonite_shiva.jpg",
        alt: "Sacred altar display with Lord Shiva",
      },
    ],
    details: {
      ref: "BRC06",
      structure: "4-Strand High-Tensile Stretch",
      beadSize: "8.0mm Round",
      material: "100% Natural Translucent Rose Quartz",
      chakra: "Anahata (Heart Chakra)",
      madeIn: "Svastimān Artisan Studio",
    },
    description:
      "The quintessential crystal of unconditional compassion, emotional healing, and gentle peace. Bathed in soft blush pink translucency, it dissolves emotional grief, fostering self-acceptance, deep relational harmony, and inner stillness.",
  },
  BRC07: {
    sku: "BRC07",
    name: "Obsidian Black Onyx Shielding Bracelet",
    price: 1699,
    originalPrice: 2199,
    image: "/images/bracelets/bracelet_blackonyx.jpg",
    gallery: [
      {
        id: "main",
        label: "Overview",
        src: "/images/bracelets/bracelet_blackonyx.jpg",
        alt: "Glossy obsidian Black Onyx bracelet on beige stone with dried florals",
      },
      {
        id: "detail",
        label: "Onyx Texture",
        src: "/images/bracelets/blackonyx.jpg",
        alt: "Macro view of high-polish obsidian black onyx beads",
      },
      {
        id: "wear",
        label: "Wrist Wear",
        src: "/images/bracelets/bracelet_wear_lifestyle.jpg",
        alt: "Model wearing protective gemstone bracelet",
      },
      {
        id: "ambient",
        label: "Altar Display",
        src: "/images/bracelets/bracelet_hero_amazonite_shiva.jpg",
        alt: "Sacred altar display with Lord Shiva",
      },
    ],
    details: {
      ref: "BRC07",
      structure: "4-Strand High-Tensile Stretch",
      beadSize: "8.0mm Round",
      material: "100% Natural Black Onyx Mineral",
      chakra: "Muladhara (Root Chakra)",
      madeIn: "Svastimān Artisan Studio",
    },
    description:
      "A protective energetic barrier that absorbs and transmutes negative environmental vibrations. Promotes steadfast emotional stamina, mental resilience, and grounded composure during high-stress situations.",
  },
  BRC08: {
    sku: "BRC08",
    name: "Golden Citrine Abundance & Wealth Bracelet",
    price: 1999,
    originalPrice: 2599,
    image: "/images/bracelets/bracelet_citrine.jpg",
    gallery: [
      {
        id: "main",
        label: "Overview",
        src: "/images/bracelets/bracelet_citrine.jpg",
        alt: "Honey amber Citrine gemstone bracelet with dried florals",
      },
      {
        id: "detail",
        label: "Solar Crystal",
        src: "/images/bracelets/citrine.jpg",
        alt: "Macro view of luminous golden citrine crystal beads",
      },
      {
        id: "wear",
        label: "Wrist Wear",
        src: "/images/bracelets/bracelet_wear_lifestyle.jpg",
        alt: "Model wearing Citrine prosperity bracelet",
      },
      {
        id: "ambient",
        label: "Altar Display",
        src: "/images/bracelets/bracelet_hero_amazonite_shiva.jpg",
        alt: "Sacred altar display with Lord Shiva",
      },
    ],
    details: {
      ref: "BRC08",
      structure: "4-Strand High-Tensile Stretch",
      beadSize: "8.0mm Round",
      material: "Natural Golden Honey Citrine Quartz",
      chakra: "Manipura (Solar Plexus Chakra)",
      madeIn: "Svastimān Artisan Studio",
    },
    description:
      "Known as the Merchant's Stone of Prosperity and Joy. Its bright solar frequencies inspire optimism, creative vitality, manifestation, and financial growth without accumulating dense stagnant energies.",
  },
  BRC09: {
    sku: "BRC09",
    name: "Emerald Green Aventurine Opportunity Bracelet",
    price: 1799,
    originalPrice: 2399,
    image: "/images/bracelets/bracelet_greenaventurine.jpg",
    gallery: [
      {
        id: "main",
        label: "Overview",
        src: "/images/bracelets/bracelet_greenaventurine.jpg",
        alt: "Emerald green aventurine gemstone bracelet with dried florals",
      },
      {
        id: "detail",
        label: "Forest Quartz",
        src: "/images/bracelets/greenaventurine.jpg",
        alt: "Macro view of green aventurine with shimmering mica platelets",
      },
      {
        id: "wear",
        label: "Wrist Wear",
        src: "/images/bracelets/bracelet_wear_lifestyle.jpg",
        alt: "Model wearing Green Aventurine bracelet",
      },
      {
        id: "ambient",
        label: "Altar Display",
        src: "/images/bracelets/bracelet_hero_amazonite_shiva.jpg",
        alt: "Sacred altar display with Lord Shiva",
      },
    ],
    details: {
      ref: "BRC09",
      structure: "4-Strand High-Tensile Stretch",
      beadSize: "8.0mm Round",
      material: "100% Natural Green Aventurine Quartz",
      chakra: "Anahata (Heart Chakra)",
      madeIn: "Svastimān Artisan Studio",
    },
    description:
      "Celebrated as the Stone of Opportunity and Good Fortune. Features gentle shimmering mica platelets within rich forest-green quartz, harmonizing emotional balance and opening pathways to unexpected blessings.",
  },
};
