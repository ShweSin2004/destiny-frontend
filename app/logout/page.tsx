"use client";

import { signOut } from "next-auth/react";
import { useEffect } from "react";

export default function logout() {
  useEffect(() => {
    signOut();
  }, []);
  return <div>logging out...</div>;
}
