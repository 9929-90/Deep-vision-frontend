import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Eye, Mail, KeyRound, User, ArrowRight, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { requestOTP, verifyOTP } from "../api/auth";
import { useAuthStore } from "../store/auth";

export default function Register() {
  const nav     = useNavigate();
  const setUser = useAuthStore(s => s.setUser);
  const [step,    setStep]    = useState("details");
  const [name,    setName]    = useState("");
  const [email,   setEmail]   = useState("");
  const [otp,     setOtp]     = useState("");
  const [loading, setLoading] = useState(false);

  const handleSendOTP = async () => {
    if (!name.trim())  return toast.error("Enter your name");
    if (!email.trim()) return toast.error("Enter your email");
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
      toast.success("Account created! Welcome to DeepVision AI");
      nav("/dashboard");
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

          {/* Step indicator */}
          <div className="flex items-center gap-2 mb-6">
            {["details", "otp"].map((s, i) => (
              <div key={s} className="flex items-center gap-2">
                <div className={"w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-colors " +
                  (step === s || (s === "details" && step === "otp")
                    ? "bg-accent text-white"
                    : "bg-surface text-muted border border-border")}>
                  {i + 1}
                </div>
                {i === 0 && <div className={"h-px w-8 transition-colors " + (step === "otp" ? "bg-accent" : "bg-border")} />}
              </div>
            ))}
            <span className="text-muted text-xs ml-1">
              {step === "details" ? "Your details" : "Verify email"}
            </span>
          </div>

          <h2 className="text-white text-xl font-bold mb-1">
            {step === "details" ? "Create account" : "Verify your email"}
          </h2>
          <p className="text-muted text-sm mb-8">
            {step === "details"
              ? "Join DeepVision AI to start monitoring"
              : "We sent a 6-digit code to " + email}
          </p>

          {step === "details" ? (
            <div className="flex flex-col gap-4">
              <div>
                <label className="text-muted text-xs mb-1.5 block">Full name</label>
                <div className="relative">
                  <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                  <input type="text" value={name}
                    onChange={e => setName(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && handleSendOTP()}
                    placeholder="John Doe"
                    className="w-full bg-surface border border-border rounded-xl pl-9 pr-4 py-3 text-white text-sm focus:outline-none focus:border-accent transition-colors" />
                </div>
              </div>
              <div>
                <label className="text-muted text-xs mb-1.5 block">Email address</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                  <input type="email" value={email}
                    onChange={e => setEmail(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && handleSendOTP()}
                    placeholder="you@example.com"
                    className="w-full bg-surface border border-border rounded-xl pl-9 pr-4 py-3 text-white text-sm focus:outline-none focus:border-accent transition-colors" />
                </div>
              </div>
              <button onClick={handleSendOTP} disabled={loading}
                className="flex items-center justify-center gap-2 w-full py-3 bg-accent hover:bg-accent/80 disabled:opacity-50 text-white rounded-xl text-sm font-semibold transition-all mt-2">
                {loading
                  ? <Loader2 size={16} className="animate-spin" />
                  : <><span>Send Verification OTP</span><ArrowRight size={16} /></>}
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              <div className="bg-surface border border-border rounded-xl px-4 py-3 flex items-center gap-3">
                <User size={16} className="text-muted shrink-0" />
                <div>
                  <p className="text-white text-sm font-medium">{name}</p>
                  <p className="text-muted text-xs">{email}</p>
                </div>
              </div>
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
                {loading
                  ? <Loader2 size={16} className="animate-spin" />
                  : <><span>Verify & Create Account</span><ArrowRight size={16} /></>}
              </button>
              <button onClick={() => { setStep("details"); setOtp(""); }}
                className="text-muted hover:text-white text-xs text-center transition-colors">
                Go back and edit details
              </button>
            </div>
          )}
        </div>

        <p className="text-muted text-xs text-center mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-accent hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
