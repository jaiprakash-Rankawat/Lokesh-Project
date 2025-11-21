import { Sparkles, Instagram, CheckCircle2, Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function About() {
  const features = [
    {
      icon: Sparkles,
      title: "AI Idea Generation",
      description:
        "Transform your creative process with AI-powered content ideas. Get instant inspiration for your Instagram posts, captions, and campaigns.",
    },
    {
      icon: Instagram,
      title: "Instagram Management",
      description:
        "Create, edit, and organize your Instagram posts in one place. Preview how your content will look before publishing.",
    },
    {
      icon: Calendar,
      title: "Smart Scheduling",
      description:
        "Plan your content calendar efficiently. Schedule posts for optimal engagement times and never miss a posting opportunity.",
    },
    {
      icon: CheckCircle2,
      title: "Grammar Perfection",
      description:
        "Ensure your content is error-free with AI-powered grammar checking. Get detailed suggestions to improve your writing quality.",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          About Content Creator Studio
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Your all-in-one platform for creating, managing, and perfecting social
          media content with the power of artificial intelligence
        </p>
      </div>

      <div className="mb-16">
        <Card className="bg-gradient-to-br from-primary/10 via-background to-accent/10 border-2">
          <CardContent className="p-8 md:p-12">
            <h2 className="text-2xl md:text-3xl font-semibold mb-4">
              Our Mission
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              We believe that creating compelling content shouldn't be
              complicated. Content Creator Studio combines cutting-edge AI
              technology with intuitive design to help content creators,
              marketers, and businesses produce high-quality Instagram content
              efficiently. Whether you need fresh ideas, grammatically perfect
              captions, or a streamlined workflow, we've got you covered.
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Key Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="hover-elevate">
              <CardContent className="p-8 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
        <div className="space-y-8">
          {[
            {
              step: 1,
              title: "Generate Ideas",
              description:
                "Start by using our AI-powered idea generator. Simply describe what you're looking for, and get instant creative suggestions for your next Instagram post.",
            },
            {
              step: 2,
              title: "Create Your Post",
              description:
                "Head to the Posts page to create and edit your Instagram content. Add captions, schedule posting times, and organize your content calendar.",
            },
            {
              step: 3,
              title: "Perfect Your Content",
              description:
                "Use our Grammar Check feature to ensure your captions are polished and professional. Get AI-powered suggestions to improve your writing.",
            },
            {
              step: 4,
              title: "Schedule & Publish",
              description:
                "Schedule your posts for the perfect time to maximize engagement. Keep track of all your content in one organized dashboard.",
            },
          ].map((item) => (
            <div key={item.step} className="flex gap-6 items-start">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold">
                  {item.step}
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Card className="bg-primary text-primary-foreground">
        <CardContent className="p-8 md:p-12 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Ready to Elevate Your Content?
          </h2>
          <p className="text-lg opacity-90">
            Start creating amazing Instagram content with the power of AI today.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
