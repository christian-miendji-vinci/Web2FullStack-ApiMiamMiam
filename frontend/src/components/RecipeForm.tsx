import { Button, IconButton, MenuItem, Rating, Stack, TextField, Typography } from "@mui/material";
import { useState , type ChangeEvent ,  type SyntheticEvent} from "react";
import { categories } from "../data/categories";
import { createtags } from "../data/tags";
import { Delete as DeleteIcon } from "@mui/icons-material";
import type { NewRecipe } from "../models/recipe";
import { useNavigate } from "react-router";
import {  clearDraft } from "../utils/storage";
import { useRecipeDraft, type IngredientsInput } from "../hooks/useRecipeDraft";

//import { recipes } from "../data/recipes";

/* export interface RecipeFormData {
    title : string ;
    description : string ;
    imageUrl : string ;
    prepTime : string ;
    cookTime : string ;
    difficulty : string ;
    categoriyId : string ;
 }*/ 

 interface RecipeFormProps {
  onAdd : (newRecipe : NewRecipe) => Promise<void>;
 }

 // -------- Cette partie concerne les ingrédients : ------------------
 /*export interface IngredientsInput {
   key: number ;
   name : string ;
   quantity: string ;
   unit: string ;
 }*/

 export type Ingredient = Omit<IngredientsInput , "key"> ;

 // ----- un type ici peut être l'un des 3 jamais les trois
 export type IngredientField = "name" | "quantity" | "unit" ;
 
/* export interface StepsInput {
   key : number ;
   champsTexte : string ;
 }*/

 /**export interface DraftData {
    form : RecipeFormData ;
    ingredients : IngredientsInput[] ;
    steps : StepsInput[] ;
 }**/


