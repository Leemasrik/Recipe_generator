import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


import '../App.css';

function Home({ token, handleLogout }) {
  const [ingredients, setIngredients] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const navigate = useNavigate(); 
  const detailsRef = useRef(null);

  useEffect(() => {
    if (!token) {
      navigate("/login"); // redirect to login if no token
    }
  }, [token, navigate]);

  // Fetch favorites
  const fetchFavorites = async () => {
    if (!token) return;
    try {
      const res = await axios.get("http://localhost:5000/api/favorites", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setFavorites(res.data.map((f) => f.recipeId));
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchFavorites();
  }, [token]);

  const fetchRecipes = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/recipes", {
        params: { ingredients },
      });
      setRecipes(response.data);
      setSelectedRecipe(null);
    } catch (error) {
      console.error("Error fetching recipes", error);
    }
  };

  const fetchRecipeDetails = async (id) => {
    try {
      const response = await axios.get(`http://localhost:5000/api/recipes/${id}`);
      setSelectedRecipe(response.data);
      setTimeout(() => {
        detailsRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 200);
    } catch (error) {
      console.error("Error fetching recipe details", error);
    }
  };

  const toggleFavorite = async (recipe) => {
    if (!token) {
      alert("Please login to save favorites!");
      return;
    }

    try {
      if (favorites.includes(recipe.id)) {
        await axios.delete(`http://localhost:5000/api/favorites/${recipe.id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setFavorites(favorites.filter((id) => id !== recipe.id));
      } else {
        await axios.post(
          "http://localhost:5000/api/favorites",
          {
            recipeId: recipe.id,
            title: recipe.title,
            image: recipe.image,
          },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setFavorites([...favorites, recipe.id]);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
  <div className="app-container">

    {/* Header */}
    <header className="nav-header">
  <div className="nav-left">
    <h1>Recipe Generator</h1>
  </div>

  <div className="nav-right">
    <span className="welcome-text">Welcome, {localStorage.getItem("username")} 👋</span>

    {token && (
      <button className="logout-btn" onClick={handleLogout}>
        Logout
      </button>
    )}
  </div>
</header>


    {/* Search Bar */}
    <div className="search-bar">
      <input
        type="text"
        value={ingredients}
        onChange={(e) => setIngredients(e.target.value)}
        placeholder="Enter ingredients (e.g. chicken, tomato)"
      />
      <button onClick={fetchRecipes}>Search Recipes</button>
    </div>

    {/* Recipes Grid */}
    <div className="recipes-row">
      {recipes.map((recipe) => (
        <div className="recipe-card" key={recipe.id}>
          <img src={recipe.image} alt={recipe.title} />
          <h2>{recipe.title}</h2>

          <button onClick={() => fetchRecipeDetails(recipe.id)}>
            View Details
          </button>

          <button
  className={`save-btn ${favorites.includes(recipe.id) ? "saved" : ""}`}
  onClick={() => toggleFavorite(recipe)}
>
  {favorites.includes(recipe.id) ? "❤️ Saved" : "🤍 Save"}
</button>


        </div>
      ))}
    </div>

    {/* Saved Recipes Section */}
{favorites.length > 0 && (
  <div className="saved-section">
    <h2 className="saved-title">❤️ Saved Recipes</h2>

    <div className="saved-grid">
      {recipes
        .filter((recipe) => favorites.includes(recipe.id))
        .map((recipe) => (
          <div className="saved-card" key={recipe.id}>
            <img src={recipe.image} alt={recipe.title} />
            <h3>{recipe.title}</h3>

            <button
              className="save-btn saved"
              onClick={() => toggleFavorite(recipe)}
            >
              Remove
            </button>
          </div>
        ))}
    </div>
  </div>
)}


    {/* Recipe Details */}
    {selectedRecipe && (
      <div ref={detailsRef} className="recipe-details">

        <img src={selectedRecipe.image} alt={selectedRecipe.title} />

        <h2>{selectedRecipe.title}</h2>

        <h3>Ingredients</h3>
        <ul>
          {selectedRecipe.extendedIngredients.map((ing) => (
            <li key={ing.id}>{ing.original}</li>
          ))}
        </ul>

        <h3>Instructions</h3>
        <p
          dangerouslySetInnerHTML={{
            __html: selectedRecipe.instructions,
          }}
        ></p>

      </div>
    )}

  </div>
);

}

export default Home;
