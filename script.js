// PAGE NAVIGATION: switches visible lesson sections and updates the active menu item.
function showPage(pageName, clickedButton) {
  let pages = document.querySelectorAll(".page");
  pages.forEach(function (page) {
    page.style.display = "none";
  });

  document.getElementById(pageName).style.display = "block";

  let header = document.querySelector("header");
  header.style.display = "block";

  document.querySelectorAll(".nav-list button").forEach(function (button) {
    button.classList.remove("active");
  });
  if (clickedButton) clickedButton.classList.add("active");

  document.querySelectorAll(".balance-nav a").forEach(function (link) {
    link.classList.remove("active");
    link.removeAttribute("aria-current");
  });

  if (clickedButton && clickedButton.closest && clickedButton.closest(".balance-nav")) {
    clickedButton.classList.add("active");
    clickedButton.setAttribute("aria-current", "page");
  } else if (pageName === "balancing" || pageName === "balance-half") {
    const activeLessonLink = document.querySelector('.balance-nav a[href="#' + pageName + '"]');
    if (activeLessonLink) {
      activeLessonLink.classList.add("active");
      activeLessonLink.setAttribute("aria-current", "page");
    }
  }
  window.scrollTo(0, 0);
}

// TEXTBOOK SOLUTIONS: expands or collapses the additional worked-solution panel.
function toggleAddedSolution(button) {
  const panel = button.nextElementSibling;
  const isOpen = panel.classList.toggle("is-visible");
  button.setAttribute("aria-expanded", String(isOpen));
  button.textContent = isOpen ? "Hide Solution" : "Show Solution";
}

// PERIODIC TABLE DATA: element names, symbols, atomic numbers, and categories.
const elementRows = [
  "1|H|Hydrogen|nonmetal", "2|He|Helium|noble",
  "3|Li|Lithium|alkali", "4|Be|Beryllium|alkaline", "5|B|Boron|metalloid", "6|C|Carbon|nonmetal", "7|N|Nitrogen|nonmetal", "8|O|Oxygen|nonmetal", "9|F|Fluorine|halogen", "10|Ne|Neon|noble",
  "11|Na|Sodium|alkali", "12|Mg|Magnesium|alkaline", "13|Al|Aluminium|post", "14|Si|Silicon|metalloid", "15|P|Phosphorus|nonmetal", "16|S|Sulfur|nonmetal", "17|Cl|Chlorine|halogen", "18|Ar|Argon|noble",
  "19|K|Potassium|alkali", "20|Ca|Calcium|alkaline", "21|Sc|Scandium|transition", "22|Ti|Titanium|transition", "23|V|Vanadium|transition", "24|Cr|Chromium|transition", "25|Mn|Manganese|transition", "26|Fe|Iron|transition", "27|Co|Cobalt|transition", "28|Ni|Nickel|transition", "29|Cu|Copper|transition", "30|Zn|Zinc|transition", "31|Ga|Gallium|post", "32|Ge|Germanium|metalloid", "33|As|Arsenic|metalloid", "34|Se|Selenium|nonmetal", "35|Br|Bromine|halogen", "36|Kr|Krypton|noble",
  "37|Rb|Rubidium|alkali", "38|Sr|Strontium|alkaline", "39|Y|Yttrium|transition", "40|Zr|Zirconium|transition", "41|Nb|Niobium|transition", "42|Mo|Molybdenum|transition", "43|Tc|Technetium|transition", "44|Ru|Ruthenium|transition", "45|Rh|Rhodium|transition", "46|Pd|Palladium|transition", "47|Ag|Silver|transition", "48|Cd|Cadmium|transition", "49|In|Indium|post", "50|Sn|Tin|post", "51|Sb|Antimony|metalloid", "52|Te|Tellurium|metalloid", "53|I|Iodine|halogen", "54|Xe|Xenon|noble",
  "55|Cs|Caesium|alkali", "56|Ba|Barium|alkaline", "57|La|Lanthanum|lanthanide", "58|Ce|Cerium|lanthanide", "59|Pr|Praseodymium|lanthanide", "60|Nd|Neodymium|lanthanide", "61|Pm|Promethium|lanthanide", "62|Sm|Samarium|lanthanide", "63|Eu|Europium|lanthanide", "64|Gd|Gadolinium|lanthanide", "65|Tb|Terbium|lanthanide", "66|Dy|Dysprosium|lanthanide", "67|Ho|Holmium|lanthanide", "68|Er|Erbium|lanthanide", "69|Tm|Thulium|lanthanide", "70|Yb|Ytterbium|lanthanide", "71|Lu|Lutetium|lanthanide", "72|Hf|Hafnium|transition", "73|Ta|Tantalum|transition", "74|W|Tungsten|transition", "75|Re|Rhenium|transition", "76|Os|Osmium|transition", "77|Ir|Iridium|transition", "78|Pt|Platinum|transition", "79|Au|Gold|transition", "80|Hg|Mercury|transition", "81|Tl|Thallium|post", "82|Pb|Lead|post", "83|Bi|Bismuth|post", "84|Po|Polonium|post", "85|At|Astatine|halogen", "86|Rn|Radon|noble",
  "87|Fr|Francium|alkali", "88|Ra|Radium|alkaline", "89|Ac|Actinium|actinide", "90|Th|Thorium|actinide", "91|Pa|Protactinium|actinide", "92|U|Uranium|actinide", "93|Np|Neptunium|actinide", "94|Pu|Plutonium|actinide", "95|Am|Americium|actinide", "96|Cm|Curium|actinide", "97|Bk|Berkelium|actinide", "98|Cf|Californium|actinide", "99|Es|Einsteinium|actinide", "100|Fm|Fermium|actinide", "101|Md|Mendelevium|actinide", "102|No|Nobelium|actinide", "103|Lr|Lawrencium|actinide", "104|Rf|Rutherfordium|transition", "105|Db|Dubnium|transition", "106|Sg|Seaborgium|transition", "107|Bh|Bohrium|transition", "108|Hs|Hassium|transition", "109|Mt|Meitnerium|transition", "110|Ds|Darmstadtium|transition", "111|Rg|Roentgenium|transition", "112|Cn|Copernicium|transition", "113|Nh|Nihonium|post", "114|Fl|Flerovium|post", "115|Mc|Moscovium|post", "116|Lv|Livermorium|post", "117|Ts|Tennessine|halogen", "118|Og|Oganesson|noble"
];

