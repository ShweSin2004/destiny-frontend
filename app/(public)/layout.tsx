import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import React from "react";
import { authOptions } from "../api/auth/[...nextauth]/route";

export default async function PrivateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  if (session?.user) {
    console.log(session.user, "role...........");
    switch (session.user.role) {
      case "ADMIN":
        redirect("/admin-dashboard");
      case "READER":
        redirect("/reader-dashboard");
      default:
        redirect("/services");
    }
  }
  return <>{children}</>;
}
