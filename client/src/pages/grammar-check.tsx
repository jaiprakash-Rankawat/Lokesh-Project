import { useState, useRef, useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, RefreshCw, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

const grammarFormSchema = z.object({
  text: z.string().min(1, "Text is required"),
});

type GrammarFormData = z.infer<typeof grammarFormSchema>;

export default function GrammarCheck() {
  const [correctedText, setCorrectedText] = useState("");
  const [suggestions, setSuggestions] = useState<
    Array<{ original: string; suggestion: string; explanation: string }>
  >([]);
  const resultsRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const form = useForm<GrammarFormData>({
    resolver: zodResolver(grammarFormSchema),
    defaultValues: {
      text: "",
    },
  });

  useEffect(() => {
    if (correctedText && resultsRef.current) {
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }
  }, [correctedText]);

  const checkMutation = useMutation({
    mutationFn: (data: GrammarFormData) =>
      apiRequest("POST", "/api/check-grammar", data),
    onSuccess: (data: {
      correctedText: string;
      suggestions: Array<{
        original: string;
        suggestion: string;
        explanation: string;
      }>;
    }) => {
      setCorrectedText(data.correctedText);
      setSuggestions(data.suggestions || []);
    },
    onError: (error: Error) => {
      const errorMessage = error.message || "Please try again";
      const isSetupError = errorMessage.includes("not configured") || errorMessage.includes("API key");
      
      toast({
        title: isSetupError ? "Setup Required" : "Check failed",
        description: isSetupError 
          ? "Get your API key from https://ai.google.dev then add it to Replit Secrets as GOOGLE_API_KEY"
          : errorMessage,
        variant: "destructive",
      });
    },
  });

  const handleCheck = (data: GrammarFormData) => {
    checkMutation.mutate(data);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: "Text copied to clipboard",
    });
  };

  const inputText = form.watch("text");
  const wordCount = inputText.trim() ? inputText.trim().split(/\s+/).length : 0;
  const charCount = inputText.length;

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Grammar Check</h1>
        <p className="text-muted-foreground">
          Perfect your content with AI-powered grammar correction
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleCheck)} className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0">
                <CardTitle>Your Text</CardTitle>
                <div className="flex gap-2 text-xs text-muted-foreground" data-testid="text-word-count">
                  <span>{wordCount} words</span>
                  <span>•</span>
                  <span>{charCount} characters</span>
                </div>
              </CardHeader>
              <CardContent>
                <FormField
                  control={form.control}
                  name="text"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Textarea
                          data-testid="input-grammar-text"
                          placeholder="Enter or paste your text here..."
                          className="min-h-[400px] text-base resize-none"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            <Card className={correctedText ? "border-primary/50" : ""}>
              <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0">
                <CardTitle>Corrected Text</CardTitle>
                {correctedText && (
                  <Button
                    data-testid="button-copy-corrected"
                    size="icon"
                    variant="ghost"
                    onClick={() => copyToClipboard(correctedText)}
                  >
                    <Copy className="w-4 h-4" />
                  </Button>
                )}
              </CardHeader>
              <CardContent>
                {correctedText ? (
                  <div className="min-h-[400px] text-base p-4 bg-muted/30 rounded-md">
                    <p className="whitespace-pre-wrap leading-relaxed" data-testid="text-corrected">
                      {correctedText}
                    </p>
                  </div>
                ) : (
                  <div className="min-h-[400px] flex items-center justify-center text-muted-foreground">
                    Your corrected text will appear here
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="flex justify-center">
            <Button
              data-testid="button-check-grammar"
              type="submit"
              disabled={checkMutation.isPending}
              size="lg"
              className="min-w-[200px]"
            >
              {checkMutation.isPending ? (
                <>
                  <RefreshCw className="w-5 h-5 mr-2 animate-spin" />
                  Checking...
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-5 h-5 mr-2" />
                  Check Grammar
                </>
              )}
            </Button>
          </div>
        </form>
      </Form>

      <div ref={resultsRef}>
        {suggestions.length > 0 && (
          <div className="space-y-4 mt-8">
            <h2 className="text-2xl font-semibold" data-testid="heading-suggestions">
              Suggestions
            </h2>
            <div className="grid gap-4">
              {suggestions.map((suggestion, index) => (
                <Card key={index} data-testid={`card-suggestion-${index}`}>
                  <CardContent className="p-4">
                    <div className="flex flex-col md:flex-row md:items-start gap-4">
                      <div className="flex-1 space-y-2">
                        <div className="flex flex-wrap gap-2 items-start">
                          <Badge variant="outline" className="bg-destructive/10" data-testid={`badge-original-${index}`}>
                            {suggestion.original}
                          </Badge>
                          <span className="text-muted-foreground">→</span>
                          <Badge variant="outline" className="bg-primary/10" data-testid={`badge-suggestion-${index}`}>
                            {suggestion.suggestion}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground" data-testid={`text-explanation-${index}`}>
                          {suggestion.explanation}
                        </p>
                      </div>
                    </div>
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
