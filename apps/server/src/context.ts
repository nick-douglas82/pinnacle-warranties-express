import type { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import jwt from "jsonwebtoken";
import type { TRPCContext } from "@pinnacle/api";

const prisma = new PrismaClient();

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
  throw new Error("JWT_SECRET must be set");
}

type JwtPayload = {
  sub: string;
  iat?: number;
  exp?: number;
};

export type ServerTRPCContext = TRPCContext<PrismaClient>;

export function createContext(opts: { req: Request; res: Response }): ServerTRPCContext {
  const authHeader = opts.req.headers.authorization;
  let userId: string | undefined;

  if (authHeader && authHeader.startsWith("Bearer ")) {
    const token = authHeader.slice("Bearer ".length).trim();

    try {
      const decoded = jwt.verify(token, JWT_SECRET as string) as JwtPayload;
      userId = decoded.sub;
    } catch {
      userId = undefined;
    }
  }

  return {
    db: prisma,
    userId,
  };
}
