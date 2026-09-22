import axios from "axios";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export const baseURL = process.env.NEXT_PUBLIC_BASE_URL;

export const authAxios = axios.create({ baseURL });

authAxios.interceptors.request.use(
  async (config) => {
    // 1. Always attach apiKey to authenticated requests
    config.headers["apiKey"] = process.env.NEXT_PUBLIC_API_KEY;

    let accessToken: string | undefined;

    // 2. Runtime detection for NextAuth session
    const isServer = typeof window === "undefined";

    if (isServer) {
      const { getServerSession } = await import("next-auth");
      const session = await getServerSession(authOptions);
      accessToken = session?.user?.accessToken;
    } else {
      const { getSession } = await import("next-auth/react");
      const session = await getSession();
      accessToken = session?.user?.accessToken;
    }

    // 3. Attach Authorization header if token exists
    if (accessToken) {
      config.headers["Authorization"] = `Bearer ${accessToken}`;
    } else {
      console.warn(`[authAxios] Missing access token for request: ${config.url}`);
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default authAxios;