import { useEffect, useState } from "react";
//import { recipes as initialRecipes } from "../data/recipes" ; ------> Ne sert plus à rien tout a été remplacé par le Backend semaine 21
import { type NewRecipe, type Recipe } from "../models/recipe";
import { createRecipe, getRecipe, getRecipes, getRecipesWithFilter, supprimerRecipe } from "../services/recipes.service";

//import { Category } from "@mui/icons-material";
//import { useNavigate } from "react-router";
//import { useParams } from "react-router";



export const  useRecipes = (token : string | null) => {
 // const navigate = useNavigate()

   //const [recipes , setRecipes] = useState<Recipe[]>(initialRecipes) ; -----> semaine21
   const [recipes , setRecipes] = useState<Recipe[]>([]) ;
   const [recipe , setRecipe] = useState<Recipe | null>(null) ;
   const [loading , setLoading] = useState(true) ;
   const [error , setError] = useState<string | null>(null) ;
  //  const {id} = useParams() 
  const [id, setId] = useState<Number|undefined>(undefined); /// ceci c'est pour avoir un /recipes/:id

  const [search, setSearch] = useState(""); //----> Utilisez nulle part dans tout mon code (l'application) : utiliser maintenant dans SearchWihOther ...
   const [selectedCategory, setSelectedCategory] = useState(""); //----> Utilisez nulle part dans tout mon code (l'application) 


   useEffect(() => {
      if (!id) return;

      let ignore = false ;
      console.log(`id found ${id}`);
      getRecipe(Number(id))
        .then((recipe) => {
          if(!ignore) setRecipe(recipe) ;
        }) ;
      return () => {ignore = true ;} ;
   }, [id]) ;

   useEffect(() => {
       getRecipes()
         .then((lesrecipes) => setRecipes(lesrecipes))
         .catch((err : unknown) => setError(err instanceof Error ? err.message : "Erreur Inconnue"))
         .finally(() => setLoading(false)) ;
   } , []) ;
   

    const handleFilter = async () => { //----> Utilisez nulle part dans tout mon code (l'application)
    try {
        const recipes = await getRecipesWithFilter({
            search: search,
            categoryId: selectedCategory
                ? Number(selectedCategory)
                : undefined
        });

        setRecipes(recipes);

    } catch (error) {
        console.error(error);
    }
};
    

   const deleteRecipe = async (id : number) => {
     if (!token) throw new Error("Vous devez être connecté");
    
       await supprimerRecipe(id , token) ;
      setRecipes((prev) => prev.filter((recipe) => recipe.id !== id));

  
   }
   
   //Ceci concerne les autres semaines!!!
   /*const addRecipe = (recipe : NewRecipe) => {
      const laRecetteEnvoye : Recipe = {...recipe , id : Date.now() , authorId : 1} ;
      setRecipes([...recipes , laRecetteEnvoye ]) ;
      //navigate("/recipes/:id") ;
     
      console.log("la recette : ", {laRecetteEnvoye});
    
      return laRecetteEnvoye.id ;
    }*/
    
    //Ceci c'est maintenant la semaine 21
    const addRecipe = async (recipe : NewRecipe): Promise<Recipe> => {
      if (!token) throw new Error("Vous devez être connecté");

      const newRecipe = await createRecipe(recipe , token);
      setRecipes((prev) => [...prev , newRecipe]) ;

      //navigate(`/recipes/${newRecipe.id}`) ;

      return newRecipe ;    
    }

   return {recipes , loading , error , deleteRecipe , addRecipe , recipe, setId ,   setSearch , handleFilter , setSelectedCategory , search , selectedCategory } ;

}