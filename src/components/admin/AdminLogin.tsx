import { useState } from "react";
import { Lock, KeyRound, Eye, EyeOff, ShieldCheck, ArrowRight, Sparkles } from "lucide-react";

interface AdminLoginProps {
  onLogin: (passcode: string, remember: boolean) => boolean;
}

export function AdminLogin({ onLogin }: AdminLoginProps) {
  const [passcode, setPasscode] = useState("");
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!passcode.trim()) return;
    setLoading(true);
    setError(false);

    setTimeout(() => {
      const success = onLogin(passcode, remember);
      if (!success) {
        setError(true);
      }
      setLoading(false);
    }, 400);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-midnight p-4">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-96 rounded-full bg-gold/10 blur-[120px] pointer-events-none" />

      <div className="relative w-full max-w-md rounded-3xl border border-gold/30 bg-midnight/90 p-8 shadow-2xl backdrop-blur-xl space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-gold to-amber-600 text-midnight shadow-lg shadow-gold/25">
            <Lock className="size-7" />
          </div>
          <h1 className="font-serif text-2xl font-bold text-ivory tracking-wide">Admin Portal</h1>
          <p className="text-xs text-gold/80 font-sans">
            Rakhi CMS Management Panel
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gold/90 mb-1.5">
              Admin Security Passcode
            </label>
            <div className="relative">
              <KeyRound className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-gold/60" />
              <input
                type={showPassword ? "text" : "password"}
                required
                value={passcode}
                onChange={(e) => {
                  setPasscode(e.target.value);
                  setError(false);
                }}
                placeholder="Enter admin passcode (rakhi2024)..."
                className="w-full rounded-xl border border-gold/30 bg-black/60 pl-10 pr-10 py-3 text-sm text-ivory placeholder-ivory/30 outline-none focus:border-gold focus:ring-1 focus:ring-gold/50"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ivory/50 hover:text-ivory"
              >
                {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
          </div>

          {/* Remember Checkbox */}
          <div className="flex items-center justify-between text-xs">
            <label className="flex items-center gap-2 cursor-pointer text-ivory/70">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="rounded border-gold/30 bg-black/50 text-gold focus:ring-0"
              />
              <span>Remember this session</span>
            </label>
            <span className="text-[11px] text-gold/60">Passcode: rakhi2024</span>
          </div>

          {/* Error Message */}
          {error && (
            <div className="rounded-xl border border-rose-500/40 bg-rose-950/40 p-3 text-center text-xs font-medium text-rose-300">
              Invalid admin passcode. Please try again.
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold to-amber-600 py-3 text-sm font-semibold text-midnight shadow-lg shadow-gold/20 hover:brightness-110 disabled:opacity-50 transition-all"
          >
            <span>{loading ? "Authenticating..." : "Access CMS Admin"}</span>
            <ArrowRight className="size-4" />
          </button>
        </form>

        {/* Security Footer Note */}
        <div className="flex items-center justify-center gap-2 pt-2 border-t border-white/10 text-[11px] text-ivory/50">
          <ShieldCheck className="size-3.5 text-emerald-400" />
          <span>Protected CMS Area • Firebase Realtime DB Connected</span>
        </div>
      </div>
    </div>
  );
}
