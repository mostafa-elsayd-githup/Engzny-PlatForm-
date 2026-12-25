import type {
  dirtyFieldsInterFace,
  profileInterface,
} from "../../Types/cliient/profileInterface";

export const update_UserProfile = (
  profileData: profileInterface,
  dirtyFields: dirtyFieldsInterFace,
  data: profileInterface,
) => {
  const dirtyKeys = Object.keys(dirtyFields) as (keyof profileInterface)[];
  const payload = dirtyKeys.reduce<Partial<profileInterface>>((acc, key) => {
    const upDatetValue = profileData[key];
    const prevDate = data?.[key];
    if (typeof upDatetValue === "string") {
      const trimmed = upDatetValue.trim();
      if (trimmed === "" || trimmed === prevDate) return acc;
      acc[key] = trimmed;
      return acc;
    }
    if (upDatetValue !== undefined && upDatetValue !== prevDate) {
      acc[key] = upDatetValue;
    }
    return acc;

  }, {});
  if (Object.keys(payload).length === 0) {
    return;
  }
  return payload as unknown as profileInterface;
};
