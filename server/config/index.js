try { process.loadEnvFile(); } catch { /* no .env file: use defaults */ }
const env = process.env;
export const config = {
  port: Number(env.PORT) || 3000,
  nodeEnv: env.NODE_ENV || 'development',
  databaseUrl: env.DATABASE_URL || '',
  sqlitePath: env.SQLITE_PATH || './data/spacecrew.sqlite',
  corsOrigin: (env.CORS_ORIGIN || 'http://localhost:5173').split(',').map((s) => s.trim()).filter(Boolean),
  sessionTtlDays: Number(env.SESSION_TTL_DAYS) || 30,
};
