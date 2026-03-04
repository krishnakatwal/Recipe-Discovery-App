import { useFavorites } from "../context/FavoriteContext";
import useFetch from "../hooks/useFetch";
import { Link } from "react-router-dom";
import RecipeCard from "../components/RecipeCard";

export default function FavoritePage() {
  const { favorites } = useFavorites();

  if (!favorites || favorites.length === 0) {
    return (
      <div>
        <p>No favorite recipes </p>
        <p>You haven't added any recipes to your favorites</p>
      </div>
    );
  }

  return (
    <div>
      {favorites.map((id) => (
        <FavoriteRecipe key={id} id={id} />
      ))}
    </div>
  );
}
function FavoriteRecipe({ id }) {
  const { data, loading, error } = useFetch(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`,
  );
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error loading recipe</p>;
  if (!data?.meals) return null;


  return <RecipeCard meal={data.meals[0]} />;
}
