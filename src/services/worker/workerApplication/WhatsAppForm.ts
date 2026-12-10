import { api } from "../../../api/api";
import type { wahtappForm } from "../../../Types/Worker";

export const WhatsAppForm = async (formData: wahtappForm) => {
  const { data } = await api.post(
    "/workerApplicants",
    {
      ...formData,
      is_used: false,
      status: "pending",
    },
    {
      headers: {
        Prefer: "return=representation",
      },
    },
  );
  return Array.isArray(data) && data.length > 0 ? data[0] : null;
};
