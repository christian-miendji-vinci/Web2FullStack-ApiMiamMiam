import { useState } from "react";
import RecipeDetails from "../components/RecipeDetails";
import type { Recipe } from "../models/recipe";
import { Button, IconButton, Stack, Typography } from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility" ;
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff" ;
import { Link, useNavigate, useParams } from "react-router";

interface RecipeDetailsPageProps {
    recipes : Recipe[] ;
    onDelete : (id : number) => void ;
}

const RecipeDetailPage = ({recipes , onDelete }: RecipeDetailsPageProps) => {
  const [isMasque , setIsMasque] = useState(false) ;
  const { id } = useParams() ;
  const navigate = useNavigate() ;

  const oneRecipe = recipes.find((r) => r.id === Number(id)) ;

  if(!oneRecipe) {
    return(
        <>
           <Typography>Recette Introuvable</Typography>
           <Button component={Link} to="/">Retour aux Recettes</Button>
        </>
    )
  }

  const handleDelete = () => {
     onDelete(oneRecipe.id) ;
     navigate("/" , {replace: true}) ;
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
                    <RecipeDetails recipe={oneRecipe}/>
                    <Button color="error" onClick={handleDelete} >Supprimer</Button>
                  </> 
              }
      </Stack>

   )
   
}

export default RecipeDetailPage ;