"use client";

import Link from "next/link";
import { Copy, Lock, Zap } from "lucide-react";
import type { Prompt } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";

interface PromptCardProps {
  prompt: Prompt;
}

export function PromptCard({ prompt }: PromptCardProps) {
  const { toast } = useToast();

  const copyToClipboard = () => {
    if (prompt.isPro) {
      toast({
        title: "Contenido PRO",
        description: "Suscríbete para acceder a este prompt.",
        variant: "destructive",
      });
      return;
    }
    navigator.clipboard.writeText(prompt.promptText);
    toast({
      title: "Copiado",
      description: "Prompt copiado al portapapeles.",
    });
  };

  return (
    <div className="group relative flex flex-col bg-card border border-border rounded-xl overflow-hidden transition-all hover:border-primary/50">
      {/* Media Area */}
      <div className="relative aspect-[16/10] bg-[#2A2B3D]">
        {prompt.imageUrl && (
          <Image
            src={prompt.imageUrl}
            alt={prompt.title}
            fill
            className="object-cover transition-transform group-hover:scale-105"
            data-ai-hint="visual preview"
          />
        )}
        
        {/* Pro Overlay */}
        {prompt.isPro && (
          <div className="absolute inset-0 glass-lock flex flex-col items-center justify-center gap-2 z-10">
            <Lock className="h-8 w-8 text-accent" />
            <span className="text-accent font-bold text-sm">REQUISITO PRO</span>
          </div>
        )}

        <div className="absolute top-3 left-3 flex gap-2 z-20">
          <Badge variant="secondary" className="bg-black/60 text-[0.65rem] border-none backdrop-blur-md">
            {prompt.aiPlatform}
          </Badge>
          {prompt.isPro && (
            <Badge className="pro-gradient text-black text-[0.65rem] font-bold border-none">
              PRO
            </Badge>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="p-4 flex flex-col flex-1 gap-3">
        <div className="flex flex-wrap gap-1.5">
          {prompt.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="text-[0.7rem] bg-[#2A2B3D] px-2 py-0.5 rounded text-muted-foreground uppercase tracking-tight">
              {tag}
            </span>
          ))}
        </div>

        <Link href={`/prompts/${prompt.id}`} className="block">
          <h3 className="font-bold text-base leading-tight hover:text-primary transition-colors line-clamp-1">
            {prompt.title}
          </h3>
        </Link>

        <p className="text-muted-foreground text-xs line-clamp-3 leading-relaxed">
          {prompt.promptText}
        </p>

        <div className="mt-auto pt-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
             <div className="h-6 w-6 rounded-full bg-secondary overflow-hidden">
                <img src={`https://picsum.photos/seed/${prompt.authorId}/50/50`} alt={prompt.authorUsername} className="h-full w-full object-cover" />
             </div>
             <span className="text-[0.75rem] text-muted-foreground font-medium">{prompt.authorUsername}</span>
          </div>
          <Button 
            onClick={copyToClipboard}
            size="sm" 
            className={cn(
              "h-8 px-4 text-xs font-bold transition-all",
              prompt.isPro ? "bg-muted cursor-not-allowed" : "bg-primary hover:opacity-90"
            )}
          >
            {prompt.isPro ? "Bloqueado" : "Copiar Prompt"}
          </Button>
        </div>
      </div>
    </div>
  );
}

function cn(...classes: any[]) {
  return classes.filter(Boolean).join(' ');
}
