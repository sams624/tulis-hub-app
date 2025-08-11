'use server';

import { writingAssistance } from '@/ai/flows/writing-assistance';
import { z } from 'zod';

const formSchema = z.object({
  prompt: z.string().min(10, 'Please describe your needs in a bit more detail.'),
});

export type FormState = {
  message: string;
  suggestions?: string;
};

export async function getSuggestions(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = formSchema.safeParse({
    prompt: formData.get('prompt'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Error: ' + validatedFields.error.flatten().fieldErrors.prompt?.[0] ?? 'Invalid input.',
    };
  }

  try {
    const result = await writingAssistance({ prompt: validatedFields.data.prompt });
    return {
      message: 'success',
      suggestions: result.suggestions,
    };
  } catch (e) {
    console.error(e);
    return {
      message: 'An error occurred while getting suggestions. Please try again.',
    };
  }
}
