"use client";

import  { useState} from "react";
import { useRouter } from "next/navigation";

export default function SearchBar (){
    const [text ,setText] = useState("");
    const router = useRouter();

    const handleSubmit =(e) => {
        e.preventDefault();
        if(!text)return ;

        router.push(`/search?query=${text}`);
        setText("");
    };
    return (
        <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto mb-8">
            <div className="relative flex items-center">
                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Buscar película..."
                    className="w-full bg-gray-800 text-white rounded-full py-3 px-6 pl-12 focus:outline-none focus:ring-2 focus:ring-red-600 shadow-lg"
                />
                {/* Icono de lupa */}
                <svg
                    className="absolute left-4 w-5 h-5 text-gray-400"
                    fill="none" stroke="currentColor" viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>

                <button
                    type="submit"
                    className="absolute right-2 bg-red-600 hover:bg-red-700 text-white px-4 py-1.5 rounded-full text-sm font-bold transition-colors"
                >
                    Buscar
                </button>
            </div>
        </form>
    );
}