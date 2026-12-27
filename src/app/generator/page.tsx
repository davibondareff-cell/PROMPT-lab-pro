"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

type Mode = "imagen" | "video" | "animacion" | "cinematica";
const defaults: Record<Mode, string> = {
  imagen: "Composición visual de alta calidad, iluminación coherente, materiales detallados, enfoque claro y profundidad espacial.",
  video: "Movimiento temporal consistente, continuidad de escena, acciones físicamente plausibles y ausencia de saltos entre fotogramas.",
  animacion: "Conservar identidad, rostro, vestuario, proporciones y silueta del personaje en toda la secuencia; movimiento expresivo y natural.",
  cinematica: "Dirección cinematográfica con puesta en escena, progresión dramática, encuadres intencionales, movimientos de cámara fluidos e iluminación narrativa."
};
const models = ["Universal", "Gemini / Imagen", "FLUX", "Midjourney", "Runway", "Kling", "Wan", "LTX Video"];
function buildPrompt(mode: Mode, idea: string, model: string, style: string, camera: string, constraints: string) {
  const lines = [
    `OBJETIVO (${mode.toUpperCase()}): ${idea.trim()}`,
    `DIRECCIÓN CREATIVA: ${style.trim() || "Estética profesional y coherente con el concepto."}`,
    `REQUISITOS DE CALIDAD: ${defaults[mode]}`,
    mode !== "imagen" ? `CÁMARA Y TIEMPO: ${camera.trim() || "Plano de establecimiento, transición suave al sujeto y cierre con composición clara. Movimiento continuo, sin cortes involuntarios."}` : `ENCUADRE: ${camera.trim() || "Composición equilibrada, sujeto legible, profundidad de campo controlada."}`,
    `RESTRICCIONES: ${constraints.trim() || "Evitar deformaciones, artefactos, texto accidental, elementos extra y cambios de identidad o vestuario."}`,
    `ADAPTACIÓN: ${model === "Universal" ? "Prompt descriptivo portable; ajustar parámetros técnicos en el generador de destino." : `Destino previsto: ${model}. Revisar sintaxis y límites propios del servicio antes de generar.`}`,
    "CRITERIO DE ÉXITO: El resultado debe representar la intención del usuario, mantener coherencia visual y respetar todas las restricciones."
  ];
  return lines.join("\n\n");
}
export default function GeneratorPage() {
  const [mode, setMode] = useState<Mode>("animacion");
  const [model, setModel] = useState("Universal");
  const [idea, setIdea] = useState("");
  const [style, setStyle] = useState("");
  const [camera, setCamera] = useState("");
  const [constraints, setConstraints] = useState("");
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);
  const output = useMemo(() => idea.trim() ? buildPrompt(mode, idea, model, style, camera, constraints) : "", [mode, idea, model, style, camera, constraints]);
  function save() {
    if (!output) return;
    try {
      const existing = JSON.parse(localStorage.getItem("promptlab-generations") || "[]");
      const entries = Array.isArray(existing) ? existing : [];
      localStorage.setItem("promptlab-generations", JSON.stringify([{ id: Date.now(), mode, model, idea, output }, ...entries].slice(0, 50)));
      setSaved(true);
    } catch { setSaved(false); }
  }
  return <div className="container mx-auto px-6 py-10 max-w-6xl space-y-6">
    <div><p className="text-xs tracking-widest uppercase text-primary font-semibold">PromptLab Studio · Beta</p><h1 className="text-3xl font-bold mt-2">Director de prompts</h1><p className="text-muted-foreground mt-2">Convertí una idea en instrucciones estructuradas para imagen, video y animación. Funciona sin API ni créditos.</p></div>
    <div className="grid lg:grid-cols-2 gap-6">
      <Card><CardHeader><CardTitle>Tu idea</CardTitle><CardDescription>Definí qué querés conseguir y ajustá los detalles.</CardDescription></CardHeader><CardContent className="space-y-4">
        <label className="block text-sm font-medium">Tipo de creación<select className="mt-2 w-full rounded-md border border-input bg-background p-3" value={mode} onChange={e => {setMode(e.target.value as Mode); setSaved(false);}}>{(["imagen", "video", "animacion", "cinematica"] as Mode[]).map(v => <option key={v} value={v}>{v[0].toUpperCase()+v.slice(1)}</option>)}</select></label>
        <label className="block text-sm font-medium">Modelo de destino<select className="mt-2 w-full rounded-md border border-input bg-background p-3" value={model} onChange={e => setModel(e.target.value)}>{models.map(v => <option key={v}>{v}</option>)}</select></label>
        <label className="block text-sm font-medium">Describí tu idea *<Textarea className="mt-2 min-h-32" value={idea} onChange={e => {setIdea(e.target.value); setSaved(false);}} placeholder="Ej.: Una hechicera levita mientras su armadura se transforma en cristales rojos..." /></label>
        <label className="block text-sm font-medium">Estilo e iluminación<Input className="mt-2" value={style} onChange={e => setStyle(e.target.value)} placeholder="Anime 3D, fantasía oscura, luces volumétricas..." /></label>
        <label className="block text-sm font-medium">Cámara y movimiento<Input className="mt-2" value={camera} onChange={e => setCamera(e.target.value)} placeholder="Travelling circular, primer plano, cámara lenta..." /></label>
        <label className="block text-sm font-medium">Qué debe mantenerse o evitarse<Textarea className="mt-2" value={constraints} onChange={e => setConstraints(e.target.value)} placeholder="Mantener rostro, cabello y armadura; evitar manos deformadas..." /></label>
      </CardContent></Card>
      <Card><CardHeader><CardTitle>Prompt generado</CardTitle><CardDescription>Plantilla determinista editable. No se envía información a ningún servicio de IA.</CardDescription></CardHeader><CardContent className="space-y-4"><Textarea aria-label="Prompt generado editable" className="min-h-[420px] font-mono text-sm" key={output} defaultValue={output} placeholder="Escribí tu idea para generar el prompt..." id="generated-prompt" /><div className="flex flex-wrap gap-2"><Button disabled={!output} onClick={async () => { const value = (document.getElementById("generated-prompt") as HTMLTextAreaElement)?.value || output; await navigator.clipboard.writeText(value); setCopied(true); }}>{copied ? "Copiado" : "Copiar prompt"}</Button><Button variant="outline" disabled={!output} onClick={save}>{saved ? "Guardado" : "Guardar en este navegador"}</Button><Button variant="outline" disabled={!output} onClick={() => { const value = (document.getElementById("generated-prompt") as HTMLTextAreaElement)?.value || output; const url = URL.createObjectURL(new Blob([value], {type:"text/plain"})); const a=document.createElement("a"); a.href=url; a.download="promptlab-prompt.txt"; a.click(); URL.revokeObjectURL(url); }}>Exportar TXT</Button></div><p className="text-xs text-muted-foreground">La biblioteca se guarda localmente en este navegador. No es almacenamiento en la nube ni generación con IA.</p></CardContent></Card>
    </div>
  </div>;
}
