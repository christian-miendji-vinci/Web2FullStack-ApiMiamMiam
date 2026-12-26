import { Alert, Chip, Stack } from "@mui/material";
//import { useCategorie } from "../hooks/useCategorie";
import type { Category } from "../models/category";
//import { categories } from "../data/categories";


interface CategoryFilterProps {
    selectedId : number | null ;
    onSelect : (categoryId : number |null) => void ;
    categories : Category[] ;
    errorCat : string | null ;
    loadingCat : boolean ;
}

const CategoryFilter = ( {selectedId , onSelect , categories , errorCat } : CategoryFilterProps) => {

    //if(loadingCat) return <CircularProgress />
    if(errorCat) return <Alert severity="error">Impossible de charger les Categories : {errorCat}</Alert>

  return(
      <Stack direction="row" spacing={1}>
         <Chip 
           label="Toutes"
           color={selectedId === null ? "primary" : "default"}
           onClick={() => onSelect(null)}
          />

          {
              categories.map((categorie) =>(
                <Chip 
                   key={categorie.id}
                   label={categorie.name}
                   color={selectedId === categorie.id ? "primary" : "default"}
                   onClick={() => onSelect(categorie.id)}
                 />
              ))

          }

      </Stack>

  ) ;
 
} ;

export default CategoryFilter ;