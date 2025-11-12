"use client";

import { useApp } from "@/lib/state";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Dumbbell } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { useToast } from "@/hooks/use-toast";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const workoutFormSchema = z.object({
  type: z.string().min(1, { message: "Please select a workout type." }),
  duration: z.coerce.number().min(1, { message: "Duration must be at least 1 minute." }),
  intensity: z.number().min(1).max(10),
});

const workoutTypes = ["Running", "Weightlifting", "Yoga", "Cycling", "Swimming", "HIIT", "Other"];

export default function LogWorkout() {
  const { dispatch } = useApp();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof workoutFormSchema>>({
    resolver: zodResolver(workoutFormSchema),
    defaultValues: {
      type: "",
      duration: 30,
      intensity: 5,
    },
  });

  function onSubmit(values: z.infer<typeof workoutFormSchema>) {
    const newWorkout = {
      ...values,
      id: new Date().toISOString(),
      date: new Date(),
      intensity: values.intensity,
    };
    dispatch({ type: "ADD_WORKOUT", payload: newWorkout });
    toast({
      title: "Workout Logged!",
      description: `Great job on your ${values.duration}-minute ${values.type} session!`,
    });
    form.reset();
  }

  return (
    <Card className="animate-in fade-in-0 slide-in-from-bottom-4 duration-500 delay-200">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <Dumbbell className="h-6 w-6" />
          Log a Workout
        </CardTitle>
        <CardDescription>
          Record your fitness activities to track your progress.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Workout Type</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a workout" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {workoutTypes.map(type => (
                        <SelectItem key={type} value={type}>{type}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="duration"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Duration (minutes)</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="e.g., 30" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="intensity"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Intensity (1-10)</FormLabel>
                  <FormControl>
                    <div className="flex items-center gap-4">
                      <Slider
                        min={1}
                        max={10}
                        step={1}
                        value={[field.value]}
                        onValueChange={(value) => field.onChange(value[0])}
                      />
                       <span className="font-bold text-primary w-6 text-center">{field.value}</span>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full">Log Session</Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
