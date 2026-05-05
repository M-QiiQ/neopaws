import { Button } from "@/components/ui/button";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Navigate } from "@tanstack/react-router";
import { PawPrint, Star, Zap } from "lucide-react";

export default function LoginPage() {
  const { login, isLoggingIn, isInitializing, isAuthenticated } =
    useInternetIdentity();

  if (isAuthenticated) {
    return <Navigate to="/dashboard" />;
  }

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4 bg-background"
      data-ocid="login.page"
    >
      {/* Floating decorations */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        {[
          "star1",
          "paw2",
          "sparkle3",
          "star4",
          "dog5",
          "dragon6",
          "star7",
          "bow8",
        ].map((key, i) => (
          <span
            key={key}
            className="absolute text-2xl md:text-3xl opacity-30 animate-bounce"
            style={{
              left: `${10 + ((i * 13) % 85)}%`,
              top: `${8 + ((i * 17) % 80)}%`,
              animationDelay: `${i * 0.4}s`,
              animationDuration: `${2 + (i % 3)}s`,
            }}
          >
            {["⭐", "🐾", "✨", "🌟", "🐶", "🐉", "⭐", "🎀"][i]}
          </span>
        ))}
      </div>

      <div className="relative z-10 w-full max-w-md">
        <div className="bubble-card text-center space-y-6 border-4 border-primary/30 shadow-2xl">
          {/* Logo */}
          <div className="flex flex-col items-center gap-3">
            <div className="w-24 h-24 rounded-full flex items-center justify-center shadow-xl border-4 border-primary/20 bg-primary">
              <PawPrint className="w-12 h-12 text-white" />
            </div>
            <div>
              <h1 className="font-display font-black text-5xl tracking-tight">
                <span className="text-primary">Neo</span>
                <span className="text-secondary">Paws</span>
              </h1>
              <p className="text-muted-foreground font-body text-base mt-1">
                Your magical virtual pet world!
              </p>
            </div>
          </div>

          {/* Features */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: "🐾", label: "Adopt Pets" },
              { icon: "🎮", label: "Play Games" },
              { icon: "🎒", label: "Collect Items" },
            ].map((f) => (
              <div
                key={f.label}
                className="bg-muted/40 rounded-2xl p-3 flex flex-col items-center gap-1 border-2 border-border"
              >
                <span className="text-2xl">{f.icon}</span>
                <span className="font-display font-bold text-xs text-center">
                  {f.label}
                </span>
              </div>
            ))}
          </div>

          {/* Login button */}
          <Button
            onClick={() => login()}
            disabled={isLoggingIn || isInitializing}
            className="bubble-button w-full text-base bg-primary text-primary-foreground"
            data-ocid="login.submit_button"
          >
            {isLoggingIn ? (
              <span className="flex items-center gap-2">
                <span className="animate-spin">🐾</span> Logging in...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Zap className="w-5 h-5" /> Sign In with Internet Identity
              </span>
            )}
          </Button>

          <p className="text-xs text-muted-foreground">
            Secure, private login — no password needed
          </p>
        </div>

        <div className="flex justify-center gap-3 mt-4">
          {["s1", "s2", "s3", "s4", "s5"].map((id) => (
            <Star key={id} className="w-5 h-5 text-accent fill-accent" />
          ))}
        </div>
      </div>
    </div>
  );
}
