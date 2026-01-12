import { Link, useLocation, useNavigate } from "react-router-dom";
import { Bot, LayoutDashboard, LogOut, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useApp } from "@/context/AppContext";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import { useEffect, useState } from "react";
import { playPageTransition } from "@/lib/transition";

export function Header() {
  const { isAdmin } = useApp();
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [dark, setDark] = useState<boolean>(() =>
    document.documentElement.classList.contains("dark")
  );

  useEffect(() => {
    const stored = window.localStorage.getItem("theme");
    if (stored === "dark") {
      document.documentElement.classList.add("dark");
      setDark(true);
    } else if (stored === "light") {
      document.documentElement.classList.remove("dark");
      setDark(false);
    }
  }, []);

  function toggleTheme() {
    const next = !dark;
    setDark(next);

    // create a short fullscreen flash to accent the theme swap
    const flash = document.createElement("div");
    flash.className = "theme-flash";
    document.body.appendChild(flash);

    if (next) {
      document.documentElement.classList.add("dark");
      window.localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      window.localStorage.setItem("theme", "light");
    }

    // remove the flash after the animation completes (safe fallback via timeout)
    flash.addEventListener("animationend", () => flash.remove());
    setTimeout(() => {
      if (document.body.contains(flash)) flash.remove();
    }, 800);
  }
  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-lg">
      <div className="container flex h-16 items-center justify-between">
        <Link
          to="/"
          onClick={async (e) => {
            // Logout on logo click and play a page transition before navigating
            e.preventDefault();
            try {
              await playPageTransition("reveal");
            } catch {}
            try {
              logout();
            } catch {}
            navigate("/login");
          }}
          className="flex items-center gap-2 transition-opacity hover:opacity-80"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg gradient-primary">
            <Bot className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden sm:block h-1 w-8 rounded bg-primary/90" />
            <span className="font-heading text-xl font-bold text-gradient">
              AI ToolHub
            </span>
          </div>
        </Link>

        <nav className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="gap-2"
            onClick={async () => {
              try {
                await playPageTransition("zoom");
              } catch {}
              try {
                logout();
              } catch {}
              navigate("/login");
            }}
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">Logout</span>
          </Button>

          {isAdmin && (
            <Link to="/admin">
              <Button
                variant={location.pathname === "/admin" ? "secondary" : "ghost"}
                size="sm"
                className="gap-2"
              >
                <LayoutDashboard className="h-4 w-4" />
                <span className="hidden sm:inline">Admin</span>
              </Button>
            </Link>
          )}

          <div className="flex items-center gap-2">
            <Button
              variant={isAdmin ? "default" : "outline"}
              size="sm"
              className={cn("ml-2", isAdmin && "gradient-primary")}
            >
              {isAdmin ? "Admin Mode" : "User Mode"}
            </Button>

            <Button
              variant="ghost"
              size="sm"
              onClick={toggleTheme}
              className="ml-2"
            >
              {dark ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
