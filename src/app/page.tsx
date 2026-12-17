const url = "https://pokeapi.co/api/v2/pokemon/?limit=100";

export default async function Home() {
    const response = await fetch(url);
    const data = await response.json();
    console.log(data.results);

    const pokemons = data.results.map((pokemon, index) => ({
        id: index + 1,
        name: pokemon.name,
        url: pokemon.url

    }));

    for (const pokemon of pokemons) {
        const detailResponse = await fetch(pokemon.url);
        const detailData = await detailResponse.json();

        pokemon.image = detailData.sprites.front_default;
    }

    return (
        <main>
            <header className="header-container">
                <h1>Pokédex</h1>
                <p className="description">
                    Découvrez les 100 premiers Pokémon et explorez leurs univers.
                </p>

                <div className="search-container">
                    <input
                        type="text"
                        placeholder="Rechercher un Pokémon..."
                    />
                </div>
            </header>
            <div className="pokemon-list">
                {pokemons.map((pokemon) => (
                    <div key={pokemon.id} className="pokemon-card">
                        <img src={pokemon.image} alt={pokemon.name} />
                        <p>#{pokemon.id}</p>
                        <p>{pokemon.name}</p>
                    </div>
                ))}
            </div>
        </main>
    );
}

