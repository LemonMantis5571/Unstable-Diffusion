// Prompt guards: enforced in code, whatever the model writes.

export type Beat = { start: number; end: number; action: string; camera: string; mouth: string; line?: string | null };
export type VideoPrompt = {
  scene: string;
  style: string;
  references: string[];
  timeline: Beat[];
  sound: string;
  avoid: string[];
};

const FACE_STIFF = [
  /painted[- ]on/gi, /lip[- ]?flap/gi, /restrained (facial|face|expression)[a-z ]*/gi,
  /subtle (facial|face|mouth|lip)[a-z ]*/gi, /minimal (facial|face|mouth|lip)[a-z ]*/gi,
  /limited (facial|face|mouth|lip)[a-z ]*/gi, /stiff (facial|face|mouth|lip)[a-z ]*/gi,
  /slightly stiff animation/gi,
];
const PS2_HEAVY = /real ps2 capture|authentic ps2 footage|actual ps2 capture/gi;
const MOUTH_WORD = /\b(mouth|lips?)\b/i;

function scrub(s: string) {
  let out = s;
  for (const r of FACE_STIFF) out = out.replace(r, "");
  out = out.replace(/slightly stiff (?!body)/gi, "slightly stiff body ");
  return out.replace(PS2_HEAVY, "light PS2-era look").replace(/\s{2,}/g, " ").trim();
}

export function guardVideo(
  v: VideoPrompt,
  opts: { noDialogue: boolean; seconds: number; script: string[]; hasScreen: boolean },
): VideoPrompt {
  const out: VideoPrompt = { ...v, timeline: v.timeline.map((b) => ({ ...b })) };
  out.scene = scrub(out.scene);
  out.style = scrub(out.style);

  // Locked script: the user's lines are final and replace the model's, in order.
  if (!opts.noDialogue && opts.script.length) {
    let i = 0;
    for (const b of out.timeline) {
      if (b.line && i < opts.script.length) b.line = opts.script[i++];
      else if (b.line) b.line = null;
    }
  }

  for (const b of out.timeline) {
    b.action = scrub(b.action);
    b.camera = scrub(b.camera);
    if (opts.noDialogue) b.line = null;
    const speaks = !!b.line;
    b.mouth = speaks
      ? "mouth opens and closes in sync with every word"
      : "mouth stays closed, face calm and neutral";
    if (MOUTH_WORD.test(b.action) && !speaks) {
      b.action = b.action.replace(/[^.]*\b(mouth|lips?)\b[^.]*\.?/gi, "").trim();
    }
  }

  // Timeline fits the brief's length.
  const last = out.timeline[out.timeline.length - 1];
  if (last) last.end = opts.seconds;

  out.references = ["@image_1: the character sheet. Keep the character identical to it in every frame."];
  if (opts.hasScreen) out.references.push("@image_2: what the laptop screen shows. Keep the screen in view the whole time.");

  const avoid = new Set(out.avoid.map((a) => a.toLowerCase().trim()).filter(Boolean));
  ["logos", "readable text", "watermark", "cuts", "extra characters looking at camera"].forEach((a) => avoid.add(a));
  if (opts.noDialogue) {
    ["talking", "lip movement", "open mouth", "music", "clear words"].forEach((a) => avoid.add(a));
    out.sound = "room sound only: keyboard typing and an indistinct murmur with no clear words, no music";
  } else {
    avoid.add("closed mouth while speaking");
  }
  for (const a of [...avoid]) if (/\bfac(e|ial)\b.*\b(stiff|restrained|subtle|minimal|limited)\b/.test(a)) avoid.delete(a);
  out.avoid = [...avoid];
  return out;
}

export function videoPromptText(v: VideoPrompt) {
  const beats = v.timeline
    .map((b) => `${b.start}-${b.end}s: ${b.action} Camera: ${b.camera.replace(/[.\s]+$/, "")}. Mouth: ${b.mouth}.${b.line ? ` Says: "${b.line}"` : ""}`)
    .join("\n");
  return [
    v.references.join(" "),
    `One continuous shot. ${v.scene}`,
    `Style: ${v.style}`,
    beats,
    `Sound: ${v.sound}`,
    `Avoid: ${v.avoid.join(", ")}`,
  ].join("\n");
}
