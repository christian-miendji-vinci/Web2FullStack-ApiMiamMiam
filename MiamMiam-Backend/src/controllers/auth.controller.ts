import { Request, Response, Router } from "express";
import { UsersMapper } from "../mappers/users.mapper";
import { AuthenticatedRequest } from "../models/auth.model";
import { TokenDTO, UserDTO } from "../models/user.model";
import { AuthService } from "../services/auth.service";
import { LoggerService } from "../services/logger.service";
import { UsersService } from "../services/users.service";
import { isCredentialsDTO, isNewUserDTO } from "../utils/guards";
import { generateToken } from "../utils/auth";

export const authController = Router();

/**
 * POST /auth/register
 * Crée un compte et renvoie un token (l'utilisateur est directement connecté)
 */

// ceci devient un controller async car on appel await de UsersService
authController.post("/register", async (req: Request, res: Response) => {
  LoggerService.info("[POST] /auth/register");

  const body: unknown = req.body;
  if (!isNewUserDTO(body)) return res.sendStatus(400);

  const newUser = UsersMapper.fromNewDTO(body); // transformer NewUserDTO entré par l'utilisateur par NewUser.

  const user = await UsersService.create(newUser); // ceci devient await car c'est un type Promise<..> : await me permettra d'avoir directement sa valeur
  if (!user) return res.sendStatus(409); // email déjà utilisé

  //Le token : 
  const token = AuthService.login(user.email, user.password); // token genere après qu'il sait connecté avec son email et son password
  if (!token) return res.sendStatus(500);

  //const tokenDTO: TokenDTO = { token: token };
  return res.status(201).json({token});
});

/**
 * POST /auth/login
 * Vérifie les identifiants et renvoie un token
 */

//async car on appelle await
authController.post("/login", async (req: Request, res: Response) => {
  LoggerService.info("[POST] /auth/login");

  const body: unknown = req.body;
  if (!isCredentialsDTO(body)) return res.sendStatus(400);

  //const email = body.email;
  //const password = body.password;

  const {email , password } = body ;

  //const token = AuthService.login(email, password);
  //if (!token) return res.sendStatus(401);

  //const tokenDTO: TokenDTO = { token: token };
 
  //login dans AuthService est async : et comporte un await pour comparer
  //les mots de passe , donctoken sera await car le resultat renverra le token
  //grace a await le token sera donc "string" ou "undefined".
 
  
  const token = await AuthService.login(email , password) ;
  
  if(!token) return res.sendStatus(401);

   res.json({token}) ;
});

/**
 * GET /auth/me
 * Renvoie l'utilisateur correspondant au token
 */
authController.get("/me", AuthService.authorize, (req: AuthenticatedRequest, res: Response) => {
  LoggerService.info("[GET] /auth/me");

  if (!req.user) return res.sendStatus(401);
  const user = req.user;

  //recupère le user grace à son mail
  const finalUser = UsersService.getByEmail(user.email) ;
  if(!finalUser) return res.sendStatus(404) ;

  const userDTO: UserDTO = UsersMapper.toDTO(finalUser);
  return res.status(200).json({finalUser});
});
