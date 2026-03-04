import { Link } from "react-router-dom";

import useFetch from "../hooks/useFetch";

export default function HomePage() {
  const { data, laoding,error } = useFetch(
    "https://www.themealdb.com/api/json/v1/1/categories.php",
  );

  if (laoding) return <p>Loading</p>;

  return (
    <div>
      <h1>Recipe Categories List</h1>

      {data?.categories?.map((category) => (
        <Link
          key={category.idCategory}
          to={`/category/${category.strCategory}`}
        >
          <h3>{category.strCategory}</h3>
        </Link>
      ))}
    </div>
  );
}
