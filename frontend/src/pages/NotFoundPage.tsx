import { Button, Typography } from "@mui/material"
import {Link} from "react-router" ;


const NotFoundPage = () => {
   return(
    <>
      <Typography variant="h2" component="h1">Page introuvable 404</Typography> 
      <Button component={Link} to="/">Retour aux Recette</Button>  
    </>
   )
}

export default NotFoundPage ;