// ELEMENT DESCRIPTIONS: short facts shown when an element is selected.
const elementNotes = {
  H: ["Found in water and in almost all organic compounds; also occurs in stars.", "Used to make ammonia, refine petroleum and fuel some rockets and fuel cells."],
  He: ["Found in natural-gas deposits and in trace amounts in the atmosphere.", "Used in balloons, MRI cooling systems, leak detection and scientific equipment."],
  Li: ["Occurs in minerals such as spodumene and in salt brines.", "Used in rechargeable batteries, lightweight alloys and some medicines."],
  Be: ["Found in minerals such as beryl and bertrandite.", "Used in aerospace components, X-ray windows and specialised copper alloys."],
  B: ["Found in borate minerals such as borax and kernite.", "Used in heat-resistant glass, detergents, fibreglass and semiconductor materials."],
  C: ["Found in living things, carbon dioxide, coal, graphite and diamond.", "Essential to life; used in fuels, steelmaking, pencils, filters and diamond tools."],
  N: ["Makes up about 78% of Earth's atmosphere; also occurs in soil and living organisms.", "Used to make fertilisers and ammonia; liquid nitrogen cools and preserves materials."],
  O: ["Makes up about 21% of the atmosphere and is present in water and rocks.", "Needed for respiration; used in medical oxygen, steelmaking and welding."],
  F: ["Found in minerals such as fluorite and fluorapatite; not found freely in nature.", "Fluoride compounds are used in toothpaste; fluorine compounds are used in some industrial materials."],
  Ne: ["Present in very small amounts in Earth's atmosphere.", "Used in illuminated signs, indicator lamps and specialised lasers."],
  Na: ["Found in seawater and minerals such as halite (rock salt).", "Sodium compounds are used in food, soap, glass and chemical manufacturing."],
  Mg: ["Found in seawater and minerals such as magnesite and dolomite.", "Used in lightweight alloys, flares and fireworks; essential in chlorophyll."],
  Al: ["Extracted mainly from bauxite ore.", "Used in cans, foil, aircraft, vehicles, buildings and electrical cables."],
  Si: ["Found in sand, quartz and many silicate rocks.", "Used in computer chips, solar cells, glass and concrete."],
  P: ["Found in phosphate rocks and in bones, teeth and DNA.", "Used in fertilisers, safety matches and many biological molecules."],
  S: ["Found in volcanic areas, sulfide ores and underground deposits.", "Used to make sulfuric acid, fertilisers, rubber and some medicines."],
  Cl: ["Found as chloride salts in seawater and rock salt.", "Used to disinfect drinking water and swimming pools and to make many chemicals."],
  Ar: ["Present in small amounts in Earth's atmosphere.", "Used in welding shields, light bulbs and laboratory equipment."],
  K: ["Found in minerals and in soil; potassium ions occur in plant cells and foods.", "Potassium compounds are used in fertilisers, soaps and some medicines."],
  Ca: ["Found in limestone, chalk, gypsum, shells, bones and teeth.", "Used in cement and plaster; calcium is important for bones and teeth."],
  Fe: ["Found in iron ores such as hematite and magnetite.", "Used mainly to make steel for buildings, tools, machines and vehicles."],
  Cu: ["Found in ores such as chalcopyrite and in some native copper deposits.", "Used in electrical wiring, plumbing, coins and electronic components."],
  Zn: ["Found in ores such as sphalerite.", "Used to galvanise steel, make brass, batteries and some dietary supplements."],
  Ag: ["Found in native silver and ores such as argentite.", "Used in jewellery, electrical contacts, mirrors and some medical materials."],
  Sn: ["Found mainly in cassiterite ore.", "Used to coat steel food cans, make solder and produce bronze."],
  I: ["Found in seawater, seaweed and underground brines; concentrated in some mineral deposits.", "Used in antiseptics, medical imaging compounds and iodised salt."],
  Au: ["Found in quartz veins, rocks and river placer deposits.", "Used in jewellery, electronics, dentistry and investment."],
  Hg: ["Occurs in cinnabar ore; natural mercury is uncommon.", "Used in some scientific instruments and industrial processes; toxic, so use is restricted."],
  Pb: ["Found mainly in galena ore.", "Used in lead-acid batteries and radiation shielding; lead is toxic."],
  U: ["Found in uranium ores such as uraninite.", "Used as fuel in nuclear power reactors and in scientific research."],
  "26": ["Found in iron ores such as hematite and magnetite.", "Used mainly to make steel for buildings, tools, machines and vehicles."],
  Sc: ["Found in small amounts in minerals such as thortveitite and in some rare-earth ores.", "Used in high-performance aluminium alloys, sports equipment and specialised lighting."],
  Ti: ["Found in minerals such as rutile and ilmenite.", "Used in strong, lightweight aircraft parts, medical implants, paints and corrosion-resistant equipment."],
  V: ["Found in vanadium-bearing ores and some iron ores.", "Used to strengthen steel and in some large-scale energy-storage batteries."],
  Cr: ["Found mainly in chromite ore.", "Used to make stainless steel, protective metal coatings and pigments."],
  Mn: ["Found in minerals such as pyrolusite and in ocean-floor deposits.", "Used in steelmaking, dry-cell batteries and some fertilisers."],
  Co: ["Found in cobalt-bearing ores, often alongside nickel and copper.", "Used in rechargeable batteries, superalloys and strong permanent magnets."],
  Ni: ["Found in laterite and sulfide ores.", "Used in stainless steel, rechargeable batteries, coins and corrosion-resistant alloys."],
  Ga: ["Occurs in trace amounts in bauxite and zinc ores; recovered during metal refining.", "Used in LEDs, laser diodes, solar cells and semiconductor devices."],
  Ge: ["Found in trace amounts in zinc ores and some coal deposits.", "Used in fibre-optic systems, infrared optics and semiconductor devices."],
  As: ["Found in minerals such as arsenopyrite.", "Used in some specialised semiconductors; many arsenic compounds are highly toxic."],
  Se: ["Found in trace amounts in sulfide ores and recovered during copper refining.", "Used in glassmaking, photocells, solar cells and some electronic components."],
  Br: ["Found as bromide salts in seawater and underground brines.", "Used in flame-retardant materials, photography chemicals and water-treatment products."],
  Kr: ["Present in trace amounts in Earth's atmosphere.", "Used in specialised lamps, photographic flash equipment and some lasers."],
  Rb: ["Found in trace amounts in minerals such as lepidolite and pollucite.", "Used in atomic clocks, research instruments and specialised vacuum tubes."],
  Sr: ["Found in minerals such as celestite and strontianite.", "Used to produce red colours in fireworks and in some ceramic and glass materials."],
  Y: ["Found in rare-earth minerals such as monazite and xenotime.", "Used in LED phosphors, lasers, ceramics and high-temperature superconductors."],
  Zr: ["Found mainly in zircon sand and the mineral baddeleyite.", "Used in nuclear-reactor cladding, ceramics and corrosion-resistant equipment."],
  Nb: ["Found in minerals such as columbite and pyrochlore.", "Used in strong steel alloys, superconducting magnets and aerospace components."],
  Mo: ["Found mainly in molybdenite ore.", "Used to strengthen steel, make industrial catalysts and manufacture high-temperature parts."],
  Tc: ["Does not occur naturally in significant amounts; produced in nuclear reactors.", "Used in medical imaging, especially technetium-99m, and in scientific research."],
  Ru: ["Found in tiny amounts in platinum-group metal ores.", "Used in electrical contacts, catalysts and wear-resistant alloys."],
  Rh: ["Found with platinum and other platinum-group metals in ores.", "Used mainly in catalytic converters, jewellery plating and chemical catalysts."],
  Pd: ["Found in platinum-group metal ores and some nickel-copper ores.", "Used in catalytic converters, electronics, dentistry and chemical catalysts."],
  Cd: ["Found mainly in the zinc ore sphalerite as a by-product.", "Used in some rechargeable batteries, pigments and protective coatings; toxic uses are restricted."],
  In: ["Found in trace amounts in zinc ores, especially sphalerite.", "Used in touchscreens and flat-panel displays as indium tin oxide, and in solders."],
  Sb: ["Found mainly in stibnite ore.", "Used in flame-retardant materials, alloys and some semiconductor devices."],
  Te: ["Found in trace amounts in copper and gold ores.", "Used in solar panels, thermoelectric devices and metal alloys."],
  Xe: ["Present in tiny amounts in Earth's atmosphere.", "Used in camera flash lamps, specialised lighting, ion propulsion and medical anaesthesia in limited settings."],
  Cs: ["Found in pollucite ore.", "Used in highly accurate atomic clocks and specialised drilling fluids."],
  Ba: ["Found in minerals such as barite and witherite.", "Barium sulfate is used in medical X-ray imaging and drilling fluids; some compounds colour fireworks green."],
  La: ["Found in rare-earth minerals such as monazite and bastnäsite.", "Used in camera lenses, rechargeable-battery alloys and petroleum-refining catalysts."],
  Ce: ["Found in monazite and bastnäsite ores.", "Used in glass polishing powders, catalytic converters and lighter flints."],
  Pr: ["Found in rare-earth mineral ores, especially monazite and bastnäsite.", "Used in strong magnets, aircraft-alloy materials and coloured glass."],
  Nd: ["Found in monazite and bastnäsite ores.", "Used in powerful permanent magnets for headphones, motors, wind turbines and speakers."],
  Pm: ["Extremely rare in nature; mainly produced by uranium fission in reactors.", "Used in specialised research and some compact nuclear batteries."],
  Sm: ["Found in monazite and bastnäsite ores.", "Used in samarium-cobalt magnets, some cancer-treatment research and reactor control materials."],
  Eu: ["Found in rare-earth ores such as monazite and bastnäsite.", "Used in red and blue phosphors for displays and in anti-counterfeiting inks."],
  Gd: ["Found in monazite and other rare-earth minerals.", "Used in MRI contrast compounds, neutron shielding and specialised magnets."],
  Tb: ["Found in rare-earth mineral ores.", "Used in green display phosphors, solid-state devices and specialised magnets."],
  Dy: ["Found in rare-earth ores such as xenotime and monazite.", "Used to improve high-temperature permanent magnets in electric motors and wind turbines."],
  Ho: ["Found in small amounts in rare-earth minerals.", "Used in certain lasers, specialised magnets and scientific research."],
  Er: ["Found in minerals such as xenotime and euxenite.", "Used in fibre-optic amplifiers, lasers and pink-coloured glass."],
  Tm: ["Found in very small amounts in rare-earth mineral ores.", "Used in specialised lasers, portable X-ray sources and research."],
  Yb: ["Found in monazite and other rare-earth minerals.", "Used in fibre lasers, atomic clocks and some stainless-steel alloys."],
  Lu: ["Found in small amounts in monazite and other rare-earth ores.", "Used in medical research, PET detector crystals and specialised catalysts."],
  Hf: ["Found together with zirconium in zircon minerals.", "Used in nuclear control rods, microchips and heat-resistant superalloys."],
  Ta: ["Found mainly in tantalite and coltan ores.", "Used in capacitors for electronics, surgical implants and corrosion-resistant equipment."],
  W: ["Found mainly in wolframite and scheelite ores.", "Used in hard cutting tools, high-temperature alloys and electrical contacts."],
  Re: ["Found in trace amounts in molybdenite ores.", "Used in high-temperature jet-engine superalloys and petroleum-refining catalysts."],
  Os: ["Found in tiny amounts in platinum-group metal ores.", "Used in very hard alloys, specialised electrical contacts and research."],
  Ir: ["Found in platinum-group metal ores and some meteorites.", "Used in spark plugs, crucibles and corrosion-resistant electrical contacts."],
  Pt: ["Found in native deposits and platinum-group metal ores.", "Used in catalytic converters, jewellery, laboratory equipment and some cancer medicines."],
  Tl: ["Found in trace amounts in sulfide ores, especially those of lead and zinc.", "Used in specialised electronic and optical materials; highly toxic and tightly controlled."],
  Bi: ["Found in bismuthinite ore and as a by-product of lead, copper and tin refining.", "Used in low-melting alloys, some medicines and lead-free solder."],
  Po: ["Occurs in minute traces in uranium ores as part of radioactive decay chains.", "Used mainly in scientific research and specialised devices; it is extremely radioactive and toxic."],
  At: ["Occurs only in tiny traces in uranium and thorium decay chains; usually made in laboratories.", "Used only in research, including studies of targeted alpha-particle cancer treatments."],
  Rn: ["Formed naturally by radioactive decay of uranium and radium in rocks and soil.", "Used in limited scientific research; it is radioactive and can accumulate indoors as a health hazard."],
  Fr: ["Occurs in minute traces in uranium ores from radioactive decay.", "Has no practical commercial use; studied in specialised atomic-physics research."],
  Ra: ["Occurs in tiny amounts in uranium ores as a radioactive decay product.", "Used historically in luminous paints; now mainly used in carefully controlled research."],
  Ac: ["Occurs in trace amounts in uranium ores; most usable material is produced in reactors.", "Used in scientific research and in targeted alpha-particle cancer-treatment research."],
  Th: ["Found in minerals such as monazite and thorite.", "Studied as a potential nuclear fuel and used in specialised scientific materials."],
  Pa: ["Occurs in tiny amounts in uranium ores as part of radioactive decay chains.", "Used almost exclusively for nuclear research."],
  Np: ["Produced in nuclear reactors; tiny traces can occur in uranium ores.", "Used mainly in nuclear research and as a precursor for producing other actinides."],
  Pu: ["Produced in nuclear reactors; only tiny natural traces occur.", "Used in nuclear fuel and specialised radioisotope power sources."],
  Am: ["Produced in nuclear reactors.", "Americium-241 is used in many household smoke detectors and in industrial measuring devices."],
  Cm: ["Produced in nuclear reactors and specialised laboratories.", "Used mainly in scientific research and as a source of alpha particles in some instruments."],
  Bk: ["Made artificially in nuclear reactors or particle laboratories.", "Used only for scientific research and for producing heavier elements."],
  Cf: ["Made in specialised nuclear reactors.", "Californium-252 is used as a neutron source in reactor start-up, material analysis and some cancer-treatment applications."],
  Es: ["Produced in very small amounts in high-flux nuclear reactors.", "Used only for scientific research."],
  Fm: ["Produced artificially in nuclear reactions.", "Used only for scientific research; too little is made for practical applications."],
  Md: ["Produced artificially in particle or nuclear-reaction experiments.", "Used only for scientific research."],
  No: ["Produced artificially in particle accelerators.", "Used only for scientific research."],
  Lr: ["Produced artificially in particle accelerators.", "Used only for scientific research."],
  Rf: ["Made artificially in particle accelerators; no stable natural deposits are known.", "Used only for research into superheavy elements."],
  Db: ["Made artificially in particle accelerators.", "Used only for scientific research."],
  Sg: ["Made artificially in particle accelerators.", "Used only for scientific research into the properties of superheavy elements."],
  Bh: ["Made artificially in particle accelerators.", "Used only for scientific research."],
  Hs: ["Made artificially in particle accelerators.", "Used only for scientific research."],
  Mt: ["Made artificially in particle accelerators in extremely small amounts.", "Used only for scientific research."],
  Ds: ["Made artificially in particle accelerators.", "Used only for scientific research."],
  Rg: ["Made artificially in particle accelerators.", "Used only for scientific research."],
  Cn: ["Made artificially in particle accelerators.", "Used only for scientific research."],
  Nh: ["Made artificially in particle accelerators.", "Used only for scientific research."],
  Fl: ["Made artificially in particle accelerators.", "Used only for scientific research."],
  Mc: ["Made artificially in particle accelerators.", "Used only for scientific research."],
  Lv: ["Made artificially in particle accelerators.", "Used only for scientific research."],
  Ts: ["Made artificially in particle accelerators.", "Used only for scientific research."],
  Og: ["Made artificially in particle accelerators; only a few atoms have been produced.", "Used only for scientific research; no everyday applications are known."]
};

