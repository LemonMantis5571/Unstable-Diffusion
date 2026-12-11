import { useState } from "react"
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom"
import { ArrowLeft, Eye, EyeOff, Loader2 } from "lucide-react"
import { getRememberMe, setRememberMe, supabase, useSession } from "@/lib/supabase"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

type Mode = "in" | "up"

function friendly(message: string, mode: Mode) {
  const m = message.toLowerCase()
  if (m.includes("invalid login")) return "Wrong email or password."
  if (m.includes("already registered") || m.includes("already been registered"))
    return "That email already has an account. Sign in instead."
  if (m.includes("password should be")) return "Use at least 6 characters for your password."
  if (m.includes("rate limit")) return "Too many tries. Wait a minute and try again."
  if (m.includes("fetch")) return "Can't reach the server. Check your connection and try again."
  return mode === "in" ? `Couldn't sign you in: ${message}` : `Couldn't create your account: ${message}`
}

export default function Login() {
  const { session, loading } = useSession()
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as { from?: string } | null)?.from ?? "/studio"
  const [mode, setMode] = useState<Mode>("in")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [show, setShow] = useState(false)
  const [remember, setRemember] = useState(getRememberMe)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  if (!loading && session) return <Navigate to={from} replace />

  function switchMode(m: Mode) {
    setMode(m)
    setError(null)
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setRememberMe(remember)
    setBusy(true)
    const { data, error } =
      mode === "in"
        ? await supabase.auth.signInWithPassword({ email: email.trim(), password })
        : await supabase.auth.signUp({ email: email.trim(), password })
    setBusy(false)
    if (error) return setError(friendly(error.message, mode))
    if (!data.session) return setError("Check your email to confirm your account, then sign in.")
    navigate(from, { replace: true })
  }

  return (
    <div className="grid min-h-svh lg:grid-cols-[1.1fr_1fr]">
      {/* Visual side: desktop only */}
      <aside className="relative hidden overflow-hidden border-r border-border lg:block">
        <img
          src="/showcase/vexa-poster.webp"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-background/10" />
        <div className="absolute inset-x-0 bottom-0 p-12">
          <p className="font-display max-w-[14ch] text-[56px] uppercase leading-[0.95]">
            One brief. Same face in every frame.
          </p>
          <p className="mt-4 max-w-[46ch] text-muted-foreground">
            Write the brief, get the character sheet and the Kling prompt, and render the video right here.
            Your first video is free.
          </p>
        </div>
      </aside>

      {/* Form side */}
      <main className="flex flex-col px-6 py-8 sm:px-10">
        <div className="flex items-center justify-between">
          <Link to="/" className="font-display text-[22px] uppercase">
            Unstable Diffusion
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" /> Home
          </Link>
        </div>

        <div className="mx-auto flex w-full max-w-[400px] flex-1 flex-col justify-center py-12">
          <h1 className="font-display text-[44px] uppercase leading-none">
            {mode === "in" ? "Welcome back" : "Make your first ad"}
          </h1>
          <p className="mt-3 text-muted-foreground">
            {mode === "in" ? (
              <>
                New here?{" "}
                <button type="button" onClick={() => switchMode("up")} className="text-foreground underline underline-offset-4 hover:text-primary">
                  Create an account
                </button>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <button type="button" onClick={() => switchMode("in")} className="text-foreground underline underline-offset-4 hover:text-primary">
                  Sign in
                </button>
              </>
            )}
          </p>

          <form
            onSubmit={submit}
            method="post"
            name={mode === "in" ? "signin" : "signup"}
            className="mt-10 space-y-6"
            noValidate={false}
          >
            <div className="space-y-2">
              <Label htmlFor="email" className="text-[15px]">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete={mode === "in" ? "username" : "email"}
                autoCapitalize="none"
                spellCheck={false}
                required
                placeholder="you@example.com"
                className="h-12 rounded-lg bg-secondary text-[16px]"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-[15px]">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  name="password"
                  type={show ? "text" : "password"}
                  autoComplete={mode === "in" ? "current-password" : "new-password"}
                  required
                  minLength={6}
                  placeholder={mode === "up" ? "At least 6 characters" : ""}
                  className="h-12 rounded-lg bg-secondary pr-12 text-[16px]"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShow((v) => !v)}
                  aria-label={show ? "Hide password" : "Show password"}
                  aria-pressed={show}
                  className="absolute inset-y-0 right-0 grid w-12 place-items-center rounded-r-lg text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {show ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
                </button>
              </div>
            </div>

            <label className="flex cursor-pointer select-none items-center gap-3 text-[15px]">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="size-[18px] cursor-pointer rounded border-border accent-[var(--primary)]"
              />
              Keep me signed in
            </label>

            {error && (
              <p role="alert" className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-[15px] text-foreground">
                {error}
              </p>
            )}

            <Button type="submit" size="lg" className={cn("h-12 w-full text-[16px]")} disabled={busy}>
              {busy && <Loader2 className="animate-spin" />}
              {mode === "in" ? "Sign in" : "Create account — first video free"}
            </Button>
          </form>
        </div>

        <p className="text-center text-sm text-muted-foreground">
          Your API keys stay on the server. We never show them back to the browser.
        </p>
      </main>
    </div>
  )
}
