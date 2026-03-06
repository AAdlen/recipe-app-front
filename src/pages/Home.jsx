  import React, { useState } from 'react'
  import { getRecipes } from '../services/api';
  import RecipeCard from './RecipeCard';

  function Home() {

    const { data, loading , error} = getRecipes()
    const recipes = data;

    return (
      <>
        {loading && (
          <div>
            <p>Chargement des données en cours...</p>
          </div>
        )}
        {error && (
          <div>
            <p>Erreur : {error}</p>
          </div>
        )}
          {recipes && (
            <div>
              {recipes.map((recipe) => (
                <RecipeCard recipe={recipe} key={recipe.id} />
              ))}
            </div>
          )}
      </>
    )
  }

  export default Home