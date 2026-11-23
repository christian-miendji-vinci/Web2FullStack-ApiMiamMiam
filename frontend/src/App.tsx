//import RecipeCard from "./components/RecipeCard";
import PageLayout from "./components/PageLayout";
//import RecipeList from "./components/RecipeList";
//import image from "../src/assets/miammiam.png" ;
//import {createTheme ,  CssBaseline ,IconButton,Stack,ThemeProvider, Typography} from "@mui/material" ;
//import RecipeDetails from "./components/RecipeDetails";
import { recipes as initialRecipes } from "./data/recipes";
import { useState } from "react";
//import VisibilityIcon from "@mui/icons-material/Visibility" ;
//import VisibilityOffIcon from "@mui/icons-material/VisibilityOff" ;
//import RecipeForm from "./components/RecipeForm";
import type { NewRecipe, Recipe } from "./models/recipe";
//import SearchBar from "./components/SearchBar";
//import CategoryFilter from "./components/CategoryFilter";
import { BrowserRouter, Route, Routes } from "react-router";
import HomePage from "./pages/HomePage";
import AddRecipePage from "./pages/AddRecipePage";
import RecipeDetailPage from "./pages/RecipeDetailPage";
import NotFoundPage from "./pages/NotFoundPage";
import { Typography } from "@mui/material";
//import { Title } from "@mui/icons-material";


/**const theme = createTheme({
  palette: {
    primary: {main: "#e62121"},
  },
}) ;**/

const App = () => {
  const [recipes , setRecipes] = useState<Recipe[]>(initialRecipes) ;
  //const [isMasque , setIsMasque] = useState(false) ;
  const [query , setQuery] = useState("") ;
  const [categoriyId , setCategoryId] = useState<number | null>(null) ;
  const [isFav , setIsFav] = useState(false) ;
  const [idsFav , setIdsFav] = useState<number[]>([]) ;
  //const navigate = useNavigate() ;
  

  

  /**const masquerRecipelist = () => {
     setIsMasque((prev) => !prev) ;
  } ;**/

  const deleteRecipe = (id : number) => {
    setRecipes(recipes.filter((recipe) => recipe.id !== id));
  }

  const addRecipe = (recipe : NewRecipe) => {
    const laRecetteEnvoye : Recipe = {...recipe , id : Date.now() , authorId : 1} ;
    setRecipes([...recipes , laRecetteEnvoye ]) ;
    //navigate("/recipes/:id") ;
     
    console.log("la recette : ", {laRecetteEnvoye});
    
    return laRecetteEnvoye.id ;
  }
 
  //const IdsFavoriteRecette : number[] = [] ;

  const addFavoriteRecipe = (isFavorite : boolean , recipe : Recipe) => {
      //const recetteFavorite = recipes.find((rec) => rec === recipe) ;
      //if(recetteFavorite === undefined) return ;
      
      setIdsFav(prev =>
        prev.includes(recipe.id) ? prev : [...prev , recipe.id] 
      ) ;
      
      setIsFav(!isFav) ;
      isFavorite ;
      //return IdsFavoriteRecette ;
  }

  const filteredRecipes = recipes.filter((rec) => {

       const text = `${rec.title} ${rec.description}`.toLowerCase();
       if (!text.includes(query.toLowerCase())) return false;
       if (categoriyId !== null && rec.categoryId !== categoriyId) return false;
       return true;
  }) ;

  /**return(
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <img src={image} alt="Logo MiamMiam" style={ {  backgroundColor:"#5f942e"} }/>
      <PageLayout  title="Miam-Miam">

          <Typography>Les Ids ci dessous sont des recettes Favorites : </Typography>
          {
            (idsFav.length === 0 ? <p>Recettes Favorites vides</p> :

              idsFav.map((ids) =>
                < p key={ids}>Recette Numero : {ids}</p> 
              ) 
            )
          }
              
         <RecipeForm onAdd={addRecipe}/>
         <br />
         <SearchBar value={query} onChange={setQuery}/>
         <CategoryFilter selectedId={categoriyId} onSelect={setCategoryId}  />
         <br />
         
         <RecipeList recipes={filteredRecipes} onDelete={deleteRecipe} isFavorite={isFav} onToggle={addFavoriteRecipe} /> 


         <Stack direction="row" spacing={1} sx={{ alignItems: "center"}}>
             <IconButton onClick={masquerRecipelist}  aria-label={isMasque ? "Reafficher" : "Masquer"}>
               {isMasque ? <VisibilityIcon /> : <VisibilityOffIcon />}
             </IconButton>
              {isMasque ? "Reafficher nos détails de recette" :  <RecipeDetails recipe={recipes[0]}/> }
        </Stack>
        
       
        
      </PageLayout>
    </ThemeProvider>
  )**/

    return(
      <BrowserRouter>
          <Typography>Les Ids ci dessous sont des recettes Favorites : </Typography>
          {
            (idsFav.length === 0 ? <p>Recettes Favorites vides</p> :

              idsFav.map((ids) =>
                < p key={ids}>Recette Numero : {ids}</p> 
              ) 
            )
          }
         <Routes>
              <Route path="/" element={<PageLayout />}  >
                   <Route index  element={<HomePage value={query} onChange={setQuery} selectedId={categoriyId} onSelect={setCategoryId} recipes={filteredRecipes} onDelete={deleteRecipe} isFavorite={isFav} onToggle={addFavoriteRecipe} />}  />
                   <Route path="recipes/new"  element={< AddRecipePage onAdd={addRecipe} />} />
                   <Route path="recipes/:id" element={<RecipeDetailPage recipes={recipes} onDelete={deleteRecipe} /> } />
                   <Route path="*" element={<NotFoundPage />} />
              </Route>
         </Routes>
      </BrowserRouter>
    )
} ;

export default App;