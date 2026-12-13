import { useGetApplication } from "../../../Hooks/admin/useApplicants/useGetApplication";
import { date } from "../../../utils/format";
import { CircleCheckBig, Mail, MapPin, Wrench, XCircle } from "lucide-react";
import { CardSkeleton } from "../../UI/CardSkeleton";
import EmptyState from "../../UI/EmptyState";
import { useFiltering } from "../../../Hooks/admin/useFiltering/filterApplications";

function ApplicationCard() {
  const { data, isLoading } = useGetApplication();
  const { filtringData } = useFiltering(data ?? []);

  if (filtringData?.length === 0)
    return <EmptyState title={`المستخدم غير موجود`} />;
  if (isLoading) return <CardSkeleton count={5} />;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      {filtringData?.map((applicant) => (
        <article
          key={applicant.id}
          className="rounded-2xl p-6 border border-(--border-color) bg-(--card-surface) hover:border-(--BrandEmerald-Color)/50 transition-all duration-200 flex flex-col justify-between gap-5"
        >
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start flex-col gap-3 text-start">
                <div className="w-12 h-12 rounded-xl text-(--BrandEmerald-Color) flex items-center justify-center text-lg font-bold border border-(--border-color) bg-(--Primary-color)">
                  {applicant.fullName[0]}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-(--text-primary)">
                    {applicant.fullName}
                  </h3>
                  {applicant.created_at && (
                    <span className="text-xs text-(--text-muted)">
                      {date(applicant.created_at)}
                    </span>
                  )}
                </div>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold border ${applicant.active ? "text-(--BrandEmerald-Color) bg-(--BrandEmerald-Color)/10" : "text-(--iconRate-color) bg-(--iconRate-color)/10"}`}
              >
                {applicant.active ? "مفعّل" : "غير مفعل"}
              </span>
            </div>
            <div className="space-y-2 pt-2 border-t border-(--border-color) text-sm text-(--text-muted)">
              <div className="flex items-center gap-2.5 truncate">
                <Mail size={15} className="shrink-0 text-(--iconList-color)" />
                <span className="truncate">{applicant.email}</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Wrench
                  size={15}
                  className="shrink-0 text-(--BrandEmerald-Color)"
                />
                <span>{applicant.specialty}</span>
              </div>

              <div className="flex items-center gap-2.5">
                <MapPin
                  size={15}
                  className="shrink-0 text-(--iconRate-color)"
                />
                <span>{applicant.city}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2.5 pt-2">
            <button
              type="button"
              className="flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer bg-(--BrandEmerald-Color) hover:bg-(--text-muted)"
            >
              <CircleCheckBig size={17} /> تفعيل
            </button>

            <button
              type="button"
              title="رفض أو تعطيل"
              className="py-2.5 px-3 rounded-xl text-xs font-semibold border border-(--border-color) bg-(--Primary-color) hover:border-(--error-color) text-(--error-color) transition disabled:opacity-50 cursor-pointer"
            >
              <XCircle size={17} />
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}

export default ApplicationCard;
