import { api } from "../../../api/api";
import type { ApplicantType } from "../../../Types/admin/ApplicantCard";

export const getApplication = async () => {
  const res = await api.get<ApplicantType[]>("/workerApplicants");
  return res.data;
};
