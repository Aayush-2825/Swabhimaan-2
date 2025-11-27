"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Sparkles } from "lucide-react";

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
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  stakeholderSchema,
  csrSchema,
  volunteerSchema,
} from "@/lib/validations/forms";

import type { z } from "zod";

type StakeholderFormType = z.infer<typeof stakeholderSchema>;
type CSRFormType = z.infer<typeof csrSchema>;
type VolunteerFormType = z.infer<typeof volunteerSchema>;

export default function JoinUsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-emerald-50/20 py-8 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-5xl mx-auto">
        <Hero />
        <Card className="border rounded-3xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-slate-50 to-blue-50/50 p-6 border-b">
            <Tabs defaultValue="stakeholder" className="w-full">
              <TabsList className="grid grid-cols-3">
                <TabsTrigger value="stakeholder">Stakeholders</TabsTrigger>
                <TabsTrigger value="csr">CSR Partners</TabsTrigger>
                <TabsTrigger value="volunteer">Volunteers</TabsTrigger>
              </TabsList>

              <div className="p-6">
                <TabsContent value="stakeholder">
                  <StakeholderForm />
                </TabsContent>

                <TabsContent value="csr">
                  <CSRForm />
                </TabsContent>

                <TabsContent value="volunteer">
                  <VolunteerForm />
                </TabsContent>
              </div>
            </Tabs>
          </div>
        </Card>
      </div>
    </div>
  );
}

/* -------------------- Hero -------------------- */
function Hero() {
  return (
    <div className="text-center mb-8 sm:mb-12">
      <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-2xl shadow-lg mb-4">
        <Sparkles className="w-7 h-7 text-white" />
      </div>
      <h1 className="text-4xl font-bold text-slate-900 mb-3">
        Join Our Movement
      </h1>
      <p className="text-lg text-slate-600 max-w-2xl mx-auto">
        Partner with us as a stakeholder, CSR collaborator, or volunteer to
        create lasting impact.
      </p>
    </div>
  );
}

/* ---------------- Stakeholder Form ---------------- */
function StakeholderForm() {
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const form = useForm<StakeholderFormType>({
    resolver: zodResolver(stakeholderSchema),
    defaultValues: { name: "", organization: "", email: "", message: "" },
  });

  const onSubmit = async (data: StakeholderFormType) => {
    setStatusMsg(null);
    try {
      setLoading(true);
      const res = await fetch("/api/forms/stakeholder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const json = await res.json();
      if (!res.ok || !json?.success) {
        throw new Error(json?.error ?? "Submission failed");
      }

      setStatusMsg("Thank you! Your stakeholder request has been submitted.");
      form.reset();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      setStatusMsg(`Error: ${err?.message ?? "Something went wrong"}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <SectionHeader
          title="Connect as a Stakeholder"
          desc="Join us in shaping policy and driving strategic initiatives."
        />

        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Full Name *</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Dr. Anjali Mehta" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="organization"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Organization *</FormLabel>
              <FormControl>
                <Input
                  placeholder="e.g., Ministry of Tribal Affairs"
                  {...field}
                />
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
              <FormLabel>Email Address *</FormLabel>
              <FormControl>
                <Input
                  type="email"
                  placeholder="your.email@example.com"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>How would you like to collaborate? *</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="e.g., Strategic advisory, policy support..."
                  className="min-h-[100px]"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Submitting..." : "Submit"}
          </Button>
          {statusMsg && (
            <p
              className={`mt-3 text-sm ${
                statusMsg.startsWith("Error")
                  ? "text-rose-600"
                  : "text-emerald-700"
              }`}
            >
              {statusMsg}
            </p>
          )}
        </div>
      </form>
    </Form>
  );
}

/* ---------------- CSR Form ---------------- */
function CSRForm() {
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const form = useForm<CSRFormType>({
    resolver: zodResolver(csrSchema),
    defaultValues: {
      companyName: "",
      contactPerson: "",
      email: "",
      projectIdea: "",
    },
  });

  const onSubmit = async (data: CSRFormType) => {
    setStatusMsg(null);
    try {
      setLoading(true);

      const res = await fetch("/api/forms/csr", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const json = await res.json();
      if (!res.ok || !json?.success) {
        throw new Error(json?.error ?? "Submission failed");
      }

      setStatusMsg("CSR proposal submitted successfully.");
      form.reset();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      setStatusMsg(`Error: ${err?.message ?? "Something went wrong"}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <SectionHeader
          title="Propose a CSR Partnership"
          desc="Let us create sustainable social impact together."
        />

        <FormField
          control={form.control}
          name="companyName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Company Name *</FormLabel>
              <FormControl>
                <Input placeholder="e.g., ABC Enterprises Ltd." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="contactPerson"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Contact Person *</FormLabel>
              <FormControl>
                <Input placeholder="Your full name" {...field} />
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
              <FormLabel>Email Address *</FormLabel>
              <FormControl>
                <Input type="email" placeholder="csr@company.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="projectIdea"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Project Idea or Area of Interest *</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="e.g., Tribal women's MSMEs, Bamboo value chain..."
                  className="min-h-[100px]"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Submitting..." : "Submit"}
          </Button>
          {statusMsg && (
            <p
              className={`mt-3 text-sm ${
                statusMsg.startsWith("Error")
                  ? "text-rose-600"
                  : "text-emerald-700"
              }`}
            >
              {statusMsg}
            </p>
          )}
        </div>
      </form>
    </Form>
  );
}

/* ---------------- Volunteer Form ---------------- */
function VolunteerForm() {
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const form = useForm<VolunteerFormType>({
    resolver: zodResolver(volunteerSchema),
    defaultValues: { name: "", email: "", skills: "", availability: undefined },
  });

  const onSubmit = async (data: VolunteerFormType) => {
    setStatusMsg(null);
    try {
      setLoading(true);

      const res = await fetch("/api/forms/volunteer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const json = await res.json();
      if (!res.ok || !json?.success) {
        throw new Error(json?.error ?? "Submission failed");
      }

      setStatusMsg("Volunteer application submitted! We'll be in touch.");
      form.reset();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      setStatusMsg(`Error: ${err?.message ?? "Something went wrong"}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <SectionHeader
          title="Apply to Volunteer"
          desc="Make a difference with your time and skills."
        />

        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Full Name *</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Rahul Sharma" {...field} />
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
              <FormLabel>Email Address *</FormLabel>
              <FormControl>
                <Input type="email" placeholder="you@email.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="skills"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Skills or Expertise *</FormLabel>
              <FormControl>
                <Input
                  placeholder="e.g., Teaching, Design, Agriculture..."
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="availability"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Availability *</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your availability" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="weekends">Weekends</SelectItem>
                  <SelectItem value="evenings">Evenings (Mon–Fri)</SelectItem>
                  <SelectItem value="fulltime">
                    Full-time (internship)
                  </SelectItem>
                  <SelectItem value="remote">Remote support</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <div>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Submitting..." : "Apply Now"}
          </Button>
          {statusMsg && (
            <p
              className={`mt-3 text-sm ${
                statusMsg.startsWith("Error")
                  ? "text-rose-600"
                  : "text-emerald-700"
              }`}
            >
              {statusMsg}
            </p>
          )}
        </div>
      </form>
    </Form>
  );
}

/* ---------------- SectionHeader ---------------- */
function SectionHeader({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="mb-4">
      <h3 className="text-lg font-bold text-slate-900">{title}</h3>
      <p className="text-sm text-slate-600">{desc}</p>
    </div>
  );
}
