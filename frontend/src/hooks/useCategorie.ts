import { useEffect, useState } from "react"
import type { Category } from "../models/category";
import { getCategories } from "../services/categories.service";



export const useCategorie = () => {
  const [categories , setCategories] = useState<Category[]>([]) ;
  const [loadingCat , setLoading] = useState(true) ;
   const [errorCat , setError] = useState<string | null>(null) ;
  
  useEffect(() => {
    getCategories()
      .then((cat) => setCategories(cat))
      .catch((err : unknown) => setError(err instanceof Error ? err.message : "Erreur Inconnue") )
      .finally(() => setLoading(false))
  } , []) ;
   
  return {categories , errorCat , loadingCat} ;
    
}