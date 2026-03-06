import React from 'react'
import { deleteRecipe, getRecipe } from '../services/api'
import { useNavigate, useParams } from 'react-router-dom'

function RecipeDetail() {

    const navigate = useNavigate();

    const { id } = useParams()
    const { data, loading, error } = getRecipe(id)
    const recipe = data;

    const confirmDelete = () => {
        if(window.confirm("Voulez vous vraiment supprimer cette recette ?")){
            deleteRecipe(recipe.id);
            navigate(`/`)
        }
    }

    return (
        <>
            <h1>{recipe.title}</h1>
            <h2>{recipe.description}</h2>
            <div>
                <h3>Ingredients : </h3>
                <ul>
                    {recipe && recipe.ingredients && (recipe.ingredients.map((ingredient, index) =>
                        <li key={"ingredient-"+index}>{ingredient}</li>
                    ))}
                </ul>
            </div>
            <div>
                <h3>Etapes : </h3>
                <ol>
                    {recipe && recipe.steps && (recipe.steps.map((step, index) =>
                        <li key={"step-"+index}>{step}</li>
                    ))}
                </ol>
            </div>
            <p>Categorie : {recipe.category}</p>
            <form action={`../edit/${recipe.id}`}>
                <button>Modifier cette recette</button>
            </form>
            <form>
                <button onClick={confirmDelete}>Supprimer cette recette</button>
            </form>
        </>
    )
}

export default RecipeDetail