import { Link, NavLink, Navigate, Outlet, useLocation, useNavigate } from "react-router-dom"
import { Loader2 } from "lucide-react"
import { supabase, useSession } from "@/lib/supabase"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const links = [
  { to: "/studio", label: "Studio" },
  { to: "/library", label: "Library" },
  { to: "/settings", label: "Settings" },
]

export function TopNav() {
  const navigate = useNavigate()
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-8 px-6">
        <Link to="/" className="font-heading text-2xl tracking-tight">
          Unstable Diffusion
        </Link>
        <nav className="flex items-center gap-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                cn(
                  "rounded-full px-4 py-1.5 text-sm transition-colors",
                  isActive ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground",
                )
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="ml-auto">
          <Button
            variant="ghost"
            onClick={async () => {
              await supabase.auth.signOut()
              navigate("/")
            }}
          >
            Sign out
          </Button>
        </div>
      </div>
    </header>
  )
}

/** Signed-in shell: redirects to /login when there is no session. */
export function ProtectedLayout() {
  const { session, loading } = useSession()
  const location = useLocation()
  if (loading) {
    return (
      <div className="grid min-h-svh place-items-center text-muted-foreground">
        <Loader2 className="size-5 animate-spin" />
      </div>
    )
  }
  if (!session) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  return (
    <div className="min-h-svh">
      <TopNav />
      <main className="mx-auto max-w-6xl px-6 py-12">
        <Outlet />
      </main>
    </div>
  )
}
