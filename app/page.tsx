"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

export default function Home() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "loading") return;

    if (session?.user) {
      router.push("/auth");
    } else {
      router.push("/login-register");
    }
  }, [session, status, router]);

  return <div>Loading...</div>;
}