const categoryNotes = {
  alkali: ["Found combined in minerals or dissolved as ions in natural waters; these metals are highly reactive and are not found free in nature.", "Used in specialised batteries, chemical manufacture, glassmaking or research, depending on the element."],
  alkaline: ["Found in minerals such as carbonates, sulfates and silicates; not usually found as free metals in nature.", "Used in alloys, construction materials, fireworks and specialised industrial products."],
  transition: ["Usually found in rocks and mineral ores, often combined with sulfur or oxygen.", "Used in alloys, machinery, electronics, catalysts, coins and industrial equipment."],
  post: ["Found in minerals and ores in Earth's crust; some occur only in tiny amounts.", "Used in electronics, alloys, glassmaking or other specialised industrial applications."],
  metalloid: ["Found in minerals in Earth's crust, commonly combined with oxygen or sulfur.", "Used in semiconductors, glass, metal alloys and electronic components."],
  nonmetal: ["Found in the atmosphere, water, minerals and living organisms, depending on the element.", "Important in life processes and used in fertilisers, chemicals, fuels and industrial materials."],
  halogen: ["Found mainly as salts or minerals because these elements are very reactive.", "Used in water treatment, medicines, disinfectants and chemical manufacturing."],
  noble: ["Found as small amounts of gases in Earth's atmosphere; some also occur in natural-gas deposits.", "Used in lighting, lasers, protective atmospheres and specialised scientific equipment."],
  lanthanide: ["Found together in rare-earth mineral ores such as monazite and bastnäsite.", "Used in strong magnets, screens, rechargeable batteries, glass polishing and specialised electronics."],
  actinide: ["Most are radioactive; some occur in uranium or thorium ores, while many are made in nuclear reactors or laboratories.", "Used mainly in nuclear science, research and specialised power sources; several have very limited practical use."]
};

