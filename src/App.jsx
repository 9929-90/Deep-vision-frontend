import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";
import Sidebar from "./components/Sidebar";
import AuthGuard from "./components/AuthGuard";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Cameras from "./pages/Cameras";
import Analytics from "./pages/Analytics";
import Alerts from "./pages/Alerts";
import LiveStream from "./pages/LiveStream";
import { useHealth } from "./hooks/useHealth";

const qc = new QueryClient({ defaultOptions: { queries: { retry: 1, staleTime: 5000 } } });

function AppInner() {
  useHealth();
  return (
    <Routes>
      {/* Public routes - no sidebar */}
      <Route path="/"         element={<Home />}     />
      <Route path="/login"    element={<Login />}    />
      <Route path="/register" element={<Register />} />

      {/* Protected routes - with sidebar */}
      <Route path="/*" element={
        <AuthGuard>
          <div className="flex min-h-screen bg-bg">
            <Sidebar />
            <main className="flex-1 ml-16 md:ml-56 p-6 overflow-auto">
              <Routes>
                <Route path="/dashboard"  element={<Dashboard />}  />
                <Route path="/cameras"    element={<Cameras />}    />
                <Route path="/stream"     element={<LiveStream />} />
                <Route path="/analytics"  element={<Analytics />}  />
                <Route path="/alerts"     element={<Alerts />}     />
              </Routes>
            </main>
          </div>
        </AuthGuard>
      } />
    </Routes>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={qc}>
      <BrowserRouter>
        <AppInner />
        <Toaster theme="dark" position="bottom-right" />
      </BrowserRouter>
    </QueryClientProvider>
  );
}
