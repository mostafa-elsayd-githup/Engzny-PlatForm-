export interface LoginFormInputs {
  email: string;
  password: string;
}
export interface registerInputs extends LoginFormInputs {
  fullName: string;
  address: string;
}
export type FormErrorMessages<T> = Partial<Record<keyof T, string>>;