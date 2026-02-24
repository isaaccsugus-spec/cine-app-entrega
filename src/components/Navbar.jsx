import Link from 'next/link'

export default function Navbar() {
return (
    <nav className="flex justify-between items-center bg-black px-8 py-4 text-white shadow-md sticky top-0 z-50">
        {/* LOGO */}
        <Link href="/">
            <h1 className="text-3xl font-bold text-red-600 hover:text-red-500 transition-colors cursor-pointer">
                CINEAPP 🎬
            </h1>
        </Link>

        {/* ENLACES (De momento dummy) */}
        <div className="flex gap-4">
            <Link href="/" className="hover:text-gray-300">Inicio</Link>
            <Link href="#" className="hover:text-gray-300">Películas</Link>
            <Link href="#" className="hover:text-gray-300">Series</Link>
        </div>
    </nav>
);

}