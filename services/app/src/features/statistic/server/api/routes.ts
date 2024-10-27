import { db } from '@db';
import { transaction } from '@db/schema';
import { zValidator } from '@hono/zod-validator';
import { getUser } from '@server/auth';
import { count, eq, sql, sum } from 'drizzle-orm';
import { Hono } from 'hono';
import { z } from 'zod';

const PeriodSchema = z.object({
    period: z.enum(['week', 'month', 'year'])
});

const routes = new Hono().get(
    '/expense/:period',
    zValidator('param', PeriodSchema),
    async (c) => {
        const user = getUser(c);
        const { period } = c.req.valid('param');

        const data = await db
            .select({
                period: sql`DATE_TRUNC(${period}, ${transaction.date})::date`,
                count: count(),
                sum: sql`${sum(transaction.userAmount)}::int`
            })
            .from(transaction)
            .where(eq(transaction.userId, user.id))
            .groupBy(sql`1`)
            .orderBy(sql`1`);

        return c.json({
            period,
            data
        });
    }
);

export default routes;
