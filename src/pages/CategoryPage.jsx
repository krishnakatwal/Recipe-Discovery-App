import { Link,useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import Spinner from "../components/Spinner";


export default function CategoryPage() {
  const { strCategory } = useParams();

  const { data, loading, error } = useFetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?c=${strCategory}`,
  );
  if (loading) return <Spinner/>
  if (error) return <p>Error: {error}</p>;
  if (!data) return <p>No recipes found</p>;

  return(
    <div>
         <h1>{strCategory} Recipes</h1>
         {data.meals?.map((meal)=> (
            <Link key={meal.idMeal}
            to={`/recipe/${meal.idMeal}`}
            >
                  <p>{meal.strMeal}</p>
            </Link>
         ))}
    </div>
  )
}
