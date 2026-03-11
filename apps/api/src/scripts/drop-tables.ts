import { db } from '../db/index.js';


async function main() {
    try {
        console.log('Dropping tables...');
        // Order matters if there are foreign keys, but CASCADE handles it
        await db.execute('DROP TABLE IF EXISTS transactions CASCADE');
        await db.execute('DROP TABLE IF EXISTS budgets CASCADE');
        await db.execute('DROP TABLE IF EXISTS categories CASCADE');
        await db.execute('DROP TABLE IF EXISTS notification_settings CASCADE');

        // better-auth tables (use with caution)
        // await db.execute('DROP TABLE IF EXISTS user CASCADE');
        // await db.execute('DROP TABLE IF EXISTS session CASCADE');
        // await db.execute('DROP TABLE IF EXISTS account CASCADE');
        // await db.execute('DROP TABLE IF EXISTS verification CASCADE');

        console.log('Tables dropped successfully.');
        process.exit(0);
    } catch (error) {
        console.error('Failed to drop tables:', error);
        process.exit(1);
    }
}

main();
