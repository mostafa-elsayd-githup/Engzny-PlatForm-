import { api } from "../../../api/api";
import type { AddServiceFormType } from "../../../Types/admin/AddServiceFormType";
const TOKEN_KEY = "Engzny_hub_access_token";
const TABLE = "/services";
export const onSubmitService = async (serviceData: AddServiceFormType) => {
  const token = localStorage.getItem(TOKEN_KEY);
  await api.post(
    TABLE,
    { ...serviceData, worker_id: null },
    {
      headers: { Authorization: `Bearer ${token}` },
    },
  );
};

export const getService = async () => {
  const token = localStorage.getItem(TOKEN_KEY);
  const { data } = await api.get(TABLE, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return data;
};
