import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"
import Home from "@/pages/Home"
import { lazy, Suspense } from "react"
const Login = lazy(() => import("@/pages/Login"))
const Studio = lazy(() => import("@/pages/Studio"))
const Library = lazy(() => import("@/pages/Library"))
const AdPage = lazy(() => import("@/pages/AdPage"))
const Settings = lazy(() => import("@/pages/Settings"))
import { ProtectedLayout } from "@/components/app/AppLayout"
import { Toaster } from "@/components/ui/sonner"

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div className="min-h-svh bg-background" />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route element={<ProtectedLayout />}>
          <Route path="/studio" element={<Studio />} />
          <Route path="/library" element={<Library />} />
          <Route path="/ads/:id" element={<AdPage />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      </Suspense>
      <Toaster theme="dark" position="bottom-right" />
    </BrowserRouter>
  )
}
