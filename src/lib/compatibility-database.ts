export type DentalNeedId =
  | "placa"
  | "sensibles"
  | "ortodoncia"
  | "blanqueamiento"
  | "infantil"
  | "cargador";

export interface DentalNeedOption {
  id: DentalNeedId;
  label: string;
  shortLabel: string;
  description: string;
}

export const DENTAL_NEEDS: DentalNeedOption[] = [
  {
    id: "placa",
    label: "Limpieza diaria antiplaca",
    shortLabel: "Limpieza diaria",
    description: "Máxima eliminación de placa bacteriana en encías sanas.",
  },
  {
    id: "sensibles",
    label: "Encías sensibles / sangrantes",
    shortLabel: "Encías sensibles",
    description: "Filamentos ultrafinos o extra suaves para retracción o gingivitis.",
  },
  {
    id: "ortodoncia",
    label: "Ortodoncia, brackets o implantes",
    shortLabel: "Brackets / Implantes",
    description: "Geometría de acceso alrededor de alambres, coronas y puentes.",
  },
  {
    id: "blanqueamiento",
    label: "Blanqueamiento antimanchas",
    shortLabel: "Blanqueamiento",
    description: "Cerdas pulidoras para manchas superficiales de café, té o vino.",
  },
  {
    id: "infantil",
    label: "Uso infantil (3 a 12 años)",
    shortLabel: "Infantil",
    description: "Cabezal compacto y extra suave adaptado a bocas pequeñas.",
  },
  {
    id: "cargador",
    label: "Cargador, base o estuche",
    shortLabel: "Cargador / Estuche",
    description: "Base inductiva, cargador magnético, voltaje y funda de viaje.",
  },
];

export interface RecommendationDetail {
  originalModel: string;
  code: string;
  why: string;
  queryES: string;
  queryUS: string;
  budgetAlternative?: {
    name: string;
    queryES: string;
    queryUS: string;
  };
  guideSlug?: string;
}

export interface DeviceCompatibilityEntry {
  id: string;
  brandId: string;
  brandName: string;
  deviceCategory: "cepillo" | "irrigador";
  seriesName: string;
  modelExamples: string[];
  typeCodes: string[];
  mountSystem: string;
  chargerSpec: string;
  criticalWarning: string;
  annualHeadCostRangeEur: string;
  recommendations: Record<DentalNeedId, RecommendationDetail>;
}

export interface BrandGroup {
  id: string;
  name: string;
  badge: string;
}

export const BRAND_GROUPS: BrandGroup[] = [
  { id: "oral-b", name: "Oral-B (Braun)", badge: "Estándar · iO · Pulsonic · OxyJet" },
  { id: "philips-sonicare", name: "Philips Sonicare", badge: "Click-On · BrushSync · One · Power Flosser" },
  { id: "waterpik", name: "Waterpik", badge: "WP-660 · WP-100 · WP-560 · Sonic-Fusion" },
  { id: "xiaomi", name: "Xiaomi / Mijia", badge: "T100 · T300 · T500 · T700 · MEO701" },
  { id: "oclean", name: "Oclean", badge: "X Pro Elite · X10 · Flow · Endurance" },
  { id: "otros", name: "Panasonic / Bitvae / Cecotec", badge: "EW1211 · D2/R2/C2 · Bamba ToothCare" },
];

