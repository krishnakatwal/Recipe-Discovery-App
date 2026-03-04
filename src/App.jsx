import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import CategoryPage from "./pages/CategoryPage";
import RecipeDetailsPage from "./pages/RecipeDetailPage";
import SearchFun from "./pages/SearchFun";
import FavoritesPage from "./pages/FavoritePage";
import Navbar from "./components/NavBar";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* Home page showing categories */}
        <Route path="/" element={<HomePage />} />
        {/* Dynamic category page */}
        <Route path="/category/:strCategory" element={<CategoryPage />} />
        {/* Dynamic recipe detail page */}
        <Route path="/recipe/:idMeal" element={<RecipeDetailsPage />} />
        <Route path="/search" element={<SearchFun />} />
        <Route path="/favorites" element={<FavoritesPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
