// =====================================
// RANDOM.EXE - ABSOLUTE NONSENSE ENGINE
// =====================================

let counter = 0;
let autoTimer = null;
let popupOuvert = false;
let heritierDejaVu = false;

const phrases = [
 "Un pingouin vient de voler mon Wi-Fi.",
 "La soupe est une boisson solide.",
 "Erreur 404 : cerveau introuvable.",
 "Ton grille-pain connaît ton prénom.",
 "Une chaise vient de démissionner.",
 "J'ai oublié pourquoi j'étais ici.",
 "Le fromage observe tes mouvements.",
 "Le soleil est peut-être une ampoule.",
 "Un crocodile vient d'acheter un vélo.",
 "La lune a demandé un remboursement.",
 "URGENT : les escargots préparent quelque chose.",
 "Ce site a été codé par une pomme.",
 "Un pixel vient de quitter l'écran.",
 "Le gouvernement des canards est en réunion.",
 "Pourquoi les murs n'ont-ils pas de portes ?",
 "Tu viens de perdre 3 secondes.",
 "Le beurre est actuellement indisponible.",
 "Un caillou a plus de projets que moi.",
 "Ton clavier a besoin de vacances.",
 "Félicitations. Tu n'as rien gagné."
];

const cats = [
 ["🐈","Il vient de voir ses impôts."],
 ["🙀","IL A VU LE CODE SOURCE."],
 ["😾","Il n'apprécie pas cette situation."],
 ["😹","Il a compris la blague. Toi non."],
 ["🐈‍⬛","Il travaille pour la concurrence."],
 ["😿","Il a perdu son poisson."],
 ["🐱","Il n'a aucune idée de ce qui arrive."]
];

const events = [
 "🚨 UN CANARD A PRIS LE CONTRÔLE.",
 "🍌 BANANE QUANTIQUE DÉTECTÉE.",
 "🛸 OVNI EN TRAIN DE COMMANDER UNE PIZZA.",
 "💀 LE SERVEUR A VU UN PAPILLON.",
 "🧀 FROMAGE NON IDENTIFIÉ.",
 "🦆 17 CANARDS ONT ÉTÉ AJOUTÉS AU SYSTÈME.",
 "🌚 LA LUNE EST EN MODE AVION.",
 "📡 SIGNAL REÇU : COUCOU.",
 "🧦 UNE CHAUSSETTE A DISPARU.",
 "🗿 UNE STATUE VIENT DE DIRE BONJOUR.",
 "🐌 UN ESCARGOT BAT UN RECORD DE VITESSE.",
 "🧠 CERVEAU EN MAINTENANCE."
];

const questions = [
 "Pourquoi les poissons ne portent-ils pas de chaussures ?",
 "Est-ce que les nuages ont des propriétaires ?",
 "Combien de pommes faut-il pour construire un ordinateur ?",
 "Est-ce que les chaises ont peur de tomber ?",
 "Qui a donné un prénom aux escaliers ?",
 "Les pâtes savent-elles qu'elles sont des pâtes ?",
 "Pourquoi le lundi existe-t-il ?",
 "Est-ce que les pingouins connaissent le Wi-Fi ?"
];

const answers = [
 "Absolument pas.",
 "Oui, mais uniquement le mardi.",
 "Le conseil des patates a refusé.",
 "42, évidemment.",
 "Je refuse de répondre.",
 "Demande à ton grille-pain.",
 "La réponse est une chaise.",
 "Erreur : logique non trouvée."
];

function random(arr) {
 return arr[Math.floor(Math.random() * arr.length)];
}

function generate() {
 document.getElementById("phrase").textContent = random(phrases);
 log("Nouvelle phrase générée. Pourquoi ?");
}

function count() {
 counter++;
 updateCounter();
}

function updateCounter() {
 document.getElementById("counter").textContent = counter;
}

function catSurprise() {
 const c = random(cats);
 document.getElementById("cat").textContent = c[0];
 document.getElementById("catText").textContent = c[1];
 log("Le chat a été informé.");
}

function showPopup(emoji, title, message) {
 // Empêche plusieurs popups de s'empiler
 if (popupOuvert) return;

 popupOuvert = true;

 document.getElementById("popupEmoji").textContent = emoji;
 document.getElementById("popupTitle").textContent = title;
 document.getElementById("popupText").textContent = message;
 document.getElementById("popup").classList.add("show");
}

