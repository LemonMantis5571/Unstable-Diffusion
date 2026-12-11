import { cors, json } from "../_shared/http.ts";
import { admin, kling, klingCreatePath, klingKey, readTask, userFrom } from "../_shared/kling.ts";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  const user = await userFrom(req);
  if (!user) return json({ error: "Sign in first." }, 401);
  const db = admin();
  let takeId: string | null = null;
  let freeClaimed = false;
  try {
    const { ad_id, seconds, resolution } = await req.json();
    const { data: ad } = await db.from("ads").select("*").eq("id", ad_id).eq("user_id", user.id).maybeSingle();
    if (!ad) return json({ error: "Ad not found." }, 404);
    const prompt: string | undefined = ad.prompts?.video_prompt;
    if (!prompt) return json({ error: "Write the prompts first." }, 400);

    // The user's own key first; otherwise their one free video on the house key.
    let key = await klingKey(db, user.id);
    let free = false;
    if (!key) {
      const house = Deno.env.get("KLING_API_KEY");
      const limit = Number(Deno.env.get("FREE_VIDEO_LIMIT") ?? "15");
      const { count } = await db.from("free_videos").select("user_id", { count: "exact", head: true });
      if (!house || (count ?? 0) >= limit) {
        return json({ error: "Free videos are used up. Add your Kling API key in Settings." }, 402);
      }
      const { error: claimErr } = await db.from("free_videos").insert({ user_id: user.id });
      if (claimErr) {
        return json({ error: "You've used your free video. Add your Kling API key in Settings." }, 402);
      }
      key = house;
      free = true;
      freeClaimed = true;
    }

    const { data: assets } = await db.from("assets").select("*").eq("ad_id", ad_id)
      .in("kind", ["sheet", "screen"]).eq("status", "ready").order("created_at", { ascending: false });
    const sheet = assets?.find((a) => a.kind === "sheet");
    const screen = assets?.find((a) => a.kind === "screen");
    if (!sheet) return json({ error: "Upload the character sheet first." }, 400);

    const sign = async (p: string) =>
      (await db.storage.from("media").createSignedUrl(p, 3600)).data?.signedUrl;
    const contents: any[] = [{ type: "prompt", text: String(prompt).slice(0, 2500) }];
    contents.push({ type: "refer_image", url: await sign(sheet.path), id: "image_1" });
    if (screen) contents.push({ type: "refer_image", url: await sign(screen.path), id: "image_2" });

    // Reserve the one pending slot before spending the user's credits.
    const { data: take, error: insErr } = await db.from("assets").insert({
      ad_id, user_id: user.id, kind: "take", status: "pending", free,
    }).select().single();
    if (insErr) {
      if (free) await db.from("free_videos").delete().eq("user_id", user.id);
      return json({ error: insErr.code === "23505" ? "You already have a video rendering. Wait for it to finish." : insErr.message }, 409);
    }
    takeId = take.id;

    const dur = free ? 5 : Math.min(15, Math.max(3, Math.round(Number(seconds ?? ad.prompts?.seconds ?? 5))));
    const callback = `${Deno.env.get("SUPABASE_URL")}/functions/v1/check-video?take_id=${take.id}`;
    const created = await kling(key, klingCreatePath(user.id), {
      method: "POST",
      body: JSON.stringify({
        contents,
        settings: {
          aspect_ratio: ad.prompts?.format ?? "16:9",
          duration: dur,
          resolution: free ? "720p" : (resolution ?? "720p"),
          audio: "native",
        },
        options: { callback_url: callback, external_task_id: take.id },
      }),
    });
    const task = readTask(created.data ?? created);
    if (!task.id) throw new Error("Kling did not return a task id.");
    await db.from("assets").update({ kling_task_id: task.id }).eq("id", take.id);
    if (free) await db.from("free_videos").update({ take_id: take.id }).eq("user_id", user.id);
    return json({ take_id: take.id, task_id: task.id, free });
  } catch (e) {
    const msg = String((e as Error).message ?? e);
    if (takeId) await db.from("assets").update({ status: "failed", error: msg }).eq("id", takeId);
    // A failed start doesn't burn the free video.
    if (freeClaimed) await db.from("free_videos").delete().eq("user_id", user.id);
    return json({ error: msg }, 502);
  }
});
