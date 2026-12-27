'use server';
/**
 * @fileOverview This file implements a Genkit flow that suggests relevant tags and a category
 * for a user-provided prompt based on its title, description, prompt text, and example output.
 *
 * - aiSuggestedPromptTagsAndCategory - A function that handles the AI-powered suggestion process.
 * - AiSuggestedPromptTagsAndCategoryInput - The input type for the aiSuggestedPromptTagsAndCategory function.
 * - AiSuggestedPromptTagsAndCategoryOutput - The return type for the aiSuggestedPromptTagsAndCategory function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiSuggestedPromptTagsAndCategoryInputSchema = z.object({
  title: z.string().describe("The title of the prompt."),
  description: z.string().describe("A brief description of what the prompt does."),
  promptText: z.string().describe("The actual text of the AI prompt."),
  exampleOutput: z.string().describe("An example of the AI's output when using this prompt."),
});
export type AiSuggestedPromptTagsAndCategoryInput = z.infer<typeof AiSuggestedPromptTagsAndCategoryInputSchema>;

const AiSuggestedPromptTagsAndCategoryOutputSchema = z.object({
  suggestedCategory: z.string().describe("The most relevant category for the prompt from a predefined list."),
  suggestedTags: z.array(z.string()).describe("A list of relevant keywords or tags for the prompt."),
});
export type AiSuggestedPromptTagsAndCategoryOutput = z.infer<typeof AiSuggestedPromptTagsAndCategoryOutputSchema>;

export async function aiSuggestedPromptTagsAndCategory(input: AiSuggestedPromptTagsAndCategoryInput): Promise<AiSuggestedPromptTagsAndCategoryOutput> {
  return aiSuggestedPromptTagsAndCategoryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiSuggestedPromptTagsAndCategoryPrompt',
  input: { schema: AiSuggestedPromptTagsAndCategoryInputSchema },
  output: { schema: AiSuggestedPromptTagsAndCategoryOutputSchema },
  prompt: `You are an expert AI prompt categorizer and tagger. Your task is to analyze the provided prompt's title, description, prompt text, and an example output, then assign a single, most relevant category and a list of descriptive tags.

When determining the category, choose ONE from the following list:
- 'Text Generation'
- 'Image Generation'
- 'Code Generation'
- 'Video Generation'
- 'Audio Generation'
- 'Data Analysis'
- 'Summarization'
- 'Translation'
- 'Chatbot'
- 'Creative Writing'
- 'Education'
- 'Utility'
- 'Other'

Title: {{{title}}}
Description: {{{description}}}
Prompt Text: {{{promptText}}}
Example Output: {{{exampleOutput}}}

Please provide only the JSON output for suggestedCategory and suggestedTags.`,
});

const aiSuggestedPromptTagsAndCategoryFlow = ai.defineFlow(
  {
    name: 'aiSuggestedPromptTagsAndCategoryFlow',
    inputSchema: AiSuggestedPromptTagsAndCategoryInputSchema,
    outputSchema: AiSuggestedPromptTagsAndCategoryOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
