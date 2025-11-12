"use client";

import { useState } from "react";
import { useApp } from "@/lib/state";
import { generatePersonalizedWorkout } from "@/ai/flows/generate-personalized-workout";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Wand2 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function WorkoutSuggestions() {
  const { state, dispatch } = useApp();
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [currentGoals, setCurrentGoals] = useState(state.userProfile.goals);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuggestion(null);

    // Update goals in global state
    dispatch({ type: "SET_GOALS", payload: currentGoals });

    const historicalData = state.workouts
      .slice(-5) // Get last 5 workouts
      .map(
        (w) =>
          `${w.date.toLocaleDateString()}: ${w.type}, ${w.duration} mins, Intensity: ${w.intensity}/10`
      )
      .join("\n");

    const input = {
      fitnessProfile: `Age: ${state.userProfile.age}, Weight: ${state.userProfile.weight}kg, Height: ${state.userProfile.height}cm, Level: ${state.userProfile.fitnessLevel}`,
      goals: currentGoals,
      historicalData: historicalData || "No recent workouts.",
    };

    try {
      const result = await generatePersonalizedWorkout(input);
      setSuggestion(result.workoutSuggestion);
    } catch (error) {
      console.error("Failed to generate workout suggestion:", error);
      setSuggestion("Sorry, I couldn't generate a workout right now. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="animate-in fade-in-0 slide-in-from-bottom-4 duration-500 delay-300">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <Wand2 className="h-6 w-6 text-primary" />
          AI Workout Suggestion
        </CardTitle>
        <CardDescription>
          Get a personalized workout based on your profile and goals.
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleGenerate}>
        <CardContent className="space-y-4">
          <div>
            <label htmlFor="goals" className="block text-sm font-medium text-foreground mb-1">
              Your Fitness Goals
            </label>
            <Textarea
              id="goals"
              placeholder="e.g., improve cardio, build upper body strength..."
              value={currentGoals}
              onChange={(e) => setCurrentGoals(e.target.value)}
              className="min-h-[80px]"
            />
          </div>
          {loading && (
            <div className="space-y-2 pt-4">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          )}
          {suggestion && !loading && (
            <div className="p-4 bg-secondary/50 rounded-lg border border-accent">
              <h4 className="font-semibold mb-2">Your Personalized Workout:</h4>
              <p className="text-sm text-foreground/90 whitespace-pre-wrap">{suggestion}</p>
            </div>
          )}
        </CardContent>
        <CardFooter>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Generating..." : "Generate Workout"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
