import { createClient, type SupabaseClient } from "npm:@supabase/supabase-js@2";

export const KLING_BASE = Deno.env.get("KLING_BASE_URL") ?? "https://api-singapore.klingai.com";
export const KLING_CREATE_PATH = Deno.env.get("KLING_CREATE_PATH") ?? "/omni-video/kling-3.0-omni";

export function admin(): SupabaseClient {
  return createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
    auth: { persistSession: false },
  });
}

export async function userFrom(req: Request) {
  const token = (req.headers.get("Authorization") ?? "").replace(/^Bearer\s+/i, "");
  if (!token) return null;
  const { data, error } = await admin().auth.getUser(token);
  if (error || !data.user) return null;
  return data.user;
}

export async function klingKey(db: SupabaseClient, userId: string): Promise<string | null> {
  const { data } = await db.from("kling_keys").select("api_key").eq("user_id", userId).maybeSingle();
  return data?.api_key ?? null;
}

export async function kling(key: string, path: string, init: RequestInit = {}) {
  const res = await fetch(`${KLING_BASE}${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json", ...(init.headers ?? {}) },
  });
  const text = await res.text();
  let body: any = null;
  try { body = JSON.parse(text); } catch { body = { raw: text.slice(0, 300) }; }
  if (!res.ok || (typeof body?.code === "number" && body.code !== 0)) {
    const msg = body?.message ?? body?.msg ?? body?.raw ?? `HTTP ${res.status}`;
    throw new Error(`Kling: ${msg}`);
  }
  return body;
}

// Normalise new-format and legacy task objects.
export function readTask(t: any): { id?: string; status: string; message?: string; videoUrl?: string } {
  if (!t) return { status: "unknown" };
  const status = String(t.status ?? t.task_status ?? "unknown").replace(/^succeed$/, "succeeded");
  const message = t.message ?? t.task_status_msg ?? undefined;
  const videoUrl =
    t.outputs?.find?.((o: any) => o.type === "video")?.url ??
    t.outputs?.[0]?.url ??
    t.task_result?.videos?.[0]?.url;
  return { id: t.id ?? t.task_id, status, message, videoUrl };
}
