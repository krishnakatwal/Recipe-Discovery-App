import { useFavorites } from "../context/FavoriteContext";
import { useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";

export default function RecipeDetailsPage() {
  const { idMeal } = useParams(); // get recipe ID from URL
  console.log("Recipie Id:", idMeal);
  const { data, loading, error } = useFetch(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${idMeal}`,
  );

  const { favorites, addFavorite, removeFavorite, isFavorite } = useFavorites();

  if (loading) return <p>Loading recipe...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!data || !data.meals) return <p>No recipe found</p>;

  const recipe = data.meals[0];
  // Gather ingredients and measures
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = recipe[`strIngredient${i}`];
    const measure = recipe[`strMeasure${i}`];
    // if (ingredient) {
    //   ingredients.push(`${measure} ${ingredient}`);
    if (ingredient && ingredient.trim()) {
      ingredients.push(`${ingredient} - ${measure}`);
    }
    // }
  }
  // const favorite = isFavorite(recipe.idMeal);

  return (
    <div style={{ padding: "20px" }}>
      <h1>{recipe.strMeal}</h1>

      {/* Favorites Button */}
      <button
        onClick={() =>
          isFavorite(recipe.idMeal)
            ? removeFavorite(recipe.idMeal)
            : addFavorite(recipe.idMeal)
        }
        style={{
          margin: "10px 0",
          padding: "8px 12px",
          borderRadius: "5px",
          border: "none",
          backgroundColor: isFavorite(recipe.idMeal) ? "#f56565" : "#48bb78",
          color: "white",
          cursor: "pointer",
        }}
      >
        {isFavorite(recipe.idMeal)
          ? "Remove from Favorites"
          : "Add to Favorites"}
      </button>
      {/* Recipe Image */}
      <img
        src={recipe.strMealThumb}
        alt={recipe.strMeal}
        style={{ width: "300px", borderRadius: "8px" }}
      />
      {/* Recipe Image */}
      <h2>Ingredients</h2>
      <ul>
        {ingredients.map((item, index) => (
          <li key={index} style={{ marginBottom: "4px" }}>
            {item}
          </li>
        ))}
      </ul>
      {/* Ingredients */}
      <h2>Instructions</h2>
      <p>{recipe.strInstructions}</p>
    </div>
  );
}
