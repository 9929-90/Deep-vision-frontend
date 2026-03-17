import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Eye, Camera, LayoutDashboard, Video,
  ArrowRight, LogOut, User,
} from "lucide-react";
import { toast } from "sonner";
import { useAuthStore } from "../store/auth";
import { logout } from "../api/auth";

/* ─── Animated CCTV Camera (replaces broken Three.js canvas) ─── */
function CCTVIllustration() {
  return (
    <div style={{ position: "relative", width: 340, height: 340, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <style>{`
        @keyframes dv-float {
          0%,100% { transform: translateY(0px) rotate(0deg); }
          50%      { transform: translateY(-10px) rotate(1deg); }
        }
        @keyframes dv-lens-glow {
          0%,100% { filter: none; }
          50%      { filter: drop-shadow(0 0 8px rgba(59,130,246,0.7)); }
        }
        @keyframes dv-scan-cone {
          0%,100% { opacity: 0.10; }
          50%      { opacity: 0.35; }
        }
        @keyframes dv-ring {
          0%   { r: 40; opacity: 0.7; }
          100% { r: 160; opacity: 0; }
        }
        @keyframes dv-status {
          0%,100% { opacity: 1; }
          50%      { opacity: 0.4; }
        }
        @keyframes dv-det-box {
          0%,100% { opacity: 0.35; }
          50%      { opacity: 1; }
        }
        @keyframes dv-scan-line {
          0%   { transform: translateY(0%); }
          100% { transform: translateY(100%); }
        }
        .dv-cam-group { animation: dv-float 4s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
        .dv-lens      { animation: dv-lens-glow 2.5s ease-in-out infinite; }
        .dv-cone      { animation: dv-scan-cone 3s ease-in-out infinite; }
        .dv-ring      { animation: dv-ring 3s ease-out infinite; fill: none; stroke: rgba(59,130,246,0.25); stroke-width: 1; }
        .dv-ring-2    { animation-delay: 1s; }
        .dv-ring-3    { animation-delay: 2s; }
        .dv-status-led { animation: dv-status 1.5s ease-in-out infinite; }
        .dv-det-box-1 { animation: dv-det-box 3s ease-in-out infinite; }
        .dv-det-box-2 { animation: dv-det-box 3s ease-in-out infinite 1s; }
      `}</style>

      {/* Detection overlay boxes (HTML, behind SVG) */}
      <div style={{
        position: "absolute", top: 28, left: 52, width: 72, height: 108,
        border: "1px solid rgba(59,130,246,0.6)", borderRadius: 3,
        animation: "dv-det-box 3s ease-in-out infinite",
      }}>
        <span style={{ position: "absolute", top: -18, left: 0, fontSize: 9, color: "#3b82f6", fontWeight: 600, letterSpacing: "0.05em", whiteSpace: "nowrap", fontFamily: "monospace" }}>
          PERSON 98%
        </span>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: "linear-gradient(90deg,transparent,rgba(59,130,246,0.8),transparent)", animation: "dv-scan-line 2s linear infinite" }} />
      </div>
      <div style={{
        position: "absolute", top: 118, left: 172, width: 88, height: 62,
        border: "1px solid rgba(59,130,246,0.6)", borderRadius: 3,
        animation: "dv-det-box 3s ease-in-out infinite 1s",
      }}>
        <span style={{ position: "absolute", top: -18, left: 0, fontSize: 9, color: "#3b82f6", fontWeight: 600, letterSpacing: "0.05em", whiteSpace: "nowrap", fontFamily: "monospace" }}>
          CAR 94%
        </span>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: "linear-gradient(90deg,transparent,rgba(59,130,246,0.8),transparent)", animation: "dv-scan-line 2s linear infinite 0.5s" }} />
      </div>

      <svg viewBox="0 0 340 340" width="340" height="340" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="dv-cone-grad" cx="0" cy="50%" r="1" fx="0" fy="50%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.55"/>
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0"/>
          </radialGradient>
          <linearGradient id="dv-body-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e2233"/>
            <stop offset="100%" stopColor="#0f111a"/>
          </linearGradient>
          <radialGradient id="dv-lens-grad" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#2563eb"/>
            <stop offset="60%" stopColor="#1a3a6b"/>
            <stop offset="100%" stopColor="#0d1b38"/>
          </radialGradient>
          <radialGradient id="dv-lens-shine" cx="35%" cy="30%" r="40%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.28)"/>
            <stop offset="100%" stopColor="rgba(255,255,255,0)"/>
          </radialGradient>
          <linearGradient id="dv-metal-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2d3352"/>
            <stop offset="50%" stopColor="#1a1e30"/>
            <stop offset="100%" stopColor="#0f111f"/>
          </linearGradient>
          <linearGradient id="dv-mount-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#1a1e30"/>
            <stop offset="100%" stopColor="#252942"/>
          </linearGradient>
        </defs>

        {/* Pulse rings */}
        <circle className="dv-ring" cx="170" cy="170" r="40"/>
        <circle className="dv-ring dv-ring-2" cx="170" cy="170" r="40"/>
        <circle className="dv-ring dv-ring-3" cx="170" cy="170" r="40"/>

        {/* Grid lines */}
        <line x1="0" y1="170" x2="340" y2="170" stroke="rgba(59,130,246,0.05)" strokeWidth="1"/>
        <line x1="170" y1="0" x2="170" y2="340" stroke="rgba(59,130,246,0.05)" strokeWidth="1"/>
        <circle cx="170" cy="170" r="80"  stroke="rgba(59,130,246,0.04)" strokeWidth="1"/>
        <circle cx="170" cy="170" r="140" stroke="rgba(59,130,246,0.03)" strokeWidth="1"/>

        {/* Scan cone */}
        <path className="dv-cone" d="M 148 170 L 30 110 L 30 230 Z" fill="url(#dv-cone-grad)" opacity="0.3"/>

        {/* Camera group (floating animation) */}
        <g className="dv-cam-group">
          {/* Mount arm */}
          <rect x="148" y="90" width="44" height="18" rx="4" fill="url(#dv-mount-grad)" stroke="rgba(255,255,255,0.08)" strokeWidth="0.5"/>
          <rect x="163" y="106" width="14" height="28" rx="2" fill="url(#dv-mount-grad)" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5"/>

          {/* Main housing */}
          <rect x="100" y="135" width="120" height="70" rx="16" fill="url(#dv-body-grad)" stroke="rgba(255,255,255,0.12)" strokeWidth="1"/>
          {/* Top ridge */}
          <rect x="102" y="137" width="116" height="8" rx="4" fill="rgba(255,255,255,0.04)"/>

          {/* Side vents */}
          <rect x="212" y="148" width="4" height="2" rx="1" fill="rgba(255,255,255,0.15)"/>
          <rect x="212" y="153" width="4" height="2" rx="1" fill="rgba(255,255,255,0.12)"/>
          <rect x="212" y="158" width="4" height="2" rx="1" fill="rgba(255,255,255,0.10)"/>
          <rect x="212" y="163" width="4" height="2" rx="1" fill="rgba(255,255,255,0.10)"/>

          {/* Lens barrel — outer */}
          <circle cx="152" cy="170" r="30" fill="url(#dv-metal-grad)" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5"/>
          {/* Lens barrel — mid */}
          <circle cx="152" cy="170" r="24" fill="#0f1220" stroke="rgba(59,130,246,0.25)" strokeWidth="1"/>
          {/* Lens glass */}
          <circle className="dv-lens" cx="152" cy="170" r="18" fill="url(#dv-lens-grad)" stroke="rgba(59,130,246,0.4)" strokeWidth="1"/>
          {/* Lens shine */}
          <circle cx="152" cy="170" r="18" fill="url(#dv-lens-shine)"/>
          {/* Lens center */}
          <circle cx="152" cy="170" r="5" fill="rgba(59,130,246,0.6)" opacity="0.8"/>
          <circle cx="152" cy="170" r="2" fill="rgba(255,255,255,0.4)"/>
          {/* Catchlight */}
          <circle cx="144" cy="163" r="3" fill="rgba(255,255,255,0.2)"/>

          {/* IR LEDs */}
          <circle cx="131" cy="152" r="3" fill="rgba(37,99,235,0.5)" stroke="rgba(59,130,246,0.4)" strokeWidth="0.5"/>
          <circle cx="173" cy="152" r="3" fill="rgba(37,99,235,0.5)" stroke="rgba(59,130,246,0.4)" strokeWidth="0.5"/>
          <circle cx="131" cy="188" r="3" fill="rgba(37,99,235,0.5)" stroke="rgba(59,130,246,0.4)" strokeWidth="0.5"/>
          <circle cx="173" cy="188" r="3" fill="rgba(37,99,235,0.5)" stroke="rgba(59,130,246,0.4)" strokeWidth="0.5"/>

          {/* Status LED */}
          <circle className="dv-status-led" cx="205" cy="145" r="4" fill="#22c55e" opacity="0.9"/>
          <circle cx="205" cy="145" r="7" fill="rgba(34,197,94,0.15)"/>

          {/* Cable port */}
          <rect x="210" y="175" width="10" height="6" rx="2" fill="#080810" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5"/>

          {/* Brand strip */}
          <rect x="115" y="138" width="50" height="6" rx="2" fill="rgba(59,130,246,0.15)" stroke="rgba(59,130,246,0.2)" strokeWidth="0.5"/>
        </g>

        {/* HUD corner brackets */}
        <path d="M 50 50 L 50 70 M 50 50 L 70 50"   stroke="rgba(59,130,246,0.4)" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M 290 50 L 290 70 M 290 50 L 270 50" stroke="rgba(59,130,246,0.4)" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M 50 290 L 50 270 M 50 290 L 70 290"   stroke="rgba(59,130,246,0.4)" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M 290 290 L 290 270 M 290 290 L 270 290" stroke="rgba(59,130,246,0.4)" strokeWidth="1.5" strokeLinecap="round"/>

        {/* HUD labels */}
        <text x="55" y="46" fill="rgba(59,130,246,0.5)" fontSize="9" fontFamily="monospace" letterSpacing="1">CAM_01</text>
        <text x="186" y="295" fill="rgba(59,130,246,0.5)" fontSize="9" fontFamily="monospace" letterSpacing="1">YOLOv8 ACTIVE</text>

        {/* Crosshair */}
        <line x1="152" y1="160" x2="152" y2="155" stroke="rgba(59,130,246,0.3)" strokeWidth="0.5"/>
        <line x1="152" y1="180" x2="152" y2="185" stroke="rgba(59,130,246,0.3)" strokeWidth="0.5"/>
        <line x1="142" y1="170" x2="137" y2="170" stroke="rgba(59,130,246,0.3)" strokeWidth="0.5"/>
        <line x1="162" y1="170" x2="167" y2="170" stroke="rgba(59,130,246,0.3)" strokeWidth="0.5"/>
      </svg>
    </div>
  );
}

