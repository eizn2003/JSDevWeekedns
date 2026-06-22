document.title = "Pokemon Quiz Game";

const themes = ["brand", "dark-pokemon", "gameboy-retro", "master-ball", "charizard-fire"];
let currentIndex = 0;

const themeBtn = document.querySelector(".theme-toggle > button");

themeBtn.addEventListener('click', (e) => {
    currentIndex++;
    if (currentIndex >= themes.length) {
        currentIndex = 0;
    };
    const nextTheme = themes[currentIndex];
    document.documentElement.setAttribute("data-theme", nextTheme);
    themeBtn.textContent = `Theme: ${nextTheme.toUpperCase()}`;
    localStorage.setItem("savedTheme", nextTheme);
});

const pokemons = [
    "Pikachu", "Bulbasaur", "Charmander", "Squirtle", "Eevee",
    "Gengar", "Mewtwo", "Snorlax", "Jigglypuff", "Lucario",
    "Charizard", "Blastoise", "Venusaur", "Meowth", "Psyduck",
    "Alakazam", "Machamp", "Gyarados", "Lapras", "Ditto",
    "Dragonite", "Mew", "Togepi", "Ampharos", "Scizor",
    "Tyranitar", "Lugia", "Ho-Oh", "Gardevoir", "Milotic",
    "Rayquaza", "Garchomp", "Arceus", "Zoroark", "Greninja",
    "Talonflame", "Mimikyu", "Dragapult", "Cinderace", "Corviknight",
    "Mudkip", "Torchic", "Treecko", "Chikorita", "Cyndaquil",
    "Totodile", "Rowlet", "Litten", "Popplio", "Tinkaton"
];

function getRandomAPIID() {
    return Math.floor(Math.random() * 151) + 1;
}

function getRandomPokemon(array) {
    const randomNumber = Math.floor(Math.random() * array.length);
    return array[randomNumber];
}

function shuffleArray(array) {
    return array.sort((a, b) => Math.random() - 0.5);
}

function answersArray(n, correctAnswer, array) {
    let choices = [correctAnswer];
    while (choices.length < n) {
        let pokemon = getRandomPokemon(array);
        if (!choices.includes(pokemon)) {
            choices.push(pokemon);
        }
    }
    return shuffleArray(choices);
}

async function getPokemonData(id) {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    const data = await response.json();
    return data;
}

const imageSection = document.querySelector(".images");
const buttonsSection = document.querySelector(".answers");

function loadQuizData(image, correctAnswer, array) {
    imageSection.innerHTML = '';
    buttonsSection.innerHTML = '';

    const imageElememnt = document.createElement('img');
    imageElememnt.src = image;
    imageElememnt.setAttribute("alt", `Who's that Pokemon?`);
    imageSection.appendChild(imageElememnt);

    const choices = answersArray(4, correctAnswer, array);
    
    choices.forEach(choice => {
        const buttonElement = document.createElement('button');
        buttonElement.textContent = choice;
        
        buttonElement.addEventListener('click', () => {
            if (choice === correctAnswer) {
                buttonElement.classList.add("correct");
                setTimeout(initGame, 500);
            } else {
                buttonElement.classList.add("wrong");
                setTimeout(initGame, 500);
            }
        });
        
        buttonsSection.appendChild(buttonElement);
    });
}

async function initGame() {
    try {
        const targetID = getRandomAPIID();
        const apiData = await getPokemonData(targetID);
        
        const capitalizedName = apiData.name[0].toUpperCase() + apiData.name.slice(1);
        const imageSource = apiData.sprites.front_default;

        loadQuizData(imageSource, capitalizedName, pokemons);
    } catch (error) {
        console.error("Error setting up game round:", error);
    }
}

initGame();

const savedTheme = localStorage.getItem("savedTheme");

if (savedTheme) {
    document.documentElement.setAttribute("data-theme", savedTheme);
    currentIndex = themes.indexOf(savedTheme);
    themeBtn.textContent = `Theme: ${savedTheme.toUpperCase()}`;
};