export const COMPATIBILITY_DB: DeviceCompatibilityEntry[] = [
  {
    id: "oral-b-estandar",
    brandId: "oral-b",
    brandName: "Oral-B",
    deviceCategory: "cepillo",
    seriesName: "Oral-B Gama Estándar (Vitality, Pro 1/2/3, Smart, Genius, Kids)",
    modelExamples: [
      "Vitality Pro",
      "Pro 1 700 / 750",
      "Pro 3 3000 / 3500 / 3900",
      "Smart 4 4000N / 4500",
      "Genius X",
      "Oral-B Kids 3+ / Junior 6+",
    ],
    typeCodes: ["Type 3709", "Type 3710", "Type 3756", "Type 3766", "Type 3765", "Type 3772"],
    mountSystem: "Eje rotatorio-oscilante tradicional Oral-B (anclaje mecánico de pivote)",
    chargerSpec: "Base inductiva clásica Braun Oral-B Tipo 3757 (220-240V UE o 110-120V US)",
    criticalWarning:
      "NO compres cabezales Oral-B iO ni Oral-B Pulsonic: su interior magnético o sónico no encaja en el eje tradicional.",
    annualHeadCostRangeEur: "11 € – 18 € / año (pack XXL original)",
    recommendations: {
      placa: {
        originalModel: "Oral-B CrossAction CleanMaximiser",
        code: "EB50",
        why: "Cerdas inclinadas a 16° que rodean cada diente y cambian de verde a amarillo a los 3 meses.",
        queryES: "Oral-B CrossAction CleanMaximiser EB50 pack 10",
        queryUS: "Oral-B CrossAction Replacement Brush Heads EB50",
        budgetAlternative: {
          name: "vikicon Cabezales Compatibles Oral-B Estándar (Pack 16)",
          queryES: "vikicon cabezales compatibles Oral-B pack 16",
          queryUS: "vikicon Replacement Toothbrush Heads for Oral-B",
        },
        guideSlug: "oral-b-crossaction-eb50-cleanmaximiser-analisis",
      },
      sensibles: {
        originalModel: "Oral-B Sensi UltraThin / Sensitive Clean",
        code: "EB60",
        why: "Combina filamentos ultrafinos en el borde exterior para proteger encías retraídas o sangrantes.",
        queryES: "Oral-B Sensitive Clean Sensi UltraThin EB60 cabezales originales",
        queryUS: "Oral-B Sensitive Gum Care Replacement Brush Heads EB60",
        budgetAlternative: {
          name: "Demirdental Cabezales Extra Suaves Compatibles Oral-B",
          queryES: "Demirdental cabezales sensibles compatibles Oral-B",
          queryUS: "Soft Replacement Brush Heads for Oral-B Sensitive",
        },
        guideSlug: "oral-b-sensi-ultrathin-eb60-sensitive-clean-analisis",
      },
      ortodoncia: {
        originalModel: "Oral-B Ortho Care Essentials (Ortho + Interspace)",
        code: "OD17 + IP17",
        why: "Incluye cabezal con corona central rebajada para rodear brackets y punta PowerTip interdental.",
        queryES: "Oral-B Ortho Care Essentials OD17 cabezales ortodoncia",
        queryUS: "Oral-B Ortho Care Essentials Replacement Brush Heads",
        guideSlug: "oral-b-ortho-care-essentials-od17-brackets-analisis",
      },
      blanqueamiento: {
        originalModel: "Oral-B 3D White CleanMaximiser",
        code: "EB18",
        why: "Integra copa pulidora central de elastómero que reduce manchas superficiales de café y té.",
        queryES: "Oral-B 3D White CleanMaximiser EB18 cabezales originales",
        queryUS: "Oral-B 3D White Replacement Brush Heads EB18",
        guideSlug: "oral-b-3d-white-eb18-cleanmaximiser-analisis",
      },
      infantil: {
        originalModel: "Oral-B Kids 3+ Extra Suave (Frozen / Spiderman / Star Wars)",
        code: "EB10",
        why: "Cabezal compacto de filamentos cortos y ultrasuaves compatible con cualquier mango estándar Oral-B.",
        queryES: "Oral-B Kids cabezales recambio EB10 originales",
        queryUS: "Oral-B Kids Replacement Brush Heads EB10",
        guideSlug: "oral-b-kids-eb10-recambios-infantiles-analisis",
      },
      cargador: {
        originalModel: "Cargador Inductivo Braun Oral-B Tipo 3757 + Estuche Rígido",
        code: "Braun 3757",
        why: "Base estanca IP67 válida para Vitality, Pro 1/2/3, Smart, Genius y Kids. Revisa voltaje 220V vs 110V.",
        queryES: "Cargador original Braun Oral-B 3757",
        queryUS: "Oral-B Braun 3757 Charger",
        guideSlug: "cargador-oral-b-3757-vs-base-magnetica-io-3768",
      },
    },
  },
  {
    id: "oral-b-io-2-6",
    brandId: "oral-b",
    brandName: "Oral-B",
    deviceCategory: "cepillo",
    seriesName: "Oral-B iO Series 2, 3, 4, 5 y 6 (Acople Magnético + Base 3757)",
    modelExamples: ["Oral-B iO 2", "Oral-B iO 3", "Oral-B iO 4", "Oral-B iO 5", "Oral-B iO 6"],
    typeCodes: ["Type 3758", "Type 3776", "Type 3794"],
    mountSystem: "Acople magnético lineal exclusivo Oral-B iO (hueco hexagonal interno)",
    chargerSpec: "Base inductiva con espiga clásica Braun Tipo 3757 (hueco inferior en el mango)",
    criticalWarning:
      "Solo acepta cabezales Oral-B iO (NO sirven EB50/EB60). OJO con el cargador: iO 2 a 6 usan base clásica 3757, NO el disco plano 3768 de los iO 7–10.",
    annualHeadCostRangeEur: "26 € – 38 € / año (pack original iO)",
    recommendations: {
      placa: {
        originalModel: "Oral-B iO Ultimate Clean",
        code: "iO-UC",
        why: "Penachos entrecruzados a 16° diseñados para transmitir la microvibración magnética hasta la línea gingival.",
        queryES: "Oral-B iO Ultimate Clean cabezales originales pack 6",
        queryUS: "Oral-B iO Ultimate Clean Replacement Brush Heads",
        budgetAlternative: {
          name: "Cabezales Compatibles para Oral-B iO (Pack Ahorro 8 uds)",
          queryES: "cabezales compatibles Oral-B iO pack 8",
          queryUS: "Replacement Brush Heads Compatible with Oral-B iO",
        },
        guideSlug: "oral-b-io-ultimate-clean-vs-gentle-care",
      },
      sensibles: {
        originalModel: "Oral-B iO Gentle Care",
        code: "iO-GC",
        why: "Hasta 4.000 filamentos cóncavos ultrafinos que amortiguan la presión sobre encías delicadas.",
        queryES: "Oral-B iO Gentle Care cabezales originales",
        queryUS: "Oral-B iO Gentle Care Replacement Brush Heads",
        guideSlug: "oral-b-io-gentle-care-encias-sensibles-analisis",
      },
      ortodoncia: {
        originalModel: "Oral-B iO Specialised Clean",
        code: "iO-SC",
        why: "Penacho central estrecho y denso creado específicamente para brackets, implantes y muelas del juicio.",
        queryES: "Oral-B iO Specialised Clean cabezales ortodoncia implantes",
        queryUS: "Oral-B iO Specialized Clean Replacement Brush Heads",
        guideSlug: "oral-b-io-specialised-clean-ortodoncia-implantes-analisis",
      },
      blanqueamiento: {
        originalModel: "Oral-B iO Radiant White",
        code: "iO-RW",
        why: "Incorpora pétalos pulidores alrededor de las cerdas que eliminan manchas sin perder suavidad.",
        queryES: "Oral-B iO Radiant White cabezales originales",
        queryUS: "Oral-B iO Radiant White Replacement Brush Heads",
        guideSlug: "oral-b-io-radiant-white-blanqueamiento-analisis",
      },
      infantil: {
        originalModel: "Oral-B iO Gentle Care (en modo Ultrasensible)",
        code: "iO-GC",
        why: "No existe cabezal EB10 para iO; para preadolescentes 9+ años usar iO Gentle Care en modo ultrasensible.",
        queryES: "Oral-B iO Gentle Care cabezales recambio",
        queryUS: "Oral-B iO Gentle Care Brush Heads",
        guideSlug: "oral-b-io-ultimate-clean-vs-gentle-care",
      },
      cargador: {
        originalModel: "Cargador Clásico Braun Oral-B Tipo 3757 (válido para iO 2–6)",
        code: "Braun 3757",
        why: "Los mangos iO 2, 3, 4, 5 y 6 conservan el hueco inferior de la base 3757 tradicional.",
        queryES: "Cargador Oral-B 3757 compatible iO 3 iO 4 iO 5 iO 6",
        queryUS: "Oral-B 3757 Charger for iO 3 4 5 6",
        guideSlug: "cargador-oral-b-3757-vs-base-magnetica-io-3768",
      },
    },
  },
  {
    id: "oral-b-io-7-10",
    brandId: "oral-b",
    brandName: "Oral-B",
    deviceCategory: "cepillo",
    seriesName: "Oral-B iO Series 7, 8, 9 y 10 (Base Magnética Rápida 3768)",
    modelExamples: ["Oral-B iO 7", "Oral-B iO 8", "Oral-B iO 9", "Oral-B iO 10 (iO Sense)"],
    typeCodes: ["Type 3767", "Type 3753", "Type 3786"],
    mountSystem: "Acople magnético lineal exclusivo Oral-B iO",
    chargerSpec: "Disco de carga rápida magnética plana Tipo 3768 (carga en ~3 h; fondo plano sin hueco)",
    criticalWarning:
      "NO encaja en cargadores tradicionales 3757 ni acepta cabezales estándar EB50/EB60. Requiere cabezales Oral-B iO y cargador magnético plano 3768.",
    annualHeadCostRangeEur: "26 € – 38 € / año (pack original iO)",
    recommendations: {
      placa: {
        originalModel: "Oral-B iO Ultimate Clean",
        code: "iO-UC",
        why: "Aprovecha al máximo la potencia lineal y los sensores 3D de las gamas iO 7, 8, 9 y 10.",
        queryES: "Oral-B iO Ultimate Clean negro blanco pack 6",
        queryUS: "Oral-B iO Ultimate Clean Brush Heads 6 Count",
        guideSlug: "oral-b-io-ultimate-clean-vs-gentle-care",
      },
      sensibles: {
        originalModel: "Oral-B iO Gentle Care",
        code: "iO-GC",
        why: "Máxima densidad de filamentos suaves para encías inflamadas o hipersensibilidad dentinaria.",
        queryES: "Oral-B iO Gentle Care recambios originales",
        queryUS: "Oral-B iO Gentle Care Replacement Heads",
        guideSlug: "oral-b-io-gentle-care-encias-sensibles-analisis",
      },
      ortodoncia: {
        originalModel: "Oral-B iO Specialised Clean",
        code: "iO-SC",
        why: "Diseñado para rodear brackets, arcos, coronas y zonas posteriores estrechas.",
        queryES: "Oral-B iO Specialised Clean cabezales",
        queryUS: "Oral-B iO Specialized Clean Brush Heads",
        guideSlug: "oral-b-io-specialised-clean-ortodoncia-implantes-analisis",
      },
      blanqueamiento: {
        originalModel: "Oral-B iO Radiant White",
        code: "iO-RW",
        why: "Combina cerdas anguladas y pétalos de pulido suave para el modo Blanqueamiento de iO 8/9/10.",
        queryES: "Oral-B iO Radiant White cabezales",
        queryUS: "Oral-B iO Radiant White Brush Heads",
        guideSlug: "oral-b-io-radiant-white-blanqueamiento-analisis",
      },
      infantil: {
        originalModel: "Oral-B iO Gentle Care",
        code: "iO-GC",
        why: "En adolescentes mayores de 10 años usar únicamente con modo Extrasensible activo.",
        queryES: "Oral-B iO Gentle Care pack",
        queryUS: "Oral-B iO Gentle Care Brush Heads",
      },
      cargador: {
        originalModel: "Base de Carga Magnética Rápida Oral-B iO Tipo 3768 / Estuche Power2Go",
        code: "Braun 3768",
        why: "Única base plana magnética compatible con el fondo sellado de iO 7, 8, 9 y 10.",
        queryES: "Cargador magnetico Oral-B iO 3768 iO 7 8 9",
        queryUS: "Oral-B iO Magnetic Charger 3768 for iO 7 8 9",
        guideSlug: "cargador-oral-b-3757-vs-base-magnetica-io-3768",
      },
    },
  },
  {
    id: "philips-sonicare-clickon",
    brandId: "philips-sonicare",
    brandName: "Philips Sonicare",
    deviceCategory: "cepillo",
    seriesName: "Philips Sonicare Click-On (Series 2100, 3100, ProtectiveClean 4300/6100, DiamondClean 9000, 9900 Prestige)",
    modelExamples: [
      "Sonicare 2100 / 3100 (HX3671)",
      "ProtectiveClean 4300 (HX6807)",
      "ProtectiveClean 6100 (HX6877)",
      "DiamondClean 9000 (HX9911)",
      "9900 Prestige (HX9992)",
    ],
    typeCodes: ["HX3651", "HX3671", "HX6807", "HX6877", "HX9911", "HX9992"],
    mountSystem: "Sistema universal Click-On a presión (con chip NFC BrushSync en cabezales originales)",
    chargerSpec: "Base inductiva Philips HX6100 (Series 2100–6100/Kids) o vaso/base USB-C (DiamondClean 9000 / 9900)",
    criticalWarning:
      "La holgura de ~1 mm entre el cabezal y el mango es NORMAL y necesaria para la vibración sónica de 62.000 mov/min. NO sirve para Philips One ni antiguos Essence atornillables.",
    annualHeadCostRangeEur: "22 € – 36 € / año (pack original 4–8 uds)",
    recommendations: {
      placa: {
        originalModel: "Philips Sonicare C2 Optimal Plaque Defense (o A3 All-in-One)",
        code: "HX9024 / HX9092",
        why: "C2 es el mejor en relación calidad-precio para placa diaria; C3 y A3 añaden laterales flexibles adaptativos.",
        queryES: "Philips Sonicare C2 Optimal Plaque Defense HX9024 pack 4",
        queryUS: "Philips Sonicare C2 Optimal Plaque Control HX9024",
        budgetAlternative: {
          name: "Cabezales Compatibles Click-On para Philips Sonicare (Pack 8–10)",
          queryES: "cabezales compatibles Philips Sonicare pack 8",
          queryUS: "Replacement Brush Heads for Philips Sonicare Click-On",
        },
        guideSlug: "philips-sonicare-c2-vs-c3-vs-a3-all-in-one",
      },
      sensibles: {
        originalModel: "Philips Sonicare G3 Premium Gum Care (o S Sensitive)",
        code: "HX9054 / HX6054",
        why: "Laterales de goma suave que absorben el exceso de presión y limpian el margen gingival sin sangrado.",
        queryES: "Philips Sonicare G3 Premium Gum Care HX9054 cabezales",
        queryUS: "Philips Sonicare G3 Premium Gum Care HX9054",
        guideSlug: "philips-sonicare-g3-premium-gum-care-hx9054-analisis",
      },
      ortodoncia: {
        originalModel: "Philips Sonicare C3 Premium Plaque Control (o C2 Compacto)",
        code: "HX9044",
        why: "Sus bordes flexibles se adaptan al relieve de brackets y retenedores sin golpear el metal.",
        queryES: "Philips Sonicare C3 Premium Plaque Control HX9044",
        queryUS: "Philips Sonicare C3 Premium Plaque Control HX9044",
        guideSlug: "philips-sonicare-c3-premium-plaque-control-hx9044-analisis",
      },
      blanqueamiento: {
        originalModel: "Philips Sonicare W2 Optimal White",
        code: "HX6064",
        why: "Almohadilla central de cerdas en forma de diamante para pulir manchas en 7 días con chip BrushSync.",
        queryES: "Philips Sonicare W2 Optimal White HX6064 cabezales",
        queryUS: "Philips Sonicare W2 Optimal White HX6064",
        guideSlug: "philips-sonicare-w2-optimal-white-hx6064-analisis",
      },
      infantil: {
        originalModel: "Philips Sonicare For Kids (3+ Compacto o 7+ Estándar)",
        code: "HX6032 / HX6042",
        why: "Dorso recubierto de goma protectora que evita golpes en dientes y encías infantiles; encaja en cualquier Click-On.",
        queryES: "Philips Sonicare For Kids cabezales HX6042 HX6032",
        queryUS: "Philips Sonicare For Kids Replacement Brush Heads",
        guideSlug: "philips-sonicare-for-kids-hx6042-hx6032-cabezales-analisis",
      },
      cargador: {
        originalModel: "Cargador Original Philips Sonicare HX6100 (o Base USB 3100/DiamondClean)",
        code: "HX6100",
        why: "Compatible con ProtectiveClean 4100/4300/5100/6100, HealthyWhite y Kids. Multivoltaje 110-220V.",
        queryES: "Cargador Philips Sonicare HX6100 original",
        queryUS: "Philips Sonicare HX6100 Replacement Charger",
        guideSlug: "cargador-philips-sonicare-hx6100-compatibilidad-analisis",
      },
    },
  },
  {
    id: "philips-one",
    brandId: "philips-sonicare",
    brandName: "Philips Sonicare",
    deviceCategory: "cepillo",
    seriesName: "Philips One by Sonicare (HY1100 pilas / HY1200 recargable USB-C)",
    modelExamples: ["Philips One HY1100", "Philips One HY1200"],
    typeCodes: ["HY1100", "HY1200", "BH1022"],
    mountSystem: "Anclaje fino exclusivo Philips One (eje delgado incompatible con Sonicare Click-On)",
    chargerSpec: "Cable USB-C integrado (HY1200) o pila AAA estándar (HY1100)",
    criticalWarning:
      "NO compres cabezales Philips Sonicare normales (C2/W2/A3): el cuello de Philips One es mucho más fino y solo acepta recambios BH1022.",
    annualHeadCostRangeEur: "18 € – 24 € / año",
    recommendations: {
      placa: {
        originalModel: "Philips One by Sonicare Recambios Originales",
        code: "BH1022",
        why: "Único cabezal diseñado para el mango compacto de viaje Philips One con microvibraciones suaves.",
        queryES: "Philips One by Sonicare cabezales BH1022",
        queryUS: "Philips One by Sonicare Replacement Brush Heads BH1022",
        guideSlug: "philips-one-by-sonicare-bh1022-recambios-analisis",
      },
      sensibles: {
        originalModel: "Philips One by Sonicare Recambios Originales (cerdas suaves)",
        code: "BH1022",
        why: "Todos los recambios BH1022 montan filamentos suaves redondeados aptos para encías delicadas.",
        queryES: "Philips One by Sonicare recambios BH1022",
        queryUS: "Philips One Replacement Brush Heads BH1022",
      },
      ortodoncia: {
        originalModel: "Philips One BH1022 + cepillo interdental fino",
        code: "BH1022",
        why: "Por su cabezal estrecho limpia bien entre brackets, complementado con interdental ISO.",
        queryES: "Philips One cabezales BH1022",
        queryUS: "Philips One Replacement Heads BH1022",
      },
      blanqueamiento: {
        originalModel: "Philips One BH1022",
        code: "BH1022",
        why: "No existen variantes W2 para Philips One; combina BH1022 con dentífrico de bajo RDA.",
        queryES: "Philips One cabezales recambio BH1022",
        queryUS: "Philips One Replacement Heads BH1022",
      },
      infantil: {
        originalModel: "Philips One BH1022 (adolescentes 10+ años)",
        code: "BH1022",
        why: "Su tamaño reducido lo hace práctico para viajes escolares de preadolescentes.",
        queryES: "Philips One recambios BH1022",
        queryUS: "Philips One Replacement Heads BH1022",
      },
      cargador: {
        originalModel: "Cable USB-A a USB-C estándar (para HY1200) y estuche original",
        code: "USB-C 5V",
        why: "El HY1200 carga por puerto USB-C estándar sin requerir base inductiva propietaria.",
        queryES: "Philips One HY1200 estuche cable",
        queryUS: "Philips One HY1200 Rechargeable Toothbrush",
      },
    },
  },
  {
    id: "waterpik-sobremesa-portatil",
    brandId: "waterpik",
    brandName: "Waterpik",
    deviceCategory: "irrigador",
    seriesName: "Waterpik Sobremesa y Portátiles (WP-660, WP-100, WP-300, WP-560, WP-450, WF-13)",
    modelExamples: [
      "Waterpik Ultra Professional WP-660EU / Aquarius",
      "Waterpik Ultra WP-100",
      "Waterpik Traveler WP-300",
      "Waterpik Cordless Advanced WP-560 / WP-580",
      "Waterpik Cordless Plus WP-450 / Pearl WF-13",
    ],
    typeCodes: ["WP-660", "WP-660EU", "WP-100", "WP-300", "WP-560", "WP-450", "WF-13"],
    mountSystem: "Boquillas universales Waterpik con pestaña de bloqueo (JT / OD / PS / PP / TC)",
    chargerSpec: "Enchufe directo sobremesa (220V EU o 120V US) o cargador magnético 5V (WP-560)",
    criticalWarning:
      "Todas las boquillas serie 100E encajan en WP-660, WP-100, WP-560 y WP-450, pero NO sirven en el híbrido Waterpik Sonic-Fusion (usa cabezales SFRB).",
    annualHeadCostRangeEur: "14 € – 22 € / año (cambio cada 3–6 meses)",
    recommendations: {
      placa: {
        originalModel: "Waterpik Boquillas Clásicas Jet Tip",
        code: "JT-100E",
        why: "Chorro fino estándar para limpieza diaria interdental y subgingival en encías sanas.",
        queryES: "Waterpik boquillas clasicas JT-100E originales",
        queryUS: "Waterpik Classic Jet Tips JT-100E",
        guideSlug: "mejores-boquillas-recambio-waterpik-jt100-od100-ps100",
      },
      sensibles: {
        originalModel: "Waterpik Boquilla Periodontal Pik Pocket",
        code: "PP-100E",
        why: "Punta de goma ultrasuave pensada para usar siempre a presión mínima (niveles 1–2) en bolsas periodontales.",
        queryES: "Waterpik boquillas Pik Pocket PP-100E originales",
        queryUS: "Waterpik Pik Pocket Tips PP-100E",
        guideSlug: "mejores-boquillas-recambio-waterpik-jt100-od100-ps100",
      },
      ortodoncia: {
        originalModel: "Waterpik Boquilla Ortodóntica OD-100E (y Plaque Seeker PS-100E para implantes)",
        code: "OD-100E / PS-100E",
        why: "Punta cónica con cepillo integrado que despega restos pegados alrededor de brackets o coronas.",
        queryES: "Waterpik boquillas ortodoncia OD-100E Plaque Seeker PS-100E",
        queryUS: "Waterpik Orthodontic Tips OD-100E Plaque Seeker PS-100E",
        guideSlug: "mejores-boquillas-recambio-waterpik-jt100-od100-ps100",
      },
      blanqueamiento: {
        originalModel: "Waterpik JT-100E + Limpiador Lingual TC-100E",
        code: "JT-100E + TC-100E",
        why: "Mantiene espacios interdentales libres de pigmentos y elimina biofilm lingual causante de halitosis.",
        queryES: "Waterpik boquillas recambio TC-100E JT-100E",
        queryUS: "Waterpik Tongue Cleaner Tips TC-100E",
      },
      infantil: {
        originalModel: "Waterpik OD-100E o JT-100E (en niños 6+ con supervisión y presión 1–3)",
        code: "OD-100E",
        why: "Muy útil en ortodoncia infantil siempre iniciando en la presión más suave del dial.",
        queryES: "Waterpik boquillas OD-100E recambio",
        queryUS: "Waterpik Orthodontic Tips OD-100E",
      },
      cargador: {
        originalModel: "Kit Manguera + Mango Repuesto WP-100/WP-660 o Cargador Magnético WP-560",
        code: "WP-100/660 Hose",
        why: "Si tu sobremesa pierde presión por manguera agrietada, cambiar el kit de mango cuesta una fracción de un equipo nuevo.",
        queryES: "Repuesto manguera mango Waterpik WP-100 WP-660",
        queryUS: "Waterpik WP-100 WP-660 Replacement Hose Handle Kit",
        guideSlug: "kit-repuesto-manguera-mango-waterpik-wp100-wp660-analisis",
      },
    },
  },
  {
    id: "xiaomi-t300-t500-t700",
    brandId: "xiaomi",
    brandName: "Xiaomi",
    deviceCategory: "cepillo",
    seriesName: "Xiaomi Mi Smart Electric Toothbrush (T300 / T500 vs T100 vs T700)",
    modelExamples: ["Xiaomi T300", "Xiaomi T500", "Xiaomi T100", "Xiaomi T700", "Xiaomi Oscillation"],
    typeCodes: ["MES601", "MES602", "MBS302", "MES302", "MBS304"],
    mountSystem: "T300 y T500 comparten anclaje (MBS302); T100 (MES302) y T700 (MBS304) son exclusivos",
    chargerSpec: "Base inductiva USB (T500/T700) o carga directa USB-C en el mango (T300/T100)",
    criticalWarning:
      "ATENCIÓN: Los cabezales del Xiaomi T500 SÍ valen para el T300, pero NO encajan en el económico T100 ni en el fino T700.",
    annualHeadCostRangeEur: "12 € – 19 € / año",
    recommendations: {
      placa: {
        originalModel: "Xiaomi Mi Electric Toothbrush Head Regular (T300/T500)",
        code: "MBS302 / DDYST01SKS",
        why: "Cerdas DuPont sin metal antioxidante de alta densidad para el motor de 31.000 vibraciones/min.",
        queryES: "Xiaomi cabezales originales T500 T300 MBS302",
        queryUS: "Xiaomi Mi Electric Toothbrush Replacement Heads T500 T300",
        guideSlug: "mejores-cabezales-recambio-xiaomi-oclean",
      },
      sensibles: {
        originalModel: "Xiaomi Electric Toothbrush Head Gum Care / Sensitive (T300/T500) o T700 MBS304",
        code: "MBS305 / MBS304",
        why: "Filamentos ultrafinos de 0,127 mm diseñados para encías sensibles sin vibración agresiva.",
        queryES: "Xiaomi cabezales sensibles T500 T700 originales",
        queryUS: "Xiaomi Toothbrush Heads Sensitive T500 T700",
        guideSlug: "xiaomi-cabezales-regular-vs-sensitive-mbs302-analisis",
      },
      ortodoncia: {
        originalModel: "Xiaomi Mini / Sensitive Head (perfil estrecho)",
        code: "MBS305",
        why: "Su cabezal alargado y delgado accede sin chocar alrededor de brackets estéticos.",
        queryES: "Xiaomi cabezales recambio T500 sensibles",
        queryUS: "Xiaomi T500 Replacement Brush Heads",
      },
      blanqueamiento: {
        originalModel: "Xiaomi Regular DuPont High Density",
        code: "MBS302",
        why: "Mayor densidad de filamentos (+40%) para pulir pigmentación superficial en modo limpieza profunda.",
        queryES: "Xiaomi cabezales originales T500",
        queryUS: "Xiaomi T500 Regular Brush Heads",
      },
      infantil: {
        originalModel: "Xiaomi T100 (MES302) para jóvenes o cabezal Mini",
        code: "MES302",
        why: "Cabezal compacto de baja vibración apto para adolescentes con supervisión.",
        queryES: "Xiaomi T100 cabezales recambio MES302",
        queryUS: "Xiaomi T100 Replacement Brush Heads",
      },
      cargador: {
        originalModel: "Base Inductiva USB Xiaomi T500 / T700",
        code: "Base USB 5V",
        why: "Funciona con cualquier adaptador USB 5V 1A en España o América sin conversor de voltaje.",
        queryES: "Cargador base Xiaomi cepillo electrico T500 T700",
        queryUS: "Xiaomi Electric Toothbrush Charger Base T500 T700",
      },
    },
  },
  {
    id: "oclean-sonicos",
    brandId: "oclean",
    brandName: "Oclean",
    deviceCategory: "cepillo",
    seriesName: "Oclean Gama Sónica Universal (X Pro Elite, X Pro Digital, X10, Flow, Air 2, Endurance)",
    modelExamples: [
      "Oclean X Pro Elite",
      "Oclean X Pro Digital",
      "Oclean X10",
      "Oclean Flow",
      "Oclean Air 2 / Endurance",
    ],
    typeCodes: ["P1C1", "P3", "P1S12", "PW01"],
    mountSystem: "Eje universal Oclean Click-On (compatible entre toda la familia adulta Oclean)",
    chargerSpec: "Base inalámbrica Qi (X Pro Elite), soporte magnético pared (X Pro/X10) o USB-C (Flow/Endurance)",
    criticalWarning:
      "Los cabezales Oclean adultos son intercambiables entre X Pro, X Pro Elite, X10, Flow y Air 2, pero NO son compatibles con Philips Sonicare ni Xiaomi.",
    annualHeadCostRangeEur: "16 € – 24 € / año",
    recommendations: {
      placa: {
        originalModel: "Oclean Plaque Control / Ultra Clean (P1 / P3)",
        code: "P1C1 / P3",
        why: "Cerdas DuPont Diamond con corte en W y limpiador lingual trasero de silicona.",
        queryES: "Oclean cabezales originales recambio X Pro Elite pack",
        queryUS: "Oclean Replacement Brush Heads X Pro Elite",
        guideSlug: "mejores-cabezales-recambio-xiaomi-oclean",
      },
      sensibles: {
        originalModel: "Oclean Delicate Care / Gum Care (P1S12)",
        code: "P1S12",
        why: "Cabezal un 15% más pequeño con filamentos ultrasuaves con punta redondeada para encías delicadas.",
        queryES: "Oclean cabezales Delicate Care sensibles originales",
        queryUS: "Oclean Delicate Care Replacement Brush Heads",
      },
      ortodoncia: {
        originalModel: "Oclean Delicate Care (tamaño reducido)",
        code: "P1S12",
        why: "Permite maniobrar entre brackets y tubos molares con menos vibración en el dorso.",
        queryES: "Oclean cabezales recambio sensibles",
        queryUS: "Oclean Replacement Brush Heads Sensitive",
      },
      blanqueamiento: {
        originalModel: "Oclean Ultra White / Plaque Control Diamond",
        code: "PW01 / P1C1",
        why: "Filamentos en diamante de alta firmeza para eliminar tinciones superficiales.",
        queryES: "Oclean cabezales blanqueamiento originales",
        queryUS: "Oclean Ultra White Replacement Brush Heads",
      },
      infantil: {
        originalModel: "Oclean Kids Recambios (K1)",
        code: "K1",
        why: "Cerdas con flúor incorporado y trasera de goma protectora para el mango Oclean Kids.",
        queryES: "Oclean Kids cabezales recambio",
        queryUS: "Oclean Kids Replacement Brush Heads",
      },
      cargador: {
        originalModel: "Cargador Qi Oclean X Pro Elite o Cable USB-C (Flow / X10)",
        code: "Qi / USB-C",
        why: "El X Pro Elite admite incluso almohadillas inalámbricas Qi estándar de móvil de 5W.",
        queryES: "Oclean cargador soporte pared X Pro Elite",
        queryUS: "Oclean X Pro Elite Wireless Charger",
      },
    },
  },
  {
    id: "otros-bitvae-panasonic-cecotec",
    brandId: "otros",
    brandName: "Bitvae / Panasonic / Cecotec",
    deviceCategory: "cepillo",
    seriesName: "Bitvae (D2/R2/C2), Cecotec Bamba ToothCare y Panasonic (EW1211/EW1511)",
    modelExamples: [
      "Bitvae D2 Sónico / Bitvae R2 Rotatorio",
      "Bitvae C2 / Coslus F5020E Irrigador",
      "Cecotec Bamba ToothCare 1200 Sonic / Jet Pro",
      "Panasonic EW1211W / EW1511 Irrigador",
    ],
    typeCodes: ["BV-D2", "BV-R2", "WEW0983", "WEW0950", "Bamba 1200"],
    mountSystem: "Eje específico por marca (Bitvae D2 comparte perfil con varios FairyWill; Panasonic usa boquillas WEW)",
    chargerSpec: "Carga directa USB-A/USB-C 5V (Bitvae/Coslus) o base inductiva 100-240V (Panasonic EW1211)",
    criticalWarning:
      "Verifica siempre el código exacto del recambio: Bitvae R2 es rotatorio (distinto al sónico D2) y Panasonic EW1211 usa boquillas WEW0950 (distintas a las ultrasónicas WEW0983 del EW1511).",
    annualHeadCostRangeEur: "10 € – 18 € / año",
    recommendations: {
      placa: {
        originalModel: "Pack Recambios Bitvae D2 / R2 o Boquillas Panasonic WEW0950 / WEW0983",
        code: "BV-D2 / WEW0983",
        why: "Packs económicos con cerdas DuPont W-shape que suelen cubrir hasta 2 años por menos de 15 €.",
        queryES: "Bitvae cabezales recambio D2 R2 originales",
        queryUS: "Bitvae Replacement Brush Heads D2 R2",
        guideSlug: "mejores-recambios-cepillos-bitvae-fairywill-cecotec",
      },
      sensibles: {
        originalModel: "Recambios Suaves Bitvae D2 / Cecotec Bamba Sonic",
        code: "Soft DuPont",
        why: "Permiten trabajar en modo Sensitive reduciendo la amplitud sónica en encías inflamadas.",
        queryES: "Cecotec Bamba ToothCare cabezales recambio originales",
        queryUS: "Bitvae Soft Replacement Toothbrush Heads",
      },
      ortodoncia: {
        originalModel: "Boquillas Ortodónticas Bitvae C2 / Coslus o Panasonic WEW0984",
        code: "C2 Ortho / WEW0984",
        why: "Ideales para complementar el cepillado económico con irrigación diaria alrededor de brackets.",
        queryES: "Bitvae C2 boquillas recambio irrigador",
        queryUS: "Bitvae C2 Water Flosser Replacement Nozzles",
      },
      blanqueamiento: {
        originalModel: "Bitvae D2 Cabezales Estándar W-Shape",
        code: "BV-D2",
        why: "Perfil ondulado en W que pule la cara vestibular en el modo White de 40.000 vibraciones/min.",
        queryES: "Bitvae D2 cabezales pack 8",
        queryUS: "Bitvae D2 Replacement Heads 8 Pack",
      },
      infantil: {
        originalModel: "Bitvae Kids K7S Recambios Suaves",
        code: "BV-K7S",
        why: "Cabezales pequeños y suaves para la línea infantil de Bitvae.",
        queryES: "Bitvae Kids cabezales recambio",
        queryUS: "Bitvae Kids Replacement Brush Heads",
      },
      cargador: {
        originalModel: "Cable USB-C 5V o Base Inductiva Panasonic",
        code: "USB 5V / 100-240V",
        why: "Los modelos Bitvae y Coslus usan cables USB universales; Panasonic EW1211 admite multivoltaje en viaje.",
        queryES: "Panasonic WEW0950 boquillas cargador EW1211",
        queryUS: "Panasonic EW1211 Replacement Nozzles WEW0950",
      },
    },
  },
];