export default function Home() {
  const nav       = useNavigate();
  const user      = useAuthStore(s => s.user);
  const clearUser = useAuthStore(s => s.clearUser);

  const handleLogout = async () => {
    try { await logout(); } catch {}
    clearUser();
    toast.success("Logged out");
  };

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col" style={{ background: "#0a0a0f" }}>

      {/* Navbar */}
      <header className="flex items-center justify-between px-8 py-4 border-b border-white/5 z-10 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-accent flex items-center justify-center shadow-lg shadow-accent/40">
            <Eye size={18} className="text-white" />
          </div>
          <span className="text-white font-bold text-lg">
            DeepVision <span className="text-accent">AI</span>
          </span>
        </div>
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg">
                <User size={12} className="text-accent" />
                <span className="text-white text-xs font-medium">{user.split("@")[0]}</span>
              </div>
              <button
                onClick={() => nav("/dashboard")}
                className="flex items-center gap-2 px-4 py-2 bg-accent hover:bg-accent/80 text-white rounded-lg text-sm font-medium transition-all"
              >
                <LayoutDashboard size={14} /> Dashboard
              </button>
              <button
                onClick={handleLogout}
                className="px-3 py-2 bg-white/5 hover:bg-danger/10 border border-white/10 hover:border-danger/30 text-muted hover:text-danger rounded-lg transition-all"
              >
                <LogOut size={14} />
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-muted hover:text-white text-sm px-4 py-2 rounded-lg hover:bg-white/5 transition-colors"
              >
                Sign in
              </Link>
              <Link
                to="/register"
                className="flex items-center gap-2 px-4 py-2 bg-accent hover:bg-accent/80 text-white rounded-lg text-sm font-medium transition-all"
              >
                Get Started <ArrowRight size={14} />
              </Link>
            </>
          )}
        </div>
      </header>

      {/* Body */}
      <div className="flex-1 flex overflow-hidden">

        {/* Left CTA */}
        <div className="w-full md:w-1/2 flex flex-col justify-center px-10 md:px-16 z-10">
          <div className="flex items-center gap-2 bg-accent/10 border border-accent/20 rounded-full px-4 py-1.5 mb-6 w-fit">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-accent text-xs font-semibold tracking-widest uppercase">AI-Powered Surveillance</span>
          </div>

          <h1 className="text-5xl md:text-6xl xl:text-7xl font-extrabold text-white leading-tight mb-5">
            See Everything.<br />
            <span className="text-accent" style={{ textShadow: "0 0 60px rgba(59,130,246,0.5)" }}>
              Miss Nothing.
            </span>
          </h1>

          <p className="text-muted text-base md:text-lg max-w-md mb-8 leading-relaxed">
            DeepVision AI turns any camera into an intelligent detection system with real-time YOLOv8 inference and smart alerts.
          </p>

          <div className="flex flex-wrap gap-3 mb-10">
            <button
              onClick={() => nav(user ? "/cameras" : "/login")}
              className="flex items-center gap-2 px-6 py-3 bg-accent hover:bg-accent/80 text-white rounded-xl text-sm font-bold transition-all shadow-xl shadow-accent/30 hover:-translate-y-0.5"
            >
              <Camera size={18} /> {user ? "Manage Cameras" : "Add Camera"}
            </button>
            {user ? (
              <button
                onClick={() => nav("/dashboard")}
                className="flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-accent/40 text-white rounded-xl text-sm font-bold transition-all hover:-translate-y-0.5"
              >
                <LayoutDashboard size={18} /> Dashboard
              </button>
            ) : (
              <Link
                to="/register"
                className="flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-accent/40 text-white rounded-xl text-sm font-bold transition-all hover:-translate-y-0.5"
              >
                <ArrowRight size={18} /> Create Account
              </Link>
            )}
            <button
              onClick={() => nav(user ? "/stream" : "/login")}
              className="flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-accent/40 text-white rounded-xl text-sm font-bold transition-all hover:-translate-y-0.5"
            >
              <Video size={18} /> Live Stream
            </button>
          </div>

          <div className="flex gap-8">
            {[["16+", "Cameras"], ["60fps", "Detection"], ["24/7", "Monitoring"]].map(([v, l]) => (
              <div key={l}>
                <p className="text-white font-extrabold text-2xl">{v}</p>
                <p className="text-muted text-xs mt-0.5">{l}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right — animated CCTV illustration */}
        <div className="hidden md:flex w-1/2 h-full items-center justify-center relative">
          {/* Background glow orb */}
          <div
            className="absolute pointer-events-none"
            style={{
              width: 360,
              height: 360,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(59,130,246,0.10) 0%, transparent 70%)",
            }}
          />

          {/* Scanline overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.04) 2px, rgba(0,0,0,0.04) 4px)",
              opacity: 0.5,
            }}
          />

          {/* Camera */}
          <CCTVIllustration />

          {/* Live status bar */}
          <div
            className="absolute bottom-8 flex items-center gap-2 px-4 py-2 rounded-lg border"
            style={{
              background: "rgba(8,8,16,0.85)",
              borderColor: "rgba(59,130,246,0.2)",
              backdropFilter: "blur(8px)",
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full bg-green-400"
              style={{ animation: "dv-status 1.5s ease-in-out infinite" }}
            />
            <span className="text-xs font-medium" style={{ color: "rgba(255,255,255,0.5)", letterSpacing: "0.04em" }}>
              LIVE · <span className="text-accent">2 objects detected</span> · 60fps
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}