import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, {
    message: "Password must be at least 6 characters long",
  }),
});
export type LoginFormData = z.infer<typeof loginSchema>;

export const registerSchema = z.object({
    name: z.string().min(3, {
      message: "Name must be at least 3 characters long",
    }),
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, {
      message: "Password must be at least 6 characters long",
    }),
    city: z.string().min(1, {
      message: "City is required",
    }),
    state: z.string().min(1, {
      message: "State is required",
    }),
    confirm_password: z.string().min(6, {
      message: "Password must be at least 6 characters long",
    }),
    role: z.enum(["employer", "jobseeker"], {
  message: "Role is required field",
})

  })
  .refine(({ password, confirm_password }) => password === confirm_password, {
    message: "Passwords must match",
    path:["confirm_password"]
  });
export type RegisterFormData = z.infer<typeof registerSchema>;
