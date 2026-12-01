
import { supabase } from "./supabase";
import { ensureAnonymousUser } from "./auth";

export async function getReminders(roomId: string) {
  await ensureAnonymousUser();

  const { data, error } = await supabase
    .from("reminders")
    .select("*")
    .eq("room_id", roomId)
    .order("remind_at", { ascending: true });

  if (error) throw error;

  return data;
}

export async function addReminder(
  roomId: string,
  title: string,
  remindAt: string
) {
  await ensureAnonymousUser();

  const { error } = await supabase
    .from("reminders")
    .insert({
      room_id: roomId,
      title: title.trim(),
      remind_at: remindAt,
    });

  if (error) throw error;
}

export async function deleteReminder(id: string) {
  const { error } = await supabase
    .from("reminders")
    .delete()
    .eq("id", id);

  if (error) throw error;
}
