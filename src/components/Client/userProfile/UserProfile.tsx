import {
  Building2,
  MapPin,
  MessageCircle,
  Navigation,
  Pencil,
  Phone,
} from "lucide-react";
import { Link } from "react-router";
import type { profileInterface } from "../../../Types/cliient/profileInterface";
import { Card, InfoRow } from "../../../utils/client/profileUser";
import {
  ProfilePageSkeleton,
} from "../../UI/SkeletonComponent/ProfileSkeletton";

function UserProfile({
  user,
  isPending,
}: {
  user: profileInterface;
  isPending: boolean;
}) {
  const initial = user?.fullName?.trim().charAt(0) || "؟";
  if (isPending) return <ProfilePageSkeleton />;
  return (
    <div className="my-4 space-y-4 text-start">
      <header className="overflow-hidden rounded-3xl border border-(--border-color) bg-(--card-surface)">
        <div className="h-28 bg-linear-to-l from-(--BrandEmerald-Color)/30 via-(--BrandEmerald-Color)/10 to-transparent" />

        <div className="flex flex-col items-center gap-4 px-6 pb-6 sm:flex-row sm:items-end">
          <span className="relative -mt-12 flex h-24 w-24 shrink-0 items-center justify-center rounded-full border-4 border-(--card-surface) bg-(--bg-canvas) text-3xl font-bold text-(--BrandEmerald-Color) ring-1 ring-(--BrandEmerald-Color)/50">
            {initial}
            <span className="absolute w-3 h-3 bg-(--BrandEmerald-Color) bottom-0 left-2 rounded-full" />
          </span>

          <div className="min-w-0 flex-1 text-center sm:text-start">
            <h1 className="truncate text-xl font-bold text-(--text-primary)">
              {user?.fullName || "مستخدم جديد"}
            </h1>
            <p className="mt-1 flex items-center justify-center gap-1.5 text-xs text-(--text-muted) sm:justify-start">
              <MapPin size={13} />
              {user?.city || "لم تتم إضافة المدينة"}
            </p>
          </div>

          <Link
            to="/client/ProfileEdit"
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-(--BrandEmerald-Color)/50 px-6 py-2.5 text-sm font-semibold text-(--BrandEmerald-Color) transition-colors hover:bg-(--BrandEmerald-Color) hover:text-black sm:w-auto"
          >
            <Pencil size={15} />
            تعديل البيانات
          </Link>
        </div>
      </header>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card title="بيانات التواصل">
          <InfoRow icon={Phone} label="رقم الهاتف" value={user?.phone} ltr />
          <InfoRow
            icon={MessageCircle}
            label="واتس اب"
            value={user?.whatsApp}
            ltr
          />
        </Card>

        <Card title="العنوان وتفاصيل الوصول">
          <InfoRow
            icon={MapPin}
            label="المحافظة / المدينة"
            value={user?.city}
          />
          <InfoRow
            icon={Navigation}
            label="العنوان الرئيسي"
            value={user?.address}
          />
          <InfoRow
            icon={Building2}
            label="تفاصيل العقار وعلامة مميزة"
            value={user?.building_details}
          />
        </Card>
      </div>
    </div>
  );
}

export default UserProfile;
