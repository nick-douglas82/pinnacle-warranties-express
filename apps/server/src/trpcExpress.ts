import * as trpcExpress from "@trpc/server/adapters/express";
import { appRouter } from "@pinnacle/api";
import { createContext } from "./context";

export const trpcMiddleware = trpcExpress.createExpressMiddleware({
  router: appRouter,
  createContext,
});

export type { appRouter };
