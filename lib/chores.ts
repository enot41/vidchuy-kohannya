
import { supabase } from "./supabase";
import { ensureAnonymousUser } from "./auth";

export async function getChores(roomId: string) {
  await ensureAnonymousUser();

  const { data, error } = await supabase
    .from("chores")
    .select("*")
    .eq("room_id", roomId)
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data;
}

export async function addChore(
  roomId: string,
  title: string,
  assignedTo: string | null,
  dueDate: string | null
) {
  const user = await ensureAnonymousUser();

  const { error } = await supabase
    .from("chores")
    .insert({
      room_id: roomId,
      title: title.trim(),
      assigned_to: assignedTo || user.id,
      due_date: dueDate || null,
      is_done: false,
    });

  if (error) throw error;
}

export async function toggleChore(id: string, isDone: boolean) {
  const { error } = await supabase
    .from("chores")
    .update({ is_done: !isDone })
    .eq("id", id);

  if (error) throw error;
}

export async function deleteChore(id: string) {
  const { error } = await supabase
    .from("chores")
    .delete()
    .eq("id", id);

  if (error) throw error;
}
