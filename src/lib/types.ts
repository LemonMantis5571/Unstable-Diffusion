export type Format = "16:9" | "9:16" | "1:1"

export type Brief = {
  product: string
  what: string
  character: string
  joke: string
  language: string
  seconds: number
  format: Format
  script?: string
  reference?: string
  noDialogue: boolean
  hasScreen?: boolean
}

export type Prompts = {
  title: string
  caption: string
  sheet_prompt: string
  dialogue: { start: number; end: number; line: string }[]
  video: unknown
  video_prompt: string
  seconds: number
  format: Format
}

export type Ad = {
  id: string
  user_id: string
  title: string
  brief: Brief
  prompts: Prompts | null
  caption: string | null
  is_public: boolean
  created_at: string
}

export type AssetKind = "sheet" | "screen" | "take"
export type AssetStatus = "pending" | "ready" | "failed"

export type Asset = {
  id: string
  ad_id: string
  user_id: string
  kind: AssetKind
  path: string | null
  status: AssetStatus
  kling_task_id: string | null
  error: string | null
  created_at: string
}
