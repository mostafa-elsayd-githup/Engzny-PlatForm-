import { useGetApplication } from "../../../Hooks/admin/useApplicants/useGetApplication";
import { date } from "../../../utils/format";
import { Mail, MapPin, Wrench } from "lucide-react";
import { CardSkeleton } from "../../UI/SkeletonComponent/CardSkeleton";
import EmptyState from "../../UI/SkeletonComponent/EmptyState";
import { useFiltering } from "../../../Hooks/admin/useFiltering/filterApplications";
import ActiveBtn from "./ActiveBtn";
import DeleteBtn from "./DeleteBtn";

function ApplicationCard() {
  const { data, isLoading } = useGetApplication();
  const { filtringData } = useFiltering(data ?? []);

  if (filtringData?.length === 0)
    return <EmptyState title={`المستخدم غير موجود`} />;
  if (isLoading) return <CardSkeleton count={5} />;

  return (
    <div className="w-full overflow-x-auto rounded-2xl border border-(--border-color) bg-(--card-surface)">
      <table className="w-full text-sm text-start border-collapse">
        <thead>
          <tr className="border-b border-(--border-color) bg-(--Primary-color) text-xs font-semibold text-(--text-muted)">
            <th className="py-3.5 px-4 text-start">المتقدم</th>
            <th className="py-3.5 px-4 text-start">البريد الإلكتروني</th>
            <th className="py-3.5 px-4 text-start">التخصص</th>
            <th className="py-3.5 px-4 text-start">المدينة</th>
            <th className="py-3.5 px-4 text-start">تاريخ التقديم</th>
            <th className="py-3.5 px-4 text-start">الحالة</th>
            <th className="py-3.5 px-4 text-center">الإجراءات</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-(--border-color)">
          {filtringData?.map((applicant) => (
            <tr
              key={applicant.id}
              className="hover:bg-(--Primary-color)/60 transition-colors duration-150"
            >
              <td className="py-3.5 px-4 whitespace-nowrap">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 shrink-0 rounded-xl text-(--BrandEmerald-Color) flex items-center justify-center text-sm font-bold border border-(--border-color) bg-(--Primary-color)">
                    {applicant.fullName?.[0]}
                  </div>
                  <span className="font-bold text-(--text-primary)">
                    {applicant.fullName}
                  </span>
                </div>
              </td>
              <td className="py-3.5 px-4 text-(--text-muted) whitespace-nowrap">
                <div className="flex items-center gap-2 max-w-55">
                  <Mail
                    size={15}
                    className="shrink-0 text-(--iconList-color)"
                  />
                  <span className="truncate">{applicant.email}</span>
                </div>
              </td>
              <td className="py-3.5 px-4 text-(--text-primary) whitespace-nowrap">
                <div className="flex items-center gap-2">
                  <Wrench
                    size={15}
                    className="shrink-0 text-(--BrandEmerald-Color)"
                  />
                  <span>{applicant.specialty}</span>
                </div>
              </td>
              <td className="py-3.5 px-4 text-(--text-muted) whitespace-nowrap">
                <div className="flex items-center gap-2">
                  <MapPin
                    size={15}
                    className="shrink-0 text-(--iconRate-color)"
                  />
                  <span>{applicant.city}</span>
                </div>
              </td>
              <td className="py-3.5 px-4 text-xs text-(--text-muted) whitespace-nowrap">
                {applicant.created_at ? date(applicant.created_at) : "—"}
              </td>
              <td className="py-3.5 px-4 whitespace-nowrap">
                <span
                  className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${
                    applicant.active
                      ? "text-(--BrandEmerald-Color) bg-(--BrandEmerald-Color)/10 border-(--BrandEmerald-Color)/30"
                      : "text-(--iconRate-color) bg-(--iconRate-color)/10 border-(--iconRate-color)/30"
                  }`}
                >
                  {applicant.active ? "مفعّل" : "غير مفعل"}
                </span>
              </td>
              <td className="py-3.5 px-4 whitespace-nowrap">
                <div className="flex items-center justify-center gap-2">
                  <ActiveBtn id={applicant.id} is_active={applicant.active} />
                  <DeleteBtn id={applicant.id} is_active={applicant.active} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ApplicationCard;
