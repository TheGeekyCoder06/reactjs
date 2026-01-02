import { useState, useEffect } from "react";

export default function Recipes() {
  const [recipesList, setRecipesList] = useState([]);

  async function fetchRecipes() {
      try {
        const response = await fetch("https://dummyjson.com/recipes");
        const data = await response.json();
        setRecipesList(data.recipes); // correct key
      } catch (err) {
        console.error("Error fetching recipes:", err);
      }
  }

  useEffect(() => {
    fetchRecipes();
  }, []); // run only once

  return (
    <>
      <h1>Recipes List:</h1>
        <button onClick={fetchRecipes}>Fetch Recepies</button>
      <ul>
        {recipesList.map((recipe) => (
          <li key={recipe.id}>{recipe.name}</li>
        ))}
      </ul>
    </>
  );
}