// PERIODIC TABLE POSITIONS: maps each element to its period and group coordinates.
const elementPositions = {};
function putPosition(period, group, atomic) { elementPositions[atomic] = [period, group]; }
[[1, 1, 1], [1, 18, 2]].forEach(x => putPosition(...x));
putPosition(2, 1, 3); putPosition(2, 2, 4);
for (let a = 5; a <= 10; a++) putPosition(2, a + 8, a);
putPosition(3, 1, 11); putPosition(3, 2, 12);
for (let a = 13; a <= 18; a++) putPosition(3, a, a);
for (let a = 19; a <= 36; a++) putPosition(4, a - 18, a);
for (let a = 37; a <= 54; a++) putPosition(5, a - 36, a);
for (let a = 55; a <= 56; a++) putPosition(6, a - 54, a);
for (let a = 72; a <= 86; a++) putPosition(6, a - 68, a);
for (let a = 87; a <= 88; a++) putPosition(7, a - 86, a);
for (let a = 104; a <= 118; a++) putPosition(7, a - 100, a);
for (let a = 57; a <= 71; a++) putPosition(8, a - 53, a);
for (let a = 89; a <= 103; a++) putPosition(9, a - 85, a);

const elements = elementRows.map(row => {
  const [number, symbol, name, category] = row.split("|");
  const n = Number(number), pos = elementPositions[n] || [8, 1];
  const note = elementNotes[symbol] || categoryNotes[category] || ["Occurs naturally only in extremely small amounts or is produced artificially.", "Used mainly for scientific research; practical uses are limited."];
  return { number: n, symbol, name, category, period: pos[0], group: pos[1], found: note[0], uses: note[1] };
});

