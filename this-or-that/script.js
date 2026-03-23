
// List of image filenames (should match Images/ folder)
const images = [
  "Achlys.png","Adrestia.png","Aether_Sage.png","Anemos.png","Apsara.png","Avarice.png","Black_Massacre.png","Bloody_Queen.png","Bluhen.png","Catastrophe.png","Celestia.png","Centurion.png","Code_Antithese.png","Code_Esencia.png","Code_Sariel.png","Code_Ultimate.png","Comet_Crusader.png","Daybreaker.png","Demersio.png","Devi.png","Diangelion.png","Dius_Aer.png","Dominator.png","Doom_Bringer.png","Empire_Sword.png","Eternity_Winner.png","Fatal_Phantom.png","Flame_Lord.png","Furious_Blade.png","Gembliss.png","Genesis.png","Herrscher.png","Immortal.png","Innocent.png","Knight_Emperor.png","Liberator.png","Lord_Azoth.png","Mad_Paradox.png","Metamorphy.png","Minerva.png","Mischief.png","Morpheus.png","Nisha_Labyrinth.png","Nova_Imperator.png","Nyx_Pieta.png","Opferung.png","Overmind.png","Oz_Sorcerer.png","Prime_Operator.png","Prophetess.png","Radiant_Soul.png","Rage_Hearts.png","Revenant.png","Richter.png","Rune_Master.png","Shakti.png","Surya.png","Tempest_Burster.png","Twilight.png","Twins_Picaro.png"
];



// Elo system variables
const K = 32;
let eloRatings = {};
let matchups = [];
let matchesPlayed = [];
let totalMatches = 100; // Number of matches to play (can be adjusted)
let currentPair = [];
let matchesDone = 0;


function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}







function startTournament() {
  eloRatings = {};
  for (let img of images) {
    eloRatings[img] = 1200;
  }
  matchesDone = 0;
  matchesPlayed = [];
  showNextPair();
}






function getRandomPair() {
  let a, b;
  do {
    a = images[Math.floor(Math.random() * images.length)];
    b = images[Math.floor(Math.random() * images.length)];
  } while (a === b || matchesPlayed.some(m => (m[0] === a && m[1] === b) || (m[0] === b && m[1] === a)));
  return [a, b];
}






function showNextPair() {
  if (matchesDone >= totalMatches) {
    showResults();
    return;
  }
  currentPair = getRandomPair();
  matchesPlayed.push(currentPair);
  document.getElementById("image1").src = `../Images/${currentPair[0]}`;
  document.getElementById("image2").src = `../Images/${currentPair[1]}`;
  document.getElementById("image1").alt = currentPair[0];
  document.getElementById("image2").alt = currentPair[1];
}







function updateElo(winner, loser) {
  const Ra = eloRatings[winner];
  const Rb = eloRatings[loser];
  const Ea = 1 / (1 + Math.pow(10, (Rb - Ra) / 400));
  const Eb = 1 / (1 + Math.pow(10, (Ra - Rb) / 400));
  eloRatings[winner] = Math.round(Ra + K * (1 - Ea));
  eloRatings[loser] = Math.round(Rb + K * (0 - Eb));
}


document.getElementById("choose1").onclick = function() {
  updateElo(currentPair[0], currentPair[1]);
  matchesDone++;
  showNextPair();
};
document.getElementById("choose2").onclick = function() {
  updateElo(currentPair[1], currentPair[0]);
  matchesDone++;
  showNextPair();
};


function getIconHtml(imgName) {
  // Remove .png extension for alt text
  const alt = imgName.replace(/\.png$/i, "");
  // Icon path is ../Icons/{imgName}
  return `<img src="../Icons/${imgName}" alt="${alt} icon" style="width:32px;height:32px;vertical-align:middle;margin-right:8px;object-fit:contain;">`;
}






function showResults() {
  document.getElementById("tournament").style.display = "none";
  document.getElementById("results").style.display = "block";
  // Sort images by Elo rating descending
  const sorted = [...images].sort((a, b) => eloRatings[b] - eloRatings[a]);
  let html = `<h2>Ranking (Elo)</h2><ol>`;
  for (let img of sorted) {
    const displayName = img.replace(/\.png$/i, "").replace(/_/g, " ");
    html += `<li>${getIconHtml(img)}${displayName} <span style=\"color:#888;\">(${eloRatings[img]})</span></li>`;
  }
  html += `</ol>`;
  document.getElementById("results").innerHTML = html;
}


window.onload = startTournament;
