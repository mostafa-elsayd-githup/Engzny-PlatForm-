import { api } from "../../api/api";
import { authApi } from "../../api/authApi";
import type { WorkerSignupWithTokenPayload } from "../../Types/Worker";


const getApprovedApplication = async (inviteToken: string) => {
  const { data: applicants } = await api.get("/workerApplicants", {
    params: {
      token: `eq.${inviteToken.trim()}`,
      status: "eq.pending",
      is_used: "eq.false",
      select: "*",
    },
  });

  const applicant = Array.isArray(applicants) ? applicants[0] : null;
  if (!applicant) {
    throw new Error("رمز الدعوة غير صالح أو تم استخدامه مسبقاً");
  }

  return applicant;
};

const createAuthAndProfile = async (
  payload: Omit<WorkerSignupWithTokenPayload, "inviteToken">,
) => {
  const {
    email,
    password,
    active,
    city,
    fullName,
    is_verified,
    role,
    specialty,
    bio,
  } = payload;

  const { data: authData } = await authApi.post("/signup", {
    email,
    password,
  });

  const accessToken: string | undefined = authData?.access_token;
  const userId: string | undefined = authData?.user?.id;
  
  console.log(userId);
  const authHeaders = {
    Prefer: "return=representation",
    ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
  };

  const { data: profile } = await api.post(
    "/profiles",
    {
      ...(userId ? { id: userId } : {}),
      fullName,
      address:city,
      role,
    },
    { headers: authHeaders },
  );

  const { data: workerProfile } = await api.post(
    "/workerProfiles",
    {
      ...(userId ? { user_id: userId } : {}),
      fullName,
      city,
      specialty,
      bio,
      active,
      is_verified,
    },
    { headers: authHeaders },
  );

  return { accessToken, profile, workerProfile };
};

const markInviteTokenAsUsed = async (
  inviteToken: string,
  accessToken?: string,
) => {
  await api.patch(
    "/workerApplicants",
    { is_used: true },
    {
      params: {
        token: `eq.${inviteToken.trim()}`,
      },
      headers: {
        ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      },
    },
  );
};

export const SginupWorkerForm = async (data: WorkerSignupWithTokenPayload) => {
  const { inviteToken, ...registerData } = data;

  if (!inviteToken?.trim()) {
    throw new Error("رمز الدعوة غير موجود");
  }

  const applicant = await getApprovedApplication(inviteToken);

  const { accessToken, profile } = await createAuthAndProfile(registerData);

  await markInviteTokenAsUsed(inviteToken, accessToken);

  return {
    token: accessToken,
    profile,
    applicant,
  };
};
