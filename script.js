let health = 15;
let armor = 2;
let ap = 3;
let startingAP = 3;
let activeProfile = "selene";
let rollHistory = [];

const championProfiles = {
  selene: {
    name: "Selene",
    icon: "☾",
    health: 15,
    armor: 2,
    ap: 3,
    attributes: {
      might: 1,
      speed: 4,
      resolve: 2,
      focus: 5,
      influence: 3
    },
    passiveTitle: "Passive — Calculated Future",
    passiveText: "Once per turn, after a D20 roll, you may increase or decrease the result by 1.",
    basic: "Basic Attack: 1 AP → 1 Damage",
    signatureName: "Command Reality",
    signatureAttribute: "focus",
    signatureDifficulty: 17,
    signatureCost: 2
  },
  mark: {
    name: "Mark",
    icon: "⚔",
    health: 18,
    armor: 2,
    ap: 2,
    attributes: {
      might: 5,
      speed: 2,
      resolve: 4,
      focus: 1,
      influence: 3
    },
    passiveTitle: "Passive — Berserker Spirit",
    passiveText: "When Mark is below half health, gain +1 AP and add +2 Might to all Might checks.",
    basic: "Basic Attack: 1 AP → 1 Damage",
    signatureName: "Rage Surge",
    signatureAttribute: "might",
    signatureDifficulty: 18,
    signatureCost: 2
  },
  custom: {
    name: "Custom Champion",
    icon: "♙",
    health: 20,
    armor: 0,
    ap: 6,
    attributes: {
      might: 3,
      speed: 3,
      resolve: 3,
      focus: 3,
      influence: 3
    },
    passiveTitle: "Passive — Custom",
    passiveText: "Use this slot for testing a custom Champion.",
    basic: "Basic Attack: 1 AP → 1 Damage",
    signatureName: "Signature Ability",
    signatureAttribute: "focus",
    signatureDifficulty: 17,
    signatureCost: 2
  }
};

let attributes = { ...championProfiles.selene.attributes };

function setText(id, value) {
  document.getElementById(id).innerText = value;
}

function getActiveProfile() {
  return championProfiles[activeProfile];
}

function loadChampionProfile() {
  activeProfile = document.getElementById("championSelect").value;
  resetGame();
}

function updateChampionInfo() {
  const profile = getActiveProfile();
  setText("championIcon", profile.icon);
  setText("championPassiveTitle", profile.passiveTitle);
  setText("championPassiveText", profile.passiveText);
  setText("championBasic", profile.basic);
  setText("signatureName", profile.signatureName);
  setText("signatureText", profile.signatureCost + " AP • " + capitalize(profile.signatureAttribute) + " " + profile.signatureDifficulty);
}

function updateDisplay() {
  setText("health", health);
  setText("armor", armor);
  setText("ap", ap);
  for (const attribute in attributes) {
    setText(attribute, attributes[attribute]);
  }

  updateChampionInfo();
}

function clearRoll() {
  const resultBox = document.getElementById("rollResult");
  const formulaBox = document.getElementById("rollFormula");

  resultBox.className = "";
  resultBox.innerText = "Tap an attribute to roll";
  formulaBox.innerText = "d20 + attribute = total";
}

function changeHealth(amount) {
  health += amount;
  if (health < 0) health = 0;
  setText("health", health);
}

function changeArmor(amount) {
  armor += amount;
  if (armor < 0) armor = 0;
  setText("armor", armor);
}

function changeAP(amount) {
  ap += amount;
  if (ap < 0) ap = 0;
  setText("ap", ap);
}

function changeAttribute(attribute, amount) {
  attributes[attribute] += amount;
  if (attributes[attribute] < 0) attributes[attribute] = 0;
  setText(attribute, attributes[attribute]);
}

function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

function rollAttribute(attribute, difficulty = null, label = null) {
  const roll = Math.floor(Math.random() * 20) + 1;
  const bonus = attributes[attribute];
  const total = roll + bonus;
  const name = label || capitalize(attribute);
  const resultBox = document.getElementById("rollResult");
  const formulaBox = document.getElementById("rollFormula");

  resultBox.className = "";

  let status = "";
  if (roll === 20) {
    resultBox.classList.add("nat20");
    status = "NAT 20!";
  } else if (roll === 1) {
    resultBox.classList.add("nat1");
    status = "NAT 1!";
  } else if (difficulty !== null && total >= difficulty) {
    resultBox.classList.add("success");
    status = "SUCCESS!";
  } else if (difficulty !== null) {
    resultBox.classList.add("fail");
    status = "FAIL";
  }

  resultBox.innerText = (status ? status + " " : "") + name + " Total: " + total;
  formulaBox.innerText = "d20 roll " + roll + " + " + capitalize(attribute) + " " + bonus + " = " + total + (difficulty ? " vs " + difficulty : "");

  addRollHistory(name + ": " + roll + " + " + bonus + " = " + total + (difficulty ? " vs " + difficulty : ""));
}

function rollSignature() {
  const profile = getActiveProfile();

  if (ap < profile.signatureCost) {
    const resultBox = document.getElementById("rollResult");
    resultBox.className = "fail";
    resultBox.innerText = "Not enough AP for " + profile.signatureName;
    document.getElementById("rollFormula").innerText = "Need " + profile.signatureCost + " AP";
    return;
  }

  ap -= profile.signatureCost;
  setText("ap", ap);
  rollAttribute(profile.signatureAttribute, profile.signatureDifficulty, profile.signatureName);
}

function addRollHistory(entry) {
  // Recent roll tracker was removed from the main UI to save space.
  // Keep a tiny in-memory history in case future tools need it.
  rollHistory.unshift(entry);
  rollHistory = rollHistory.slice(0, 3);
}

function nextTurn() {
  ap = startingAP;
  updateDisplay();
}

function resetGame() {
  const profile = getActiveProfile();

  health = profile.health;
  armor = profile.armor;
  ap = profile.ap;
  startingAP = profile.ap;
  attributes = { ...profile.attributes };
  rollHistory = [];

  updateDisplay();
  clearRoll();
}

function newGame() {
  resetGame();
}

function toggleMenu(){
 const menu = document.getElementById("menuDropdown");
 menu.style.display = menu.style.display === "block" ? "none" : "block";
}

function showTracker(){
 document.getElementById("trackerPage").style.display="block";
 document.getElementById("rulesPage").style.display="none";
 document.getElementById("menuDropdown").style.display="none";
}

function showRules(){
 document.getElementById("trackerPage").style.display="none";
 document.getElementById("rulesPage").style.display="block";
 document.getElementById("menuDropdown").style.display="none";
}

window.onload = function() {
  document.getElementById("championSelect").value = activeProfile;
  resetGame();
};
