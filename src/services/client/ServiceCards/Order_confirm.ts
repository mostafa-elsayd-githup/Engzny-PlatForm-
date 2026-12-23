import { supabase } from "../../../supabase/supabaseClient";
import type { OrderFormValues } from "../../../Types/cliient/orderFormInterFace";

export const orderConfirm = async (order: OrderFormValues) => {
  const { data, error } = await supabase
    .from("orders")
    .insert({
      address: order.address,
      phone: order.phone,
      notes: order.notes,
      visitSlot: order.visitSlot,
      service_id: order.itemId,
      status: "pending",
    })
    .select("*")
    .single();
  if (error) throw new Error(error.message);
  return data;
};
