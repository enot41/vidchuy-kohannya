
import { supabase } from "./supabase";
import { ensureAnonymousUser } from "./auth";

export async function getShoppingItems(roomId: string) {
  await ensureAnonymousUser();

  const { data, error } = await supabase
    .from("shopping_items")
    .select("*")
    .eq("room_id", roomId)
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data;
}

export async function addShoppingItem(roomId: string, title: string) {
  await ensureAnonymousUser();

  const { error } = await supabase
    .from("shopping_items")
    .insert({
      room_id: roomId,
      title: title.trim(),
      is_done: false,
    });

  if (error) throw error;
}

export async function toggleShoppingItem(id: string, isDone: boolean) {
  const { error } = await supabase
    .from("shopping_items")
    .update({ is_done: !isDone })
    .eq("id", id);

  if (error) throw error;
}

export async function deleteShoppingItem(id: string) {
  const { error } = await supabase
    .from("shopping_items")
    .delete()
    .eq("id", id);

  if (error) throw error;
}
