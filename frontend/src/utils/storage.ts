import {type DraftData } from "../hooks/useRecipeDraft";



const FAVORITES_KEY = "miammiam.favorites" ;
const DRAFT_KEY = "miammiam.recipeDraft" ;

//LocalStorage et SessionStorage c'est juste une question d'enrégitrer
//Pour quand on ferme l'onglet ou pour quand on ferme l'onglet rien avoir avec 
//Les données ou le type de données qu'on enregistre !!!




////---------------------- Ceci concerne le tableau des recttes favorites --------------------------- ////
const isNumberArray = (value : unknown) : value is number[] => 
    Array.isArray(value) && value.every((item) => typeof item === "number") ;

export const loadFavorites = (): number[] => {
    try {

        const stored = localStorage.getItem(FAVORITES_KEY) ;  // appel la valeur de la clé : "miammiam.favorites" => "[1,4] ou null" : je dois recuperer la valeur associe à la clé
        const parsed : unknown = stored ? JSON.parse(stored) : [] ; // va transformer stored un tableau écrit en JSON qui existe ou un tableau vide => [1,4] : si elle existe je la renvoie sous forme de JSON sinon tableau vide
        return isNumberArray(parsed) ? parsed : [] ; // Va se rassurer que ce tableau est bien un tableau de type number[] // Je me rassure que ce JSON contient un tableau de number sinon je renvoie un tableau vide

    }catch {
        return [] ;
    }
}

export const saveFavorites = (favorites : number[]) => {
    localStorage.setItem(FAVORITES_KEY , JSON.stringify(favorites)) ; //J'enregistre pour cette clé la valeur du tableau sous forme de JSON ie : en string ;
}

////------------- Ceci concerne le brouillon de formulaire ------------------- ////  // --------> Merkell compliqué à comprendre !!
// Question ?? : Pourquoi la sessionStorage

// export const loadDraft = <T>(empty : T): T => {
//     try {
//         const stored = sessionStorage.getItem(DRAFT_KEY) ;
//         if(!stored) return empty ;

//         return JSON.parse(stored) as T ;
//     }catch {
//         return empty ;
//     }
// }; 

// //----- Enregistrez dans le sessionStorage ---------------------- //
// export const saveDraft = (draft: unknown): void => {
//     sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
// };

// // ---- Nettoyer la session storage ------- //
// export const clearDraft = (): void => {
//     sessionStorage.removeItem(DRAFT_KEY);
// };


const isValidDraftRecipeForm = (value : unknown)  : value is DraftData => 
     typeof value === "object" &&
     value != null &&
     "title" in value &&
     "description" in value &&
     "imageUrl" in value &&
     "prepTime" in value &&
     "cookTime" in value &&
     "difficulty" in value &&
     "categoryId" in value &&
     "name" in value &&
     "quantity" in value &&
     "unit" in value &&
     "champsTexte" in value &&
     typeof value.title === "string" &&
     typeof value.description === "string" &&
     typeof value.imageUrl === "string" &&
     typeof value.prepTime === "string" &&
     typeof value.cookTime === "string" &&
     typeof value.difficulty === "string" &&
     typeof value.categoryId === "string" &&
     typeof value.name === "string" &&
     typeof value.quantity === "string" &&
     typeof value.unit === "string" &&
     typeof value.champsTexte === "string";


export const loadDraft = () : DraftData | null => {
    try {
        const stored = sessionStorage.getItem(DRAFT_KEY) ;
        const parsed : unknown  = stored ? JSON.parse(stored) : null ;
        return isValidDraftRecipeForm(parsed) ? parsed : null ;

    } catch {
      return null ;
    }
} 

export const saveDraft = (draftData : DraftData) => {
   sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draftData)) ;
}


export const clearDraft = () : void => sessionStorage.removeItem(DRAFT_KEY) ;