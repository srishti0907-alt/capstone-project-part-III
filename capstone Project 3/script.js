const pokedex = document.getElementById('pokedex');
const filter = document.getElementById('filter');
let allPokemon = [];

async function loadPokemon() {
  const pokemonCount = 151;
  const promises = [];

  for (let i = 1; i <= pokemonCount; i++) {
    const url = `https://pokeapi.co/api/v2/pokemon/${i}`;
    promises.push(fetch(url).then(res => res.json()));
  }

  allPokemon = await Promise.all(promises);
  displayPokemon(allPokemon);
}

function displayPokemon(pokemonList) {
  const html = pokemonList.map(pokemon => `
    <div class="pokemon">
      <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}">
      <h3>${pokemon.name}</h3>
      <p>ID: ${pokemon.id}</p>
      <p>Type: ${pokemon.types.map(t => t.type.name).join(', ')}</p>
    </div>
  `).join('');
  pokedex.innerHTML = html;
}

filter.addEventListener('input', () => {
  const query = filter.value.toLowerCase();
  const filtered = allPokemon.filter(p =>
    p.name.toLowerCase().includes(query)
  );
  displayPokemon(filtered);
});

loadPokemon();