import { useEffect, useState } from "react"
import { loadFavorites, saveFavorites } from "../utils/storage"

export const useFavorites = () => {
    const [favoritesIds , setFavoritesIds] = useState<number[]>(() => loadFavorites()) ;

    useEffect(() => saveFavorites(favoritesIds) , [favoritesIds]) ;

    const toggleFavorite = (recipeId : number) =>
        setFavoritesIds((prev) => prev.includes(recipeId) ? prev : [...prev , recipeId]) ;

    const isFavorite = (recipeId : number) => favoritesIds.includes(recipeId) ;

    return {favoritesIds , toggleFavorite , isFavorite} ;
} ;