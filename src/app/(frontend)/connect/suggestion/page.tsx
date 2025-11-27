"use client";

import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const formSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.email("Valid email is required"),
  suggestion: z.string().min(10, "Suggestion must be at least 10 characters"),
});

type FormData = z.infer<typeof formSchema>;

export default function SuggestionPage() {
  return (
    <main className="min-h-screen bg-white py-16 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto text-center space-y-4"
      >
        <h1 className="text-4xl font-bold text-[#3e6548]">
          Share Your Suggestions
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Project Swabhimaan thrives on your ideas. Help us grow by sharing your
          thoughts below.
        </p>
      </motion.div>

      <div className="max-w-3xl mx-auto mt-10">
        <SuggestionBox />
      </div>
    </main>
  );
}

function SuggestionBox() {
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      suggestion: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    try {
      const res = await fetch("/api/forms/suggestion-box", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();
      if (result.success) {
        setSubmitted(true);
        form.reset();
      } else {
        alert("Error: " + result.error);
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      console.error(err);
      alert("Something went wrong.");
    }
  };

  if (submitted) {
    return (
      <Card className="border bg-white shadow rounded-2xl">
        <CardContent className="py-10 text-center space-y-3">
          <h3 className="text-xl font-semibold text-[#3e6548]">
            Thank you for your suggestion!
          </h3>
          <p className="text-gray-600 text-sm max-w-md mx-auto">
            Your feedback helps us serve our community better.
          </p>
          <Button
            variant="outline"
            onClick={() => setSubmitted(false)}
            className="mt-4 border-[#3e6548] text-[#3e6548] hover:bg-[#f2f7f2]"
          >
            Submit Another
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border bg-white shadow rounded-2xl">
      <CardHeader className="text-center pb-4">
        <CardTitle className="text-2xl font-semibold text-[#3e6548]">
          Suggestion Box
        </CardTitle>
        <p className="text-sm text-gray-600">
          Your words can make a difference{" "}
        </p>
      </CardHeader>

      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-gray-700">Full Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Your name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-gray-700">Email</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      placeholder="you@example.com"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="suggestion"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-gray-700">Suggestion</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Your idea here..."
                      className="min-h-[120px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              className="w-full bg-[#3e6548] hover:bg-[#35563e] text-white font-medium rounded-lg"
              disabled={form.formState.isSubmitting}
            >
              {form.formState.isSubmitting ? "Submitting..." : "Submit"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
