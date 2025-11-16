"use client";

import { z } from "zod";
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
import {
  Card,
} from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

// Zod Schemas
const stakeholderSchema = z.object({
  name: z.string().min(1, "Name is required"),
  organization: z.string().min(1, "Organization is required"),
  email: z.string().email("Valid email is required"),
  message: z.string().min(10, "Please share how you'd like to collaborate"),
});

const csrSchema = z.object({
  companyName: z.string().min(1, "Company name is required"),
  contactPerson: z.string().min(1, "Contact person is required"),
  email: z.string().email("Valid email is required"),
  projectIdea: z.string().min(10, "Please describe your project idea"),
});

const volunteerSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Valid email is required"),
  skills: z.string().min(1, "Skills are required"),
  availability: z.enum(["weekends", "evenings", "fulltime", "remote"]),
});

type StakeholderForm = z.infer<typeof stakeholderSchema>;
type CSRForm = z.infer<typeof csrSchema>;
type VolunteerForm = z.infer<typeof volunteerSchema>;

export default function JoinUsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-emerald-50/20 py-8 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-5xl mx-auto">
        {/* Hero Header */}
        <div className="text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-2xl mb-4 shadow-lg">
            <Sparkles className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-3 px-4">
            Join Our Movement
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto px-4">
            Partner with us as a stakeholder, CSR collaborator, or volunteer to create lasting impact.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full mx-auto mt-5"></div>
        </div>

        {/* Tabbed Forms */}
        <Card className="border rounded-2xl sm:rounded-3xl shadow-xl shadow-slate-200/50 overflow-hidden">
          <div className="bg-gradient-to-r from-slate-50 to-blue-50/50 p-4 sm:p-6 border-b border-slate-200">
            <Tabs defaultValue="stakeholder" className="w-full">
              <TabsList className="grid grid-cols-3">
                <TabsTrigger value="stakeholder">Stakeholders</TabsTrigger>
                <TabsTrigger value="csr">CSR Partners</TabsTrigger>
                <TabsTrigger value="volunteer">Volunteers</TabsTrigger>
              </TabsList>

              <div className="p-4 sm:p-6 lg:p-8">
                <TabsContent value="stakeholder" className="mt-0">
                  <StakeholderForm />
                </TabsContent>
                <TabsContent value="csr" className="mt-0">
                  <CSRForm />
                </TabsContent>
                <TabsContent value="volunteer" className="mt-0">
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

// === STAKEHOLDER FORM ===
function StakeholderForm() {
  const form = useForm<StakeholderForm>({
    resolver: zodResolver(stakeholderSchema),
    defaultValues: { name: "", organization: "", email: "", message: "" },
  });

  const onSubmit = (data: StakeholderForm) => {
    console.log("Stakeholder:", data);
    // TODO: API call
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
                <Input placeholder="e.g., Ministry of Tribal Affairs" {...field} />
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
                <Input type="email" placeholder="your.email@example.com" {...field} />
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
        <Button type="submit" className="w-full" disabled>
          Submit Application (Coming Soon)
        </Button>
      </form>
    </Form>
  );
}

// === CSR FORM ===
function CSRForm() {
  const form = useForm<CSRForm>({
    resolver: zodResolver(csrSchema),
    defaultValues: { companyName: "", contactPerson: "", email: "", projectIdea: "" },
  });

  const onSubmit = (data: CSRForm) => {
    console.log("CSR:", data);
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
        <Button type="submit" className="w-full" disabled>
          Submit Proposal (Coming Soon)
        </Button>
      </form>
    </Form>
  );
}

// === VOLUNTEER FORM ===
function VolunteerForm() {
  const form = useForm<VolunteerForm>({
    resolver: zodResolver(volunteerSchema),
    defaultValues: { name: "", email: "", skills: "", availability: undefined },
  });

  const onSubmit = (data: VolunteerForm) => {
    console.log("Volunteer:", data);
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
                <Input placeholder="e.g., Teaching, Design, Agriculture..." {...field} />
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
                  <SelectItem value="fulltime">Full-time (internship)</SelectItem>
                  <SelectItem value="remote">Remote support</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full" disabled>
          Apply Now (Coming Soon)
        </Button>
      </form>
    </Form>
  );
}

// === REUSABLE SUBHEADER ===
function SectionHeader({
  title,
  desc,
}: {
  title: string;
  desc: string;
}) {
  return (
    <div className="mb-5">
      <h3 className="text-lg font-bold text-slate-900">{title}</h3>
      <p className="text-sm text-slate-600">{desc}</p>
    </div>
  );
}