export interface Ingredient {
   name : string ;
   quantity : number ;
   unit: string ;
} 

export interface Recipe {
    id : number ;
    title : string ;
    description : string ;
    imageUrl? : string ;
    prepTime: number ;  // minutes
    cookTime: number ;  // minutes
    servings : number ;
    difficulty : number ;
    categoryId : number ;
    tags : string[] ;
    ingredients : Ingredient[] ;
    steps : string[] ;
    authorId : number ;
};

export type NewRecipe = Omit<Recipe , "id" | "authorId"> ;

export interface UpdateRecipe {
    title?: string ;
    description? : string ;
    imageUrl? : string ;
    prepTime?: number ;  // minutes
    cookTime?: number ;  // minutes
    servings? : number ;
    difficulty? : number ;
    categoryId? : number ;
    tags? : string[] ;
    ingredients? : Ingredient[] ;
    steps? : string[] ;
    authorId?: number ;
}