import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { playPageTransition } from "@/lib/transition";

const Signup: React.FC = () => {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"admin" | "user">("user");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);
    setLoading(true);
    try {
      await signup({ username, password, role });
      // transition to the next page for a nicer UX
      await playPageTransition("zoom");
      navigate(role === "admin" ? "/admin" : "/", { replace: true });
    } catch (error: any) {
      setErr(error?.message ?? "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 signup-hero-dark">
      <div className="relative w-full max-w-3xl">
        {/* floating logos (decorative) */}
        <img
          src="/logo-pattern.svg"
          alt="logo"
          className="logo-float slow left-8 top-12 w-40"
        />
        <img
          src="/logo-pattern.svg"
          alt="logo"
          className="logo-float fast right-10 top-24 w-28 reverse"
        />
        <img
          src="/logo-pattern.svg"
          alt="logo"
          className="logo-float slow left-20 bottom-20 w-48"
        />

        <div className="relative bg-[rgba(0,0,0,0.65)] backdrop-blur-sm border border-white/20 rounded-2xl p-8 md:p-12 shadow-xl text-white">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-300 to-pink-500 rounded-lg flex items-center justify-center text-xl font-bold">
              AI
            </div>
            <div>
              <h1 className="text-2xl font-semibold text-card-foreground">
                Create an account
              </h1>
              <p className="text-sm text-muted-foreground">
                Sign up with a role to continue
              </p>
            </div>
          </div>

          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="text-sm text-card-foreground">Username</label>
              <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full mt-2 px-4 py-2 rounded-lg bg-[rgba(255,255,255,0.04)] border border-white/20 text-white placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-[hsl(270,60%,60%)]"
                placeholder="Enter username"
                required
              />
            </div>

            <div>
              <label className="text-sm text-card-foreground">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full mt-2 px-4 py-2 rounded-lg bg-[rgba(255,255,255,0.04)] border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-[hsl(270,60%,60%)]"
                placeholder="Enter password"
                required
              />
            </div>

            <div>
              <label className="text-sm text-card-foreground">Role</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as "admin" | "user")}
                className="w-full mt-2 px-4 py-2 rounded-lg bg-[rgba(255,255,255,0.04)] border border-white/20 text-white focus:outline-none"
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            {err && <div className="text-rose-400 text-sm">{err}</div>}

            <div className="flex items-center justify-between gap-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 text-white font-medium px-4 py-2 rounded-lg shadow hover:scale-[1.01] transition-transform"
                style={{
                  background:
                    "linear-gradient(90deg, hsl(270 60% 60%), hsl(280 60% 50%))",
                }}
              >
                {loading ? "Signing up..." : "Sign up"}
              </button>
            </div>
          </form>
          <p className="mt-6 text-xs text-gray-600">
            Demo: This will create a user in the backend database used by the
            local FastAPI server.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
