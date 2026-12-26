import { useEffect, useState } from "react";
import { loadDraft, saveDraft } from "../utils/storage";
//import type { IngredientField, IngredientsInput, StepsInput } from "../components/RecipeForm";


 export interface RecipeFormData {
    title : string ;
    description : string ;
    imageUrl : string ;
    prepTime : string ;
    cookTime : string ;
    difficulty : string ;
    categoriyId : string ;
 }

 export interface DraftData {
    form : RecipeFormData ;
    ingredients : IngredientsInput[] ;
    steps : StepsInput[] ;
 }

 // -------- Cette partie concerne les ingrédients : ------------------
  export interface IngredientsInput {
    key: number ;
    name : string ;
    quantity: string ;
    unit: string ;
  }
 
  export type Ingredient = Omit<IngredientsInput , "key"> ;
 
  // ----- un type ici peut être l'un des 3 jamais les trois
  export type IngredientField = "name" | "quantity" | "unit" ;
  
  export interface StepsInput {
    key : number ;
    champsTexte : string ;
  }


export const useRecipeDraft = () => {
  const [initialForm] = useState<RecipeFormData>({
       title: "",
       description:"",
       imageUrl: "",
       prepTime:"",
       cookTime:"",
       difficulty:"",
       categoriyId: ""
    }) ;

    const [form , setForm] = useState<RecipeFormData>(
        () => loadDraft()?.form ?? initialForm
    ) ;

    const [ingredients , setIngredients] = useState<IngredientsInput[]>(() => loadDraft()?.ingredients ?? [] ) ;   //  ----------------  ------- Ceci concerne nos Ingrédients --------------------------- --------------------------
    const [steps , setSteps] = useState<StepsInput[]>(() => loadDraft()?.steps ?? [] ) ;
    
    useEffect(() => {
        saveDraft(
          {
            form ,
            ingredients ,
            steps
          }
        ) ;
    } , [form , ingredients , steps]) ;


      const addIngredient = () => setIngredients([...ingredients, {key: Date.now() , name: "", quantity: "" , unit: "g"}]) ;
    
      // ------------------ Supprimer un Ingredient-------------------------------------  ---------------------------------
      const removeIngredient = (key : number) => setIngredients(ingredients.filter((ingredient) => ingredient.key !== key)) ;
    
      // ------------ Modifier un Ingredient ----------------------------------------- ---------------------------------
     const updateIngredients = (key : number , field : IngredientField , value : string) => setIngredients(
            ingredients.map((ingredient) => 
              ingredient.key === key ? {...ingredient , [field] : value} : ingredient 
            )
     ) ;
    
     // Ajouter des champs des etapes -------------------------------
     const addSteps = () => setSteps([...steps , {key: Date.now() , champsTexte: ""} ]) ;
    
     // Mettre à jour des chammps des étapes ----------------------------------------
     const updapteSteps = (key : number , champText : string , value : string) => setSteps(
          steps.map((step) => step.key === key ? {...step , [champText] : value} : step)
     ) ;
     // ------------------------ ----------------------------------------------------
     const removeSteps = (key : number) => setSteps(steps.filter((step) => step.key !== key)) ;

    
     return {form , ingredients , steps , setForm , addIngredient , removeIngredient , updapteSteps , updateIngredients , addSteps , removeSteps} ;

}