/**const recipe = {
  title: "Pates Carbonara",
  imageUrl: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800",
  duration : 20 ,
  difficulty: "Facile"
} ;**/

import {Card , CardActions , CardMedia , Button , Typography , CardContent, Rating, Chip} from "@mui/material" ;
import FavoriteButton from "./FavoriteButton";
import type {Recipe}  from "../models/recipe";
import { categories } from "../data/categories";
import { Link } from "react-router";
//import { Key } from "@mui/icons-material";
//import { recipes } from "../data/recipes";

interface RecipeCardProps {
  recipe : Recipe ;
  //isFavorite : boolean ;
  isFavorite : (id : number) => boolean ;
  onDelete : (id : number) => void ;
 // onToggle : (isFavorite : boolean , recipe : Recipe) => void ;
  onToggle : (id : number) => void ;
}

const RecipeCard = ({ recipe , onDelete , onToggle , isFavorite} : RecipeCardProps) => {
    /**return(
      <div>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
        <img src={imageUrl}  alt={title}/>
        <p> Durée : {duration} minutes</p>
        <br />
        <p> Difficulté {difficulty} / 5</p>
      </div>
    )**/

    const catNma = categories.find(cat => cat.id === recipe.categoryId)?.name ?? 'pas de nom';
    


    return <>
    <Card sx={{ maxWidth: 500}}>
       <CardMedia component="img" height="200" image={recipe.imageUrl} alt={recipe.title} />
       <CardContent>
        <Typography variant="h6" component="h2">
          {recipe.title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Durée: {recipe.cookTime + recipe.prepTime}  minutes
        </Typography>

         <Typography component="legend">Niveau de Difficulté</Typography>
         <Rating  name="customized-difficulty" defaultValue={recipe.difficulty} max={5} readOnly/>
          <Chip label={catNma} />
          {recipe.tags.map((tag) => <Chip  key={tag} label={tag}/>)}

         <Typography>
           {recipe.description}
         </Typography>

       </CardContent>
       <CardActions>
        <Button size="small" component={Link} to={`/recipes/${recipe.id}`}>Voir la recette</Button>
        <FavoriteButton isFavorite={isFavorite} recette={recipe} onToggle={onToggle}/>
       </CardActions>
       <CardActions>
        <Button color="error" onClick={() => onDelete(recipe.id)}>Supprimer</Button>
       </CardActions>
    </Card>
    </>
};

export default RecipeCard ;