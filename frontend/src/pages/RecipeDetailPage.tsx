import { useEffect, useState } from "react";
import RecipeDetails from "../components/RecipeDetails";
//import type { Recipe } from "../models/recipe";
import { Button, IconButton, Stack, Typography } from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility" ;
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff" ;
import { Link, useNavigate, useParams } from "react-router";
import type { Recipe } from "../models/recipe";
import type { User } from "../models/user";
//import { useRecipes } from "../hooks/useRecipes";
//import { getRecipe } from "../services/recipes.service";

interface RecipeDetailsPageProps {
    recipe : Recipe | null ;
    onDelete : (id : number) => void ;
    setId: (id: number) => void ;
    user : User | null ;
}

const RecipeDetailPage = ({recipe , onDelete, setId , user}: RecipeDetailsPageProps) => {
  const [isMasque , setIsMasque] = useState(false) ;
  const { id } = useParams();
  //const {recipe} = useRecipes() ;

  const navigate = useNavigate() ;

  useEffect(() => { //Ici on utilise useEffect car l'url ne fait pas partir de React , react ne lit pas
    if (!id && isNaN(Number(id))) return;    
    setId(Number(id)); //C'est ici qu'on met à jour l'id de notre /hooks/useRecipe()
  });

  //const oneRecipe = recipes.find((r) => r.id === Number(id)) ;
 
  if(recipe === null) {
    return(
        <>
           <Typography>Recette Introuvable</Typography>
           <Button component={Link} to="/">Retour aux Recettes</Button>
        </>
    )
  }

  const canDelete = user !== null && (user.id === recipe.authorId || user.role === "admin") ;
  const handleDelete = () => {
    if(canDelete === true) {
      onDelete(recipe.id) ;
     navigate("/" , {replace: true}) ;
    }
     
  }

  const masquerRecipelist = () => {
     setIsMasque((prev) => !prev) ;
  } ;
  
  

   return(
     //<RecipeDetails recipe={recipes[0]}/>
      <Stack direction="row" spacing={1} sx={{ alignItems: "center"}}>
             <IconButton onClick={masquerRecipelist}  aria-label={isMasque ? "Reafficher" : "Masquer"}>
               {isMasque ? <VisibilityIcon /> : <VisibilityOffIcon />}
             </IconButton>
              {isMasque ? "Reafficher nos détails de recette" : 
                  <>
                    <Button onClick={() => navigate(-1)} >Retour</Button>
                    <RecipeDetails recipe={recipe}/>
                    <Button color="error" onClick={handleDelete}>Supprimer</Button>
                  </> 
              }
              
      </Stack>

   )
   
}

export default RecipeDetailPage ;