const { z } = require("zod");

const RegisterSchema = z.object({
  email: z.string().email("Invalid email format"),
  name: z.string().min(1, "Name is required").max(100),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

const CreateTeamSchema = z.object({
  name: z.string().min(1).max(50),
  description: z.string().max(500).optional(),
});

const CreateActivitySchema = z.object({
  type: z.enum(["commit", "review", "deploy", "comment", "merge"]),
  title: z.string().min(1).max(200),
  description: z.string().max(1000).optional(),
  metadata: z.record(z.unknown()).optional(),
});

const PaginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

module.exports = {
  RegisterSchema,
  LoginSchema,
  CreateTeamSchema,
  CreateActivitySchema,
  PaginationSchema,
};
