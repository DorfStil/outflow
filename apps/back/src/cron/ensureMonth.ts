import { prisma } from '~/prisma/prisma.client';

export async function ensureMonth() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth() + 1;

  await prisma.month.upsert({
    where: {
      year_month: { year, month },
    },
    update: {},
    create: { year, month },
  });
}
