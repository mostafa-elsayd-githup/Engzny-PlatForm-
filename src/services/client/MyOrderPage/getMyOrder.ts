import { supabase } from "../../../supabase/supabaseClient";
import type { OrderFormValues } from "../../../Types/cliient/orderFormInterFace";

const getUser = async () => {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    throw new Error("عليك تسجيل الدخول اولا");
  }
  return user.id;
};

export const getuser_order = async (): Promise<OrderFormValues[]> => {
  const userId = await getUser();

  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .eq("client_id", userId)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []) as OrderFormValues[];
};

export const getServiceData = async () => {
  const orders = await getuser_order();
  if (orders.length === 0) return [];

  const serviceIds = [
    ...new Set(
      orders
        .map((order) => order.service_id)
        .filter((id): id is string => Boolean(id)),
    ),
  ];

  if (serviceIds.length === 0) {
    return orders.map((order) => ({
      ...order,
      category: "خدمة صيانة",
      price: 0,
    }));
  }

  const { data: services, error } = await supabase
    .from("services")
    .select("id, category, price")
    .in("id", serviceIds);

  if (error) {
    throw new Error(error.message);
  }

  const serviceMap = new Map(
    (services ?? []).map((service) => [service.id, service]),
  );

  return orders.map((order) => {
    const service = serviceMap.get(order.service_id);
    return {
      ...order,
      category: service?.category ?? "خدمة صيانة",
      price: service?.price ?? 0,
    };
  });
};