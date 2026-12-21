import { supabase } from "../../supabase/supabaseClient";
import type { WorkerRegisterPayload } from "../../Types/Worker";

export const signUpWorkerAuth = async (email: string, password: string) => {
  const { data: workerAuth, error: authError } = await supabase.auth.signUp({
    email: email.trim(),
    password,
  });

  if (authError) {
    throw new Error(authError.message);
  }

  const userId = workerAuth.user?.id;
  if (!userId) {
    throw new Error("لم يتم إنشاء حساب المصادقة بشكل صحيح");
  }

  return userId;
};
export const upsertWorkerProfile = async (
  userId: string,
  payload: Pick<WorkerRegisterPayload, "fullName" | "role" | "city">,
) => {
  const { error: profileError } = await supabase.from("profiles").upsert(
    {
      id: userId,
      fullName: payload.fullName,
      role: payload.role,
      address: payload.city,
    },
    { onConflict: "id" },
  );

  if (profileError) {
    throw new Error(profileError.message);
  }
};
export const insertWorkerProfile = async (
  userId: string,
  payload: Omit<WorkerRegisterPayload, "password" | "token" | "role">,
) => {
  const { data: workerProfile, error: worekrError } = await supabase
    .from("workerProfiles")
    .insert({
      user_id: userId,
      fullName: payload.fullName,
      age: payload.age,
      phone: payload.phone,
      status: payload.status,
      active: true,
      city: payload.city,
      email: payload.email,
      is_available: payload.is_available,
      specialty: payload.specialty,
      bio: payload.bio,
    })
    .select("*")
    .single();

  if (worekrError) {
    throw new Error(worekrError.message);
  }

  return workerProfile;
};
export const markInviteTokenUsed = async (userToken: string) => {
  const token = userToken.trim();
  if (!token) {
    throw new Error("رمز الدعوة غير موجود");
  }

  const { error } = await supabase
    .from("workerApplicants")
    .update({ is_token_use: true })
    .select("is_token_use")
    .eq("token", token)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }
};

export const workerSginUp = async (data: WorkerRegisterPayload) => {
  const userId = await signUpWorkerAuth(data.email, data.password);

  await upsertWorkerProfile(userId, {
    fullName: data.fullName,
    role: data.role,
    city: data.city,
  });
  const workerProfile = await insertWorkerProfile(userId, data);
  await markInviteTokenUsed(data.token);
  return workerProfile;
};
