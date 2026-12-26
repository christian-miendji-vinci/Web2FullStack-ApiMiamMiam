import {type NewUser, type User } from "../models/user";

const API_URL = "/api" ;


/**Creer un compte  */
export const getRegister = async (newuser : NewUser) : Promise<string>  => {
    const response = await fetch(`${API_URL}/auth/register` , {
        method: "POST" ,
        headers: { "Content-Type": "application/json"},
        body: JSON.stringify(newuser),
    }) ;
    
     if(response.status === 409) throw new Error("Email déjà utilisé") ;
     if(!response.ok) throw new Error(`Erreur HTTP ${response.status}`) ;
     const data = await response.json() ;

    return data.token as string ;
}

/**Appel au backend pour se logger le compte existe déjà on recupère l'email et le password pour avoir le token */
export const login = async (email : string , password : string) : Promise<string> => {
    const response = await fetch(`${API_URL}/auth/login` , {
        method: "POST" ,
        headers: { "Content-Type": "application/json"},
        body: JSON.stringify({email , password}) ,
    }) ;

    if(response.status === 401) throw new Error("Email ou mot de passe incorrect") ;
    if(!response.ok) throw new Error(`Erreur HTTP ${response.status}`) ;
    const data = await response.json() ;

    return data.token as string ;
}

/**On recupere un utilisateur avec le token après qu'il se soit logger */
export const getMe = async (token : string) : Promise<User> => {
    const response = await fetch(`${API_URL}/auth/me` , {
        headers: {Authorization: token} ,
    }); 

    if(!response.ok) throw new Error(`Erreur HTTP ${response.status}`) ;
    const data = await response.json() ;
    
    return data as User ;

}