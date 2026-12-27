import { PromptCard } from '@/components/prompt-card';
import { prompts as allPrompts } from '@/lib/dummy-data';
import { PromptFilters } from '@/components/prompt-filters';
import type { SearchParams } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Home({ searchParams }: { searchParams: SearchParams }) {
  const { q, platform, category } = searchParams;

  let filteredPrompts = allPrompts.slice();

  if (q) {
    const searchTerm = (q as string).toLowerCase();
    filteredPrompts = filteredPrompts.filter(prompt =>
      prompt.title.toLowerCase().includes(searchTerm) ||
      prompt.description.toLowerCase().includes(searchTerm) ||
      prompt.tags.some(tag => tag.toLowerCase().includes(searchTerm)) ||
      prompt.promptText.toLowerCase().includes(searchTerm)
    );
  }

  if (platform) {
    filteredPrompts = filteredPrompts.filter(prompt => prompt.aiPlatform === platform);
  }

  if (category) {
    // Basic mapping for the chip labels
    filteredPrompts = filteredPrompts.filter(prompt => 
      prompt.category.includes(category as string) || 
      prompt.tags.includes((category as string).toLowerCase())
    );
  }

  return (
    <div className="container mx-auto px-6 py-8">
      <div className="mb-6 flex flex-col gap-4">
        <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold tracking-tight text-foreground uppercase text-[0.8rem] text-muted-foreground">
                Explorar Prompts {platform ? ` / ${platform}` : ''}
            </h2>
        </div>
        <PromptFilters />
      </div>

      {filteredPrompts.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredPrompts.map((prompt) => (
            <PromptCard key={prompt.id} prompt={prompt} />
          ))}
        </div>
      ) : (
        <div className="mt-8 flex justify-center">
            <Card className="w-full max-w-md text-center bg-card border-border">
                <CardHeader>
                    <CardTitle>Sin resultados</CardTitle>
                    <CardDescription>Prueba con otros filtros o términos de búsqueda.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button asChild variant="outline" className="border-border hover:bg-secondary">
                        <Link href="/">Limpiar Filtros</Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
      )}
    </div>
  );
}
