import { Navigate, useNavigate } from "react-router-dom";
import { LogOut, Crown, MapPin } from "lucide-react";
import { MobileShell } from "@/components/MobileShell";
import { BottomNav } from "@/components/BottomNav";
import { CategoryCard } from "@/components/CategoryCard";
import { useAuth } from "@/context/AuthContext";
import { CATEGORIES } from "@/data/mockCategories";
import { APP_VERSION } from "@/lib/constants";
import { toast } from "sonner";
import { useRequests } from "@/context/RequestsContext";

export default function Home() {
  const { user, loading, logout } = useAuth();
  const { requests } = useRequests();
  const navigate = useNavigate();

  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;

  const initial = user.name.trim().charAt(0).toUpperCase();
  const isPro = user.role === "profesional";
  const tradeName = CATEGORIES.find((c) => c.id === user.trade)?.name;

  const handleLogout = () => {
    logout();
    toast("Sesión cerrada");
    navigate("/", { replace: true });
  };

  return (
    <MobileShell withBottomNav>
      {/* Header */}
      <header
        className="px-6 pt-8 pb-6 text-primary-foreground rounded-b-3xl"
        style={{ background: "var(--gradient-brand)" }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-full bg-white/20 backdrop-blur flex items-center justify-center font-bold text-lg">
              {initial}
            </div>
            <div>
              <p className="text-xs opacity-90">Hola,</p>
              <p className="font-semibold leading-tight">{user.name}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="h-10 w-10 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors"
            aria-label="Cerrar sesión"
          >
            <LogOut className="h-5 w-5" />
          </button>
        </div>

        {isPro && (
          <div className="mt-5 rounded-2xl bg-white/15 backdrop-blur p-3 flex items-center gap-3 text-sm">
            {user.premium ? (
              <Crown className="h-5 w-5 shrink-0" />
            ) : (
              <MapPin className="h-5 w-5 shrink-0" />
            )}
            <div className="flex-1">
              <p className="font-semibold capitalize">
                {tradeName ?? "Profesional"} {user.premium && "· Premium"}
              </p>
              <p className="text-xs opacity-90">
                Radio de atención: {user.serviceRadiusKm ?? 0} km
              </p>
            </div>
          </div>
        )}
      </header>

      {/* Body */}
      <main className="flex-1 px-6 py-6">
        {!isPro ? (
          <>
            <h2 className="text-xl font-bold mb-1">¿Qué necesitás hoy?</h2>
            <p className="text-muted-foreground text-sm mb-5">
              Elegí una categoría para empezar.
            </p>

            <div className="grid grid-cols-2 gap-3">
              {CATEGORIES.map((cat) => (
                <CategoryCard
                  key={cat.id}
                  category={cat}
                  onClick={() => navigate(`/solicitar/${cat.id}`)}
                />
              ))}
            </div>
          </>
        ) : (
          <>
            <h2 className="text-xl font-bold mb-1">Tu actividad</h2>
            <p className="text-muted-foreground text-sm mb-5">
              Gestioná tus trabajos y solicitudes.
            </p>

            <div className="space-y-3">
              <ProTile
                title="Mi bandeja"
                subtitle={`${requests.filter((r) => r.category === user.trade).length} solicitudes en tu oficio`}
                onClick={() => navigate("/bandeja")}
              />
              <ProTile
                title="Mi perfil profesional"
                subtitle="Editá tus datos y oficio"
                onClick={() => toast("Próximamente", { description: "Edición de perfil en próximas versiones." })}
              />
            </div>
          </>
        )}

        <p className="text-center text-[11px] text-muted-foreground mt-8">{APP_VERSION}</p>
      </main>

      <BottomNav active="home" />
    </MobileShell>
  );
}

function ProTile({ title, subtitle, onClick }: { title: string; subtitle: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full text-left rounded-2xl bg-card border border-border p-4 shadow-card hover:border-primary hover:shadow-soft transition-all"
    >
      <p className="font-semibold text-foreground">{title}</p>
      <p className="text-sm text-muted-foreground mt-0.5">{subtitle}</p>
    </button>
  );
}
