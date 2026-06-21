document.title = "Pokemon Quiz Game";
const pokemonAPI = `https://pokeapi.co/api/v2/pokemon/${getRandomNumber()}`;

function getRandomNumber() {
    let randomNumber = Math.floor((Math.random()) * 151) + 1;
    return randomNumber;
}