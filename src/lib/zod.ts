import z from "zod";

export const signInSchema = z.object({
  email: z.email("Insira um email valido"),
  password: z.string("Insira a senha"),
});
