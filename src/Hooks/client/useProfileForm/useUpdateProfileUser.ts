import { useMutation, useQueryClient } from "@tanstack/react-query";
import { upDatw_profile_form } from "../../../services/client/profilePage/upDatwprofileForm";
import type { profileInterface } from "../../../Types/cliient/profileInterface";
import ErrorMessage from "../../../utils/ToastMessage/ErrorMessage";

export const useUpdateProfileUser = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (formData: profileInterface) => upDatw_profile_form(formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profile"] });
    },
    onError: (error) => {
      ErrorMessage(error.message);
    },
  });
};
