import { createContext, useContext } from "react";
import useLocalStroage from "../hooks/useLocalStorage";

// create contextApi
const FavoriteContext = createContext();

//provioder component
export function FavoriteProvider({ children }) {
  //use localstorage to presit favorites recipes
  const [favorites, setFavorites] = useLocalStroage("favoriteRecipes", []);

  //Add a recipe ID to favorites
  const addFavorite = (id) => {
    if (!favorites.includes(id)) {
      setFavorites([...favorites, id]);
    }
  };

  //Remove a recipe ID from favorites
  const removeFavorite = (id) => {
    setFavorites(favorites.filter((favId) => favId !== id));
  };

  //check if a recipe ID Is in favorites
  const isFavorite = (id) => favorites.includes(id);

  return (
    <FavoriteContext.Provider
      value={{ favorites, addFavorite, removeFavorite, isFavorite }}
    >
      {children}
    </FavoriteContext.Provider>
  );
}
//custom hook to use the favorite context
export const useFavorites = () => useContext(FavoriteContext);
