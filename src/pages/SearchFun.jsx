import { useSearchParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import RecipeCard from "../components/RecipeCard";
import Spinner from "../components/Spinner";



export default function SearchFun() {

  const [searchParams] = useSearchParams();
  const query = searchParams.get("query");

  //   Only fetch if query exists
  const { data, loading, error } = useFetch(
    query
      ? `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
      : null,
  );

  if (!query) return <p>Please enter a search term.</p>;
  if (loading) return <Spinner/>
  if (error) return <p>Error: {error}</p>;
  if (!data?.meals) return <p>No recipes found for "{query}"</p>;

  return (
    <div style={{padding:"20px"}}>
      <div>
        <h2>Search results for "{query}"</h2>
        <div style={{display:"grid",gap:"20px" ,marginTop:"20px",
         
        }}> 
          {data.meals.map((meal) => (
            <RecipeCard key={meal.idMeal} meal={meal} />
          ))}
        </div>
      </div>
    </div>
  );
}
