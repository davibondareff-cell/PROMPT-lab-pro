"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Loader2, Sparkles, Wand2, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AI_PLATFORMS, PROMPT_CATEGORIES, PROMPT_LANGUAGES } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";
import { createPromptAction } from "@/app/actions";
import { aiSuggestedPromptTagsAndCategory, aiGeneratedPromptExampleOutput } from "@/ai/flows";

const formSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters.").max(100),
  description: z.string().min(10, "Description must be at least 10 characters.").max(500),
  promptText: z.string().min(20, "Prompt text must be at least 20 characters."),
  exampleOutput: z.string().optional(),
  aiPlatform: z.string({ required_error: "Please select an AI platform." }),
  category: z.string({ required_error: "Please select a category." }),
  language: z.string({ required_error: "Please select a language." }),
  tags: z.array(z.string()).min(1, "Please add at least one tag.").max(5, "You can add up to 5 tags."),
});

export function PromptForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [isAiLoading, setIsAiLoading] = useState<null | 'tags' | 'output'>(null);
  const [tagInput, setTagInput] = useState("");

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      description: "",
      promptText: "",
      exampleOutput: "",
      tags: [],
    },
  });

  const tags = form.watch("tags");

  const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && tagInput.trim() !== "") {
      e.preventDefault();
      const newTags = [...(tags || []), tagInput.trim()];
      if(newTags.length <= 5){
        form.setValue("tags", newTags);
        setTagInput("");
      } else {
        toast({
          variant: "destructive",
          title: "Too many tags",
          description: "You can add a maximum of 5 tags.",
        });
      }
    }
  };

  const removeTag = (tagToRemove: string) => {
    form.setValue("tags", tags.filter(tag => tag !== tagToRemove));
  };
  
  const handleAiTagSuggestion = async () => {
    setIsAiLoading('tags');
    const { title, description, promptText, exampleOutput } = form.getValues();
    try {
        const result = await aiSuggestedPromptTagsAndCategory({
            title,
            description,
            promptText,
            exampleOutput: exampleOutput || '',
        });
        if (result.suggestedCategory) {
            form.setValue('category', result.suggestedCategory);
        }
        if (result.suggestedTags && result.suggestedTags.length > 0) {
            form.setValue('tags', result.suggestedTags.slice(0, 5));
        }
        toast({ title: "AI suggestions applied!" });
    } catch (error) {
        toast({ variant: 'destructive', title: "AI suggestion failed", description: "Could not get suggestions. Please try again." });
    }
    setIsAiLoading(null);
  };

  const handleAiExampleGeneration = async () => {
    setIsAiLoading('output');
    const { promptText, aiPlatform, category } = form.getValues();
    if (!promptText || !aiPlatform || !category) {
        toast({ variant: 'destructive', title: 'Missing info', description: 'Please fill in prompt text, platform and category first.'})
        setIsAiLoading(null);
        return;
    }
    try {
        const result = await aiGeneratedPromptExampleOutput({ promptText, aiPlatform, category });
        if (result.exampleOutput) {
            form.setValue('exampleOutput', result.exampleOutput);
        }
        toast({ title: "AI example generated!" });
    } catch (error) {
        toast({ variant: 'destructive', title: "AI generation failed", description: "Could not generate an example. Please try again." });
    }
    setIsAiLoading(null);
  }

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    await createPromptAction(values);
    toast({
        title: "Prompt Created!",
        description: "Your prompt has been successfully shared with the universe.",
    });
    router.push("/");
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField control={form.control} name="title" render={({ field }) => (
          <FormItem><FormLabel>Title</FormLabel><FormControl><Input placeholder="e.g., 'React Component Generator'" {...field} /></FormControl><FormDescription>A short, descriptive title for your prompt.</FormDescription><FormMessage /></FormItem>
        )} />
        <FormField control={form.control} name="description" render={({ field }) => (
          <FormItem><FormLabel>Description</FormLabel><FormControl><Textarea placeholder="Describe what your prompt does, its purpose, and expected outcome." {...field} /></FormControl><FormMessage /></FormItem>
        )} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <FormField control={form.control} name="aiPlatform" render={({ field }) => (
            <FormItem><FormLabel>AI Platform</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select a platform" /></SelectTrigger></FormControl><SelectContent>{AI_PLATFORMS.map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem>
          )} />
          <FormField control={form.control} name="language" render={({ field }) => (
            <FormItem><FormLabel>Language</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select a language" /></SelectTrigger></FormControl><SelectContent>{PROMPT_LANGUAGES.map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem>
          )} />
        </div>
        <div className="space-y-2">
            <div className="flex items-center justify-between">
                <FormLabel>Category & Tags</FormLabel>
                <Button type="button" variant="outline" size="sm" onClick={handleAiTagSuggestion} disabled={isAiLoading === 'tags'}>
                    {isAiLoading === 'tags' ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <Sparkles className="mr-2 h-4 w-4 text-amber-500" />}
                    Suggest with AI
                </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <FormField control={form.control} name="category" render={({ field }) => (
                    <FormItem><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select a category" /></SelectTrigger></FormControl><SelectContent>{PROMPT_CATEGORIES.map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="tags" render={({ field }) => (
                <FormItem>
                    <FormControl>
                        <Input placeholder="Add up to 5 tags and press Enter" value={tagInput} onChange={e => setTagInput(e.target.value)} onKeyDown={handleTagKeyDown} />
                    </FormControl>
                    <div className="flex flex-wrap gap-2 pt-2">
                        {tags.map(tag => (
                        <Badge key={tag} variant="secondary">
                            {tag}
                            <button type="button" className="ml-2" onClick={() => removeTag(tag)}><X className="h-3 w-3" /></button>
                        </Badge>
                        ))}
                    </div>
                    <FormMessage />
                </FormItem>
                )} />
            </div>
        </div>
        <FormField control={form.control} name="promptText" render={({ field }) => (
          <FormItem><FormLabel>Prompt Text</FormLabel><FormControl><Textarea placeholder="Paste your full prompt here." {...field} rows={8} className="font-code" /></FormControl><FormMessage /></FormItem>
        )} />
        <FormField control={form.control} name="exampleOutput" render={({ field }) => (
          <FormItem>
            <div className="flex items-center justify-between">
                <FormLabel>Example Output (Optional)</FormLabel>
                <Button type="button" variant="outline" size="sm" onClick={handleAiExampleGeneration} disabled={isAiLoading === 'output'}>
                    {isAiLoading === 'output' ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <Wand2 className="mr-2 h-4 w-4 text-purple-500" />}
                    Generate Example
                </Button>
            </div>
            <FormControl><Textarea placeholder="Provide an example of what the AI generates with this prompt." {...field} rows={5} /></FormControl>
            <FormDescription>A good example helps others understand your prompt's power.</FormDescription>
            <FormMessage />
          </FormItem>
        )} />
        <Button type="submit" size="lg" disabled={isLoading}>
          {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Publish Prompt
        </Button>
      </form>
    </Form>
  );
}
