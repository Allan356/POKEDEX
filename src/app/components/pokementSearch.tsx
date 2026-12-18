
"use client"

import { useState } from "react";
import Link from "next/link";

type Pokemon = {
    id: number;
    name: string;
    image: string;
};

type Props = {
    pokemons: Pokemon[];
};

export default function PokemonSearch({ pokemons }: Props) {
    const [search, setSearch] = useState("");
    const filteredPokemons = pokemons.filter((pokemon) =>
        pokemon.name.includes(search.toLowerCase().trim())
    );

    return (
        <div>
            <div className="search-container">
                <input
                    type="text"
                    placeholder="Rechercher un Pokémon..."
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                />
            </div>

            <div className="pokemon-list">
                {filteredPokemons.map((pokemon) => (
                <Link
                    href={`/pokemon/${pokemon.name}`}
                    key={pokemon.id}
                    className="pokemon-card"
                >
                    <img src={pokemon.image} alt={pokemon.name} />
                    <p>#{pokemon.id}</p>
                    <p>{pokemon.name}</p>
                </Link>
                ))}
            </div>
        </div>
    );
}
