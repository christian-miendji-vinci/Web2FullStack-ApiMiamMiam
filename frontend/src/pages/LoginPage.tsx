import { Alert, Button, Stack, TextField, Typography } from "@mui/material";
import { useState, type ChangeEvent, type SyntheticEvent } from "react";
import { useNavigate } from "react-router";

interface LoginPageProps {
    onLogin: (email: string , password: string) => Promise<void> ;
}

const LoginPage = ({onLogin} : LoginPageProps) => {
   const navigate = useNavigate() ;
   const [form , setForm] = useState({email: "" , password: ""}) ;
   const [error, setError] = useState<string | null>(null) ;

   const handleSubmit = async (event : SyntheticEvent) => {
       event.preventDefault() ;
       try {
          await onLogin(form.email , form.password) ;
          navigate("/") ;
       }catch(err) {
         setError(err instanceof Error ? err.message : "Erreur inconnue") ;
       }
    }

   
    const handleChange = (event : ChangeEvent<HTMLInputElement | HTMLTextAreaElement> ) =>  {
       const {name , value} = event.target ;
       setForm({...form , [name] : value}) ;
   
    } ;

    if(error) return <Alert severity="error">Impossible de se connecter : {error}</Alert>

    return(
        <>
          <Stack component="form" spacing={2} onSubmit={handleSubmit}>
              <Typography variant="h4" component="h3">Connectez-Vous</Typography>
              <TextField
                type="email"
                label="Entrez-Votre-Email"
                name="email"
                value={form.email}
                onChange={handleChange}
              />
              <TextField
                type="password"
                label="Entrez-Votre-PassWord"
                name="password"
                value={form.password}
                onChange={handleChange}
              />
              <Button type="submit" variant="contained">Connectez</Button>
          </Stack>
        </>
    )

    
}

export default LoginPage ;