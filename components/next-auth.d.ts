import { AccountRole } from "@/api/type";
import NextAuth, { DefaultSession, DefaultUser } from "next-auth";
import { JWT } from "next-auth/jwt";

declare module "next-auth" {
  // 1. Extend the User object (affects the 'user' parameter in jwt/session callbacks)
  interface User {
    id: string;
    role: AccountRole;
    accessToken?: string;
  }

  // 2. Extend the Session object (affects 'session.user' across your app)
  interface Session {
    user: User;
  }
}

declare module "next-auth/jwt" {
  // 3. Extend the JWT token structure so TypeScript knows it contains your custom data
  interface JWT {
    id: string;
    role: AccountRole;
    accessToken?: string;
  }
}
