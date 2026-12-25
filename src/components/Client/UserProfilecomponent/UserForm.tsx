import { useForm } from "react-hook-form";
import {
  Building2,
  CheckCircle,
  Edit,
  LoaderCircle,
  MapPin,
  MessageCircleMore,
  Phone,
  User,
} from "lucide-react";
import {
  EditMoodStyle,
  Field,
  inputClass,
  Section,
} from "../../../utils/client/UserProfileForm";
import { zodResolver } from "@hookform/resolvers/zod";
import type { profileInterface } from "../../../Types/cliient/profileInterface";
import { profileSchema } from "../../../Schema/client/profileForm";
import { useUpdateProfileUser } from "../../../Hooks/client/useProfileForm/useUpdateProfileUser";
import { ProfileFieldFeedback } from "../../../utils/ProfileFormMessages/ProfileFieldFeedback";
import { useProfileUser } from "../../../Hooks/client/useProfileForm/useGetProfileUser";
import { useEffect, useState } from "react";
import { update_UserProfile } from "../../../utils/client/updataUserProfile";
import { UserFormSkeleton } from "../../UI/SkeletonComponent/UserFormSkeleton";

function UserForm() {
  const [inptuDisabled, setDisablrd] = useState<boolean>(true);
  const {
    handleSubmit,
    register,
    reset,
    control,
    formState: { errors, dirtyFields, isDirty },
  } = useForm<profileInterface>({
    resolver: zodResolver(profileSchema),
    shouldFocusError: true,
  });

  const { mutate: updataForm, isPending } = useUpdateProfileUser();
  const { data } = useProfileUser();
  const onSubmit = async (profileData: profileInterface) => {
    if (!data) return;
    const payload = await update_UserProfile(profileData, dirtyFields, data);
    if (payload) updataForm(payload);
    if(!isPending) setDisablrd(true);
  };

  useEffect(() => {
    if (data) {
      reset(data);
    }
  }, [data, reset]);
  if (!data) return <UserFormSkeleton />;
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="my-4 space-y-4 text-start"
    >
      <Section
        title="البيانات الأساسية"
        description="الاسم ورقم الهاتف اللي الفني هيتواصل معاك بيهم."
      >
        <Field id="name" label="الاسم الكامل" icon={User}>
          <input
            id="name"
            type="text"
            required
            disabled={inptuDisabled}
            autoComplete="name"
            placeholder={`${data?.fullName ?? "مصطفى السيد"}`}
            className={`${inputClass} ${inptuDisabled ? "" : EditMoodStyle}`}
            {...register("fullName")}
          />
          <ProfileFieldFeedback
            control={control}
            name="fullName"
            error={errors.fullName}
          />
        </Field>

        <Field id="phone" label="رقم الهاتف" icon={Phone}>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            disabled={inptuDisabled}
            placeholder={`${data?.phone ?? "01xxxxxxxxx"}`}
            className={`${inputClass} ${inptuDisabled ? "" : EditMoodStyle}`}
            {...register("phone")}
          />
          <ProfileFieldFeedback
            control={control}
            name="phone"
            error={errors.phone}
          />
        </Field>
        <Field id="whatsApp" label="واتس اب" icon={MessageCircleMore}>
          <input
            id="whatsApp"
            type="tel"
            disabled={inptuDisabled}
            autoComplete="tel"
            placeholder={`${data?.phone ?? "01xxxxxxxxx"}`}
            className={`${inputClass} ${inptuDisabled ? "" : EditMoodStyle}`}
            {...register("whatsApp")}
          />
          <ProfileFieldFeedback
            control={control}
            name="whatsApp"
            error={errors.whatsApp}
          />
        </Field>
      </Section>

      <Section
        title="العنوان وتفاصيل الوصول"
        description="كل ما العنوان يبقى أوضح، الفني هيوصلك أسرع."
      >
        <Field id="city" label="المحافظة / المدينة" icon={MapPin}>
          <input
            id="city"
            type="text"
            disabled={inptuDisabled}
            placeholder={`${data?.city ?? "المنوفية - الباجور"}`}
            className={`${inputClass} ${inptuDisabled ? "" : EditMoodStyle}`}
            {...register("city")}
          />
          <ProfileFieldFeedback
            control={control}
            name="city"
            error={errors.city}
          />
        </Field>

        <Field id="address" label="العنوان الرئيسي" icon={MapPin}>
          <input
            id="address"
            type="text"
            disabled={inptuDisabled}
            autoComplete="street-address"
            placeholder={`${data?.address ?? "الباجور - بجوار فيلا السرايا"}`}
            className={`${inputClass} ${inptuDisabled ? "" : EditMoodStyle}`}
            {...register("address")}
          />
          <ProfileFieldFeedback
            control={control}
            name="address"
            error={errors.address}
          />
        </Field>

        <Field
          id="buildingDetails"
          label="تفاصيل العقار وعلامة مميزة"
          icon={Building2}
          wide
        >
          <textarea
            id="buildingDetails"
            rows={3}
            disabled={inptuDisabled}
            placeholder={
              data?.building_details ??
              "عمارة 14، الدور الثالث، شقة 6 — بجوار الصيدلية"
            }
            className={`${inputClass} resize-none ${inptuDisabled ? "" : EditMoodStyle}`}
            {...register("building_details")}
          />
          <ProfileFieldFeedback
            control={control}
            name="building_details"
            error={errors.building_details}
          />
        </Field>
      </Section>

      <div className="flex justify-end gap-4">
        <button
          type="button"
          onClick={() => setDisablrd((val) => !val)}
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-(--BrandEmerald-Color)/40 px-8 py-3 text-sm font-bold text-(--text-primary) transition hover:brightness-110 active:scale-[0.98] sm:w-auto"
        >
          <Edit size={17} />
          تعديل البيانات
        </button>
        <button
          type="submit"
          disabled={!isDirty || isPending || inptuDisabled === true}
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-(--BrandEmerald-Color) px-8 py-3 text-sm font-bold text-(--text-primary) transition hover:brightness-110 active:scale-[0.98] sm:w-auto"
        >
          {isPending ? (
            <>
              <LoaderCircle size={20} className="animate-spin" />
              جارى التعديل
            </>
          ) : (
            <>
              <CheckCircle size={17} />
              حفظ البيانات
            </>
          )}
        </button>
      </div>
    </form>
  );
}

export default UserForm;
