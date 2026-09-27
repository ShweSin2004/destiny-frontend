"use client";
import { signOut } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function logout() {
  const router = useRouter();
  const handleLogout = async () => {
    signOut({ redirect: false }).then(() => router.push("/"));
  };

  handleLogout();
  return <div>logging out...</div>;
}
