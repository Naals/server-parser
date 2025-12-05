import { Pool } from 'pg';
import { DATABASE_URL } from '../config/config';

const connectionString = DATABASE_URL;
if (!connectionString) throw new Error('DATABASE_URL is required');

const pool = new Pool({ connectionString });
export default pool;