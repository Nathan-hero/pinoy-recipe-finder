import { useParams } from "react-router-dom";
import recipes from "../data/recipes.json";
import { useFavorites } from "../contexts/FavoritesContext";

function RecipeDetail() {
  const { id } = useParams();
  const recipe = recipes.find((r) => r.id.toString() === id);
  const { favorites, addFavorite, removeFavorite } = useFavorites();

  const isFav = favorites.some((f) => f.id === recipe.id);

  return (
    <div className="bg-white p-6 rounded-2xl shadow max-w-3xl mx-auto">
      <img src={recipe.image} alt={recipe.name} className="w-full h-64 object-cover rounded-xl mb-6" />
      <h2 className="text-2xl font-bold mb-4 text-rose-800">{recipe.name}</h2>

      <h3 className="font-semibold mb-2 text-rose-800">Ingredients:</h3>
      <ul className="list-disc list-inside mb-4 text-gray-700">
        {recipe.ingredients.map((ing, idx) => (
          <li key={idx}>{ing}</li>
        ))}
      </ul>

      <h3 className="font-semibold mb-2">Instructions:</h3>
      <p className="text-gray-700 mb-6">{recipe.instructions}</p>

      <button
        onClick={() => (isFav ? removeFavorite(recipe.id) : addFavorite(recipe))}
        className={`px-4 py-2 rounded-xl font-medium ${
          isFav
            ? "bg-red-100 text-red-600 hover:bg-red-200"
            : "bg-red-900 text-white hover:bg-red-700"
        }`}
      >
        {isFav ? "Remove from Favorites" : "Add to Favorites"}
      </button>
    </div>
  );
}

export default RecipeDetail;
