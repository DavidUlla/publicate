import { useMemo, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { z } from "zod";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { CalendarIcon, CheckCircle2 } from "lucide-react";
import { MobileShell } from "@/components/MobileShell";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import { useRequests } from "@/context/RequestsContext";
import { CATEGORIES } from "@/data/mockCategories";
import type { RequestUrgency } from "@/data/mockRequests";
import { toast } from "sonner";

const today = new Date();
today.setHours(0, 0, 0, 0);

const schema = z.object({
  title: z.string().trim().min(4, "Mínimo 4 caracteres").max(60, "Máximo 60 caracteres"),
  description: z.string().trim().min(10, "Mínimo 10 caracteres").max(500, "Máximo 500 caracteres"),
  location: z.string().trim().min(3, "Mínimo 3 caracteres").max(80, "Máximo 80 caracteres"),
  date: z.date({ required_error: "Elegí una fecha" }).refine((d) => d >= today, "No puede ser anterior a hoy"),
  urgency: z.enum(["baja", "media", "alta"], { required_error: "Elegí una urgencia" }),
});

type FormState = {
  title: string;
  description: string;
  location: string;
  date?: Date;
  urgency?: RequestUrgency;
};

const STEPS = ["Detalles", "Ubicación", "Fecha y urgencia", "Confirmación"] as const;

export default function CreateRequest() {
  const { categoria } = useParams<{ categoria: string }>();
  const { user, loading } = useAuth();
  const { createRequest } = useRequests();
  const navigate = useNavigate();

  const category = useMemo(() => CATEGORIES.find((c) => c.id === categoria), [categoria]);

  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormState>({ title: "", description: "", location: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== "cliente") return <Navigate to="/home" replace />;
  if (!category) return <Navigate to="/home" replace />;

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: "" }));
  };

  const validateStep = (): boolean => {
    const stepFields: Record<number, (keyof FormState)[]> = {
      0: ["title", "description"],
      1: ["location"],
      2: ["date", "urgency"],
    };
    const fields = stepFields[step] ?? [];
    const mask = fields.reduce<Record<string, true>>((acc, f) => ({ ...acc, [f]: true }), {});
    const partial: Record<string, unknown> = {};
    fields.forEach((f) => (partial[f] = form[f]));
    const result = (schema.pick(mask as { [k in keyof typeof schema.shape]?: true })).safeParse(partial);
    if (!result.success) {
      const errs: Record<string, string> = {};
      result.error.errors.forEach((er) => {
        const k = er.path[0] as string;
        if (!errs[k]) errs[k] = er.message;
      });
      setErrors(errs);
      return false;
    }
    setErrors({});
    return true;
  };

  const next = () => {
    if (step < 3) {
      if (!validateStep()) return;
      setStep((s) => s + 1);
    }
  };
  const back = () => (step > 0 ? setStep((s) => s - 1) : navigate(-1));

  const submit = () => {
    const result = schema.safeParse(form);
    if (!result.success) {
      toast.error("Revisá los datos del formulario");
      setStep(0);
      return;
    }
    const created = createRequest({
      category: category.id,
      title: result.data.title,
      description: result.data.description,
      location: result.data.location,
      date: format(result.data.date, "yyyy-MM-dd"),
      urgency: result.data.urgency,
      clientName: user.name,
    });
    setSubmittedId(created.id);
    toast.success("Solicitud publicada");
  };

  if (submittedId) {
    return (
      <MobileShell>
        <PageHeader title="Solicitud enviada" onBack={() => navigate("/home", { replace: true })} />
        <main className="flex-1 px-6 py-10 flex flex-col items-center text-center">
          <div className="h-20 w-20 rounded-full bg-success/10 flex items-center justify-center mb-5">
            <CheckCircle2 className="h-12 w-12 text-success" />
          </div>
          <h2 className="text-xl font-bold mb-2">¡Listo, {user.name.split(" ")[0]}!</h2>
          <p className="text-sm text-muted-foreground mb-8 max-w-xs">
            Tu solicitud de <span className="font-medium text-foreground">{category.name.toLowerCase()}</span> ya está disponible para los profesionales de tu zona.
          </p>
          <div className="w-full space-y-2">
            <Button className="w-full" onClick={() => navigate(`/solicitud/${submittedId}`)}>
              Ver solicitud
            </Button>
            <Button variant="outline" className="w-full" onClick={() => navigate("/home", { replace: true })}>
              Volver al inicio
            </Button>
          </div>
        </main>
      </MobileShell>
    );
  }

  const progress = ((step + 1) / STEPS.length) * 100;
  const Icon = category.icon;

  return (
    <MobileShell>
      <PageHeader title={`Solicitar ${category.name.toLowerCase()}`} subtitle={`Paso ${step + 1} de ${STEPS.length} · ${STEPS[step]}`} onBack={back} />

      <div className="px-6 pt-4">
        <Progress value={progress} className="h-1.5" />
      </div>

      <main className="flex-1 px-6 py-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="h-12 w-12 rounded-xl bg-primary-soft flex items-center justify-center text-primary">
            <Icon className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Categoría</p>
            <p className="font-semibold">{category.name}</p>
          </div>
        </div>

        {step === 0 && (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="title">Título</Label>
              <Input id="title" placeholder="Ej: Cambiar luminaria de cocina" value={form.title} onChange={(e) => update("title", e.target.value)} maxLength={60} />
              {errors.title && <p className="text-xs text-destructive">{errors.title}</p>}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="description">Descripción</Label>
              <Textarea id="description" placeholder="Contá qué necesitás con detalle…" rows={5} value={form.description} onChange={(e) => update("description", e.target.value)} maxLength={500} />
              <p className="text-[11px] text-muted-foreground text-right">{form.description.length}/500</p>
              {errors.description && <p className="text-xs text-destructive">{errors.description}</p>}
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="location">Ubicación</Label>
              <Input id="location" placeholder="Barrio, ciudad" value={form.location} onChange={(e) => update("location", e.target.value)} maxLength={80} />
              {errors.location && <p className="text-xs text-destructive">{errors.location}</p>}
              <p className="text-xs text-muted-foreground">Compartí tu zona aproximada. No se muestra dirección exacta.</p>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <div className="space-y-1.5">
              <Label>Fecha tentativa</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className={cn("w-full justify-start text-left font-normal", !form.date && "text-muted-foreground")}>
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {form.date ? format(form.date, "PPP", { locale: es }) : "Elegí una fecha"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar mode="single" selected={form.date} onSelect={(d) => update("date", d ?? undefined)} disabled={(d) => d < today} initialFocus className={cn("p-3 pointer-events-auto")} />
                </PopoverContent>
              </Popover>
              {errors.date && <p className="text-xs text-destructive">{errors.date}</p>}
            </div>

            <div className="space-y-2">
              <Label>Urgencia</Label>
              <RadioGroup value={form.urgency} onValueChange={(v) => update("urgency", v as RequestUrgency)} className="grid grid-cols-3 gap-2">
                {(["baja", "media", "alta"] as RequestUrgency[]).map((u) => (
                  <label key={u} className={cn("border rounded-xl p-3 text-center text-sm capitalize cursor-pointer transition-colors", form.urgency === u ? "border-primary bg-primary-soft text-primary font-semibold" : "border-border hover:border-primary/50")}>
                    <RadioGroupItem value={u} className="sr-only" />
                    {u}
                  </label>
                ))}
              </RadioGroup>
              {errors.urgency && <p className="text-xs text-destructive">{errors.urgency}</p>}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-3">
            <h2 className="font-semibold">Revisá tu solicitud</h2>
            <SummaryRow label="Categoría" value={category.name} />
            <SummaryRow label="Título" value={form.title} />
            <SummaryRow label="Descripción" value={form.description} />
            <SummaryRow label="Ubicación" value={form.location} />
            <SummaryRow label="Fecha" value={form.date ? format(form.date, "PPP", { locale: es }) : "—"} />
            <SummaryRow label="Urgencia" value={form.urgency ?? "—"} capitalize />
          </div>
        )}
      </main>

      <div className="sticky bottom-0 bg-background border-t border-border px-6 py-4 flex gap-3">
        <Button variant="outline" className="flex-1" onClick={back}>
          {step === 0 ? "Cancelar" : "Atrás"}
        </Button>
        {step < 3 ? (
          <Button className="flex-1" onClick={next}>Continuar</Button>
        ) : (
          <Button className="flex-1" onClick={submit}>Publicar</Button>
        )}
      </div>
    </MobileShell>
  );
}

function SummaryRow({ label, value, capitalize }: { label: string; value: string; capitalize?: boolean }) {
  return (
    <div className="rounded-xl border border-border bg-card p-3">
      <p className="text-[11px] uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className={cn("text-sm text-foreground mt-0.5 break-words", capitalize && "capitalize")}>{value || "—"}</p>
    </div>
  );
}
