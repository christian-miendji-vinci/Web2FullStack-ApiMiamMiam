//import RecipeCard from "./components/RecipeCard";
import PageLayout from "./components/PageLayout";
//import RecipeList from "./components/RecipeList";
//import image from "../src/assets/miammiam.png" ;
//import {createTheme ,  CssBaseline ,IconButton,Stack,ThemeProvider, Typography} from "@mui/material" ;
//import RecipeDetails from "./components/RecipeDetails";
//import { recipes as initialRecipes } from "./data/recipes";
import { useEffect, useState } from "react";
//import VisibilityIcon from "@mui/icons-material/Visibility" ;
//import VisibilityOffIcon from "@mui/icons-material/VisibilityOff" ;
//import RecipeForm from "./components/RecipeForm";
//import type { NewRecipe, Recipe } from "./models/recipe";
//import SearchBar from "./components/SearchBar";
//import CategoryFilter from "./components/CategoryFilter";
import { BrowserRouter, Route, Routes } from "react-router";
import HomePage from "./pages/HomePage";
import AddRecipePage from "./pages/AddRecipePage";
import RecipeDetailPage from "./pages/RecipeDetailPage";
import NotFoundPage from "./pages/NotFoundPage";
import { Typography } from "@mui/material";
//import { loadFavorites , saveFavorites } from "./utils/storage";
import { useFavorites } from "./hooks/useFavorites";
import { useRecipes } from "./hooks/useRecipes";
import { useCategorie } from "./hooks/useCategorie";
import { useAuth } from "./hooks/useAuth";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
//import { Title } from "@mui/icons-material";


/**const theme = createTheme({
  palette: {
    primary: {main: "#e62121"},
  },
}) ;**/

const App = () => {
  //  const [recipes , setRecipes] = useState<Recipe[]>(initialRecipes) ;
   
  const auth = useAuth() ;
  const {recipes , loading , error , deleteRecipe , addRecipe , recipe, setId 
    ,  search , selectedCategory , setSelectedCategory , setSearch , handleFilter
  } = useRecipes(auth.token) ;
  //const [isMasque , setIsMasque] = useState(false) ;
  const [query , setQuery] = useState("") ;
  const [debouncedQuery , setDeboucedQuery]  = useState(""); //---seance 18 : 
  const [categoriyId , setCategoryId] = useState<number | null>(null) ;
   const {categories } = useCategorie() ;
  const {favoritesIds , toggleFavorite , isFavorite} = useFavorites() ;
  



  /*const [isFav , setIsFav] = useState(false) ; // ---------> Ceci est remplacé à la seance 19
  const [idsFav , setIdsFav] = useState<number[]>(() => loadFavorites()) ; // --------> séance 17

  //const navigate = useNavigate() ;
  */

  /*useEffect(() =>{ -----------------> Ceci est remplacé à la seance 19 par /src/hooks/useFavorites.ts
      saveFavorites(idsFav) ; // premier rendu on enregistre dans le localStorage sous forme de JSON 
  } , [idsFav]) ;*/

  useEffect(() => { //seance 18
     const timeOut = setTimeout(() => setDeboucedQuery(query) , 300) ;
       ///Je me rappelle un truc ici pourquoi ne pas prendre un queery previous ?
         console.log("Time Out avant clear : ",timeOut);
       
     return () => clearTimeout(timeOut);

  } , [query]) ;



  

  /**const masquerRecipelist = () => {
     setIsMasque((prev) => !prev) ;
  } ;**/


  /*const deleteRecipe = (id : number) => { ----------------> Ceci est maintenant dans /src/hooks/useRecipes.ts
    setRecipes(recipes.filter((recipe) => recipe.id !== id));
  }*/

   //ajoute la recette -----------> CECI EST MAINTENANT 
  /*const addRecipe = (recipe : NewRecipe) => {
    const laRecetteEnvoye : Recipe = {...recipe , id : Date.now() , authorId : 1} ;
    setRecipes([...recipes , laRecetteEnvoye ]) ;
    //navigate("/recipes/:id") ;
     
    console.log("la recette : ", {laRecetteEnvoye});
    
    return laRecetteEnvoye.id ;
  }*/
 
  //const IdsFavoriteRecette : number[] = [] ;

 /* const addFavoriteRecipe = (isFavorite : boolean , recipe : Recipe) => { //Ceci est une semaine ancienne on la remplace à la seance 19
      //const recetteFavorite = recipes.find((rec) => rec === recipe) ;
      //if(recetteFavorite === undefined) return ;
      
      setIdsFav(prev =>
        prev.includes(recipe.id) ? prev : [...prev , recipe.id] 
      ) ;
      
      setIsFav(!isFav) ;
      isFavorite ;
      //return IdsFavoriteRecette ;
  }*/

  
  //Ancienne version des recettes filtrer !! : HomePage

  /*const filteredRecipes = recipes.filter((rec) => {

       const text = `${rec.title} ${rec.description}`.toLowerCase();
       if (!text.includes(query.toLowerCase())) return false;
       if (categoriyId !== null && rec.categoryId !== categoriyId) return false;
       return true;
  }) ;*/

  //Nouvelle version des recttes filtrées !! -------- seance 18 : HomePage

  const filtered = recipes.filter((r) => 
     r.title.toLocaleLowerCase().includes(debouncedQuery.toLocaleLowerCase())  
  ) ;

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

    const isLoggedIn = auth.token !== null ;

    return(
      <BrowserRouter>
          <Typography>Les Ids ci dessous sont des recettes Favorites : </Typography>
          {
            (favoritesIds.length === 0 ? <p>Recettes Favorites vides</p> :

              favoritesIds.map((ids) =>
                < p key={ids}>Recette Numero : {ids}</p> 
              ) 
            )
          }
         <Routes>
              <Route path="/" element={<PageLayout user={auth.user} onLogout={auth.logout} isLoggedIn={isLoggedIn} />}  >                                                                               
                   <Route index  element={<HomePage categories={categories} loading={loading} error={error} value={query}  debouncedQuery={debouncedQuery} onChange={setQuery} selectedId={categoriyId} onSelect={setCategoryId} recipes={filtered} 
                   onDelete={deleteRecipe} isFavorite={isFavorite}  onToggle={toggleFavorite}  search={search} category={selectedCategory} setCategory={setSelectedCategory} setSearch={setSearch} onResearch={handleFilter}    />}  />
                   <Route path="login" element={<LoginPage onLogin={auth.loginUser}/>}/>
                   <Route path="register" element={< RegisterPage onRegister={auth.register} />}/>
                   <Route path="recipes/new"  element={< AddRecipePage onAdd={addRecipe} isLoggedIn={isLoggedIn}/>} />
                   <Route path="recipes/:id" element={<RecipeDetailPage user={auth.user} recipe = {recipe} setId = {setId} onDelete={deleteRecipe} /> } />
                   <Route path="*" element={<NotFoundPage />} />
              </Route>
         </Routes>
      </BrowserRouter>
    )
} ;

export default App;