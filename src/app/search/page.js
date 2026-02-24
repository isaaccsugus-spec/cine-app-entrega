import MovieCard from "@/components/MovieCard";

// 1. Función para buscar en la API de TMDB
async function getSearchResults(query) {
    const apiKey = process.env.TMDB_API_KEY;

    // Usamos el endpoint de "search" en lugar de "popular"
    const url = `https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&language=es-ES&query=${query}&page=1`;

    const res = await fetch(url);

    if (!res.ok) throw new Error("Error al buscar películas");

    const data = await res.json();
    return data.results;
}

// 2. Página de Resultados
export default async function SearchPage({ searchParams }) {
    // Leemos el parámetro ?query= de la URL
    // OJO: En Next.js 15 searchParams es una promesa, hay que poner await
    const { query } = await searchParams;

    // Si no hay búsqueda, no hacemos nada
    if (!query) return <div className="text-white">Escribe algo para buscar...</div>;

    // Pedimos los datos al servidor
    const movies = await getSearchResults(query);

    return (
        <div>
            <h2 className="text-3xl font-bold mb-8 border-l-8 border-yellow-400 pl-4">
                🔎 Resultados para: <span className="text-yellow-400">"{query}"</span>
            </h2>

            {movies.length === 0 ? (
                <div className="text-center py-20">
                    <p className="text-2xl text-gray-400">No encontramos nada con ese nombre 😢</p>
                    <a href="/" className="text-red-500 hover:underline mt-4 block">Volver al inicio</a>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                    {movies.map((movie) => (
                        <MovieCard key={movie.id} movie={movie} />
                    ))}
                </div>
            )}
        </div>
    );
}