
const form = document.querySelector("#battle-form");
const pokemonOneInput = document.querySelector("#pokemon-one");
const pokemonTwoInput = document.querySelector("#pokemon-two");
const message = document.querySelector("#message");
const battleLog = document.querySelector("#battle-log");
const battleCount = document.querySelector("#battle-count");

async function getPokemon(name) {
    const response = await fetch(
        "https://pokeapi.co/api/v2/pokemon/" + name
    );

    if (response.ok === false) {
        throw new Error("Pokemon not found: " + name);
    }

    const data = await response.json();
    return data;
}

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const firstName = pokemonOneInput.value.trim().toLowerCase();
    const secondName = pokemonTwoInput.value.trim().toLowerCase();

    if (firstName === "" || secondName === "") {
        message.textContent = "Enter two Pokemon names.";
        return;
    }

    if (firstName === secondName) {
        message.textContent = "Choose two different Pokemon.";
        return;
    }

    pokemonOneInput.value = "";
    pokemonTwoInput.value = "";
    message.textContent = "Loading battle...";

    try {
        const firstPokemon = await getPokemon(firstName);
        const secondPokemon = await getPokemon(secondName);

        console.log(firstPokemon);
        console.log(secondPokemon);

        message.textContent = "Both Pokemon found!";
    } catch (error) {
        message.textContent = error.message;
    }
});
