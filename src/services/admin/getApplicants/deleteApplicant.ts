import { api } from "../../../api/api";

export const deleteApplicant = async (id: string) => {
  await api.delete(`/workerApplicants?id=eq.${id}`);
  
};
