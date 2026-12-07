"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { addTrackedId, removeTrackedId } from "@/lib/db/tracked";
import { setNotifyPreference, setOnboarded } from "@/lib/db/users";
import { markAllRead } from "@/lib/db/notifications";
import { normalizeStaticId, serverById } from "@/lib/servers";
import { requireUser } from "@/lib/session";

export type ActionState = { error?: string };

/** Онбординг: сервер + Static ID, дальше — в дашборд. */
export async function completeOnboarding(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const user = await requireUser();
  const serverId = String(formData.get("server") ?? "");
  const rawStatic = String(formData.get("static_id") ?? "");
  const label = String(formData.get("label") ?? "").trim() || null;

  if (!serverById(serverId)) return { error: "Выбери сервер из списка." };
  const staticId = normalizeStaticId(rawStatic);
  if (!staticId) return { error: "Static ID выглядит странно. Примеры: 40-553 или 40553." };

  await addTrackedId(user.id, serverId, staticId, label);
  await setOnboarded(user.id);
  revalidatePath("/dashboard");
  redirect("/dashboard");
}

/** Добавить ещё один отслеживаемый ID (из настроек). */
export async function addTrackedAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const user = await requireUser();
  const serverId = String(formData.get("server") ?? "");
  const rawStatic = String(formData.get("static_id") ?? "");
  const label = String(formData.get("label") ?? "").trim() || null;

  if (!serverById(serverId)) return { error: "Выбери сервер из списка." };
  const staticId = normalizeStaticId(rawStatic);
  if (!staticId) return { error: "Static ID выглядит странно. Примеры: 40-553 или 40553." };

  await addTrackedId(user.id, serverId, staticId, label);
  revalidatePath("/dashboard/settings");
  return {};
}

export async function removeTrackedAction(trackedId: number): Promise<void> {
  const user = await requireUser();
  await removeTrackedId(user.id, trackedId);
  revalidatePath("/dashboard/settings");
  revalidatePath("/dashboard");
}

export async function toggleNotifyAction(key: "notify_new_complaint" | "notify_verdict", value: boolean): Promise<void> {
  const user = await requireUser();
  await setNotifyPreference(user.id, key, value);
  revalidatePath("/dashboard/settings");
}

export async function markAllReadAction(): Promise<void> {
  const user = await requireUser();
  await markAllRead(user.id);
  revalidatePath("/dashboard/notifications");
}
