import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MobileShell } from "@/components/MobileShell";
import { BrandLogo } from "@/components/BrandLogo";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";

export default function Login() {
  const { user, loading, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!loading && user) return <Navigate to="/home" replace />;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!email || !password) {
      setError("Completá email y contraseña");
      return;
    }
    const result = login(email.trim(), password);
    if (!result.ok) {
      setError(result.error ?? "No se pudo iniciar sesión");
      return;
    }
    toast.success("Sesión iniciada");
    navigate("/home", { replace: true });
  };

  return (
    <MobileShell>
      <div className="px-6 pt-6">
        <button
          onClick={() => navigate("/")}
          className="text-muted-foreground flex items-center gap-1 text-sm mb-6"
          aria-label="Volver"
        >
          <ArrowLeft className="h-4 w-4" /> Volver
        </button>
        <BrandLogo size="sm" />
      </div>

      <div className="flex-1 px-6 pt-8 pb-10 flex flex-col">
        <h1 className="text-2xl font-bold mb-1">Bienvenido de nuevo</h1>
        <p className="text-muted-foreground mb-8">Ingresá a tu cuenta para continuar.</p>

        <form onSubmit={handleSubmit} className="space-y-4 flex-1 flex flex-col">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="tucorreo@ejemplo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-12 rounded-xl"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Contraseña</Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-12 rounded-xl pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-1"
                aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {error && (
            <p className="text-sm text-destructive bg-destructive/10 rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          <div className="rounded-xl bg-primary-soft text-foreground/80 text-xs p-3 leading-relaxed">
            <p className="font-semibold text-primary mb-1">Usuarios de prueba</p>
            <p>cliente@publicate.app / 123456</p>
            <p>pro@publicate.app / 123456</p>
            <p>premium@publicate.app / 123456</p>
          </div>

          <div className="mt-auto space-y-4 pt-4">
            <Button type="submit" size="lg" className="w-full h-12 text-base rounded-xl">
              Iniciar sesión
            </Button>
            <p className="text-center text-sm text-muted-foreground">
              ¿No tenés cuenta?{" "}
              <Link to="/registro" className="text-primary font-semibold">
                Registrate
              </Link>
            </p>
          </div>
        </form>
      </div>
    </MobileShell>
  );
}
