import Link from "next/link";
import Image from "next/image";
import LikeButton from "./LikeButton";

export default function MovieCard({ movie }) {
    const imageUrl = movie.poster_path
        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        : 'https://via.placeholder.com/500x750?text=No+Image';

    return (
        <div className="bg-gray-800 rounded-lg overflow-hidden shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 group h-full relative">

            {/* El botón está "suelto" dentro del div relativo,
         con z-index alto para estar encima de todo
      */}
            <LikeButton id={movie.id} />

            {/* El enlace envuelve el contenido visible */}
            <Link href={`/movie/${movie.id}`} className="flex flex-col h-full">

                {/* IMAGEN */}
                <div className="relative h-[400px] w-full">
                    <Image
                        src={imageUrl}
                        alt={movie.title}
                        fill
                        className="object-cover group-hover:opacity-80 transition-opacity"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                </div>

                {/* INFO */}
                <div className="p-4 flex flex-col flex-grow justify-between">
                    <h3 className="font-bold text-lg text-white truncate" title={movie.title}>
                        {movie.title}
                    </h3>
                    <div className="flex justify-between items-center mt-2">
            <span className="text-yellow-400 font-bold flex items-center gap-1">
              ⭐ {movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'}
            </span>
                        <span className="text-xs text-gray-400 bg-gray-700 px-2 py-1 rounded">
              {movie.release_date?.split('-')[0] || 'N/A'}
            </span>
                    </div>
                </div>
            </Link>
        </div>
    );
}