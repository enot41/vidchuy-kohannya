
import { supabase } from "./supabase";
import { ensureAnonymousUser } from "./auth";

export async function getDateIdeas(roomId: string) {
  await ensureAnonymousUser();

  const { data, error } = await supabase
    .from("date_ideas")
    .select("*")
    .eq("room_id", roomId)
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data;
}

export async function addDateIdea(roomId: string, title: string) {
  await ensureAnonymousUser();

  const { error } = await supabase
    .from("date_ideas")
    .insert({
      room_id: roomId,
      title: title.trim(),
      is_done: false,
    });

  if (error) throw error;
}

export async function toggleDateIdea(id: string, isDone: boolean) {
  const { error } = await supabase
    .from("date_ideas")
    .update({ is_done: !isDone })
    .eq("id", id);

  if (error) throw error;
}

export async function deleteDateIdea(id: string) {
  const { error } = await supabase
    .from("date_ideas")
    .delete()
    .eq("id", id);

  if (error) throw error;
}
