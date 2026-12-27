import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UserAvatar } from "@/components/user-avatar";
import { prompts } from "@/lib/dummy-data";
import { ArrowUp, Bot, Code, Edit, Languages, ShieldCheck, Tag, Trash, Type, User as UserIcon } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export default function PromptDetailPage({ params }: { params: { id: string } }) {
  const prompt = prompts.find((p) => p.id === params.id);

  if (!prompt) {
    notFound();
  }
  
  // This would come from useAuth() in a client component
  const isAuthor = true; 

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tighter font-headline mb-2">{prompt.title}</h1>
          <p className="text-lg text-muted-foreground">{prompt.description}</p>
          <div className="flex items-center text-sm text-muted-foreground mt-4">
              <UserAvatar user={{id: prompt.authorId, username: prompt.authorUsername, email: ''}} className="h-6 w-6 mr-2" />
              <span>Created by <Link href={`/users/${prompt.authorId}`} className="text-primary hover:underline">{prompt.authorUsername}</Link></span>
              <span className="mx-2">&middot;</span>
              <span>{new Date(prompt.createdAt).toLocaleDateString()}</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
            <Button size="lg">
                <ArrowUp className="mr-2 h-5 w-5" /> Upvote ({prompt.votes})
            </Button>
            {isAuthor && (
                <div className="flex items-center gap-2">
                    <Button variant="outline" size="icon"><Edit className="h-4 w-4"/></Button>
                    <Button variant="destructive" size="icon"><Trash className="h-4 w-4"/></Button>
                </div>
            )}
        </div>
        
        <Card>
            <CardHeader>
                <CardTitle>Prompt Details</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 md:grid-cols-3 gap-6 text-sm">
                <div className="flex items-center gap-2">
                    <Bot className="h-5 w-5 text-primary" />
                    <div>
                        <p className="text-muted-foreground">Platform</p>
                        <p className="font-semibold">{prompt.aiPlatform}</p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <Type className="h-5 w-5 text-primary" />
                    <div>
                        <p className="text-muted-foreground">Category</p>
                        <p className="font-semibold">{prompt.category}</p>
                    </div>
                </div>
                 <div className="flex items-center gap-2">
                    <Languages className="h-5 w-5 text-primary" />
                    <div>
                        <p className="text-muted-foreground">Language</p>
                        <p className="font-semibold">{prompt.language}</p>
                    </div>
                </div>
                <div className="flex items-start gap-2 col-span-2 md:col-span-3">
                    <Tag className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                    <div>
                        <p className="text-muted-foreground">Tags</p>
                        <div className="flex flex-wrap gap-2 mt-1">
                            {prompt.tags.map(tag => <Badge key={tag} variant="secondary">{tag}</Badge>)}
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
                <Code className="h-5 w-5"/>
                Prompt Text
            </CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="whitespace-pre-wrap bg-muted p-4 rounded-md font-code text-sm">
              <code>{prompt.promptText}</code>
            </pre>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
             <CardTitle className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5"/>
                Example Output
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-muted p-4 rounded-md text-sm italic border-l-4">
              {prompt.exampleOutput}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
