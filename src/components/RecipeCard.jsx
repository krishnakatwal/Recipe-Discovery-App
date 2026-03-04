import { Link } from "react-router-dom";

export default function RecipeCard({ meal }) {
  return (
    <>
      <Link to={"/recipe/${meal.idMeal}"}>
        <img
          style={{
            width: "100%",
            height: "150px",
            objectFit: "cover",
            borderRadius: "6px",
          }}
          src={meal.strMealThumb}
          alt={meal.strMeal}
        />
        <h3 style={{padding:"10px"}}>{meal.strMeal}</h3>
      </Link>
    </>
  );
}
