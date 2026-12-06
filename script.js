
const column1 = [
  "unfrosted", "unsalted", "unseasoned", "unbuttered", "inbred",
  "untoasted", "unfiltered", "unplugged", "uncharged",
  "half-defrosted", "half-inflated", "half-assembled",
  "underbaked", "overboiled", "overcooked",
  "microwaved", "expired", "discount", "off-brand",
  "bootleg", "knockoff", "store-brand", "dollar-store",
  "bargain-bin", "clearance-rack", "bottom-shelf",
  "room-temperature-IQd", "lukewarm", "freezer-burnt",
  "stale", "soggy", "mushy", "crumbly", "crusty",
  "moldy", "rancid", "dehydrated", "waterlogged",
  "deflated", "flattened", "melted", "wrinkled",
  "lopsided", "wonky", "backwards", "upside-down",
  "inside-out", "misprinted", "malfunctioning",
  "defective", "discontinued", "recalled",
  "unlicensed", "unclaimed", "unwanted", "rejected",
  "abandoned", "forgotten", "misplaced",
  "factory-second", "poorly assembled",
  "assembly-required", "alabama",
  "somehow-incomplete", "mildly-radioactive",
  "genetically-modified", "artificially-flavored",
  "imitation", "counterfeit", "reduced-fat",
  "sugar-free", "gluten-free", "boneless",
  "expired-coupon", "off-season", "out-of-warranty",
  "second-hand", "pre-owned", "recycled",
  "questionably-sourced", "poorly-packaged",
  "factory-rejected", "structurally-unsound",
  "low-budget", "bootleg-ass", "trailer park",
  "unseasoned", "underwhelming", "overripe", "dollar tree"
];

const column2 = [
  "AirPod case", "chicken nugget", "expired mayo jar",
  "scratched frying pan", "bath sponge", "phone charger",
  "croissant", "toilet brush", "lip gloss",
  "plastic fork", "garden hose", "Crocs", "fridge drawer",
  "Wi-Fi router", "microwave", "suitcase",
  "shower curtain", "protein shake", "taco",
  "shopping cart", "water bottle", "hairbrush",
  "pillow", "Lunchable", "hot dog", "bath mat",
  "Bluetooth speaker", "pizza slice", "nail clipper",
  "keyboard", "toilet paper", "sunscreen bottle",
  "laundry basket", "sock", "frozen burrito",
  "makeup sponge", "bean bag", "car air freshener",
  "plastic chair", "dish rag", "gas station sandwich",
  "USB cable", "door mat", "cheese stick",
  "phone screen protector", "shampoo bottle",
  "shopping bag", "pickle", "TV remote", "hair tie",
  "mop", "stool", "pencil case", "redneck", "blob",
  "bucket", "philistine", "drawer", "dishwasher",
  "crackhead", "bagel", "paper towel", "muggle",
  "amoeba", "neanderthal", "plankton",
  "primordial soup", "meth pipe", "caveman",
  "Twinkie", "Mini-Wheat", "orange", "Pringle",
  "unfrosted Mini-Wheat", "expired chicken nugget",
  "toenail", "homeless crouton",
  "damp cheese string", "orphaned mozzarella stick",
  "rejected Pringle", "defective ravioli",
  "soggy Pop-Tart", "discount croissant",
  "unseasoned meatball", "depressed chicken strip",
  "moldy Lunchable", "counterfeit Cheeto",
  "backwards toaster", "crusty bath sponge",
  "microwaved raisin", "orphaned chicken wing",
  "half-charged AA battery", "wet cigarette",
  "expired Capri-Sun", "deflated whoopee cushion",
  "melted crayon", "hairy mozzarella stick",
  "toilet-flavored popsicle", "rejected fish stick",
  "bootleg mozzarella", "unemployed meatball",
  "soggy french fry", "circumcised hot dog",
  "dollar-store lobotomy", "single wet sock",
  "abandoned mozzarella ball", "malnourished burrito",
  "moldy cheese puff", "unseasoned chicken nugget",
  "crusty ravioli", "broken mozzarella stick",
  "expired yogurt tube", "counterfeit Pop-Tart",
  "toilet paper roll", "aggressively average bagel",
  "unclaimed meatloaf", "dehydrated shrimp",
  "rejected pool noodle", "unwashed mozzarella",
  "potato peel", "half-defrosted waffle",
  "orphaned ravioli", "gas-station sushi",
  "hairy kiwi", "wet breadstick", "unbuttered biscuit",
  "defective cheese wheel", "abandoned Hot Pocket",
  "soggy chicken tender", "single corn kernel",
  "moldy marshmallow", "unlicensed meatball",
  "crusty onion ring", "unemployed tortilla",
  "expired mozzarella", "potato", "floppy disk"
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
    empty.textContent = "Your last insults will appear here: ";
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
