"use client";
import React, { useEffect } from "react";
import { AppProvider } from "@/lib/state";
import Header from "@/components/Header";
import LiveActivity from "@/components/dashboard/LiveActivity";
import ProgressCharts from "@/components/dashboard/ProgressCharts";
import LogWorkout from "@/components/dashboard/LogWorkout";
import WorkoutSuggestions from "@/components/dashboard/WorkoutSuggestions";
import GoalAdjustment from "@/components/dashboard/GoalAdjustment";
import { useToast } from "@/hooks/use-toast";
import { Sparkles } from "lucide-react";

const motivationalMessages = [
  "Believe you can and you're halfway there.",
  "The only bad workout is the one that didn't happen.",
  "Push yourself because no one else is going to do it for you.",
  "Success isn't always about greatness. It's about consistency.",
  "Your body can stand almost anything. It's your mind that you have to convince.",
];

function MotivationalToaster() {
  const { toast } = useToast();

  useEffect(() => {
    const interval = setInterval(() => {
      const randomMessage =
        motivationalMessages[
          Math.floor(Math.random() * motivationalMessages.length)
        ];
      toast({
        title: "Stay Motivated!",
        description: randomMessage,
      });
    }, 60000); // Every 60 seconds

    return () => clearInterval(interval);
  }, [toast]);

  return null;
}

export default function Home() {
  return (
    <AppProvider>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow p-4 md:p-6 lg:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <div className="lg:col-span-3 xl:col-span-4">
              <LiveActivity />
            </div>

            <div className="xl:col-span-2 order-3 lg:order-2">
              <ProgressCharts />
            </div>

            <div className="lg:col-span-2 xl:col-span-2 order-2 lg:order-3">
              <LogWorkout />
            </div>

            <div className="lg:col-span-3 xl:col-span-2 order-4">
              <WorkoutSuggestions />
            </div>
            
            <div className="lg:col-span-3 xl:col-span-2 order-5">
              <GoalAdjustment />
            </div>
          </div>
        </main>
      </div>
      <MotivationalToaster />
    </AppProvider>
  );
}
