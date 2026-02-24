"use client";

import { useState, useEffect } from "react";

export default function LikeButton({ id }) {
    const [liked, setLiked] = useState(false);

    useEffect(() => {
        // Verificamos que estamos en el navegador para evitar errores de servidor
        if (typeof window !== "undefined") {
            const favorites = JSON.parse(localStorage.getItem("favorites") || "[]");
            setLiked(favorites.includes(id));
        }
    }, [id]);

    const toggleLike = (e) => {
        // Importante: Evita que el click atraviese y active el Link de la película
        e.preventDefault();
        e.stopPropagation();

        const favorites = JSON.parse(localStorage.getItem("favorites") || "[]");

        if (liked) {
            // Quitar de favoritos
            const newFavorites = favorites.filter((favId) => favId !== id);
            localStorage.setItem("favorites", JSON.stringify(newFavorites));
            setLiked(false);
        } else {
            // Añadir a favoritos
            favorites.push(id);
            localStorage.setItem("favorites", JSON.stringify(favorites));
            setLiked(true);
        }
    };

    return (
        <button
            onClick={toggleLike}
            className={`absolute top-2 right-2 p-2 rounded-full shadow-md transition-all z-20 ${
                liked
                    ? "bg-white text-red-600 scale-110"
                    : "bg-gray-800/60 text-white hover:bg-white hover:text-red-600"
            }`}
        >
            <svg
                xmlns="http://www.w3.org/2000/svg"
                fill={liked ? "currentColor" : "none"}
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-6 h-6"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
                />
            </svg>
        </button>
    );
}