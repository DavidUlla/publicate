import { Navigate, useNavigate, useParams } from "react-router-dom";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { MapPin, Calendar, User as UserIcon, Tag } from "lucide-react";
import { MobileShell } from "@/components/MobileShell";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/context/AuthContext";
import { useRequests } from "@/context/RequestsContext";
import { CATEGORIES } from "@/data/mockCategories";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import type { RequestUrgency } from "@/data/mockRequests";

const urgencyStyle: Record<RequestUrgency, string> = {
  baja: "bg-muted text-muted-foreground",
  media: "bg-primary-soft text-primary",
  alta: "bg-destructive/10 text-destructive",
};

export default function RequestDetail() {
  const { id } = useParams<{ id: string }>();
  const { user, loading } = useAuth();
  const { getById, updateStatus } = useRequests();
  const navigate = useNavigate();

  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;

  const req = id ? getById(id) : undefined;
  if (!req) return <Navigate to="/home" replace />;

  const category = CATEGORIES.find((c) => c.id === req.category);
  const isPro = user.role === "profesional";

  const handleAccept = () => {
    updateStatus(req.id, "aceptada");
    toast.success("Solicitud aceptada", { description: "El cliente recibirá tus datos de contacto." });
  };
  const handleReject = () => {
    updateStatus(req.id, "rechazada");
    toast("Solicitud rechazada");
  };

  return (
    <MobileShell>
      <PageHeader title="Detalle de la solicitud" subtitle={category?.name} />

      <main className="flex-1 px-5 py-5 space-y-5">
        <div>
          <div className="flex items-start justify-between gap-3">
            <h2 className="text-xl font-bold leading-tight">{req.title}</h2>
            <span className={cn("text-[10px] uppercase font-bold tracking-wide px-2 py-1 rounded-full shrink-0", urgencyStyle[req.urgency])}>{req.urgency}</span>
          </div>
          {req.status !== "pendiente" && (
            <Badge variant="secondary" className="mt-2 capitalize">{req.status}</Badge>
          )}
        </div>

        <p className="text-sm text-foreground leading-relaxed whitespace-pre-line">{req.description}</p>

        <div className="space-y-2">
          <InfoRow icon={Tag} label="Categoría" value={category?.name ?? req.category} />
          <InfoRow icon={MapPin} label="Ubicación" value={req.location} />
          <InfoRow icon={Calendar} label="Fecha tentativa" value={format(new Date(req.date), "PPP", { locale: es })} />
          <InfoRow icon={UserIcon} label="Cliente" value={req.clientName} />
        </div>

        {isPro && req.status === "pendiente" && (
          <div className="rounded-2xl bg-primary-soft p-4 text-sm text-foreground">
            Si aceptás, te pondremos en contacto con el cliente para coordinar.
          </div>
        )}
      </main>

      <div className="sticky bottom-0 bg-background border-t border-border px-5 py-4">
        {isPro && req.status === "pendiente" ? (
          <div className="flex gap-3">
            <Button variant="outline" className="flex-1" onClick={handleReject}>Rechazar</Button>
            <Button className="flex-1" onClick={handleAccept}>Aceptar</Button>
          </div>
        ) : (
          <Button variant="outline" className="w-full" onClick={() => navigate(isPro ? "/bandeja" : "/home")}>
            {isPro ? "Volver a la bandeja" : "Volver al inicio"}
          </Button>
        )}
      </div>
    </MobileShell>
  );
}

function InfoRow({ icon: Icon, label, value }: { icon: typeof MapPin; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-3">
      <div className="h-8 w-8 rounded-lg bg-primary-soft text-primary flex items-center justify-center shrink-0">
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0">
        <p className="text-[11px] uppercase tracking-wide text-muted-foreground">{label}</p>
        <p className="text-sm text-foreground break-words">{value}</p>
      </div>
    </div>
  );
}