const periodicGrid = document.getElementById("periodicGrid");
const elementDetail = document.getElementById("elementDetail");
const elementSearch = document.getElementById("elementSearch");
const categoryClass = { alkali: "pt-alkali", alkaline: "pt-alkaline", transition: "pt-transition", post: "pt-post", metalloid: "pt-metalloid", nonmetal: "pt-nonmetal", halogen: "pt-halogen", noble: "pt-noble", lanthanide: "pt-lanthanide", actinide: "pt-actinide" };

// DRAW PERIODIC TABLE: creates the element grid and applies the search filter.
function drawPeriodicTable(filter = "") {
  periodicGrid.innerHTML = "";
  const query = filter.trim().toLowerCase();
  const visible = elements.filter(e => !query || e.name.toLowerCase().includes(query) || e.symbol.toLowerCase().includes(query) || String(e.number) === query);
  const visibleSet = new Set(visible.map(e => e.number));

  for (let period = 1; period <= 9; period++) {
    for (let group = 1; group <= 18; group++) {
      const e = elements.find(x => x.period === period && x.group === group);
      if (e) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "pt-cell " + (categoryClass[e.category] || "pt-unknown") + (visibleSet.has(e.number) ? "" : " dim");
        b.dataset.atomic = e.number;
        b.title = e.name + " (" + e.number + ")";
        b.innerHTML = '<span class="pt-num">' + e.number + '</span><span class="pt-symbol">' + e.symbol + '</span><span class="pt-name">' + e.name + '</span>';
        b.addEventListener("click", () => showElement(e, b));
        periodicGrid.appendChild(b);
      } else {
        const spacer = document.createElement("div");
        spacer.className = "pt-placeholder";
        spacer.setAttribute("aria-hidden", "true");
        const showLabel = (period === 6 && group === 3) || (period === 7 && group === 3);
        spacer.textContent = showLabel ? (period === 6 ? "57–71" : "89–103") : "";
        periodicGrid.appendChild(spacer);
      }
    }
  }
}

