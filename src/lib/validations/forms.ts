import { z } from "zod";

export const stakeholderSchema = z.object({
  name: z.string().min(1),
  organization: z.string().min(1),
  email: z.email(),
  message: z.string().min(10),
});

export const csrSchema = z.object({
  companyName: z.string().min(1),
  contactPerson: z.string().min(1),
  email: z.email(),
  projectIdea: z.string().min(10),
});

export const volunteerSchema = z.object({
  name: z.string().min(1),
  email: z.email(),
  skills: z.string().min(1),
  availability: z.enum(["weekends", "evenings", "fulltime", "remote"]),
});

export const suggestionBoxSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.email("Valid email is required"),
  suggestion: z
    .string()
    .min(10, "Suggestion must be at least 10 characters"),
});