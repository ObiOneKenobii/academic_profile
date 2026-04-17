import { neon } from "@neondatabase/serverless";

// Use `as string` instead of `!` for safety
export const sql = neon(process.env.DATABASE_URL as string);
