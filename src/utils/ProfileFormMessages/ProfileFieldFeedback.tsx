import { useWatch } from "react-hook-form";
import type {
  FieldFeedbackProps,
  profileInterface,
} from "../../Types/cliient/profileInterface";
import { getLiveProfileHints } from "../client/profileForm";

export function ProfileFieldFeedback({
  control,
  name,
  error,
}: FieldFeedbackProps) {
  const value = useWatch({ control, name });

  const hints = getLiveProfileHints({
    [name]: value,
  } as Partial<profileInterface>);

  const errorMessage = error?.message;
  const hintMessage = !errorMessage ? hints[name] : undefined;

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