const RecipeForm = ({onAdd} : RecipeFormProps) => {
  /*const [initialForm] = useState<RecipeFormData>({ ----------> autre seance a été deplace dans /src/hooks/useRecipeDrafts.ts
     title: "",
     description:"",
     imageUrl: "",
     prepTime:"",
     cookTime:"",
     difficulty:"",
     categoriyId: ""
  }) ;*/

  /**const [form , setForm] = useState<RecipeFormData>({ // ---> était valide jusqu'à la seance 17 ou on veut enregistrer le brouillon de formulaire écrit par l'utilisateur !!
     title: "",
     description:"",
     imageUrl: "",
     prepTime:"",
     cookTime:"",
     difficulty:"",
     categoriyId: ""  
  }) ;**/

  /*const [form , setForm] = useState<RecipeFormData>( // ---------> /src/hooks/useRecipeDrafts.ts
    () => loadDraft()?.form ?? initialForm
  ) ;*/

  /*const [ingredients , setIngredients] = useState<IngredientsInput[]>(() => loadDraft()?.ingredients ?? [] ) ;   //  ----------------  ------- Ceci concerne nos Ingrédients --------------------------- --------------------------
  const [steps , setSteps] = useState<StepsInput[]>(() => loadDraft()?.steps ?? [] ) ;   // --------------->  les etapes de cuisson !!
  */
  const {form , ingredients , steps , setForm , addIngredient , removeIngredient , updapteSteps , updateIngredients ,addSteps , removeSteps } = useRecipeDraft() ;
  const [submitted , setSubmitted] = useState(false) ;
  const [val , setVal] = useState<number | null>(form.difficulty === "" ? null : Number(form.difficulty)) ; //Ceci c'était l'IA qui a fait tu ne vas jamais comprendre car tu n'as pas réfléchis sur ça !!
  const navigate = useNavigate() ;


  /*useEffect(() => { ------------->/src/hooks/useRecipeDrafts.ts
    saveDraft(
      {
        form ,
        ingredients ,
        steps
      }
    ) ;
  } , [form , ingredients , steps]) ;*/



  /*
  // ------------- Ajouter un Ingrédient ----------------------------------------- -----------------------------------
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
 const removeSteps = (key : number) => setSteps(steps.filter((step) => step.key !== key)) ; */



 const handleChange = (event : ChangeEvent<HTMLInputElement | HTMLTextAreaElement> ) =>  {
    const {name , value} = event.target ;
    setForm({...form , [name] : value}) ;

     
  } ;
  const titleError = form.title.trim().length < 3 ;
  const prepTimeError = form.prepTime === "" || Number(form.prepTime) < 0 ;

  const isValid = !titleError && !prepTimeError ;
  
  //On recupre l'ingredient que l'utilsateur tape puis on la transforme en Ingredient normal pour envoyer !!
  const ingredientImputMinusIngredient : Ingredient[] = ingredients.map((ingrInput) => { return {name: ingrInput.name , quantity: (ingrInput.quantity) , unit: ingrInput.unit} }) ;
  const newIngre = ingredientImputMinusIngredient.map((ing) => {

    return {
              name : ing.name ,
              quantity : Number(ing.quantity),
              unit : ing.unit
           }
  }) ;

  //on fait pareils avec les etapes !!
  const stepsWithoutKey = steps.map((stp) => stp.champsTexte) ;

  const handleSubmit = async (event : SyntheticEvent ) => {
    event.preventDefault();
    setSubmitted(true);

    if(!isValid) return ;
      
    const qtty = ingredients.map((ingredient) => Number(ingredient.quantity)) ;
    const simplyStep = steps.map((step) => step.champsTexte) ;
    if(steps.length < 1) return ;

    onAdd({title: form.title , description: form.description , imageUrl: form.imageUrl , prepTime:Number(form.prepTime) , cookTime: Number(form.cookTime) , servings: 1 , difficulty: Number(form.difficulty) , categoryId: Number(form.categoriyId) ,  tags: createtags ,  ingredients : newIngre ,  steps : stepsWithoutKey });

  
    console.log({...form , prepTime: Number(form.prepTime) });
    console.log({...ingredients , qtty , simplyStep});
  } ;



  return (
     <>
       <Stack component="form"  spacing={2}  onSubmit={handleSubmit}>
        <Typography variant="h2" component="h2">Ajoutez une Recette </Typography>

        <TextField 
        label="Titre" name="title" value={form.title} onChange={handleChange}
        error={submitted && titleError}
        helperText={submitted && titleError ? "Au moins 3 caractères" : ""}
        />

        <TextField 
         label="Description" name="description" value={form.description} onChange={handleChange}
         multiline rows={4}
        />

         <TextField 
         label="Url-De-l'Image" name="imageUrl" value={form.imageUrl} onChange={handleChange}
        />

        <TextField 
         label="Temps de préparation en (minutes)" name="prepTime" value={form.prepTime} onChange={handleChange}
         type="number" 
        />

        <TextField 
         label="Temps cuisson en (minutes)" name="cookTime" value={form.cookTime} onChange={handleChange}
         type="number"
        />
         

        <TextField select name="categoriyId" value={form.categoriyId} onChange={handleChange}>
          {
          categories.map( (cat) =><MenuItem  key={cat.id} value={cat.id}> {cat.name}</MenuItem> )
          }
        </TextField> 

        <Typography> Difficulty</Typography>
        <Rating max={5}  name="difficulty" value={val}  onChange={(event , newValue) => {
               setVal(newValue) ;
               setForm({...form , difficulty: String(newValue ?? "1")})
        }} />


        <Typography>Nos ingredients par ici </Typography>
        {
          ingredients.map((ingredient) => {

            const validNameIngredient = ingredient.name.length >= 1 ;
            const validQuantityIngredient = Number(ingredient.quantity) > 0 ;


            return <Stack key={ingredient.key} direction="row" spacing={2}>
              <TextField
                label="Ingredient"
                error={!validNameIngredient}
                helperText={!validNameIngredient ? "Nom d'ingrédient obligatoire" : ""}
                value={ingredient.name}
                onChange={(e) => updateIngredients(ingredient.key , "name" , e.target.value)}
              />
              <TextField
                type="number"
                label="Quantité"
                error={!validQuantityIngredient}
                helperText={!validQuantityIngredient ? "Quantité positive" : " " }
                value={ingredient.quantity}
                onChange={(e) => updateIngredients(ingredient.key , "quantity" , e.target.value)}
              />
              <TextField
                label="Unité"
                value={ingredient.unit}
                onChange={(e) => updateIngredients(ingredient.key , "unit" , e.target.value)}
              />
              <IconButton onClick={() => removeIngredient(ingredient.key) } aria-label="Retirer">
                <DeleteIcon/>
              </IconButton>
            </Stack>
         })
        }  
        <Button onClick={addIngredient} variant="text">Ajouter un Ingredient</Button>  


        
        <>
           {
             (steps.length < 1 ? <p>Aucunes etapes pour le moment</p> : <Typography>Tu veux partager les étapes de cuisson ??</Typography>)
           }  
        </>
     
        {
          steps.map((step) => {

              const validStep = step.champsTexte.length > 0 ;

              return<Stack key={step.key} spacing={2} direction="row">
                  <TextField
                   label="Une Etape de cuisson"
                   error={!validStep}
                   helperText={!validStep ? "Etape non vide" : ""}
                   multiline rows={4}
                   value={step.champsTexte}
                   onChange={(e) => updapteSteps(step.key , "champsTexte" , e.target.value)}
                  />
                  <IconButton onClick={() => removeSteps(step.key)}>
                    <DeleteIcon />
                  </IconButton>
              </Stack>
          })
        }
        <Button onClick={addSteps} variant="text">Ajouter Une etape</Button>
     
       
        
      <Button onClick={() => navigate(-1)} color="error">Annuler</Button>
      <Button onClick={() => clearDraft()}>Effacer le Brouillon</Button>  
      <Button type="submit" variant="contained">Créer la Recette</Button>
      
     </Stack>
    </>
  )
};

export default RecipeForm ;