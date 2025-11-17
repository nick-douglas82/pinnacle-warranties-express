import { initTRPC } from "@trpc/server";

export type TRPCContext<TDb = unknown> = {
  db: TDb;
  userId?: string;
};

export const trpc = initTRPC.context<TRPCContext>().create();

export const createTRPCRouter = trpc.router;
export const publicProcedure = trpc.procedure;
export const protectedProcedure = trpc.procedure.use(
  trpc.middleware(({ ctx, next }) => {
    if (!ctx.userId) {
      throw new Error("UNAUTHORIZED");
    }
    return next({
      ctx: {
        ...ctx,
        userId: ctx.userId,
      },
    });
  })
);
