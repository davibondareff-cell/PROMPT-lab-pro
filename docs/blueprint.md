# **App Name**: PromptVerse

## Core Features:

- User Authentication: Secure user registration and login with Firebase Authentication, including email verification and password reset.
- Prompt Submission: Users can create, edit, and delete their prompts, including title, description, AI platform, category, tags, language, prompt text, and example output.
- Prompt Display: Display prompts in a clear and organized manner, including all relevant details such as title, description, AI platform, category, tags, language, prompt text, example output, author, and date.
- AI Platform Categorization: Categorize prompts by AI platform (OpenAI, Anthropic, Google, Midjourney, Stability AI, Runway), allowing easy filtering and expansion.
- Voting System: Implement an upvote system to allow users to rate prompts, and automatically rank prompts by popularity, recency, and rating using Firestore.
- Filtering and Search: Enable users to filter prompts by AI platform, type (image, text, code, video), language, level (basic/expert), and tags, and search by keyword.
- Profile Summarizer: An AI powered tool which scans public profiles and creates a short bio for them. A 'reasoning' module ensures only truly relevant information is included.

## Style Guidelines:

- Primary color: Deep indigo (#4B0082), inspired by the vastness of knowledge and the depths of AI.
- Background color: Light gray (#F0F0F0) to provide a clean and modern look. Dark mode will use a dark variation of indigo.
- Accent color: Electric purple (#BF00FF), an analogous color that is brighter, used for highlights and calls to action.
- Body and headline font: 'Inter', a sans-serif font known for its readability and modern design.
- Use a consistent set of minimalistic icons to represent different AI platforms, categories, and actions. Icons should be in a contrasting color to the background for clarity.
- Implement a clean, responsive layout with clear sections for prompt submission, display, filtering, and search. Prioritize mobile-first design.
- Use subtle animations and transitions to enhance user experience, such as smooth scrolling, loading animations, and interactive elements on hover.