import { Chip, Stack } from "@mui/material";
import { categories } from "../data/categories";


interface CategoryFilterProps {
    selectedId : number | null ;
    onSelect : (categoryId : number |null) => void ;
}

const CategoryFilter = ( {selectedId , onSelect} : CategoryFilterProps) => {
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