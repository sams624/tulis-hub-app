// Writing assistance flow.
'use server';
/**
 * @fileOverview Provides writing assistance by suggesting relevant products based on user prompts.
 *
 * - writingAssistance - A function that suggests products based on a writing assistance prompt.
 * - WritingAssistanceInput - The input type for the writingAssistance function.
 * - WritingAssistanceOutput - The return type for the writingAssistance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const WritingAssistanceInputSchema = z.object({
  prompt: z.string().describe('A prompt describing the type of writing assistance needed.'),
});
export type WritingAssistanceInput = z.infer<typeof WritingAssistanceInputSchema>;

const WritingAssistanceOutputSchema = z.object({
  suggestions: z.string().describe('Relevant product suggestions based on the prompt.'),
});
export type WritingAssistanceOutput = z.infer<typeof WritingAssistanceOutputSchema>;

export async function writingAssistance(input: WritingAssistanceInput): Promise<WritingAssistanceOutput> {
  return writingAssistanceFlow(input);
}

const writingAssistancePrompt = ai.definePrompt({
  name: 'writingAssistancePrompt',
  input: {schema: WritingAssistanceInputSchema},
  output: {schema: WritingAssistanceOutputSchema},
  prompt: `You are a writing assistant that suggests relevant stationery products based on the user's writing needs.

User Prompt: {{{prompt}}}

Based on the prompt, provide a list of stationery products that would be helpful.`,
});

const writingAssistanceFlow = ai.defineFlow(
  {
    name: 'writingAssistanceFlow',
    inputSchema: WritingAssistanceInputSchema,
    outputSchema: WritingAssistanceOutputSchema,
  },
  async input => {
    const {output} = await writingAssistancePrompt(input);
    return output!;
  }
);
