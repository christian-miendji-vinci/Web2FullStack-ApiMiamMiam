import { AppBar, Button, Container, Toolbar, Typography } from "@mui/material";
//import type { ReactNode } from "react";
//import {AppBar , Toolbar} from "@mui/material" ;

import { Link , Outlet } from "react-router";
import type { User } from "../models/user";


interface PageLayoutProps {
   onLogout: () => void ;
   isLoggedIn: boolean ;
   user : User | null ;
}

const PageLayout = ({user , isLoggedIn , onLogout} : PageLayoutProps) => {

    /**return<div className="page">
         <header>
            <h1>{title}</h1>
         </header>
         <main>
            {children}
         </main>
         <footer>
            &copy; 2026 MiamMiam
         </footer>
    </div> ;**/

    return (
    <>
      <AppBar position="static">
         <Toolbar>
            <Typography variant="h6" sx={{ flexGrow: 1 }}>MiamMiam</Typography>
            <Button component={Link} to="/" color="inherit">Recettes</Button>
            {
               isLoggedIn && <Button component={Link} to="/recipes/new" color="inherit">Ajouter</Button> // <-> if(isLoggedIn) { <Button> ....}
            }
            {
               isLoggedIn ?
                <Button onClick={onLogout} color="inherit">Deconnexion {user?.firstName}</Button>

               :
               <>
                  <Button component={Link} to="/register" color="inherit">Inscris-Toi-Vite</Button>
                 <Button component={Link} to="/login" color="inherit">Connecte-Toi</Button>

               </>
                 
            }
           
         </Toolbar>
      </AppBar>

      <Container sx={{ py: 4}}>
        <Outlet />
      </Container>

      <footer>
         &copy; 2026 MiamMiam
      </footer>
    </>
    ) ;  
}

export default PageLayout ;