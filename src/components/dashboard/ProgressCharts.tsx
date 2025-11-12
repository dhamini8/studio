"use client";

import { useApp } from "@/lib/state";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig,
} from "@/components/ui/chart";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { TrendingUp } from "lucide-react";
import { useMemo } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { subDays, format, startOfWeek, isWithinInterval, startOfMonth } from 'date-fns';

const chartConfig = {
  duration: {
    label: "Duration (mins)",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;

export default function ProgressCharts() {
  const { state } = useApp();

  const weeklyData = useMemo(() => {
    const today = new Date();
    const startOfThisWeek = startOfWeek(today, { weekStartsOn: 1 });
    const weekDays = Array.from({ length: 7 }, (_, i) => format(subDays(startOfThisWeek, -i), 'EEE'));
    
    const weeklyWorkouts = state.workouts.filter(workout => isWithinInterval(workout.date, { start: startOfThisWeek, end: today }));

    const data = weekDays.map(day => {
        const workoutsOnDay = weeklyWorkouts.filter(w => format(w.date, 'EEE') === day);
        const totalDuration = workoutsOnDay.reduce((sum, w) => sum + w.duration, 0);
        return { day, duration: totalDuration };
    });

    return data;
  }, [state.workouts]);

  const monthlyData = useMemo(() => {
    const today = new Date();
    const startOfThisMonth = startOfMonth(today);
    
    const monthlyWorkouts = state.workouts.filter(workout => isWithinInterval(workout.date, { start: startOfThisMonth, end: today }));
    
    const dataByDay = monthlyWorkouts.reduce<{[key: string]: number}>((acc, workout) => {
        const day = format(workout.date, 'MMM d');
        if (!acc[day]) acc[day] = 0;
        acc[day] += workout.duration;
        return acc;
    }, {});
    
    return Object.entries(dataByDay).map(([day, duration]) => ({ day, duration }));

  }, [state.workouts]);

  const renderChart = (data: { day: string; duration: number }[], timeRange: string) => (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <BarChart accessibilityLayer data={data}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="day"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
        />
        <YAxis
          dataKey="duration"
          tickLine={false}
          axisLine={false}
          tickMargin={10}
          label={{ value: 'Minutes', angle: -90, position: 'insideLeft', offset: -5 }}
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="duration" fill="var(--color-duration)" radius={4} />
      </BarChart>
    </ChartContainer>
  );

  return (
    <Card className="animate-in fade-in-0 slide-in-from-bottom-4 duration-500 delay-100">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <TrendingUp className="h-6 w-6" />
          Progress Visualization
        </CardTitle>
        <CardDescription>
          Your workout trends over time. Keep up the great work!
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="weekly">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="weekly">This Week</TabsTrigger>
            <TabsTrigger value="monthly">This Month</TabsTrigger>
          </TabsList>
          <TabsContent value="weekly">
            {renderChart(weeklyData, "week")}
          </TabsContent>
          <TabsContent value="monthly">
            {renderChart(monthlyData, "month")}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
