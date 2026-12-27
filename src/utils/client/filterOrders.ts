import type { OrderFormValues } from "../../Types/cliient/orderFormInterFace";
import { STATUS_FILTER_MAP } from "../Arrays/client/FilterBtn";

export const FilterOrder = (data: OrderFormValues[], btnstatus:string) => {

  if (!data) return [];
  const targetStatus = STATUS_FILTER_MAP[btnstatus];

  if (!targetStatus) return data;
  const filteredOrders = data.filter((order) => order.status === targetStatus);
  return filteredOrders;
};
