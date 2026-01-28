import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-black to-gray-900 text-white px-4">
      
      <h1 className="text-7xl font-extrabold mb-4 text-red-500">404</h1>

      <p className="text-xl md:text-2xl font-semibold mb-2">
        Page Not Found
      </p>

      <p className="text-white/70 text-center max-w-md mb-6">
        Aap jis page ko dhund rahe ho, wo exist nahi karta ya galat URL hai.
      </p>

      <Link
        to="/"
        className="mt-4 rounded-full bg-white text-black px-6 py-3 font-semibold hover:bg-gray-200 transition"
      >
        ⬅ Back to Home
      </Link>
    </div>
  );
}
