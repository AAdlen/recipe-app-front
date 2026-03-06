import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import RecipeCard from './pages/RecipeCard'
import RecipeDetail from './pages/RecipeDetail'
import RecipeForm from './pages/RecipeForm'


function App() {


    return (
        <BrowserRouter>
            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/recipes/:id' element={<RecipeDetail/>}/>
                <Route path='/add' element={<RecipeForm/>}/>
                <Route path='/edit/:id' element={<RecipeForm/>}/>
            </Routes>
        </BrowserRouter>
    )
}

export default App
