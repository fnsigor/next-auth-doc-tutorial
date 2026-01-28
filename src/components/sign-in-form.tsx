"use client";

import { handleSignIn } from "@/components/actions";
import { toast } from "sonner";
import { useTransition } from "react";

export function SignInForm() {
  const [isPending, startTransition] = useTransition();

  async function onSubmit(formData: FormData) {
    startTransition(async () => {
      const result = await handleSignIn(formData);
      if (result?.error) {
        toast.error("Credenciais inválidas");
      }
    });
  }

  return (
    <form action={onSubmit} className="space-y-6">
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">
          Email
          <input
            name="email"
            type="email"
            className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
            placeholder="seu@email.com"
            required
          />
        </label>
      </div>
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">
          Password
          <input
            name="password"
            type="password"
            className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
            placeholder="••••••••"
            required
          />
        </label>
      </div>
      <button
        type="submit"
        disabled={isPending}
        className="cursor-pointer w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
      >
        {isPending ? "Entrando..." : "Sign In"}
      </button>
    </form>
  );
}
