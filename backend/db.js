import pg from "pg";
import dotenv from "dotenv";

dotenv.config();
const { Pool } = pg;

const pool = new Pool({ 
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,      
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
    ssl: { rejectUnauthorized: false }
});


(async () => {
    try {
        const client = await pool.connect();

        await client.query(`SET search_path TO public`);
        console.log("Connected to DB and search_path set to public");

        client.release();
    } catch (err) {
        console.error(" DB INIT ERROR:", err.message);
    }
})();

export default pool;
