
import { supabase } from "./supabase";
import { ensureAnonymousUser } from "./auth";

export async function getEvents(roomId: string) {
  await ensureAnonymousUser();

  const { data, error } = await supabase
    .from("couple_events")
    .select("*")
    .eq("room_id", roomId)
    .order("event_date", { ascending: true });

  if (error) throw error;

  return data;
}

export async function addEvent(
  roomId: string,
  title: string,
  eventDate: string
) {
  await ensureAnonymousUser();

  const { error } = await supabase
    .from("couple_events")
    .insert({
      room_id: roomId,
      title: title.trim(),
      event_date: eventDate,
    });

  if (error) throw error;
}

export async function deleteEvent(id: string) {
  const { error } = await supabase
    .from("couple_events")
    .delete()
    .eq("id", id);

  if (error) throw error;
}
