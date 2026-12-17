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
            <h1>Pokédex</h1>

            {pokemons.map((pokemon) => (
                <div key={pokemon.id}>
                    <img src={pokemon.image} alt={pokemon.name} />
                    <p>#{pokemon.id}</p>
                    <p>{pokemon.name}</p>
                </div>
            ))}
        </main>
    );
}

