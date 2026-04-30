import { Prisma } from 'prisma/client';

export const softDelete = {
  model: {
    $allModels: {
      async softDelete<T>(this: T, args: { where: Prisma.Args<T, 'findFirst'>['where'] }): Promise<T> {
        const context = Prisma.getExtensionContext(this);

        return await (context as any).update({ ...args, data: { deletedAt: new Date() } });
      },
    },
  },
};

export const softDeleteMany = {
  model: {
    $allModels: {
      async softDelete<T>(this: T, args: { where: Prisma.Args<T, 'findMany'>['where'] }): Promise<T> {
        const context = Prisma.getExtensionContext(this);

        return await (context as any).updateMany({ ...args, data: { deletedAt: new Date() } });
      },
    },
  },
};
