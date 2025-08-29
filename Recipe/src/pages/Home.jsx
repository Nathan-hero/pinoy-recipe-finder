import { useState, useEffect } from "react";
import recipesData from "../data/recipes.json";
import RecipeCard from "../components/RecipeCard";

function Home() {
  const [recipes, setRecipes] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    setRecipes(recipesData);
  }, []);

  const filtered = recipes.filter((r) =>
    r.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="flex justify-center mb-6 text-rose-800">
        <input
          type="text"
          placeholder="🔍 Search recipes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-4 py-2 w-full max-w-md border rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-900"
        />
      </div>
      <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-6">
        {filtered.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
      {filtered.length === 0 && (
        <p className="text-center text-pink-500 mt-6 text-lg font-bold">No recipes found.</p>
      )}
    </div>
  );
}

export default Home;
