import { supabase } from "../../../supabase/supabaseClient";
import type { CreateOrderInput } from "../../../Types/cliient/orderFormInterFace";

const getOrderPrice = async (order: CreateOrderInput) => {
  const { data, error } = await supabase
    .from("services")
    .select("category, price")
    .eq("id", order.itemId)
    .single();

  if (error) {
    throw new Error(error.message);
  }
  return data;
};
export const orderConfirm = async (order: CreateOrderInput) => {
  const orderprice = await getOrderPrice(order);

  const { data, error } = await supabase
    .from("orders")
    .insert({
      address: order.address,
      phone: order.phone,
      notes: order.notes,
      visitSlot: order.visitSlot,
      service_id: order.itemId,
      category: orderprice?.category,
      price: orderprice?.price,
      status: "pending",
    })
    .select("*")
    .single();
  if (error) throw new Error(error.message);
  return data;
};
