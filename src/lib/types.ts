export type User = {
  id: string;
  username: string;
  email: string;
  role: 'user' | 'admin';
  reputation: number;
  createdAt: string;
  isPro?: boolean;
};

export type Prompt = {
  id: string;
  title: string;
  description: string;
  aiPlatform: string;
  category: string;
  tags: string[];
  language: string;
  promptText: string;
  exampleOutput: string;
  votes: number;
  authorId: string;
  authorUsername: string;
  createdAt: string;
  imageUrl?: string;
  isPro?: boolean;
};

export type Vote = {
  userId: string;
  promptId: string;
  voteType: 'upvote';
};

export type SearchParams = {
  q?: string;
  platform?: string;
  category?: string;
  sort?: string;
  [key: string]: string | string[] | undefined;
};
