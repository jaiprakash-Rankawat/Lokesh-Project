import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Sparkles, Copy, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

const ideaFormSchema = z.object({
  prompt: z.string().min(1, "Prompt is required"),
});

type IdeaFormData = z.infer<typeof ideaFormSchema>;

export default function Home() {
  const [ideas, setIdeas] = useState<string[]>([]);
  const { toast } = useToast();

  const form = useForm<IdeaFormData>({
    resolver: zodResolver(ideaFormSchema),
    defaultValues: {
      prompt: "",
    },
  });

  const generateMutation = useMutation({
    mutationFn: (data: IdeaFormData) =>
      apiRequest("POST", "/api/generate-ideas", data),
    onSuccess: (data: { ideas: string[] }) => {
      setIdeas(data.ideas);
    },
    onError: (error: Error) => {
      const errorMessage = error.message || "Please try again";
      const isSetupError = errorMessage.includes("not configured") || errorMessage.includes("API key");
      
      toast({
        title: isSetupError ? "Setup Required" : "Generation failed",
        description: isSetupError 
          ? "Get your API key from https://ai.google.dev then add it to Replit Secrets as GOOGLE_API_KEY"
          : errorMessage,
        variant: "destructive",
      });
    },
  });

  const handleGenerate = (data: IdeaFormData) => {
    generateMutation.mutate(data);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: "Idea copied to clipboard",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <div className="w-full max-w-5xl mx-auto px-4 md:px-8 py-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4">
            <Sparkles className="w-8 h-8 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold">AI Idea Generator</h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Transform your thoughts into creative ideas
          </p>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleGenerate)} className="space-y-6">
            <Card className="border-2">
              <CardContent className="p-6">
                <FormField
                  control={form.control}
                  name="prompt"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Textarea
                          data-testid="input-prompt"
                          placeholder="Enter your idea request... (e.g., 'Give me 5 ideas for improving customer engagement')"
                          className="min-h-[200px] text-base resize-none border-0 focus-visible:ring-0 p-0"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            <div className="flex justify-center">
              <Button
                data-testid="button-generate"
                type="submit"
                disabled={generateMutation.isPending}
                size="lg"
                className="min-w-[200px] h-12"
              >
                {generateMutation.isPending ? (
                  <>
                    <RefreshCw className="w-5 h-5 mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 mr-2" />
                    Generate Ideas
                  </>
                )}
              </Button>
            </div>
          </form>
        </Form>

        {ideas.length > 0 && (
          <div className="mt-16 space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-semibold" data-testid="heading-generated-ideas">
                Your Generated Ideas
              </h2>
              <p className="text-muted-foreground mt-2">Here are 5 creative ideas for you</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {ideas.map((idea, index) => (
                <Card key={index} className="hover-elevate flex flex-col h-full transition-all duration-200" data-testid={`card-idea-${index}`}>
                  <CardHeader className="flex flex-row items-start justify-between gap-4 space-y-0 pb-3">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/20 text-primary font-semibold text-sm">
                        {index + 1}
                      </div>
                      <CardTitle className="text-base font-semibold">Idea</CardTitle>
                    </div>
                    <Button
                      data-testid={`button-copy-idea-${index}`}
                      size="icon"
                      variant="ghost"
                      onClick={() => copyToClipboard(idea)}
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <p className="text-foreground leading-relaxed text-sm md:text-base" data-testid={`text-idea-${index}`}>
                      {idea}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
