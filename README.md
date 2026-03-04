
                                             Recipe App

Description

This is a React-based recipe application that allow users to browse recipes by category, search for specific recipes, view detailed recipe information, and manage a personal list of “favorite” recipes.The app fetches recipe data from TheMealDB API and provides a seamless user experience for exploring various meal categories, viewing detailed recipe instructions, and managing favorites.    


Features include:

- Home Page: Browse all recipe categories.

- Category Pages: View all recipes in a selected category.

- Recipe Details Page: See full details of a recipe, including ingredients, measures, instructions, and image.

- Favorites: Add or remove recipes from your favorites list, stored in localStorage.

- Search: Search for recipes by name via a search bar in the Navbar.

- Reusable Components: Includes Navbar, RecipeCard, Spinner, and ErrorMessage for clean and maintainable UI.

- Dynamic Routing: Uses React Router for navigating between categories, recipes, search results, and favorites.


Installation

Clone the repository:

git clone https://github.com/krishnakatwal/Recipe-Discovery-App.git
cd Recipe-Discovery-App

Install dependencies:

npm install

Start the development server:

npm run dev

Open the app:

Open your browser and go to http://localhost:5173 (or the URL shown in the terminal).

Usage

- Click on recipe categories on the home page to see all recipes in that category.

- Click on a recipe to view ingredients and instructions.

- Use the Add to Favorites / Remove from Favorites button to manage your favorite recipes.

- Use the search bar in the Navbar to find recipes by name.

- Visit the Favorites page to see all saved recipes.

Tech Stack

- React

- React Router

- Context API for Favorites

- Custom hooks: useFetch and useLocalStorage

- CSS for styling (inline and modular styles)

