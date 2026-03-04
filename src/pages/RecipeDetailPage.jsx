import { useFavorites } from "../context/FavoriteContext";
import { useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import Spinner from "../components/Spinner";

export default function RecipeDetailsPage() {
  const { idMeal } = useParams(); // get recipe ID from URL
  console.log("Recipie Id:", idMeal);
  const { data, loading, error } = useFetch(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${idMeal}`,
  );

  const { favorites, addFavorite, removeFavorite, isFavorite } = useFavorites();

  if (loading) return <Spinner/>;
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
    <div style={{ padding: "20px",width:"100%",maxWidth:"800px",margin:"0 auto" }}>
      <h1>{recipe.strMeal}</h1>

      {/* Favorites Button */}
      <button
        onClick={() =>
          isFavorite(recipe.idMeal)
            ? removeFavorite(recipe.idMeal)
            : addFavorite(recipe.idMeal)
        }
        style={{
          margin: "10px 0 20px 0",
          padding: "10px 16px",
          borderRadius: "5px",
          border: "none",
          backgroundColor: isFavorite(recipe.idMeal) ? "#f56565" : "#48bb78",
          color: "white",
          cursor: "pointer",
          gap:"20px"
        }}
      >
        {isFavorite(recipe.idMeal)
          ? "Remove from Favorites"
          : "Add to Favorites"}
      </button>

      {/* Recipe Image */}
      <div style={{textAlign: "center", marginBottom: "20px"}}>
      <img
        src={recipe.strMealThumb}
        alt={recipe.strMeal}
        style={{ width: "100%",
      maxWidth: "400px",
      borderRadius: "12px", }}
      />
      </div>
      {/* Ingredients */}
      <h2 style={{marginBottom:"8px"}}>Ingredients</h2>
      <ul style={{paddingLeft:"20px",marginBottom: "20px",listStyle:"none"}}>
        {ingredients.map((item, index) => (
          <li key={index} style={{ marginBottom: "4px" }}>
            {item}
          </li>
        ))}
      </ul>
      {/* Instructions */}
      <h2 style={{ marginBottom: "8px" }}>Instructions</h2>
      <p style={{ lineHeight: "1.6", textAlign: "justify" }}>{recipe.strInstructions}</p>
    </div>
  );
}
