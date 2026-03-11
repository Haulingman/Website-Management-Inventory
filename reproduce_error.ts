import pg from 'pg';
import { drizzle } from 'drizzle-orm/node-postgres';
import * as schema from './apps/api/src/db/schema.js';
import { eq, sql, and, gte, lte } from 'drizzle-orm';
import { config } from 'dotenv';
config({ path: '.env' });

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle(pool, { schema });

async function reproduce() {
    const userId = 'some-user-id'; // We just want to see if queries run or fail syntactically
    try {
        console.log("Checking totalTxResult...");
        const [totalTxResult] = await db
            .select({ count: sql<number>`count(*)` })
            .from(schema.transactions);
        console.log("totalTxResult:", totalTxResult);

        console.log("Checking spendingTrend...");
        const spendingTrend = await db
            .select({
                month: sql<string>`TO_CHAR(${schema.transactions.date}, 'Mon')`,
                monthNum: sql<number>`EXTRACT(MONTH FROM ${schema.transactions.date})`,
                total: sql<string>`SUM(${schema.transactions.amount})`,
            })
            .from(schema.transactions)
            .groupBy(
                sql`TO_CHAR(${schema.transactions.date}, 'Mon')`,
                sql`EXTRACT(MONTH FROM ${schema.transactions.date})`
            )
            .orderBy(sql`EXTRACT(MONTH FROM ${schema.transactions.date})`);
        console.log("spendingTrend:", spendingTrend);

        console.log("All queries passed!");
    } catch (error) {
        console.error("FAILED during reproduction:");
        console.error(error);
    } finally {
        await pool.end();
    }
}

reproduce();
