import { FormatPrice } from "./FormatPrice";


export const totaleRevenue = (revenues: { price: string }[]): string => {

  const sum = revenues.reduce((acc, revenue) => {
    const numericPrice = Number(revenue.price);
    return Number.isFinite(numericPrice) ? acc + numericPrice : acc;
  }, 0);

  return FormatPrice(sum);
};
