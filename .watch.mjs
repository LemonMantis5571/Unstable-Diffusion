import { createClient } from "@supabase/supabase-js"
const sb = createClient("https://xyullxfmqjxkhddzmbcg.supabase.co", "sb_publishable_vFz-NH1LcF7dXKTFfofu1g_dtutuo32", { auth: { persistSession: false } })
const r = await sb.auth.signInWithPassword({ email: "showcase@unstable-diffusion.dev", password: process.env.PW })
if (r.error) throw r.error
const take_id = "7adf69a0-6d1b-4a66-952b-f7e5bdcdff90", ad = "5aeea0ba-6f8d-41bc-9772-cd2c6cbc798d"
for (let i = 0; i < 60; i++) {
  const { data, error } = await sb.functions.invoke("check-video", { body: { take_id } })
  const st = data?.status ?? "error"
  console.log(new Date().toISOString().slice(11, 19), st, data?.kling ?? "", data?.error ?? error?.message ?? "")
  if (st === "ready") {
    const u = await sb.from("ads").update({ is_public: true }).eq("id", ad)
    console.log("PUBLIC", u.error?.message ?? "ok", data.path); process.exit(0)
  }
  if (st === "failed") { console.log("FAILED", data?.error); process.exit(1) }
  await new Promise((r) => setTimeout(r, 15000))
}
console.log("TIMEOUT"); process.exit(2)
