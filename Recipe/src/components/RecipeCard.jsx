import { Link } from "react-router-dom";

function RecipeCard({ recipe }) {
  return (
    <div className="bg-white rounded-2xl shadow hover:shadow-xl transition overflow-hidden">
      <img src={recipe.image} alt={recipe.name} className="h-40 w-full object-cover" />
      <div className="p-4">
        <h3 className="font-semibold text-lg text-gray-800">{recipe.name}</h3>
        <Link
          to={`/recipe/${recipe.id}`}
          className="mt-3 inline-block text-rose-800 hover:underline text-sm"
        >
          View Details →
        </Link>
      </div>
    </div>
  );
}

export default RecipeCard;
