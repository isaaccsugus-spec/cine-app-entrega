import MovieCard from "@/components/MovieCard";
import SearchBar from "@/components/SearchBar"; // ✅ Importamos el componente

async function getMovies() {
    const apiKey = process.env.TMDB_API_KEY;
    const url = `https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}&language=es-ES&page=1`;

    const res = await fetch(url);

    if (!res.ok) {
        throw new Error('Fallo al cargar películas. Revisa tu API Key.');
    }

    const data = await res.json();
    return data.results;
}

export default async function Home() {
    const movies = await getMovies();

    return (
        <div>
            <h2 className="text-3xl font-bold mb-8 border-l-8 border-red-600 pl-4 flex items-center gap-2">
                🔥 Tendencias Hoy
            </h2>

            {/* ✅ BARRA DE BÚSQUEDA AÑADIDA */}
            <SearchBar />

            {/* ✅ REJILLA DE PELÍCULAS (Solo una vez) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {movies.map((movie) => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>
        </div>
    );
}