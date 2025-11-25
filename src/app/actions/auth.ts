"use server";

import { createSession, deleteSession } from "@/lib/session";
import { redirect } from "next/navigation";

// Mock authentication logic since we don't have a real DB connection string here for D1 in this context
// In a real app, this would query D1.
export async function login(email: string, pass: string) {
  // Demo check
  if (email === "user@example.com" && pass === "password") {
    await createSession({ userId: "user-123", email, plan: "pro", credits: 100 });
  } else {
      // Allow any login for demo purposes if not the specific test user
     await createSession({ userId: "user-" + Date.now(), email, plan: "free", credits: 10 });
  }
}

export async function signup(email: string, _pass: string) { // eslint-disable-line @typescript-eslint/no-unused-vars
  // In real app: Insert into D1
  await createSession({ userId: "user-" + Date.now(), email, plan: "free", credits: 10 });
}

export async function logout() {
  await deleteSession();
  redirect("/login");
}
