// Default to a database-free frontend preview until the backend is ready.
// To enable the existing backend later, set FRONTEND_ONLY=false and DATABASE_URL.
export const FRONTEND_ONLY = process.env.FRONTEND_ONLY !== "false";
