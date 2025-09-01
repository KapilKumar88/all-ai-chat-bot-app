import { object, string } from "zod";

export const loginSchema = object({
  email: string().trim().min(1, "Email is required").email("Invalid email"),
  password: string().trim().min(1, "Password is required"),
});

export const registerSchema = object({
  email: string()
    .trim()
    .min(1, "Email is required")
    .email("Invalid email")
    .default("Invalid Email"),
  fullName: string().trim().min(1, "Full Name is required"),
  password: string()
    .trim()
    .min(1, "Password is required")
    .min(8, "Password must be more than 8 characters")
    .max(32, "Password must be less than 32 characters"),
  confirmPassword: string()
    .trim()
    .min(1, "Confirm Password is required")
    .min(8, "Confirm Password must be more than 8 characters")
    .max(32, "Confirm Password must be less than 32 characters"),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"], // path of error
});
