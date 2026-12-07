
const column1 = [
  "lukewarm", "discount", "factory-second", "microwaved",
  "forgotten", "bootleg", "lopsided", "recycled",
  "uncharged", "low-budget", "unclaimed", "wrinkled",
  "unplugged", "deflated", "rejected", "dollar tree",
  "wonky", "misprinted", "half-inflated", "untoasted",
  "gluten-free", "abandoned", "bottom-shelf", "expired-coupon",
  "waterlogged", "dollar-store", "expired", "alabama",
  "recalled", "melted", "unsalted", "imitation",
  "poorly-packaged", "second-hand", "stale", "mildly-radioactive",
  "overripe", "half-defrosted", "artificially-flavored", "inbred",
  "upside-down", "flattened", "overboiled", "out-of-warranty",
  "bootleg-ass", "misplaced", "rancid", "clearance-rack",
  "overcooked", "unseasoned", "unfrosted", "dehydrated",
  "structurally-unsound", "unbuttered", "off-season", "store-brand",
  "mushy", "unfiltered", "sugar-free", "genetically-modified",
  "moldy", "inside-out", "assembly-required", "half-assembled",
  "backwards", "trailer park", "poorly assembled", "knockoff",
  "boneless", "questionably-sourced", "malfunctioning", "freezer-burnt",
  "unwanted", "underwhelming", "somehow-incomplete", "factory-rejected",
  "reduced-fat", "counterfeit", "discontinued", "crusty",
  "underbaked", "off-brand", "crumbly", "soggy",
  "bargain-bin", "pre-owned", "room-temperature-IQd", "defective",
  "unlicensed"
];

const column2 = [
  "hairbrush", "abandoned Hot Pocket", "drawer",
  "unbuttered biscuit", "crusty ravioli", "moldy Lunchable",
  "lip gloss", "counterfeit Pop-Tart", "redneck",
  "wet breadstick", "Twinkie", "expired mozzarella",
  "water bottle", "orphaned mozzarella stick", "dish rag",
  "taco", "unlicensed meatball", "potato",
  "half-defrosted waffle", "microwave", "orphaned chicken wing",
  "plankton", "cheese stick", "damp cheese string",
  "rejected pool noodle", "pencil case", "plastic chair",
  "toilet-flavored popsicle", "bath sponge", "moldy marshmallow",
  "deflated whoopee cushion", "shampoo bottle", "muggle",
  "dollar-store lobotomy", "blob", "shopping bag",
  "chicken nugget", "phone charger", "circumcised hot dog",
  "shopping cart", "crusty bath sponge", "croissant",
  "bucket", "toilet paper", "moldy cheese puff",
  "soggy Pop-Tart", "dishwasher", "discount croissant",
  "bean bag", "laundry basket", "shower curtain",
  "wet cigarette", "counterfeit Cheeto", "TV remote",
  "dehydrated shrimp", "pickle", "unemployed tortilla",
  "gas station sandwich", "rejected Pringle", "potato peel",
  "expired mayo jar", "primordial soup", "gas-station sushi",
  "broken mozzarella stick", "protein shake", "toenail",
  "unemployed meatball", "rejected fish stick", "sunscreen bottle",
  "Pringle", "stool", "toilet brush",
  "meth pipe", "phone screen protector", "expired yogurt tube",
  "aggressively average bagel", "half-charged AA battery", "frozen burrito",
  "Wi-Fi router", "expired Capri-Sun", "melted crayon",
  "crackhead", "unfrosted Mini-Wheat", "backwards toaster",
  "abandoned mozzarella ball", "single corn kernel", "pizza slice",
  "fridge drawer", "hairy mozzarella stick", "unclaimed meatloaf",
  "homeless crouton", "philistine", "defective cheese wheel",
  "microwaved raisin", "bath mat", "garden hose",
  "plastic fork", "toilet paper roll", "nail clipper",
  "Bluetooth speaker", "soggy chicken tender", "caveman",
  "sock", "bootleg mozzarella", "Mini-Wheat",
  "Crocs", "suitcase", "USB cable",
  "door mat", "Lunchable", "crusty onion ring",
  "unwashed mozzarella", "hairy kiwi", "hot dog",
  "single wet sock", "soggy french fry", "pillow",
  "amoeba", "malnourished burrito", "scratched frying pan",
  "makeup sponge", "unseasoned chicken nugget", "AirPod case",
  "floppy disk", "depressed chicken strip", "defective ravioli",
  "orange", "car air freshener", "bagel",
  "orphaned ravioli", "expired chicken nugget", "keyboard",
  "hair tie", "paper towel", "mop",
  "unseasoned meatball", "neanderthal"
];

const resultEl = document.getElementById("result");
const historyEl = document.getElementById("history");
const totalEl = document.getElementById("total");
const generatedEl = document.getElementById("generated");
const toastEl = document.getElementById("toast");

const STORAGE_KEY = "insultGeneratorCount";

function loadCount() {
  try {
    const saved = parseInt(localStorage.getItem(STORAGE_KEY), 10);
    return Number.isFinite(saved) && saved >= 0 ? saved : 0;
  } catch {
    return 0;
  }
}

function saveCount(n) {
  try {
    localStorage.setItem(STORAGE_KEY, String(n));
  } catch {}
}

let generatedCount = loadCount();
let history = [];

const formatNumber = n => n.toLocaleString("en-US");

totalEl.textContent = formatNumber(column1.length * column2.length);
generatedEl.textContent = formatNumber(generatedCount);

function renderHistory() {
  historyEl.innerHTML = "";

  if (!history.length) {
    const empty = document.createElement("li");
    empty.className = "empty";
    empty.textContent = "Your last insults will appear here";
    historyEl.appendChild(empty);
    return;
  }

  history.slice(0, 12).forEach(insult => {
    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = insult;

    const copyBtn = document.createElement("button");
    copyBtn.textContent = "COPY";
    copyBtn.addEventListener("click", () => copyText(insult));

    li.append(span, copyBtn);
    historyEl.appendChild(li);
  });
}

function generateInsult(countIt = true) {
  const insult = `You ${column1[Math.floor(Math.random() * column1.length)]} ${column2[Math.floor(Math.random() * column2.length)]}.`;

  resultEl.textContent = insult;
  resultEl.classList.remove("pop");
  void resultEl.offsetWidth;
  resultEl.classList.add("pop");

  if (countIt) {
    generatedCount++;
    saveCount(generatedCount);
    generatedEl.textContent = formatNumber(generatedCount);
  }

  history = [insult, ...history.filter(item => item !== insult)].slice(0, 12);
  renderHistory();
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    area.remove();
  }

  toastEl.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toastEl.classList.remove("show"), 1800);
}

document.getElementById("generate").addEventListener("click", () => generateInsult(true));

document.getElementById("copy").addEventListener("click", () => copyText(resultEl.textContent));

document.getElementById("clear").addEventListener("click", () => {
  history = [];
  renderHistory();
});

renderHistory();
