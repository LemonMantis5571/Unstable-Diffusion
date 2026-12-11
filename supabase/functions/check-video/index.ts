import { cors, json } from "../_shared/http.ts";
import { admin, kling, klingKey, readTask, userFrom } from "../_shared/kling.ts";

// Called by the app (user JWT, body {take_id}) or by Kling's callback (?take_id=...).
// The callback body is never trusted: we always ask Kling with the owner's key.
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  const db = admin();
  const url = new URL(req.url);
  let takeId = url.searchParams.get("take_id");
  let userId: string | null = null;
  if (!takeId) {
    const user = await userFrom(req);
    if (!user) return json({ error: "Sign in first." }, 401);
    userId = user.id;
    takeId = (await req.json().catch(() => ({}))).take_id ?? null;
  }
  if (!takeId) return json({ error: "take_id required" }, 400);

  let q = db.from("assets").select("*").eq("id", takeId).eq("kind", "take");
  if (userId) q = q.eq("user_id", userId);
  const { data: take } = await q.maybeSingle();
  if (!take) return json({ error: "Take not found." }, 404);
  if (take.status !== "pending") return json({ status: take.status, path: take.path, error: take.error });
  if (!take.kling_task_id) return json({ status: "pending" });

  const key = take.free ? Deno.env.get("KLING_API_KEY") ?? null : await klingKey(db, take.user_id);
  if (!key) return json({ status: "pending" });

  try {
    let task;
    try {
      const r = await kling(key, `/tasks?task_ids=${encodeURIComponent(take.kling_task_id)}`);
      task = readTask(Array.isArray(r.data) ? r.data[0] : r.data);
    } catch {
      const r = await kling(key, `/v1/videos/omni-video/${encodeURIComponent(take.kling_task_id)}`);
      task = readTask(r.data);
    }
    if (task.status === "failed") {
      await db.from("assets").update({ status: "failed", error: task.message ?? "Kling failed" }).eq("id", take.id);
      return json({ status: "failed", error: task.message });
    }
    if (task.status !== "succeeded" || !task.videoUrl) return json({ status: "pending", kling: task.status });

    const vid = await fetch(task.videoUrl);
    if (!vid.ok) throw new Error(`Download failed: ${vid.status}`);
    const path = `${take.user_id}/${take.ad_id}/take-${Date.now()}.mp4`;
    const up = await db.storage.from("media").upload(path, await vid.arrayBuffer(), { contentType: "video/mp4" });
    if (up.error) throw up.error;
    // Only the first caller wins; a concurrent callback won't double-write.
    await db.from("assets").update({ status: "ready", path }).eq("id", take.id).eq("status", "pending");
    return json({ status: "ready", path });
  } catch (e) {
    return json({ status: "pending", error: String((e as Error).message ?? e) });
  }
});
