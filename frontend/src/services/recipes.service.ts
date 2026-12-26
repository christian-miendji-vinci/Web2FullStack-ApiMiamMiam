import type { NewRecipe, Recipe } from "../models/recipe";

//const API_URL = "http://localhost:3001" ; -----> seance 21 ; le backend est local
const API_URL = "/api" ; //-----> seance 22 l'api change correctement

/**A ce niveau ci on doit filtrer sur categoryId et search definit dans mon backend !!! */
interface RecipeFilters {
    search? : string ;
    categoryId?: number ;
} ;

export const getRecipesWithFilter = async (filters? : RecipeFilters) : Promise<Recipe[]> => {
    const params = new URLSearchParams() ;

    if(filters?.search) {
        params.append("search" , filters.search) ;
    }
    if (filters?.categoryId) {
        params.append("categoryId", String(filters.categoryId));
    }

    const response = await fetch(
        `${API_URL}/recipes?${params.toString()}` // <->  GET {{server}}/recipes?categoryId=2 ou GET {{server}}/recipes?search=chocolat
    );

    if (!response.ok) {
        throw new Error(`Erreur HTTP ${response.status}`);
    }

    const data = await response.json();

    return data as Recipe[];
}


//A partir de ce niveau fait partie du cours !!!
export const getRecipes = async () : Promise<Recipe[]> => {
   const response = await fetch(`${API_URL}/recipes`) ;
   if(!response.ok) throw new Error(`Erreur HTTP ${response.status}`) ;
   const data = await response.json() ;
   return data as Recipe[] ;
} ;



export const getRecipe = async (id : number) : Promise<Recipe> => {
    const response = await fetch(`${API_URL}/recipes/${id}`) ;
    if(!response.ok) throw new Error(`Erreur HTTP ${response.status}`) ;
    const data = await response.json() ;
    return data as Recipe ;
} ;

//A la semaine 22 createRecipe ne donne pas car du coté backend on une autorisation car c'est un admin
//qui doit créer la recette.
export const createRecipe = async (newRecipe : NewRecipe , token : string) : Promise<Recipe> => {
    const response = await fetch( `${API_URL}/recipes` , {
       method: "POST",
       headers: { "Content-Type": "application/json" , Authorization: token} ,
       body: JSON.stringify(newRecipe),
    }) ;

    if(!response.ok) {
        throw new Error(`Erreur HTTP ${response.status}`) ;
    }

    const data = await response.json() ;
    return data as Recipe ;
}

export const supprimerRecipe = async (id : number , token : string) : Promise<void> => {
    const response = await fetch(`${API_URL}/recipes/${id}` , {
        method: "DELETE",
        headers: { Authorization: token}
    })
    if (response.status === 403) throw new Error("Vous n'êtes pas l'auteur de cette recette");
    if(!response.ok) {
        throw new Error(`Erreur HTTP ${response.status}`) ;
    }
}

