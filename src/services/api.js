import axios from "axios"
import { useEffect, useState } from "react"

const apiUrl = `http://192.168.1.28:3000/recipes`;

const getData = (url) => {

    const [data, setData] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    useEffect(() => {

        const fetchData = async () => {
            setLoading(true)
            setError(null)

            try {
                const response = await axios.get(url)
                setData(response.data)
            } catch (error) {
                setError("Erreur")
            } finally {
                setLoading(false)
            }
        }

        fetchData();

    }, [url])

    return { data, loading, error }
}

const createData = async(url, content) => {

    try {
        const response = await axios.post(url, content);
        return response.data;
    } catch (error) {
        throw error;
    }
}


const updateData = async(url, content) => {

    try {
        const response = await axios.put(url, content);
        return response.data;
    } catch (error) {
        throw error;
    }
}

const deleteData = async(url) => {
    try {
        const response = await axios.delete(url);
        return response.data;
    } catch (error) {
        throw error;
    }
}

export const getRecipes = () => {
    const { data, loading, error } = getData(apiUrl)
    return { data, loading, error }
}

export const getRecipe = (id) => {
    if (id) {
        const { data, loading, error } = getData(apiUrl + "/" + id)
        return { data, loading, error }
    } else {
        return "No data";
    }
}

export const createRecipe = async (content) => {
    createData(apiUrl, content)
}

export const updateRecipe = (content, id) => {
    updateData(apiUrl+"/"+id, content)
}

export const deleteRecipe = (id) => {
    deleteData(apiUrl+"/"+id)
}