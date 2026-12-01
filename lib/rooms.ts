

import { supabase } from "./supabase";
import { ensureAnonymousUser } from "./auth";

export async function getMyRoom() {
  const user = await ensureAnonymousUser();

  const { data, error } = await supabase
    .from("room_members")
    .select("room_id")
    .eq("user_id", user.id)
    .order("joined_at", { ascending: false })
    .limit(1);

  if (error) throw error;

  if (!data || data.length === 0) {
    return null;
  }

  return data[0].room_id;
}

export async function createRoom(name: string) {
  await ensureAnonymousUser();

  const { data, error } = await supabase.rpc("create_room", {
    p_name: name,
  });

  if (error) throw error;

  const room = Array.isArray(data) ? data[0] : data;

  if (!room?.room_id || !room?.invite_code) {
    throw new Error("Не вдалося отримати код кімнати");
  }

  return {
    roomId: room.room_id,
    inviteCode: room.invite_code,
  };
}

export async function joinRoom(code: string) {
  await ensureAnonymousUser();

  const { data, error } = await supabase.rpc("join_room", {
    p_invite_code: code.trim(),
  });

  if (error) throw error;

  return data;
}

