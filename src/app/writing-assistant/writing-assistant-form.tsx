'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { getSuggestions, type FormState } from './actions';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Wand2, Loader2, Lightbulb } from 'lucide-react';

const initialState: FormState = {
  message: '',
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full" size="lg">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          Getting suggestions...
        </>
      ) : (
        <>
          <Wand2 className="mr-2 h-5 w-5" />
          Get Suggestions
        </>
      )}
    </Button>
  );
}

export default function WritingAssistantForm() {
  const [state, formAction] = useFormState(getSuggestions, initialState);

  return (
    <Card>
      <form action={formAction}>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">What are you working on?</CardTitle>
          <CardDescription>
            For example: &quot;I&apos;m writing a fantasy novel and need pens that won&apos;t smudge and a durable notebook.&quot;
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Textarea
            name="prompt"
            placeholder="Describe your writing project, journaling style, or study needs here..."
            rows={5}
            required
            className="text-base"
          />
        </CardContent>
        <CardFooter className="flex-col items-start gap-4">
          <SubmitButton />
          {state.message && !state.suggestions && state.message !== 'success' && (
            <p className="text-sm font-medium text-destructive">{state.message}</p>
          )}
        </CardFooter>
      </form>
      {state.suggestions && (
        <div className="p-6 pt-0">
            <Alert>
                <Lightbulb className="h-4 w-4" />
                <AlertTitle className="font-headline text-lg">Our Recommendations</AlertTitle>
                <AlertDescription className="whitespace-pre-wrap font-body pt-2">
                    {state.suggestions}
                </AlertDescription>
            </Alert>
        </div>
      )}
    </Card>
  );
}
