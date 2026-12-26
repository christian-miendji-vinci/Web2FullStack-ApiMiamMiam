import { Card, CardActions, CardContent, CardMedia, IconButton, Stack, Typography } from "@mui/material";
//import {recipes} from "../data/recipes"; 
import type { Recipe } from "../models/recipe";
import { useEffect, useState } from "react";
import Remove from "@mui/icons-material/Remove";
import Add from "@mui/icons-material/Add";

interface RecipesDetailsProps {
    recipe : Recipe ;
}

const RecipeDetails = ({recipe} : RecipesDetailsProps) => {
   //const recName = recipes.find((rec) => rec.id === recipe.id) ;
   const [serving , setServings] =  useState(recipe.servings) ;
    
   // ici je n'ai pas compris ce que ça doit faire exactement !!!
   //premier rendu de quoi ? le titre lié à cette recette ? 
   //page 5/19 séance 17
   //Que ce passerait- il si on avait mis [recipe.title] ? 
   //C'est quoi un rendu 
   useEffect(() => { 
       document.title = `${recipe.title}-MiamMiam` //2- ceci à jour ?
   }, [recipe.title]) ; //1- Dois je comprendre que en mettant ceci à jour ça met
   
   
   const decrement = () => setServings((sev) => sev - 1) ;
   const increament = () => setServings((sev) => sev + 1) ;

   const ratio = (serving / recipe.servings) ;
    
  return (

    
     <Card sx={{ maxWidth: 500 }}>
         <CardMedia  component="img" height="200" image={recipe.imageUrl} alt={recipe.title}/>
         <CardContent>
            <Typography variant="h6" component="h2">Description :{recipe.description}</Typography>
            <Typography>Temps :{recipe.cookTime + recipe.prepTime} minutes</Typography>

            <Stack direction="row" spacing={1} sx={{ alignItems: "center"}}>
                <IconButton onClick={decrement} disabled={serving <= 1} aria-label="Moins"><Remove /></IconButton>
                <Typography >Portion de {serving} personne(s)</Typography>
                <IconButton onClick={increament} aria-label="Plus" disabled={serving >= 50}><Add /></IconButton>
            </Stack>
            
            <ul>
            Ingredients 
                
                {recipe.ingredients.map((rec , index) => <li key={index}>{rec.quantity * ratio}  {rec.unit}  {rec.name}</li>)}

            </ul>
            
            <ol>
            Etapes de cuisson 

                {recipe.steps.map((step) => <li key={step}>{step}</li>)} 
            </ol>
         </CardContent>
         <CardActions>

         </CardActions>
     </Card>
  ) ;

} ;

export default  RecipeDetails ;