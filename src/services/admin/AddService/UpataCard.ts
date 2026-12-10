import { api } from "../../../api/api";
import type { ServiceItem } from "../../../Types/admin/AddServiceFormType";

export const sendUpdatedServiceToServer = async ({
  id,
  data,
}: {
  id: string | number;
  data: Partial<ServiceItem>;
}) => {
  const res = await api.patch(
    `/services?id=eq.${id}`,
    {
      ...data,
      rating: null,
      reviews_count: null,
    },
    {
      headers: {
        Prefer: "return=representation",
      },
    },
  );
  console.log(res);
  return res.data;
};
