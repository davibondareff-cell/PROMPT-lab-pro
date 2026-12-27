import { PromptCard } from "@/components/prompt-card";
import { UserAvatar } from "@/components/user-avatar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { prompts, users } from "@/lib/dummy-data";
import { Bot } from "lucide-react";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";

async function getAiBio(username: string, userPrompts: any[]) {
    // In a real app, this would be a Genkit flow call.
    // const bio = await generateProfileBio({ username, prompts: userPrompts });
    await new Promise(resolve => setTimeout(resolve, 1000));
    return `An active contributor in the PromptVerse community, ${username} specializes in creating prompts for ${userPrompts[0]?.aiPlatform || 'various platforms'}. Their work often focuses on ${userPrompts[0]?.category || 'creative and technical tasks'}.`;
}

export default async function UserProfilePage({ params }: { params: { id: string } }) {
    const user = users.find(u => u.id === params.id);

    if (!user) {
        notFound();
    }

    const userPrompts = prompts.filter(p => p.authorId === user.id);
    const aiBio = await getAiBio(user.username, userPrompts);

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-8">
                <UserAvatar user={user} className="h-24 w-24" />
                <div>
                    <h1 className="text-3xl font-bold font-headline">{user.username}</h1>
                    <p className="text-sm text-muted-foreground mt-1">Member since {new Date(user.createdAt).toLocaleDateString()}</p>
                    <p className="text-sm text-muted-foreground">Reputation: {user.reputation}</p>
                </div>
            </div>

            <Card className="mb-8 bg-accent/20 border-accent">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Bot className="h-5 w-5 text-primary"/>
                        AI Generated Bio
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="italic">{aiBio}</p>
                </CardContent>
            </Card>


            <h2 className="text-2xl font-bold font-headline mb-4">Prompts by {user.username}</h2>
            {userPrompts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {userPrompts.map(prompt => (
                        <PromptCard key={prompt.id} prompt={prompt} />
                    ))}
                </div>
            ) : (
                <Card className="flex flex-col items-center justify-center p-12 text-center">
                    <CardTitle>No Prompts Yet</CardTitle>
                    <CardDescription className="mt-2">{user.username} hasn't created any prompts yet.</CardDescription>
                </Card>
            )}
        </div>
    )
}
