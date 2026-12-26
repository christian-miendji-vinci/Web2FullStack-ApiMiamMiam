import { Button } from "@mui/material";
//import {useState} from "react" ;
//import FavoriteIcon  from "@mui/icons-material/Favorite" ;
//import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder" ;
import type { Recipe } from "../models/recipe";
//import type { Recipe } from "../models/recipe";

interface FavoriteButtonProps {
  //recipes : Recipe[] ;

  recette : Recipe ;
  isFavorite : (id : number) =>  boolean ;
  onToggle : (id : number ) => void ;
}

const FavoriteButton = ({onToggle , recette , isFavorite} : FavoriteButtonProps) => {
 //const [isFavorite , setIsFavorite] = useState(false) ;

 return(
    <Button
      color="primary"
      onClick={() => onToggle(recette.id)}
    >
    {!isFavorite(recette.id) ? "Ajoutez aux Favoris" : "Cette Recette fait déja partie des favorites"}
    </Button>
 ) ;

}

export default FavoriteButton ;