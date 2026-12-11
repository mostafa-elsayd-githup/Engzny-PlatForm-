import { api } from "../../../api/api";

export const deleted = async (item: string) => {
  const res = await api.delete(`/services?id=eq.${item}`);
  return res.data;
};
