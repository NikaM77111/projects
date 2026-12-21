/**
 * Menu – transcribed from the official menu PDF linked on the previous website
 * (cdn.website.dish.co/media/c9/9d/8366572/Speisekarte.pdf, retrieved 2026-12-21).
 * Obvious typos were corrected ("geogischen" → "georgischen", "gefühlt" → "gefüllt",
 * EN "geological spices" → "Georgian spices"). Discrepancies between the German and
 * English page of the PDF are listed in docs/OPEN-ITEMS.md and marked with `check`.
 * Prices in cents (EUR, incl. VAT). Edit here – the menu page renders from this file.
 */

export type Allergen = "A" | "C" | "D" | "E" | "G" | "H" | "L";

export const allergenLegend: Record<Allergen, { de: string; en: string }> = {
  A: { de: "Glutenhaltiges Getreide", en: "Cereals containing gluten" },
  C: { de: "Eier, Eierzeugnisse", en: "Eggs, egg products" },
  D: { de: "Fisch, Fischerzeugnisse", en: "Fish, fish products" },
  E: { de: "Erdnüsse", en: "Peanuts" },
  G: { de: "Milch, Milcherzeugnisse", en: "Milk, milk products" },
  H: { de: "Walnüsse, Haselnüsse", en: "Walnuts, hazelnuts" },
  L: { de: "Sellerie", en: "Celery" },
};

type L10n = { de: string; en: string };

export interface MenuItem {
  name: L10n;
  desc?: L10n;
  price: number;
  allergens?: Allergen[];
  vegan?: boolean;
  /** "auch vegan erhältlich" */
  veganOption?: boolean;
  spicy?: boolean;
  /** Internal: open question for the operator (not rendered) */
  check?: string;
}

export interface MenuSection {
  id: string;
  title: L10n;
  items: MenuItem[];
}

const same = (s: string): L10n => ({ de: s, en: s });

