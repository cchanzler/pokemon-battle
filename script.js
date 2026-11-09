
const form = document.querySelector("#battle-form");
const pokemonOneInput = document.querySelector("#pokemon-one");
const pokemonTwoInput = document.querySelector("#pokemon-two");
const message = document.querySelector("#message");
const battleLog = document.querySelector("#battle-log");
const battleCount = document.querySelector("#battle-count");
const clearAllButton = document.querySelector("#clear-all");

function updateBattleCount() {
    const count = battleLog.children.length;
    battleCount.textContent = count + " battles";
}

async function getPokemon(name) {
    let response;

    try {
        response = await fetch(
            "https://pokeapi.co/api/v2/pokemon/" + name
        );
    } catch (error) {
        throw new Error("PokeAPI could not be reached.");
    }

    if (response.ok === false) {
        throw new Error("Pokemon not found: " + name);
    }

    const data = await response.json();
    return data;
}

function getTotalStats(pokemon) {
    let total = 0;

    for (const stat of pokemon.stats) {
        total += stat.base_stat;
    }

    return total;
}

function createPokemonDisplay(pokemon, total, isWinner) {
    const container = document.createElement("div");

    const image = document.createElement("img");
    image.setAttribute("src", pokemon.sprites.front_default);
    image.setAttribute("alt", pokemon.name);

    const name = document.createElement("h3");
    name.textContent = pokemon.name;

    if (isWinner) {
        name.style.color = "green";
    }

    const types = [];
    for (const type of pokemon.types) {
        types.push(type.type.name);
    }

    const typeText = document.createElement("p");
    typeText.textContent = "Types: " + types.join(", ");

    const statsText = document.createElement("p");
    statsText.textContent = "Total stats: " + total;

    container.appendChild(image);
    container.appendChild(name);
    container.appendChild(typeText);
    container.appendChild(statsText);

    return container;
}

function createBattle(firstPokemon, secondPokemon) {
    const firstTotal = getTotalStats(firstPokemon);
    const secondTotal = getTotalStats(secondPokemon);

    let result = "It's a tie!";
    let firstWins = false;
    let secondWins = false;

    if (firstTotal > secondTotal) {
        result = firstPokemon.name + " wins!";
        firstWins = true;
    }

    if (secondTotal > firstTotal) {
        result = secondPokemon.name + " wins!";
        secondWins = true;
    }

    const battle = document.createElement("div");
    battle.className = "battle";

    const heading = document.createElement("h2");
    heading.textContent = result;

    const pokemonContainer = document.createElement("div");
    pokemonContainer.className = "pokemon-container";

    const firstDisplay = createPokemonDisplay(
        firstPokemon, firstTotal, firstWins
    );

    const secondDisplay = createPokemonDisplay(
        secondPokemon, secondTotal, secondWins
    );

    pokemonContainer.appendChild(firstDisplay);
    pokemonContainer.appendChild(secondDisplay);

    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove";

    removeButton.addEventListener("click", function() {
        battle.remove();
        updateBattleCount();
    });

    battle.appendChild(heading);
    battle.appendChild(pokemonContainer);
    battle.appendChild(removeButton);

    battleLog.appendChild(battle);
    updateBattleCount();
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

        createBattle(firstPokemon, secondPokemon);
        message.textContent = "";
    } catch (error) {
        message.textContent = error.message;
    }
});

clearAllButton.addEventListener("click", function() {
    battleLog.replaceChildren();
    message.textContent = "";
    updateBattleCount();
});
