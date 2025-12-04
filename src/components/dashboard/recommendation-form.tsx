'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { recommendRelevantResources, type RecommendRelevantResourcesOutput } from '@/ai/flows/recommend-relevant-resources';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";
import { Loader2, Wand2 } from 'lucide-react';

const formSchema = z.object({
  studentProgress: z.string().min(10, "Please provide more detail about your progress."),
  learningPath: z.string().min(3, "Please specify your learning path."),
  resourceTypes: z.string().min(3, "Please specify resource types (e.g., videos, articles)."),
});

export default function RecommendationForm({ studentProgress, learningPath }: { studentProgress: string, learningPath: string }) {
  const [recommendation, setRecommendation] = useState<RecommendRelevantResourcesOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      studentProgress: studentProgress || "",
      learningPath: learningPath || "",
      resourceTypes: "videos, articles, tutorials",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setRecommendation(null);
    try {
      const result = await recommendRelevantResources(values);
      setRecommendation(result);
    } catch (error) {
      console.error("Failed to get recommendations:", error);
      toast({
        variant: "destructive",
        title: "Recommendation Error",
        description: "Failed to generate recommendations. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
                <Wand2 className="text-primary" />
                <span>AI-Powered Recommendations</span>
            </CardTitle>
            <CardDescription>Discover new resources tailored to your learning journey.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="studentProgress"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Progress</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., Finished React basics, struggling with state management." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                control={form.control}
                name="learningPath"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Learning Path</FormLabel>
                    <FormControl>
                        <Input placeholder="e.g., Frontend Development" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="resourceTypes"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Resource Types</FormLabel>
                    <FormControl>
                        <Input placeholder="e.g., videos, articles" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isLoading} size="lg">
              {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
              Generate Recommendations
            </Button>
          </CardFooter>
        </form>
      </Form>

      {isLoading && (
         <CardContent>
          <div className="space-y-4 rounded-lg border bg-background p-4">
              <div className="h-4 w-1/2 animate-pulse rounded bg-muted"></div>
              <div className="h-3 w-full animate-pulse rounded bg-muted"></div>
              <div className="h-3 w-4/5 animate-pulse rounded bg-muted"></div>
            </div>
        </CardContent>
      )}

      {recommendation && (
        <CardContent>
            <div className="mt-6 p-4 border rounded-lg bg-background">
                <h4 className="font-semibold mb-2">Here are your recommendations:</h4>
                <p className="text-sm text-muted-foreground mb-4">{recommendation.reasoning}</p>
                <ul className="list-disc list-inside space-y-2">
                    {recommendation.recommendedResources.map((res, index) => (
                        <li key={index} className="text-foreground">{res}</li>
                    ))}
                </ul>
            </div>
        </CardContent>
      )}
    </Card>
  );
}
