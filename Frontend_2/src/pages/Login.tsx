import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { playPageTransition } from "@/lib/transition";

const Login: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);
    setLoading(true);
    try {
      const user = await login({ username: id, password });
      // Navigate based on actual role from token
      // play a quick transition then navigate
      await playPageTransition("reveal");
      navigate(user.role === "admin" ? "/admin" : "/", { replace: true });
    } catch (error: any) {
      setErr(error?.message ?? "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6"
      style={{
        background:
          "linear-gradient(135deg,#050007 0%, #2b0533 45%, #3b0f5f 100%)",
      }}
    >
      <div className="relative w-full max-w-3xl">
        <div className="absolute -left-10 -top-10 w-48 h-48 rounded-full bg-[rgba(139,92,246,0.15)] opacity-40 filter blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute -right-8 -bottom-8 w-56 h-56 rounded-full bg-[rgba(88,24,69,0.12)] opacity-40 filter blur-3xl animate-blob animation-delay-4000"></div>

        {/* floating logos (decorative) */}
        <img
          src="/logo-pattern.svg"
          alt="logo"
          className="logo-float slow left-6 top-8 w-36"
        />
        <img
          src="/logo-pattern.svg"
          alt="logo"
          className="logo-float fast reverse right-6 top-20 w-28"
        />
        <img
          src="/logo-pattern.svg"
          alt="logo"
          className="logo-float slow left-24 bottom-16 w-44"
        />

        <div className="relative bg-[rgba(0,0,0,0.5)] backdrop-blur-md border border-primary/20 rounded-2xl p-8 md:p-12 shadow-xl">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-300 to-pink-500 rounded-lg flex items-center justify-center text-xl font-bold animate-pulse">
              AI
            </div>
            <div>
              <h1 className="text-2xl font-semibold text-white">
                Welcome back
              </h1>
              <p className="text-sm text-slate-200/80">
                Sign in with your role to continue
              </p>
            </div>
          </div>

          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="text-sm text-slate-200">Username</label>
              <input
                value={id}
                onChange={(e) => setId(e.target.value)}
                className="w-full mt-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-400"
                placeholder="Enter user id"
                required
              />
            </div>

            <div>
              <label className="text-sm text-slate-200">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full mt-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-sky-400"
                placeholder="Enter password"
                required
              />
            </div>

            {/* Login only requires username + password. Role is determined by the backend token. */}

            {err && <div className="text-rose-400 text-sm">{err}</div>}

            <div className="flex items-center justify-between gap-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 text-white font-medium px-4 py-2 rounded-lg shadow hover:scale-[1.01] transition-transform"
                style={{
                  background:
                    "linear-gradient(90deg, hsl(268 72% 46%), hsl(280 60% 40%))",
                }}
              >
                {loading ? "Signing in..." : "Sign in"}
              </button>
            </div>
          </form>
          <p className="mt-6 text-xs text-slate-300/80">
            Don't have an account?{" "}
            <button
              type="button"
              onClick={(e) => {
                // ripple effect at click position then navigate
                const ev = e as React.MouseEvent<HTMLButtonElement>;
                const x = ev.clientX;
                const y = ev.clientY;
                const ripple = document.createElement("div");
                ripple.className = "nav-ripple";
                ripple.style.left = `${x}px`;
                ripple.style.top = `${y}px`;
                document.body.appendChild(ripple);
                ripple.addEventListener("animationend", () => ripple.remove());
                setTimeout(() => navigate("/signup"), 260);
              }}
              className="text-sky-300 underline bg-transparent border-0 p-0 cursor-pointer"
            >
              Sign up
            </button>
            . Demo: if backend is not available, login will fail — use the
            Signup page to create a user on the local backend.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
