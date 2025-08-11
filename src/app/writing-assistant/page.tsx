import WritingAssistantForm from './writing-assistant-form';

export default function WritingAssistantPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-12">
      <div className="text-center mb-8">
        <h1 className="font-headline text-4xl md:text-5xl">AI Writing Assistant</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Describe your project, and our AI will suggest the perfect tools for the job.
        </p>
      </div>
      <WritingAssistantForm />
    </div>
  );
}
