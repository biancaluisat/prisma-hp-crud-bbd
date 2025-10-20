import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export {
  findAll,
  findById,
  create,
  update,
  deleteById
};