
import { supabase } from "./supabase";
import { ensureAnonymousUser } from "./auth";

export async function getMyProfile() {
  const user = await ensureAnonymousUser();

  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();

  if (error) throw error;

  return data;
}

export async function saveMyProfile(
  displayName: string,
  avatarUrl: string | null
) {
  const user = await ensureAnonymousUser();

  const { error } = await supabase
    .from("profiles")
    .upsert({
      id: user.id,
      display_name: displayName.trim(),
      avatar_url: avatarUrl,
      updated_at: new Date().toISOString(),
    });

  if (error) throw error;
}

export async function getRoomProfiles(roomId: string) {
  await ensureAnonymousUser();

  const { data: members, error: membersError } = await supabase
    .from("room_members")
    .select("user_id")
    .eq("room_id", roomId);

  if (membersError) throw membersError;

  const userIds = members.map((member) => member.user_id);

  if (userIds.length === 0) return [];

  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .in("id", userIds);

  if (error) throw error;

  return data;
}