export const menu: MenuSection[] = [
  {
    id: "vorspeisen",
    title: { de: "Vorspeisen", en: "Starters" },
    items: [
      { name: { de: "Georgischer Salat", en: "Georgian Salad" }, price: 1450, allergens: ["H"],
        desc: { de: "Tomaten, Gurken, Zwiebeln, Peperoni, frischer Koriander, Petersilie mit georgischem grünen Pesto, Haselnüssen, Öl und Essig", en: "Tomatoes, cucumbers, onions, peppers, coriander, parsley in Georgian green pesto with hazelnuts, oil and vinegar" } },
      { name: same("Phkali Tcharchali"), price: 950, vegan: true, allergens: ["H"],
        desc: { de: "Rote Bete mit Walnusspaste, Essig, Chili, Knoblauch, frischem Koriander, georgischen Gewürzen", en: "Beetroot with walnut paste, vinegar, chili, garlic, fresh coriander, Georgian spices" } },
      { name: same("Phkali Ispanakhi"), price: 950, vegan: true, allergens: ["H"],
        desc: { de: "Spinat mit Walnusspaste, Essig, Chili, Knoblauch, frischem Koriander, georgischen Gewürzen", en: "Spinach with walnut paste, vinegar, chili, garlic, fresh coriander, Georgian spices" } },
      { name: same("Phkali Stapilo"), price: 950, vegan: true, allergens: ["H"],
        desc: { de: "Möhren mit Walnusspaste, Essig, Dill, Chili, Knoblauch, frischem Koriander, georgischen Gewürzen", en: "Carrots with walnut paste, vinegar, dill, chili, garlic, fresh coriander, Georgian spices" } },
      { name: same("Badrijani Nigvsit"), price: 1250, vegan: true, allergens: ["H"],
        check: "Beschreibung nennt Sellerie, Allergen L fehlt.",
        desc: { de: "Gebratene Auberginenrollen mit Walnusspaste (Zwiebeln, Sellerie, Chili, Knoblauch, Koriander) und georgischen Gewürzen", en: "Fried eggplant rolls with walnut paste (onion, celery, chili, garlic, coriander) and Georgian spices" } },
      { name: same("Gebjalia"), price: 1250, allergens: ["G"],
        desc: { de: "Käserollen nach georgischer Tradition, gefüllt mit Ricotta, verfeinert mit Minze, Knoblauch und mildem Chili, serviert in Sahnesoße", en: "Cheese rolls according to Georgian tradition, made with ricotta, refined with mint, garlic and mild chili, served in cream sauce" } },
      { name: same("Qatmis Salata"), price: 1450, allergens: ["C"],
        check: "Preis: deutsche Karte 14,50 €, englische Karte 12,50 €.",
        desc: { de: "Hühnerbrustfilet mit Radieschen, Dill, Lauchzwiebeln, Mayonnaise, Pfeffer und georgischen Gewürzen", en: "Chicken breast fillet with radishes, dill, spring onions, mayonnaise and pepper, Georgian spices" } },
      { name: same("Paprika Nadugit"), price: 1250, allergens: ["E", "G"],
        desc: { de: "Gebackene rote Spitzpaprika in Ricotta, Chili, Knoblauch, serviert mit Rucola und Erdnüssen", en: "Baked red pointed peppers in ricotta, chili, garlic, served with rocket and peanuts" } },
      { name: same("Mchadi da Kveli"), price: 1150, allergens: ["G"],
        desc: { de: "Maismehlbrötchen, serviert mit Käse", en: "Cornmeal rolls served with cheese" } },
      { name: same("Pkhalis Assorti"), price: 2190, allergens: ["H", "C"], veganOption: true,
        desc: { de: "Mix von fünf verschiedenen Salaten für 2 Personen", en: "Mix of five salads for 2 persons" } },
    ],
  },
  {
    id: "suppen",
    title: { de: "Suppen", en: "Soups" },
    items: [
      { name: same("Sup Kharcho"), price: 950, allergens: ["L"], spicy: true,
        desc: { de: "Kalbfleischsuppe mit Reis, Zwiebeln, Sellerie, Tomaten, Gewürzen, Knoblauch, Koriander, Petersilie, Dill", en: "Veal soup with rice, onion, celery, tomatoes, Georgian spices, garlic, coriander, parsley and dill" } },
      { name: same("Chikhirtma"), price: 850, allergens: ["A", "G", "C"],
        desc: { de: "Erfrischende Hähnchenfilet-Brühe mit Knoblauch und Koriander", en: "Refreshing chicken fillet broth with garlic and coriander" } },
      { name: same("Borsch’"), price: 800, vegan: true, allergens: ["L"],
        desc: { de: "Weißkohl, Rote Bete, Sellerie, Möhren, Kartoffeln, Tomaten", en: "White cabbage, beetroot, celery, carrots, potatoes, tomatoes" } },
    ],
  },
  {
    id: "teiggerichte",
    title: { de: "Teiggerichte", en: "Dough dishes" },
    items: [
      { name: same("Imeruli Khachapuri"), price: 1350, allergens: ["A", "C", "G"],
        desc: { de: "Im Steinofen gebackenes, rundes Fladenbrot aus Hefeteig, gefüllt mit Käse", en: "Round flatbread made from yeast dough, baked in a stone oven and filled with cheese" } },
      { name: same("Megruli Khachapuri"), price: 1450, allergens: ["A", "C", "G"],
        desc: { de: "Im Steinofen gebackenes, rundes Fladenbrot aus Hefeteig, gefüllt und überbacken mit Käse und Eigelb", en: "Round flatbread made from yeast dough baked in a stone oven, filled and gratinated with cheese and egg yolk" } },
      { name: same("Acharuli Khachapuri"), price: 1450, allergens: ["A", "C", "G"],
        desc: { de: "Im Steinofen gebackenes Hefeteigschiffchen, gefüllt mit Weichkäse und mit Ei garniert", en: "Yeast dough boat baked in a stone oven, filled with soft cheese and garnished with egg" } },
      { name: same("Lobiani"), price: 1450, vegan: true, allergens: ["A"],
        desc: { de: "Im Steinofen gebackenes, rundes Hefefladenbrot, gefüllt mit pürierten roten Bohnen und angebratenen Zwiebeln", en: "Round yeast flatbread baked in a stone oven, filled with puréed red beans and fried onions" } },
      { name: same("Khabidzgina"), price: 1450, allergens: ["A", "C", "G"],
        desc: { de: "Im Steinofen gebackenes, rundes Hefefladenbrot, gefüllt mit pürierten Kartoffeln und Käse, Butter", en: "Round yeast flatbread baked in a stone oven, filled with puréed potatoes and cheese, butter" } },
      { name: same("Pkhlovana"), price: 1450, allergens: ["A", "G"],
        desc: { de: "Im Steinofen gebackenes, rundes Fladenbrot aus Hefeteig, gefüllt mit Käse und Spinat, Koriander, Dill und Lauchzwiebeln", en: "Round flatbread made from yeast dough baked in a stone oven, filled with cheese and spinach, coriander, dill and spring onions" } },
      { name: same("Kubdari"), price: 1690, allergens: ["A"], spicy: true,
        check: "Nur die englische Karte kennzeichnet Kubdari als scharf (SPICY).",
        desc: { de: "Im Steinofen gebackenes, rundes Hefefladenbrot, gefüllt mit grob gehacktem Kalbfleisch, Zwiebeln, Knoblauch, georgischen Gewürzen und Chili", en: "Round yeast flatbread baked in a stone oven, filled with coarsely chopped veal, onion, garlic, Georgian spices and chili" } },
      { name: { de: "Khinkali mit Fleisch", en: "Khinkali with meat" }, price: 1450, allergens: ["A"],
        desc: { de: "5 Stück traditionelle georgische gekochte Teigtaschen mit Hackfleisch (Rind und Schwein), Kräutern (u. a. Koriander), georgischen Gewürzen", en: "5 traditional Georgian boiled dumplings with minced meat (beef and pork), herbs (coriander etc.), Georgian spices" } },
      { name: same("Khinkali Golden Fleece"), price: 1690, allergens: ["A"],
        desc: { de: "5 Stück traditionelle georgische gekochte Teigtaschen mit Hackfleisch (Rind und Lamm), Estragon, Koriander, georgischen Gewürzen", en: "5 traditional Georgian boiled dumplings with minced meat (beef and lamb), tarragon, coriander, Georgian spices" } },
      { name: { de: "Khinkali mit Käse", en: "Khinkali with cheese" }, price: 1450, allergens: ["A", "G"],
        desc: { de: "5 Stück traditionelle georgische gekochte Teigtaschen mit Käse, Schmand und Butter", en: "5 traditional Georgian boiled dumplings with cheese, sour cream and butter" } },
    ],
  },
  {
    id: "hauptspeisen",
    title: { de: "Hauptspeisen", en: "Main dishes" },
    items: [
      { name: same("Adjapsandali"), price: 1550, vegan: true, spicy: true,
        desc: { de: "Vegetarischer Eintopf mit geschmorten Auberginen, Paprika, Kartoffeln, Knoblauch, Zwiebeln, Tomaten, verfeinert mit georgischen Gewürzen sowie frischem Koriander", en: "Vegetarian stew with braised eggplant, peppers, potatoes, garlic, onions and tomatoes, refined with Georgian spices and fresh coriander" } },
      { name: same("Chanakhi"), price: 1850, spicy: true,
        desc: { de: "Lammfleischeintopf mit geschmorten Auberginen, Paprika, Kartoffeln, Knoblauch, Zwiebeln in Tomatensoße mit georgischen Gewürzen sowie frischem Koriander", en: "Lamb stew with braised eggplant, peppers, potato, garlic, onions in tomato sauce with Georgian spices and fresh coriander" } },
      { name: same("Chashushuli"), price: 2050, spicy: true,
        desc: { de: "Gebratenes Kalbfleischgulasch mit gegärten Tomaten, Zwiebeln, Knoblauch, georgischen Gewürzen und frischem Koriander, dazu Babykartoffeln", en: "Roasted veal goulash with cooked tomatoes, onions, garlic, Georgian spices and fresh coriander, with baby potatoes" },
        check: "DE-Karte: „gegärten Tomaten“, EN-Karte: „cooked tomatoes“ – bitte klären (gegärt = fermentiert?)." },
      { name: same("Lobio Qotanshi"), price: 1450, allergens: ["L"],
        desc: { de: "Traditioneller Rote-Bohnen-Eintopf, Sellerie, angebratene Zwiebeln, Knoblauch, Petersilie, Koriander, dazu hausgemachtes Mzhave", en: "Traditional red bean stew, celery, fried onions, garlic, parsley, coriander, with homemade mzhave" } },
      { name: same("Ojakhuri Soko"), price: 1750, vegan: true,
        check: "Nur die deutsche Karte kennzeichnet das Gericht als VEGAN.",
        desc: { de: "Bratkartoffeln mit geschnitzelten Champignons, Paprika, Zwiebeln, georgischen Gewürzen und frischem Koriander", en: "Fried potatoes with chopped mushrooms, peppers, onions, Georgian spices and fresh coriander" } },
      { name: same("Oraguli Bajeshi"), price: 2200, allergens: ["H"],
        check: "Lachsgericht ohne Allergen D (Fisch).",
        desc: { de: "Gebratenes Lachsfilet, serviert mit traditioneller kalter Walnusssoße, georgischen Gewürzen und Safran", en: "Fried salmon fillet served with traditional cold walnut sauce, Georgian spices and saffron" } },
      { name: same("Shkmeruli"), price: 2150, allergens: ["G"], spicy: true,
        desc: { de: "Gebratenes Stubenküken auf Sahne-Knoblauch-Chilisoße", en: "Fried spring chicken in cream, garlic and chili sauce" } },
      { name: same("Tabaka Makvlit"), price: 2150,
        desc: { de: "Gebratenes Stubenküken auf kalter Brombeersoße", en: "Fried spring chicken with cold blackberry sauce" } },
      { name: same("Soko Golden Fleece"), price: 1400,
        desc: { de: "Gebackene Champignons, überbacken mit hausgemachtem Pesto", en: "Baked mushrooms topped with homemade pesto" } },
    ],
  },
  {
    id: "grill",
    title: { de: "Grillgerichte", en: "Grill dishes" },
    items: [
      { name: { de: "Mtsvadi Schwein", en: "Mtsvadi Pork" }, price: 2250, allergens: ["A"],
        desc: { de: "Schweinefiletspieß, dazu Bratkartoffeln und Gemüsebeilage", en: "Pork fillet skewer with fried potatoes and vegetables" } },
      { name: { de: "Mtsvadi Huhn", en: "Mtsvadi Chicken" }, price: 1950, allergens: ["A"],
        desc: { de: "Hähnchenfiletspieß, dazu Bratkartoffeln und Gemüsebeilage", en: "Chicken fillet skewer with potatoes and vegetables" } },
      { name: { de: "Mtsvadi Lamm", en: "Mtsvadi Lamb" }, price: 2450, allergens: ["A"],
        desc: { de: "Lammfiletspieß, dazu Bratkartoffeln und Gemüsebeilage", en: "Lamb fillet skewer with potatoes and vegetables" } },
      { name: { de: "Mtsvadi Lachs", en: "Mtsvadi Salmon" }, price: 2450, allergens: ["A"],
        check: "Lachsgericht ohne Allergen D (Fisch).",
        desc: { de: "Lachsfiletspieß, dazu Bratkartoffeln und Gemüsebeilage", en: "Salmon fillet skewer with potatoes and vegetables" } },
      { name: same("Kababi"), price: 1950, allergens: ["A"],
        check: "Allergen A nur auf der englischen Karte angegeben.",
        desc: { de: "Gegrilltes Hackfleisch aus Schwein und Rind, dazu Bratkartoffeln und Gemüsebeilage", en: "Grilled minced pork and beef with potatoes and vegetables" } },
    ],
  },
  {
    id: "beilagen",
    title: { de: "Beilagen", en: "Side dishes" },
    items: [
      { name: { de: "Buchweizen", en: "Buckwheat" }, price: 700 },
      { name: { de: "Bratkartoffeln", en: "Fried potatoes" }, price: 750 },
      { name: same("Mjaves Assorti"), price: 800, vegan: true,
        desc: { de: "Eingelegter Gemüsemix nach georgischer Art", en: "Georgian-style pickled vegetable mix" } },
      { name: same("Puri"), price: 350, allergens: ["A"],
        desc: { de: "Hausgemachtes geschnittenes Brot", en: "Homemade Georgian sliced bread" } },
      { name: same("Shotis Puri"), price: 350, allergens: ["A"],
        desc: { de: "Hausgemachtes traditionelles Brötchen", en: "Homemade traditional Georgian bread" } },
      { name: { de: "Grillgemüse", en: "Grilled vegetables" }, price: 1100 },
    ],
  },
  {
    id: "desserts",
    title: { de: "Desserts", en: "Desserts" },
    items: [
      { name: same("Tatara"), price: 800, allergens: ["A", "C", "G"],
        desc: { de: "Traditionelles georgisches Dessert aus Traubensaft und Mehl", en: "Traditional Georgian dessert made from grape juice and flour" } },
      { name: same("Matsoni Taplit"), price: 650, allergens: ["H", "G"],
        desc: { de: "Joghurt, gebratene Walnüsse und Honig", en: "Yogurt, fried walnuts and honey" } },
      { name: same("Tartaletka"), price: 650, allergens: ["A", "C", "G"],
        desc: { de: "Tartelette mit Buttercreme und verschiedenem Obst", en: "Tartlet with butter cream and various fruits" } },
      { name: same("Napoleon"), price: 750, allergens: ["A", "G"],
        desc: { de: "Blätterteiggebäck mit gekochter Cremefüllung und Waldbeeren", en: "Puff pastry with a cooked cream filling and wild berries" } },
      { name: { de: "Dessertplatte", en: "Dessert plate" }, price: 2250,
        desc: { de: "Mix aus Tatara, Matsoni, Tartaletka und Napoleon", en: "Mix of Tatara, Matsoni, Tartaletka and Napoleon" } },
    ],
  },
];

export const menuSource = {
  url: "https://cdn.website.dish.co/media/c9/9d/8366572/Speisekarte.pdf",
  retrieved: "2026-12-21",
};
