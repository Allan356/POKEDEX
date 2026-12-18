
type Props = {
    params: Promise<{ name: string }>;
};

export default async function PokemonPage({ params }: Props) {
    const { name } = await params;

    const url = "https://pokeapi.co/api/v2/pokemon/" + name;
    const response = await fetch(url);
    const data = await response.json();

    const pokemonName = data.name;
    const pokemonImage = data.sprites.front_default;
    const pokemonId = data.id;

    return (
        <main>
            <div className="pokemon-detail">
                <img src={pokemonImage} alt={pokemonName} />
                <h1>#{pokemonId} - {pokemonName}</h1>
            </div>
        </main>
    );
}