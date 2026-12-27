"use client";

import { cn } from "@/lib/utils";
import { useRouter, useSearchParams } from "next/navigation";

const CHIPS = [
  { label: "Todos", value: "" },
  { label: "📸 Plano General", value: "Wide Shot" },
  { label: "👤 Primer Plano", value: "Close-Up" },
  { label: "🦅 Vista de Pájaro", value: "Bird Eye" },
  { label: "🎬 Movimiento", value: "Camera Movement" },
  { label: "💡 Iluminación", value: "Lighting" },
];

export function PromptFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentCategory = searchParams.get("category") || "";

  const handleFilterChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set("category", value);
    else params.delete("category");
    router.push(`/?${params.toString()}`);
  };

  return (
    <div className="flex gap-2 flex-wrap pb-2 overflow-x-auto scrollbar-hide">
      {CHIPS.map((chip) => (
        <button
          key={chip.label}
          onClick={() => handleFilterChange(chip.value)}
          className={cn(
            "whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-medium border transition-all",
            currentCategory === chip.value
              ? "bg-primary/10 border-primary text-primary"
              : "bg-card border-border text-muted-foreground hover:border-muted-foreground/50"
          )}
        >
          {chip.label}
        </button>
      ))}
    </div>
  );
}
