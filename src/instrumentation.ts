export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs" && process.env.DATABASE_URL) {
    const { default: postgres } = await import("postgres");
    const { seedAdmin } = await import("./cms/admin");
    const db = postgres(process.env.DATABASE_URL, {
      max: 1,
      connect_timeout: 10,
    });
    try {
      await seedAdmin(db);
      const { initializeContent } = await import("./cms/store");
      await initializeContent(db);
    } finally {
      await db.end();
    }
  }
}
