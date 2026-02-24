export default function Loading() {
    return (
        <div className="min-h-screen bg-gray-900 flex justify-center items-center">
            <div className="flex flex-col items-center gap-4">
                {/* SPINNER ANIMADO CON TAILWIND */}
                <div className="w-16 h-16 border-4 border-red-600 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-white text-xl animate-pulse">Cargando película...</p>
            </div>
        </div>
    );
}