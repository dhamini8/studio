"use client";

import { useState } from "react";
import { useApp } from "@/lib/state";
import { adjustFitnessGoals } from "@/ai/flows/dynamically-adjust-fitness-goals";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Goal, Sparkles } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { subDays, isAfter } from "date-fns";

type AdjustedGoal = {
  adjustedGoals: string;
  reasoning: string;
};

export default function GoalAdjustment() {
  const { state, dispatch } = useApp();
  const [adjustedGoal, setAdjustedGoal] = useState<AdjustedGoal | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAdjustGoals = async () => {
    setLoading(true);
    setAdjustedGoal(null);

    const lastWeek = subDays(new Date(), 7);
    const recentWorkouts = state.workouts.filter(w => isAfter(w.date, lastWeek));

    const weeklyReport = recentWorkouts.length > 0
      ? `Completed ${recentWorkouts.length} workouts this week. Types: ${[...new Set(recentWorkouts.map(w => w.type))].join(', ')}. Average duration: ${Math.round(recentWorkouts.reduce((sum, w) => sum + w.duration, 0) / recentWorkouts.length)} mins. Average intensity: ${Math.round(recentWorkouts.reduce((sum, w) => sum + w.intensity, 0) / recentWorkouts.length)}/10.`
      : "No workouts logged in the past week.";

    const input = {
      userId: "user-123", // placeholder
      fitnessGoals: state.userProfile.goals,
      weeklyReport: weeklyReport,
    };

    try {
      const result = await adjustFitnessGoals(input);
      setAdjustedGoal(result);
      // Optionally update goals in global state
      dispatch({ type: "SET_GOALS", payload: result.adjustedGoals });
    } catch (error) {
      console.error("Failed to adjust goals:", error);
      setAdjustedGoal({
        adjustedGoals: "Could not adjust goals.",
        reasoning: "An error occurred while communicating with the AI. Please try again later."
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="animate-in fade-in-0 slide-in-from-bottom-4 duration-500 delay-400">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <Sparkles className="h-6 w-6 text-primary" />
          AI-Powered Goal Adjustment
        </CardTitle>
        <CardDescription>
          Let AI analyze your performance and suggest optimized goals to keep you challenged.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="p-4 bg-secondary/50 rounded-lg mb-4 space-y-2">
            <h4 className="font-semibold flex items-center gap-2"><Goal className="h-4 w-4"/>Current Goals</h4>
            <p className="text-sm text-foreground/80">{state.userProfile.goals}</p>
        </div>
        
        {loading && (
          <div className="space-y-4 pt-4">
             <div className="space-y-2">
                <Skeleton className="h-4 w-1/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
            </div>
             <div className="space-y-2">
                <Skeleton className="h-4 w-1/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
            </div>
          </div>
        )}

        {adjustedGoal && !loading && (
            <div className="space-y-4">
                <div className="p-4 bg-green-100/20 dark:bg-green-900/20 rounded-lg border border-green-500/30">
                    <h4 className="font-semibold mb-2 text-green-700 dark:text-green-400">New Adjusted Goals</h4>
                    <p className="text-sm text-foreground/90 whitespace-pre-wrap">{adjustedGoal.adjustedGoals}</p>
                </div>
                 <div className="p-4 bg-blue-100/20 dark:bg-blue-900/20 rounded-lg border border-blue-500/30">
                    <h4 className="font-semibold mb-2 text-blue-700 dark:text-blue-400">Reasoning</h4>
                    <p className="text-sm text-foreground/90 whitespace-pre-wrap">{adjustedGoal.reasoning}</p>
                </div>
            </div>
        )}

      </CardContent>
      <CardFooter>
        <Button onClick={handleAdjustGoals} className="w-full" disabled={loading}>
          {loading ? "Analyzing..." : "Adjust My Goals"}
        </Button>
      </CardFooter>
    </Card>
  );
}
