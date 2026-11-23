//import { Typography } from "@mui/material";
import CategoryFilter from "../components/CategoryFilter";
import RecipeList from "../components/RecipeList";
import SearchBar from "../components/SearchBar";
import type { Recipe } from "../models/recipe";


interface HomePageProps {
  value : string ;
  onChange : (value : string) => void ;

  selectedId : number | null ;
  onSelect : (categoryId : number |null) => void ;

  recipes:Recipe[] ;
  onDelete : (id : number) => void ;
  isFavorite : boolean ;
  onToggle : (isFavorite : boolean , recipe : Recipe) => void ;
}

const HomePage = ({value , onChange , selectedId , onSelect , recipes , onDelete , isFavorite , onToggle} : HomePageProps) => {
   return(
     <>
       <SearchBar value={value} onChange={onChange} />
       <CategoryFilter selectedId={selectedId} onSelect={onSelect}/>
       <RecipeList recipes={recipes} onDelete={onDelete} isFavorite={isFavorite} onToggle={onToggle}/>
     </>
   )

}

export default HomePage ;