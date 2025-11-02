import { z } from "zod";

export const registerSchema = z.object({
  fullName: z.string().min(1, "Full Name is required"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters long"),

  // Athelete Data
  age: z.number().min(0, "Age must be positive number"),
  gender: z.string().min(0, "Gender is required"),
  height: z.number().min(0, "Height must be positive number"),
  weight: z.number().min(0, "Weight must be positive number"),
  bmi: z.number().min(0, "BMI must be positive number"),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export type RegisterData = z.infer<typeof registerSchema>;
export type LoginData = z.infer<typeof loginSchema>;
