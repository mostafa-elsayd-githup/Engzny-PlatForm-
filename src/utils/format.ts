import type { ApplicantType } from "../Types/admin/ApplicantCard";

export const date = (value: string) => {
  const parsedDate = new Date(value);
  return parsedDate.toLocaleDateString("ar-EG", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};
export const formatTime = (value: string) => {
  const parsedDate = new Date(value);
  return parsedDate.toLocaleTimeString("ar-EG", {
    hour: "numeric",
    minute: "numeric",
  });
};
export const is_active = (data: ApplicantType[]) => {
  const notActiveAcount = data.filter((item) => item.active === false);
  const activeAcount = data.filter((item) => item.active === true);
  return { notActiveAcount, activeAcount };
};
