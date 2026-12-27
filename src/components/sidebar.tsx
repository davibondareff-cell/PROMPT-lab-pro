"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Zap, Image, Video, Code, Terminal, BookOpen, Settings, WandSparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function Sidebar() {
  const pathname = usePathname();

  const menuGroups = [
    { title: "Estudio creativo", items: [{ label: "Generador profesional", icon: WandSparkles, href: "/generator" }, { label: "Biblioteca de prompts", icon: BookOpen, href: "/" }] },
    {
      title: "IA para Imágenes",
      items: [
        { label: "Midjourney", icon: Image, href: "/?platform=Midjourney" },
        { label: "FLUX.1", icon: Image, href: "/?platform=FLUX.1" },
        { label: "Stable Diffusion", icon: Image, href: "/?platform=Stable+Diffusion" },
        { label: "DALL-E 3", icon: Image, href: "/?platform=DALL-E+3" },
      ],
    },
    {
      title: "IA para Video",
      items: [
        { label: "Sora", icon: Video, href: "/?platform=Sora" },
        { label: "Runway Gen-3", icon: Video, href: "/?platform=Runway+Gen-3" },
        { label: "Luma Dream Machine", icon: Video, href: "/?platform=Luma+Dream+Machine" },
        { label: "Pika Labs", icon: Video, href: "/?platform=Pika+Labs" },
      ],
    },
  ];

  return (
    <aside className="w-60 bg-[#181926] border-r border-border flex flex-col h-screen sticky top-0">
      <div className="p-6">
        <Link href="/" className="flex items-center gap-2 text-primary font-bold text-xl">
          <Zap className="h-6 w-6 fill-current" />
          <span>PromptLab</span>
        </Link>
      </div>

      <nav className="flex-1 px-4 space-y-8 overflow-y-auto">
        {menuGroups.map((group) => (
          <div key={group.title} className="space-y-2">
            <h3 className="text-[0.75rem] font-bold text-muted-foreground uppercase tracking-wider px-2">
              {group.title}
            </h3>
            <div className="space-y-1">
              {group.items.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors",
                    pathname === item.href || (pathname === "/" && item.href === "/")
                      ? "bg-secondary text-foreground"
                      : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </nav>

      <div className="p-4 mt-auto">
        <Link
          href="/generator"
          className="flex items-center justify-between px-3 py-3 rounded-lg border border-dashed border-accent/50 group hover:border-accent transition-colors"
        >
          <div className="flex items-center gap-2">
            <Zap className="h-4 w-4 text-accent" />
            <span className="text-sm font-medium">Generador</span>
          </div>
          <Badge variant="secondary" className="bg-accent text-accent-foreground text-[0.65rem] font-bold">
            BETA
          </Badge>
        </Link>
      </div>
    </aside>
  );
}
