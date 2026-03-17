import { useState } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { Eye, Mail, KeyRound, ArrowRight, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { requestOTP, verifyOTP } from "../api/auth";
import { useAuthStore } from "../store/auth";

export default function Login() {
  const nav      = useNavigate();
  const location = useLocation();
  const from     = location.state?.from ?? "/dashboard";
  const setUser  = useAuthStore(s => s.setUser);
  const [step,    setStep]    = useState("email");
  const [email,   setEmail]   = useState("");
  const [otp,     setOtp]     = useState("");
  const [loading, setLoading] = useState(false);

  const handleRequestOTP = async () => {
    if (!email) return toast.error("Enter your email");
    setLoading(true);
    try {
      await requestOTP(email);
      toast.success("OTP sent to " + email);
      setStep("otp");
    } catch (e) {
      toast.error(e.response?.data?.detail ?? "Failed to send OTP");
    } finally { setLoading(false); }
  };

  const handleVerifyOTP = async () => {
    if (otp.length !== 6) return toast.error("Enter the 6-digit OTP");
    setLoading(true);
    try {
      const data = await verifyOTP(email, otp);
      setUser(data.email, data.token);
      toast.success("Welcome back to DeepVision AI");
      nav(from, { replace: true });
    } catch (e) {
      toast.error(e.response?.data?.detail ?? "Invalid OTP");
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center px-4">
      <div className="w-full max-w-md">

        <div className="flex items-center justify-center gap-3 mb-10">
          <div className="w-11 h-11 rounded-2xl bg-accent flex items-center justify-center shadow-lg shadow-accent/30">
            <Eye size={22} className="text-white" />
          </div>
          <span className="text-white font-bold text-2xl tracking-tight">
            DeepVision <span className="text-accent">AI</span>
          </span>
        </div>

        <div className="bg-card border border-border rounded-2xl p-8 shadow-2xl">
          <h2 className="text-white text-xl font-bold mb-1">
            {step === "email" ? "Welcome back" : "Check your email"}
          </h2>
          <p className="text-muted text-sm mb-8">
            {step === "email"
              ? "Sign in to your DeepVision AI account"
              : "We sent a 6-digit code to " + email}
          </p>

          {step === "email" ? (
            <div className="flex flex-col gap-4">
              <div>
                <label className="text-muted text-xs mb-1.5 block">Email address</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                  <input type="email" value={email}
                    onChange={e => setEmail(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && handleRequestOTP()}
                    placeholder="you@example.com"
                    className="w-full bg-surface border border-border rounded-xl pl-9 pr-4 py-3 text-white text-sm focus:outline-none focus:border-accent transition-colors" />
                </div>
              </div>
              <button onClick={handleRequestOTP} disabled={loading}
                className="flex items-center justify-center gap-2 w-full py-3 bg-accent hover:bg-accent/80 disabled:opacity-50 text-white rounded-xl text-sm font-semibold transition-all">
                {loading ? <Loader2 size={16} className="animate-spin" /> : <><span>Send OTP</span><ArrowRight size={16} /></>}
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              <div>
                <label className="text-muted text-xs mb-1.5 block">6-digit OTP</label>
                <div className="relative">
                  <KeyRound size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                  <input type="text" value={otp}
                    onChange={e => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                    onKeyDown={e => e.key === "Enter" && handleVerifyOTP()}
                    placeholder="123456"
                    className="w-full bg-surface border border-border rounded-xl pl-9 pr-4 py-3 text-white text-sm focus:outline-none focus:border-accent tracking-widest font-mono transition-colors" />
                </div>
              </div>
              <button onClick={handleVerifyOTP} disabled={loading}
                className="flex items-center justify-center gap-2 w-full py-3 bg-accent hover:bg-accent/80 disabled:opacity-50 text-white rounded-xl text-sm font-semibold transition-all">
                {loading ? <Loader2 size={16} className="animate-spin" /> : <><span>Verify & Sign In</span><ArrowRight size={16} /></>}
              </button>
              <button onClick={() => { setStep("email"); setOtp(""); }}
                className="text-muted hover:text-white text-xs text-center transition-colors">
                Use a different email
              </button>
            </div>
          )}
        </div>

        <p className="text-muted text-xs text-center mt-6">
          Don't have an account?{" "}
          <Link to="/register" className="text-accent hover:underline">Create one</Link>
        </p>
      </div>
    </div>
  );
}