// ELEMENT DETAILS: displays the selected element information and highlights its tile.
function showElement(e, button) {
  document.querySelectorAll(".pt-cell.selected").forEach(x => x.classList.remove("selected"));
  if (button) button.classList.add("selected");
  elementDetail.innerHTML =
    '<div class="pt-detail-mark"><span class="pt-big-number">Atomic number ' + e.number + '</span><span class="pt-big-symbol">' + e.symbol + '</span><span class="pt-big-name">' + e.name + '</span></div>' +
    '<div class="pt-detail-content"><h3>' + e.name + ' (' + e.symbol + ')</h3>' +
    '<div class="pt-detail-meta"><span>Atomic number: ' + e.number + '</span><span>Period: ' + (e.period <= 7 ? e.period : (e.period === 8 ? "Lanthanide series" : "Actinide series")) + '</span><span>Category: ' + e.category.replace("-", " ") + '</span></div>' +
    '<p><strong>Where is it found?</strong><br>' + e.found + '</p>' +
    '<p><strong>Common uses</strong><br>' + e.uses + '</p></div>';
}

elementSearch.addEventListener("input", () => drawPeriodicTable(elementSearch.value));
drawPeriodicTable();

// QUIZ CONTENT: question text, answer choices, correct answers, and explanations.
const quizData = [
  {
    section: "Part 1 — True or False (5 Marks)",
    type: "choice",
    questions: [
      { q: "Oxidation is the loss of electrons.", options: ["True", "False"], answer: "True", explanation: "Oxidation means losing electrons. Remember: OIL RIG — Oxidation Is Loss, Reduction Is Gain." },
      { q: "Reduction is the gain of electrons.", options: ["True", "False"], answer: "True", explanation: "Reduction means gaining electrons. The oxidation number decreases when a substance gains electrons." },
      { q: "The oxidation number of a free element is always zero.", options: ["True", "False"], answer: "True", explanation: "An element in its free, uncombined form has an oxidation number of zero. Examples include H₂, O₂ and Fe." },
      { q: "Oxygen usually has an oxidation number of +2 in compounds.", options: ["True", "False"], answer: "False", explanation: "Oxygen usually has an oxidation number of −2 in compounds, not +2. There are special exceptions, such as OF₂ and peroxides." },
      { q: "Oxidation and reduction occur together in a redox reaction.", options: ["True", "False"], answer: "True", explanation: "Oxidation and reduction always occur together. When one substance loses electrons, another substance gains them." }
    ]
  },
  {
    section: "Part 2 — Fill in the Blanks (5 Marks)",
    type: "fill",
    questions: [
      { q: "Oxidation is the loss of __________.", answer: ["electrons", "electron"], displayAnswer: "electrons", explanation: "Oxidation is defined as the loss of electrons." },
      { q: "Reduction is the gain of __________.", answer: ["electrons", "electron"], displayAnswer: "electrons", explanation: "Reduction is defined as the gain of electrons." },
      { q: "The oxidation number of hydrogen is usually __________.", answer: ["+1", "1"], displayAnswer: "+1", explanation: "Hydrogen usually has an oxidation number of +1. In metal hydrides, its oxidation number is −1." },
      { q: "An oxidizing agent accepts __________.", answer: ["electrons", "electron"], displayAnswer: "electrons", explanation: "An oxidizing agent accepts electrons from another substance. The oxidizing agent itself is reduced." },
      { q: "A reducing agent donates __________.", answer: ["electrons", "electron"], displayAnswer: "electrons", explanation: "A reducing agent donates electrons to another substance. The reducing agent itself is oxidized." }
    ]
  },
  {
    section: "Part 3 — Multiple Choice (5 Marks)",
    type: "choice",
    questions: [
      { q: "11. What is the oxidation number of sodium (Na) in NaCl?", options: ["A. +1", "B. −1", "C. 0", "D. +2"], answer: "A. +1", explanation: "Sodium is a Group 1 metal, so it has an oxidation number of +1 in NaCl. Chlorine is −1, making the total charge zero." },
      { q: "12. Which process involves a gain of electrons?", options: ["A. Oxidation", "B. Reduction", "C. Combustion", "D. Evaporation"], answer: "B. Reduction", explanation: "Reduction is the gain of electrons. Oxidation is the loss of electrons." },
      { q: "13. What is the usual oxidation number of oxygen in H₂O?", options: ["A. +1", "B. 0", "C. −2", "D. +2"], answer: "C. −2", explanation: "Oxygen usually has an oxidation number of −2. In H₂O, each hydrogen is +1, so 2(+1) + (−2) = 0." },
      { q: "14. Which substance is oxidized in the reaction: Zn + Cu²⁺ → Zn²⁺ + Cu?", options: ["A. Zn", "B. Cu²⁺", "C. Both Zn and Cu²⁺", "D. Neither"], answer: "A. Zn", explanation: "Zinc changes from 0 to +2, so it loses two electrons. Loss of electrons is oxidation. Cu²⁺ gains those electrons and is reduced." },
      { q: "15. Which substance is called an oxidizing agent?", options: ["A. A substance that donates electrons", "B. A substance that accepts electrons", "C. A substance that loses protons", "D. A substance that produces heat"], answer: "B. A substance that accepts electrons", explanation: "An oxidizing agent accepts electrons from another substance. By accepting electrons, the oxidizing agent is reduced." }
    ]
  }
];

