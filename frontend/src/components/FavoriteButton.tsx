import { Button } from "@mui/material";
//import {useState} from "react" ;
//import FavoriteIcon  from "@mui/icons-material/Favorite" ;
//import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder" ;
import type { Recipe } from "../models/recipe";
//import type { Recipe } from "../models/recipe";

interface FavoriteButtonProps {
  //recipes : Recipe[] ;

  recette : Recipe ;
  isFavorite : boolean ;
  onToggle : (isFavorite : boolean , recette : Recipe ) => void ;
}

const FavoriteButton = ({onToggle , recette , isFavorite} : FavoriteButtonProps) => {
 //const [isFavorite , setIsFavorite] = useState(false) ;

 return(
    <Button
      color="primary"
      onClick={() => onToggle(isFavorite , recette)}
    >
     Add-Favorite
    </Button>
 ) ;

}

export default FavoriteButton ;