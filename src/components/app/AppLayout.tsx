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
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-8 px-6">
        <Link
          to="/"
          className="font-display order-1 flex h-16 items-center whitespace-nowrap text-[22px] uppercase leading-none sm:h-[72px] sm:text-[24px]"
        >
          Unstable Diffusion
        </Link>
        <nav
          aria-label="App"
          className="order-3 -mx-2 flex w-full items-center gap-1 pb-3 sm:order-2 sm:mx-0 sm:w-auto sm:pb-0"
        >
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                cn(
                  "inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-[15px] font-medium leading-5 transition-colors sm:text-base",
                  isActive
                    ? "bg-secondary text-foreground"
                    : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground",
                )
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && <span aria-hidden className="size-1.5 rounded-full bg-rec" />}
                  {l.label}
                </>
              )}
            </NavLink>
          ))}
        </nav>
        <div className="order-2 ml-auto sm:order-3">
          <Button
            variant="secondary"
            className="h-10 border-border px-4 text-[15px]"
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
