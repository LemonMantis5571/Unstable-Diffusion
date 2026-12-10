import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"
import Home from "@/pages/Home"
import Login from "@/pages/Login"
import Studio from "@/pages/Studio"
import Library from "@/pages/Library"
import AdPage from "@/pages/AdPage"
import Settings from "@/pages/Settings"
import { ProtectedLayout } from "@/components/app/AppLayout"
import { Toaster } from "@/components/ui/sonner"

export default function App() {
  return (
    <BrowserRouter>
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
      <Toaster theme="dark" position="bottom-right" />
    </BrowserRouter>
  )
}