function closePopup() {
 document.getElementById("popup").classList.remove("show");
 popupOuvert = false;
}

function forbidden() {
 const surprises = [
  ["🍌","ERREUR BANANE","Une banane vient de devenir administrateur."],
  ["🐈","CHAT DÉTECTÉ","Le chat a vu ce que tu as fait."],
  ["🦆","ALERTE CANARD","Un canard réclame un entretien."],
  ["🗿","OH NON","La statue te regarde."],
  ["💀","FATAL NONSENSE","Le cerveau a quitté la conversation."]
 ];

 const s = random(surprises);
 showPopup(...s);

 document.body.classList.add("glitch");
 setTimeout(() => document.body.classList.remove("glitch"), 500);

 log("LE BOUTON INTERDIT A ÉTÉ ACTIVÉ.", "warning");
}

function eventRandom() {
 const e = random(events);
 document.getElementById("event").textContent = e;
 log(e);
}

function automatic() {
 if (autoTimer) {
  clearInterval(autoTimer);
  autoTimer = null;
  log("MODE AUTOMATIQUE DÉSACTIVÉ.");
  return;
 }

 log("MODE AUTOMATIQUE ACTIVÉ.");
 eventRandom();

 autoTimer = setInterval(() => {
  eventRandom();

  if (Math.random() > .7) {
   generate();
  }

  if (Math.random() > .85) {
   catSurprise();
  }

  if (Math.random() > .93) {
   showPopup("🛸", "INTRUSION", "Une patate vient d'entrer dans le système.");
  }
 }, 2500);
}

function question() {
 document.getElementById("answer").textContent =
  random(questions) + " " + random(answers);
}

function log(message, type) {
 const t = document.getElementById("terminal");
 const line = document.createElement("div");

 line.textContent =
  "[" + new Date().toLocaleTimeString("fr-FR") + "] " + message;

 if (type === "warning") {
  line.style.color = "#ff43a5";
 }

 t.appendChild(line);
 t.scrollTop = t.scrollHeight;

 while (t.children.length > 60) {
  t.removeChild(t.firstChild);
 }
}

function terminalLog() {
 const messages = [
  "Chargement de la patate...",
  "Calcul du nombre de canards...",
  "Erreur : trop de fromage.",
  "Connexion au serveur des escargots...",
  "Pourquoi sommes-nous ici ?",
  "Optimisation du grille-pain...",
  "Chargement de 0 fichiers...",
  "Recherche du sens de la vie...",
  "Résultat : introuvable.",
  "Le système est très occupé à ne rien faire."
 ];

 log(random(messages));
}

function clearTerminal() {
 document.getElementById("terminal").innerHTML = "";
 log("Terminal nettoyé. Rien n'a changé.");
}

// =====================================
// APPARITION RARE DE L'HÉRITIER
// =====================================

function apparitionHéritier() {
 if (heritierDejaVu || popupOuvert) return;

 heritierDejaVu = true;

 log("⚠️ UNE ENTITÉ RARE A ÉTÉ DÉTECTÉE.");

 showPopup(
  "🙀",
  "FÉLICITATIONS !",
  "Tu as découvert l'héritier du maître aléatoire ! 🐈‍⬛",
  "Je suis honoré d'avoir vu l'Héritier"
 );

 // Affiche la photo dans la popup existante
 const message = document.getElementById("popupText");

 const image = document.createElement("img");
 image.src = "IMG_5298.png";
 image.alt = "Le chat choqué";

 image.style.width = "140px";
 image.style.maxWidth = "70%";
 image.style.display = "block";
 image.style.margin = "15px auto";
 image.style.borderRadius = "12px";

 message.appendChild(image);
}

// =====================================
// ÉVÉNEMENTS ALÉATOIRES EN ARRIÈRE-PLAN
// =====================================

setInterval(() => {

 if (Math.random() > .72) {
  log(random([
   "Un événement inutile vient de se produire.",
   "Le système a éternué.",
   "Un pixel a changé d'avis.",
   "Une patate est passée par ici.",
   "Tout va bien. Probablement."
  ]));
 }

 if (Math.random() > .97) {
  showPopup(
   "🐸",
   "SURPRISE",
   "Une grenouille te souhaite une bonne journée."
  );
 }

 // 1 % de chance à chaque vérification
 if (Math.random() < .01) {
  apparitionHéritier();
 }

}, 5000);
