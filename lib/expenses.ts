import { supabase } from "./supabase";
import { ensureAnonymousUser } from "./auth";

export async function getExpenses(roomId: string) {
  await ensureAnonymousUser();

  const { data, error } = await supabase
    .from("expenses")
    .select("*")
    .eq("room_id", roomId)
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data;
}

export async function addExpense(
  roomId: string,
  title: string,
  amount: number
) {
  const user = await ensureAnonymousUser();

  const { error } = await supabase
    .from("expenses")
    .insert({
      room_id: roomId,
      title: title.trim(),
      amount,
      paid_by: user.id,
    });

  if (error) throw error;
}

export async function deleteExpense(id: string) {
  const { error } = await supabase
    .from("expenses")
    .delete()
    .eq("id", id);

  if (error) throw error;
}
