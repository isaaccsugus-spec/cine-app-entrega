import Image from "next/image";
import { saveComment } from "@/app/actions"; 
// 👇 1. IMPORTAMOS PRISMA PARA PODER LEER LOS COMENTARIOS
import prisma from "@/lib/prisma";

async function getMovie(id) {
    const apiKey = process.env.TMDB_API_KEY;
    const res = await fetch(
        `https://api.themoviedb.org/3/movie/${id}?api_key=${apiKey}&language=es-ES`
    );

    if (!res.ok) {
        throw new Error("Película no encontrada");
    }

    return res.json();
}

export default async function MovieDetail({ params }) {
    const { id } = await params;

    // Pedimos los datos de la peli
    const movie = await getMovie(id);

    // 👇 2. BUSCAMOS LOS COMENTARIOS DE ESTA PELÍCULA EN LA BASE DE DATOS
    const comments = await prisma.comment.findMany({
        where: { movieId: movie.id },
        orderBy: { createdAt: 'desc' } // Para que salgan los más nuevos primero
    });

    // Lógica de la imagen
    const imageUrl = movie.backdrop_path
        ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
        : movie.poster_path
            ? `https://image.tmdb.org/t/p/original${movie.poster_path}`
            : 'https://via.placeholder.com/1280x720';

    return (
        <div className="min-h-screen bg-gray-900 text-white">
            {/* HERO SECTION */}
            <div className="relative w-full h-[60vh] md:h-[80vh]">
                <Image
                    src={imageUrl}
                    alt={movie.title}
                    fill
                    className="object-cover brightness-50"
                    priority
                />

                <div className="absolute bottom-0 left-0 w-full p-8 md:p-16 bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent">
                    <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">
                        {movie.title}
                    </h1>

                    <div className="flex flex-wrap gap-4 items-center text-sm md:text-base">
                        <span className="text-yellow-400 font-bold text-xl">
                            ⭐ {movie.vote_average.toFixed(1)}
                        </span>
                        <span className="bg-gray-800/80 px-3 py-1 rounded border border-gray-600">
                            {movie.release_date}
                        </span>
                        <span className="bg-gray-800/80 px-3 py-1 rounded border border-gray-600">
                            {movie.runtime} min
                        </span>
                        <div className="flex gap-2">
                            {movie.genres.map(g => (
                                <span key={g.id} className="bg-red-600 px-3 py-1 rounded-full font-semibold">
                                    {g.name}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* CONTENIDO PRINCIPAL */}
            <div className="max-w-4xl mx-auto p-8 md:p-12">
                
                {/* SINOPSIS */}
                <h2 className="text-2xl font-bold mb-4 border-l-4 border-red-600 pl-4">
                    Sinopsis
                </h2>
                <p className="text-gray-300 text-lg leading-relaxed mb-12">
                    {movie.overview || "No hay descripción disponible para esta película."}
                </p>

                {/* SECCIÓN DE COMENTARIOS */}
                <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 mb-12">
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                        💬 Deja tu opinión
                    </h3>
                    
                    <form action={saveComment} className="flex flex-col gap-4 mb-8">
                        <input type="hidden" name="movieId" value={movie.id} />
                        <textarea 
                            name="content"
                            placeholder="¿Qué te ha parecido la película? (Escribe algo...)"
                            className="w-full bg-gray-900 text-white p-4 rounded-lg border border-gray-600 focus:border-red-500 focus:outline-none min-h-[100px]"
                            required
                        />
                        <button 
                            type="submit" 
                            className="self-end bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-6 rounded-lg transition-all"
                        >
                            Publicar Comentario
                        </button>
                    </form>

                    {/* 👇 3. AQUÍ PINTAMOS LOS COMENTARIOS GUARDADOS 👇 */}
                    <div className="mt-8 border-t border-gray-700 pt-8">
                        <h4 className="text-lg font-bold mb-4 text-red-400">
                            Comentarios de los usuarios ({comments.length})
                        </h4>
                        
                        {comments.length === 0 ? (
                            <p className="text-gray-400 italic">No hay comentarios aún. ¡Sé el primero!</p>
                        ) : (
                            <div className="flex flex-col gap-4">
                                {comments.map((comment) => (
                                    <div key={comment.id} className="bg-gray-900 p-4 rounded-lg border border-gray-700">
                                        <p className="text-gray-200">{comment.content}</p>
                                        <span className="text-xs text-gray-500 mt-2 block">
                                            {comment.createdAt.toLocaleDateString('es-ES')}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                <a href="/" className="inline-block bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-6 rounded-lg transition-colors">
                    ⬅ Volver a la cartelera
                </a>
            </div>
        </div>
    );
}