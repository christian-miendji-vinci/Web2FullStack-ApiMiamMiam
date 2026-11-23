import { Typography , Grid} from "@mui/material";
import RecipeCard from "./RecipeCard";
import type { Recipe } from "../models/recipe";
//import { recipes } from "../data/recipes";

interface RecipeListProps {
  recipes:Recipe[] ;
  onDelete : (id : number) => void ;
  isFavorite : boolean ;
  onToggle : (isFavorite : boolean , recipe : Recipe) => void ;
}

const RecipeList = ({recipes , onDelete , isFavorite , onToggle} : RecipeListProps) => {

    /**return(
         <div>
            <RecipeCard
              title="Pancakes moelleux"
              imageUrl="https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=800"
              duration={20}
              difficulty={4}
              description="Des pancakes épais et aérés pour un brunch réussi."
              category={3}
            />
            <br />
            <RecipeCard 
                title="Spaghetti carbonara"
                imageUrl="https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800"
                duration={45}
                difficulty={2}
                description="La vraie carbonara : guanciale, pecorino, oeufs et poivre. Pas de crème !"
                category={8}
            />
            <br />
            <RecipeCard 
               title="Soupe de potiron"
               imageUrl="https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?w=800"
               duration={55}
               difficulty={5}
               category={7}
            />
         </div>
    )**/

    if(recipes.length === 0) {
        return <Typography>Aucune Recette pour le moment</Typography>
    }
       

    return (
        <Grid container spacing={3}>
          {
            recipes.map((rec) =>(
                <Grid key={rec.id} size={{ xs: 12,  sm: 6 , md: 4}}>
                    <RecipeCard recipe={rec} onDelete={onDelete} onToggle={onToggle} isFavorite={isFavorite}/>
                </Grid>
            ))

            
          }
        </Grid>
    ) ;
} ;

export default RecipeList ;