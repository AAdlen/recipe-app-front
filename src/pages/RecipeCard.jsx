import React from 'react'
import { Link } from 'react-router-dom'

function RecipeCard({ recipe }) {
    return (
        <Link to={`/recipes/${recipe.id}`}>
                    <h1>{recipe.title}</h1>
                    <h2>{recipe.description}</h2>
                    <p>Temps de preparation : {recipe.prepTime} minutes</p>
                    <p>Catégorie : {recipe.category}</p>
        </Link>
    )
}

export default RecipeCard