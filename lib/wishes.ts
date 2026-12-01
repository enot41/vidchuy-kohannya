

import { supabase } from "./supabase";
import { ensureAnonymousUser } from "./auth";

export async function getWishes(roomId: string) {
  await ensureAnonymousUser();

  const { data, error } = await supabase
    .from("wishes")
    .select("*")
    .eq("room_id", roomId)
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data;
}

export async function addWish(roomId: string, title: string) {
  const user = await ensureAnonymousUser();

  const { error } = await supabase
    .from("wishes")
    .insert({
      room_id: roomId,
      title: title.trim(),
      owner_id: user.id,
      is_done: false,
    });

  if (error) throw error;
}

export async function toggleWish(id: string, isDone: boolean) {
  const { error } = await supabase
    .from("wishes")
    .update({ is_done: !isDone })
    .eq("id", id);

  if (error) throw error;
}

export async function deleteWish(id: string) {
  const { error } = await supabase
    .from("wishes")
    .delete()
    .eq("id", id);

  if (error) throw error;
}


