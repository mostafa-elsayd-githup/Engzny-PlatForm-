import { authApi } from "../../api/authApi";

const TOKEN_KEY = "Engzny_hub_access_token";
export const LogoutBtn = async () => {
  const token = localStorage.getItem(TOKEN_KEY);
  localStorage.removeItem(TOKEN_KEY);
  if (!token) return;
  await authApi.post(
    "/logout",
    {},
    { headers: { Authorization: `Bearer ${token}` } },
  );
};
