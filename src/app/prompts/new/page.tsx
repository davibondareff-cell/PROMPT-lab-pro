import { PromptForm } from "@/components/prompt-form";

export default function NewPromptPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-8">
      <div className="space-y-4 mb-8">
        <h1 className="text-3xl font-bold tracking-tighter font-headline">Create a New Prompt</h1>
        <p className="text-muted-foreground">Share your genius with the world. Fill out the details below to add your prompt to PromptVerse.</p>
      </div>
      <PromptForm />
    </div>
  );
}
