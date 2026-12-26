//import { Typography } from "@mui/material";
import { Alert, CircularProgress } from "@mui/material";
import CategoryFilter from "../components/CategoryFilter";
import RecipeList from "../components/RecipeList";
import SearchBar from "../components/SearchBar";
import type { Recipe } from "../models/recipe";
import type { Category } from "../models/category";
import SearchOtherRecipe from "../components/SearchWithOther";
//import { useState } from "react";
//import { getRecipesWithFilter } from "../services/recipes.service";


interface HomePageProps {
  value : string ;
  debouncedQuery : string ;
  onChange : (value : string) => void ;

  selectedId : number | null ;
  onSelect : (categoryId : number |null) => void ;

  recipes:Recipe[] ;
  onDelete : (id : number) => void ;
  isFavorite : (id : number) => boolean ;
  //onToggle : (isFavorite : boolean , recipe : Recipe) => void ;
  onToggle : (id : number) => void ;

  //On garde de loading et le error de useRecipes() en props pour voir ce chargement sur la page d'acceuil
  //Semaine 21 ... voir useRecipes() comme hooks et comprendre ce que ça fait
  //on verra ça lors du App qui utilisera ceci une seule fois
  loading : boolean ;
  error : string | null ;
  categories : Category[] ;

   search : string ;
    category : string ;
    setSearch : (value : string) => void ;
    setCategory : (value : string) => void ;
    onResearch : () => Promise<void>
}

const HomePage = ({ loading , error , categories ,  value , debouncedQuery , onChange ,
   selectedId , onSelect , recipes , onDelete , isFavorite , onToggle , search , category , setSearch , setCategory , onResearch} : HomePageProps) => {
   
   const isSerching = value != debouncedQuery ; 
  
   if(loading) return <CircularProgress />
   if(error) return <Alert severity="error">Impossible de charger les Recettes : {error}</Alert>


   return(
     <>
       <SearchBar value={value} onChange={onChange} />
       <CategoryFilter selectedId={selectedId} onSelect={onSelect} categories={categories} errorCat={error} loadingCat/>
       {isSerching ? "Rercherche en cours ..." : "Recherche Okay"}
       <br/>
       <SearchOtherRecipe search={search}  category={category} setSearch={setSearch} setCategory={setCategory} onResearch={onResearch}   />
       <RecipeList recipes={recipes} onDelete={onDelete} isFavorite={isFavorite} onToggle={onToggle}/>
       
      </>
   )

}

export default HomePage ;