import { z } from "zod";
import { createTRPCRouter, publicProcedure, protectedProcedure } from "../trpc";
import { User } from "../schemas/user";

export const userRouter = createTRPCRouter({
  me: protectedProcedure.output(User.nullable()).query(async ({ ctx }) => {
    const prisma = ctx.db as any;
    const user = await prisma.user.findUnique({
      where: { id: ctx.userId },
    });
    return user;
  }),

  list: publicProcedure.output(z.array(User)).query(async ({ ctx }) => {
    const prisma = ctx.db as any;
    return prisma.user.findMany();
  }),

  create: publicProcedure
    .input(
      z.object({
        email: z.string().email(),
        name: z.string().min(1),
      })
    )
    .output(User)
    .mutation(async ({ ctx, input }) => {
      const prisma = ctx.db as any;
      return prisma.user.create({ data: input });
    }),
});
