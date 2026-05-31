import { publicProcedure, router } from './trpc.js';
import { z } from 'zod';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const appRouter = router({
  ping: publicProcedure.query(() => {
    return { message: 'Cloud Engine connected! Order dispatch pipeline ready.' };
  }),
  
  getOrders: publicProcedure.query(async () => {
    return await prisma.order.findMany({
      // Only fetch orders that haven't been completed yet!
      where: { status: 'DISPATCHED_TO_KITCHEN' },
      orderBy: { timestamp: 'desc' }, 
    });
  }),
  
  createOrder: publicProcedure
    .input(z.object({
      tableNumber: z.number(),
      item: z.string(),
    }))
    .mutation(async ({ input }) => {
      const savedOrder = await prisma.order.create({
        data: {
          tableNumber: input.tableNumber,
          item: input.item,
          status: 'DISPATCHED_TO_KITCHEN',
        },
      });
      
      console.log('\n==================================');
      console.log('💾 [DATABASE WRITE SUCCESS] New Order:');
      console.log(`Table ${savedOrder.tableNumber} - ${savedOrder.item}`);
      console.log('==================================\n');
      
      return savedOrder;
    }),

  // NEW: The Kitchen Check-Off Mutation
  completeOrder: publicProcedure
    .input(z.object({
      id: z.string(), // We need the exact ID of the ticket to clear it
    }))
    .mutation(async ({ input }) => {
      // Find the specific order in the database and change its status
      const updatedOrder = await prisma.order.update({
        where: { id: input.id },
        data: { status: 'COMPLETED' },
      });
      
      console.log('\n==================================');
      console.log('✅ [ORDER COMPLETED] Cleared from Kitchen:');
      console.log(`Table ${updatedOrder.tableNumber} - ${updatedOrder.item}`);
      console.log('==================================\n');
      
      return updatedOrder;
    }),
});

export type AppRouter = typeof appRouter;