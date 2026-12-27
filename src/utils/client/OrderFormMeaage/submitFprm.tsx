import { useWatch } from "react-hook-form";
import { getLiveOrderHints, type OrderFieldHints } from "../orderValidation";
import type { orderFeedbackProps } from "../../../Types/cliient/profileInterface";

export function OrderFieldFeedback({
  control,
  name,
  error,
}: orderFeedbackProps) {
  const value = useWatch({ control, name });

  const hints = getLiveOrderHints({
    [name]: value,
  }) as Partial<OrderFieldHints>;

  const errorMessage = error?.message;
  const hintMessage = !errorMessage
    ? hints[name as keyof OrderFieldHints]
    : undefined;

  if (errorMessage) {
    return <p className="mt-1 text-xs text-(--error-color)">{errorMessage}</p>;
  }

  if (hintMessage) {
    return (
      <p className="mt-1 text-xs text-(--iconRate-color)/90">{hintMessage}</p>
    );
  }

  return null;
}