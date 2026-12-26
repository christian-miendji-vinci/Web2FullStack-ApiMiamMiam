import { useEffect, useState } from "react";
import type { NewUser, User } from "../models/user";
import { getMe, getRegister, login } from "../services/auth.service";

const TOKEN_KEY = "miamiam.token" ;

export const useAuth = () => {

    const [token , setToken] = useState<string | null>(() => localStorage.getItem(TOKEN_KEY)) ;
    const [user , setUser] = useState<User | null>(null) ;

    useEffect(() => {
       if(!token) return ; //Personne n'est connecté ou alors l'utilisateur essaye de modifier son token directement dans le navigateur
       getMe(token)
         .then((oneUser) => setUser(oneUser))
         .catch(() => {
             
            //Token a expiré ou invalide : on deconnecte
            localStorage.removeItem(TOKEN_KEY) ;
            setToken(null) ;
          }) ;
    }, [token]) ;

    const register = async (newUser: NewUser) => {
         const newToken = await getRegister(newUser) ;
         localStorage.setItem(TOKEN_KEY , newToken) ;
         setToken(newToken) ;
    }

    const loginUser = async (email : string , password : string) => {
        const newToken = await login(email , password) ;
        localStorage.setItem(TOKEN_KEY , newToken) ;
        setToken(newToken) ;
    }

    const logout = () => {
        localStorage.removeItem(TOKEN_KEY) ;
        setToken(null) ;
        setUser(null) ;
    }

    return {loginUser , logout , token , user , register} ;

}