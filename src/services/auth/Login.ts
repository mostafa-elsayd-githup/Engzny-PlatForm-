import { api } from "../../api/api";
import { authApi } from "../../api/authApi";
import type { LoginFormInputs } from "../../Types/authFormInputs";

const TOKEN_KEY = "Engzny_hub_access_token";

export const login = async (loginData: LoginFormInputs) => {
  const { data: authData } = await authApi.post("/token?grant_type=password", {
    email: loginData.email.trim(),
    password: loginData.password,
  });

  const token: string | undefined = authData?.access_token;
  if (!token) {
    throw new Error("لم يتم استلام رمز الدخول من الخادم");
  }
  localStorage.setItem(TOKEN_KEY, token);
  const userId: string | undefined = authData?.user?.id;
  const { data: profile } = await api.get("/profiles", {
    params: {
      id: `eq.${userId}`,
      select: "*",
    },
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
  return { token, profile };
};
