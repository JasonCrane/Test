// List of image filenames from the Images folder
const imageNames = [
    "Achlys.png", "Adrestia.png", "Aether_Sage.png", "Anemos.png", "Apsara.png", "Avarice.png", "Black_Massacre.png", "Bloody_Queen.png", "Bluhen.png", "Catastrophe.png", "Celestia.png", "Centurion.png", "Code_Antithese.png", "Code_Esencia.png", "Code_Sariel.png", "Code_Ultimate.png", "Comet_Crusader.png", "Daybreaker.png", "Demersio.png", "Devi.png", "Diangelion.png", "Dius_Aer.png", "Dominator.png", "Doom_Bringer.png", "Empire_Sword.png", "Eternity_Winner.png", "Fatal_Phantom.png", "Flame_Lord.png", "Furious_Blade.png", "Gembliss.png", "Genesis.png", "Herrscher.png", "Immortal.png", "Innocent.png", "Knight_Emperor.png", "Liberator.png", "Lord_Azoth.png", "Mad_Paradox.png", "Metamorphy.png", "Minerva.png", "Mischief.png", "Morpheus.png", "Nisha_Labyrinth.png", "Nova_Imperator.png", "Nyx_Pieta.png", "Opferung.png", "Overmind.png", "Oz_Sorcerer.png", "Prime_Operator.png", "Prophetess.png", "Radiant_Soul.png", "Rage_Hearts.png", "Revenant.png", "Richter.png", "Rune_Master.png", "Shakti.png", "Surya.png", "Tempest_Burster.png", "Twilight.png", "Twins_Picaro.png"
];

// Shuffle array
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Create randomized pairs for questions
function createImageQuestions(images) {
    const shuffled = shuffle([...images]);
    const questions = [];
    for (let i = 0; i < shuffled.length - 1; i += 2) {
        questions.push({
            option1: shuffled[i],
            option2: shuffled[i + 1]
        });
    }
    // If odd number, last image is paired with the first
    if (shuffled.length % 2 === 1) {
        questions.push({
            option1: shuffled[shuffled.length - 1],
            option2: shuffled[0]
        });
    }
    return questions;
}

const questions = createImageQuestions(imageNames);

let current = 0;
let selected = null;
let answers = [];

const option1Div = document.getElementById('option1');
const option2Div = document.getElementById('option2');
const resultDiv = document.getElementById('result');
const nextBtn = document.getElementById('next-btn');

function showQuestion() {
    selected = null;
    resultDiv.textContent = '';
    // Show larger images instead of text
    option1Div.innerHTML = `<img src="../Images/${questions[current].option1}" alt="${questions[current].option1}" style="max-width:340px;max-height:340px;display:block;margin:0 auto 12px;" /><div style='font-size:1.15em;'>${questions[current].option1.replace(/_/g, ' ').replace(/\.png$/, '')}</div>`;
    option2Div.innerHTML = `<img src="../Images/${questions[current].option2}" alt="${questions[current].option2}" style="max-width:340px;max-height:340px;display:block;margin:0 auto 12px;" /><div style='font-size:1.15em;'>${questions[current].option2.replace(/_/g, ' ').replace(/\.png$/, '')}</div>`;
    option1Div.classList.remove('selected');
    option2Div.classList.remove('selected');
    option1Div.style.display = '';
    option2Div.style.display = '';
    nextBtn.style.display = 'none';
}

option1Div.onclick = () => selectOption(1);
option2Div.onclick = () => selectOption(2);

function selectOption(num) {
    if (selected) return;
    selected = num;
    let choice, label;
    if (num === 1) {
        option1Div.classList.add('selected');
        label = questions[current].option1.replace(/_/g, ' ').replace(/\.png$/, '');
        resultDiv.textContent = `You chose: ${label}`;
        choice = questions[current].option1;
    } else {
        option2Div.classList.add('selected');
        label = questions[current].option2.replace(/_/g, ' ').replace(/\.png$/, '');
        resultDiv.textContent = `You chose: ${label}`;
        choice = questions[current].option2;
    }
    answers[current] = choice;
    // Automatically go to next question or show results after a short delay
    if (current < questions.length - 1) {
        setTimeout(() => {
            current++;
            showQuestion();
        }, 700);
    } else {
        setTimeout(showResults, 700);
    }
}


// nextBtn is no longer needed for navigation

function showResults() {
    option1Div.style.display = 'none';
    option2Div.style.display = 'none';
    nextBtn.style.display = 'none';
    let html = '<h2>Results</h2><ul style="list-style:none;padding:0;">';
    for (let i = 0; i < questions.length; i++) {
        const label1 = questions[i].option1.replace(/_/g, ' ').replace(/\.png$/, '');
        const label2 = questions[i].option2.replace(/_/g, ' ').replace(/\.png$/, '');
        const chosen = answers[i];
        const chosenLabel = chosen.replace(/_/g, ' ').replace(/\.png$/, '');
        html += `<li style="margin-bottom:28px;">
            <img src="../Images/${questions[i].option1}" alt="${label1}" style="max-width:200px;max-height:200px;vertical-align:middle;" />
            <span style="color:#6366f1;font-weight:bold;font-size:1.2em;">VS</span>
            <img src="../Images/${questions[i].option2}" alt="${label2}" style="max-width:200px;max-height:200px;vertical-align:middle;" />
            : <span style="color:#10b981;">${chosenLabel}</span>
        </li>`;
    }
    html += '</ul>';
    resultDiv.innerHTML = html;
}

showQuestion();

