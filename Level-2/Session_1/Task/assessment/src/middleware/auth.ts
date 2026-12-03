import { Request, Response, NextFunction } from "express";
import { TokenPayload } from "../utils/token";
import jwt from "jsonwebtoken"

export const authMiddleware = (req: Request, res: Response, next: NextFunction): void => {
  // TODO: read "Authorization: Bearer <token>" header
  // TODO: no header -> 401 { message: "No token provided" }
  // TODO: verify the token; invalid/expired -> 401
  // TODO: attach decoded payload to req.user, then next()
   
  const token = req.headers.authorization;
  if (!token) {
    res.status(401).json({ message: "No token provided" });
    return;
  }
  try{
    const decoded = jwt.verify(token.split(" ")[1], process.env.JWT_SECRET as string);

    if (!decoded) {
      res.status(401).json({ message: "Invalid or expired token" });
      return;
    }

    req.user = decoded as TokenPayload;
    next();
  }
  catch (error) {
    res.status(401).json({ message: "Invalid or expired token" });
  }
};

// BONUS
export const requireRole = (role: string) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    // TODO: if req.user.role !== role -> 403 { message: "Forbidden" }
    // TODO: otherwise next()

    if (!req.user || req.user.role !== role) {
      res.status(403).json({ message: "Forbidden" });
      return;
    }
    next();

  };
};
