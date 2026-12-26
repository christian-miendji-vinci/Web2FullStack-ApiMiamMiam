import { NextFunction, Response } from "express";
import { AuthenticatedRequest } from "../models/auth.model";
//import { ERole, User } from "../models/user.model";
//import { generateFakeToken, validateFakeToken } from "../utils/auth";
import { LoggerService } from "./logger.service";
import { UsersService } from "./users.service";
import { verifyToken } from "../utils/gestionJwt";
import bcrypt from "bcrypt" ;
import { generateToken } from "../utils/auth";

export class AuthService {
  /**
   * Vérifie les identifiants.
   * @returns un token si l'email et le mot de passe sont corrects, undefined sinon
   */
  static async login(email: string, password: string): Promise<string | undefined> {
    const user = UsersService.getByEmail(email);
    if (!user) return undefined;
   
    //explication : compare le password(celui que l'utilisateur tape) crypté
    //avec le password crypté qu'on connait dans la base de données.
    //comme cela prend du temps alors un met "await" qui ne renvoyera un Promise
    //mais un tyoe "boolean" directe apres avoir recu la reponse "oui" ou "non"
    //de bcrypt.
    const passwordHash = await bcrypt.hash(user.password , 10);

    const isMatch = await bcrypt.compare(password , passwordHash) ;
    if (!isMatch) return undefined;

    return generateToken ({
      id:user.id,
      email: user.email,
      role : user.role,
    });
  }

  /**
   * Middleware : vérifie le token du header Authorization et place l'utilisateur dans req.user.
   * Répond 401 si le token est absent ou invalide.
   */
  static authorize(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    const token = req.get("Authorization"); // recupère le header dans le token

    if (!token) {
      LoggerService.error("Missing Authorization header");
      return res.sendStatus(401);
    }

    const payload = verifyToken(token) ;
    if(!payload) return res.sendStatus(401) ;

    /**let user: User | undefined = undefined;
    try {
      const email = validateFakeToken(token);
      user = UsersService.getByEmail(email);
    } catch (error) {
      LoggerService.error(error);
    }

    if (!user) {
      LoggerService.error("Invalid token");
      return res.sendStatus(401);
    }**/

    req.user = payload ; // disponible dans les middlewares et routes suivants
    return next();
  }

  /**
   * Middleware (à placer après authorize) : n'autorise que les administrateurs.
   * Répond 403 sinon.
   */
  static isAdmin(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    if (!req.user) return res.sendStatus(401);
    if (req.user.role !== "admin") return res.sendStatus(403);
    return next();
  }
}
