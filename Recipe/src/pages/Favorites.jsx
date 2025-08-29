import { useFavorites } from "../contexts/FavoritesContext";
import RecipeCard from "../components/RecipeCard";

function Favorites() {
  const { favorites } = useFavorites();

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-rose-800">Your Favorites</h2>
      {favorites.length === 0 ? (
        <p className="text-pink-400">You have no favorites yet.</p>
      ) : (
        <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-6">
          {favorites.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;
