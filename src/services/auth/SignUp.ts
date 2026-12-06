import { api } from "../../api/api";
import { authApi } from "../../api/authApi";
import type { registerInputs } from "../../Types/authFormInputs";

export const sginUp = async (data: registerInputs) => {
  const { email, password, fullName, address } = data;

  const { data: authData } = await authApi.post("/signup", {
    email,
    password,
  });
  
  const token = authData?.access_token ?? authData?.session?.access_token;
  const userId = authData?.user.id;
  const { data: profileData } = await api.post(
    "/profiles",
    {
      id: userId,
      email,
      fullName,
      address,
    },
    {
      headers: {
        Prefer: "return=representation",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    },
  );
  return {
    token,
    role: profileData.role ?? "client",
  };
};
