import { Link, Navigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { MobileShell } from "@/components/MobileShell";
import { BrandLogo } from "@/components/BrandLogo";
import { APP_VERSION } from "@/lib/constants";
import { useAuth } from "@/context/AuthContext";

export default function Splash() {
  const { user, loading } = useAuth();
  if (!loading && user) return <Navigate to="/home" replace />;

  return (
    <MobileShell>
      <div className="flex-1 flex flex-col items-center justify-between px-6 py-12">
        <div className="flex-1 flex flex-col items-center justify-center gap-6 text-center">
          <BrandLogo size="lg" className="flex-col gap-4" />
          <div className="space-y-2 max-w-xs">
            <h1 className="text-2xl font-bold text-foreground">
              Conectá con profesionales de tu zona
            </h1>
            <p className="text-muted-foreground text-base">
              Pintores, electricistas, profesores y mucho más, a un toque de distancia.
            </p>
          </div>
        </div>

        <div className="w-full space-y-3">
          <Button asChild size="lg" className="w-full h-12 text-base rounded-xl">
            <Link to="/login">Iniciar sesión</Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="w-full h-12 text-base rounded-xl border-primary text-primary hover:bg-primary-soft"
          >
            <Link to="/registro">Crear cuenta</Link>
          </Button>
          <p className="text-center text-xs text-muted-foreground pt-2">{APP_VERSION}</p>
        </div>
      </div>
    </MobileShell>
  );
}