// RENDER QUIZ: builds all quiz questions from the quiz data above.
function renderQuiz() {
  const container = document.getElementById("quizQuestions");
  let questionNumber = 1;
  container.innerHTML = "";

  quizData.forEach((section, sectionIndex) => {
    const sectionBox = document.createElement("div");
    sectionBox.className = "quiz-section";

    const heading = document.createElement("h3");
    heading.textContent = section.section;
    sectionBox.appendChild(heading);

    section.questions.forEach((item, questionIndex) => {
      const questionId = "quiz-" + sectionIndex + "-" + questionIndex;
      const card = document.createElement("div");
      card.className = "quiz-question";
      card.dataset.questionId = questionId;
      card.dataset.answer = item.answer;
      card.dataset.displayAnswer = item.displayAnswer || item.answer;
      card.dataset.explanation = item.explanation;

      const head = document.createElement("div");
      head.className = "quiz-question-head";

      const questionText = document.createElement("div");
      questionText.className = "quiz-question-text";
      questionText.textContent = (sectionIndex === 0 || sectionIndex === 1 ? questionNumber + ". " : "") + item.q;
      head.appendChild(questionText);

      const status = document.createElement("span");
      status.className = "quiz-status";
      status.id = questionId + "-status";
      head.appendChild(status);
      card.appendChild(head);

      if (section.type === "fill") {
        const input = document.createElement("input");
        input.type = "text";
        input.className = "quiz-fill";
        input.id = questionId + "-input";
        input.placeholder = "Type your answer here";
        input.setAttribute("aria-label", "Answer for question " + questionNumber);
        card.appendChild(input);
      } else {
        const options = document.createElement("div");
        options.className = "quiz-options";

        item.options.forEach((option, optionIndex) => {
          const label = document.createElement("label");
          const radio = document.createElement("input");
          radio.type = "radio";
          radio.name = questionId;
          radio.value = option;
          radio.id = questionId + "-option-" + optionIndex;
          label.appendChild(radio);
          const optionText = document.createElement("span");
          optionText.textContent = option;
          label.appendChild(optionText);
          options.appendChild(label);
        });

        card.appendChild(options);
      }

      const explanation = document.createElement("div");
      explanation.className = "quiz-explanation";
      explanation.id = questionId + "-explanation";
      card.appendChild(explanation);

      sectionBox.appendChild(card);
      questionNumber++;
    });

    container.appendChild(sectionBox);
  });
}

function getAllQuizCards() {
  return Array.from(document.querySelectorAll(".quiz-question"));
}

