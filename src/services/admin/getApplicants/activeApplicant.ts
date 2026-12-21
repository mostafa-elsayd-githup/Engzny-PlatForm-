import { supabase } from "../../../supabase/supabaseClient";
import type { ApplicantType } from "../../../Types/admin/ApplicantCard";

const patchUser = async (userId: string): Promise<ApplicantType> => {
  const { data, error } = await supabase
    .from("workerApplicants")
    .update({
      active: true,
      status: "approved",
    })
    .eq("id", userId)
    .select()
    .single();

  if (error) throw error;
  return data as ApplicantType;
};

const formatPhoneForWhatsApp = (rawPhone: string): string => {
  const digits = rawPhone.replace(/\D/g, "");
  if (digits.startsWith("20")) return digits;
  if (digits.startsWith("0")) return `2${digits}`;
  return digits;
};

const sendActivationWhatsApp = (userData: ApplicantType) => {


  const activationUrl = new URL(
    `/JoinAsWorkerForm?token=${userData.token}`,
    window.location.origin,
  );
  const welcomeMessage = [
    `أهلاً بك${userData?.fullName ? ` يا ${userData?.fullName}` : ""} 👋`,
    "تمت الموافقة على طلب انضمامك وتفعيل حسابك بنجاح.",
    "تفضل بإكمال بيانات التسجيل كعامل عبر الرابط التالي:",
    activationUrl.toString(),
  ].join("\n");
  const formattedPhone = formatPhoneForWhatsApp(userData?.phone);
  const whatsappUrl = `https://wa.me/${formattedPhone}?text=${encodeURIComponent(
    welcomeMessage,
  )}`;

  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  return activationUrl.toString();
};

export const activeUserProfile = async (userId: string) => {
  const userData = await patchUser(userId);
  await sendActivationWhatsApp(userData);
};
