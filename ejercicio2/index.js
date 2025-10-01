const img = document.querySelector(".random-image");
const randomId = Math.floor(Math.random() * 151) + 1;

const loadRandomPokemon = async() => {
    try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`);
        const data = await res.json();

        const imageUrl = data.sprites.other['official-artwork'].front_default;
        img.src = imageUrl;
        img.alt = data.name;
    } catch (error) {
        console.error('Error al cargar el Pokémon:', error);
    }
}

loadRandomPokemon();