// CHECK QUIZ: checks submitted answers and calculates the user score.
function checkQuiz() {
  const cards = getAllQuizCards();
  let score = 0;

  cards.forEach(card => {
    const questionId = card.dataset.questionId;
    const status = document.getElementById(questionId + "-status");
    const explanation = document.getElementById(questionId + "-explanation");
    const input = document.getElementById(questionId + "-input");

    let userAnswer = "";
    if (input) {
      userAnswer = input.value.trim().toLowerCase().replace(/\s+/g, "");
    } else {
      const selected = card.querySelector('input[type="radio"]:checked');
      userAnswer = selected ? selected.value : "";
    }

    let isCorrect = false;
    if (input) {
      const acceptedAnswers = card.dataset.answer.split(",").map(a => a.trim().toLowerCase().replace(/\s+/g, ""));
      isCorrect = acceptedAnswers.includes(userAnswer);
    } else {
      isCorrect = userAnswer === card.dataset.answer;
    }

    status.className = "quiz-status";
    explanation.classList.remove("show");

    if (isCorrect) {
      score++;
      status.textContent = "✓ Correct";
      status.classList.add("correct");
    } else if (!userAnswer) {
      status.textContent = "Not answered";
      status.classList.add("unanswered");
      explanation.innerHTML = "<strong>Correct answer: </strong>" +
        card.dataset.displayAnswer + "<br><strong>Explanation: </strong>" +
        card.dataset.explanation;
      explanation.classList.add("show");
    } else {
      status.textContent = "✕ Incorrect";
      status.classList.add("incorrect");
      explanation.innerHTML = "<strong>Correct answer: </strong>" +
        card.dataset.displayAnswer + "<br><strong>Why? </strong>" +
        card.dataset.explanation;
      explanation.classList.add("show");
    }
  });

  const percentage = Math.round((score / cards.length) * 100);
  document.getElementById("quizScore").textContent = "Your score: " + score + " / " + cards.length;
  document.getElementById("quizPercent").textContent = percentage + "%";
  document.getElementById("quizProgressFill").style.width = percentage + "%";
  document.getElementById("quizResult").classList.add("show");
  document.getElementById("quizResult").scrollIntoView({ behavior: "smooth", block: "center" });
}

// RESET QUIZ: clears selected answers, feedback, and the score display.
function resetQuiz() {
  getAllQuizCards().forEach(card => {
    card.querySelectorAll('input[type="radio"]').forEach(input => input.checked = false);

    const textInput = card.querySelector('input[type="text"]');
    if (textInput) textInput.value = "";

    const status = card.querySelector(".quiz-status");
    status.textContent = "";
    status.className = "quiz-status";

    const explanation = card.querySelector(".quiz-explanation");
    explanation.textContent = "";
    explanation.classList.remove("show");
  });

  document.getElementById("quizResult").classList.remove("show");
  document.getElementById("quizScore").textContent = "Your score: 0 / 15";
  document.getElementById("quizPercent").textContent = "0%";
  document.getElementById("quizProgressFill").style.width = "0%";
  document.getElementById("quiz").scrollIntoView({ behavior: "smooth", block: "start" });
}

renderQuiz();

// Section 04 interactive demonstrations
function runElectronDemo() {
  const zinc = document.getElementById("zincAtom");
  const copper = document.getElementById("copperAtom");
  const status = document.getElementById("electronStatus");
  zinc.innerHTML = 'Zn<small>2+</small>';
  copper.innerHTML = 'Cu<small>0</small><span class="electron">2e⁻</span>';
  status.innerHTML = '<strong>After transfer:</strong> Zinc loses two electrons and becomes Zn²⁺, so zinc is <strong>oxidised</strong>. Copper(II) ions gain the two electrons and become copper metal, so Cu²⁺ is <strong>reduced</strong>.';
}

function resetElectronDemo() {
  document.getElementById("zincAtom").innerHTML = 'Zn<small>0</small><span class="electron">e⁻</span><span class="electron" style="top:12px;right:-8px">e⁻</span>';
  document.getElementById("copperAtom").innerHTML = 'Cu<small>2+</small>';
  document.getElementById("electronStatus").textContent = 'Before transfer: Zn is neutral (0), and Cu²⁺ has a +2 charge. Select “Transfer 2 electrons” to continue.';
}

function showOxChange(element) {
  const box = document.getElementById("oxidationNumberStatus");
  if (element === "P") {
    box.innerHTML = '<strong>Phosphorus (P):</strong> 0 → +5. The oxidation number increases by 5, so phosphorus is <strong>oxidised</strong>.';
  } else {
    box.innerHTML = '<strong>Oxygen (O):</strong> 0 → −2. The oxidation number decreases by 2, so oxygen is <strong>reduced</strong>.';
  }
}

function agentAnswer(answer) {
  const box = document.getElementById('agentFeedback');
  if (!box) return;
  if (answer === 'CuO') {
    box.textContent = 'Correct! CuO is the oxidising agent because Cu²⁺ gains electrons and is reduced.';
    box.style.color = '#16734b';
  } else {
    box.textContent = 'Not quite. Look for the substance that gains electrons and is reduced. Try again!';
    box.style.color = '#a34369';
  }
}
```[cite: 1]