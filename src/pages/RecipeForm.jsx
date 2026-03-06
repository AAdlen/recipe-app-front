import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import { createRecipe, getRecipe, updateRecipe } from '../services/api';


function RecipeForm() {

    const navigate = useNavigate();

    const { id } = useParams();
    const mode = id ? "Editing" : "Adding";
    const { data, loading, submitting, error } = getRecipe(id)

    const [formData, setFormData] = useState({
        id: Date.now(),
        title: '',
        description: '',
        ingredients: [],
        steps: [],
        prepTime: 0,
        category: ''
    })


    useEffect(() => {
        if (mode === "Editing" && data) {
            setFormData(data)
        }
    }, [mode, data])

    ///

    const handleSubmit = (event) => {
        event.preventDefault()
        let formattedIngredients = formData.ingredients.map(i => i.trim())
        let formattedSteps = formData.steps.filter(s => s.trim() !== '') 
        setFormData({ ...formData, ingredients: formattedIngredients})
        setFormData({ ...formData, steps: formattedSteps})
        if (mode == "Editing") {
            updateRecipe(formData, formData.id);
        } else {
            createRecipe(formData);
        }
        navigate(`/recipes/${formData.id}`)
    }

    const handleChange = (event, content) => {
        let formattedContent = content;
        if (event == "ingredients") {
            formattedContent = content.split(',');
        }
        if (event == "steps") {
            formattedContent = content.split('\n')
        }
        if (event == "prepTime") {
            formattedContent = Number(content);
        }
        setFormData({ ...formData, [event]: formattedContent })
        console.log(formData.ingredients)
    }

    return (
        <>
            <form style={{ display: 'flex', flexDirection: 'column' }} onSubmit={(event) => handleSubmit(event)}>
                <label htmlFor="">Titre :</label>
                <input value={formData.title} onChange={(event) => handleChange("title", event.target.value)} />
                <label htmlFor="">Description :</label>
                <input value={formData.description} onChange={(event) => handleChange("description", event.target.value)} />
                <label htmlFor="">Ingredients :</label>
                <input value={formData.ingredients} onChange={(event) => handleChange("ingredients", event.target.value)} />
                <label htmlFor="">Etapes :</label>
                <textarea rows="12" value={formData.steps.join('\n')} onChange={(event) => handleChange("steps", event.target.value)}>
                </textarea>
                <label htmlFor="">Temps de preparation (en minutes) :</label>
                <input value={formData.prepTime} onChange={(event) => handleChange("prepTime", event.target.value)} />
                <label htmlFor="">Categorie :</label>
                <input value={formData.category} onChange={(event) => handleChange("category", event.target.value)} />

                <button type='submit'>{mode == "Editing" ? "Modifier la recette !" : "Ajouter la recette !"}</button>
            </form>
        </>
    )

}

export default RecipeForm