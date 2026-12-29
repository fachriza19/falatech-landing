import { adapter } from "@/lib/email";
import { schema } from "@/lib/validation";
const limits = new Map<string, { end: number; count: number }>();
function allowed(r: Request) {
  const now = Date.now();
  for (const [k, v] of limits) if (v.end < now) limits.delete(k);
  const key =
    process.env.TRUST_PROXY === "true"
      ? r.headers.get("x-real-ip")?.slice(0, 64) || "shared"
      : "shared";
  if (!limits.has(key) && limits.size > 5000) return false;
  const v = limits.get(key) ?? { end: now + 60000, count: 0 };
  limits.set(key, v);
  return ++v.count <= (key === "shared" ? 20 : 5);
}
const reply = (data: object, status = 200) =>
  Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
export function GET() {
  return reply({ mode: adapter()?.mode || "off" });
}
export async function POST(r: Request) {
  const fail = (status: number) => reply({ sent: false }, status);
  if (
    !r.headers.get("content-type")?.startsWith("application/json") ||
    r.headers.get("sec-fetch-site") === "cross-site"
  )
    return fail(403);
  if (!allowed(r)) return fail(429);
  const reader = r.body?.getReader();
  if (!reader) return fail(400);
  const max = 16384;
  if (Number(r.headers.get("content-length")) > max) return fail(413);
  let data;
  try {
    const chunks = [];
    let length = 0;
    while (true) {
      const part = await reader.read();
      if (part.done) break;
      length += part.value.length;
      if (length > max) {
        await reader.cancel();
        return fail(413);
      }
      chunks.push(part.value);
    }
    data = schema("en").safeParse(JSON.parse(Buffer.concat(chunks).toString()));
  } catch {
    return fail(400);
  }
  if (!data.success) return fail(400);
  const sender = adapter();
  if (!sender) return fail(503);
  try {
    return reply(await sender.send(data.data));
  } catch {
    return fail(502);
  }
}
