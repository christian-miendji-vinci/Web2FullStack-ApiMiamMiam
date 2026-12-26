import { Alert, Button, Stack, TextField, Typography } from "@mui/material";
import { useState, type SyntheticEvent } from "react";
import { useNavigate } from "react-router";
import type { NewUser } from "../models/user";
//import { Password } from "@mui/icons-material";


interface RegisterPageProps {
    onRegister : (newUser: NewUser) => Promise<void> ;
}

const RegisterPage = ({onRegister} : RegisterPageProps) => {
    const navigate = useNavigate() ;
    const [form , setForm] = useState({email: "" , password: "" , firstName: "" , lastName: ""}) ;
    const [error, setError] = useState<string | null>(null) ;
    const [submitted , setSubmlitted] = useState(false) ;
    
   

    const handleSubmit = async (event : SyntheticEvent) => {
       event.preventDefault() ;
       setError(null) ;
       setSubmlitted(true) ;

       if(form.email === "" || form.firstName ==="" || form.lastName === "" || form.password === "") {
         return ;
       }

        const user : NewUser = {
            email: form.email,
           password: form.password,
            firstName: form.firstName,
            lastName: form.lastName
        }
       try {
          await onRegister(user) ;
         
          navigate("/") ;
       
        

       }catch(err) {
         setSubmlitted(false);
         setError(err instanceof Error ? err.message : "Erreur inconnue") ;
       }

        

          
    }

    if(error) return <Alert severity="error">Impossible de se logger : {error}</Alert>
    
    return [
        <>
          <Stack component="form" spacing={2} onSubmit={handleSubmit}>
            <Typography variant="h4" component="h3">Inscrivez-Vous</Typography>
            <TextField
              type="text"
              error={submitted && form.firstName === ""}
              label="Entrez-Votre-Nom :"
              name="firstName"
              value={form.firstName}
              onChange={(e) => setForm({...form , firstName: e.target.value})}
            />
             <TextField
              type="text"
              label="Entrez-Votre-Prenom :"
              name="lastName"
              value={form.lastName}
              onChange={(e) => setForm({...form , lastName: e.target.value})}
            />
             <TextField
                required
                type="email"
                label="Entrez-Votre-Email"
                name="email"
                value={form.email}
                onChange={(e) => setForm({...form , email: e.target.value})}
              />
              <TextField
                type="password"
                label="Entrez-Votre-PassWord"
                name="password"
                value={form.password}
                onChange={(e) => setForm({...form , password: e.target.value})}
              />
              <Button type="submit" variant="contained">Inscription</Button>
          </Stack>
        </>
    ]
}

export default RegisterPage ;