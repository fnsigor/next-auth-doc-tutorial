"use server";

import { signIn, signOut } from "@/auth";
import { redirect } from "next/navigation";

export const handleSignIn = async (formData: FormData) => {
  try {
    const result = await signIn("credentials", formData);
    
    // Se signIn retornou um objeto com error
    if (result && typeof result === "object" && "error" in result) {
      return {
        error: (result as { error?: string }).error || "Credenciais inválidas",
      };
    }
    
    // Se chegou aqui, o login foi bem-sucedido
    redirect("/");
  } catch (error) {
    // NEXT_REDIRECT é um erro especial que precisa ser relançado
    if (error instanceof Error && error.message === "NEXT_REDIRECT") {
      throw error;
    }
    console.error(error);
    // Retorna um objeto com erro em vez de lançar
    return {
      error: error instanceof Error ? error.message : "Erro ao fazer login",
    };
  }
};

export const handleSignOut = async () => {
  await signOut();
  redirect("/login");
};
