import { PrismaClient } from 'prisma/client';
import { softDelete, softDeleteMany } from './prisma.extension';

export const ExtendedPrismaClient = (prismaClient: PrismaClient) => {
  return prismaClient
    .$extends({
      result: {
        $allModels: {
          deletedAt: {
            compute() {
              return undefined;
            },
          },
        },
      },
      query: {
        $allModels: {
          async findFirst({ args, query }) {
            // args.where = { ...args.where, deletedAt: null };
            return await query(args);
          },
          async findMany({ args, query }) {
            // args.where = { ...args.where, deletedAt: null };
            return await query(args);
          },
        },
      },
    })
    .$extends(softDelete)
    .$extends(softDeleteMany);
};
