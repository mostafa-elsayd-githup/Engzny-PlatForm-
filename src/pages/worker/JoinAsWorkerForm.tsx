import { Link, useSearchParams } from "react-router";
import { ArrowLeft, CircleExclamationPoint } from "lucide-react";
import WorkerForm from "../../components/Forms/Worker/WorkerForm";
import WorkerInviteSidebar from "../../components/Worker/WorkerInviteSidebar";
import { useCheckToken } from "../../Hooks/useCheckingToken/useCheckingToken";

function JoinAsWorkerForm() {
  const [searchParams] = useSearchParams();
  const inviteToken = searchParams.get("token")?.trim() ?? "";
  const { data } = useCheckToken(inviteToken);
  console.log(data);

  return (
    <div className="min-h-screen bg-(--bg-canvas) px-4 py-10 text-(--text-primary) sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-center gap-2 text-sm">
          <Link
            to="/"
            className="text-(--text-muted) transition hover:text-(--BrandEmerald-Color)"
          >
            الرئيسية
          </Link>
          <ArrowLeft size={15} className="text-(--BrandEmerald-Color)" />
          <span className="font-semibold text-(--BrandEmerald-Color)">
            إتمام تسجيل مقدم الخدمة
          </span>
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <WorkerInviteSidebar />
          </div>
          <div className="rounded-2xl bg-(--bg-surface,var(--bg-canvas)) p-4 sm:p-6 lg:col-span-6">
            {data ? (
              <div className="flex items-center gap-2 rounded-xl border border-(--error-color)/30 bg-(--error-color)/10 p-3 text-sm leading-7 text-(--error-color)/90">
                <CircleExclamationPoint size={25} />
                رابط الدعوة غير مكتمل أو مفقود . يرجى فتح الرابط المُرسل إليك
                بالكامل بعد اعتماد طلبك.
              </div>
            ) : (
              <WorkerForm />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default JoinAsWorkerForm;
