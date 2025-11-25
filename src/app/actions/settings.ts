"use server";

import { revalidatePath } from "next/cache";

export async function updateSettings(formData: FormData) {
  const defaultModel = formData.get("defaultModel") as string;
  const notifications = formData.get("notifications") === "on";

  // In a real app, update D1 'users' table -> 'preferences' column
  // await db.update(users).set({ preferences: JSON.stringify({ defaultModel, notifications }) }).where(...)

  console.log("Settings updated:", { defaultModel, notifications });
  revalidatePath("/settings");
  return { success: true };
}
