import { api } from "../../api/api";
import type { wahtappForm } from "../../Types/Worker";

export const WhatsAppForm = async (formData: wahtappForm) => {
   await api.post(
    "/workerApplicants",
    {
      ...formData,
      is_used: false,
      status: "pending",
    }
  );};
