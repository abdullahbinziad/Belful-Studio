import { database } from "@/cms/store";
export async function GET(_: Request, { params }: RouteContext<"/media/[id]">) {
  const { id } = await params;
  if (!/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(id))
    return new Response(null, { status: 404 });
  const db = await database();
  const [row] = await db`select * from studio_media where id=${id}`;
  return row
    ? new Response(new Uint8Array(row.data), {
        headers: {
          "Content-Type": row.mime,
          "X-Content-Type-Options": "nosniff",
          "Cache-Control": "public,max-age=31536000,immutable",
        },
      })
    : new Response(null, { status: 404 });
}
