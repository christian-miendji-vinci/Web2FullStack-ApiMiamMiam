import { Navigate, useNavigate } from "react-router";
import RecipeForm from "../components/RecipeForm";
import type { NewRecipe, Recipe } from "../models/recipe";
import { useState } from "react";
import { Alert } from "@mui/material";


interface AddRecipePageProps {
    onAdd : (newRecipe : NewRecipe) => Promise<Recipe>;
    isLoggedIn : boolean ;
}

const AddRecipePage = ({isLoggedIn , onAdd}: AddRecipePageProps) => {
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate() ;
     
    if(!isLoggedIn) return <Navigate to="/login" replace/>

    const handleAdd = async (newRecipe : NewRecipe) => {
      try {
         const created = await onAdd(newRecipe) ;
         navigate(`/recipes/${created.id}`);
       } catch (err) {
          setError(err instanceof Error ? err.message : "Impossible d'enregistrer la recette");
       }
    }

    if(error) return <Alert>Erreur lors de l'ajout d'une recette : {error}</Alert>
    
    return(
        <RecipeForm onAdd={handleAdd} />
    )
}

export default AddRecipePage ;