import { DefaultSession, DefaultUser } from "next-auth";
import { JWT, DefaultJWT } from "next-auth/jwt";

declare module "next-auth" {
  interface Session extends DefaultSession {
    accessToken?: string;
    refreshToken?: string;
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
      role?: string;
      isBlocked?: boolean;
      firstAccess?: boolean;
      workflowEnabled?: boolean;
      createdAt?: string;
      updatedAt?: string;
      employee?: any;
    } & DefaultSession["user"];
  }

  interface User extends DefaultUser {
    accessToken?: string;
    refreshToken?: string;
    role?: string;
    isBlocked?: boolean;
    firstAccess?: boolean;
    workflowEnabled?: boolean;
    createdAt?: string;
    updatedAt?: string;
    employee?: any;
  }
}

declare module "next-auth/jwt" {
  interface JWT extends DefaultJWT {
    accessToken?: string;
    refreshToken?: string;
    id?: string;
    role?: string;
    isBlocked?: boolean;
    firstAccess?: boolean;
    workflowEnabled?: boolean;
    createdAt?: string;
    updatedAt?: string;
    employee?: any;
  }
}
