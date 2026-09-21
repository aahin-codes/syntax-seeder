import { z } from "zod";

const reservedUsernames = [
  "admin",
  "root",
  "support",
  "system",
  "api",
  "login",
  "signup",
];

export const RegisterSchema = z.object({
    username:z.string().trim().min(3, "Username must be at least 3 characters").max(25, "Username must be less than 25 characters").regex(
        /^[a-zA-Z0-9_]+$/,
        "Only letters, numbers and underscore are allowed"
      ).refine(
        (value) => !reservedUsernames.includes(value.toLowerCase()),
        "This username is reserved"
      ),
      email: z
      .string()
      .trim()
      .toLowerCase()
      .email("Invalid email address")
      .max(254),
      password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .max(64)
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#^()_+\-=[\]{};':"\\|,.<>/?]).+$/,
        "Password must contain uppercase, lowercase, number and special character"
      ),

    confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  })

export type RegisterInput = z.infer<typeof RegisterSchema>;


export const loginSchema = z.object({
  username:z.string().trim().min(1, "Username is rquired"),
  password:z.string().min(1,"Password is required")

});

export type LoginInput = z.infer<typeof loginSchema>;