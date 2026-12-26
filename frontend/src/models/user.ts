

export interface User {
    id : number ;
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    role: "user" | "admin";
    favorites: number[];
}

export interface NewUser {
    email: string;
    password: string;
    firstName: string;
    lastName: string; 
};