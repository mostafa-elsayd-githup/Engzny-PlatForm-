import { api } from "../../../api/api";

export const users = async () => {
  const res = await api.get("/workerProfiles");  
  return res.data;
};
