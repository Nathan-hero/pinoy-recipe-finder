import { Link } from "react-router-dom";
import { useFavorites } from "../contexts/FavoritesContext";

function Navbar() {
  const { favorites } = useFavorites();

  return (
    <nav className="bg-white shadow-md" style={{ 
      backgroundImage: "linear-gradient(to left, rgba(255,255,255,1), rgba(255,255,255,0)), url('/images/Flag.png')",
      backgroundSize: "cover",
      backgroundPosition: "center",
     }}>
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        <Link to="/" className="text-2xl font-bold text-rose-800">Filipino Recipe Book</Link>
        <div className="flex gap-6 items-center">
          <Link to="/" className="hover:text-rose-400 text-rose-900">Home</Link>
          <Link to="/favorites" className="hover:text-rose-400 text-rose-900">
            Favorites <span className="ml-1 px-2 py-0.5 bg-rose-100 text-rose-400 rounded-full text-sm">{favorites.length}</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
