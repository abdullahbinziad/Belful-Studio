import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import type postgres from "postgres";

function derive(password: string, salt: string) {
  return new Promise<Buffer>((resolve, reject) => {
    scrypt(password, salt, 64, (error, key) =>
      error ? reject(error) : resolve(key),
    );
  });
}

export async function seedAdmin(db: postgres.Sql) {
  await db.begin(async (tx) => {
    await tx`select pg_advisory_xact_lock(758924)`;
    await tx`create table if not exists studio_admin (
      username text primary key check (username='admin'),
      salt text not null, password_hash text not null,
      created_at timestamptz not null default now()
    )`;
    if ((await tx`select 1 from studio_admin where username='admin'`).length)
      return;
    const initial = process.env.STUDIO_ADMIN_KEY;
    if (!initial || initial.length < 32 || initial.length > 256)
      throw Error(
        "Set STUDIO_ADMIN_KEY to a random 32–256 character secret for first deployment",
      );
    const salt = randomBytes(24).toString("hex");
    const digest = (await derive(initial, salt)).toString("hex");
    await tx`insert into studio_admin(username,salt,password_hash) values('admin',${salt},${digest}) on conflict do nothing`;
  });
}

export async function authenticate(
  db: postgres.Sql,
  username: unknown,
  password: unknown,
) {
  if (
    username !== "admin" ||
    typeof password !== "string" ||
    password.length < 32 ||
    password.length > 256
  )
    return false;
  const [admin] =
    await db`select salt,password_hash from studio_admin where username='admin'`;
  if (!admin) return false;
  return timingSafeEqual(
    await derive(password, admin.salt),
    Buffer.from(admin.password_hash, "hex"),
  );
}
