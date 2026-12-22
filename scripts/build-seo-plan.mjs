#!/usr/bin/env node
/**
 * Builds data/seo-plan.json for QueCabezalUso.com:
 * - 300 total unique Spanish articles (160 transactional + 140 informational)
 * - 6 clusters, 0% cannibalization, real Amazon ES/US models & codes
 * - 20 transactional featured articles with requiresImage: true (all Day-1 indexed)
 * - 60 Day-1 indexed (20%) + 240 Vault (80%) scheduled 2/day (60/month) across 120 days with 0 same-cluster daily collisions
 * - Chronological relatedClusterSlugs strictly obeying target.releaseAt <= source.releaseAt
 */
import fs from "node:fs";
import path from "node:path";

const LAUNCH_DATE = "2026-12-21";
const OUT_PATH = path.join(process.cwd(), "data", "seo-plan.json");

function addDays(iso, days) {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

// Helper to create concise compact objects
const T = (
  cluster,
  transactionalSubtype,
  slug,
  primaryKeyword,
  title,
  metaDescription,
  amazonBrandsModels,
  secondaryKeywords,
  searchIntentSummary,
  requiresImage = false,
  uniqueVisualBrief = null,
  forceDay1 = false
) => ({
  type: "transactional",
  transactionalSubtype,
  cluster,
  slug,
  primaryKeyword,
  secondaryKeywords,
  searchIntentSummary,
  title,
  metaDescription,
  amazonBrandsModels,
  targetWords: "1200-1800",
  minWords: 1100,
  requiresImage,
  uniqueVisualBrief,
  forceDay1: requiresImage || forceDay1,
});

const I = (
  cluster,
  slug,
  primaryKeyword,
  title,
  metaDescription,
  amazonBrandsModels,
  secondaryKeywords,
  searchIntentSummary,
  forceDay1 = false
) => ({
  type: "informational",
  transactionalSubtype: null,
  cluster,
  slug,
  primaryKeyword,
  secondaryKeywords,
  searchIntentSummary,
  title,
  metaDescription,
  amazonBrandsModels,
  targetWords: "900-1300",
  minWords: 850,
  requiresImage: false,
  uniqueVisualBrief: null,
  forceDay1,
});

const RAW_ITEMS = [
  // =========================================================================
  // CLUSTER 1: cabezales-oral-b (55 total = 30 trans + 25 info | Day-1: 11 | Imgs: 4)
  // Subtypes: 2 top-ranking, 1 brand, 6 product-type, 14 single-product, 7 vs-comparison
  // =========================================================================
  T(
    "cabezales-oral-b",
    "top-ranking",
    "mejores-cabezales-oral-b-originales-guia-comparativa",
    "mejores cabezales oral b originales",
    "Mejores Cabezales Oral-B Originales: Comparativa y Cuál Elegir",
    "Comparamos los mejores cabezales Oral-B originales (CrossAction, Sensi UltraThin, 3D White, FlossAction e iO) para acertar según tu mango y encías.",
    ["Oral-B CrossAction EB50", "Oral-B Sensi UltraThin EB60", "Oral-B iO Ultimate Clean", "Oral-B Precision Clean EB20", "Oral-B 3D White EB18"],
    ["recambios oral b originales", "repuestos cepillo oral b", "cabezales cleanmaximiser", "compatibilidad oral b"],
    "Ranking comercial pilar de cabezales originales Oral-B estándar e iO en Amazon.",
    true,
    "Collection of genuine round electric toothbrush replacement heads with crisp angled blue, green, and white nylon bristles arranged neatly on a white marble bathroom vanity beside a matte metallic handle"
  ),
  T(
    "cabezales-oral-b",
    "top-ranking",
    "mejores-cabezales-compatibles-oral-b-amazon",
    "mejores cabezales compatibles oral b",
    "Mejores Cabezales Compatibles Oral-B en Amazon: Análisis Real",
    "Probamos los mejores cabezales compatibles con Oral-B estándar en Amazon (vikicon, Demirdental, bleumarine) evaluando holgura, cerdas y ahorro anual.",
    ["vikicon Cabezales Compatibles Oral-B", "Demirdental Recambios Oral-B", "bleumarine Cabezales Compatibles", "Oral-B CrossAction EB50"],
    ["recambios baratos oral b", "repuestos genericos oral b", "cabezales marca blanca oral b", "packs ahorro oral b"],
    "Ranking de mejores cabezales compatibles económicos para mangos Oral-B en Amazon.",
    true,
    "Value pack arrangement of several round replacement toothbrush heads with colored identification rings lined up neatly on a pale oak tray inside a sunlit modern bathroom"
  ),
  T(
    "cabezales-oral-b",
    "brand",
    "guia-recambios-braun-oral-b-gamas-packs-ahorro",
    "recambios braun oral b gamas",
    "Recambios Braun Oral-B: Guía de Gamas y Mejores Packs Ahorro",
    "Analizamos toda la gama oficial de recambios Braun Oral-B CleanMaximiser, iO y Pulsonic para elegir el pack ahorro más rentable en Amazon.",
    ["Oral-B CrossAction Pack 10", "Oral-B Sensitive Clean Pack 10", "Oral-B iO Ultimate Clean Pack 6", "Oral-B Precision Clean Pack 10"],
    ["cabezales braun oral b", "packs ahorro cabezales oral b", "cleanmaximiser originales", "gamas oral b"],
    "Guía comercial de toda la familia de recambios Braun Oral-B y comparativa de formatos.",
    false,
    null,
    true
  ),
  T(
    "cabezales-oral-b",
    "product-type",
    "mejores-cabezales-oral-b-encias-sensibles-sangrantes",
    "cabezales oral b encias sensibles",
    "Mejores Cabezales Oral-B para Encías Sensibles y Sangrantes",
    "Comparamos Sensi UltraThin EB60, iO Gentle Care y alternativas suaves compatibles para cepillar encías delicadas o retraídas sin sangrado ni dolor.",
    ["Oral-B Sensi UltraThin EB60", "Oral-B iO Gentle Care", "Oral-B Kids EB10", "Demirdental Extra Soft"],
    ["cabezal suave oral b", "recambios oral b gingivitis", "cerdas ultrafinas oral b", "sensitive clean eb60"],
    "Selección comercial de cabezales suaves Oral-B para encías sensibles y retraídas.",
    false,
    null,
    true
  ),
  T(
    "cabezales-oral-b",
    "product-type",
    "mejores-cabezales-oral-b-ortodoncia-brackets-implantes",
    "cabezales oral b ortodoncia brackets",
    "Mejores Cabezales Oral-B para Ortodoncia, Brackets e Implantes",
    "Descubre qué cabezales Oral-B (Ortho OD17, Interspace IP17 e iO Specialised Clean) limpian mejor alrededor de brackets, puentes e implantes dentales.",
    ["Oral-B Ortho Care Essentials OD17", "Oral-B Interspace IP17", "Oral-B iO Specialised Clean", "Oral-B Sensitive Clean EB60"],
    ["recambios oral b brackets", "cabezal implantes oral b", "ortho care essentials", "power tip oral b"],
    "Comparativa de cabezales específicos Oral-B para ortodoncia fija e implantes."
  ),
  T(
    "cabezales-oral-b",
    "product-type",
    "mejores-cabezales-oral-b-blanqueadores-antimanchas",
    "cabezales oral b blanqueadores",
    "Mejores Cabezales Oral-B Blanqueadores y Antimanchas en Amazon",
    "Analizamos Oral-B 3D White EB18, iO Radiant White y CrossAction para eliminar manchas superficiales de café y té sin desgastar el esmalte dental.",
    ["Oral-B 3D White EB18", "Oral-B iO Radiant White", "Oral-B CrossAction EB50", "Oral-B FlossAction EB25"],
    ["recambio blanqueador oral b", "copa pulidora 3d white", "radiant white io", "quitar manchas dientes cepillo electrico"],
    "Selección de cabezales Oral-B orientados a pulido superficial y manchas."
  ),
  T(
    "cabezales-oral-b",
    "product-type",
    "mejores-cabezales-oral-b-infantiles-kids-junior",
    "cabezales oral b ninos kids",
    "Mejores Cabezales Oral-B Infantiles (Kids 3+ y Junior 6+)",
    "Guía de compra de recambios Oral-B Kids EB10 (Frozen, Spiderman, Star Wars) y Sensi UltraThin para niños y preadolescentes con compatibilidad real.",
    ["Oral-B Kids Frozen EB10", "Oral-B Kids Spiderman EB10", "Oral-B Kids Star Wars EB10", "Oral-B Sensitive Clean EB60"],
    ["recambios cepillo electrico ninos oral b", "cabezales eb10", "cabezal oral b junior 6", "cerdas extra suaves ninos"],
    "Comparativa de recambios infantiles Oral-B por franja de edad."
  ),
  T(
    "cabezales-oral-b",
    "product-type",
    "mejores-packs-ahorro-xxl-cabezales-oral-b-originales",
    "packs ahorro cabezales oral b originales",
    "Mejores Packs Ahorro XXL de Cabezales Oral-B Originales (8–16 uds)",
    "Comparamos el precio por unidad de los packs ahorro de 8, 10, 12 y 16 cabezales originales Oral-B en Amazon para bajar el gasto anual a menos de 15 €.",
    ["Oral-B CrossAction Pack 10", "Oral-B Precision Clean Pack 10", "Oral-B Sensitive Clean Pack 10", "Oral-B iO Ultimate Clean Pack 6"],
    ["pack 10 cabezales oral b", "pack 12 recambios oral b", "precio por cabezal oral b", "comprar cabezales oral b baratos originales"],
    "Comparativa económica de packs familiares XXL originales Oral-B en Amazon."
  ),
  T(
    "cabezales-oral-b",
    "product-type",
    "mejores-cabezales-compatibles-oral-b-io-alternativas",
    "cabezales compatibles oral b io",
    "Mejores Cabezales Compatibles para Oral-B iO: ¿Merecen la Pena?",
    "Evaluamos los mejores recambios compatibles de terceros para mangos Oral-B iO 3 a iO 10 frente a los originales Ultimate Clean en ajuste magnético y vibración.",
    ["Cabezales Compatibles Oral-B iO Pack 8", "Demirdental Compatibles iO", "Oral-B iO Ultimate Clean", "Oral-B iO Gentle Care"],
    ["recambios baratos oral b io", "repuestos compatibles io 3 5 8", "alternativas cabezales io", "cabezales genericos io"],
    "Análisis comercial de recambios compatibles para la gama magnética Oral-B iO."
  ),
  T(
    "cabezales-oral-b",
    "single-product",
    "oral-b-crossaction-eb50-cleanmaximiser-analisis",
    "oral b crossaction eb50",
    "Oral-B CrossAction CleanMaximiser (EB50): Análisis y Opiniones",
    "Análisis completo del cabezal Oral-B CrossAction EB50 CleanMaximiser: cerdas a 16°, mangos compatibles, duración real y comparativa frente a EB20 y EB60.",
    ["Oral-B CrossAction EB50", "Oral-B Precision Clean EB20", "Oral-B Sensi UltraThin EB60"],
    ["cabezales crossaction cleanmaximiser", "eb50 compatibilidad", "opiniones crossaction oral b", "pack 10 crossaction"],
    "Análisis individual en profundidad del cabezal superventas Oral-B CrossAction EB50.",
    true,
    "Macro close-up photograph of a crisp white round electric toothbrush head with angled turquoise and green precision bristles resting on a polished white porcelain sink ledge with subtle water droplets"
  ),
  T(
    "cabezales-oral-b",
    "single-product",
    "oral-b-sensi-ultrathin-eb60-sensitive-clean-analisis",
    "oral b sensi ultrathin eb60",
    "Oral-B Sensi UltraThin / Sensitive Clean (EB60): Análisis Real",
    "Evaluamos el cabezal Oral-B Sensitive Clean EB60 (antes Sensi UltraThin): filamentos ultrafinos, compatibilidad de mangos y cuándo elegirlo frente a CrossAction.",
    ["Oral-B Sensitive Clean EB60", "Oral-B CrossAction EB50", "Oral-B iO Gentle Care"],
    ["oral b sensitive clean eb60", "cabezales sensi ultrathin opiniones", "eb60 encias sensibles", "compatibilidad eb60"],
    "Review individual técnica del cabezal Oral-B Sensi UltraThin / Sensitive Clean EB60.",
    false,
    null,
    true
  ),
  T(
    "cabezales-oral-b",
    "single-product",
    "oral-b-precision-clean-eb20-cleanmaximiser-analisis",
    "oral b precision clean eb20",
    "Oral-B Precision Clean CleanMaximiser (EB20): Análisis y Precio",
    "Revisamos el clásico cabezal Oral-B Precision Clean EB20 CleanMaximiser: geometría diente por diente, compatibilidad, precio por unidad y duelo ante CrossAction.",
    ["Oral-B Precision Clean EB20", "Oral-B CrossAction EB50", "Oral-B Sensitive Clean EB60"],
    ["cabezal eb20 oral b", "precision clean cleanmaximiser", "opiniones precision clean", "recambio clasico oral b"],
    "Review individual del cabezal clásico económico Oral-B Precision Clean EB20."
  ),
  T(
    "cabezales-oral-b",
    "single-product",
    "oral-b-3d-white-eb18-cleanmaximiser-analisis",
    "oral b 3d white eb18",
    "Oral-B 3D White CleanMaximiser (EB18): Análisis y Resultados",
    "¿Blanquea realmente el cabezal Oral-B 3D White EB18? Analizamos su copa pulidora central, seguridad en el esmalte, compatibilidad y alternativas reales.",
    ["Oral-B 3D White EB18", "Oral-B CrossAction EB50", "Oral-B iO Radiant White"],
    ["cabezales 3d white opiniones", "copa pulidora oral b eb18", "eb18 cleanmaximiser", "blanqueamiento 3d white"],
    "Análisis individual del cabezal pulidor Oral-B 3D White EB18."
  ),
  T(
    "cabezales-oral-b",
    "single-product",
    "oral-b-flossaction-eb25-cleanmaximiser-analisis",
    "oral b flossaction eb25",
    "Oral-B FlossAction (EB25): Análisis de Filamentos MicroPulse",
    "Analizamos el cabezal Oral-B FlossAction EB25 con láminas MicroPulse: qué aporta en espacios interdentales, pros, contras y si sustituye al hilo dental.",
    ["Oral-B FlossAction EB25", "Oral-B CrossAction EB50", "Oral-B Precision Clean EB20"],
    ["cabezal eb25 oral b", "flossaction micropulse opiniones", "flossaction compatibilidad", "limpieza interdental oral b"],
    "Review individual del cabezal Oral-B FlossAction EB25."
  ),
  T(
    "cabezales-oral-b",
    "single-product",
    "oral-b-ortho-care-essentials-od17-brackets-analisis",
    "oral b ortho care essentials od17",
    "Oral-B Ortho Care Essentials (OD17 + IP17): Análisis Brackets",
    "Análisis del kit Oral-B Ortho Care Essentials con cabezal ortodóntico OD17 y punta Interspace IP17: eficacia en brackets metálicos, zafiro y puentes.",
    ["Oral-B Ortho Care Essentials OD17", "Oral-B Interspace IP17", "Oral-B Sensitive Clean EB60"],
    ["cabezal brackets oral b od17", "interspace ip17 powertip", "recambio ortodoncia oral b", "opiniones ortho care"],
    "Análisis individual del kit de cabezales Oral-B Ortho Care Essentials OD17 + IP17."
  ),
  T(
    "cabezales-oral-b",
    "single-product",
    "oral-b-kids-eb10-recambios-infantiles-analisis",
    "oral b kids eb10 recambios",
    "Oral-B Kids (EB10): Análisis de Cabezales Infantiles 3+ Años",
    "Revisamos los cabezales Oral-B Kids EB10 (Frozen, Spiderman, Pixar y Star Wars): tamaño reducido, suavidad real y compatibilidad con mangos de adulto.",
    ["Oral-B Kids EB10", "Oral-B Kids 3+ Cepillo", "Oral-B Sensitive Clean EB60"],
    ["cabezales oral b ninos eb10", "recambios oral b frozen spiderman", "compatibilidad eb10", "cabezales infantiles oral b"],
    "Review individual de los recambios infantiles Oral-B Kids EB10."
  ),
  T(
    "cabezales-oral-b",
    "single-product",
    "oral-b-pulsonic-sr32-recambios-sonicos-analisis",
    "oral b pulsonic sr32 cabezales",
    "Oral-B Pulsonic (SR32): Análisis de Cabezales Sónicos Clean",
    "Todo sobre los recambios Oral-B Pulsonic Clean y Sensitive (SR32): por qué no sirven en mangos rotatorios ni iO, compatibilidad exacta y packs en Amazon.",
    ["Oral-B Pulsonic Clean SR32", "Oral-B Pulsonic Sensitive", "Oral-B Pulsonic Slim Luxe"],
    ["recambios oral b pulsonic", "cabezales sr32 compatibles", "pulsonic slim luxe recambios", "cabezales alargados oral b"],
    "Análisis individual de los cabezales sónicos exclusivos Oral-B Pulsonic SR32."
  ),
  T(
    "cabezales-oral-b",
    "single-product",
    "oral-b-io-ultimate-clean-cabezales-analisis",
    "oral b io ultimate clean",
    "Oral-B iO Ultimate Clean: Análisis, Precio y Mangos Compatibles",
    "Evaluamos los recambios Oral-B iO Ultimate Clean (negro y blanco): arquitectura magnética, rendimiento antiplaca, desgaste y coste anual frente a rivales.",
    ["Oral-B iO Ultimate Clean", "Oral-B iO Gentle Care", "Oral-B iO Radiant White"],
    ["recambios oral b io ultimate clean", "cabezales io negros blancos", "pack 6 io ultimate clean", "opiniones io ultimate clean"],
    "Review individual en profundidad de Oral-B iO Ultimate Clean."
  ),
  T(
    "cabezales-oral-b",
    "single-product",
    "oral-b-io-gentle-care-encias-sensibles-analisis",
    "oral b io gentle care",
    "Oral-B iO Gentle Care: Análisis de sus 4.000 Filamentos Suaves",
    "Analizamos el cabezal Oral-B iO Gentle Care para encías sensibles: diseño cóncavo, suavidad en cuellos expuestos, compatibilidad iO 2–10 y pros/contras.",
    ["Oral-B iO Gentle Care", "Oral-B iO Ultimate Clean", "Oral-B Sensitive Clean EB60"],
    ["cabezal suave oral b io", "io gentle care opiniones", "recambios io encias sensibles", "pack io gentle care"],
    "Review individual de Oral-B iO Gentle Care."
  ),
  T(
    "cabezales-oral-b",
    "single-product",
    "oral-b-io-radiant-white-blanqueamiento-analisis",
    "oral b io radiant white",
    "Oral-B iO Radiant White: Análisis de Pétalos Pulidores",
    "Ponemos a prueba los cabezales Oral-B iO Radiant White: cómo funcionan sus pétalos pulidores, seguridad en uso diario y diferencias frente a Ultimate Clean.",
    ["Oral-B iO Radiant White", "Oral-B iO Ultimate Clean", "Oral-B 3D White EB18"],
    ["cabezales blanqueadores oral b io", "io radiant white opiniones", "recambios io manchas", "radiant white pack"],
    "Review individual de Oral-B iO Radiant White."
  ),
  T(
    "cabezales-oral-b",
    "single-product",
    "oral-b-io-specialised-clean-ortodoncia-implantes-analisis",
    "oral b io specialised clean",
    "Oral-B iO Specialised Clean: Análisis para Brackets e Implantes",
    "Analizamos Oral-B iO Specialised Clean, el recambio de precisión con penacho concentrado para ortodoncia fija, implantes, coronas y zonas posteriores.",
    ["Oral-B iO Specialised Clean", "Oral-B iO Gentle Care", "Oral-B Ortho Care Essentials OD17"],
    ["cabezal brackets oral b io", "io specialized clean implantes", "recambio ortodoncia io", "opiniones io specialised clean"],
    "Review individual de Oral-B iO Specialised Clean."
  ),
  T(
    "cabezales-oral-b",
    "single-product",
    "vikicon-cabezales-compatibles-oral-b-pack-16-analisis",
    "vikicon cabezales compatibles oral b",
    "vikicon Cabezales Compatibles Oral-B (Pack 16): Opiniones",
    "Revisamos uno de los packs compatibles más vendidos en Amazon: vikicon para Oral-B estándar (16 uds). Calidad de cerdas DuPont, ajuste del eje y durabilidad.",
    ["vikicon Pack 16 Compatibles Oral-B", "Oral-B CrossAction EB50", "Demirdental Compatibles Oral-B"],
    ["opiniones vikicon oral b", "cabezales baratos amazon oral b", "pack 16 recambios oral b", "recambios compatibles dupont"],
    "Análisis individual del pack compatible superventas vikicon de 16 cabezales."
  ),
  T(
    "cabezales-oral-b",
    "single-product",
    "demirdental-cabezales-compatibles-oral-b-analisis",
    "demirdental cabezales compatibles oral b",
    "Demirdental Cabezales Compatibles Oral-B e iO: Análisis Real",
    "Evaluamos los recambios compatibles Demirdental en Amazon para mangos Oral-B estándar y gama iO: firmeza de filamentos, ruido mecánico y relación calidad-precio.",
    ["Demirdental Compatibles Oral-B", "vikicon Pack 16 Compatibles Oral-B", "Oral-B Sensitive Clean EB60"],
    ["opiniones demirdental", "recambios compatibles oral b amazon", "cabezales alternativos oral b", "demirdental io"],
    "Review individual de los cabezales compatibles Demirdental."
  ),
  T(
    "cabezales-oral-b",
    "vs-comparison",
    "oral-b-io-ultimate-clean-vs-gentle-care",
    "oral b io ultimate clean vs gentle care",
    "Oral-B iO Ultimate Clean vs Gentle Care: ¿Cuál Comprar?",
    "Comparamos cara a cara Oral-B iO Ultimate Clean y Gentle Care: densidad de cerdas, suavidad en encías, eliminación de placa y cuál elegir según tu boca.",
    ["Oral-B iO Ultimate Clean", "Oral-B iO Gentle Care", "Oral-B iO Radiant White"],
    ["diferencia io ultimate clean y gentle care", "mejor cabezal oral b io", "comparativa cabezales io", "gentle care o ultimate clean"],
    "Comparativa directa entre los dos cabezales principales de la gama Oral-B iO.",
    true,
    "Side-by-side comparison of two sleek matte-black and pearl-white magnetic electric toothbrush heads showing angled dense bristles versus ultra-fine soft bristles on honed grey travertine"
  ),
  T(
    "cabezales-oral-b",
    "vs-comparison",
    "oral-b-crossaction-vs-precision-clean",
    "oral b crossaction vs precision clean",
    "Oral-B CrossAction vs Precision Clean: Diferencias y Veredicto",
    "Enfrentamos los dos clásicos de Oral-B (EB50 CrossAction vs EB20 Precision Clean) en inclinación de cerdas, limpieza interdental, precio y durabilidad.",
    ["Oral-B CrossAction EB50", "Oral-B Precision Clean EB20", "Oral-B Sensitive Clean EB60"],
    ["eb50 vs eb20", "diferencia crossaction y precision clean", "cual limpia mejor oral b", "comparativa cabezales oral b"],
    "Duelo directo entre Oral-B CrossAction EB50 y Precision Clean EB20."
  ),
  T(
    "cabezales-oral-b",
    "vs-comparison",
    "oral-b-crossaction-vs-sensi-ultrathin",
    "oral b crossaction vs sensi ultrathin",
    "Oral-B CrossAction vs Sensi UltraThin (Sensitive Clean): Duelo",
    "Comparamos CrossAction EB50 frente a Sensitive Clean EB60 en eficacia antiplaca, cuidado gingival y desgaste para saber cuál conviene a tu sensibilidad dental.",
    ["Oral-B CrossAction EB50", "Oral-B Sensitive Clean EB60", "Oral-B Precision Clean EB20"],
    ["eb50 vs eb60", "crossaction o sensitive clean", "cabezal suave o normal oral b", "encias sensibles crossaction"],
    "Comparativa cara a cara CrossAction vs Sensi UltraThin / Sensitive Clean."
  ),
  T(
    "cabezales-oral-b",
    "vs-comparison",
    "oral-b-crossaction-vs-flossaction",
    "oral b crossaction vs flossaction",
    "Oral-B CrossAction vs FlossAction: ¿Limpia Más el MicroPulse?",
    "Analizamos Oral-B CrossAction EB50 frente a FlossAction EB25: diseño de cerdas a 16° contra láminas de goma interdentales, sensación y precio por unidad.",
    ["Oral-B CrossAction EB50", "Oral-B FlossAction EB25", "Oral-B Precision Clean EB20"],
    ["eb50 vs eb25", "flossaction o crossaction", "micropulse vs crossaction", "comparativa oral b"],
    "Comparativa cara a cara CrossAction EB50 vs FlossAction EB25."
  ),
  T(
    "cabezales-oral-b",
    "vs-comparison",
    "oral-b-3d-white-vs-crossaction",
    "oral b 3d white vs crossaction",
    "Oral-B 3D White vs CrossAction: Blanqueamiento o Placa Diaria",
    "Enfrentamos Oral-B 3D White EB18 y CrossAction EB50 para decidir si compensa la copa pulidora central en uso diario o es mejor alternar ambos recambios.",
    ["Oral-B 3D White EB18", "Oral-B CrossAction EB50", "Oral-B Sensitive Clean EB60"],
    ["eb18 vs eb50", "3d white o crossaction", "cabezal blanqueador vs normal", "copa pulidora oral b"],
    "Comparativa directa entre Oral-B 3D White EB18 y CrossAction EB50."
  ),
  T(
    "cabezales-oral-b",
    "vs-comparison",
    "oral-b-io-radiant-white-vs-ultimate-clean",
    "oral b io radiant white vs ultimate clean",
    "Oral-B iO Radiant White vs Ultimate Clean: Comparativa Real",
    "Comparamos Radiant White y Ultimate Clean para mangos Oral-B iO: pétalos pulidores frente a penachos en ángulo, suavidad en encías y precio en packs.",
    ["Oral-B iO Radiant White", "Oral-B iO Ultimate Clean", "Oral-B iO Gentle Care"],
    ["radiant white o ultimate clean", "mejor cabezal blanqueador io", "comparativa recambios io", "oral b io cabezales"],
    "Comparativa cara a cara Oral-B iO Radiant White vs Ultimate Clean."
  ),
  T(
    "cabezales-oral-b",
    "vs-comparison",
    "cabezales-oral-b-originales-vs-compatibles-amazon",
    "cabezales oral b originales vs compatibles",
    "Cabezales Oral-B Originales vs Compatibles: ¿Ahorro o Riesgo?",
    "Enfrentamos recambios originales Braun Oral-B contra compatibles baratos de Amazon en corte de filamentos, desgaste del eje del motor y gasto real al año.",
    ["Oral-B CrossAction EB50", "vikicon Compatibles Oral-B", "Demirdental Compatibles Oral-B"],
    ["recambios originales o compatibles oral b", "cabezales falsos oral b", "merecen la pena compatibles oral b", "cerdas redondeadas oral b"],
    "Comparativa comercial objetiva entre recambios originales y compatibles Oral-B."
  ),
  // Informational Cluster 1 (25 items; 4 Day-1)
  I(
    "cabezales-oral-b",
    "tabla-compatibilidad-cabezales-oral-b-todos-los-modelos",
    "compatibilidad cabezales oral b",
    "Tabla de Compatibilidad de Cabezales Oral-B: Todos los Modelos",
    "Consulta qué cabezales sirven en cada mango Oral-B (Vitality, Pro 1/2/3, Smart, Genius, iO 2–10, Pulsonic y Kids) y evita compras incompatibles.",
    ["Oral-B CrossAction EB50", "Oral-B iO Ultimate Clean"],
    ["que cabezal sirve para mi oral b", "guia compatibilidad oral b", "cabezales compatibles oral b pro", "oral b estandar vs io"],
    "Guía maestra de referencia sobre compatibilidad de cabezales en toda la gama Oral-B.",
    true
  ),
  I(
    "cabezales-oral-b",
    "por-que-cabezales-oral-b-estandar-no-sirven-en-io",
    "cabezales oral b normales en io",
    "¿Sirven los Cabezales Oral-B Normales en un Mango Oral-B iO?",
    "Explicación mecánica de por qué los recambios estándar (EB50/EB60) no encajan en mangos Oral-B iO ni viceversa, y cómo distinguirlos a simple vista.",
    ["Oral-B iO Ultimate Clean", "Oral-B CrossAction EB50"],
    ["compatibilidad oral b io con cabezales antiguos", "eje magnetico oral b io", "cabezal io en mango pro", "diferencia anclaje io"],
    "Guía técnica que aclara la incompatibilidad física entre Oral-B tradicional e iO.",
    true
  ),
  I(
    "cabezales-oral-b",
    "como-saber-modelo-oral-b-codigo-type-base-mango",
    "como saber que modelo de oral b tengo",
    "Cómo Saber Qué Modelo de Oral-B Tienes por el Código Type",
    "Aprende a leer el código Type de 4 dígitos bajo el mango (3709, 3710, 3756, 3758, 3766, 3767) para identificar tu cabezal y cargador exactos.",
    ["Oral-B CrossAction EB50", "Braun Oral-B Cargador 3757"],
    ["codigo type oral b", "identificar cepillo oral b", "type 3756 3758 3767", "numero modelo base oral b"],
    "Manual paso a paso para identificar cualquier mango Oral-B mediante su código Type.",
    true
  ),
  I(
    "cabezales-oral-b",
    "como-limpiar-cabezal-oral-b-io-moho-negro-mal-olor",
    "limpiar cabezal oral b io moho negro",
    "Cómo Limpiar el Cabezal Oral-B iO por Dentro y Evitar Moho",
    "Por qué los mangos y cabezales Oral-B iO acumulan residuo oscuro o mal olor interior y la rutina exacta de enjuague y secado tras cada cepillado.",
    ["Oral-B iO Gentle Care"],
    ["moho negro oral b io", "mal olor cabezal io", "limpieza interior cepillo oral b io", "mantenimiento oral b io"],
    "Guía práctica de mantenimiento higiénico específico del eje interior Oral-B iO.",
    true
  ),
  I(
    "cabezales-oral-b",
    "sustituto-oral-b-trizone-eb30-descatalogado",
    "sustituto cabezal oral b trizone eb30",
    "Qué Pasó con Oral-B TriZone (EB30) y Qué Cabezal Usar Ahora",
    "Si tu mango antiguo usaba cabezales alargados Oral-B TriZone EB30, descubre qué recambios actuales encajan perfectamente en el mismo eje.",
    ["Oral-B CrossAction EB50"],
    ["oral b trizone descatalogado", "cabezal compatible trizone", "eb30 reemplazo", "recambio alargado oral b"],
    "Solución de compatibilidad histórica para usuarios de Oral-B TriZone."
  ),
  I(
    "cabezales-oral-b",
    "como-funciona-cleanmaximiser-cerdas-verde-a-amarillo",
    "que es cleanmaximiser oral b",
    "Cómo Funciona CleanMaximiser en Oral-B y Cuándo Cambiarlo",
    "Explicamos cómo el pigmento indicador de las cerdas CleanMaximiser cambia de verde a amarillo según el desgaste mecánico y el paso de los 3 meses.",
    ["Oral-B CrossAction EB50"],
    ["cerdas verdes a amarillas oral b", "tecnologia cleanmaximiser", "cuando cambiar cabezal oral b", "indicador desgaste cerdas"],
    "Guía educativa sobre la tecnología indicadora CleanMaximiser."
  ),
  I(
    "cabezales-oral-b",
    "anillos-colores-cabezales-oral-b-y-modelos-sin-arandela",
    "anillos colores cabezales oral b",
    "Anillos de Colores en Cabezales Oral-B y Modelos Sin Arandela",
    "Cómo identificar tu cabezal en baños compartidos cuando los nuevos recambios Oral-B traen símbolos impresos o anillos fijos en lugar de arandelas sueltas.",
    ["Oral-B CrossAction EB50"],
    ["arandelas colores oral b", "diferenciar cabezales familia", "iconos cabezales oral b io", "compartir mango oral b"],
    "Guía práctica sobre identificación familiar de cabezales Oral-B."
  ),
  I(
    "cabezales-oral-b",
    "como-quitar-cabezal-oral-b-atascado-sin-romper-eje",
    "cabezal oral b atascado no sale",
    "Cómo Quitar un Cabezal Oral-B Atascado Sin Romper el Eje",
    "Pasos seguros con agua tibia para soltar un cabezal Oral-B bloqueado por restos de pasta seca y cal sin doblar el vástago metálico interior.",
    ["Oral-B Precision Clean EB20"],
    ["desencajar cabezal oral b duro", "no puedo sacar cabezal cepillo electrico", "pasta seca eje oral b", "quitar recambio atascado"],
    "Solución paso a paso para cabezales Oral-B bloqueados en el mango."
  ),
  I(
    "cabezales-oral-b",
    "diferencia-sensitive-clean-y-sensi-ultrathin-oral-b",
    "diferencia sensitive clean y sensi ultrathin",
    "Sensitive Clean vs Sensi UltraThin de Oral-B: ¿Son el Mismo?",
    "Aclaramos el cambio de nombre comercial de P&G entre Sensi UltraThin y Sensitive Clean (EB60), sus cerdas CleanMaximiser y su compatibilidad real.",
    ["Oral-B Sensitive Clean EB60"],
    ["sensi ultrathin cambio nombre", "eb60 sensitive clean", "cual es mas suave oral b", "cabezal verde eb60"],
    "Aclaración de nomenclatura oficial entre Sensi UltraThin y Sensitive Clean."
  ),
  I(
    "cabezales-oral-b",
    "por-que-hace-ruido-o-vibra-raro-cabezal-oral-b",
    "cabezal oral b hace ruido raro",
    "Por Qué Hace Ruido Metálico o Pierde Fuerza tu Cabezal Oral-B",
    "Diagnóstico rápido para distinguir si el traqueteo viene de un cabezal compatible con holgura, del desgaste del engranaje plástico o de suciedad en el eje.",
    ["Oral-B CrossAction EB50"],
    ["cepillo oral b suena fuerte", "cabezal suelto oral b", "engranaje cabezal roto", "vibracion extraña oral b"],
    "Diagnóstico técnico de ruidos y vibraciones anómalas en cabezales Oral-B."
  ),
  I(
    "cabezales-oral-b",
    "que-cabezal-oral-b-usar-con-retraccion-gingival",
    "cabezal oral b retraccion encias",
    "Qué Cabezal Oral-B Usar si Tienes Retracción de Encías",
    "Criterios odontológicos para elegir filamentos ultrafinos, modo sensible y técnica sin presión cuando hay cuellos dentales expuestos o recesión gingival.",
    ["Oral-B Sensitive Clean EB60", "Oral-B iO Gentle Care"],
    ["recesion gingival cepillo electrico", "cuellos dentales expuestos oral b", "sensibilidad cuello diente", "cabezal mas suave oral b"],
    "Guía clínica de selección de cabezal Oral-B para recesión gingival."
  ),
  I(
    "cabezales-oral-b",
    "que-cabezal-oral-b-usar-con-carillas-porcelana-composite",
    "cabezal oral b carillas dentales",
    "Qué Cabezal Oral-B Usar con Carillas de Porcelana o Composite",
    "Qué cabezales y pastas evitar con carillas estéticas para no perder brillo en el composite ni irritar el margen gingival donde sella la porcelana.",
    ["Oral-B Sensitive Clean EB60"],
    ["cepillo electrico con carillas", "cabezal seguro carillas composite", "evitar rayar carillas", "higiene carillas dentales"],
    "Guía de cuidado seguro de carillas estéticas con cepillos Oral-B."
  ),
  I(
    "cabezales-oral-b",
    "que-cabezal-oral-b-usar-con-retenedores-fijos-linguales",
    "cabezal oral b retenedor fijo",
    "Qué Cabezal Oral-B Usar con Retenedores Fijos Linguales",
    "Cómo evitar la acumulación de sarro alrededor del alambre lingual tras la ortodoncia combinando el cabezal Oral-B adecuado con limpieza interdental.",
    ["Oral-B Ortho Care Essentials OD17"],
    ["limpiar retenedor fijo dientes", "sarro alambre ortodoncia", "cepillo electrico retenedor lingual", "cabezal preciso oral b"],
    "Guía práctica de limpieza de retenedores fijos tras ortodoncia."
  ),
  I(
    "cabezales-oral-b",
    "como-detectar-cabezales-oral-b-falsos-o-imitaciones",
    "como saber si cabezales oral b son originales",
    "Cómo Detectar Cabezales Oral-B Falsos o Imitaciones en Online",
    "7 señales físicas infalibles (grabado del cuello, logotipo en el anillo, corte de cerdas y embalaje) para confirmar si tus recambios Oral-B son auténticos.",
    ["Oral-B CrossAction EB50"],
    ["cabezales oral b falsificados", "verificar autenticidad recambios oral b", "imitaciones oral b amazon", "diferenciar original de falso"],
    "Guía antifraude para identificar cabezales Oral-B auténticos."
  ),
  I(
    "cabezales-oral-b",
    "diferencia-oral-b-cabezales-blancos-y-negros-io",
    "cabezales oral b negros vs blancos",
    "Cabezales Oral-B Negros vs Blancos: ¿Solo Estética o Algo Más?",
    "Comprobamos si existe alguna diferencia en suavidad, carbón o durabilidad entre las versiones negras y blancas de CrossAction e iO Ultimate Clean.",
    ["Oral-B iO Ultimate Clean"],
    ["cabezales negros carbon oral b", "recambios io blancos o negros", "manchan cabezales negros", "diferencia color oral b"],
    "Aclaración técnica sobre los recambios negros y blancos de Oral-B."
  ),
  I(
    "cabezales-oral-b",
    "se-puede-compartir-mango-oral-b-en-pareja-o-familia",
    "compartir mango cepillo electrico oral b",
    "¿Se Puede Compartir un Mango Oral-B Cambiando el Cabezal?",
    "Ventajas, riesgos higiénicos reales en el eje y precauciones al compartir un mismo mango Oral-B entre pareja o familia cambiando el cabezal.",
    ["Oral-B CrossAction EB50"],
    ["compartir cepillo electrico con cabezales distintos", "higiene compartir mango", "bacterias eje oral b", "anillos identificacion"],
    "Guía higiénica sobre el uso compartido de un mismo mango eléctrico."
  ),
  I(
    "cabezales-oral-b",
    "compatibilidad-cabezales-oral-b-vitality-antiguos-y-pro",
    "cabezales compatibles oral b vitality",
    "Compatibilidad de Cabezales para Oral-B Vitality (Clásico y Pro)",
    "Qué recambios actuales funcionan en un Oral-B Vitality de hace 5 o 10 años y en el nuevo Vitality Pro, y qué cabezales modernos debes descartar.",
    ["Oral-B Precision Clean EB20", "Oral-B CrossAction EB50"],
    ["recambios oral b vitality 100", "cabezales vitality pro", "vitality crossaction compatible", "mango antiguo oral b"],
    "Guía específica de compatibilidad para toda la historia de Oral-B Vitality."
  ),
  I(
    "cabezales-oral-b",
    "compatibilidad-cabezales-oral-b-advance-power-pilas",
    "cabezales oral b a pilas advance power",
    "Qué Cabezales Sirven para Cepillos Oral-B a Pilas (AdvancePower)",
    "Aclaramos qué recambios encajan en el Oral-B AdvancePower DB4 / Pro-Health a pilas y en qué se diferencia del modelo recargable Vitality.",
    ["Oral-B Precision Clean EB20"],
    ["oral b db4010 cabezales", "cepillo oral b pilas recambios", "advance power compatible", "eb20 en cepillo pilas"],
    "Guía de compatibilidad para los cepillos Oral-B a pilas AA."
  ),
  I(
    "cabezales-oral-b",
    "cuanto-dura-un-cabezal-oral-b-en-realidad-desgaste",
    "cuanto dura un cabezal oral b",
    "Cuánto Dura Realmente un Cabezal Oral-B y Señales de Cambio",
    "Más allá de los 90 días: cómo la presión excesiva, los brackets y las cerdas abiertas reducen hasta un 40% la eficacia de un cabezal Oral-B.",
    ["Oral-B CrossAction EB50"],
    ["cada cuanto cambiar recambio oral b", "cerdas abiertas cepillo electrico", "vida util cabezal io", "desgaste filamentos"],
    "Guía técnica sobre la vida útil real de los cabezales Oral-B."
  ),
  I(
    "cabezales-oral-b",
    "que-cabezal-oral-b-es-mejor-para-implantes-y-coronas",
    "cabezal oral b implantes dentales",
    "Qué Cabezal Oral-B Conviene para Implantes Dentales y Coronas",
    "Cómo limpiar la unión entre corona e implante sin dañar la mucosa periimplantaria usando cabezales suaves, Interspace IP17 o iO Specialised Clean.",
    ["Oral-B iO Specialised Clean", "Oral-B Sensitive Clean EB60"],
    ["higiene implantes cepillo electrico", "periimplantitis cabezal suave", "limpiar puentes fijos oral b", "cabezal coronas porcelana"],
    "Guía especializada de cabezales Oral-B para prótesis fijas e implantes."
  ),
  I(
    "cabezales-oral-b",
    "como-guardar-y-secar-cabezales-oral-b-en-bano-humedo",
    "como guardar cabezales oral b",
    "Cómo Guardar y Secar los Cabezales Oral-B en un Baño Húmedo",
    "Por qué conviene desmontar el cabezal al terminar, secar el vástago y evitar botes cerrados si quieres frenar moho y sarro en la base.",
    ["Oral-B CrossAction EB50"],
    ["secar cepillo electrico oral b", "humedad cabezales bano", "soporte abierto cabezales", "evitar hongos cepillo"],
    "Rutina de secado y almacenamiento higiénico para cabezales Oral-B."
  ),
  I(
    "cabezales-oral-b",
    "por-que-se-desgastan-tan-rapido-cerdas-oral-b",
    "cerdas cabezal oral b abiertas rapido",
    "Por Qué se Abren las Cerdas de tu Cabezal Oral-B Antes de Tiempo",
    "Causas mecánicas por las que un cabezal se despeina en 3 semanas (exceso de fuerza, movimiento manual de frotado o cerdas sin redondeo) y cómo corregirlo.",
    ["Oral-B Pro 3 3500", "Oral-B Sensitive Clean EB60"],
    ["cabezal despeinado rapido", "apretar demasiado cepillo electrico", "sensor presion oral b", "cuidar cerdas recambio"],
    "Diagnóstico y corrección del desgaste prematuro de cerdas."
  ),
  I(
    "cabezales-oral-b",
    "compatibilidad-cabezales-oral-b-junior-6-y-teen",
    "cabezales compatibles oral b junior",
    "Compatibilidad de Cabezales Oral-B Junior 6+ y Oral-B Teen",
    "Qué cabezales encajan en los mangos juveniles Oral-B Junior y Teen y en qué momento pasar del cabezal EB10 infantil al Sensi UltraThin EB60.",
    ["Oral-B Sensitive Clean EB60", "Oral-B Kids EB10"],
    ["recambios oral b junior 6", "cabezales oral b teen", "transicion cabezal nino adulto", "eb60 para ninos"],
    "Guía de compatibilidad y transición de cabezales para niños y adolescentes."
  ),
  I(
    "cabezales-oral-b",
    "compatibilidad-cabezales-oral-b-pulsonic-slim-clean-luxe",
    "compatibilidad cabezales oral b pulsonic",
    "Compatibilidad Exacta de Cabezales Oral-B Pulsonic (SR32)",
    "Qué modelos de la serie sónica Oral-B Pulsonic comparten los recambios SR32 y por qué nunca debes confundirlos con los de Philips Sonicare o Oral-B Pro.",
    ["Oral-B Pulsonic Clean SR32"],
    ["pulsonic slim 1000 recambios", "pulsonic slim luxe 4500 cabezales", "sr32 clean vs sensitive", "diferencia pulsonic y sonicare"],
    "Guía de compatibilidad dedicada a la gama sónica Oral-B Pulsonic."
  ),
  I(
    "cabezales-oral-b",
    "como-reciclar-cabezales-oral-b-y-reducir-plastico",
    "donde tirar cabezales cepillo electrico",
    "Dónde Tirar y Cómo Reciclar los Cabezales Usados de Oral-B",
    "Aclaramos por qué los cabezales con eje metálico no van al contenedor amarillo doméstico y qué opciones reales existen para reciclarlos correctamente.",
    ["Oral-B CrossAction EB50"],
    ["reciclar cabezales cepillo electrico", "contenedor cabezales usados", "punto limpio cepillo electrico", "sostenibilidad recambios"],
    "Guía práctica de reciclaje y desecho responsable de cabezales usados."
  ),

  // =========================================================================
  // CLUSTER 2: cabezales-sonicare-y-otras-marcas (49 total = 26 trans + 23 info | Day-1: 10 | Imgs: 3)
  // Subtypes: 2 top-ranking, 3 brand, 4 product-type, 11 single-product, 6 vs-comparison
  // =========================================================================
  T(
    "cabezales-sonicare-y-otras-marcas",
    "top-ranking",
    "mejores-cabezales-philips-sonicare-originales",
    "mejores cabezales philips sonicare",
    "Mejores Cabezales Philips Sonicare Originales: Guía C1 a A3",
    "Comparamos todos los cabezales Philips Sonicare originales (C1, C2, C3, W2, G3, A3 y S Sensitive) con chip BrushSync para elegir el exacto para tu boca.",
    ["Philips Sonicare C2 HX9024", "Philips Sonicare C3 HX9044", "Philips Sonicare W2 HX6064", "Philips Sonicare G3 HX9054", "Philips Sonicare A3 HX9092"],
    ["recambios philips sonicare originales", "cabezales sonicare brushsync", "cual es el mejor cabezal sonicare", "repuestos sonicare amazon"],
    "Ranking comercial maestro de todos los cabezales originales Philips Sonicare.",
    true,
    "Editorial arrangement of four elongated sonic electric toothbrush replacement heads in crisp white and matte black with distinct contoured blue and teal bristles on a bright quartz bathroom counter"
  ),
  T(
    "cabezales-sonicare-y-otras-marcas",
    "top-ranking",
    "mejores-cabezales-compatibles-philips-sonicare-amazon",
    "mejores cabezales compatibles philips sonicare",
    "Mejores Cabezales Compatibles para Philips Sonicare en Amazon",
    "Analizamos las alternativas compatibles Click-On más fiables en Amazon para Philips Sonicare: ajuste del vástago, vibración y qué pierdes sin chip NFC.",
    ["Cabezales Compatibles Sonicare Pack 8", "vikicon Compatibles Sonicare", "Philips Sonicare C2 HX9024", "Philips Sonicare W2 HX6064"],
    ["recambios baratos philips sonicare", "repuestos genericos sonicare", "cabezales compatibles click on", "pack ahorro sonicare"],
    "Ranking de mejores cabezales compatibles económicos para Philips Sonicare."
  ),
  T(
    "cabezales-sonicare-y-otras-marcas",
    "brand",
    "mejores-cabezales-recambio-xiaomi-oclean",
    "cabezales recambio xiaomi oclean",
    "Mejores Cabezales de Recambio Xiaomi y Oclean: Compatibilidad",
    "Comparamos los cabezales originales y compatibles de Xiaomi (T100, T300/T500, T700) y Oclean (P1, P3, Delicate) con tablas claras de compatibilidad en Amazon.",
    ["Xiaomi MBS302 T300/T500", "Xiaomi MBS304 T700", "Oclean P1C1 Plaque Control", "Oclean P1S12 Delicate Care"],
    ["recambios cepillo xiaomi", "cabezales originales oclean", "repuestos oclean x pro elite", "cabezales xiaomi t500 t700"],
    "Guía comercial de recambios para ecosistemas Xiaomi y Oclean en Amazon.",
    true,
    "Minimalist Scandinavian bathroom counter featuring sleek white and pastel sonic toothbrush replacement heads beside two slender matte handles in soft natural morning window light"
  ),
  T(
    "cabezales-sonicare-y-otras-marcas",
    "brand",
    "mejores-cabezales-oclean-originales-p1-p3-delicate",
    "cabezales oclean originales",
    "Mejores Cabezales Oclean Originales: P1, P3, Delicate y White",
    "Comparamos toda la gama oficial de recambios Oclean compatibles con X Pro Elite, X10, Flow y Air 2: cerdas DuPont Diamond, limpiador lingual y packs.",
    ["Oclean P1C1 Plaque Control", "Oclean P3 Ultra Clean", "Oclean P1S12 Delicate Care", "Oclean PW01 Ultra White"],
    ["recambios oclean x pro elite", "cabezales oclean flow", "oclean p1 vs p3", "pack cabezales oclean amazon"],
    "Guía comercial dedicada a la gama de cabezales de marca Oclean."
  ),
  T(
    "cabezales-sonicare-y-otras-marcas",
    "brand",
    "mejores-cabezales-cecotec-bamba-toothcare-y-vitis-sonic",
    "cabezales cecotec bamba toothcare vitis sonic",
    "Recambios Cecotec Bamba ToothCare y Vitis Sonic: Cuál Comprar",
    "Guía de compra de cabezales originales y compatibles para cepillos sónicos Cecotec Bamba ToothCare (1100/1200 Sonic) y Vitis Sonic S10/S20 en Amazon.",
    ["Cecotec Bamba ToothCare Cabezales", "Vitis Sonic S10/S20 Medio", "Vitis Sonic Encías", "Philips Sonicare C2 HX9024"],
    ["recambios cepillo cecotec bamba", "cabezales vitis sonic s10 s20", "repuestos toothcare 1200 sonic", "vitis sonic encias"],
    "Guía comercial de recambios de marca para Cecotec Bamba y Vitis Sonic."
  ),
  T(
    "cabezales-sonicare-y-otras-marcas",
    "product-type",
    "mejores-cabezales-philips-sonicare-encias-sensibles",
    "cabezales philips sonicare encias sensibles",
    "Mejores Cabezales Philips Sonicare para Encías Sensibles",
    "Comparamos G3 Premium Gum Care, S Sensitive y C2 para personas con gingivitis, sangrado o cuellos sensibles que usan un mango Sonicare Click-On.",
    ["Philips Sonicare G3 HX9054", "Philips Sonicare S Sensitive HX6054", "Philips Sonicare C2 HX9024"],
    ["sonicare cabezal suave", "recambios sonicare gingivitis", "g3 premium gum care", "cabezal sensible philips"],
    "Comparativa de cabezales suaves Philips Sonicare para encías sensibles."
  ),
  T(
    "cabezales-sonicare-y-otras-marcas",
    "product-type",
    "mejores-cabezales-philips-sonicare-blanqueamiento",
    "cabezales philips sonicare blanqueamiento",
    "Mejores Cabezales Philips Sonicare Blanqueadores y Antimanchas",
    "Evaluamos W2 Optimal White (HX6064), W3 Premium White y A3 All-in-One para pulir manchas superficiales de café y té con tecnología sónica.",
    ["Philips Sonicare W2 HX6064", "Philips Sonicare A3 HX9092", "Philips Sonicare C3 HX9044"],
    ["sonicare optimal white", "w2 vs w3 sonicare", "recambio blanqueador sonicare", "hx6064 opiniones"],
    "Selección comercial de cabezales blanqueadores Philips Sonicare."
  ),
  T(
    "cabezales-sonicare-y-otras-marcas",
    "product-type",
    "mejores-cabezales-sonicos-infantiles-sonicare-oclean-kids",
    "cabezales sonicos infantiles ninos",
    "Mejores Cabezales Sónicos Infantiles (Sonicare y Oclean Kids)",
    "Comparamos los recambios infantiles con dorso de goma Philips Sonicare For Kids (3+ y 7+) y Oclean Kids K1 para proteger dientes de leche y encías.",
    ["Philips Sonicare For Kids HX6032", "Philips Sonicare For Kids HX6042", "Oclean Kids K1", "Bitvae Kids K7S"],
    ["cabezales sonicare kids 3 7", "recambios cepillo sonico ninos", "hx6032 vs hx6042", "cabezal goma ninos"],
    "Comparativa de cabezales sónicos diseñados para público infantil."
  ),
  T(
    "cabezales-sonicare-y-otras-marcas",
    "product-type",
    "mejores-recambios-cepillos-bitvae-fairywill-cecotec",
    "cabezales recambio bitvae fairywill",
    "Mejores Recambios para Cepillos Bitvae y FairyWill en Amazon",
    "Guía práctica para comprar los cabezales exactos de Bitvae (D2, S2, R2 rotatorio) y FairyWill (FW-507, E11) con packs económicos de cerdas DuPont.",
    ["Bitvae D2 Cabezales Pack 8", "Bitvae R2 Cabezales Rotatorios", "FairyWill FW-507/E11 Recambios"],
    ["repuestos bitvae d2", "cabezales bitvae r2", "recambios fairywill 507 e11", "compatibilidad bitvae fairywill"],
    "Selección de recambios compatibles y originales para Bitvae y FairyWill.",
    false,
    null,
    true
  ),
  T(
    "cabezales-sonicare-y-otras-marcas",
    "single-product",
    "philips-sonicare-c2-optimal-plaque-defense-hx9024-analisis",
    "philips sonicare c2 hx9024",
    "Philips Sonicare C2 Optimal Plaque Defense (HX9024): Análisis",
    "Análisis a fondo del cabezal más equilibrado de Philips Sonicare: C2 HX9024 con chip BrushSync, eficacia antiplaca, packs ahorro y comparativa con C3.",
    ["Philips Sonicare C2 HX9024", "Philips Sonicare C3 HX9044", "Philips Sonicare W2 HX6064"],
    ["cabezales c2 sonicare", "hx9024 opiniones", "optimal plaque defense pack 4 8", "c2 brushsync"],
    "Review individual de Philips Sonicare C2 Optimal Plaque Defense HX9024.",
    false,
    null,
    true
  ),
  T(
    "cabezales-sonicare-y-otras-marcas",
    "single-product",
    "philips-sonicare-c3-premium-plaque-control-hx9044-analisis",
    "philips sonicare c3 hx9044",
    "Philips Sonicare C3 Premium Plaque Control (HX9044): Análisis",
    "Evaluamos los laterales de goma flexible del Philips Sonicare C3 (HX9044): limpieza hasta 10× más placa, durabilidad de la goma y si compensa su precio.",
    ["Philips Sonicare C3 HX9044", "Philips Sonicare C2 HX9024", "Philips Sonicare A3 HX9092"],
    ["hx9044 opiniones", "c3 premium plaque defense", "cabezales goma flexible sonicare", "pack c3 sonicare"],
    "Review individual de Philips Sonicare C3 Premium Plaque Control HX9044."
  ),
  T(
    "cabezales-sonicare-y-otras-marcas",
    "single-product",
    "philips-sonicare-w2-optimal-white-hx6064-analisis",
    "philips sonicare w2 hx6064",
    "Philips Sonicare W2 Optimal White (HX6064): Análisis Real",
    "Revisamos el famoso cabezal blanqueador Philips Sonicare W2 Optimal White (antes DiamondClean HX6064): cerdas en diamante, chip BrushSync y opiniones.",
    ["Philips Sonicare W2 HX6064", "Philips Sonicare C2 HX9024", "Philips Sonicare A3 HX9092"],
    ["hx6064 optimal white", "cabezales diamondclean clasicos", "w2 sonicare blanqueamiento", "pack hx6064 amazon"],
    "Review individual de Philips Sonicare W2 Optimal White HX6064."
  ),
  T(
    "cabezales-sonicare-y-otras-marcas",
    "single-product",
    "philips-sonicare-g3-premium-gum-care-hx9054-analisis",
    "philips sonicare g3 hx9054",
    "Philips Sonicare G3 Premium Gum Care (HX9054): Análisis",
    "Análisis del cabezal Philips Sonicare G3 Premium Gum Care (HX9054): diseño flexible para encías inflamadas, rendimiento clínico y duelo contra S Sensitive.",
    ["Philips Sonicare G3 HX9054", "Philips Sonicare S Sensitive HX6054", "Philips Sonicare C3 HX9044"],
    ["hx9054 gum care", "cabezal g3 sonicare", "recambios encias philips", "opiniones g3 sonicare"],
    "Review individual de Philips Sonicare G3 Premium Gum Care HX9054."
  ),
  T(
    "cabezales-sonicare-y-otras-marcas",
    "single-product",
    "philips-sonicare-a3-premium-all-in-one-hx9092-analisis",
    "philips sonicare a3 hx9092",
    "Philips Sonicare A3 Premium All-in-One (HX9092): Análisis",
    "Ponemos a prueba el cabezal tope de gama Philips Sonicare A3 All-in-One (HX9092/HX9094): cerdas triangulares, limpieza 20×, precio y si merece la pena.",
    ["Philips Sonicare A3 HX9092", "Philips Sonicare C3 HX9044", "Philips Sonicare G3 HX9054"],
    ["hx9092 hx9094 a3", "cabezal todo en uno sonicare", "opiniones sonicare a3", "recambio prestige 9900"],
    "Review individual del cabezal insignia Philips Sonicare A3 All-in-One."
  ),
  T(
    "cabezales-sonicare-y-otras-marcas",
    "single-product",
    "philips-sonicare-c1-proresults-hx6014-analisis",
    "philips sonicare c1 proresults hx6014",
    "Philips Sonicare C1 ProResults (HX6014): Análisis Económico",
    "Revisamos el recambio básico Philips Sonicare C1 ProResults (HX6014): por qué no lleva chip BrushSync, calidad de cerdas y para qué mangos es ideal.",
    ["Philips Sonicare C1 HX6014", "Philips Sonicare C2 HX9024", "Philips Sonicare W2 HX6064"],
    ["hx6014 proresults", "cabezal basico sonicare", "c1 sin brushsync", "recambios economicos philips"],
    "Review individual de Philips Sonicare C1 ProResults HX6014."
  ),
  T(
    "cabezales-sonicare-y-otras-marcas",
    "single-product",
    "philips-sonicare-s-sensitive-hx6054-analisis",
    "philips sonicare s sensitive hx6054",
    "Philips Sonicare S Sensitive (HX6054): Análisis Ultrasuave",
    "Análisis del cabezal Philips Sonicare S Sensitive (HX6054) con filamentos extrafinos para hipersensibilidad severa, pros, contras y comparación con G3.",
    ["Philips Sonicare S Sensitive HX6054", "Philips Sonicare G3 HX9054", "Philips Sonicare C2 HX9024"],
    ["hx6054 sensitive", "cabezal ultrasuave sonicare", "recambio dientes sensibles philips", "opiniones s sensitive"],
    "Review individual de Philips Sonicare S Sensitive HX6054."
  ),
  T(
    "cabezales-sonicare-y-otras-marcas",
    "single-product",
    "philips-sonicare-for-kids-hx6042-hx6032-cabezales-analisis",
    "philips sonicare for kids hx6042 hx6032",
    "Philips Sonicare For Kids (HX6032 / HX6042): Análisis 3+ y 7+",
    "Diferencias exactas entre los cabezales infantiles HX6032 (3+ años compacto) y HX6042 (7+ años estándar) de Philips Sonicare y su compatibilidad Click-On.",
    ["Philips Sonicare For Kids HX6032", "Philips Sonicare For Kids HX6042", "Philips Sonicare For Kids HX6322"],
    ["cabezales sonicare ninos", "hx6032 3 anos", "hx6042 7 anos", "recambios cepillo infantil philips"],
    "Review individual de los cabezales Philips Sonicare For Kids HX6032 y HX6042."
  ),
  T(
    "cabezales-sonicare-y-otras-marcas",
    "single-product",
    "philips-one-by-sonicare-bh1022-recambios-analisis",
    "philips one bh1022 cabezales",
    "Philips One by Sonicare (BH1022): Análisis de Recambios",
    "Todo sobre los cabezales exclusivos Philips One BH1022 (para HY1100 y HY1200): colores disponibles, incompatibilidad con Sonicare estándar y dónde comprarlos.",
    ["Philips One Recambios BH1022", "Philips One HY1200", "Philips Sonicare C1 HX6014"],
    ["cabezales philips one", "recambios hy1200 hy1100", "bh1022 opiniones", "compatibilidad philips one"],
    "Review individual de los recambios exclusivos Philips One BH1022."
  ),
  T(
    "cabezales-sonicare-y-otras-marcas",
    "single-product",
    "xiaomi-cabezales-regular-vs-sensitive-mbs302-analisis",
    "xiaomi cabezales t500 t300 mbs302",
    "Xiaomi Cabezales T300/T500 (MBS302): Regular vs Sensitive",
    "Análisis de los recambios oficiales Xiaomi MBS302 y MBS305 sin cobre antioxidante para T300 y T500: densidad de filamentos DuPont y durabilidad.",
    ["Xiaomi MBS302 Regular", "Xiaomi MBS305 Sensitive", "Xiaomi T500 Cepillo"],
    ["cabezales xiaomi t500 originales", "recambios xiaomi t300", "ddyst01sks mbs302", "cerdas sin metal xiaomi"],
    "Review individual de los cabezales oficiales Xiaomi T300/T500."
  ),
  T(
    "cabezales-sonicare-y-otras-marcas",
    "single-product",
    "curaprox-hydrosonic-recambios-chs-200-300-analisis",
    "curaprox hydrosonic cabezales chs 200 300",
    "Curaprox Hydrosonic Recambios (CHS 200 / 300 / Carbon): Análisis",
    "Evaluamos los cabezales suizos Curaprox Hydrosonic con filamentos Curen ultrafinos y diseño Curacurve: diferencias entre Sensitive, Power y Single.",
    ["Curaprox CHS 200 Sensitive", "Curaprox CHS 300 Power", "Curaprox Hydrosonic Pro"],
    ["cabezales curaprox hydrosonic", "filamentos curen", "chs 200 vs chs 300", "recambios curaprox amazon"],
    "Review individual de los recambios suizos Curaprox Hydrosonic."
  ),
  T(
    "cabezales-sonicare-y-otras-marcas",
    "vs-comparison",
    "philips-sonicare-c2-vs-c3-vs-a3-all-in-one",
    "philips sonicare c2 vs c3 vs a3",
    "Philips Sonicare C2 vs C3 vs A3 All-in-One: ¿Cuál Merece Más?",
    "Comparamos en profundidad C2 Optimal Plaque, C3 Premium Plaque y A3 All-in-One en limpieza real, flexibilidad de bordes y coste anual de mantenimiento.",
    ["Philips Sonicare C2 HX9024", "Philips Sonicare C3 HX9044", "Philips Sonicare A3 HX9092"],
    ["diferencia c2 c3 a3 sonicare", "mejor cabezal philips sonicare", "c2 o c3 sonicare", "a3 all in one vale la pena"],
    "Comparativa directa estrella entre los tres cabezales antiplaca de Philips Sonicare.",
    true,
    "Three elongated white sonic replacement toothbrush heads lined side by side showing progressive bristle contours and soft rubber edges on a cool pale slate bathroom tray"
  ),
  T(
    "cabezales-sonicare-y-otras-marcas",
    "vs-comparison",
    "philips-sonicare-w2-optimal-white-vs-c2-optimal-plaque",
    "philips sonicare w2 vs c2",
    "Philips Sonicare W2 Optimal White vs C2 Optimal Plaque: Duelo",
    "Enfrentamos W2 (HX6064) y C2 (HX9024), los dos recambios más vendidos de Philips Sonicare: eliminación de manchas frente a placa diaria y suavidad.",
    ["Philips Sonicare W2 HX6064", "Philips Sonicare C2 HX9024", "Philips Sonicare A3 HX9092"],
    ["hx6064 vs hx9024", "w2 o c2 sonicare", "optimal white vs optimal plaque", "comparativa sonicare"],
    "Duelo cara a cara Philips Sonicare W2 vs C2."
  ),
  T(
    "cabezales-sonicare-y-otras-marcas",
    "vs-comparison",
    "philips-sonicare-g3-gum-care-vs-s-sensitive",
    "philips sonicare g3 vs s sensitive",
    "Philips Sonicare G3 Gum Care vs S Sensitive: Encías Delicadas",
    "Comparamos G3 (HX9054) con laterales flexibles y chip BrushSync frente al clásico S Sensitive (HX6054) para saber cuál protege mejor encías sangrantes.",
    ["Philips Sonicare G3 HX9054", "Philips Sonicare S Sensitive HX6054", "Philips Sonicare C2 HX9024"],
    ["hx9054 vs hx6054", "g3 o sensitive sonicare", "mejor cabezal encias sonicare", "gum care vs sensitive"],
    "Comparativa directa entre los dos cabezales suaves de Philips Sonicare."
  ),
  T(
    "cabezales-sonicare-y-otras-marcas",
    "vs-comparison",
    "cabezales-philips-sonicare-originales-vs-compatibles-brushsync",
    "cabezales sonicare originales vs compatibles",
    "Cabezales Philips Sonicare Originales vs Compatibles: Análisis",
    "Qué cambia realmente entre recambios originales Philips con chip NFC BrushSync y compatibles baratos en vibración sónica, ruido y desgaste de cerdas.",
    ["Philips Sonicare C2 HX9024", "Cabezales Compatibles Sonicare Pack 8", "Philips Sonicare W2 HX6064"],
    ["recambios compatibles sonicare sin chip", "originales vs genericos philips", "funciona brushsync con compatibles", "ahorrar cabezales sonicare"],
    "Comparativa comercial entre originales BrushSync y compatibles Philips Sonicare."
  ),
  T(
    "cabezales-sonicare-y-otras-marcas",
    "vs-comparison",
    "cabezales-xiaomi-t300-t500-vs-t700-diferencias",
    "cabezales xiaomi t500 vs t700",
    "Cabezales Xiaomi T300/T500 vs Xiaomi T700: Diferencias Clave",
    "Comparamos el perfil estándar MBS302 del T300/T500 frente al cabezal ultrafino de 4 mm MBS304 del Xiaomi T700: compatibilidad, cerdas y precio.",
    ["Xiaomi MBS302 T300/T500", "Xiaomi MBS304 T700", "Xiaomi MES302 T100"],
    ["mbs302 vs mbs304", "compatibilidad cabezales xiaomi", "recambios t700 finos", "diferencia cabezales xiaomi"],
    "Comparativa directa entre recambios Xiaomi T300/T500 y T700."
  ),
  T(
    "cabezales-sonicare-y-otras-marcas",
    "vs-comparison",
    "cabezales-oclean-p1-vs-p3-ultra-clean-vs-delicate",
    "cabezales oclean p1 vs p3",
    "Cabezales Oclean P1 vs P3 vs Delicate Care: ¿Cuál Elegir?",
    "Diferencias prácticas entre los recambios oficiales Oclean P1 Plaque Control, P3 Ultra Clean y P1S12 Delicate Care para X Pro Elite, X10 y Flow.",
    ["Oclean P1C1 Plaque Control", "Oclean P3 Ultra Clean", "Oclean P1S12 Delicate Care"],
    ["recambios oclean diferencias", "mejor cabezal oclean x pro elite", "p1c1 vs p1s12", "comparativa cabezales oclean"],
    "Comparativa directa entre las gamas de cabezales oficiales Oclean."
  ),
  // Informational Cluster 2 (23 items; 4 Day-1)
  I(
    "cabezales-sonicare-y-otras-marcas",
    "tabla-compatibilidad-cabezales-philips-sonicare-click-on",
    "compatibilidad cabezales philips sonicare",
    "Tabla de Compatibilidad Philips Sonicare: Click-On, One y Essence",
    "Guía definitiva para saber qué cabezales encajan en tu Philips Sonicare (Series 2100 a 9900 Prestige) y qué modelos antiguos o One usan otro acople.",
    ["Philips Sonicare C2 HX9024", "Philips One BH1022"],
    ["que cabezales valen para philips sonicare", "click on vs atornillable essence", "compatibilidad sonicare 3100 4300", "recambios philips sonicare tabla"],
    "Guía maestra de compatibilidad del ecosistema Philips Sonicare.",
    true
  ),
  I(
    "cabezales-sonicare-y-otras-marcas",
    "como-funciona-chip-brushsync-philips-sonicare-y-reset",
    "como funciona brushsync philips sonicare",
    "Chip BrushSync de Philips Sonicare: Qué Hace y Cómo Resetearlo",
    "Explicamos cómo el micro-chip NFC del cabezal Sonicare selecciona el modo, cuenta los 3 meses de uso y cómo apagar el aviso luminoso si usas compatibles.",
    ["Philips Sonicare C2 HX9024"],
    ["luz cambio cabezal sonicare parpadea", "quitar aviso brushsync", "chip nfc cabezal philips", "resetear aviso recambio sonicare"],
    "Guía técnica sobre el funcionamiento y reseteo de BrushSync.",
    true
  ),
  I(
    "cabezales-sonicare-y-otras-marcas",
    "que-significan-letras-c-w-g-a-s-cabezales-philips-sonicare",
    "significado letras cabezales philips sonicare",
    "Qué Significan las Letras C1, C2, C3, W2, G3 y A3 en Sonicare",
    "Descifra en 1 minuto la nomenclatura oficial de Philips Sonicare: letras por objetivo clínico (Clean, White, Gum, All-in-One) y números de gama 1 a 3.",
    ["Philips Sonicare A3 HX9092", "Philips Sonicare C2 HX9024"],
    ["nomenclatura cabezales sonicare", "diferencia c w g a philips", "codigos hx9024 hx6064", "guia letras sonicare"],
    "Diccionario visual de códigos y letras de cabezales Philips Sonicare.",
    true
  ),
  I(
    "cabezales-sonicare-y-otras-marcas",
    "por-que-queda-espacio-1mm-cabezal-philips-sonicare",
    "espacio entre cabezal y mango philips sonicare",
    "Por Qué Queda un Hueco de 1 mm en el Cabezal Philips Sonicare",
    "¿Tu cabezal Sonicare no baja hasta el fondo? Te explicamos por qué esa holgura milimétrica es intencional y vital para la vibración sónica de 62.000 mov/min.",
    ["Philips Sonicare ProtectiveClean 4300"],
    ["holgura cabezal sonicare normal", "cabezal philips no entra del todo", "separacion mango sonicare", "espacio 1 mm sonicare"],
    "Respuesta técnica a una de las dudas más buscadas por usuarios nuevos de Sonicare.",
    true
  ),
  I(
    "cabezales-sonicare-y-otras-marcas",
    "compatibilidad-cruzada-cabezales-xiaomi-t100-t300-t500-t700",
    "compatibilidad cabezales xiaomi t100 t300 t500 t700",
    "Compatibilidad de Cabezales Xiaomi: T100 vs T300/T500 vs T700",
    "Tabla exacta de compatibilidad cruzada entre cepillos Xiaomi Mijia para saber qué recambios comparten eje y cuáles son totalmente incompatibles.",
    ["Xiaomi MBS302 T300/T500"],
    ["sirven cabezales t500 en t300", "cabezales xiaomi t100 compatibles", "recambio xiaomi t700 mbs304", "xiaomi oscillation cabezales"],
    "Tabla de compatibilidad entre todas las generaciones de cepillos Xiaomi."
  ),
  I(
    "cabezales-sonicare-y-otras-marcas",
    "compatibilidad-cabezales-oclean-todos-los-modelos",
    "compatibilidad cabezales oclean modelos",
    "Compatibilidad de Cabezales Oclean: X Pro, Elite, X10, Flow y Air",
    "Comprueba qué mangos Oclean comparten exactamente el mismo eje universal y qué cambia en los modelos infantiles Oclean Kids.",
    ["Oclean P1C1 Plaque Control"],
    ["que cabezales usa oclean flow", "cabezales oclean x pro digital", "son universales cabezales oclean", "oclean endurance recambios"],
    "Guía de compatibilidad de toda la familia Oclean."
  ),
  I(
    "cabezales-sonicare-y-otras-marcas",
    "compatibilidad-cabezales-fairywill-y-bitvae-modelos",
    "compatibilidad cabezales fairywill bitvae",
    "Compatibilidad Entre Cepillos FairyWill y Bitvae: Qué Encaja",
    "Qué mangos FairyWill (FW-507, E11, P11) y Bitvae (D2, S2, R2) comparten recambios y cómo evitar confundir ejes sónicos con el cabezal rotatorio R2.",
    ["Bitvae D2 Cabezales Pack 8"],
    ["cabezales compatibles fairywill 507", "bitvae d2 cabezales compatibles", "diferencia bitvae d2 y r2", "recambios economicos sonicos"],
    "Guía de compatibilidad cruzada entre FairyWill y Bitvae."
  ),
  I(
    "cabezales-sonicare-y-otras-marcas",
    "como-identificar-modelo-philips-sonicare-codigo-hx",
    "codigo hx philips sonicare modelo",
    "Cómo Identificar tu Philips Sonicare por el Código HX del Mango",
    "Aprende a localizar e interpretar el código HX (HX3671, HX6807, HX6877, HX9911, HX9992) impreso en la base para pedir cabezales y cargadores sin error.",
    ["Philips Sonicare C2 HX9024", "Cargador Philips HX6100"],
    ["donde ver modelo philips sonicare", "codigos hx sonicare", "hx6807 hx9911 hx3671", "identificar mango philips"],
    "Manual de lectura de códigos HX de Philips Sonicare."
  ),
  I(
    "cabezales-sonicare-y-otras-marcas",
    "por-que-vibra-suelto-vastago-metalico-philips-sonicare",
    "vastago suelto philips sonicare ruido",
    "Por Qué Vibra Fuerte o Pierde Potencia el Eje del Sonicare",
    "Causas del típico fallo de tornillo interno flojo en mangos Sonicare antiguos y cómo comprobar si el problema está en el cabezal o en el vástago metálico.",
    ["Philips Sonicare ProtectiveClean 4300"],
    ["sonicare hace ruido metalico", "eje flojo philips sonicare", "reparar vibracion sonicare", "cabezal sonicare baila"],
    "Diagnóstico técnico de vibración anómala en el eje metálico Sonicare."
  ),
  I(
    "cabezales-sonicare-y-otras-marcas",
    "cerdas-dupont-tynex-vs-pedex-indicador-desgaste",
    "cerdas dupont tynex cepillo electrico",
    "Cerdas DuPont Tynex vs Pedex en Cabezales Eléctricos: Diferencias",
    "Qué significan realmente las cerdas DuPont Tynex y Pedex que anuncian las marcas en Amazon, su redondeo microscópico y cómo influyen en tus encías.",
    ["Oclean P1C1 Plaque Control", "Philips Sonicare C2 HX9024"],
    ["filamentos dupont cepillo", "cerdas redondeadas laser", "pedex cerdas azules", "calidad cerdas compatibles"],
    "Guía técnica sobre materiales de filamentos en cabezales eléctricos."
  ),
  I(
    "cabezales-sonicare-y-otras-marcas",
    "cabezales-sonicos-sin-metal-antioxidante-como-funcionan",
    "cabezales sin metal cepillo sonico",
    "Cabezales Sónicos Sin Metal (Copper-Free): ¿Aportan Más Higiene?",
    "Cómo funciona la inserción térmica de cerdas sin grapas de cobre en Xiaomi, Oclean y Philips Sonicare para evitar óxido y acumulación bacteriana.",
    ["Xiaomi MBS302 T300/T500"],
    ["cerdas sin cobre", "grapas metalicas cabezal oxido", "cabezales higienicos sonicos", "tecnologia tufted sin metal"],
    "Explicación técnica de la tecnología de inserción sin grapas metálicas."
  ),
  I(
    "cabezales-sonicare-y-otras-marcas",
    "cabezales-philips-sonicare-essence-atornillables-hx7022",
    "cabezales philips sonicare essence atornillables",
    "Cabezales Philips Sonicare Essence (e-Series HX7022): Guía",
    "Todo sobre el antiguo sistema de rosca atornillable e-Series de Philips Sonicare: qué modelos aún lo usan y cuándo conviene actualizar a un mango Click-On.",
    ["Philips Sonicare 3100 HX3671"],
    ["hx7022 recambios rosca", "sonicare essence e series", "cambiar sonicare antiguo", "compatibilidad rosca philips"],
    "Guía de compatibilidad para propietarios de mangos antiguos e-Series."
  ),
  I(
    "cabezales-sonicare-y-otras-marcas",
    "como-limpiar-eje-y-cuello-cabezal-sonico-sonicare-xiaomi",
    "como limpiar cepillo philips sonicare",
    "Cómo Limpiar el Eje y el Cabezal de un Cepillo Sónico Sin Dañarlo",
    "Rutina semanal para retirar restos calcificados de dentífrico en la junta de goma del vástago sónico y alargar años la estanqueidad del motor.",
    ["Philips Sonicare C2 HX9024"],
    ["limpiar junta goma sonicare", "cal en cepillo sonico", "mantenimiento cepillo xiaomi oclean", "enjuagar cabezal sonico"],
    "Guía práctica de limpieza del eje y junta de sellado en cepillos sónicos."
  ),
  I(
    "cabezales-sonicare-y-otras-marcas",
    "compatibilidad-cabezales-vitis-sonic-s10-s20-lacer",
    "compatibilidad cabezales vitis sonic",
    "Compatibilidad de Cabezales Vitis Sonic S10 y S20 (Medio y Encías)",
    "Aclaramos si los cabezales Vitis Sonic encajan en mangos Philips Sonicare u otras marcas y diferencias entre Vitis Medio y Vitis Encías.",
    ["Vitis Sonic S10/S20 Medio"],
    ["sirven cabezales sonicare en vitis", "vitis sonic s10 recambios", "vitis sonic s20 cabezales", "dentaid cepillo electrico"],
    "Guía de compatibilidad específica para usuarios de Vitis Sonic en farmacia y Amazon."
  ),
  I(
    "cabezales-sonicare-y-otras-marcas",
    "compatibilidad-cabezales-cecotec-bamba-toothcare-modelos",
    "compatibilidad cabezales cecotec bamba",
    "Qué Cabezales Sirven para Cada Cepillo Cecotec Bamba ToothCare",
    "Diferencias de acople entre Bamba ToothCare 1100/1200 Sonic, Sonic Max y otros modelos de Cecotec para no equivocarte al comprar repuestos.",
    ["Cecotec Bamba ToothCare Cabezales"],
    ["recambios cecotec toothcare 1100", "cabezales compatibles cecotec sonic", "repuestos bamba toothcare", "cecotec cepillo electrico"],
    "Guía de compatibilidad de la gama dental Cecotec Bamba."
  ),
  I(
    "cabezales-sonicare-y-otras-marcas",
    "compatibilidad-cabezales-curaprox-hydrosonic-pro-easy",
    "compatibilidad cabezales curaprox hydrosonic",
    "Compatibilidad de Cabezales Curaprox Hydrosonic (Pro, Easy, Black)",
    "Qué cabezales Curaprox (CHS 200, CHS 300, Power, Sensitive y Single) encajan en cada mango Hydrosonic y diferencias frente a Sonicare.",
    ["Curaprox CHS 200 Sensitive"],
    ["hydrosonic pro cabezales", "hydrosonic easy recambios", "cabezal single curaprox brackets", "compatibilidad curaprox"],
    "Guía de compatibilidad para toda la línea Curaprox Hydrosonic."
  ),
  I(
    "cabezales-sonicare-y-otras-marcas",
    "que-cabezal-sonico-elegir-si-tienes-boca-pequena-o-arcadas",
    "cabezal pequeno cepillo electrico arcadas",
    "Qué Cabezal Elegir si Tienes Boca Pequeña o Reflejo Nauseoso",
    "Cómo elegir cabezales compactos (Sonicare Compact/Kids, Oral-B redondo o Curaprox Single) para limpiar las muelas del juicio sin provocar arcadas.",
    ["Philips Sonicare For Kids HX6042", "Oral-B Sensitive Clean EB60"],
    ["cepillo electrico muelas del juicio", "cabezal compacto sonicare", "evitar arcadas cepillado", "boca pequena cepillo electrico"],
    "Guía ergonómica de selección de tamaño de cabezal."
  ),
  I(
    "cabezales-sonicare-y-otras-marcas",
    "cabezales-sonicare-compact-vs-estandar-diferencias",
    "cabezal sonicare compact vs estandar",
    "Cabezales Philips Sonicare Compact vs Estándar: Cuál Conviene",
    "Diferencias de tamaño real en milímetros, maniobrabilidad en molares posteriores y disponibilidad en Amazon de las versiones compactas de Sonicare.",
    ["Philips Sonicare C2 HX9024"],
    ["sonicare w2 compact", "cabezal pequeno philips sonicare", "c2 compact vs regular", "tamano cabezal sonico"],
    "Comparativa conceptual de tamaños compacto vs estándar en Sonicare."
  ),
  I(
    "cabezales-sonicare-y-otras-marcas",
    "por-que-cabezales-sonicare-goma-c3-g3-a3-se-despegan-o-decoloran",
    "goma cabezal philips sonicare c3 g3 a3",
    "Cómo Cuidar los Laterales de Goma de los Cabezales Sonicare C3/G3/A3",
    "Por qué las pastas muy pigmentadas o el agua caliente deterioran antes el elastómero flexible de los cabezales premium Sonicare y cómo evitarlo.",
    ["Philips Sonicare C3 HX9044"],
    ["mantenimiento cabezal a3 sonicare", "goma flexible sonicare sucia", "duracion cabezal c3", "cuidar cabezal g3"],
    "Guía de conservación para cabezales Sonicare de goma adaptativa."
  ),
  I(
    "cabezales-sonicare-y-otras-marcas",
    "se-pueden-usar-cabezales-sonicare-for-kids-en-mango-adulto",
    "cabezales sonicare kids en mango adulto",
    "¿Sirven los Cabezales Sonicare For Kids en un Mango de Adulto?",
    "Confirmamos la compatibilidad mecánica Click-On de los cabezales HX6032/HX6042 en mangos de adulto y cuándo tiene sentido usarlos (ej. boca pequeña).",
    ["Philips Sonicare For Kids HX6042"],
    ["compatibilidad hx6042 mango adulto", "cabezal infantil en protectiveclean", "sonicare kids compatible 3100", "cabezal suave pequeno"],
    "Respuesta directa a la compatibilidad cruzada entre Sonicare Kids y mangos adultos."
  ),
  I(
    "cabezales-sonicare-y-otras-marcas",
    "cuando-cambiar-cabezal-sonico-cerdas-azules-indicadoras",
    "cuando cambiar cabezal philips sonicare",
    "Cuándo Cambiar un Cabezal Sónico: Cerdas Azules y Aviso BrushSync",
    "Cómo leer la pérdida de color en las cerdas azules indicadoras de Philips Sonicare, Xiaomi y Oclean y por qué 90 días es el límite clínico real.",
    ["Philips Sonicare C2 HX9024"],
    ["cerdas azules blancas sonicare", "duracion cabezal sonico", "aviso cambio recambio philips", "desgaste cabezal oclean"],
    "Guía de renovación periódica para cabezales sónicos."
  ),
  I(
    "cabezales-sonicare-y-otras-marcas",
    "compatibilidad-cabezales-xiaomi-oscillation-electric-toothbrush",
    "cabezales xiaomi oscillation electric toothbrush",
    "Compatibilidad del Nuevo Cepillo Xiaomi Oscillation Electric Toothbrush",
    "Analizamos el nuevo cabezal de barrido oscilante de Xiaomi y aclaramos si comparte anclaje con los clásicos sónicos T300/T500 o requiere recambio propio.",
    ["Xiaomi Oscillation Electric Toothbrush"],
    ["recambios xiaomi oscillation", "cabezal oscilante xiaomi", "compatibilidad xiaomi 2026", "diferencia xiaomi t500 oscillation"],
    "Guía de compatibilidad para el modelo oscilante de Xiaomi."
  ),
  I(
    "cabezales-sonicare-y-otras-marcas",
    "compatibilidad-cabezales-foreo-issa-silicona-hibrido",
    "cabezales foreo issa silicona hibrido",
    "Cabezales Foreo ISSA de Silicona vs Híbridos: Compatibilidad y Duración",
    "Qué cabezales sirven en Foreo ISSA 2, 3 y Mini, cada cuánto se cambian realmente (6 meses vs 1 año) y para qué perfil de encías funcionan mejor.",
    ["Foreo ISSA Cabezal Híbrido"],
    ["recambios foreo issa 3", "cabezal silicona cepillo electrico", "duracion cabezal foreo", "hibrido vs silicona foreo"],
    "Guía técnica sobre los cabezales de silicona e híbridos de Foreo ISSA."
  ),

  // =========================================================================
  // CLUSTER 3: cepillos-electricos (66 total = 38 trans + 28 info | Day-1: 13 | Imgs: 5)
  // Subtypes: 2 top-ranking, 5 brand, 7 product-type, 15 single-product, 9 vs-comparison
  // =========================================================================
  T(
    "cepillos-electricos",
    "top-ranking",
    "mejores-cepillos-dientes-electricos-calidad-precio",
    "mejores cepillos de dientes electricos calidad precio",
    "Mejores Cepillos de Dientes Eléctricos Calidad-Precio en Amazon",
    "Ranking definitivo de los mejores cepillos eléctricos en Amazon (Oral-B Pro 3, iO 3, Sonicare 4300, Oclean X Pro Elite y Bitvae) con coste real a 3 años.",
    ["Oral-B Pro 3 3500", "Philips Sonicare ProtectiveClean 4300", "Oral-B iO 3", "Oclean X Pro Elite", "Oral-B Vitality Pro"],
    ["mejores cepillos electricos amazon", "que cepillo electrico comprar", "top cepillos electricos dentistas", "comparativa cepillos electricos"],
    "Página pilar comercial principal para la búsqueda general de mejores cepillos eléctricos.",
    true,
    "Editorial lineup of four modern electric toothbrushes in white, navy, and matte black standing upright on a bright minimalist stone bathroom counter with clean morning light"
  ),
  T(
    "cepillos-electricos",
    "top-ranking",
    "mejores-cepillos-electricos-ninos-infantiles",
    "mejores cepillos electricos para ninos",
    "Mejores Cepillos Eléctricos para Niños (3 a 12 Años) en Amazon",
    "Comparamos los mejores cepillos eléctricos infantiles (Oral-B Kids 3+, Oral-B Junior 6+, Philips Sonicare For Kids y Oclean Kids) por seguridad y recambios.",
    ["Oral-B Kids 3+ Disney/Marvel", "Philips Sonicare For Kids HX6322", "Oral-B Junior 6+", "Oclean Kids"],
    ["cepillo electrico infantil 3 anos", "cepillo electrico ninos 6 anos", "sonicare kids vs oral b kids", "mejor cepillo electrico ninos"],
    "Ranking pilar de cepillos eléctricos infantiles por franjas de edad.",
    true,
    "Cheerful bright family bathroom shelf featuring two colorful kid-friendly compact electric toothbrushes beside a small ceramic tumbler and folded soft pastel towel"
  ),
  T(
    "cepillos-electricos",
    "brand",
    "mejores-cepillos-electricos-oral-b-guia-gamas",
    "mejores cepillos electricos oral b",
    "Mejores Cepillos Eléctricos Oral-B: Vitality, Pro, Smart e iO",
    "Comparamos todas las gamas actuales de cepillos Oral-B en Amazon para ver qué aporta realmente pasar de Vitality Pro a Pro 3 o a la familia magnética iO.",
    ["Oral-B Vitality Pro", "Oral-B Pro 3 3500", "Oral-B iO 3", "Oral-B iO 6", "Oral-B iO 9"],
    ["que oral b comprar", "gamas cepillos oral b", "oral b pro vs io", "comparativa modelos oral b"],
    "Guía comercial completa de marca Oral-B en Amazon.",
    false,
    null,
    true
  ),
  T(
    "cepillos-electricos",
    "brand",
    "mejores-cepillos-electricos-philips-sonicare-guia-gamas",
    "mejores cepillos electricos philips sonicare",
    "Mejores Cepillos Eléctricos Philips Sonicare: 2100 a 9900 Prestige",
    "Guía de compra de toda la gama Philips Sonicare en Amazon: 3100, ProtectiveClean 4300 y 6100, DiamondClean 9000 y 9900 Prestige con sus cabezales.",
    ["Philips Sonicare 3100 HX3671", "Philips Sonicare ProtectiveClean 4300", "Philips Sonicare ProtectiveClean 6100", "Philips Sonicare DiamondClean 9000", "Philips Sonicare 9900 Prestige"],
    ["que philips sonicare comprar", "series philips sonicare", "comparativa sonicare", "protectiveclean vs diamondclean"],
    "Guía comercial completa de la marca Philips Sonicare.",
    false,
    null,
    true
  ),
  T(
    "cepillos-electricos",
    "brand",
    "mejores-cepillos-electricos-oclean-comparativa",
    "mejores cepillos electricos oclean",
    "Mejores Cepillos Eléctricos Oclean: X Pro Elite, X10 y Flow",
    "Comparamos la línea de cepillos sónicos inteligentes Oclean en Amazon: pantalla táctil, 180 días de batería en Flow, silencio 45 dB y recambios compatibles.",
    ["Oclean X Pro Elite", "Oclean X Pro Digital", "Oclean X10", "Oclean Flow", "Oclean Endurance"],
    ["opiniones cepillos oclean", "que oclean comprar", "oclean x pro elite vs x10", "oclean flow bateria"],
    "Guía comercial de modelos de la marca Oclean."
  ),
  T(
    "cepillos-electricos",
    "brand",
    "mejores-cepillos-electricos-xiaomi-comparativa-modelos",
    "mejores cepillos electricos xiaomi",
    "Mejores Cepillos Eléctricos Xiaomi: T100, T300, T500 y T700",
    "Analizamos todos los cepillos eléctricos Xiaomi en Amazon (T100, T300, T500, T700 y Oscillation) comparando motor sónico, app Mi Home y recambios.",
    ["Xiaomi T500", "Xiaomi T700", "Xiaomi T300", "Xiaomi T100", "Xiaomi Oscillation"],
    ["que cepillo xiaomi comprar", "xiaomi t500 vs t700", "cepillo electrico xiaomi opiniones", "mijia cepillo electrico"],
    "Guía comercial de todos los cepillos eléctricos Xiaomi."
  ),
  T(
    "cepillos-electricos",
    "brand",
    "mejores-cepillos-electricos-bitvae-y-cecotec-economicos",
    "mejores cepillos electricos bitvae cecotec",
    "Mejores Cepillos Eléctricos Bitvae y Cecotec Bamba Calidad-Precio",
    "Comparamos los modelos superventas económicos de Bitvae (D2, R2, S2) y Cecotec Bamba ToothCare con packs de cabezales para 2 años por menos de 35 €.",
    ["Bitvae D2 Sónico", "Bitvae R2 Rotatorio", "Cecotec Bamba ToothCare 1200 Sonic Max", "Bitvae S2"],
    ["opiniones cepillo bitvae", "cecotec bamba toothcare opiniones", "cepillo electrico barato amazon", "bitvae d2 vs r2"],
    "Guía comercial de las marcas económicas líderes Bitvae y Cecotec."
  ),
  T(
    "cepillos-electricos",
    "product-type",
    "mejores-cepillos-electricos-sonicos-amazon",
    "mejores cepillos electricos sonicos",
    "Mejores Cepillos Eléctricos Sónicos en Amazon: Guía Completa",
    "Selección de los mejores cepillos sónicos del mercado (Philips Sonicare 4300 y 9000, Oclean X Pro Elite, Xiaomi T700 y Curaprox Hydrosonic Pro).",
    ["Philips Sonicare ProtectiveClean 4300", "Oclean X Pro Elite", "Philips Sonicare DiamondClean 9000", "Curaprox Hydrosonic Pro", "Xiaomi T700"],
    ["cepillo dental sonico opiniones", "mejor cepillo sonico calidad precio", "cepillo sonico silencioso", "62000 vibraciones cepillo"],
    "Guía de compra por tecnología sónica de alta frecuencia."
  ),
  T(
    "cepillos-electricos",
    "product-type",
    "mejores-cepillos-electricos-baratos-menos-35-euros",
    "mejores cepillos electricos baratos",
    "Mejores Cepillos Eléctricos Baratos por Menos de 35 €/$ Reales",
    "Elegimos los mejores cepillos eléctricos económicos que sí cumplen con temporizador de 2 minutos y recambios fáciles (Vitality Pro, Sonicare 2100, Bitvae D2).",
    ["Oral-B Vitality Pro", "Bitvae D2 Sónico", "Philips Sonicare 2100 HX3651", "Xiaomi T300", "Oclean Flow"],
    ["cepillo electrico economico bueno", "cepillo electrico barato amazon", "mejor cepillo menos de 30 euros", "cepillo electrico calidad precio barato"],
    "Selección comercial por rango de presupuesto económico."
  ),
  T(
    "cepillos-electricos",
    "product-type",
    "mejores-cepillos-electricos-sensor-presion-encias-sensibles",
    "mejores cepillos electricos encias sensibles",
    "Mejores Cepillos Eléctricos con Sensor de Presión para Encías",
    "Comparamos los modelos con mejor control de presión óptico o acústico (Oral-B Pro 3, iO 4/6, Sonicare 4300 y Curaprox) para frenar sangrado y retracción.",
    ["Oral-B Pro 3 3500", "Philips Sonicare ProtectiveClean 4300", "Oral-B iO 5", "Curaprox Hydrosonic Pro"],
    ["cepillo electrico con sensor de presion", "cepillo electrico gingivitis", "evitar sangrado cepillado", "modo sensible cepillo electrico"],
    "Guía comercial por necesidad clínica de encías sensibles."
  ),
  T(
    "cepillos-electricos",
    "product-type",
    "mejores-cepillos-electricos-ortodoncia-brackets-invisalign",
    "mejores cepillos electricos ortodoncia brackets",
    "Mejores Cepillos Eléctricos para Brackets y Ortodoncia Invisible",
    "Qué cepillos eléctricos limpian mejor alrededor de brackets metálicos, zafiro y ataches de Invisalign sin despegar piezas ni irritar las encías.",
    ["Oral-B Pro 3 3500 + Ortho OD17", "Philips Sonicare ProtectiveClean 4300", "Oral-B iO 4 + Specialised Clean", "Curaprox Hydrosonic Pro"],
    ["cepillo electrico para brackets", "cepillo electrico invisalign ataches", "ortodoncia sonico o rotatorio", "higiene brackets"],
    "Selección comercial para usuarios con ortodoncia fija o alineadores."
  ),
  T(
    "cepillos-electricos",
    "product-type",
    "mejores-cepillos-electricos-viaje-usb-c-bateria-larga",
    "mejores cepillos electricos de viaje",
    "Mejores Cepillos Eléctricos de Viaje con Carga USB-C y Autonomía",
    "Comparamos los cepillos más prácticos para maleta y avión (Oclean Flow 180 días, Philips One HY1200, Bitvae D2 y Sonicare con funda USB) sin cargar bases.",
    ["Oclean Flow", "Philips One HY1200", "Bitvae D2 Sónico", "Philips Sonicare 3100", "Oral-B iO 8 con estuche carga"],
    ["cepillo electrico compacto viaje", "cepillo electrico carga usb c", "cepillo electrico mucha bateria", "cepillo electrico avion"],
    "Selección comercial por caso de uso de viaje y autonomía extrema."
  ),
  T(
    "cepillos-electricos",
    "product-type",
    "mejores-packs-dobles-duo-pack-cepillos-electricos-parejas",
    "pack doble cepillos electricos parejas",
    "Mejores Packs Dobles (Duo Pack) de Cepillos Eléctricos en Amazon",
    "Analizamos los packs de 2 cepillos eléctricos más rentables para parejas (Oral-B Pro 3 Duo, Vitality Pro Duo, iO Duo y Sonicare 3100/4300 Duo).",
    ["Oral-B Pro 3 3900 Duo Pack", "Philips Sonicare 3100 Duo Pack", "Oral-B Vitality Pro Duo", "Oral-B iO 3 Duo Pack"],
    ["duo pack oral b", "pack 2 cepillos electricos", "regalo pareja cepillo electrico", "ahorrar pack doble cepillo"],
    "Comparativa de packs dobles ahorro para dos usuarios."
  ),
  T(
    "cepillos-electricos",
    "product-type",
    "mejores-cepillos-electricos-gama-alta-premium-ia",
    "mejores cepillos electricos gama alta premium",
    "Mejores Cepillos Eléctricos de Gama Alta Premium con App e IA",
    "Analizamos la élite del cepillado eléctrico (Oral-B iO 9 y iO 10 Sense, Philips Sonicare 9900 Prestige y DiamondClean 9000): qué ofrecen de verdad.",
    ["Oral-B iO 10", "Philips Sonicare 9900 Prestige", "Oral-B iO 9", "Philips Sonicare DiamondClean 9000"],
    ["mejor cepillo electrico del mercado", "cepillo electrico inteligencia artificial", "cepillo electrico lujo", "io 10 vs 9900 prestige"],
    "Guía comercial de modelos insignia de gama alta."
  ),
  T(
    "cepillos-electricos",
    "single-product",
    "oral-b-pro-3-3000-3500-analisis-opiniones",
    "oral b pro 3 3000 3500",
    "Oral-B Pro 3 3000 / 3500: Análisis Completo, Recambios y Precio",
    "Análisis en profundidad del Oral-B Pro 3 (3000/3500/3900): batería de litio, sensor 360°, cabezales estándar económicos y comparativa con Vitality Pro e iO 3.",
    ["Oral-B Pro 3 3500", "Oral-B Pro 3 3000", "Oral-B iO 3", "Oral-B Vitality Pro"],
    ["opiniones oral b pro 3", "diferencia pro 3 3000 y 3500", "cabezales oral b pro 3", "bateria oral b pro 3"],
    "Análisis individual del cepillo superventas calidad-precio Oral-B Pro 3.",
    true,
    "Crisp studio bathroom photograph of a sleek matte-black and white oscillating electric toothbrush with glowing red pressure sensor ring beside an inductive base on light travertine"
  ),
  T(
    "cepillos-electricos",
    "single-product",
    "philips-sonicare-protectiveclean-4300-hx6807-analisis",
    "philips sonicare protectiveclean 4300",
    "Philips Sonicare ProtectiveClean 4300 (HX6807): Análisis Real",
    "Evaluamos el Philips Sonicare ProtectiveClean 4300 (HX6807/HX6800): 62.000 mov/min, sensor de presión, aviso BrushSync y duelo directo contra Oral-B Pro 3.",
    ["Philips Sonicare ProtectiveClean 4300 HX6807", "Philips Sonicare 3100 HX3671", "Oral-B Pro 3 3500"],
    ["hx6807 opiniones", "protectiveclean 4300 cabezales", "sonicare 4300 analisis", "cargador protectiveclean 4300"],
    "Review individual del cepillo sónico superventas Philips Sonicare 4300.",
    true,
    "Clean Scandinavian bathroom shelf showcasing a slim pearl-white sonic electric toothbrush with subtle brushed silver button resting next to its compact induction charger in soft morning light"
  ),
  T(
    "cepillos-electricos",
    "single-product",
    "oral-b-vitality-pro-analisis-opiniones",
    "oral b vitality pro",
    "Oral-B Vitality Pro: Análisis, Modos y Si Merece la Pena",
    "Revisamos el económico Oral-B Vitality Pro (con 3 modos y tecnología 2D): batería Ni-MH, ausencia de sensor de presión, cabezales compatibles y rivales.",
    ["Oral-B Vitality Pro", "Oral-B Pro 3 3000", "Bitvae D2 Sónico"],
    ["opiniones vitality pro", "oral b vitality pro cabezales", "vitality pro carga bateria", "vitality 100 vs vitality pro"],
    "Análisis individual del modelo de entrada Oral-B Vitality Pro."
  ),
  T(
    "cepillos-electricos",
    "single-product",
    "oral-b-io-2-analisis-opiniones",
    "oral b io 2",
    "Oral-B iO 2: Análisis del Modelo Más Barato de la Gama iO",
    "Analizamos el Oral-B iO 2 de entrada: cómo simplifica el salto a la tecnología magnética, qué cabezales y cargador 3757 utiliza y diferencias frente al iO 3.",
    ["Oral-B iO 2", "Oral-B iO 3", "Oral-B Pro 3 3500"],
    ["opiniones oral b io 2", "io 2 vs io 3", "cabezales oral b io 2", "cargador io 2"],
    "Review individual del modelo de entrada magnético Oral-B iO 2."
  ),
  T(
    "cepillos-electricos",
    "single-product",
    "oral-b-io-3-analisis-opiniones",
    "oral b io 3",
    "Oral-B iO 3: Análisis, Sensor Inteligente y Coste de Recambios",
    "Ponemos a prueba el Oral-B iO 3: anillo de presión verde/rojo/blanco, motor magnético silencioso, cargador 3757 y gasto real en cabezales iO a 3 años.",
    ["Oral-B iO 3", "Oral-B Pro 3 3500", "Oral-B iO 5"],
    ["opiniones oral b io 3", "io 3 bluetooth", "cabezales io 3", "precio oral b io 3 amazon"],
    "Review individual de Oral-B iO 3."
  ),
  T(
    "cepillos-electricos",
    "single-product",
    "oral-b-io-4-io-5-analisis-opiniones",
    "oral b io 4 io 5",
    "Oral-B iO 4 y iO 5: Análisis, Diferencias y App Bluetooth",
    "Analizamos los modelos intermedios Oral-B iO 4 y iO 5: modos de cepillado, seguimiento por Bluetooth, tiempo de carga con base 3757 y si compensan sobre iO 3.",
    ["Oral-B iO 5", "Oral-B iO 4", "Oral-B iO 6"],
    ["diferencia io 4 y io 5", "opiniones oral b io 5", "io 4 bluetooth", "cargador oral b io 5"],
    "Review individual centrada en la gama media Oral-B iO 4 / iO 5."
  ),
  T(
    "cepillos-electricos",
    "single-product",
    "oral-b-io-6-analisis-pantalla-interactiva",
    "oral b io 6",
    "Oral-B iO 6: Análisis de su Pantalla Interactiva y Autonomía",
    "Evaluamos el Oral-B iO 6, el primer modelo de la familia con pantalla OLED integrada y 5 modos, conservando la base clásica 3757 y un precio muy competitivo.",
    ["Oral-B iO 6", "Oral-B iO 5", "Oral-B iO 8"],
    ["opiniones oral b io 6", "pantalla oral b io 6", "cargador io 6 3757", "io 6 vs io 7"],
    "Review individual de Oral-B iO 6."
  ),
  T(
    "cepillos-electricos",
    "single-product",
    "oral-b-io-8-io-9-analisis-gama-alta",
    "oral b io 8 io 9",
    "Oral-B iO 8 y iO 9: Análisis de Carga Magnética 3 h e IA 3D",
    "Analizamos a fondo los Oral-B iO 8 y iO 9: pantalla a color, base magnética rápida 3768, estuche de carga Power2Go en iO 9 y detección de 16 superficies.",
    ["Oral-B iO 9", "Oral-B iO 8", "Philips Sonicare DiamondClean 9000"],
    ["opiniones oral b io 9", "oral b io 8 analisis", "cargador magnetico 3768", "estuche carga io 9"],
    "Review individual de los gama alta Oral-B iO 8 y iO 9."
  ),
  T(
    "cepillos-electricos",
    "single-product",
    "oral-b-io-10-con-base-io-sense-analisis",
    "oral b io 10 io sense",
    "Oral-B iO 10 con Base iO Sense: Análisis del Tope de Gama",
    "¿Justifica el Oral-B iO 10 su precio frente al iO 9? Analizamos la base inteligente iO Sense con reloj y guía luminosa en tiempo real sin mirar el móvil.",
    ["Oral-B iO 10", "Oral-B iO 9", "Philips Sonicare 9900 Prestige"],
    ["opiniones oral b io 10", "base io sense como funciona", "io 9 vs io 10", "cepillo electrico mas avanzado"],
    "Review individual del buque insignia Oral-B iO 10."
  ),
  T(
    "cepillos-electricos",
    "single-product",
    "philips-sonicare-3100-hx3671-analisis-opiniones",
    "philips sonicare 3100 hx3671",
    "Philips Sonicare 3100 Series (HX3671): Análisis y Recambios",
    "Revisamos el Sonicare 3100 (HX3671/HX3675): sensor de presión, aviso BrushSync, carga USB sin adaptador de pared y compatibilidad con cabezales C2/W2.",
    ["Philips Sonicare 3100 HX3671", "Philips Sonicare ProtectiveClean 4300", "Oral-B Vitality Pro"],
    ["hx3671 opiniones", "sonicare 3100 vs 4300", "cargador usb sonicare 3100", "cabezales sonicare 3100"],
    "Review individual de Philips Sonicare 3100 Series."
  ),
  T(
    "cepillos-electricos",
    "single-product",
    "philips-sonicare-protectiveclean-6100-hx6877-analisis",
    "philips sonicare protectiveclean 6100",
    "Philips Sonicare ProtectiveClean 6100 (HX6877): Análisis",
    "Evaluamos el ProtectiveClean 6100 (HX6877): 3 modos de limpieza, 3 intensidades, estuche de viaje rígido y relación calidad-precio frente al 4300 y 9000.",
    ["Philips Sonicare ProtectiveClean 6100 HX6877", "Philips Sonicare ProtectiveClean 4300", "Philips Sonicare DiamondClean 9000"],
    ["hx6877 opiniones", "sonicare 6100 vs 4300", "protectiveclean 6100 modos", "cabezales 6100"],
    "Review individual de Philips Sonicare ProtectiveClean 6100."
  ),
  T(
    "cepillos-electricos",
    "single-product",
    "philips-sonicare-diamondclean-9000-hx9911-analisis",
    "philips sonicare diamondclean 9000",
    "Philips Sonicare DiamondClean 9000 (HX9911): Análisis y Vaso",
    "Analizamos el elegante DiamondClean 9000 (HX9911): vaso de carga inductivo de cristal, estuche USB, 4 modos, app Bluetooth y compatibilidad con cabezales A3/C3.",
    ["Philips Sonicare DiamondClean 9000 HX9911", "Philips Sonicare 9900 Prestige", "Oral-B iO 9"],
    ["hx9911 opiniones", "vaso carga diamondclean 9000", "diamondclean 9000 cabezales", "sonicare 9000 vs 9900"],
    "Review individual de Philips Sonicare DiamondClean 9000."
  ),
  T(
    "cepillos-electricos",
    "single-product",
    "philips-sonicare-9900-prestige-hx9992-analisis",
    "philips sonicare 9900 prestige",
    "Philips Sonicare 9900 Prestige (HX9992): Análisis SenseIQ",
    "Evaluamos el tope de gama Philips Sonicare 9900 Prestige con tecnología SenseIQ adaptativa, cabezal A3 All-in-One y estuche de polipiel con carga USB-C.",
    ["Philips Sonicare 9900 Prestige HX9992", "Philips Sonicare DiamondClean 9000", "Oral-B iO 10"],
    ["hx9992 opiniones", "senseiq philips como funciona", "estuche carga usb c sonicare", "9900 prestige vale la pena"],
    "Review individual de Philips Sonicare 9900 Prestige."
  ),
  T(
    "cepillos-electricos",
    "single-product",
    "philips-one-by-sonicare-hy1200-recargable-analisis",
    "philips one by sonicare hy1200",
    "Philips One by Sonicare Recargable (HY1200): Análisis Viaje",
    "Analizamos el ultraligero Philips One HY1200 con estuche y USB-C: para quién tiene sentido como cepillo de viaje y por qué no sustituye a un 4300 en casa.",
    ["Philips One HY1200", "Philips One Recambios BH1022", "Oclean Flow"],
    ["opiniones philips one hy1200", "philips one pilas vs recargable", "cabezales bh1022", "cepillo viaje philips"],
    "Review individual de Philips One by Sonicare HY1200."
  ),
  T(
    "cepillos-electricos",
    "single-product",
    "oclean-x-pro-elite-analisis-opiniones",
    "oclean x pro elite",
    "Oclean X Pro Elite: Análisis de Pantalla Táctil, Silencio y App",
    "Ponemos a prueba el Oclean X Pro Elite: motor Maglev de 84.000 mov/min bajo 45 dB, carga inalámbrica Qi, zonas ciegas en pantalla y recambios P1/P3.",
    ["Oclean X Pro Elite", "Philips Sonicare ProtectiveClean 4300", "Xiaomi T700"],
    ["opiniones oclean x pro elite", "oclean silencioso 45 db", "carga qi cepillo electrico", "cabezales oclean x pro elite"],
    "Review individual de Oclean X Pro Elite."
  ),
  T(
    "cepillos-electricos",
    "vs-comparison",
    "oral-b-io-3-vs-oral-b-pro-3-comparativa",
    "oral b io 3 vs oral b pro 3",
    "Oral-B iO 3 vs Oral-B Pro 3: ¿Compensa Pagar Más por la Gama iO?",
    "Duelo definitivo entre Oral-B Pro 3 3500 y Oral-B iO 3: motor rotatorio 3D frente a microvibración magnética, ruido y diferencia real en gasto de cabezales.",
    ["Oral-B iO 3", "Oral-B Pro 3 3500", "Oral-B iO 5"],
    ["pro 3 o io 3", "diferencia oral b pro 3 y io 3", "coste cabezales pro 3 vs io", "cual comprar oral b"],
    "Comparativa estrella cara a cara entre Oral-B iO 3 y Oral-B Pro 3.",
    true,
    "Side-by-side editorial shot of two electric toothbrushes—one classic rotating handle and one sleek magnetic handle with illuminated pressure ring—on bright ceramic tiles"
  ),
  T(
    "cepillos-electricos",
    "vs-comparison",
    "oral-b-vs-philips-sonicare-rotatorio-vs-sonico",
    "oral b vs philips sonicare",
    "Oral-B vs Philips Sonicare: Rotatorio frente a Sónico, Cuál Elegir",
    "Comparamos ambos ecosistemas líderes en eficacia clínica, sensación en encías, ruido, autonomía, duración de baterías y coste anual de cabezales en Amazon.",
    ["Oral-B Pro 3 3500", "Philips Sonicare ProtectiveClean 4300", "Oral-B iO 6", "Philips Sonicare DiamondClean 9000"],
    ["rotatorio vs sonico cual limpia mejor", "oral b o philips sonicare dentistas", "comparativa marcas cepillos electricos", "sonico para encias sensibles"],
    "Duelo de ecosistemas Oral-B vs Philips Sonicare.",
    false,
    null,
    true
  ),
  T(
    "cepillos-electricos",
    "vs-comparison",
    "oral-b-vitality-pro-vs-oral-b-pro-3-3000",
    "oral b vitality pro vs pro 3",
    "Oral-B Vitality Pro vs Oral-B Pro 3 3000: ¿Qué Ganas al Subir?",
    "Comparamos Vitality Pro y Pro 3 3000 en tecnología 2D vs 3D, batería Ni-MH frente a Ion-Litio, sensor de presión 360° y compatibilidad compartida de recambios.",
    ["Oral-B Vitality Pro", "Oral-B Pro 3 3000", "Oral-B Pro 3 3500"],
    ["vitality o pro 3", "diferencia 2d y 3d oral b", "merece la pena pro 3 sobre vitality", "bateria nimh vs litio oral b"],
    "Comparativa directa Oral-B Vitality Pro vs Pro 3."
  ),
  T(
    "cepillos-electricos",
    "vs-comparison",
    "oral-b-io-3-vs-io-5-vs-io-6-diferencias",
    "oral b io 3 vs io 5 vs io 6",
    "Oral-B iO 3 vs iO 5 vs iO 6: Diferencias Reales en la Gama Media",
    "Desglosamos qué cambia exactamente entre iO 3, iO 5 y iO 6 (pantalla OLED, modos, Bluetooth e IA) cuando todos comparten el mismo motor y base 3757.",
    ["Oral-B iO 3", "Oral-B iO 5", "Oral-B iO 6"],
    ["cual oral b io comprar", "diferencias gamas oral b io", "io 5 o io 6", "io 3 o io 5"],
    "Comparativa directa de la gama media Oral-B iO 3, 5 y 6."
  ),
  T(
    "cepillos-electricos",
    "vs-comparison",
    "oral-b-io-8-vs-oral-b-io-9-diferencias",
    "oral b io 8 vs oral b io 9",
    "Oral-B iO 8 vs Oral-B iO 9: ¿Qué Cambia y Cuál Comprar?",
    "Enfrentamos Oral-B iO 8 y iO 9 en detección 3D de caras linguales, estuche con carga Power2Go incluido, 7.º modo de lengua y diferencia real de precio.",
    ["Oral-B iO 8", "Oral-B iO 9", "Oral-B iO 10"],
    ["diferencia io 8 y io 9", "io 8 o io 9", "estuche carga power2go", "comparativa oral b gama alta"],
    "Duelo directo entre Oral-B iO 8 y Oral-B iO 9."
  ),
  T(
    "cepillos-electricos",
    "vs-comparison",
    "philips-sonicare-3100-vs-protectiveclean-4300",
    "philips sonicare 3100 vs 4300",
    "Philips Sonicare 3100 vs ProtectiveClean 4300: Comparativa",
    "Comparamos los dos superventas de entrada y gama media de Philips Sonicare en potencia (31.000 vs 62.000 mov/min), intensidades, cargador y precio.",
    ["Philips Sonicare 3100 HX3671", "Philips Sonicare ProtectiveClean 4300", "Philips Sonicare ProtectiveClean 6100"],
    ["sonicare 3100 o 4300", "diferencia hx3671 y hx6807", "31000 vs 62000 movimientos", "mejor sonicare calidad precio"],
    "Comparativa cara a cara Philips Sonicare 3100 vs 4300."
  ),
  T(
    "cepillos-electricos",
    "vs-comparison",
    "philips-sonicare-protectiveclean-4300-vs-oral-b-pro-3-3500",
    "philips sonicare 4300 vs oral b pro 3",
    "Philips Sonicare 4300 vs Oral-B Pro 3 3500: Duelo Calidad-Precio",
    "Enfrentamos a los dos reyes de los 50–80 € en Amazon: ProtectiveClean 4300 y Oral-B Pro 3 en limpieza, ruido, autonomía, sensor de presión y gasto anual.",
    ["Philips Sonicare ProtectiveClean 4300", "Oral-B Pro 3 3500", "Oral-B iO 3"],
    ["pro 3 o sonicare 4300", "mejor cepillo 60 euros", "comparativa pro 3 3500 y 4300", "coste recambios pro 3 vs sonicare"],
    "Duelo directo entre los dos modelos calidad-precio más buscados."
  ),
  T(
    "cepillos-electricos",
    "vs-comparison",
    "philips-sonicare-diamondclean-9000-vs-oral-b-io-9",
    "philips sonicare diamondclean 9000 vs oral b io 9",
    "Philips Sonicare DiamondClean 9000 vs Oral-B iO 9: Gama Alta",
    "Comparativa de gama alta entre DiamondClean 9000 y Oral-B iO 9: vaso de cristal frente a base magnética 3 h, app, suavidad sónica y precio de cabezales.",
    ["Philips Sonicare DiamondClean 9000", "Oral-B iO 9", "Philips Sonicare 9900 Prestige"],
    ["diamondclean 9000 o io 9", "mejor cepillo gama alta", "sonicare 9000 vs io 9", "comparativa premium cepillos"],
    "Duelo de gama alta entre Sonicare DiamondClean 9000 y Oral-B iO 9."
  ),
  T(
    "cepillos-electricos",
    "vs-comparison",
    "oclean-x-pro-elite-vs-xiaomi-t700-comparativa",
    "oclean x pro elite vs xiaomi t700",
    "Oclean X Pro Elite vs Xiaomi T700: Duelo Sónico Inteligente",
    "Comparamos dos de los cepillos sónicos con pantalla más populares en Amazon: Oclean X Pro Elite y Xiaomi T700 en silencio, app, autonomía y recambios.",
    ["Oclean X Pro Elite", "Xiaomi T700", "Oclean X10"],
    ["oclean o xiaomi t700", "cepillo pantalla tactil comparativa", "recambios oclean vs xiaomi", "mejor sonico chino"],
    "Comparativa cara a cara Oclean X Pro Elite vs Xiaomi T700."
  ),
  // Informational Cluster 3 (28 items; 5 Day-1)
  I(
    "cepillos-electricos",
    "como-cepillarse-con-cepillo-electrico-rotatorio-vs-sonico",
    "como usar cepillo de dientes electrico correctamente",
    "Cómo Cepillarse Bien con Cepillo Eléctrico (Rotatorio vs Sónico)",
    "Técnica exacta diente por diente sin frotar en Oral-B frente al ángulo de 45° en Philips Sonicare, reparto por 4 cuadrantes y errores que dañan las encías.",
    ["Oral-B Pro 3 3500", "Philips Sonicare ProtectiveClean 4300"],
    ["tecnica cepillo electrico oral b", "como cepillarse con sonicare", "cuanto tiempo cepillar cada cuadrante", "no frotar cepillo electrico"],
    "Guía práctica fundamental de técnica de cepillado eléctrico.",
    true
  ),
  I(
    "cepillos-electricos",
    "tecnologia-2d-3d-magnetica-io-y-sonica-diferencias",
    "diferencia cepillo electrico 2d 3d magnetico sonico",
    "Tecnologías de Cepillado: 2D, 3D, Magnética iO y Sónica Explicadas",
    "Qué hace exactamente cada motor (oscilación 2D, pulsación 3D, microvibración magnética iO y barrido hidrodinámico sónico) y qué evidencia existe.",
    ["Oral-B iO 3", "Philips Sonicare ProtectiveClean 4300"],
    ["que es tecnologia 3d oral b", "como funciona motor magnetico io", "que significa cepillo sonico", "tipos cepillos electricos"],
    "Guía técnica sobre las 4 arquitecturas de motor en cepillos eléctricos.",
    true
  ),
  I(
    "cepillos-electricos",
    "cada-cuanto-cambiar-cabezal-cepillo-electrico-y-excepciones",
    "cada cuanto cambiar cabezal cepillo electrico",
    "Cada Cuánto Cambiar el Cabezal del Cepillo Eléctrico y Excepciones",
    "Regla de los 3 meses y 5 casos reales en los que debes tirar el cabezal antes: gripe, faringitis, herpes labial, cerdas dobladas u ortodoncia.",
    ["Oral-B CrossAction EB50", "Philips Sonicare C2 HX9024"],
    ["cambiar cabezal despues gripe", "vida util recambio cepillo", "cuando renovar cabezal", "senales cabezal gastado"],
    "Guía clínica sobre frecuencia real de renovación de cabezales.",
    true
  ),
  I(
    "cepillos-electricos",
    "como-calcular-gasto-anual-recambios-cepillo-electrico",
    "cuanto cuestan al ano los cabezales cepillo electrico",
    "Cómo Calcular el Gasto Anual Real en Cabezales (Trampa Impresora)",
    "Comparamos el coste total a 3 años de Oral-B estándar, Oral-B iO, Philips Sonicare y Xiaomi/Oclean para que un mango barato no te salga caro en recambios.",
    ["Oral-B Pro 3 3500", "Oral-B CrossAction Pack 10"],
    ["coste anual cabezales oral b io", "gasto recambios sonicare", "ahorrar cabezales cepillo electrico", "coste total cepillo electrico"],
    "Guía financiera y de compra sobre el coste total de propiedad en 3 años.",
    true
  ),
  I(
    "cepillos-electricos",
    "por-que-sangran-encias-al-empezar-con-cepillo-electrico",
    "sangrado encias cepillo electrico primeros dias",
    "Por Qué Sangran las Encías al Pasar al Cepillo Eléctrico",
    "Explicamos por qué ocurre sangrado leve en los primeros 7–10 días de transición desde cepillo manual, cómo bajar la presión y cuándo ir al odontólogo.",
    ["Oral-B Sensitive Clean EB60", "Philips Sonicare G3 HX9054"],
    ["me sangran las encias con oral b", "gingivitis cepillo electrico", "adaptacion cepillo electrico", "cuando ir al periodoncista"],
    "Guía educativa sobre el sangrado gingival inicial al cambiar a eléctrico.",
    true
  ),
  I(
    "cepillos-electricos",
    "como-funciona-sensor-presion-cepillo-electrico-gramos",
    "sensor de presion cepillo electrico como funciona",
    "Cómo Funciona el Sensor de Presión en Cepillos Eléctricos",
    "Cuánta fuerza en gramos (150–250 g) basta para limpiar sin desgastar el cuello dental y diferencias entre sensores mecánicos, vibratorios y ópticos 360°.",
    ["Oral-B Pro 3 3500", "Oral-B iO 5"],
    ["luz roja oral b", "cuanta fuerza cepillar dientes", "sensor presion sonicare", "evitar abrasion dental"],
    "Explicación técnica de los sistemas de control de presión."
  ),
  I(
    "cepillos-electricos",
    "bateria-nimh-vs-ion-litio-cepillos-electricos-duracion",
    "bateria nimh vs litio cepillo electrico",
    "Batería Ni-MH vs Ion-Litio en Cepillos Eléctricos: Vida Útil",
    "Por qué un Oral-B Vitality tarda 16–22 h en cargar mientras un Pro 3, iO o Sonicare de Ion-Litio dura semanas con potencia constante hasta el último día.",
    ["Oral-B Pro 3 3500", "Oclean Flow"],
    ["tiempo carga oral b vitality", "bateria litio cepillo electrico", "cuanto dura bateria cepillo", "efecto memoria nimh"],
    "Comparativa técnica de químicas de batería en cepillos eléctricos."
  ),
  I(
    "cepillos-electricos",
    "se-puede-dejar-cepillo-electrico-siempre-en-base-carga",
    "dejar cepillo electrico siempre cargando",
    "¿Se Puede Dejar el Cepillo Eléctrico Siempre en la Base de Carga?",
    "Qué ocurre con la degradación de las celdas de Ion-Litio y Ni-MH si dejas el cepillo enchufado 24/7 y cuál es el ciclo de carga ideal para que dure 5+ años.",
    ["Oral-B Pro 3 3500", "Philips Sonicare ProtectiveClean 4300"],
    ["estropea bateria dejar cepillo cargando", "cuando cargar cepillo electrico", "cuidar bateria ion litio cepillo", "base enchufada siempre"],
    "Guía práctica para prolongar la vida útil de la batería del cepillo."
  ),
  I(
    "cepillos-electricos",
    "como-usar-cepillo-electrico-con-brackets-y-ortodoncia",
    "como cepillarse con cepillo electrico y brackets",
    "Cómo Usar el Cepillo Eléctrico con Brackets Sin Despegar Piezas",
    "Secuencia paso a paso por encima y debajo del arco metálico, cabezales recomendados y cómo evitar golpes del dorso plástico sobre brackets cerámicos.",
    ["Oral-B Ortho Care Essentials OD17", "Philips Sonicare ProtectiveClean 4300"],
    ["cepillo electrico despega brackets", "tecnica cepillado ortodoncia", "limpiar alrededor brackets", "brackets ceramicos cepillo electrico"],
    "Manual de técnica de cepillado eléctrico para pacientes con brackets."
  ),
  I(
    "cepillos-electricos",
    "como-cepillar-implantes-dentales-y-coronas-con-electrico",
    "cepillar implantes dentales cepillo electrico",
    "Cómo Cepillar Implantes Dentales y Coronas con Cepillo Eléctrico",
    "Protocolo diario para mantener limpia la zona periimplantaria sin arañar el pilar ni inflamar la encía alrededor de puentes e implantes.",
    ["Oral-B iO Specialised Clean", "Waterpik WP-660EU"],
    ["higiene implantes dentales", "cepillo electrico coronas", "prevenir mucositis periimplantaria", "cuidado protesis fija"],
    "Guía clínica de cepillado eléctrico en implantes y prótesis fijas."
  ),
  I(
    "cepillos-electricos",
    "a-partir-de-que-edad-pueden-usar-cepillo-electrico-ninos",
    "edad cepillo electrico ninos",
    "¿A Partir de Qué Edad Pueden Usar Cepillo Eléctrico los Niños?",
    "Qué recomiendan los odontopediatras entre los 3 y los 8 años, por qué es clave la supervisión adulta hasta que atarse los cordones sea fácil y qué modo usar.",
    ["Oral-B Kids 3+", "Philips Sonicare For Kids HX6322"],
    ["cepillo electrico ninos 3 anos seguro", "cuando pasar a cepillo electrico ninos", "odontopediatria cepillo electrico", "supervision cepillado infantil"],
    "Guía de odontopediatría práctica sobre cepillos eléctricos en niños."
  ),
  I(
    "cepillos-electricos",
    "cepillo-electrico-vs-manual-evidencia-clinica-placa",
    "cepillo electrico vs manual cual es mejor",
    "Cepillo Eléctrico vs Manual: Qué Dice la Evidencia Clínica",
    "Resumen claro de las revisiones Cochrane sobre reducción de placa y gingivitis a 3 meses y en qué perfiles concretos el cepillo eléctrico marca mayor diferencia.",
    ["Oral-B Pro 3 3500"],
    ["ventajas cepillo electrico sobre manual", "estudio cochrane cepillo electrico", "merece la pena cepillo electrico", "placa dental electrico vs manual"],
    "Análisis basado en evidencia sobre cepillo eléctrico frente a manual."
  ),
  I(
    "cepillos-electricos",
    "por-que-se-apaga-solo-o-no-carga-cepillo-electrico",
    "cepillo electrico no carga o se apaga solo",
    "Por Qué No Carga o se Apaga Solo tu Cepillo Eléctrico: Solución",
    "Checklist de 5 pasos para detectar modo bloqueo de viaje activo, batería agotada por fin de ciclo, fallo del cargador inductivo o filtración de humedad.",
    ["Braun Oral-B Cargador 3757", "Cargador Philips HX6100"],
    ["quitar bloqueo viaje oral b", "cepillo electrico parpadea rojo", "no enciende cepillo electrico", "resetear cepillo electrico"],
    "Guía de diagnóstico y resolución de fallos de encendido y carga."
  ),
  I(
    "cepillos-electricos",
    "como-activar-y-quitar-bloqueo-de-viaje-oral-b-y-sonicare",
    "quitar bloqueo de viaje cepillo electrico",
    "Cómo Activar y Quitar el Bloqueo de Viaje en Oral-B y Sonicare",
    "Combinaciones exactas de pulsación (3 segundos en encendido, icono de candado) para desbloquear tu Oral-B Pro/iO, Philips Sonicare u Oclean en segundos.",
    ["Oral-B iO 6", "Philips Sonicare DiamondClean 9000"],
    ["candado pantalla oral b io", "desbloquear oral b pro 3", "travel lock sonicare", "cepillo bloqueado maleta"],
    "Solución rápida al bloqueo de viaje en las principales marcas."
  ),
  I(
    "cepillos-electricos",
    "cepillo-electrico-en-la-ducha-resistencia-agua-ipx7",
    "se puede usar cepillo electrico en la ducha",
    "¿Se Puede Usar el Cepillo Eléctrico en la Ducha? Grado IPX7",
    "Qué cubre realmente la certificación IPX7 en mangos sellados, por qué el agua muy caliente degrada las juntas con el tiempo y precauciones con el puerto USB.",
    ["Oral-B Pro 3 3500", "Philips Sonicare ProtectiveClean 4300"],
    ["cepillo electrico sumergible ipx7", "cepillarse dientes en la ducha", "juntas estanqueidad cepillo", "vapor ducha cepillo electrico"],
    "Guía de resistencia al agua y cuidados de estanqueidad."
  ),
  I(
    "cepillos-electricos",
    "cuanto-dura-un-cepillo-electrico-antes-de-cambiarlo",
    "cuanto dura un cepillo de dientes electrico",
    "Cuántos Años Dura un Cepillo Eléctrico y Cuándo Conviene Renovar",
    "Vida útil real (3 a 6 años) según tipo de batería y mantenimiento, síntomas de pérdida de RPM y cuándo ya no compensa seguir con un mango fatigado.",
    ["Oral-B Pro 3 3500", "Philips Sonicare 3100"],
    ["vida util cepillo electrico", "cuando cambiar mango cepillo", "bateria muerta cepillo electrico", "durabilidad oral b sonicare"],
    "Guía sobre longevidad real y señales de fin de ciclo."
  ),
  I(
    "cepillos-electricos",
    "modos-de-cepillado-limpieza-sensible-blanqueamiento-cual-usar",
    "modos cepillo electrico para que sirven",
    "Modos del Cepillo Eléctrico: Limpieza, Sensible, Encías y White",
    "Qué cambia realmente en frecuencia y pulsaciones entre los distintos modos de Oral-B, Sonicare y Oclean y cuáles son puro marketing frente a los útiles.",
    ["Oral-B iO 5", "Philips Sonicare ProtectiveClean 6100"],
    ["para que sirve modo blanqueamiento", "modo cuidado encias", "cuantos modos necesito cepillo", "frecuencia modos cepillo"],
    "Explicación práctica de los modos de cepillado reales."
  ),
  I(
    "cepillos-electricos",
    "sirven-realmente-las-apps-bluetooth-e-ia-de-cepillos-electricos",
    "sirve bluetooth en cepillo electrico",
    "¿Sirve de Algo el Bluetooth y la App en un Cepillo Eléctrico?",
    "Evaluamos de forma honesta cuándo el mapa 3D de zonas ciegas ayuda a corregir malos hábitos durante los primeros 30 días y cuándo basta un temporizador.",
    ["Oral-B iO 6", "Oclean X Pro Elite"],
    ["app oral b merece la pena", "seguimiento 3d cepillado", "cepillo electrico con app vs sin app", "zonas ciegas cepillado"],
    "Análisis honesto del valor real de la conectividad Bluetooth en cepillos."
  ),
  I(
    "cepillos-electricos",
    "como-limpiar-el-mango-y-quitar-moho-de-goma-cepillo-electrico",
    "quitar moho mango goma cepillo electrico",
    "Cómo Quitar el Moho y la Cal del Mango de Goma del Cepillo",
    "Métodos seguros (bicarbonato, vinagre diluido y cepillo suave) para quitar manchas oscuras y sarro de pasta en mangos de goma sin dañar la electrónica.",
    ["Oral-B Pro 3 3500"],
    ["limpiar empuñadura goma oral b", "manchas negras mango cepillo", "quitar pasta seca cepillo electrico", "higiene mango cepillo"],
    "Guía de limpieza y recuperación estética del mango del cepillo."
  ),
  I(
    "cepillos-electricos",
    "ruido-decibelios-cepillo-rotatorio-vs-sonico-vs-magnetico",
    "cepillo electrico mas silencioso decibelios",
    "Nivel de Ruido (dB): Cepillo Rotatorio vs Sónico vs Magnético iO",
    "Comparamos los decibelios reales (45 dB a 72 dB) de Oclean, Philips Sonicare, Oral-B iO y Oral-B Pro si te cepillas de madrugada o eres sensible al sonido.",
    ["Oclean X Pro Elite", "Philips Sonicare ProtectiveClean 4300"],
    ["cepillo electrico silencioso", "decibelios oral b pro vs io", "ruido sonicare vs oral b", "motor maglev silencioso"],
    "Comparativa acústica en decibelios entre tecnologías."
  ),
  I(
    "cepillos-electricos",
    "cepillo-electrico-y-marcapasos-o-dispositivos-cardiacos",
    "cepillo electrico con marcapasos es seguro",
    "¿Es Seguro Usar Cepillo Eléctrico o Base Inductiva con Marcapasos?",
    "Qué indican los fabricantes (Oral-B y Philips) sobre campos electromagnéticos en motores magnéticos iO y bases inductivas, y precauciones de distancia.",
    ["Philips Sonicare 3100"],
    ["marcapasos cepillo electrico oral b io", "iman oral b io marcapasos", "precauciones dispositivos implantables", "campo magnetico cepillo"],
    "Guía de seguridad médica básica basada en manuales de fabricante."
  ),
  I(
    "cepillos-electricos",
    "cepillo-electrico-en-embarazo-gingivitis-gestacional",
    "cepillo electrico embarazo gingivitis",
    "Cepillo Eléctrico en el Embarazo: Cuidar la Gingivitis Gestacional",
    "Cómo adaptar cabezal suave, modo sensible y técnica durante el embarazo cuando los cambios hormonales aumentan la inflamación y el sangrado gingival.",
    ["Oral-B Sensitive Clean EB60", "Philips Sonicare G3 HX9054"],
    ["gingivitis embarazo cepillo electrico", "encias inflamadas embarazo", "cabezal suave embarazadas", "higiene bucal embarazo"],
    "Guía práctica de higiene bucodental con cepillo eléctrico durante el embarazo."
  ),
  I(
    "cepillos-electricos",
    "cepillo-electrico-para-personas-mayores-o-artritis-manos",
    "cepillo electrico personas mayores artritis",
    "Cómo Elegir Cepillo Eléctrico para Personas Mayores o con Artritis",
    "Por qué un mango grueso con botón único, sensor de presión y base estable facilita la autonomía diaria en movilidad reducida o artritis en las manos.",
    ["Oral-B Pro 3 3500", "Philips Sonicare 3100"],
    ["cepillo electrico tercera edad", "artritis mano cepillo electrico", "mango ergonomico antideslizante", "facil uso mayores"],
    "Guía de accesibilidad y ergonomía para adultos mayores."
  ),
  I(
    "cepillos-electricos",
    "temporizador-2-minutos-y-cuadrantes-30-segundos-como-usarlo",
    "temporizador 2 minutos cepillo electrico",
    "Cómo Aprovechar el Temporizador de 2 Minutos y Pausa de 30 s",
    "Cómo dividir las 4 arcadas (caras externas, internas y oclusales) siguiendo la pausa de 30 segundos (QuadPacer/Smartimer) sin dejar zonas sin limpiar.",
    ["Oral-B Pro 3 3500", "Philips Sonicare ProtectiveClean 4300"],
    ["quadpacer sonicare", "pausa 30 segundos oral b", "tiempo correcto cepillado", "dividir boca 4 cuadrantes"],
    "Guía práctica sobre el uso correcto del temporizador por cuadrantes."
  ),
  I(
    "cepillos-electricos",
    "cepillarse-antes-o-despues-de-desayunar-con-cepillo-electrico",
    "cepillarse antes o despues de desayunar",
    "¿Cepillarse Antes o Después de Desayunar con Cepillo Eléctrico?",
    "Efecto de los ácidos del café y zumos sobre el esmalte reblandecido y cuánto esperar (30 minutos) si prefieres cepillarte después del desayuno.",
    ["Philips Sonicare ProtectiveClean 4300"],
    ["cepillado despues cafe zumo", "erosion acida esmalte", "esperar 30 minutos cepillarse", "rutina manana cepillo electrico"],
    "Guía basada en odontología preventiva sobre erosión ácida y horarios."
  ),
  I(
    "cepillos-electricos",
    "por-que-hace-cosquillas-el-cepillo-sonico-y-como-adaptarse",
    "cepillo sonico hace cosquillas encias",
    "Por Qué Hace Cosquillas un Cepillo Sónico los Primeros Días",
    "Cómo usar la función EasyStart de Philips Sonicare y los niveles bajos de intensidad para superar en 7 días la sensación de cosquilleo de las 62.000 vibraciones.",
    ["Philips Sonicare ProtectiveClean 4300"],
    ["easystart philips sonicare", "adaptacion cepillo sonico", "cosquillas labio sonicare", "sensacion vibracion cepillo"],
    "Guía de adaptación práctica para nuevos usuarios de tecnología sónica."
  ),
  I(
    "cepillos-electricos",
    "es-malo-cepillarse-mas-de-3-veces-al-dia-con-electrico",
    "cuantas veces al dia usar cepillo electrico",
    "¿Es Malo Usar el Cepillo Eléctrico Más de 3 Veces al Día?",
    "Diferencia entre calidad de desorganización de biofilm (2 veces bien hechas al día) frente al sobrecepillado traumático que provoca recesión gingival.",
    ["Oral-B Sensitive Clean EB60"],
    ["frecuencia cepillado electrico", "sobrecepillado desgaste esmalte", "cepillarse 2 o 3 veces", "abrasion cervical cepillo"],
    "Guía preventiva contra el sobrecepillado con motor eléctrico."
  ),
  I(
    "cepillos-electricos",
    "que-hacer-si-se-cae-el-cepillo-electrico-al-suelo-revision",
    "se me cayo el cepillo electrico y falla",
    "Qué Revisar si se te Cae el Cepillo Eléctrico y Vibra Diferente",
    "Comprobaciones rápidas del eje descentrado, grietas en el cabezal y estanqueidad tras una caída fuerte sobre suelo de baldosa.",
    ["Oral-B CrossAction EB50", "Philips Sonicare C2 HX9024"],
    ["eje doblado cepillo electrico", "golpe cepillo electrico ruido", "cabezal agrietado", "comprobar mango caida"],
    "Guía de inspección mecánica tras caídas accidentales."
  ),

  // =========================================================================
  // CLUSTER 4: irrigadores-bucales-y-boquillas (57 total = 32 trans + 25 info | Day-1: 11 | Imgs: 4)
  // Subtypes: 2 top-ranking, 3 brand, 6 product-type, 14 single-product, 7 vs-comparison
  // =========================================================================
  T(
    "irrigadores-bucales-y-boquillas",
    "top-ranking",
    "mejores-irrigadores-bucales-sobremesa-portatiles",
    "mejores irrigadores bucales",
    "Mejores Irrigadores Bucales en Amazon: Sobremesa y Portátiles",
    "Ranking definitivo de los mejores irrigadores dentales (Waterpik WP-660, Oral-B OxyJet, Philips Power Flosser, Panasonic EW1211 y Bitvae C2) por PSI y depósito.",
    ["Waterpik Ultra Professional WP-660EU", "Oral-B OxyJet MD20", "Philips Sonicare Power Flosser 3000", "Waterpik Cordless Advanced WP-560", "Bitvae C2"],
    ["mejores irrigadores dentales amazon", "que irrigador bucal comprar", "comparativa irrigadores bucales", "waterpik vs oral b"],
    "Página pilar principal para la categoría de irrigadores bucales en Amazon.",
    true,
    "Clean modern white countertop water flosser with clear water tank and angled jet tip standing beside a sleek compact cordless irrigator on a light marble bathroom sink"
  ),
  T(
    "irrigadores-bucales-y-boquillas",
    "top-ranking",
    "mejores-irrigadores-bucales-portatiles-viaje",
    "mejores irrigadores bucales portatiles",
    "Mejores Irrigadores Bucales Portátiles e Inalámbricos de Viaje",
    "Comparamos los mejores irrigadores inalámbricos con batería USB y diseño compacto (Waterpik WP-560, Philips Power Flosser, Panasonic EW-DJ10, Xiaomi y Bitvae C2).",
    ["Waterpik Cordless Advanced WP-560", "Philips Power Flosser 3000 HX3826", "Panasonic EW1211W", "Xiaomi Oral Irrigator MEO701", "Bitvae C2"],
    ["irrigador dental inalambrico", "irrigador bucal para viaje", "irrigador portatil potente", "irrigador usb c"],
    "Ranking pilar específico de irrigadores portátiles e inalámbricos.",
    true,
    "Compact matte-white cordless portable water flosser with folded travel nozzle and soft waterproof pouch arranged neatly on a warm oak hotel bathroom vanity"
  ),
  T(
    "irrigadores-bucales-y-boquillas",
    "brand",
    "mejores-irrigadores-bucales-waterpik-guia-modelos",
    "mejores irrigadores bucales waterpik",
    "Mejores Irrigadores Waterpik: Guía de Modelos Sobremesa y Viaje",
    "Comparamos toda la gama Waterpik en Amazon (WP-660 Aquarius, WP-100 Ultra, WP-300 Traveler, WP-560 Cordless Advanced y WP-450) con sus boquillas compatibles.",
    ["Waterpik WP-660EU Aquarius", "Waterpik WP-100 Ultra", "Waterpik WP-560 Cordless Advanced", "Waterpik WP-450", "Waterpik Traveler WP-300"],
    ["que waterpik comprar", "comparativa modelos waterpik", "waterpik sobremesa vs inalambrico", "boquillas waterpik"],
    "Guía comercial de toda la marca Waterpik.",
    false,
    null,
    true
  ),
  T(
    "irrigadores-bucales-y-boquillas",
    "brand",
    "mejores-irrigadores-oral-b-oxyjet-waterjet-aquacare",
    "mejores irrigadores bucales oral b",
    "Mejores Irrigadores Oral-B: OxyJet, WaterJet y AquaCare",
    "Analizamos la gama de irrigadores Oral-B (OxyJet MD20, WaterJet MD16, AquaCare 4 y AquaCare 6 Pro-Expert) y los centros dentales con cepillo eléctrico.",
    ["Oral-B OxyJet MD20", "Oral-B AquaCare 6 Pro-Expert", "Oral-B AquaCare 4", "Oral-B WaterJet MD16"],
    ["oral b oxyjet vs aquacare", "tecnologia microburbujas oral b", "irrigador oral b portatil", "boquillas ed17 ed15"],
    "Guía comercial completa de irrigadores marca Oral-B."
  ),
  T(
    "irrigadores-bucales-y-boquillas",
    "brand",
    "mejores-irrigadores-panasonic-cecotec-bitvae",
    "mejores irrigadores panasonic cecotec bitvae",
    "Mejores Irrigadores Panasonic, Cecotec Bamba y Bitvae en Amazon",
    "Comparamos alternativas líderes fuera de Waterpik: Panasonic ultrasónico EW1511 y EW1211W, Cecotec Bamba ToothCare 1200 Jet Pro con UV y Bitvae C2.",
    ["Panasonic EW1211W", "Panasonic EW1511 Ultrasónico", "Cecotec Bamba ToothCare 1200 Jet Pro", "Bitvae C2"],
    ["irrigador panasonic opiniones", "cecotec bamba 1200 jet pro", "bitvae c2 irrigador", "alternativas waterpik"],
    "Guía comercial de las marcas Panasonic, Cecotec y Bitvae."
  ),
  T(
    "irrigadores-bucales-y-boquillas",
    "product-type",
    "mejores-boquillas-recambio-waterpik-jt100-od100-ps100",
    "boquillas recambio waterpik",
    "Mejores Boquillas de Recambio Waterpik (JT-100E, OD-100E, PS-100E)",
    "Guía de compra de boquillas originales y compatibles Waterpik en Amazon: clásicas JT-100E, ortodoncia OD-100E, implantes PS-100E y periodontales PP-100E.",
    ["Waterpik JT-100E Clásicas", "Waterpik OD-100E Ortodoncia", "Waterpik PS-100E Plaque Seeker", "Waterpik PP-100E Pik Pocket"],
    ["recambios waterpik amazon", "puntas waterpik compatibles", "boquillas ortodoncia waterpik", "cabezales irrigador waterpik"],
    "Guía de compra de boquillas de recambio para irrigadores Waterpik.",
    true,
    "Organized macro layout of six specialized dental water flosser replacement tips—standard jet, orthodontic brush tip, periodontal soft rubber tip, and tongue spoon—on clean white porcelain"
  ),
  T(
    "irrigadores-bucales-y-boquillas",
    "product-type",
    "mejores-irrigadores-bucales-sobremesa-deposito-familiar",
    "mejores irrigadores bucales de sobremesa",
    "Mejores Irrigadores Bucales de Sobremesa con Gran Depósito",
    "Comparamos los irrigadores fijos con depósito de 600 ml a 1.000 ml y 10 niveles de presión (Waterpik WP-660, WP-100, Oral-B OxyJet y Cecotec 1200 Jet Pro).",
    ["Waterpik WP-660EU", "Waterpik WP-100", "Oral-B OxyJet MD20", "Cecotec Bamba ToothCare 1200 Jet Pro"],
    ["irrigador sobremesa potente", "irrigador familiar varias boquillas", "irrigador 10 niveles presion", "deposito 650 ml irrigador"],
    "Selección comercial de irrigadores de sobremesa de alta capacidad."
  ),
  T(
    "irrigadores-bucales-y-boquillas",
    "product-type",
    "mejores-centros-dentales-cepillo-electrico-e-irrigador",
    "mejores centros dentales cepillo e irrigador",
    "Mejores Centros Dentales (Cepillo Eléctrico + Irrigador 2 en 1)",
    "Analizamos las estaciones completas de higiene oral (Oral-B Pro 2000/3 + OxyJet, Smart 5000 + OxyJet y Waterpik Sonic-Fusion 2.0) para ahorrar espacio.",
    ["Oral-B Centro Dental Pro 3 + OxyJet", "Oral-B Smart 5000 + OxyJet", "Waterpik Sonic-Fusion 2.0", "Waterpik Complete Care 9.0"],
    ["estacion dental oral b", "irrigador con cepillo electrico", "waterpik complete care", "centro salud bucal amazon"],
    "Guía comercial de estaciones combinadas de cepillo e irrigador."
  ),
  T(
    "irrigadores-bucales-y-boquillas",
    "product-type",
    "mejores-irrigadores-bucales-ortodoncia-brackets-implantes",
    "mejores irrigadores bucales brackets implantes",
    "Mejores Irrigadores Bucales para Brackets, Ortodoncia e Implantes",
    "Elegimos los irrigadores más eficaces con boquilla ortodóntica y Plaque Seeker para limpiar alrededor de brackets, retenedores fijos e implantes dentales.",
    ["Waterpik WP-660EU", "Oral-B OxyJet MD20", "Philips Power Flosser 3000", "Waterpik Cordless Advanced WP-560"],
    ["irrigador para brackets", "irrigador implantes dentales", "boquilla ortodontica irrigador", "limpiar ortodoncia agua"],
    "Selección comercial por necesidad clínica de ortodoncia e implantes."
  ),
  T(
    "irrigadores-bucales-y-boquillas",
    "product-type",
    "mejores-irrigadores-bucales-baratos-menos-35-euros",
    "mejores irrigadores bucales baratos",
    "Mejores Irrigadores Bucales Baratos por Menos de 35 €/$ Reales",
    "Probamos los irrigadores económicos más vendidos en Amazon (Bitvae C2, Coslus F5020E y Xiaomi MEO701) para ver cuáles ofrecen presión estable y boquillas duraderas.",
    ["Bitvae C2", "Coslus F5020E", "Xiaomi Electric Oral Irrigator MEO701", "Bitvae C5"],
    ["irrigador bucal economico bueno", "irrigador barato amazon opiniones", "coslus vs bitvae", "irrigador menos 30 euros"],
    "Selección comercial de irrigadores económicos de alta valoración."
  ),
  T(
    "irrigadores-bucales-y-boquillas",
    "product-type",
    "mejores-boquillas-recambio-oral-b-oxyjet-panasonic-philips",
    "boquillas recambio oral b oxyjet philips panasonic",
    "Boquillas de Recambio Oral-B OxyJet (ED17), Philips y Panasonic",
    "Guía de compra de boquillas originales y compatibles para Oral-B OxyJet ED17, WaterJet ED15, Philips Quad Stream F3 (HX3062) y Panasonic WEW0950/WEW0983.",
    ["Oral-B Boquillas OxyJet ED17", "Oral-B Boquillas WaterJet ED15", "Philips Quad Stream F3 HX3062", "Panasonic WEW0950/WEW0983"],
    ["recambios oral b oxyjet", "boquillas aquacare ed17", "quad stream f3 recambios", "boquillas panasonic ew1211"],
    "Guía comercial de boquillas de recambio para Oral-B, Philips y Panasonic."
  ),
  T(
    "irrigadores-bucales-y-boquillas",
    "single-product",
    "waterpik-ultra-professional-wp-660-aquarius-analisis",
    "waterpik wp 660 aquarius",
    "Waterpik Ultra Professional WP-660EU / Aquarius: Análisis Real",
    "Análisis profundo del irrigador #1 en Amazon: Waterpik WP-660 (10–100 PSI, depósito 650 ml, 7 boquillas, modo masaje), pros, contras y mantenimiento.",
    ["Waterpik Ultra Professional WP-660EU", "Waterpik WP-100 Ultra", "Oral-B OxyJet MD20"],
    ["opiniones waterpik wp 660", "waterpik aquarius wp660", "presion psi wp 660", "boquillas incluidas wp 660"],
    "Review individual del irrigador de sobremesa insignia Waterpik WP-660.",
    true,
    "Crisp editorial photograph of a countertop dental water flosser with translucent blue-tinted 650ml water reservoir, rotary pressure dial, and coiled hose beside a white bathroom basin"
  ),
  T(
    "irrigadores-bucales-y-boquillas",
    "single-product",
    "waterpik-ultra-wp-100-analisis-opiniones",
    "waterpik ultra wp 100",
    "Waterpik Ultra WP-100: Análisis del Clásico de Sobremesa",
    "Revisamos el veterano Waterpik WP-100 Ultra: depósito de 600 ml, 10 presiones, repuestos de manguera fáciles y en qué se queda detrás del WP-660.",
    ["Waterpik WP-100 Ultra", "Waterpik WP-660EU", "Oral-B OxyJet MD20"],
    ["opiniones waterpik wp 100", "wp 100 vs wp 660", "manguera repuesto wp 100", "irrigador waterpik clasico"],
    "Review individual de Waterpik Ultra WP-100."
  ),
  T(
    "irrigadores-bucales-y-boquillas",
    "single-product",
    "waterpik-traveler-nano-wp-300-analisis",
    "waterpik traveler wp 300",
    "Waterpik Traveler WP-300: Análisis del Sobremesa Compacto",
    "Evaluamos el Waterpik Traveler WP-300 (y Nano): voltaje universal 100-240V, depósito invertible de 450 ml, estuche de viaje y 3 niveles de presión.",
    ["Waterpik Traveler WP-300", "Waterpik Cordless Advanced WP-560", "Waterpik WP-660EU"],
    ["opiniones waterpik wp 300", "waterpik viaje enchufe", "irrigador sobremesa pequeno", "waterpik nano"],
    "Review individual de Waterpik Traveler WP-300."
  ),
  T(
    "irrigadores-bucales-y-boquillas",
    "single-product",
    "waterpik-cordless-advanced-wp-560-wp-580-analisis",
    "waterpik cordless advanced wp 560",
    "Waterpik Cordless Advanced (WP-560 / WP-580): Análisis Real",
    "Analizamos el irrigador portátil más vendido de Waterpik: carga magnética rápida 4 h, 3 presiones hasta 75 PSI, uso bajo la ducha y 4 boquillas.",
    ["Waterpik Cordless Advanced WP-560", "Philips Power Flosser 3000 HX3826", "Waterpik Cordless Plus WP-450"],
    ["opiniones waterpik wp 560", "wp 580 vs wp 560", "cargador magnetico waterpik", "irrigador portatil ducha"],
    "Review individual de Waterpik Cordless Advanced WP-560 / WP-580."
  ),
  T(
    "irrigadores-bucales-y-boquillas",
    "single-product",
    "waterpik-cordless-plus-wp-450-pearl-wf-13-analisis",
    "waterpik cordless plus wp 450 pearl",
    "Waterpik Cordless Plus (WP-450) y Pearl (WF-13): Análisis",
    "Comparamos el económico Waterpik WP-450 / Cordless Pearl WF-13 con 2 niveles de presión frente al Cordless Advanced WP-560 en potencia y batería.",
    ["Waterpik Cordless Plus WP-450", "Waterpik Cordless Pearl WF-13", "Waterpik Cordless Advanced WP-560"],
    ["opiniones waterpik wp 450", "waterpik cordless pearl wf13", "wp 450 vs wp 560", "irrigador waterpik barato"],
    "Review individual de Waterpik Cordless Plus WP-450 / Pearl WF-13."
  ),
  T(
    "irrigadores-bucales-y-boquillas",
    "single-product",
    "waterpik-sonic-fusion-2-0-analisis-opiniones",
    "waterpik sonic fusion 2.0",
    "Waterpik Sonic-Fusion 2.0: Análisis del Cepillo + Irrigador 2 en 1",
    "¿Funciona bien cepillarse e irrigarse a la vez? Analizamos Waterpik Sonic-Fusion 2.0, sus cabezales SFRB y pros/contras frente a aparatos separados.",
    ["Waterpik Sonic-Fusion 2.0", "Waterpik WP-660EU", "Oral-B Centro Dental OxyJet"],
    ["opiniones sonic fusion 2.0", "recambios waterpik sonic fusion", "cepillo con irrigador integrado", "sfrb cabezales"],
    "Review individual de Waterpik Sonic-Fusion 2.0."
  ),
  T(
    "irrigadores-bucales-y-boquillas",
    "single-product",
    "oral-b-oxyjet-md20-irrigador-microburbujas-analisis",
    "oral b oxyjet md20",
    "Oral-B OxyJet MD20: Análisis del Irrigador de Microburbujas",
    "Evaluamos el Oral-B OxyJet MD20 de sobremesa: mezcla de aire purificado y agua, chorro rotatorio vs monochorro, 5 niveles y boquillas ED17.",
    ["Oral-B OxyJet MD20", "Waterpik WP-660EU", "Oral-B AquaCare 6"],
    ["opiniones oral b oxyjet md20", "microburbujas oral b", "boquillas ed17 oxyjet", "oxyjet para encias sensibles"],
    "Review individual de Oral-B OxyJet MD20.",
    false,
    null,
    true
  ),
  T(
    "irrigadores-bucales-y-boquillas",
    "single-product",
    "oral-b-aquacare-6-pro-expert-analisis-opiniones",
    "oral b aquacare 6 pro expert",
    "Oral-B AquaCare 6 Pro-Expert: Análisis del Portátil OxyJet",
    "Analizamos el irrigador inalámbrico Oral-B AquaCare 6 con modo bajo demanda, 3 intensidades, 2 chorros y tecnología OxyJet frente a Panasonic y Waterpik.",
    ["Oral-B AquaCare 6 Pro-Expert", "Oral-B AquaCare 4", "Waterpik Cordless Advanced WP-560"],
    ["opiniones aquacare 6", "aquacare 4 vs aquacare 6", "boquillas aquacare", "irrigador portatil oral b"],
    "Review individual de Oral-B AquaCare 6 Pro-Expert."
  ),
  T(
    "irrigadores-bucales-y-boquillas",
    "single-product",
    "centro-dental-oral-b-pro-2000-pro-3-oxyjet-analisis",
    "centro dental oral b oxyjet",
    "Centro Dental Oral-B Pro + OxyJet: Análisis Estación Completa",
    "Revisamos la estación familiar Oral-B que integra cepillo rotatorio 3D e irrigador OxyJet en un único enchufe: ventajas reales, espacio y recambios.",
    ["Oral-B Centro Dental Pro + OxyJet", "Oral-B OxyJet MD20", "Oral-B Pro 3 3500"],
    ["estacion dental oral b opiniones", "oral b pro 2000 oxyjet", "oral b smart 5000 oxyjet", "cepillo e irrigador oral b"],
    "Review individual del Centro Dental Oral-B Pro + OxyJet."
  ),
  T(
    "irrigadores-bucales-y-boquillas",
    "single-product",
    "philips-sonicare-power-flosser-3000-hx3826-analisis",
    "philips sonicare power flosser 3000",
    "Philips Sonicare Power Flosser 3000 (HX3826): Análisis Quad Stream",
    "Probamos la innovadora boquilla en X Quad Stream del Philips Power Flosser 3000 Cordless: depósito de 250 ml, carga USB-C y eficacia en encías sensibles.",
    ["Philips Power Flosser 3000 HX3826", "Waterpik Cordless Advanced WP-560", "Philips Quad Stream F3 HX3062"],
    ["hx3826 opiniones", "boquilla quad stream en x", "irrigador philips sonicare", "power flosser 3000 cordless"],
    "Review individual de Philips Sonicare Power Flosser 3000."
  ),
  T(
    "irrigadores-bucales-y-boquillas",
    "single-product",
    "panasonic-ew1211w-irrigador-portatil-analisis",
    "panasonic ew1211w irrigador",
    "Panasonic EW1211W: Análisis del Irrigador Portátil Aire + Agua",
    "Evaluamos el icónico Panasonic EW1211W con base inductiva sin cables expuestos, 3 modos (Jet, Regular Air-in, Soft Air-in) y boquillas WEW0950.",
    ["Panasonic EW1211W", "Panasonic EW1511", "Oral-B AquaCare 6"],
    ["opiniones panasonic ew1211", "ew1211w boquillas wew0950", "irrigador panasonic portatil", "panasonic aire y agua"],
    "Review individual de Panasonic EW1211W."
  ),
  T(
    "irrigadores-bucales-y-boquillas",
    "single-product",
    "panasonic-ew1511-ew1611-irrigador-ultrasonico-analisis",
    "panasonic ew1511 ew1611 ultrasonico",
    "Panasonic EW1511 y EW1611: Análisis de Tecnología Ultrasónica",
    "Cómo funcionan las microburbujas por cavitación ultrasónica en Panasonic EW1511 portátil y EW1611 de sobremesa, recambios WEW0983 y duelo con Waterpik.",
    ["Panasonic EW1511 Ultrasónico", "Panasonic EW1611 Sobremesa", "Waterpik WP-660EU"],
    ["opiniones panasonic ew1511", "boquillas ultrasonicas wew0983", "irrigador ultrasonico panasonic", "ew1611 opiniones"],
    "Review individual de los irrigadores ultrasónicos Panasonic EW1511/EW1611."
  ),
  T(
    "irrigadores-bucales-y-boquillas",
    "single-product",
    "xiaomi-mijia-electric-oral-irrigator-meo701-f300-analisis",
    "xiaomi electric oral irrigator meo701 f300",
    "Xiaomi Electric Oral Irrigator (MEO701 / F300): Análisis Real",
    "Revisamos el irrigador portátil de Xiaomi (MEO701 y nuevo F300): 140 PSI estables con chip de presión constante, depósito de 200–240 ml, USB-C y 4 boquillas.",
    ["Xiaomi Oral Irrigator MEO701", "Xiaomi F300", "Bitvae C2"],
    ["opiniones irrigador xiaomi", "xiaomi f300 irrigador", "boquillas repuesto xiaomi irrigador", "meo701 analisis"],
    "Review individual de Xiaomi Electric Oral Irrigator MEO701 / F300."
  ),
  T(
    "irrigadores-bucales-y-boquillas",
    "single-product",
    "bitvae-c2-coslus-f5020e-irrigadores-portatiles-analisis",
    "bitvae c2 coslus f5020e irrigador",
    "Bitvae C2 y Coslus F5020E: Análisis de los Portátiles 300 ml",
    "Evaluamos los dos irrigadores inalámbricos superventas de Amazon (Bitvae C2 y Coslus F5020E): depósito de 300 ml, 40 días de batería y 5–6 boquillas incluidas.",
    ["Bitvae C2 Irrigador", "Coslus F5020E", "Xiaomi Oral Irrigator MEO701"],
    ["opiniones bitvae c2", "opiniones coslus f5020e", "irrigador 300 ml portatil", "boquillas bitvae c2"],
    "Review individual enfocada en los portátiles económicos de 300 ml Bitvae C2 y Coslus F5020E."
  ),
  T(
    "irrigadores-bucales-y-boquillas",
    "vs-comparison",
    "waterpik-wp-660-vs-oral-b-oxyjet-md20",
    "waterpik wp 660 vs oral b oxyjet",
    "Waterpik WP-660 vs Oral-B OxyJet MD20: Potencia vs Suavidad",
    "Comparamos los dos reyes de sobremesa en Amazon: chorro pulsátil clínico hasta 100 PSI de Waterpik frente a microburbujas suaves de Oral-B OxyJet.",
    ["Waterpik WP-660EU", "Oral-B OxyJet MD20", "Waterpik WP-100"],
    ["oxyjet o waterpik", "cual irrigador limpia mejor", "presion waterpik vs oral b", "comparativa irrigadores sobremesa"],
    "Duelo directo estrella entre Waterpik WP-660 y Oral-B OxyJet MD20.",
    false,
    null,
    true
  ),
  T(
    "irrigadores-bucales-y-boquillas",
    "vs-comparison",
    "waterpik-wp-660-aquarius-vs-wp-100-ultra",
    "waterpik wp 660 vs wp 100",
    "Waterpik WP-660 Aquarius vs WP-100 Ultra: ¿Compensa la Diferencia?",
    "Desglosamos las 5 diferencias clave entre Waterpik WP-660 y WP-100 (modo masaje, interruptor en mango, temporizador, depósito y boquillas) para decidir bien.",
    ["Waterpik WP-660EU", "Waterpik WP-100 Ultra", "Waterpik Traveler WP-300"],
    ["diferencia wp660 y wp100", "wp 100 o wp 660", "aquarius vs ultra waterpik", "comparativa waterpik sobremesa"],
    "Comparativa directa Waterpik WP-660 vs WP-100."
  ),
  T(
    "irrigadores-bucales-y-boquillas",
    "vs-comparison",
    "irrigador-sobremesa-vs-portatil-inalambrico",
    "irrigador sobremesa vs portatil",
    "Irrigador Bucal de Sobremesa vs Portátil: Presión, Depósito y Uso",
    "Comparamos con datos reales (PSI, segundos de autonomía por llenado, ruido y espacio en lavabo) si te conviene un sobremesa o un portátil inalámbrico.",
    ["Waterpik WP-660EU", "Waterpik Cordless Advanced WP-560", "Bitvae C2"],
    ["diferencia irrigador fijo y portatil", "tiene menos fuerza irrigador portatil", "irrigador bano pequeno", "cual elegir irrigador"],
    "Comparativa cara a cara entre formato sobremesa y formato inalámbrico."
  ),
  T(
    "irrigadores-bucales-y-boquillas",
    "vs-comparison",
    "waterpik-cordless-advanced-wp-560-vs-philips-power-flosser-3000",
    "waterpik wp 560 vs philips power flosser 3000",
    "Waterpik WP-560 vs Philips Power Flosser 3000: Duelo Portátil",
    "Enfrentamos a los dos portátiles premium de Amazon: chorro clásico Waterpik frente a boquilla en X Quad Stream, depósito, ruido y carga magnética vs USB-C.",
    ["Waterpik Cordless Advanced WP-560", "Philips Power Flosser 3000 HX3826", "Panasonic EW1211W"],
    ["wp 560 o philips hx3826", "mejor irrigador portatil gama alta", "quad stream vs waterpik", "comparativa portatiles"],
    "Duelo directo entre Waterpik WP-560 y Philips Power Flosser 3000."
  ),
  T(
    "irrigadores-bucales-y-boquillas",
    "vs-comparison",
    "oral-b-aquacare-6-vs-panasonic-ew1211w",
    "oral b aquacare 6 vs panasonic ew1211",
    "Oral-B AquaCare 6 vs Panasonic EW1211W: Microburbujas Portátiles",
    "Comparamos dos irrigadores portátiles con tecnología de aire y agua: AquaCare 6 y Panasonic EW1211W en suavidad para encías, autonomía y recambios.",
    ["Oral-B AquaCare 6 Pro-Expert", "Panasonic EW1211W", "Oral-B AquaCare 4"],
    ["aquacare o panasonic ew1211", "irrigador portatil encias sensibles", "comparativa aire agua irrigador", "boquillas ed17 vs wew0950"],
    "Duelo directo Oral-B AquaCare 6 vs Panasonic EW1211W."
  ),
  T(
    "irrigadores-bucales-y-boquillas",
    "vs-comparison",
    "boquillas-oral-b-oxyjet-ed17-vs-waterjet-ed15",
    "boquillas oral b oxyjet vs waterjet",
    "Boquillas Oral-B OxyJet (ED17) vs WaterJet (ED15): Compatibilidad",
    "Aclaramos si las boquillas ED17 y ED15 son intercambiables entre OxyJet, WaterJet y AquaCare y en qué cambia el efecto de microburbujas de su turbina.",
    ["Oral-B Boquillas OxyJet ED17", "Oral-B Boquillas WaterJet ED15", "Oral-B OxyJet MD20"],
    ["ed17 vs ed15", "compatibilidad boquillas oral b", "diferencia oxyjet y waterjet", "recambios irrigador oral b"],
    "Comparativa técnica de boquillas Oral-B ED17 vs ED15."
  ),
  T(
    "irrigadores-bucales-y-boquillas",
    "vs-comparison",
    "cecotec-bamba-toothcare-1200-jet-pro-vs-waterpik-wp-660",
    "cecotec bamba 1200 jet pro vs waterpik wp 660",
    "Cecotec Bamba 1200 Jet Pro vs Waterpik WP-660: Comparativa Real",
    "Enfrentamos el superventas español Cecotec 1200 Jet Pro (con luz UV y 1.000 ml) frente al referente clínico Waterpik WP-660 en presión, durabilidad y repuestos.",
    ["Cecotec Bamba ToothCare 1200 Jet Pro", "Waterpik WP-660EU", "Waterpik WP-100"],
    ["cecotec o waterpik", "irrigador con luz uv merece la pena", "1200 jet pro opiniones", "comparativa sobremesa amazon"],
    "Duelo directo Cecotec Bamba 1200 Jet Pro vs Waterpik WP-660."
  ),
  // Informational Cluster 4 (25 items; 4 Day-1)
  I(
    "irrigadores-bucales-y-boquillas",
    "para-que-sirve-cada-boquilla-del-irrigador-bucal",
    "para que sirve cada boquilla del irrigador bucal",
    "Para Qué Sirve Cada Boquilla del Irrigador Bucal: Guía Visual",
    "Explicación clara de las 6 puntas habituales (clásica, ortodóntica, Plaque Seeker, Pik Pocket periodontal, cepillo y raspador lingual) y a qué presión usarlas.",
    ["Waterpik JT-100E / OD-100E / PS-100E"],
    ["tipos boquillas irrigador waterpik", "como usar punta pik pocket", "boquilla plaque seeker implantes", "boquilla lengua irrigador"],
    "Guía educativa completa sobre los tipos de boquillas de irrigación.",
    true
  ),
  I(
    "irrigadores-bucales-y-boquillas",
    "tabla-compatibilidad-boquillas-waterpik-por-modelo",
    "compatibilidad boquillas waterpik modelos",
    "Tabla de Compatibilidad de Boquillas Waterpik por Modelo",
    "Comprueba qué modelos Waterpik comparten boquillas serie 100E (WP-660, WP-100, WP-560, WP-450, WP-300) y las excepciones de Sonic-Fusion y Sidekick.",
    ["Waterpik JT-100E Clásicas", "Waterpik OD-100E Ortodoncia"],
    ["que boquillas sirven para waterpik wp 660", "boquillas compatibles wp 560", "recambios waterpik universales", "compatibilidad puntas waterpik"],
    "Tabla maestra de compatibilidad de boquillas Waterpik.",
    true
  ),
  I(
    "irrigadores-bucales-y-boquillas",
    "como-descalcificar-y-limpiar-irrigador-bucal-vinagre",
    "como limpiar y descalcificar irrigador bucal",
    "Cómo Descalcificar y Limpiar tu Irrigador Bucal con Vinagre Blanco",
    "Protocolo mensual exacto con agua tibia y vinagre blanco (proporción segura) para disolver cal interna, eliminar moho del depósito y recuperar la presión.",
    ["Waterpik WP-660EU"],
    ["quitar cal waterpik", "limpiar deposito irrigador moho", "mantenimiento irrigador bucal", "vinagre en irrigador dental"],
    "Manual paso a paso de descalcificación y mantenimiento interno.",
    true
  ),
  I(
    "irrigadores-bucales-y-boquillas",
    "irrigador-bucal-antes-o-despues-de-cepillarse-los-dientes",
    "irrigador bucal antes o despues del cepillado",
    "¿Usar el Irrigador Bucal Antes o Después de Cepillarse los Dientes?",
    "Por qué usar el irrigador ANTES del cepillado nocturno evita arrastrar el flúor de la pasta dentífrica y deja los espacios abiertos para que el flúor actúe.",
    ["Waterpik WP-660EU", "Oral-B Pro 3 3500"],
    ["orden rutina higiene dental", "irrigador arrastra fluor pasta", "cuando usar waterpik", "antes o despues hilo dental"],
    "Guía clínica sobre el orden óptimo entre irrigador y cepillo eléctrico.",
    true
  ),
  I(
    "irrigadores-bucales-y-boquillas",
    "irrigador-bucal-sustituye-al-hilo-dental-evidencia",
    "el irrigador sustituye al hilo dental",
    "¿El Irrigador Bucal Sustituye al Hilo Dental o Interdentales?",
    "Lo que hace mejor el irrigador (bolsas periodontales, brackets e implantes) y por qué el roce mecánico del hilo o interdental sigue siendo necesario.",
    ["Waterpik WP-660EU", "TePe Interdental Pack Surtido"],
    ["hilo dental o irrigador", "diferencia seda dental y waterpik", "biofilm interdental", "rutina completa dentista"],
    "Guía clínica comparativa entre irrigación, hilo y cepillos interdentales."
  ),
  I(
    "irrigadores-bucales-y-boquillas",
    "se-puede-echar-enjuague-bucal-en-el-irrigador-dental",
    "echar enjuague bucal en irrigador",
    "¿Se Puede Echar Colutorio o Enjuague Bucal en el Irrigador?",
    "Qué proporción máxima toleran las juntas de goma, qué colutorios sin alcohol son seguros, por qué nunca usar aceites esenciales y el enjuague posterior obligatorio.",
    ["Waterpik WP-660EU"],
    ["colutorio en waterpik", "clorhexidina en irrigador", "agua oxigenada en irrigador", "danar bomba irrigador"],
    "Guía técnica sobre el uso de líquidos distintos del agua en irrigadores."
  ),
  I(
    "irrigadores-bucales-y-boquillas",
    "que-nivel-de-presion-psi-usar-en-el-irrigador-bucal",
    "que presion usar en el irrigador bucal",
    "Qué Nivel de Presión (PSI) Usar en tu Irrigador según tus Encías",
    "Tabla orientativa de PSI y diales (1 a 10) para principiantes, encías sangrantes, implantes, ortodoncia y usuarios experimentados sin lastimar la papila.",
    ["Waterpik WP-660EU"],
    ["psi irrigador bucal recomendado", "presion adecuada waterpik", "niveles 1 a 10 irrigador", "demasiada presion irrigador"],
    "Guía de calibración segura de presión en irrigadores bucales."
  ),
  I(
    "irrigadores-bucales-y-boquillas",
    "como-usar-irrigador-bucal-sin-salpicar-el-espejo",
    "como usar irrigador bucal sin mojar todo",
    "Cómo Usar el Irrigador Bucal Sin Salpicar el Espejo ni el Baño",
    "Truco de inclinación sobre el lavabo, postura de labios semicerrados, encendido solo dentro de la boca y ángulo de 90° respecto a la línea de la encía.",
    ["Waterpik Cordless Advanced WP-560"],
    ["tecnica usar waterpik", "evitar salpicaduras irrigador", "como apuntar boquilla irrigador", "guia principiantes irrigador"],
    "Tutorial práctico para dominar la técnica del irrigador sin mojar el baño."
  ),
  I(
    "irrigadores-bucales-y-boquillas",
    "cada-cuanto-cambiar-boquillas-irrigador-bucal",
    "cada cuanto cambiar boquillas irrigador",
    "Cada Cuántos Meses Hay Que Cambiar las Boquillas del Irrigador",
    "Diferencia de vida útil entre puntas clásicas de plástico (6 meses) y boquillas con cerdas como OD-100E y Plaque Seeker (3 meses), más señales de obstrucción.",
    ["Waterpik JT-100E Clásicas", "Waterpik OD-100E Ortodoncia"],
    ["duracion boquillas waterpik", "cuando renovar puntas irrigador", "cambio boquilla ortodontica", "higiene puntas irrigador"],
    "Guía de renovación periódica de boquillas de irrigación."
  ),
  I(
    "irrigadores-bucales-y-boquillas",
    "por-que-mi-irrigador-enciende-pero-no-saca-agua-solucion",
    "irrigador bucal no saca agua solucion",
    "Mi Irrigador Suena Pero No Saca Agua: 5 Causas y Soluciones",
    "Cómo purgar el aire atrapado en la bomba, desatascar la válvula naranja del depósito, comprobar la manguera y descalcificar una boquilla bloqueada.",
    ["Kit Repuesto Manguera Waterpik WP-100/WP-660"],
    ["waterpik no echa agua", "purgar bomba irrigador", "valvula deposito waterpik atascada", "irrigador pierde presion"],
    "Guía de solución de averías frecuentes en irrigadores de sobremesa y portátiles."
  ),
  I(
    "irrigadores-bucales-y-boquillas",
    "agua-fria-o-tibia-en-el-irrigador-bucal-sensibilidad",
    "agua tibia o fria en irrigador bucal",
    "¿Agua Fría o Tibia en el Irrigador Bucal? Temperatura Ideal",
    "Por qué el agua templada (~35 °C) elimina los calambres de sensibilidad dental al irrigar y por qué el agua muy caliente deforma válvulas y juntas.",
    ["Waterpik WP-660EU"],
    ["temperatura agua waterpik", "duele dientes agua fria irrigador", "agua caliente estropea irrigador", "sensibilidad dental irrigador"],
    "Recomendación técnica de temperatura del agua en irrigación."
  ),
  I(
    "irrigadores-bucales-y-boquillas",
    "como-usar-irrigador-bucal-para-quitar-tonsilitos-amigdalas",
    "irrigador bucal para caseum tonsilolitos seguro",
    "¿Es Seguro Usar un Irrigador Bucal para Caseum o Tonsilolitos?",
    "Advertencias clínicas importantes: por qué un chorro dental normal puede lesionar el tejido amigdalino y qué precauciones o consulta ORL corresponden.",
    ["Oral-B OxyJet MD20"],
    ["tonsilolitos irrigador presion", "bolitas blancas garganta irrigador", "riesgo chorro amigdalas", "mal aliento caseum"],
    "Guía de seguridad médica preventiva sobre el uso fuera de indicación en amígdalas."
  ),
  I(
    "irrigadores-bucales-y-boquillas",
    "irrigador-bucal-para-periodontitis-y-bolsas-periodontales",
    "irrigador bucal para periodontitis",
    "Irrigador Bucal en Periodontitis: Cómo Usar la Boquilla Pik Pocket",
    "Indicaciones clave en mantenimiento periodontal: por qué la punta de goma Pik Pocket solo debe usarse en presión mínima (1–2) y nunca sustituye el curetaje.",
    ["Waterpik PP-100E Pik Pocket", "Waterpik WP-660EU"],
    ["bolsas periodontales irrigador", "piorrea irrigador bucal", "como usar pik pocket", "mantenimiento periodoncista"],
    "Guía informativa sobre irrigación subgingival en enfermedad periodontal."
  ),
  I(
    "irrigadores-bucales-y-boquillas",
    "irrigador-bucal-para-sarro-duro-lo-quita-realmente",
    "el irrigador bucal quita el sarro",
    "¿El Irrigador Bucal Quita el Sarro Duro o Solo la Placa Blanda?",
    "Aclaramos el mito más extendido: el irrigador elimina placa blanda y restos para evitar que se mineralicen, pero el cálculo dental duro solo sale en clínica.",
    ["Waterpik WP-660EU"],
    ["quitar sarro en casa irrigador", "placa bacteriana vs sarro", "calculo dental limpieza", "prevenir sarro con irrigador"],
    "Aclaración basada en evidencia sobre sarro mineralizado frente a placa."
  ),
  I(
    "irrigadores-bucales-y-boquillas",
    "como-desinfectar-boquillas-irrigador-y-guardarlas-sin-moho",
    "como desinfectar boquillas irrigador",
    "Cómo Desinfectar las Boquillas del Irrigador y Evitar Moho",
    "Limpieza semanal con peróxido de hidrógeno al 3% o vinagre diluido, vaciado del tubo interno y secado al aire para evitar manchas negras en la boquilla.",
    ["Waterpik JT-100E Clásicas"],
    ["moho negro boquilla waterpik", "limpiar puntas irrigador", "desinfeccion boquillas agua", "guardar boquillas bano"],
    "Protocolo higiénico de limpieza semanal de boquillas."
  ),
  I(
    "irrigadores-bucales-y-boquillas",
    "como-usar-irrigador-bucal-con-puentes-dentales-y-coronas",
    "irrigador bucal para puentes dentales",
    "Cómo Limpiar Debajo de un Puente Dental Fijo con Irrigador",
    "Cómo dirigir el chorro con boquilla Plaque Seeker bajo el póntico de un puente fijo para eliminar restos que causan mal aliento e inflamación gingival.",
    ["Waterpik PS-100E Plaque Seeker"],
    ["limpiar debajo puente dental", "higiene coronas fijas irrigador", "superfloss e irrigador", "mal olor puente dental"],
    "Guía práctica de limpieza bajo puentes fijos con irrigador."
  ),
  I(
    "irrigadores-bucales-y-boquillas",
    "agua-del-grifo-o-agua-filtrada-en-el-irrigador-bucal",
    "agua filtrada o grifo en irrigador",
    "¿Agua del Grifo o Agua Filtrada/Destilada en tu Irrigador Bucal?",
    "Cómo influye la dureza calcárea del agua (especialmente en costas mediterráneas o zonas de agua dura) en la obstrucción de la bomba y válvulas.",
    ["Waterpik WP-660EU"],
    ["cal agua dura irrigador", "agua destilada en waterpik", "alargar vida bomba irrigador", "mantenimiento agua dura"],
    "Guía técnica sobre dureza del agua y durabilidad de la bomba."
  ),
  I(
    "irrigadores-bucales-y-boquillas",
    "por-que-pierde-agua-el-deposito-del-irrigador-por-abajo",
    "irrigador waterpik pierde agua por abajo",
    "Por Qué Pierde Agua el Depósito del Irrigador por la Base",
    "Cómo recolocar o sustituir la pequeña válvula de goma inferior del depósito Waterpik u Oral-B cuando gotea sobre la encimera del lavabo.",
    ["Waterpik WP-660EU", "Waterpik WP-100"],
    ["valvula goma deposito waterpik", "goteo base irrigador", "reparar fuga deposito waterpik", "junta deposito irrigador"],
    "Solución práctica a fugas por la válvula inferior del tanque."
  ),
  I(
    "irrigadores-bucales-y-boquillas",
    "como-elegir-irrigador-bucal-por-capacidad-deposito-ml",
    "cuantos ml debe tener un irrigador bucal",
    "Cuántos Mililitros (ml) Necesita tu Irrigador para Una Boca Completa",
    "Calculamos cuántos segundos reales de irrigación dan depósitos de 150 ml, 200 ml, 300 ml y 650 ml para que sepas si tendrás que rellenar a mitad.",
    ["Bitvae C2", "Waterpik WP-660EU"],
    ["deposito 150 ml vs 300 ml", "tiempo irrigacion 60 segundos", "capacidad tanque waterpik", "irrigador sin rellenar"],
    "Guía técnica de dimensionado de depósito en mililitros."
  ),
  I(
    "irrigadores-bucales-y-boquillas",
    "pueden-usar-irrigador-bucal-los-ninos-con-ortodoncia",
    "irrigador bucal ninos con brackets",
    "¿Pueden Usar Irrigador Bucal los Niños con Ortodoncia?",
    "Edad recomendada (desde 6–8 años con supervisión), ajuste inicial de presión suave y boquilla ortodóntica para mantener sanas las encías con brackets.",
    ["Waterpik OD-100E Ortodoncia", "Waterpik WP-660EU"],
    ["edad irrigador bucal ninos", "brackets infantiles irrigador", "presion suave ninos waterpik", "supervision irrigacion infantil"],
    "Guía de uso seguro del irrigador en ortodoncia infantil."
  ),
  I(
    "irrigadores-bucales-y-boquillas",
    "que-son-microburbujas-oxyjet-vs-chorro-pulsatil-waterpik",
    "diferencia microburbujas oxyjet y waterpik",
    "Microburbujas OxyJet vs Chorro Pulsátil Waterpik: Ciencia Real",
    "Explicamos las diferencias físicas entre inyectar aire presurizado (Oral-B/Panasonic) frente a pulsaciones hidráulicas puras (Waterpik) y cavitación ultrasónica.",
    ["Oral-B OxyJet MD20", "Waterpik WP-660EU"],
    ["como funciona oxyjet", "pulsaciones por minuto waterpik", "tecnologia irrigadores dentales", "aire y agua irrigador"],
    "Comparativa conceptual de tecnologías de chorro en irrigadores."
  ),
  I(
    "irrigadores-bucales-y-boquillas",
    "irrigador-bucal-para-halitosis-y-mal-aliento-cronico",
    "irrigador bucal para mal aliento halitosis",
    "Cómo Ayuda el Irrigador Bucal a Combatir el Mal Aliento (Halitosis)",
    "Por qué retirar restos fermentables en bolsas interdentales y combinar la punta lingual con un raspador de acero reduce los compuestos sulfurados volátiles.",
    ["Waterpik TC-100E Limpiador Lingual", "MasterMedi Raspador Lingual"],
    ["mal aliento restos comida", "halitosis limpieza interdental", "limpiar lengua irrigador", "compuestos sulfurados boca"],
    "Guía educativa sobre irrigación bucal y control de halitosis."
  ),
  I(
    "irrigadores-bucales-y-boquillas",
    "como-guardar-y-secar-irrigador-portatil-para-evitar-moho",
    "evitar moho irrigador portatil",
    "Cómo Secar un Irrigador Portátil Tras Cada Uso y Evitar Moho",
    "Por qué dejar el depósito cerrado con humedad crea moho negro en días y el hábito de 10 segundos (abrir tapa, vaciar y pulsar 2 segundos en vacío).",
    ["Waterpik Cordless Advanced WP-560", "Bitvae C2"],
    ["limpiar tanque irrigador inalambrico", "olor humedad irrigador portatil", "mantenimiento bitvae c2", "secar deposito irrigador"],
    "Rutina de secado antimoho específica para irrigadores inalámbricos."
  ),
  I(
    "irrigadores-bucales-y-boquillas",
    "se-puede-usar-irrigador-bucal-tras-extraccion-muela-juicio",
    "irrigador bucal despues extraccion muela",
    "¿Cuándo Usar el Irrigador Tras una Extracción o Muela del Juicio?",
    "Precauciones posoperatorias críticas: por qué el chorro a presión puede desalojar el coágulo y causar alveolitis seca durante los primeros días.",
    ["Oral-B Sensitive Clean EB60"],
    ["alveolitis seca irrigador", "cuando irrigar tras cirugia dental", "higiene posoperatoria muela juicio", "cuidado coagulo extraccion"],
    "Guía de precaución clínica posoperatoria con irrigadores."
  ),
  I(
    "irrigadores-bucales-y-boquillas",
    "compatibilidad-boquillas-irrigadores-bitvae-coslus-xiaomi",
    "boquillas compatibles bitvae coslus xiaomi",
    "Compatibilidad de Boquillas en Irrigadores Bitvae, Coslus y Xiaomi",
    "Cómo medir el diámetro de encaje y la muesca de retención de tu irrigador portátil económico para comprar boquillas de recambio exactas sin fallar.",
    ["Bitvae C2 Boquillas Recambio", "Xiaomi Oral Irrigator MEO701"],
    ["recambios boquillas coslus", "puntas compatibles bitvae c2", "repuestos irrigador xiaomi", "diametro boquilla irrigador"],
    "Guía práctica de reposición de boquillas en portátiles económicos."
  ),

  // =========================================================================
  // CLUSTER 5: cargadores-estuches-y-accesorios (40 total = 20 trans + 20 info | Day-1: 8 | Imgs: 2)
  // Subtypes: 2 top-ranking, 0 brand, 7 product-type, 8 single-product, 3 vs-comparison
  // =========================================================================
  T(
    "cargadores-estuches-y-accesorios",
    "top-ranking",
    "mejores-estuches-viaje-cepillo-electrico-oral-b-sonicare",
    "mejores estuches viaje cepillo electrico",
    "Mejores Estuches de Viaje para Cepillos Oral-B y Philips Sonicare",
    "Comparamos los mejores estuches rígidos, fundas EVA ventiladas y estuches con carga USB en Amazon verificando qué mangos (Pro, iO, Sonicare) caben bien.",
    ["Estuche Rígido Universal Oral-B Pro/iO", "Estuche Viaje Carga USB Oral-B iO", "Estuche Viaje Philips Sonicare", "Funda EVA Rígida Cepillo Eléctrico"],
    ["funda viaje oral b io", "estuche cepillo electrico amazon", "caja transporte oral b pro 3", "estuche carga usb sonicare"],
    "Ranking pilar de estuches de viaje para cepillos eléctricos.",
    true,
    "Sleek open hardshell matte travel case holding an electric toothbrush handle and two neatly secured replacement heads next to a braided USB cable on a bright linen surface"
  ),
  T(
    "cargadores-estuches-y-accesorios",
    "top-ranking",
    "mejores-soportes-organizadores-cabezales-y-esterilizadores-uv",
    "mejores soportes cabezales cepillo electrico",
    "Mejores Soportes de Baño, Organizadores de Cabezales y UV-C",
    "Selección de los mejores soportes de pared, bandejas acoplables a base Braun 3757, organizadores Joseph Joseph y esterilizadores UV-C en Amazon.",
    ["Soporte 4 Cabezales Base Oral-B 3757", "Joseph Joseph EasyStore Soporte", "Esterilizador UV-C Portátil Cepillos", "Soporte Pared Acero Inoxidable"],
    ["organizador cabezales oral b", "soporte pared cepillo electrico", "esterilizador uv cepillo dientes", "porta cabezales bano"],
    "Ranking pilar de organización higiénica y soportes de baño."
  ),
  T(
    "cargadores-estuches-y-accesorios",
    "product-type",
    "mejores-cargadores-repuesto-oral-b-3757-usb-viaje",
    "cargador repuesto oral b 3757",
    "Mejores Cargadores Oral-B Tipo 3757 (220V UE, 110V y USB Viaje)",
    "Guía de compra de cargadores originales Braun 3757 y bases USB 5V de viaje compatibles con Vitality, Pro 1/2/3, Smart, Genius e iO 2–6 en Amazon.",
    ["Cargador Original Braun Oral-B 3757", "Base Carga USB Viaje Compatible Oral-B", "Cargador Oral-B 3757 Enchufe US 110V"],
    ["cargador usb oral b", "base carga oral b 3757", "repuesto cargador oral b pro 3", "cargador multivoltaje oral b"],
    "Guía comercial de cargadores de repuesto Tipo 3757 y USB.",
    false,
    null,
    true
  ),
  T(
    "cargadores-estuches-y-accesorios",
    "product-type",
    "mejores-cargadores-magneticos-oral-b-io-3768",
    "cargador magnetico oral b io 3768",
    "Mejores Cargadores Magnéticos para Oral-B iO 7, 8, 9 y 10 (3768)",
    "Dónde comprar la base magnética plana Tipo 3768 original y alternativas USB-C seguras para cargar rápido tus mangos Oral-B iO 7, 8, 9 y 10.",
    ["Base Magnética Original Oral-B iO 3768", "Cargador Magnético USB Compatible iO 7/8/9", "Estuche Carga Power2Go Oral-B iO"],
    ["repuesto cargador oral b io 8", "cargador io 9 amazon", "base plana magnetica 3768", "cargador rapido oral b io"],
    "Selección comercial de bases magnéticas Tipo 3768 para iO 7–10."
  ),
  T(
    "cargadores-estuches-y-accesorios",
    "product-type",
    "mejores-cargadores-philips-sonicare-hx6100-y-vasos-carga",
    "cargador philips sonicare hx6100",
    "Mejores Cargadores Philips Sonicare (HX6100, USB y Vaso Cristal)",
    "Comparamos la base inductiva universal HX6100, los cargadores USB de serie 3100 y los vasos/bases de cristal de repuesto para DiamondClean en Amazon.",
    ["Cargador Original Philips Sonicare HX6100", "Base Carga USB Philips Sonicare 3100", "Vaso Cristal Repuesto DiamondClean"],
    ["repuesto cargador sonicare", "base carga hx6100 multivoltaje", "vaso carga diamondclean roto", "cargador sonicare 4300"],
    "Guía comercial de cargadores y vasos de carga Philips Sonicare."
  ),
  T(
    "cargadores-estuches-y-accesorios",
    "product-type",
    "mejores-estuches-viaje-con-carga-usb-oral-b-y-sonicare",
    "estuche viaje carga usb cepillo electrico",
    "Mejores Estuches de Viaje con Carga USB para Oral-B y Sonicare",
    "Analizamos los estuches Smart Travel Case con puerto USB-C/Micro-USB para cargar tu Oral-B Pro, iO o Philips Sonicare directo desde un cargador de móvil.",
    ["Estuche Carga Power2Go Oral-B iO", "Estuche Carga USB Compatible Oral-B Pro/Smart", "Estuche Carga USB Philips Sonicare DiamondClean"],
    ["funda cargador oral b", "charging travel case sonicare", "estuche carga usb c cepillo", "cargar cepillo en viaje"],
    "Selección comercial de estuches con carga USB integrada."
  ),
  T(
    "cargadores-estuches-y-accesorios",
    "product-type",
    "mejores-tapas-protectoras-ventiladas-cabezales-oral-b-sonicare",
    "tapas protectoras cabezales cepillo electrico",
    "Mejores Tapas Higiénicas Ventiladas para Cabezales Oral-B y Sonicare",
    "Comparamos capuchones ventilados compatibles para proteger cabezales Oral-B estándar, iO y Philips Sonicare en viajes sin encerrar humedad.",
    ["Pack 6 Tapas Protectoras Oral-B Estándar", "Tapas Ventiladas Oral-B iO", "Capuchones Higiénicos Philips Sonicare"],
    ["capuchon cabezal oral b", "protector cabezal sonicare viaje", "fundas cabezales cepillo electrico", "tapas transparentes recambios"],
    "Guía de compra de protectores higiénicos de cabezal."
  ),
  T(
    "cargadores-estuches-y-accesorios",
    "product-type",
    "mejores-esterilizadores-uv-c-cepillos-de-dientes",
    "mejores esterilizadores uv cepillo dientes",
    "Mejores Esterilizadores UV-C para Cabezales de Cepillo Eléctrico",
    "Evaluamos esterilizadores UV-C portátiles y de pared (Philips UV Sanitizer, Bril y modelos USB-C recargables) verificando longitud de onda y utilidad real.",
    ["Esterilizador UV-C Portátil USB-C", "Soporte Pared Esterilizador UV-C Baño", "Philips Sonicare UV Sanitizer"],
    ["desinfectador luz uv cepillo", "esterilizador cabezales bano", "funciona uv c cepillos", "portacepillos uv pared"],
    "Guía comercial de desinfectadores UV-C para cepillos."
  ),
  T(
    "cargadores-estuches-y-accesorios",
    "product-type",
    "mejores-cables-cargadores-repuesto-waterpik-oclean-xiaomi",
    "cargador repuesto waterpik oclean xiaomi",
    "Mejores Cargadores y Cables de Repuesto Waterpik, Oclean y Xiaomi",
    "Cómo acertar con el cable magnético exacto para Waterpik Cordless Advanced WP-560, base inductiva Xiaomi T500/T700 y cargador Qi/magnético Oclean.",
    ["Cable Magnético USB Waterpik WP-560/580", "Base Inductiva USB Xiaomi T500/T700", "Cargador Oclean X Pro / Elite"],
    ["perdi cargador waterpik wp 560", "cable carga irrigador waterpik", "base repuesto xiaomi t500", "cargador pared oclean"],
    "Selección comercial de cargadores de repuesto para Waterpik, Oclean y Xiaomi."
  ),
  T(
    "cargadores-estuches-y-accesorios",
    "single-product",
    "cargador-original-braun-oral-b-tipo-3757-analisis",
    "cargador original braun oral b 3757",
    "Cargador Original Braun Oral-B Tipo 3757: Compatibilidad y Precio",
    "Análisis técnico de la base inductiva Braun Tipo 3757: lista completa de mangos compatibles (incluyendo iO 2–6), resistencia al agua IP67 y versión UE vs US.",
    ["Cargador Original Braun Oral-B 3757", "Base USB Viaje Compatible Oral-B", "Base Magnética Oral-B iO 3768"],
    ["braun 3757 caracteristicas", "cargador 3757 sirve para io 4", "comprar cargador 3757 original", "voltaje braun 3757"],
    "Análisis individual del cargador original Braun Oral-B Tipo 3757."
  ),
  T(
    "cargadores-estuches-y-accesorios",
    "single-product",
    "base-carga-magnetica-oral-b-io-tipo-3768-analisis",
    "base carga magnetica oral b io 3768",
    "Base Magnética Oral-B iO Tipo 3768: Análisis y Compatibilidad",
    "Revisamos el cargador magnético rápido Tipo 3768 de 3 horas: exclusivo para iO 7, 8, 9 y 10, imán estabilizador y cómo distinguirlo del 3757.",
    ["Base Magnética Oral-B iO 3768", "Cargador Original Braun 3757", "Oral-B iO 8"],
    ["cargador 3768 oral b", "base magnetica io 7 8 9 10", "tiempo carga 3768", "repuesto cargador io 9"],
    "Análisis individual de la base magnética Tipo 3768."
  ),
  T(
    "cargadores-estuches-y-accesorios",
    "single-product",
    "cargador-philips-sonicare-hx6100-compatibilidad-analisis",
    "cargador philips sonicare hx6100 analisis",
    "Cargador Philips Sonicare HX6100: Compatibilidad y Voltaje Real",
    "Todo sobre la base inductiva Philips HX6100: modelos compatibles (ProtectiveClean 4100/4300/6100, HealthyWhite, Kids), soporte 110–220V y repuestos en Amazon.",
    ["Cargador Philips Sonicare HX6100", "Philips Sonicare ProtectiveClean 4300", "Cargador USB Sonicare 3100"],
    ["hx6100 compatible 4300", "voltaje hx6100 viajar", "repuesto base sonicare", "hx6100 original amazon"],
    "Análisis individual del cargador Philips Sonicare HX6100."
  ),
  T(
    "cargadores-estuches-y-accesorios",
    "single-product",
    "estuche-viaje-rigido-universal-oral-b-pro-vitality-io-analisis",
    "estuche viaje rigido oral b",
    "Estuche Rígido Universal Oral-B (Pro, Vitality e iO): Análisis",
    "Evaluamos los estuches rígidos de polipropileno con hueco para 1 mango y 2 cabezales: medidas internas para que no choque el mango largo de los iO.",
    ["Estuche Rígido Oral-B Pro/Vitality/iO", "Funda EVA Rígida Cepillo Eléctrico", "Estuche Carga Power2Go iO"],
    ["caja viaje oral b pro 3", "estuche compatible oral b io 3", "funda plastica cepillo electrico", "medidas estuche oral b"],
    "Review individual del estuche rígido de viaje para Oral-B."
  ),
  T(
    "cargadores-estuches-y-accesorios",
    "single-product",
    "soporte-organizador-4-cabezales-oral-b-base-3757-analisis",
    "soporte 4 cabezales oral b base 3757",
    "Soporte para 4 Cabezales Acoplable a Base Oral-B 3757: Análisis",
    "Analizamos la bandeja acoplable al cargador Braun 3757 con tapa abatible para guardar 4 cabezales en familia ordenados y secos en el lavabo.",
    ["Soporte 4 Cabezales Base Oral-B 3757", "Cargador Original Braun 3757", "Joseph Joseph EasyStore"],
    ["porta cabezales cargador oral b", "bandeja cabezales oral b", "organizador cepillo electrico familia", "soporte base 3757"],
    "Review individual del soporte organizador de 4 cabezales acoplable a base 3757."
  ),
  T(
    "cargadores-estuches-y-accesorios",
    "single-product",
    "esterilizador-uv-c-portatil-usb-cabezales-analisis",
    "esterilizador uv c portatil cepillo dientes",
    "Esterilizador UV-C Portátil USB para Cabezales: Análisis Real",
    "Probamos el formato portátil tipo cápsula UV-C recargable por USB para viajes: tiempo de ciclo de 3 minutos, compatibilidad con cabezales anchos y autonomía.",
    ["Esterilizador UV-C Portátil USB-C", "Soporte Pared UV-C Baño", "Tapas Ventiladas Oral-B"],
    ["capsula uv cepillo dientes", "desinfectador portatil viaje", "bril esterilizador uv opiniones", "uv c cabezal oral b"],
    "Review individual del esterilizador UV-C portátil recargable."
  ),
  T(
    "cargadores-estuches-y-accesorios",
    "single-product",
    "kit-repuesto-manguera-mango-waterpik-wp100-wp660-analisis",
    "repuesto manguera mango waterpik wp 100 wp 660",
    "Kit Repuesto Manguera + Mango Waterpik WP-100 / WP-660: Análisis",
    "Cómo salvar tu irrigador de sobremesa Waterpik por menos de 15 € cuando se agrieta la manguera o falla el botón de pausa con el kit de sustitución.",
    ["Kit Manguera + Mango Repuesto Waterpik WP-100/WP-660", "Waterpik WP-660EU", "Waterpik WP-100"],
    ["manguera rota waterpik repuesto", "cambiar tubo waterpik wp 100", "mango repuesto wp 660", "reparar fuga manguera waterpik"],
    "Review individual del kit de repuesto manguera + mango Waterpik."
  ),
  T(
    "cargadores-estuches-y-accesorios",
    "single-product",
    "joseph-joseph-easystore-organizador-cepillos-electricos-analisis",
    "joseph joseph easystore cepillos electricos",
    "Joseph Joseph EasyStore para Cepillos Eléctricos: Análisis",
    "Revisamos el organizador de encimera Joseph Joseph EasyStore desmontable con drenaje ventilado para guardar 2 cepillos eléctricos, pasta y cabezales sin humedad.",
    ["Joseph Joseph EasyStore Grande", "Soporte Pared Acero Inoxidable", "Soporte 4 Cabezales Oral-B"],
    ["organizador bano cepillos electricos", "vaso drenaje cepillos", "easystore acero opiniones", "guardar cepillos sin moho"],
    "Review individual del organizador Joseph Joseph EasyStore."
  ),
  T(
    "cargadores-estuches-y-accesorios",
    "vs-comparison",
    "cargador-oral-b-3757-vs-base-magnetica-io-3768",
    "cargador oral b 3757 vs 3768",
    "Cargador Oral-B 3757 vs Base Magnética iO 3768: Compatibilidad",
    "Tabla exacta de qué mangos Oral-B cargan en la base clásica 3757 (incluyendo iO 2–6) y cuáles exigen el disco magnético plano 3768 (iO 7–10).",
    ["Cargador Original Braun Oral-B 3757", "Base Magnética Oral-B iO 3768", "Oral-B iO 6"],
    ["que cargador usa oral b io 5", "sirve cargador antiguo en oral b io", "3757 en io 7 8 9", "diferencia cargadores oral b"],
    "Comparativa técnica estrella entre los dos cargadores principales de Oral-B.",
    true,
    "Side-by-side bathroom detail shot contrasting a classic white pronged inductive toothbrush charging dock with a sleek flat circular magnetic puck charger on pale stone"
  ),
  T(
    "cargadores-estuches-y-accesorios",
    "vs-comparison",
    "cargador-usb-viaje-compatible-vs-base-original-220v",
    "cargador usb cepillo electrico vs original",
    "Cargador USB de Viaje vs Base Original 220V: Seguridad y Tiempos",
    "Comparamos las bases inductivas USB 5V compatibles de viaje frente a los cargadores originales 220V en velocidad de carga, calentamiento y seguridad en baño.",
    ["Base Carga USB Viaje Compatible Oral-B", "Cargador Original Braun 3757", "Cargador Philips HX6100"],
    ["son seguros cargadores usb oral b", "cargar oral b con powerbank", "base usb viaje sonicare", "voltaje internacional cepillo"],
    "Comparativa cara a cara entre bases USB de viaje y bases originales."
  ),
  T(
    "cargadores-estuches-y-accesorios",
    "vs-comparison",
    "capuchon-cerrado-vs-esterilizador-uv-vs-secado-al-aire",
    "capuchon cepillo vs esterilizador uv vs aire",
    "Capuchón Cerrado vs Esterilizador UV-C vs Secado al Aire Libre",
    "Evidencia microbiológica sobre qué método mantiene el cabezal de tu cepillo eléctrico con menos bacterias en el baño y cuándo sí conviene usar UV-C.",
    ["Esterilizador UV-C Portátil USB-C", "Tapas Ventiladas Oral-B", "Joseph Joseph EasyStore"],
    ["es malo poner capuchon cepillo", "bacterias cabezal bano", "esterilizar cepillo uv sirve", "mejor forma guardar cabezal"],
    "Comparativa práctica de métodos higiénicos de almacenamiento."
  ),
  // Informational Cluster 5 (20 items; 3 Day-1)
  I(
    "cargadores-estuches-y-accesorios",
    "tabla-cargadores-cepillos-electricos-voltaje-110v-220v-viajar",
    "voltaje cargador cepillo electrico viajar 110v 220v",
    "Voltaje de Cargadores de Cepillos Eléctricos (110V vs 220V) al Viajar",
    "Tabla de voltajes de Oral-B (3757/3768), Philips Sonicare (HX6100), Waterpik y Xiaomi para evitar quemar tu cargador al viajar entre España y EE. UU./Latam.",
    ["Base Carga USB Viaje Compatible Oral-B", "Cargador Philips HX6100"],
    ["enchufar oral b espana en estados unidos", "cargador braun 3757 110v 220v", "adaptador voltaje cepillo electrico", "viajar con sonicare america"],
    "Guía técnica esencial de voltaje eléctrico internacional en higiene dental.",
    true
  ),
  I(
    "cargadores-estuches-y-accesorios",
    "por-que-no-enchufar-cargador-oral-b-110v-en-220v",
    "cargador oral b 110v en 220v se quema",
    "Qué Pasa si Enchufas un Cargador Oral-B 110V en 220V (o Viceversa)",
    "Por qué un adaptador de clavija simple NO convierte voltaje, qué ocurre dentro de la bobina inductiva Braun 3757 y la alternativa USB 5V sin riesgos.",
    ["Base Carga USB Viaje Compatible Oral-B"],
    ["queme cargador oral b viaje", "braun 3757 monovoltaje", "transformador cepillo electrico", "cargar cepillo europa america"],
    "Explicación de seguridad eléctrica sobre bases monovoltaje Braun.",
    true
  ),
  I(
    "cargadores-estuches-y-accesorios",
    "como-saber-si-falla-cargador-o-bateria-cepillo-electrico",
    "como saber si falla cargador o bateria cepillo electrico",
    "Cómo Saber si Falla el Cargador o la Batería de tu Cepillo",
    "Pruebas caseras en 2 minutos (calentamiento leve inductivo, luz LED, limpieza de base y prueba cruzada) antes de comprar un cargador de repuesto innecesario.",
    ["Cargador Original Braun 3757", "Cargador Philips HX6100"],
    ["probar cargador inductivo sin multimetro", "mi oral b no carga luz", "fallo base carga sonicare", "bateria muerta o cargador roto"],
    "Manual de diagnóstico eléctrico rápido entre base y mango.",
    true
  ),
  I(
    "cargadores-estuches-y-accesorios",
    "llevar-cepillo-electrico-e-irrigador-en-avion-equipaje-mano",
    "llevar cepillo electrico en avion equipaje de mano",
    "¿Se Puede Llevar Cepillo Eléctrico e Irrigador en el Avión?",
    "Normativa real de AESA y TSA sobre baterías de Ion-Litio en cabina vs bodega, vaciado del irrigador portátil y bloqueo de viaje para que no se encienda solo.",
    ["Estuche Rígido Universal Oral-B", "Oclean Flow"],
    ["irrigador bucal equipaje de mano avion", "bateria litio cepillo maleta", "tsa cepillo electrico", "control seguridad aeropuerto cepillo"],
    "Guía práctica de normativa aérea para viajeros con dispositivos dentales."
  ),
  I(
    "cargadores-estuches-y-accesorios",
    "como-limpiar-cal-blanca-y-cerco-marron-cargador-oral-b",
    "limpiar cal cargador cepillo electrico",
    "Cómo Limpiar la Cal y el Cerco Marrón del Cargador del Cepillo",
    "Cómo dejar blanca como nueva la base inductiva del Oral-B o Sonicare con vinagre blanco y bastoncillo sin dañar el plástico sellado.",
    ["Cargador Original Braun 3757"],
    ["mancha marron base oral b", "quitar sarro pasta cargador", "limpieza base inductiva", "suciedad espiga cargador"],
    "Guía de limpieza y mantenimiento estético de bases de carga."
  ),
  I(
    "cargadores-estuches-y-accesorios",
    "a-que-distancia-del-inodoro-guardar-cabezales-cepillo",
    "a que distancia del inodoro guardar cepillo dientes",
    "A Qué Distancia del Inodoro Guardar tus Cabezales (Aerosoles)",
    "Qué muestran los estudios sobre pluma de aerosoles al tirar de la cadena con tapa abierta y medidas prácticas reales (cerrar tapa, ventilación y armario).",
    ["Joseph Joseph EasyStore"],
    ["bacterias inodoro cepillo dientes", "cerrar tapa vater cepillos", "higiene bano cabezales", "donde colocar cepillo electrico"],
    "Guía basada en evidencia sobre ubicación higiénica en el cuarto de baño."
  ),
  I(
    "cargadores-estuches-y-accesorios",
    "como-cambiar-manguera-rota-waterpik-wp100-wp660-paso-a-paso",
    "cambiar manguera waterpik wp 100 wp 660",
    "Cómo Cambiar la Manguera Rota de un Waterpik WP-100 o WP-660",
    "Tutorial paso a paso con destornillador de estrella para desmontar la base, sustituir el tubo y el mango en 10 minutos y recuperar el 100% de presión.",
    ["Kit Manguera + Mango Repuesto Waterpik WP-100/WP-660"],
    ["reparar tubo agrietado waterpik", "desmontar waterpik wp 660", "fuga agua manguera irrigador", "cambio mango waterpik"],
    "Tutorial práctico de reparación doméstica de manguera Waterpik."
  ),
  I(
    "cargadores-estuches-y-accesorios",
    "como-cargar-cepillo-electrico-si-olvidaste-cargador-viaje",
    "cargar cepillo electrico sin cargador",
    "¿Se Puede Cargar un Cepillo Eléctrico sin su Cargador? Verdad Qi",
    "Qué modelos admiten cargadores inalámbricos Qi de móvil (ej. Oclean X Pro Elite o algunos iO/Sonicare con matices) y cuáles solo cargan en su base oficial.",
    ["Base Carga USB Viaje Compatible Oral-B", "Oclean X Pro Elite"],
    ["cargar oral b con cargador movil qi", "olvidar cargador sonicare viaje", "cargar cepillo por induccion", "alternativas emergencia carga"],
    "Respuesta técnica clara sobre compatibilidad con bases inalámbricas Qi."
  ),
  I(
    "cargadores-estuches-y-accesorios",
    "como-limpiar-y-desinfectar-estuche-viaje-cepillo-electrico",
    "limpiar estuche viaje cepillo electrico",
    "Cómo Limpiar y Desinfectar el Estuche de Viaje del Cepillo",
    "Diferencia de lavado entre fundas rígidas de polipropileno (aptas para agua y jabón) y estuches con circuito USB integrado que no deben mojarse.",
    ["Estuche Rígido Universal Oral-B"],
    ["olor estuche cepillo electrico", "lavar funda carga usb oral b", "higiene caja viaje cepillo", "evitar humedad maleta"],
    "Guía de mantenimiento para estuches de viaje estándar y con carga."
  ),
  I(
    "cargadores-estuches-y-accesorios",
    "por-que-se-calienta-el-cargador-inductivo-cepillo-electrico",
    "se calienta cargador cepillo electrico normal",
    "¿Es Normal Que se Caliente el Cargador Inductivo del Cepillo?",
    "Diferencia entre tibieza normal por acoplamiento electromagnético (35–42 °C) y sobrecalentamiento peligroso por voltaje incorrecto o base defectuosa.",
    ["Cargador Original Braun 3757"],
    ["base carga oral b caliente", "temperatura normal carga inductiva", "seguridad electrica bano", "cargador compatible calienta mucho"],
    "Guía de seguridad eléctrica sobre temperatura en bases inductivas."
  ),
  I(
    "cargadores-estuches-y-accesorios",
    "cuanta-electricidad-consume-cargador-cepillo-enchufado-ano",
    "cuanto consume cargador cepillo electrico",
    "Cuánta Electricidad Consume un Cargador de Cepillo Todo el Año",
    "Cálculo real en vatios (0,9 W a 1,5 W en reposo) y euros al año para saber cuánto cuesta dejar la base enchufada y cuándo conviene desconectarla.",
    ["Cargador Original Braun 3757"],
    ["consumo standby cargador oral b", "gasto luz cepillo electrico", "desenchufar base carga", "vatios cargador sonicare"],
    "Cálculo real de consumo eléctrico en standby de bases dentales."
  ),
  I(
    "cargadores-estuches-y-accesorios",
    "como-elegir-soporte-pared-cepillo-electrico-sin-taladrar",
    "soporte pared cepillo electrico sin taladrar",
    "Cómo Instalar un Soporte de Pared para Cepillos Sin Taladrar",
    "Qué adhesivos (3M VHB, ventosas al vacío) aguantan de verdad el peso de un mango eléctrico en azulejo brillante o poroso y tiempos de curado de 24 h.",
    ["Soporte Pared Acero Inoxidable"],
    ["pegar soporte cepillo azulejo", "adhesivo 3m bano humedad", "evitar que se caiga soporte pared", "organizar lavabo pequeno"],
    "Guía práctica de instalación de soportes adhesivos en baño."
  ),
  I(
    "cargadores-estuches-y-accesorios",
    "como-saber-si-un-esterilizador-uv-c-es-real-o-led-azul",
    "esterilizador uv cepillo real o falso",
    "Cómo Saber si un Esterilizador UV-C es Real o un Simple LED Azul",
    "Qué longitud de onda (260–280 nm) inactiva microorganismos realmente, precauciones para los ojos y por qué el secado previo sigue siendo imprescindible.",
    ["Esterilizador UV-C Portátil USB-C"],
    ["longitud onda uv c 275 nm", "luz azul falsa esterilizador", "eficacia uv cepillos dientes", "comprar esterilizador uv seguro"],
    "Guía crítica de verificación técnica para compras de esterilizadores UV-C."
  ),
  I(
    "cargadores-estuches-y-accesorios",
    "cuanto-tarda-en-cargar-cada-cepillo-electrico-tabla-tiempos",
    "cuanto tarda en cargar cepillo electrico",
    "Cuánto Tarda en Cargar Cada Cepillo Eléctrico: Tabla por Modelo",
    "Tiempos reales de carga de 0% a 100% en Oral-B Vitality (16–22 h), Pro 3 (12 h), iO 3–6 (12 h), iO 7–10 (3 h), Sonicare (24 h) y Oclean (3,5 h).",
    ["Oral-B iO 8", "Oclean X Pro Elite"],
    ["tiempo carga primera vez oral b", "cuanto carga philips sonicare", "carga rapida 3 horas io", "luz verde fija carga completa"],
    "Tabla de referencia de tiempos reales de carga por marca y modelo."
  ),
  I(
    "cargadores-estuches-y-accesorios",
    "como-cambiar-bateria-interna-cepillo-electrico-merece-pena",
    "cambiar bateria interna cepillo electrico",
    "Cambiar la Batería Interna de un Cepillo Eléctrico: ¿Compensa?",
    "Requisitos reales (soldador de estaño, celda Ni-MH o 14500 con lengüetas y riesgo de perder estanqueidad IPX7) para valorar si reparar o renovar.",
    ["Oral-B Pro 3 3500"],
    ["reemplazar bateria oral b", "abrir mango sonicare", "estanqueidad tras reparar cepillo", "bateria 14500 litio cepillo"],
    "Guía honesta sobre viabilidad y riesgos del cambio casero de batería."
  ),
  I(
    "cargadores-estuches-y-accesorios",
    "compatibilidad-vasos-de-carga-philips-sonicare-diamondclean",
    "compatibilidad vaso carga philips sonicare",
    "Compatibilidad de Vasos de Carga Philips Sonicare DiamondClean",
    "Qué mangos cargan en el vaso de cristal DiamondClean, diferencia entre la base cromada antigua y la nueva base USB de 9000/9900 y qué hacer si se rompe.",
    ["Vaso Cristal Repuesto DiamondClean"],
    ["se rompio vaso carga sonicare", "cargar diamondclean en hx6100", "base inductiva cristal philips", "repuesto vaso diamondclean"],
    "Guía de compatibilidad para vasos inductivos DiamondClean."
  ),
  I(
    "cargadores-estuches-y-accesorios",
    "compatibilidad-cargadores-waterpik-portatiles-wp450-wp560-wf02",
    "cargador compatible waterpik portatil",
    "Compatibilidad de Cargadores Waterpik Portátiles (WP-450 vs WP-560)",
    "Diferencias entre conector de 2 pines del WP-450, conector magnético de 4 horas del WP-560/580 y funcionamiento a pilas AA del Cordless Express WF-02.",
    ["Cable Magnético USB Waterpik WP-560/580"],
    ["repuesto cargador waterpik wp 450", "cargador magnetico wp 560", "waterpik a pilas wf 02", "perdi cable waterpik"],
    "Tabla de compatibilidad de cargadores para irrigadores portátiles Waterpik."
  ),
  I(
    "cargadores-estuches-y-accesorios",
    "como-proteger-cabezal-en-viaje-corto-sin-estuche-rigido",
    "como llevar cepillo electrico de viaje sin estuche",
    "Cómo Llevar tu Cepillo Eléctrico en un Viaje Corto con Higiene",
    "Consejos prácticos de embalaje ventilado, secado previo del cabezal y cómo evitar que el botón de encendido se pulse dentro del neceser.",
    ["Tapas Ventiladas Oral-B", "Estuche Rígido Universal Oral-B"],
    ["transportar cepillo electrico neceser", "evitar encendido accidental maleta", "secar cabezal antes viajar", "protector cabezal viaje"],
    "Guía práctica de transporte higiénico en escapadas cortas."
  ),
  I(
    "cargadores-estuches-y-accesorios",
    "como-reciclar-cepillo-electrico-viejo-y-cargador-raee",
    "donde tirar cepillo electrico viejo",
    "Dónde Tirar un Cepillo Eléctrico Viejo o Cargador Roto (RAEE)",
    "Por qué las baterías internas de litio o Ni-MH exigen depósito en punto limpio o contenedor RAEE de supermercados y nunca en la basura orgánica.",
    ["Oral-B Pro 3 3500"],
    ["reciclar cepillo dientes electrico", "punto limpio aparatos pequenos", "bateria litio reciclaje bano", "residuos raee hogar"],
    "Guía de reciclaje ambiental correcto de cepillos y cargadores."
  ),
  I(
    "cargadores-estuches-y-accesorios",
    "organizar-bano-pequeno-con-cepillo-electrico-e-irrigador",
    "organizar cepillo electrico e irrigador bano pequeno",
    "Cómo Organizar Cepillo Eléctrico e Irrigador en un Baño Pequeño",
    "Ideas de distribución sin cables cruzando el lavabo, soportes de pared elevados y cuándo elegir un irrigador portátil o un centro dental 2 en 1.",
    ["Joseph Joseph EasyStore", "Waterpik Cordless Advanced WP-560"],
    ["lavabo pequeno irrigador", "cables bano ordenados", "soporte pared cabezales", "ahorrar espacio encimera bano"],
    "Guía de organización funcional para baños reducidos."
  ),

  // =========================================================================
  // CLUSTER 6: higiene-interdental-y-cuidado-dental (33 total = 14 trans + 19 info | Day-1: 7 | Imgs: 2)
  // Subtypes: 2 top-ranking, 0 brand, 6 product-type, 5 single-product, 1 vs-comparison
  // =========================================================================
  T(
    "higiene-interdental-y-cuidado-dental",
    "top-ranking",
    "mejores-limpiadores-raspadores-linguales-acero-cobre",
    "mejores raspadores linguales acero cobre",
    "Mejores Raspadores Linguales de Acero y Cobre en Amazon",
    "Comparamos los mejores limpiadores linguales en Amazon (MasterMedi acero quirúrgico, Dr. Tung's, Curaprox CTC y cobre ayurvédico) contra el mal aliento.",
    ["MasterMedi Raspador Lingual Acero", "Dr. Tung's Raspador Acero Inoxidable", "Curaprox CTC Limpiador Lingual", "Raspador Lingual de Cobre Puro"],
    ["limpiador lingual acero inoxidable", "mejor raspador lengua halitosis", "raspador lengua cobre vs acero", "comprar limpiador lingual amazon"],
    "Ranking pilar de raspadores linguales en Amazon.",
    true,
    "Minimalist close-up of two polished surgical stainless steel and warm copper ergonomic tongue scrapers resting neatly on a honed white marble bathroom dish with soft natural daylight"
  ),
  T(
    "higiene-interdental-y-cuidado-dental",
    "top-ranking",
    "mejores-limpiadores-ultrasonicos-ferulas-alineadores",
    "mejores limpiadores ultrasonicos ferulas retenedores",
    "Mejores Limpiadores Ultrasónicos para Férulas y Alineadores",
    "Analizamos los limpiadores ultrasónicos de 42–45 kHz más valorados en Amazon para dejar transparentes y sin olor férulas de descarga, retenedores e Invisalign.",
    ["Limpiador Ultrasónico 45 kHz con UV-C", "Zima Dental Pod", "Limpiador Ultrasónico Portátil Retenedores", "Corega Pastillas Ortodoncia y Férulas"],
    ["limpiador ultrasonico invisalign", "limpiar ferula descarga ultrasonidos", "dental pod opiniones amazon", "maquina ultrasonidos retenedores"],
    "Ranking pilar de limpiadores ultrasónicos dentales en Amazon.",
    true,
    "Compact glossy pearl-white ultrasonic dental pod bath on a minimalist quartz vanity with a crystal-clear removable dental aligner tray beside it in crisp daylight"
  ),
  T(
    "higiene-interdental-y-cuidado-dental",
    "product-type",
    "mejores-cepillos-interdentales-tepe-interprox-calibres-iso",
    "mejores cepillos interdentales tepe interprox",
    "Mejores Cepillos Interdentales (TePe, Interprox y Curaprox ISO)",
    "Comparamos los mejores packs calibrados ISO 16409 en Amazon para elegir el grosor exacto entre 0,4 mm y 1,1 mm sin doblar el alambre ni dañar la encía.",
    ["TePe Pack Surtido Original", "Interprox Plus Mix Dentaid", "Curaprox CPS Prime", "TePe Angle Largo"],
    ["cepillos interdentales colores calibres", "mejor marca cepillo interdental", "interdentales para implantes", "comprar tepe interprox amazon"],
    "Selección comercial de cepillos interdentales calibrados ISO.",
    false,
    null,
    true
  ),
  T(
    "higiene-interdental-y-cuidado-dental",
    "product-type",
    "mejores-pastas-dientes-bajo-rda-cepillo-electrico",
    "mejores pastas dientes bajo rda cepillo electrico",
    "Mejores Pastas de Dientes de Bajo RDA para Cepillo Eléctrico",
    "Selección de dentífricos de baja abrasividad (RDA < 70) compatibles con cepillos eléctricos (Sensodyne, Elmex, Vitis Encías, Biorepair) sin erosionar esmalte.",
    ["Sensodyne Repair & Protect", "Elmex Sensitive Professional", "Vitis Encías Pasta", "Biorepair Plus Hidroxiapatita"],
    ["pasta dental baja abrasividad rda", "mejor pasta para cepillo electrico", "dentifrico sin abrasivos", "hidroxiapatita pasta dientes"],
    "Guía comercial de dentífricos seguros de bajo RDA para motor eléctrico."
  ),
  T(
    "higiene-interdental-y-cuidado-dental",
    "product-type",
    "mejores-reveladores-placa-bacteriana-pastillas-gotas",
    "mejores reveladores placa bacteriana",
    "Mejores Reveladores de Placa Bacteriana (Pastillas y Gotas)",
    "Comparamos Plac-Control (Dentaid), TePe PlaqSearch bitono y comprimidos Mira-2-Ton en Amazon para comprobar visualmente qué zonas olvida tu cepillo eléctrico.",
    ["Plac-Control Gotas/Comprimidos Dentaid", "TePe PlaqSearch Bitono", "Mira-2-Ton Pastillas Reveladoras"],
    ["pastillas reveladoras placa dental", "revelador placa ninos ortodoncia", "plac control opiniones", "tepe plaqsearch bitono"],
    "Selección comercial de reveladores de placa bacteriana domésticos."
  ),
  T(
    "higiene-interdental-y-cuidado-dental",
    "product-type",
    "mejores-cepillos-interdentales-finos-ortodoncia-puentes",
    "cepillos interdentales finos ortodoncia puentes",
    "Mejores Cepillos Interdentales Finos para Brackets y Puentes",
    "Elegimos los calibres ultrafinos (0,4 mm y 0,45 mm) y cabezales angulados (TePe Angle, Interprox Nano/Super Micro) para pasar bajo arcos y puentes fijos.",
    ["TePe Angle Pack Surtido", "Interprox Plus Nano 0,6 mm", "TePe Rosa 0,4 mm", "Curaprox CPS 06 Prime"],
    ["interdental fino brackets", "limpiar entre dientes muy juntos", "interprox nano rosa", "tepe angle mango largo"],
    "Guía de compra de interdentales finos y angulados."
  ),
  T(
    "higiene-interdental-y-cuidado-dental",
    "product-type",
    "mejores-pastillas-limpiadoras-ferulas-descarga-invisalign",
    "mejores pastillas limpiadoras ferulas alineadores",
    "Mejores Pastillas Efervescentes para Férulas y Alineadores",
    "Comparamos Corega Ortodoncia y Férulas, Retainer Brite y cristales limpiadores en Amazon para desinfectar férulas de bruxismo sin volverlas opacas.",
    ["Corega Ortodoncia y Férulas", "Retainer Brite Pastillas", "Kukident Pro Limpieza Férulas"],
    ["limpiar ferula descarga pastillas", "corega ferulas opiniones", "quitar sarro alineadores invisalign", "pastillas retenedores transparentes"],
    "Selección comercial de limpiadores efervescentes específicos para férulas."
  ),
  T(
    "higiene-interdental-y-cuidado-dental",
    "product-type",
    "mejores-kits-higiene-dental-ortodoncia-viaje-amazon",
    "mejores kits higiene dental ortodoncia viaje",
    "Mejores Kits Completos de Higiene Dental para Ortodoncia y Viaje",
    "Analizamos kits compactos con cera ortodóntica, interdentales, enhebradores de seda Superfloss, espejo intraoral y cepillo de viaje para llevar fuera de casa.",
    ["Vitis Orthodontic Kit Viaje", "Oral-B Superfloss Enhebradores", "GUM Ortho Kit Completo"],
    ["kit brackets viaje", "oral b superfloss puentes", "cera ortodoncia kit", "neceser dental ortodoncia"],
    "Selección comercial de kits portátiles de ortodoncia e higiene interdental."
  ),
  T(
    "higiene-interdental-y-cuidado-dental",
    "single-product",
    "tepe-cepillos-interdentales-pack-surtido-iso-analisis",
    "tepe cepillos interdentales pack surtido",
    "TePe Cepillos Interdentales Pack Surtido ISO: Análisis Real",
    "Evaluamos el pack mixto de TePe Original (0,4 mm rosa a 1,1 mm negro): alambre recubierto de plástico, resistencia al doblado y relación calidad-precio.",
    ["TePe Pack Surtido Original", "TePe Angle", "Interprox Plus Mix"],
    ["opiniones tepe interdentales", "colores tepe tamanos", "tepe alambre plastificado", "pack surtido tepe amazon"],
    "Review individual del pack surtido calibrado TePe Original."
  ),
  T(
    "higiene-interdental-y-cuidado-dental",
    "single-product",
    "mastermedi-dr-tungs-raspador-lingual-acero-analisis",
    "mastermedi dr tungs raspador lingual acero",
    "MasterMedi y Dr. Tung's Raspador Lingual de Acero: Análisis",
    "Revisamos los dos raspadores linguales de acero inoxidable quirúrgico mejor valorados en Amazon: higiene de por vida, estuche de viaje y uso sin arcadas.",
    ["MasterMedi Raspador Lingual Acero", "Dr. Tung's Raspador Acero Inoxidable", "Curaprox CTC Limpiador Lingual"],
    ["opiniones mastermedi raspador", "dr tungs limpiador lengua", "raspador acero quirurgico", "quitar saburra lingual"],
    "Review individual de los raspadores linguales de acero líderes en Amazon."
  ),
  T(
    "higiene-interdental-y-cuidado-dental",
    "single-product",
    "plac-control-revelador-placa-dental-dentaid-analisis",
    "plac control revelador placa",
    "Plac-Control (Dentaid): Análisis del Revelador de Placa en Casa",
    "Cómo funciona Plac-Control en gotas y comprimidos masticables para teñir la placa invisible y auditar si tu cepillo eléctrico está llegando bien al margen gingival.",
    ["Plac-Control Dentaid", "TePe PlaqSearch Bitono", "Oral-B Pro 3 3500"],
    ["opiniones plac control", "como usar revelador placa casa", "plac control gotas vs pastillas", "comprobar cepillado ninos"],
    "Review individual de Plac-Control Dentaid."
  ),
  T(
    "higiene-interdental-y-cuidado-dental",
    "single-product",
    "interprox-plus-mix-dentaid-cepillos-interdentales-analisis",
    "interprox plus mix dentaid",
    "Interprox Plus Mix (Dentaid): Análisis del Cabezal Angulado",
    "Analizamos los cepillos Interprox Plus con cabezal en ángulo recto y filamentos Tynex bicolores (negro para placa, blanco para sangrado) en molares.",
    ["Interprox Plus Mix Dentaid", "TePe Angle", "TePe Pack Surtido Original"],
    ["opiniones interprox plus", "filamentos blancos negros interprox", "interprox cabezal angulado", "tamanos interprox colores"],
    "Review individual de Interprox Plus Mix de Dentaid."
  ),
  T(
    "higiene-interdental-y-cuidado-dental",
    "single-product",
    "limpiador-ultrasonico-45khz-uv-ferulas-retenedores-analisis",
    "limpiador ultrasonico 45 khz ferulas",
    "Limpiador Ultrasónico 45 kHz con UV para Férulas: Análisis Real",
    "Evaluamos los limpiadores ultrasónicos compactos de 45 kHz con luz UV-C en Amazon: eficacia real sobre el sarro incrustado en férulas Michigan y nivel de ruido.",
    ["Limpiador Ultrasónico 45 kHz con UV-C", "Corega Ortodoncia y Férulas", "Zima Dental Pod"],
    ["opiniones limpiador ultrasonico dental", "45 khz ferula bruxismo", "limpiar retenedor essix", "ultrasonidos con pastilla corega"],
    "Review individual del limpiador ultrasónico 45 kHz con UV para férulas."
  ),
  T(
    "higiene-interdental-y-cuidado-dental",
    "vs-comparison",
    "tepe-vs-interprox-plus-cepillos-interdentales-comparativa",
    "tepe vs interprox plus",
    "TePe vs Interprox Plus: ¿Qué Cepillos Interdentales Duran Más?",
    "Comparamos cara a cara TePe Original/Angle e Interprox Plus en resistencia del alambre, acceso a molares posteriores, código de colores y precio por unidad.",
    ["TePe Pack Surtido Original", "Interprox Plus Mix Dentaid", "Curaprox CPS Prime"],
    ["interprox o tepe", "cual dura mas cepillo interdental", "comparativa interdentales farmacia amazon", "calibres tepe vs interprox"],
    "Comparativa directa entre las dos marcas líderes de interdentales."
  ),
  // Informational Cluster 6 (19 items; 4 Day-1)
  I(
    "higiene-interdental-y-cuidado-dental",
    "indice-rda-pasta-de-dientes-para-cepillo-electrico",
    "indice rda pasta dientes cepillo electrico",
    "Qué Índice de Abrasividad RDA Debe Tener tu Pasta con Eléctrico",
    "Tabla de valores RDA (0 a 250), por qué el cepillo eléctrico multiplica la fricción y por qué conviene evitar pastas de carbón activado o muy abrasivas.",
    ["Sensodyne Repair & Protect", "Elmex Sensitive Professional"],
    ["abrasividad pastas dentales tabla rda", "pasta carbon activado cepillo electrico", "rda bajo esmalte sensible", "desgaste dental pasta blanqueadora"],
    "Guía técnica sobre abrasividad RDA y compatibilidad con cepillo eléctrico.",
    true
  ),
  I(
    "higiene-interdental-y-cuidado-dental",
    "orden-exacto-rutina-higiene-dental-nocturna-fluor",
    "orden correcto rutina higiene dental nocturna",
    "Orden Exacto de la Rutina Dental Nocturna (y Por Qué No Enjuagar)",
    "Secuencia clínica paso a paso: interdental/hilo → irrigador → raspador lingual → cepillo eléctrico 2 min → escupir exceso sin enjuagar con agua.",
    ["Oral-B Pro 3 3500", "Waterpik WP-660EU"],
    ["no enjuagarse despues cepillar dientes", "orden hilo irrigador cepillo", "cuando usar colutorio noche", "retener fluor esmalte"],
    "Guía de rutina clínica nocturna basada en odontología preventiva.",
    true
  ),
  I(
    "higiene-interdental-y-cuidado-dental",
    "codigo-colores-iso-16409-cepillos-interdentales-medir-espacio",
    "codigo colores cepillos interdentales iso",
    "Código de Colores ISO 16409 de Cepillos Interdentales: Cómo Elegir",
    "Aprende a medir tu espacio interproximal sin forzar la papila: equivalencias entre milímetros del alambre y diámetro PHD de paso en TePe e Interprox.",
    ["TePe Pack Surtido Original", "Interprox Plus Mix Dentaid"],
    ["que tamano cepillo interdental usar", "diametro phd interdental", "colores tepe 0.4 0.5 0.6", "medir espacio entre dientes"],
    "Guía de calibración ISO 16409 para elegir el tamaño correcto.",
    true
  ),
  I(
    "higiene-interdental-y-cuidado-dental",
    "como-limpiar-ferula-descarga-o-alineadores-sin-rayarlos",
    "como limpiar ferula descarga sin rayar",
    "Cómo Limpiar tu Férula de Descarga o Invisalign Sin Rayarlos",
    "Por qué NO debes cepillar tu férula con pasta dentífrica normal ni agua hirviendo, y cómo combinar jabón neutro, pastillas específicas y ultrasonidos.",
    ["Limpiador Ultrasónico 45 kHz con UV-C", "Corega Ortodoncia y Férulas"],
    ["ferula descarga amarilla olor", "no usar pasta dientes en ferula", "limpiar retenedor transparente", "sarro en ferula michigan"],
    "Guía práctica de conservación de férulas de bruxismo y alineadores.",
    true
  ),
  I(
    "higiene-interdental-y-cuidado-dental",
    "cuanta-pasta-dientes-poner-en-cabezal-electrico-adultos-ninos",
    "cuanta pasta poner en cepillo electrico",
    "Cuánta Pasta de Dientes Poner en un Cabezal Eléctrico (y en Niños)",
    "Tamaño exacto (guisante en adultos, grano de arroz en niños) para que la espuma excesiva no reduzca la visibilidad ni te haga escupir antes de 2 min.",
    ["Oral-B CrossAction EB50", "Oral-B Kids EB10"],
    ["cantidad dentifrico cabezal redondo", "fluorosis ninos cantidad pasta", "demasiada espuma cepillo electrico", "tamano guisante pasta"],
    "Guía práctica de dosificación correcta de pasta dentífrica."
  ),
  I(
    "higiene-interdental-y-cuidado-dental",
    "como-usar-revelador-de-placa-para-auditar-tu-cepillado",
    "como usar pastillas reveladoras placa dental",
    "Cómo Usar un Revelador de Placa para Auditar tu Cepillo Eléctrico",
    "Prueba práctica de 5 minutos en casa para distinguir placa reciente (rosa) de placa madura de +48 h (azul/violeta) y corregir tus puntos ciegos reales.",
    ["Plac-Control Dentaid", "TePe PlaqSearch Bitono"],
    ["auditar cepillado en casa", "placa rosa vs azul bitono", "ensenar a ninos a cepillarse", "zonas olvidadas cepillo electrico"],
    "Manual de autoevaluación visual de eficacia del cepillado."
  ),
  I(
    "higiene-interdental-y-cuidado-dental",
    "como-usar-raspador-lingual-sin-arcadas-ni-irritar-papilas",
    "como usar limpiador lingual correctamente",
    "Cómo Usar el Raspador Lingual Cada Mañana Sin Provocar Arcadas",
    "Técnica suave de atrás hacia delante, presión mínima, enjuague entre pasadas y por qué el raspador metálico limpia mejor que las cerdas del cepillo.",
    ["MasterMedi Raspador Lingual Acero"],
    ["limpiar lengua blanca saburra", "evitar nauseas raspador lengua", "frecuencia limpieza lingual", "beneficios raspador acero"],
    "Guía técnica paso a paso de limpieza lingual diaria."
  ),
  I(
    "higiene-interdental-y-cuidado-dental",
    "seda-dental-cinta-teflon-o-palillos-flosser-cual-conviene",
    "hilo dental vs cinta dental vs interdental",
    "Hilo Dental, Cinta de Teflón o Cepillo Interdental: Cuál Elegir",
    "Cómo elegir según la anchura de tus contactos dentales: cinta PTFE deslizante para dientes apiñados frente a cepillo interdental en espacios abiertos.",
    ["TePe Pack Surtido Original", "Oral-B Superfloss Enhebradores"],
    ["cinta dental dientes muy juntos", "hilo dental encerado vs sin cera", "arcos dentales flosser sirven", "limpieza interproximal correcta"],
    "Guía comparativa educativa de herramientas interdentales."
  ),
  I(
    "higiene-interdental-y-cuidado-dental",
    "como-limpiar-espacios-estrechos-sin-lastimar-la-papila",
    "cepillo interdental no entra entre dientes",
    "Qué Hacer si el Cepillo Interdental No Entra o Sangra la Encía",
    "Cómo saber si necesitas bajar a un calibre 0,4 mm o cambiar a cinta dental fina, y cuándo el sangrado interdental indica inflamación que mejora en 7 días.",
    ["TePe Rosa 0,4 mm"],
    ["forzar cepillo interdental dano", "alambre doblado interdental", "sangrado al pasar interdental", "espacios cerrados dientes"],
    "Solución práctica a dificultades con cepillos interdentales."
  ),
  I(
    "higiene-interdental-y-cuidado-dental",
    "fluor-1450-ppm-vs-hidroxiapatita-en-cepillado-electrico",
    "fluor vs hidroxiapatita pasta dientes",
    "Flúor (1.450 ppm) vs Hidroxiapatita: Qué Dice la Evidencia Actual",
    "Comparamos el estándar odontológico de fluoruro de sodio/estaño frente a la nanohidroxiapatita en remineralización del esmalte y sensibilidad dental.",
    ["Sensodyne Repair & Protect", "Biorepair Plus Hidroxiapatita"],
    ["pasta sin fluor hidroxiapatita", "cuantas ppm fluor adultos", "remineralizar esmalte dental", "fluoruro de estano sensibilidad"],
    "Guía científica divulgativa sobre principios activos en dentífricos."
  ),
  I(
    "higiene-interdental-y-cuidado-dental",
    "cada-cuanto-cambiar-un-cepillo-interdental-y-como-enjuagarlo",
    "cuanto dura un cepillo interdental",
    "Cuántos Usos Dura un Cepillo Interdental y Cómo Conservarlo",
    "Por qué un interdental bien enjuagado y secado dura de 7 a 14 días, y señales exactas (alambre torcido o filamentos aplastados) para desecharlo.",
    ["TePe Pack Surtido Original"],
    ["reutilizar cepillo interdental", "limpiar interdental despues uso", "cuando tirar interprox", "alambre roto interdental"],
    "Guía práctica de durabilidad y mantenimiento de interdentales."
  ),
  I(
    "higiene-interdental-y-cuidado-dental",
    "como-quitar-sarro-y-manchas-de-cafe-en-ferula-de-descarga",
    "quitar sarro blanco ferula descarga",
    "Cómo Quitar el Sarro Blanco Incrustado de tu Férula de Descarga",
    "Protocolo seguro con baño ultrasónico, pastillas específicas para férulas y remojo breve de vinagre diluido cuando ya han aparecido depósitos calcáreos.",
    ["Limpiador Ultrasónico 45 kHz con UV-C", "Corega Ortodoncia y Férulas"],
    ["manchas blancas retenedor", "descalcificar ferula bruxismo", "vinagre en ferula seguro", "recuperar transparencia invisalign"],
    "Guía paso a paso para eliminar depósitos calcáreos en férulas."
  ),
  I(
    "higiene-interdental-y-cuidado-dental",
    "por-que-no-debes-usar-tu-cabezal-electrico-para-limpiar-ferulas",
    "limpiar ferula con cepillo electrico",
    "Por Qué No Debes Usar tu Cabezal Eléctrico para Limpiar Férulas",
    "Dos motivos clave: las cerdas y vibraciones rayan la resina acrílica creando poros donde anidan bacterias, y acortan drásticamente la vida útil del cabezal.",
    ["Limpiador Ultrasónico 45 kHz con UV-C"],
    ["cepillo especifico protesis ferulas", "rayaduras microscópicas ferula", "mal olor retenedor rayado", "cuidar cabezal electrico"],
    "Guía preventiva sobre el cuidado separado de férulas y cabezales."
  ),
  I(
    "higiene-interdental-y-cuidado-dental",
    "colutorio-con-alcohol-vs-sin-alcohol-y-cuando-usarlo",
    "colutorio con alcohol o sin alcohol",
    "Colutorio Con Alcohol vs Sin Alcohol: Cuándo Usarlo en tu Rutina",
    "Por qué los enjuagues con alcohol resecan la mucosa oral, por qué conviene separar el colutorio del cepillado con pasta de 1.450 ppm y cuándo usar clorhexidina.",
    ["Vitis Encías Pasta"],
    ["enjuague bucal despues cepillado", "sequedad bucal colutorio alcohol", "clorhexidina mancha dientes", "cuando usar colutorio fluor"],
    "Guía educativa sobre selección y horario correcto de enjuagues bucales."
  ),
  I(
    "higiene-interdental-y-cuidado-dental",
    "sensibilidad-dental-al-frio-que-cabezal-y-pasta-combinar",
    "sensibilidad dental al frio cepillo electrico",
    "Sensibilidad Dental al Frío: Qué Cabezal y Pasta Combinar",
    "Estrategia combinada: cabezal ultrasuave (EB60, iO Gentle Care o Sonicare G3), modo sensible, agua tibia en irrigador y pasta con nitrato potásico o arginina.",
    ["Oral-B Sensitive Clean EB60", "Elmex Sensitive Professional"],
    ["hipersensibilidad dentinaria solucion", "duele frio dientes cepillo electrico", "arginina nitrato potasico pasta", "cabezal ultrasuave sensibilidad"],
    "Guía práctica integral frente a la hipersensibilidad dentinaria."
  ),
  I(
    "higiene-interdental-y-cuidado-dental",
    "como-evitar-manchas-de-cafe-te-y-vino-sin-danar-el-esmalte",
    "evitar manchas cafe dientes cepillo electrico",
    "Cómo Evitar Manchas de Café, Té y Vino Sin Abrasar el Esmalte",
    "Hábitos sencillos tras beber café (enjuague con agua, no cepillar de inmediato) combinados con cabezales pulidores 3D White/W2 y dentífricos seguros.",
    ["Philips Sonicare W2 HX6064", "Oral-B 3D White EB18"],
    ["quitar manchas cafe dientes seguro", "polifenoles te manchan esmalte", "blanquear dientes sin abrasivos", "cabezal antimanchas"],
    "Guía de prevención de tinciones extrínsecas sin dañar el esmalte."
  ),
  I(
    "higiene-interdental-y-cuidado-dental",
    "como-limpiar-protesis-removibles-y-dentaduras-postizas",
    "como limpiar protesis dental removible",
    "Cómo Limpiar Prótesis Dentales Removibles y Cuidar tus Encías",
    "Rutina nocturna para prótesis parciales o completas (cepillo específico de prótesis, jabón neutro, pastillas efervescentes y cepillado suave de la encía).",
    ["Corega Ortodoncia y Férulas", "Oral-B Sensitive Clean EB60"],
    ["higiene dentadura postiza", "limpiar esquelético dental", "no dormir con protesis removible", "hongos candidiasis protesis"],
    "Guía higiénica dedicada a portadores de prótesis removibles."
  ),
  I(
    "higiene-interdental-y-cuidado-dental",
    "higiene-dental-con-boca-seca-xerostomia-y-medicamentos",
    "cepillo electrico boca seca xerostomia",
    "Higiene Dental con Boca Seca (Xerostomía): Cabezal y Productos",
    "Por qué la falta de saliva dispara las caries cervicales y cómo adaptar tu rutina con cabezales suaves, pastas sin lauril sulfato sódico (SLS) e irrigador.",
    ["Oral-B Sensitive Clean EB60", "Elmex Sensitive Professional"],
    ["pasta sin sls boca seca", "xerostomia caries cuello diente", "boca seca medicamentos higiene", "cabezal suave mucosa seca"],
    "Guía adaptada a pacientes con sequedad bucal o xerostomía."
  ),
  I(
    "higiene-interdental-y-cuidado-dental",
    "diccionario-higiene-dental-espana-latinoamerica-terminos",
    "equivalencias nombres higiene dental espana latinoamerica",
    "Diccionario de Higiene Dental España–Latinoamérica (Recambios y Más)",
    "Equivalencias claras en Amazon.es y Amazon.com: cabezales/recambios/repuestos, irrigador/water flosser, hilo/seda dental, férula/guarda oclusal y colutorio.",
    ["Oral-B CrossAction EB50", "Waterpik WP-660EU"],
    ["recambio vs repuesto cabezal", "ferula descarga guarda oclusal", "hilo dental vs seda dental", "terminos dentales hispanos"],
    "Glosario hispano que facilita búsquedas en España, EE. UU. y Latinoamérica."
  ),
];

// =========================================================================
// Verify cluster quotas and assign exact Day-1 (60) + Vault (240 @ 2/day across 120 days)
// =========================================================================
const DAY1_QUOTAS = {
  "cabezales-oral-b": 11,
  "cabezales-sonicare-y-otras-marcas": 10,
  "cepillos-electricos": 13,
  "irrigadores-bucales-y-boquillas": 11,
  "cargadores-estuches-y-accesorios": 8,
  "higiene-interdental-y-cuidado-dental": 7,
};

// Mark Day-1 items strictly hitting each cluster quota
const byCluster = new Map();
for (const item of RAW_ITEMS) {
  if (!byCluster.has(item.cluster)) byCluster.set(item.cluster, []);
  byCluster.get(item.cluster).push(item);
}

const day1Set = new Set();
for (const [cid, quota] of Object.entries(DAY1_QUOTAS)) {
  const list = byCluster.get(cid) || [];
  // 1. All forced Day-1 (includes all requiresImage=true)
  for (const item of list) {
    if (item.forceDay1 && day1Set.size < 60) {
      day1Set.add(item.slug);
    }
  }
  const currentInCluster = () => list.filter((x) => day1Set.has(x.slug)).length;
  // 2. Fill remaining quota preferring informational then transactional pillars
  for (const item of list) {
    if (currentInCluster() >= quota) break;
    if (!day1Set.has(item.slug) && item.type === "informational") {
      day1Set.add(item.slug);
    }
  }
  for (const item of list) {
    if (currentInCluster() >= quota) break;
    if (!day1Set.has(item.slug)) {
      day1Set.add(item.slug);
    }
  }
  if (currentInCluster() !== quota) {
    throw new Error(`Cluster ${cid} Day-1 count=${currentInCluster()} != quota=${quota}`);
  }
}

const day1Items = RAW_ITEMS.filter((x) => day1Set.has(x.slug));
const vaultItems = RAW_ITEMS.filter((x) => !day1Set.has(x.slug));

if (day1Items.length !== 60 || vaultItems.length !== 240) {
  throw new Error(`Expected 60 Day-1 and 240 Vault, got ${day1Items.length} and ${vaultItems.length}`);
}

// Schedule 240 vault items over 120 consecutive days (2/day, 0 same-cluster collision, alternating T + I)
const vaultTrans = vaultItems.filter((x) => x.type === "transactional");
const vaultInfo = vaultItems.filter((x) => x.type === "informational");

// Build 120 pairs ensuring pair[0].cluster !== pair[1].cluster
const remainingT = [...vaultTrans];
const remainingI = [...vaultInfo];
const scheduledPairs = [];

// Greedy largest-cluster-first pairing to guarantee 0 same-cluster collisions across all 120 days
function countByCluster(arr) {
  const m = new Map();
  for (const x of arr) m.set(x.cluster, (m.get(x.cluster) || 0) + 1);
  return m;
}

for (let day = 1; day <= 120; day++) {
  const allRem = [...remainingT, ...remainingI];
  const counts = countByCluster(allRem);

  // Pick first item from the pool that has more items (prefer T then I to keep balanced)
  // Always prioritize the cluster with the highest remaining count so it never gets stranded at the end
  let firstPool = remainingT.length >= remainingI.length ? remainingT : remainingI;
  let secondPool = firstPool === remainingT ? remainingI : remainingT;

  firstPool.sort((a, b) => (counts.get(b.cluster) || 0) - (counts.get(a.cluster) || 0));
  const first = firstPool.shift();

  // If secondPool is empty, take from firstPool with different cluster
  const partnerPool = secondPool.some((x) => x.cluster !== first.cluster)
    ? secondPool
    : firstPool;

  partnerPool.sort((a, b) => (counts.get(b.cluster) || 0) - (counts.get(a.cluster) || 0));
  const idx = partnerPool.findIndex((x) => x.cluster !== first.cluster);
  if (idx === -1) {
    throw new Error(`Could not avoid same-cluster collision on day ${day}`);
  }
  const [second] = partnerPool.splice(idx, 1);

  const releaseDate = addDays(LAUNCH_DATE, day);
  scheduledPairs.push({ date: releaseDate, items: [first, second] });
}

// Build final ordered plan:
// 1. Day-1 with images (20)
// 2. Day-1 remaining transactional (12)
// 3. Day-1 informational (28)
// 4. Vault in chronological order of releaseAt (240)
const orderedFinal = [
  ...day1Items.filter((x) => x.requiresImage).map((x) => ({ ...x, seoStatus: "indexed", releaseAt: LAUNCH_DATE })),
  ...day1Items
    .filter((x) => !x.requiresImage && x.type === "transactional")
    .map((x) => ({ ...x, seoStatus: "indexed", releaseAt: LAUNCH_DATE })),
  ...day1Items
    .filter((x) => x.type === "informational")
    .map((x) => ({ ...x, seoStatus: "indexed", releaseAt: LAUNCH_DATE })),
];

for (const { date, items } of scheduledPairs) {
  for (const item of items) {
    orderedFinal.push({ ...item, seoStatus: "vault", releaseAt: date });
  }
}

// Assign sequential IDs & valid chronological relatedClusterSlugs (strictly target.releaseAt <= source.releaseAt)
const day1ByCluster = new Map();
for (const item of orderedFinal) {
  if (item.seoStatus === "indexed") {
    if (!day1ByCluster.has(item.cluster)) day1ByCluster.set(item.cluster, []);
    day1ByCluster.get(item.cluster).push(item.slug);
  }
}

const finalPlan = orderedFinal.map((item, idx) => {
  const sameClusterActive = (day1ByCluster.get(item.cluster) || []).filter((s) => s !== item.slug);
  const earlierSameCluster = orderedFinal
    .filter(
      (o) =>
        o.cluster === item.cluster &&
        o.slug !== item.slug &&
        o.releaseAt <= item.releaseAt
    )
    .map((o) => o.slug);

  const pool = Array.from(new Set([...sameClusterActive, ...earlierSameCluster]));
  const related = [];
  for (let k = 0; k < Math.min(4, pool.length); k++) {
    related.push(pool[(idx + k) % pool.length]);
  }
  const uniqueRel = Array.from(new Set(related));
  while (uniqueRel.length < 3) {
    const fallback = orderedFinal.find(
      (o) => o.seoStatus === "indexed" && o.slug !== item.slug && !uniqueRel.includes(o.slug)
    );
    if (fallback) uniqueRel.push(fallback.slug);
    else break;
  }

  return {
    id: idx + 1,
    type: item.type,
    transactionalSubtype: item.transactionalSubtype,
    cluster: item.cluster,
    slug: item.slug,
    primaryKeyword: item.primaryKeyword,
    secondaryKeywords: item.secondaryKeywords,
    searchIntentSummary: item.searchIntentSummary,
    title: item.title,
    metaDescription: item.metaDescription,
    relatedClusterSlugs: uniqueRel,
    amazonBrandsModels: item.amazonBrandsModels,
    targetWords: item.targetWords,
    minWords: item.minWords,
    requiresImage: item.requiresImage,
    uniqueVisualBrief: item.uniqueVisualBrief,
    seoStatus: item.seoStatus,
    releaseAt: item.releaseAt,
    status: "pending",
  };
});

fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
const compactLines = finalPlan.map((entry) => JSON.stringify(entry));
fs.writeFileSync(OUT_PATH, "[\n" + compactLines.join(",\n") + "\n]\n", "utf8");

console.log(`Generated ${OUT_PATH} with ${finalPlan.length} entries!`);
