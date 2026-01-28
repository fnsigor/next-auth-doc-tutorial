import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { signInSchema } from "@/lib/zod";
import { ZodError } from "zod";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: {
          type: "email",
          label: "Email",
          placeholder: "iguinhoreidelas@gmail.com",
        },
        password: {
          type: "password",
          label: "Senha",
          placeholder: "******",
        },
      },
      //aqui seria a função de login
      authorize: async (credentials) => {
        try {
          let user = null;

          //é recomendado validar credenciais no server side
          const { email, password } = await signInSchema.parseAsync(
            credentials
          );

          const response = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/auth/login`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({ email, password }),
            }
          );

          const data = await response.json();

          console.log({ data });

          if (response.ok) {
            // Retorna o objeto completo com tokens e dados do usuário
            return {
              id: data.user.id,
              name: data.user.name,
              email: data.user.email,
              image: data.user.imageUrl,
              accessToken: data.accessToken,
              refreshToken: data.refreshToken,
              role: data.user.role,
              isBlocked: data.user.isBlocked,
              firstAccess: data.user.firstAccess,
              workflowEnabled: data.user.workflowEnabled,
              createdAt: data.user.createdAt,
              updatedAt: data.user.updatedAt,
              employee: data.user.employee,
            };
          } else {
            throw new Error(data.message);
          }
        } catch (error) {
          console.error({ error });
          if (error instanceof ZodError) {
            // Return `null` to indicate that the credentials are invalid
            return null;
          }

          return null;
        }
      },
    }),
  ],
  pages: {
    signIn: "/login",
  },
  callbacks: {
    authorized: async ({ auth }) => {
      // Logged in users are authenticated, otherwise redirect to login page
      return !!auth;
    },
    jwt: async ({ token, user }) => {
      // Quando o usuário faz login, os dados do `user` são passados aqui
      if (user) {
        token.accessToken = user.accessToken;
        token.refreshToken = user.refreshToken;
        token.id = user.id;
        token.role = user.role;
        token.isBlocked = user.isBlocked;
        token.firstAccess = user.firstAccess;
        token.workflowEnabled = user.workflowEnabled;
        token.createdAt = user.createdAt;
        token.updatedAt = user.updatedAt;
        token.employee = user.employee;
      }
      return token;
    },
    session: async ({ session, token }) => {
      // Inclui os dados do token na sessão
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role;
        session.user.isBlocked = token.isBlocked;
        session.user.firstAccess = token.firstAccess;
        session.user.workflowEnabled = token.workflowEnabled;
        session.user.createdAt = token.createdAt;
        session.user.updatedAt = token.updatedAt;
        session.user.employee = token.employee;
      }
      // Adiciona os tokens à sessão
      session.accessToken = token.accessToken;
      session.refreshToken = token.refreshToken;
      return session;
    },
  },
});
