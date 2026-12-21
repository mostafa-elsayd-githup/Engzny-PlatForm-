import { supabase } from "../../../supabase/supabaseClient";

export const checkInviteToken = async (inviteToken: string) => {
  if (!inviteToken?.trim()) return false;
  const { data, error } = await supabase
    .from("workerApplicants")
    .select("*")
    .eq("token", inviteToken)
    .eq("status", "approved")
    .eq("active", true)
    .eq("is_token_use", true)
    .maybeSingle();

  if (error) throw new Error(error.message);
  return data;
};
