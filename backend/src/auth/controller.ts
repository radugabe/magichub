import type { Request, Response } from "express";
import { registerSchema, loginSchema } from "./validators";
import { asyncHandler } from "../common/asyncHandler";
import { createUser, validateUser, signToken, getMe } from "./service";
import type { AuthRequest } from "./middleware";

export const registerController = asyncHandler(async (req: Request, res: Response) => {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
  const { email, password, name } = parsed.data;
  const user = await createUser(email, password, name);
  res.status(201).json(user);
});

export const loginController = asyncHandler(async (req: Request, res: Response) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
  const { email, password } = parsed.data;

  const user = await validateUser(email, password);
  if (!user) return res.status(401).json({ error: "Invalid credentials" });

  const token = signToken(user.id);
  res.json({ token, user: { id: user.id, email: user.email, name: user.name } });
});

export const meController = asyncHandler(async (req: AuthRequest, res: Response) => {
  const me = await getMe(req.userId!);
  res.json(me);
});
