"use client";

import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Footprints, Flame, HeartPulse } from "lucide-react";

const StatCard = ({
  icon,
  label,
  value,
  unit,
  colorClass,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  unit: string;
  colorClass: string;
}) => (
  <div className="flex flex-col items-center justify-center p-4 rounded-lg bg-secondary/50 text-center transition-transform hover:scale-105 animate-in fade-in duration-500">
    <div className={`mb-2 ${colorClass}`}>{icon}</div>
    <p className="text-2xl font-bold font-headline text-foreground">{value}</p>
    <p className="text-xs text-muted-foreground uppercase tracking-wider">
      {label}
    </p>
    <p className="text-xs text-muted-foreground">{unit}</p>
  </div>
);

export default function LiveActivity() {
  const [steps, setSteps] = useState(0);
  const [calories, setCalories] = useState(0);
  const [heartRate, setHeartRate] = useState(0);

  useEffect(() => {
    // Initial values set after mount to avoid hydration mismatch
    setSteps(5280);
    setCalories(320);
    setHeartRate(72);

    const stepInterval = setInterval(() => {
      setSteps((prev) => prev + Math.floor(Math.random() * 5));
    }, 3000);

    const calorieInterval = setInterval(() => {
      setCalories((prev) => prev + Math.floor(Math.random() * 2));
    }, 5000);

    const heartRateInterval = setInterval(() => {
      setHeartRate(60 + Math.floor(Math.random() * 15));
    }, 2000);

    return () => {
      clearInterval(stepInterval);
      clearInterval(calorieInterval);
      clearInterval(heartRateInterval);
    };
  }, []);

  return (
    <Card className="w-full animate-in fade-in-0 slide-in-from-bottom-4 duration-500">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <div className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
          </div>
          Live Activity
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <StatCard
            icon={<Footprints className="h-8 w-8" />}
            label="Steps"
            value={steps.toLocaleString()}
            unit="Today"
            colorClass="text-blue-500"
          />
          <StatCard
            icon={<Flame className="h-8 w-8" />}
            label="Active Calories"
            value={calories.toLocaleString()}
            unit="kcal"
            colorClass="text-orange-500"
          />
          <StatCard
            icon={<HeartPulse className="h-8 w-8" />}
            label="Heart Rate"
            value={heartRate.toString()}
            unit="bpm"
            colorClass="text-red-500"
          />
        </div>
      </CardContent>
    </Card>
  );
}
